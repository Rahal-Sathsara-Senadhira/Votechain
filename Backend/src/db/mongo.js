import mongoose from 'mongoose';

export async function connectMongo(uri) {
  try {
    await mongoose.connect(uri, {
      // Timeouts so it fails fast with a clear message
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 20000,
      // TLS is required by Atlas; these are defaults, but explicit is fine
      tls: true
    });
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection failed');
    console.error('URI host:', (() => {
      try { return new URL(uri.replace('mongodb+srv','http')).host; } catch { return '(parse error)'; }
    })());
    console.error('Reason:', err?.message);
    console.error('Hints: Check Atlas IP allowlist, URI user/pass (URL-encoded), and that port 27017 outbound is allowed.');
    process.exit(1);
  }
}
