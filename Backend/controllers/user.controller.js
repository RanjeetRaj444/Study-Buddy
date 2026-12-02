const User = require("../model/user.Model");
const argon2 = require("argon2");
const { generateToken } = require("../utils/jwt");
const { recordActivity } = require("../utils/streak");

function toSafeUser(user) {
  return {
    _id: user._id,
    username: user.username,
    email: user.email,
    DOB: user.DOB,
    address: user.address,
    mob: user.mob,
    role: user.role,
    isBlocked: user.isBlocked,
    bookmarks: user.bookmarks,
    progress: user.progress,
    notes: user.notes,
    completedAssignments: user.completedAssignments,
    currentStreak: user.currentStreak,
    longestStreak: user.longestStreak,
    lastActiveDate: user.lastActiveDate,
    createdAt: user.createdAt,
  };
}

exports.userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isValidPassword = await argon2.verify(user.password, password);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: "This account has been blocked" });
    }

    recordActivity(user);
    await user.save();

    const token = generateToken(user);
    res.status(200).json({ user: toSafeUser(user), token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

exports.userRegister = async (req, res) => {
  try {
    const { email, password, username, DOB, address, mob } = req.body;
    if (!email || !password || !username) {
      return res.status(400).json({ message: "Username, email and password are required" });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email address" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await argon2.hash(password);
    const user = new User({
      username,
      DOB,
      address,
      mob,
      email,
      password: hashedPassword,
    });

    await user.save();

    const token = generateToken(user);
    res.status(201).json({ user: toSafeUser(user), token });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user: toSafeUser(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const topUsers = await User.find({ isBlocked: false, longestStreak: { $gt: 0 } })
      .sort({ longestStreak: -1, currentStreak: -1 })
      .limit(10)
      .select("username longestStreak currentStreak progress");

    const leaderboard = topUsers.map((u) => ({
      username: u.username,
      longestStreak: u.longestStreak,
      currentStreak: u.currentStreak,
      questionsKnown: u.progress.filter((p) => p.status === "known").length,
    }));

    res.json({ leaderboard });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { username, DOB, address, mob } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (username !== undefined) user.username = username;
    if (DOB !== undefined) user.DOB = DOB;
    if (address !== undefined) user.address = address;
    if (mob !== undefined) user.mob = mob;

    await user.save();
    res.json({ user: toSafeUser(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Current and new password are required" });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const isValidPassword = await argon2.verify(user.password, currentPassword);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    user.password = await argon2.hash(newPassword);
    await user.save();
    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addBookmark = async (req, res) => {
  try {
    const { subject, bookId, questionId } = req.body;
    if (!subject || !bookId || questionId === undefined) {
      return res.status(400).json({ message: "subject, bookId and questionId are required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const alreadyBookmarked = user.bookmarks.some(
      (b) => b.subject === subject && String(b.bookId) === bookId && b.questionId === questionId
    );
    if (!alreadyBookmarked) {
      user.bookmarks.push({ subject, bookId, questionId });
    }
    recordActivity(user);
    await user.save();

    res.status(201).json({ bookmarks: user.bookmarks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.completeAssignment = async (req, res) => {
  try {
    const { subject, bookId, chapterTitle } = req.body;
    if (!subject || !bookId || !chapterTitle) {
      return res.status(400).json({ message: "subject, bookId and chapterTitle are required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const alreadyDone = user.completedAssignments.some(
      (a) => a.subject === subject && String(a.bookId) === bookId && a.chapterTitle === chapterTitle
    );
    if (!alreadyDone) {
      user.completedAssignments.push({ subject, bookId, chapterTitle });
    }
    recordActivity(user);
    await user.save();

    res.status(201).json({ completedAssignments: user.completedAssignments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users.map(toSafeUser));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleUserBlock = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({ user: toSafeUser(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleUserRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.role = user.role === "admin" ? "user" : "admin";
    await user.save();
    res.json({ user: toSafeUser(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.setProgress = async (req, res) => {
  try {
    const { subject, bookId, questionId, status } = req.body;
    if (!subject || !bookId || questionId === undefined || !status) {
      return res.status(400).json({ message: "subject, bookId, questionId and status are required" });
    }
    if (!["learning", "known"].includes(status)) {
      return res.status(400).json({ message: "status must be 'learning' or 'known'" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const existing = user.progress.find(
      (p) => p.subject === subject && String(p.bookId) === bookId && p.questionId === questionId
    );
    if (existing) {
      existing.status = status;
    } else {
      user.progress.push({ subject, bookId, questionId, status });
    }
    recordActivity(user);
    await user.save();

    res.status(200).json({ progress: user.progress });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.upsertNote = async (req, res) => {
  try {
    const { subject, bookId, questionId, text } = req.body;
    if (!subject || !bookId || questionId === undefined || !text) {
      return res.status(400).json({ message: "subject, bookId, questionId and text are required" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const existing = user.notes.find(
      (n) => n.subject === subject && String(n.bookId) === bookId && n.questionId === questionId
    );
    if (existing) {
      existing.text = text;
      existing.updatedAt = new Date();
    } else {
      user.notes.push({ subject, bookId, questionId, text });
    }
    recordActivity(user);
    await user.save();

    res.status(200).json({ notes: user.notes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.notes = user.notes.filter((n) => String(n._id) !== noteId);
    await user.save();

    res.json({ notes: user.notes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.removeBookmark = async (req, res) => {
  try {
    const { bookmarkId } = req.params;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.bookmarks = user.bookmarks.filter(
      (b) => String(b._id) !== bookmarkId
    );
    await user.save();

    res.json({ bookmarks: user.bookmarks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
