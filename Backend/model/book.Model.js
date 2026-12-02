const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    class: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    questions: [
      {
        id: {
          type: Number,
          required: true,
        },
        title: {
          type: String,
          required: true,
        },
        type: {
          type: String,
          enum: ["Theory", "Numerical"],
          required: true,
        },
        question: {
          type: String,
          required: true,
        },
        answer: {
          type: String,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

bookSchema.index({ subject: 1, class: 1 });

module.exports = mongoose.model("Book", bookSchema);
