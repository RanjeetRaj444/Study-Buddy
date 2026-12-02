import React, { useEffect, useMemo, useState } from "react";
import { styled } from "styled-components";
import { Heading, Text, Spinner, Button, Badge, useToast } from "@chakra-ui/react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../utils/api";

// Deterministic pseudo-due-date for a chapter, so the same chapter always shows the
// same assignment window instead of a new random date on every visit.
function dueDateFor(bookId, chapterTitle) {
  let hash = 0;
  const key = `${bookId}-${chapterTitle}`;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const daysOut = (hash % 10) + 3; // due 3-12 days from now
  const d = new Date();
  d.setDate(d.getDate() + daysOut);
  return d;
}

const AssignmentsPage = () => {
  const params = useParams();
  const toast = useToast({ position: "top" });
  const token = useSelector((store) => store.auth.token);
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    api
      .get(`/books/${params.subject}/${params.id}`)
      .then((res) => setBook(res.data))
      .catch(() => setBook(null))
      .finally(() => setIsLoading(false));
  }, [params.subject, params.id]);

  useEffect(() => {
    if (!token) return;
    api
      .get("/user/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setCompleted(res.data.user.completedAssignments || []))
      .catch(() => {});
  }, [token]);

  const chapters = useMemo(() => {
    const byTitle = new Map();
    for (const q of book?.questions || []) {
      if (!byTitle.has(q.title)) byTitle.set(q.title, []);
      byTitle.get(q.title).push(q);
    }
    return [...byTitle.entries()].map(([title, questions]) => ({
      title,
      questions,
      dueDate: dueDateFor(params.id, title),
    }));
  }, [book, params.id]);

  function isDone(title) {
    return completed.some(
      (a) => a.subject === params.subject && String(a.bookId) === params.id && a.chapterTitle === title
    );
  }

  function markComplete(title) {
    if (!token) {
      toast({ title: "Log in to track assignment completion.", status: "info", duration: 4000 });
      return;
    }
    api
      .post(
        "/user/assignments/complete",
        { subject: params.subject, bookId: params.id, chapterTitle: title },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        setCompleted(res.data.completedAssignments || []);
        toast({ title: "Assignment marked complete!", status: "success", duration: 3000 });
      })
      .catch(() => {
        toast({ title: "Failed to update assignment.", status: "error", duration: 4000 });
      });
  }

  if (isLoading) {
    return (
      <DIV>
        <Spinner thickness="4px" speed="0.65s" color="blue.500" size="xl" />
      </DIV>
    );
  }

  if (!book) {
    return (
      <DIV>
        <Text color="red.500">Couldn't load this book's assignments.</Text>
      </DIV>
    );
  }

  return (
    <DIV>
      <div className="header">
        <Text className="muted" fontWeight="bold" textTransform="capitalize">
          {book.subject} — Class {book.class}
        </Text>
        <Heading fontSize="1.8rem">Chapter assignments</Heading>
        <Text className="muted">
          One assignment per chapter, built from its real exercise questions. Mark a chapter
          complete once you've worked through every question in it.
        </Text>
      </div>

      <div className="list">
        {chapters.map((chapter, idx) => {
          const done = isDone(chapter.title);
          const theoryCount = chapter.questions.filter((q) => q.type === "Theory").length;
          const numericalCount = chapter.questions.filter((q) => q.type === "Numerical").length;
          return (
            <div className={`card ${done ? "done" : ""}`} key={chapter.title}>
              <div className="cardTop">
                <Badge colorScheme={done ? "green" : "orange"}>
                  {done ? "Completed" : "Pending"}
                </Badge>
                <Text className="dueDate">
                  Due {chapter.dueDate.toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                </Text>
              </div>
              <Heading fontSize="1.15rem">
                Assignment {idx + 1}: {chapter.title}
              </Heading>
              <Text className="muted" fontSize="0.9rem">
                {chapter.questions.length} question{chapter.questions.length !== 1 ? "s" : ""}
                {theoryCount > 0 ? ` · ${theoryCount} theory` : ""}
                {numericalCount > 0 ? ` · ${numericalCount} numerical` : ""}
              </Text>
              <div className="cardActions">
                <Link to={`/books/${params.subject}/${params.id}`}>
                  <Button size="sm" variant="outline" colorScheme="purple">
                    Open chapter
                  </Button>
                </Link>
                <Button
                  size="sm"
                  colorScheme="green"
                  isDisabled={done}
                  onClick={() => markComplete(chapter.title)}
                >
                  {done ? "✓ Done" : "Mark complete"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </DIV>
  );
};

const DIV = styled.div`
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-6) var(--space-5);
  min-height: 70vh;

  .muted {
    color: var(--color-muted);
  }

  .header {
    margin-bottom: var(--space-6);
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: var(--space-5);
  }

  .card {
    background: var(--color-surface);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    border: 1.5px solid var(--color-border);
    padding: var(--space-5);
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }
  .card.done {
    border-color: #40c057;
  }

  .cardTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .dueDate {
    font-size: 0.85rem;
    color: var(--color-muted);
    font-weight: 600;
  }
  .cardActions {
    display: flex;
    gap: var(--space-2);
    margin-top: var(--space-3);
    flex-wrap: wrap;
  }

  @media (max-width: 600px) {
    padding: var(--space-5) var(--space-3);
    .list {
      grid-template-columns: 1fr;
    }
  }
`;

export default AssignmentsPage;
