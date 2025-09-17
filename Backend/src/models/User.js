import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: '' },
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
  },
  { timestamps: true }
);

schema.methods.toSafeJSON = function () {
  return { id: this._id.toString(), email: this.email, name: this.name, role: this.role };
};

export const User = mongoose.model('User', schema);
