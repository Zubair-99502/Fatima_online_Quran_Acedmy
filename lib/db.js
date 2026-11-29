import mongoose from 'mongoose';
let cache = global.mongoose;
if (!cache) cache = global.mongoose = { conn: null, promise: null };
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not configured. Add it in Vercel Project Settings → Environment Variables.');
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 10000 })
      .then(connection => { cache.conn = connection; return connection; })
      .catch(error => { cache.promise = null; cache.conn = null; throw error; });
  }
  return cache.promise;
}
