const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    DOB: { type: String, required: true },
    address: { type: String, required: true },
    mob: { type: Number, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    isBlocked: { type: Boolean, default: false },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastActiveDate: { type: Date },
    bookmarks: [
      {
        subject: { type: String, required: true },
        bookId: { type: mongoose.Schema.Types.ObjectId, required: true },
        questionId: { type: Number, required: true },
      },
    ],
    progress: [
      {
        subject: { type: String, required: true },
        bookId: { type: mongoose.Schema.Types.ObjectId, required: true },
        questionId: { type: Number, required: true },
        status: { type: String, enum: ["learning", "known"], default: "learning" },
      },
    ],
    notes: [
      {
        subject: { type: String, required: true },
        bookId: { type: mongoose.Schema.Types.ObjectId, required: true },
        questionId: { type: Number, required: true },
        text: { type: String, required: true },
        updatedAt: { type: Date, default: Date.now },
      },
    ],
    completedAssignments: [
      {
        subject: { type: String, required: true },
        bookId: { type: mongoose.Schema.Types.ObjectId, required: true },
        chapterTitle: { type: String, required: true },
        completedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User-project", userSchema);

module.exports = User;
