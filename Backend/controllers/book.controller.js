const Book = require("../model/book.Model");

exports.getSubjects = async (req, res) => {
  try {
    const docs = await Book.find().select("subject class questions");
    const bySubject = {};
    for (const doc of docs) {
      const key = doc.subject;
      if (!bySubject[key]) bySubject[key] = { subject: key, books: 0, questions: 0, classes: new Set() };
      bySubject[key].books += 1;
      bySubject[key].questions += doc.questions.length;
      bySubject[key].classes.add(doc.class);
    }
    const subjects = Object.values(bySubject)
      .map((s) => ({ ...s, classes: [...s.classes].sort() }))
      .sort((a, b) => a.subject.localeCompare(b.subject));
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  const subject = (req.params.subject || "").toLowerCase();
  if (!subject) return res.status(400).json({ message: "Invalid subject" });

  try {
    const filter = { subject };
    if (req.query.class) filter.class = req.query.class;
    const books = await Book.find(filter);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lightweight chapter index for a book: titles and counts only, no question/answer
// bodies, so a book page can render its chapter list instantly even once chapters
// grow to hold hundreds of questions each.
exports.getChapters = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).select("subject class questions.title questions.type");
    if (!book) return res.status(404).json({ message: "Book not found" });

    const byTitle = new Map();
    for (const q of book.questions) {
      if (!byTitle.has(q.title)) byTitle.set(q.title, { title: q.title, count: 0, theoryCount: 0, numericalCount: 0 });
      const entry = byTitle.get(q.title);
      entry.count += 1;
      if (q.type === "Theory") entry.theoryCount += 1;
      if (q.type === "Numerical") entry.numericalCount += 1;
    }

    res.json({
      bookId: book._id,
      subject: book.subject,
      class: book.class,
      chapters: [...byTitle.values()],
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Paginated questions for a single chapter within a book, so the client never has
// to download an entire chapter's full Q&A text at once (important once chapters
// hold many dozens of questions). page and limit are both 1-indexed-friendly.
exports.getChapterQuestions = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const chapterTitle = decodeURIComponent(req.params.chapterTitle);
    const all = book.questions.filter((q) => q.title === chapterTitle);
    if (all.length === 0) return res.status(404).json({ message: "Chapter not found" });

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
    const start = (page - 1) * limit;
    const pageItems = all.slice(start, start + limit);

    res.json({
      bookId: book._id,
      subject: book.subject,
      class: book.class,
      chapterTitle,
      total: all.length,
      page,
      limit,
      totalPages: Math.ceil(all.length / limit),
      questions: pageItems,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.search = async (req, res) => {
  const query = (req.params.query || "").trim();
  if (!query) return res.json([]);

  const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  const filter = {
    $or: [
      { "questions.title": regex },
      { "questions.question": regex },
      { "questions.answer": regex },
    ],
  };
  if (req.query.subject) filter.subject = req.query.subject.toLowerCase();

  try {
    const docs = await Book.find(filter);
    const results = [];
    for (const doc of docs) {
      const matches = doc.questions.filter(
        (q) => regex.test(q.title) || regex.test(q.question) || regex.test(q.answer)
      );
      for (const match of matches) {
        results.push({
          subject: doc.subject,
          bookId: doc._id,
          class: doc.class,
          questionId: match.id,
          title: match.title,
          type: match.type,
          question: match.question,
        });
      }
    }
    res.json(results.slice(0, 30));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const docs = await Book.find();
    const stats = {};
    let totalBooks = 0;
    let totalQuestions = 0;

    for (const doc of docs) {
      const key = doc.subject;
      if (!stats[key]) stats[key] = { books: 0, questions: 0, classes: new Set() };
      stats[key].books += 1;
      stats[key].questions += doc.questions.length;
      stats[key].classes.add(doc.class);
      totalBooks += 1;
      totalQuestions += doc.questions.length;
    }

    const bySubject = {};
    for (const [subject, data] of Object.entries(stats)) {
      bySubject[subject] = { ...data, classes: [...data.classes] };
    }

    res.json({ totalBooks, totalQuestions, bySubject });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createBook = async (req, res) => {
  try {
    const subject = (req.params.subject || "").toLowerCase();
    const { class: className, questions } = req.body;
    if (!subject) return res.status(400).json({ message: "Invalid subject" });
    if (!className) {
      return res.status(400).json({ message: "class is required" });
    }

    const book = new Book({ class: className, subject, questions: questions || [] });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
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
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addQuestion = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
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

exports.updateQuestion = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const questionId = Number(req.params.questionId);
    const question = book.questions.find((q) => q.id === questionId);
    if (!question) return res.status(404).json({ message: "Question not found" });

    const { title, type, question: questionText, answer } = req.body;
    if (title !== undefined) question.title = title;
    if (type !== undefined) question.type = type;
    if (questionText !== undefined) question.question = questionText;
    if (answer !== undefined) question.answer = answer;

    await book.save();
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.bulkAddQuestions = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const { questions } = req.body;
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ message: "questions must be a non-empty array" });
    }

    let nextId = book.questions.length ? Math.max(...book.questions.map((q) => q.id)) + 1 : 1;
    const toAdd = [];
    for (const q of questions) {
      if (!q.title || !q.type || !q.question || !q.answer) {
        return res.status(400).json({ message: "Each question needs title, type, question and answer" });
      }
      toAdd.push({ id: nextId++, title: q.title, type: q.type, question: q.question, answer: q.answer });
    }

    book.questions.push(...toAdd);
    await book.save();
    res.status(201).json({ added: toAdd.length, book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteQuestion = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const questionId = Number(req.params.questionId);
    book.questions = book.questions.filter((q) => q.id !== questionId);
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
