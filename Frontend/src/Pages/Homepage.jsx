import { Heading, Text, Spinner } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

import { MdVerified, MdLocalFireDepartment } from "react-icons/md";
import { GiDna2, GiChemicalDrop, GiAtomCore } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { DIV } from "../style/HomePages_Styles";
import api from "../utils/api";

const SUBJECTS = ["biology", "chemistry", "physics"];

const SUBJECT_ICONS = {
  biology: { icon: GiDna2, gradient: "linear-gradient(135deg, #2b8a3e, #40c057)" },
  chemistry: { icon: GiChemicalDrop, gradient: "linear-gradient(135deg, #7048e8, #9775fa)" },
  physics: { icon: GiAtomCore, gradient: "linear-gradient(135deg, #1864ab, #4dabf7)" },
};

const SubjectBadge = ({ subject }) => {
  const entry = SUBJECT_ICONS[subject] || SUBJECT_ICONS.biology;
  const Icon = entry.icon;
  return (
    <div className="subjectBadge" style={{ background: entry.gradient }}>
      <Icon />
    </div>
  );
};

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

const StreakWidget = () => {
  const token = useSelector((store) => store.auth.token);
  const [streak, setStreak] = useState(null);

  useEffect(() => {
    if (!token) return;
    api
      .get("/user/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setStreak(res.data?.user))
      .catch(() => setStreak(null));
  }, [token]);

  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());

  const lastActive = streak?.lastActiveDate ? new Date(streak.lastActiveDate) : null;
  const currentStreak = streak?.currentStreak || 0;

  const activeDays = new Set();
  if (lastActive && currentStreak > 0) {
    for (let i = 0; i < currentStreak; i++) {
      const d = new Date(lastActive);
      d.setDate(lastActive.getDate() - i);
      activeDays.add(d.toDateString());
    }
  }

  if (!token) {
    return (
      <div className="streakWidget">
        <div className="streakHeader">
          <MdLocalFireDepartment className="flame" />
          <Text className="streakTitle">Build a daily study streak</Text>
        </div>
        <Text className="streakSub">Log in and answer a question to start your streak.</Text>
      </div>
    );
  }

  return (
    <div className="streakWidget">
      <div className="streakHeader">
        <MdLocalFireDepartment className="flame" />
        <Text className="streakTitle">
          {currentStreak > 0 ? `${currentStreak}-day streak` : "No streak yet"}
        </Text>
      </div>
      <Text className="streakSub">
        {currentStreak > 0
          ? "Keep it going — study today to extend your streak!"
          : "Answer a question today to start your streak."}
      </Text>
      <div className="weekStrip">
        {DAY_LABELS.map((label, idx) => {
          const d = new Date(weekStart);
          d.setDate(weekStart.getDate() + idx);
          const isActive = activeDays.has(d.toDateString());
          const isToday = d.toDateString() === today.toDateString();
          return (
            <div
              key={idx}
              className={`dayPill ${isActive ? "active" : ""} ${isToday ? "today" : ""}`}
            >
              <span>{label}</span>
              <span className="dayNum">{d.getDate()}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Homepage = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all(SUBJECTS.map((subject) => api.get(`/books/${subject}`)))
      .then((responses) => {
        const allBooks = responses.flatMap((res, idx) =>
          (res.data || []).map((doc) => ({ ...doc, subject: SUBJECTS[idx] }))
        );
        setBooks(allBooks);
      })
      .catch(() => setBooks([]))
      .finally(() => setIsLoading(false));
  }, []);

  const goToBook = (book) => navigate(`/books/${book.subject}/${book._id}`);

  if (isLoading) {
    return (
      <DIV className="homePage">
        <div style={{ display: "flex", justifyContent: "center", padding: "60px 0" }}>
          <Spinner size="xl" color="blue.500" />
        </div>
      </DIV>
    );
  }

  if (books.length === 0) {
    return (
      <DIV className="homePage">
        <div className="recentMain">
          <Heading fontSize={"1.5rem"}>No content yet</Heading>
          <Text>Ask an admin to add some chapters and questions to get started.</Text>
        </div>
      </DIV>
    );
  }

  return (
    <DIV className="homePage">
      <div className="recentMain">
        <Heading fontSize={"1.5rem"}>Recent chapters</Heading>
        <div className="excersizeContainer">
          {books.slice(0, 3).map((book) => (
            <div
              className="detailsContainer"
              key={book._id}
              onClick={() => goToBook(book)}
            >
              <div className="textContainer">
                <Text>{book.questions?.[0]?.title || "Untitled chapter"}</Text>
                <Text style={{ textTransform: "capitalize" }}>{book.subject}</Text>
                <Text>Class {book.class}</Text>
              </div>
              <div className="imageContainer">
                <SubjectBadge subject={book.subject} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mid_container">
        <StreakWidget />
      </div>
      <div className="recentMain">
        <Heading fontSize={"1.5rem"}>Recommended expert solutions</Heading>
        <div className="excersizeContainer">
          {books.map((book) => (
            <div
              className="detailsContainer"
              key={book._id}
              onClick={() => goToBook(book)}
            >
              <div className="imageContainer">
                <SubjectBadge subject={book.subject} />
              </div>
              <div className="textContainer">
                <Text style={{ textTransform: "capitalize" }}>
                  {book.subject} — Class {book.class}
                </Text>
                <Text>{book.questions?.length || 0} questions covered</Text>
                <Text className="solution">
                  <MdVerified />
                  {book.questions?.length || 0} solutions
                </Text>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DIV>
  );
};

export default Homepage;
