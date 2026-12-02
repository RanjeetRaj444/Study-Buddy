function dayKey(date) {
  return date.toISOString().slice(0, 10);
}

function recordActivity(user) {
  const today = new Date();
  const todayKey = dayKey(today);

  if (!user.lastActiveDate) {
    user.currentStreak = 1;
    user.longestStreak = Math.max(user.longestStreak || 0, 1);
    user.lastActiveDate = today;
    return;
  }

  const lastKey = dayKey(new Date(user.lastActiveDate));
  if (lastKey === todayKey) {
    return;
  }

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = dayKey(yesterday);

  if (lastKey === yesterdayKey) {
    user.currentStreak = (user.currentStreak || 0) + 1;
  } else {
    user.currentStreak = 1;
  }
  user.longestStreak = Math.max(user.longestStreak || 0, user.currentStreak);
  user.lastActiveDate = today;
}

module.exports = { recordActivity };
