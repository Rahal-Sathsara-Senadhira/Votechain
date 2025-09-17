import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
      trim: true
    },
    username: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
      trim: true
    },
    passwordHash: { type: String, required: true },

    // Date of birth
    dob: { type: Date, required: true },

    // Updated on successful login
    lastLoginAt: { type: Date, default: null },

    role: { type: String, enum: ['user', 'admin'], default: 'user' }
  },
  { timestamps: true } // createdAt = registered date/time
);

schema.methods.toSafeJSON = function () {
  return {
    id: this._id.toString(),
    email: this.email,
    username: this.username,
    role: this.role,
    dob: this.dob,
    registeredAt: this.createdAt,
    lastLoginAt: this.lastLoginAt
  };
};

export const User = mongoose.model('User', schema);
