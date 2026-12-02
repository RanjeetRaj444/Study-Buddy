// Seeds the database from seed/data.json — a full snapshot of the enhanced
// content (hand-authored base content from seed.handauthored.js, topped up by
// seed/topup.js so every book has at least 10 chapters of at least 10
// questions each). Regenerate data.json after any further content edits made
// directly against the database.
require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("../model/book.Model");
const allBooks = require("./data.json");

async function seed() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.error("MONGO_URL is not set in the environment. Aborting seed.");
    process.exit(1);
  }

  await mongoose.connect(mongoUrl);
  console.log("Connected to database for seeding:", mongoUrl.replace(/\/\/.*@/, "//<credentials>@"));

  await Book.deleteMany({});
  console.log("Cleared existing books collection");

  await Book.insertMany(allBooks);

  const totalQuestions = allBooks.reduce((sum, doc) => sum + doc.questions.length, 0);
  const subjects = [...new Set(allBooks.map((b) => b.subject))];
  console.log(
    `Seeded ${allBooks.length} book documents with ${totalQuestions} questions total, across ${subjects.length} subjects: ${subjects.join(", ")}.`
  );

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
