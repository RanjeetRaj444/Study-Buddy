const Biology = require("../model/biology.Model");
const Chemistry = require("../model/chemistry.Model");
const Physics = require("../model/physic.Model");

const MODELS = {
  biology: Biology,
  chemistry: Chemistry,
  physics: Physics,
};

function getModel(subject) {
  if (!subject) return null;
  return MODELS[subject.toLowerCase()] || null;
}

exports.getAll = async (req, res) => {
  const subject = req.params.subject;
  const Model = getModel(subject);
  if (!Model) return res.status(400).json({ message: "Invalid subject" });

  try {
    const filter = {};
    if (req.query.class) filter.class = req.query.class;
    const books = await Model.find(filter);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  const subject = req.params.subject;
  const Model = getModel(subject);
  if (!Model) return res.status(400).json({ message: "Invalid subject" });

  try {
    const book = await Model.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.search = async (req, res) => {
  const query = (req.params.query || "").trim();
  if (!query) return res.json([]);

  const regex = new RegExp(query, "i");
  const subjectsToSearch = req.query.subject
    ? [req.query.subject.toLowerCase()]
    : Object.keys(MODELS);

  try {
    const results = [];
    for (const subject of subjectsToSearch) {
      const Model = MODELS[subject];
      if (!Model) continue;

      const docs = await Model.find({
        $or: [
          { "questions.title": regex },
          { "questions.question": regex },
          { "questions.answer": regex },
        ],
      });

      for (const doc of docs) {
        const matches = doc.questions.filter(
          (q) => regex.test(q.title) || regex.test(q.question) || regex.test(q.answer)
        );
        for (const match of matches) {
          results.push({
            subject,
            bookId: doc._id,
            class: doc.class,
            questionId: match.id,
            title: match.title,
            type: match.type,
            question: match.question,
          });
        }
      }
    }
    res.json(results.slice(0, 30));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const stats = {};
    let totalBooks = 0;
    let totalQuestions = 0;

    for (const [subject, Model] of Object.entries(MODELS)) {
      const docs = await Model.find();
      const questionCount = docs.reduce((sum, doc) => sum + doc.questions.length, 0);
      stats[subject] = {
        books: docs.length,
        questions: questionCount,
        classes: [...new Set(docs.map((d) => d.class))],
      };
      totalBooks += docs.length;
      totalQuestions += questionCount;
    }

    res.json({ totalBooks, totalQuestions, bySubject: stats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createBook = async (req, res) => {
  const subject = req.params.subject;
  const Model = getModel(subject);
  if (!Model) return res.status(400).json({ message: "Invalid subject" });

  try {
    const { class: className, questions } = req.body;
    if (!className) {
      return res.status(400).json({ message: "class is required" });
    }

    const book = new Model({ class: className, subject, questions: questions || [] });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBook = async (req, res) => {
  const subject = req.params.subject;
  const Model = getModel(subject);
  if (!Model) return res.status(400).json({ message: "Invalid subject" });

  try {
    const book = await Model.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (req.body.class !== undefined) book.class = req.body.class;
    if (req.body.questions !== undefined) book.questions = req.body.questions;

    await book.save();
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteBook = async (req, res) => {
  const subject = req.params.subject;
  const Model = getModel(subject);
  if (!Model) return res.status(400).json({ message: "Invalid subject" });

  try {
    const book = await Model.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addQuestion = async (req, res) => {
  const subject = req.params.subject;
  const Model = getModel(subject);
  if (!Model) return res.status(400).json({ message: "Invalid subject" });

  try {
    const book = await Model.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const { title, type, question, answer } = req.body;
    if (!title || !type || !question || !answer) {
      return res.status(400).json({ message: "title, type, question and answer are required" });
    }

    const nextId = book.questions.length
      ? Math.max(...book.questions.map((q) => q.id)) + 1
      : 1;

    book.questions.push({ id: nextId, title, type, question, answer });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteQuestion = async (req, res) => {
  const subject = req.params.subject;
  const Model = getModel(subject);
  if (!Model) return res.status(400).json({ message: "Invalid subject" });

  try {
    const book = await Model.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const questionId = Number(req.params.questionId);
    book.questions = book.questions.filter((q) => q.id !== questionId);
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
