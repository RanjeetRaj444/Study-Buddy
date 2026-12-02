const express = require("express");
const router = express.Router();
const bookController = require("../controllers/book.controller");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");

router.get("/search/:query", bookController.search);
router.get("/stats/overview", authMiddleware, adminMiddleware, bookController.getStats);
router.get("/meta/subjects", bookController.getSubjects);

router.get("/:subject", bookController.getAll);
router.post("/:subject", authMiddleware, adminMiddleware, bookController.createBook);

router.get("/:subject/:id", bookController.getById);
router.get("/:subject/:id/chapters", bookController.getChapters);
router.get("/:subject/:id/chapters/:chapterTitle/questions", bookController.getChapterQuestions);
router.put("/:subject/:id", authMiddleware, adminMiddleware, bookController.updateBook);
router.delete("/:subject/:id", authMiddleware, adminMiddleware, bookController.deleteBook);

router.post("/:subject/:id/questions", authMiddleware, adminMiddleware, bookController.addQuestion);
router.post(
  "/:subject/:id/questions/bulk",
  authMiddleware,
  adminMiddleware,
  bookController.bulkAddQuestions
);
router.put(
  "/:subject/:id/questions/:questionId",
  authMiddleware,
  adminMiddleware,
  bookController.updateQuestion
);
router.delete(
  "/:subject/:id/questions/:questionId",
  authMiddleware,
  adminMiddleware,
  bookController.deleteQuestion
);

module.exports = router;
