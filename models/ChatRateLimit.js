import mongoose from 'mongoose';
const RateSchema = new mongoose.Schema({
  key: { type: String, unique: true, required: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } }
});
export default mongoose.models.ChatRateLimit || mongoose.model('ChatRateLimit', RateSchema);
