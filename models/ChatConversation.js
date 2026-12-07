import mongoose from 'mongoose';

const ChatMessageSchema = new mongoose.Schema({
  role: { type: String, enum: ['user','assistant','system'], required: true },
  text: { type: String, required: true, maxlength: 1600 },
  createdAt: { type: Date, default: Date.now }
}, { _id: true });

const ChatConversationSchema = new mongoose.Schema({
  sessionHash: { type: String, required: true, unique: true, index: true },
  messages: { type: [ChatMessageSchema], default: [] },
  lead: {
    name: { type: String, default: '' },
    whatsapp: { type: String, default: '' },
    details: { type: String, default: '' },
    inquiryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inquiry' }
  },
  expiresAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } }
}, { timestamps: true });
export default mongoose.models.ChatConversation || mongoose.model('ChatConversation', ChatConversationSchema);
