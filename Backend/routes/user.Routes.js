const express = require("express");
const {
  userLogin,
  userRegister,
  getMe,
  getLeaderboard,
  updateProfile,
  changePassword,
  addBookmark,
  removeBookmark,
  getAllUsers,
  toggleUserBlock,
  toggleUserRole,
  setProgress,
  upsertNote,
  deleteNote,
  completeAssignment,
} = require("../controllers/user.controller");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");
const { authRateLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

const loginLimiter = authRateLimiter({ windowMs: 10 * 60 * 1000, max: 10 });
const registerLimiter = authRateLimiter({ windowMs: 60 * 60 * 1000, max: 15 });

router.post("/login", loginLimiter, userLogin);
router.post("/register", registerLimiter, userRegister);
router.get("/me", authMiddleware, getMe);
router.get("/leaderboard", getLeaderboard);
router.patch("/me", authMiddleware, updateProfile);
router.patch("/password", authMiddleware, changePassword);

router.post("/bookmarks", authMiddleware, addBookmark);
router.delete("/bookmarks/:bookmarkId", authMiddleware, removeBookmark);

router.post("/progress", authMiddleware, setProgress);

router.post("/notes", authMiddleware, upsertNote);
router.delete("/notes/:noteId", authMiddleware, deleteNote);

router.post("/assignments/complete", authMiddleware, completeAssignment);

router.get("/all", authMiddleware, adminMiddleware, getAllUsers);
router.patch("/:id/block", authMiddleware, adminMiddleware, toggleUserBlock);
router.patch("/:id/role", authMiddleware, adminMiddleware, toggleUserRole);

module.exports = router;
