import mongoose from 'mongoose';

type CachedMongoose = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};
type DnsAnswerRecord = { data: string };
type DnsResponse = { Answer?: DnsAnswerRecord[] };

const MONGODB_URI = (process.env.MONGODB_URI || process.env.MONGO_URL) as string;

if (!MONGODB_URI) {
  throw new Error('Please define MONGODB_URI (or MONGO_URL) in your environment variables');
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections from growing exponentially
 * during API Route usage.
 */
const globalWithMongoose = global as typeof global & { mongoose?: CachedMongoose };
let cached = globalWithMongoose.mongoose;

if (!cached) {
  cached = globalWithMongoose.mongoose = { conn: null, promise: null };
}

function extractClusterHost(uri: string): string | null {
  return uri.match(/@([^/@?]+)/)?.[1] ?? null;
}

async function resolveSrvViaDoh(clusterHost: string): Promise<string[]> {
  const response = await fetch(`https://dns.google/resolve?name=_mongodb._tcp.${clusterHost}&type=SRV`);
  const data = (await response.json()) as DnsResponse;
  if (!data.Answer?.length) return [];
  return data.Answer.map((ans) => {
    const parts = ans.data.split(' ');
    return parts[3].replace(/\.$/, '');
  });
}

async function resolveTxtViaDoh(clusterHost: string): Promise<string[]> {
  const response = await fetch(`https://dns.google/resolve?name=${clusterHost}&type=TXT`);
  const data = (await response.json()) as DnsResponse;
  if (!data.Answer?.length) return [];
  return data.Answer.map((ans) => ans.data.replace(/"/g, ''));
}

function mergeTxtParams(params: URLSearchParams, txtRecords: string[]) {
  for (const record of txtRecords) {
    const parsed = new URLSearchParams(record);
    parsed.forEach((value, key) => {
      if (!params.has(key)) params.set(key, value);
    });
  }
}

async function buildMongoUriFromSrv(uri: string): Promise<string | null> {
  if (!uri.startsWith('mongodb+srv://')) return null;

  const clusterHost = extractClusterHost(uri);
  const authPart = uri.match(/mongodb\+srv:\/\/([^@]+)@/)?.[1];
  if (!clusterHost || !authPart) return null;

  const hosts = await resolveSrvViaDoh(clusterHost);
  if (!hosts.length) return null;

  const dbPart = uri.split('/').pop()?.split('?')[0] || 'test';
  const txtRecords = await resolveTxtViaDoh(clusterHost);
  const params = new URLSearchParams();
  params.set('retryWrites', 'true');
  params.set('w', 'majority');
  params.set('tls', 'true');
  mergeTxtParams(params, txtRecords);

  const rsRecord = txtRecords.find((record) => record.includes('replicaSet='));
  if (rsRecord) {
    const replicaSet = rsRecord.split('replicaSet=')[1]?.split('&')[0];
    if (replicaSet) params.set('replicaSet', replicaSet);
  }

  return `mongodb://${authPart}@${hosts.join(',')}/${dbPart}?${params.toString()}`;
}

function isSrvDnsError(error: unknown): boolean {
  return error instanceof Error && error.message.includes('querySrv');
}

async function dbConnect() {
  if (!cached) {
    cached = globalWithMongoose.mongoose = { conn: null, promise: null };
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).catch(async (error: unknown) => {
      if (!isSrvDnsError(error) || !MONGODB_URI.startsWith('mongodb+srv://')) {
        throw error;
      }

      const fallbackUri = await buildMongoUriFromSrv(MONGODB_URI);
      if (!fallbackUri) throw error;

      return mongoose.connect(fallbackUri, opts);
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
