import React, { useEffect, useMemo, useState } from "react";
import { styled } from "styled-components";
import { Heading, Text, Spinner, Button } from "@chakra-ui/react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../utils/api";

const StudyPage = () => {
  const params = useParams();
  const token = useSelector((store) => store.auth.token);

  const [book, setBook] = useState(null);
  const [progressMap, setProgressMap] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const requests = [api.get(`/books/${params.subject}/${params.id}`)];
    if (token) {
      requests.push(api.get("/user/me", { headers: { Authorization: `Bearer ${token}` } }));
    }
    Promise.all(requests)
      .then(([bookRes, userRes]) => {
        setBook(bookRes.data);
        if (userRes) {
          const map = {};
          (userRes.data.user.progress || []).forEach((p) => {
            if (p.subject === params.subject && String(p.bookId) === params.id) {
              map[p.questionId] = p.status;
            }
          });
          setProgressMap(map);
        }
      })
      .finally(() => setIsLoading(false));
  }, [params.subject, params.id, token]);

  const questions = book?.questions || [];
  const current = questions[index];
  const knownCount = useMemo(
    () => Object.values(progressMap).filter((s) => s === "known").length,
    [progressMap]
  );

  function markAndNext(status) {
    if (!current) return;
    setProgressMap((prev) => ({ ...prev, [current.id]: status }));

    if (token) {
      api
        .post(
          "/user/progress",
          { subject: params.subject, bookId: params.id, questionId: current.id, status },
          { headers: { Authorization: `Bearer ${token}` } }
        )
        .catch(() => {});
    }

    setFlipped(false);
    setIndex((i) => Math.min(i + 1, questions.length - 1));
  }

  if (isLoading) {
    return (
      <DIV className="centered">
        <Spinner thickness="4px" speed="0.65s" color="blue.500" size="xl" />
      </DIV>
    );
  }

  if (!questions.length) {
    return (
      <DIV className="centered">
        <Text color="gray.500">No flashcards available for this book.</Text>
      </DIV>
    );
  }

  const finished = index >= questions.length - 1 && progressMap[current?.id];

  return (
    <DIV>
      <div className="topBar">
        <Link to={`/books/${params.subject}/${params.id}`} className="backLink">
          ← Back to solutions
        </Link>
        {!token && (
          <Text fontSize="0.85rem" color="orange.500">
            Log in to save your flashcard progress.
          </Text>
        )}
      </div>

      <Heading fontSize="1.6rem" textTransform="capitalize" mb={1}>
        {params.subject} flashcards
      </Heading>
      <Text color="gray.600" mb={4}>
        Card {index + 1} of {questions.length} · {knownCount} known so far
      </Text>

      <div className="progressTrack">
        <div
          className="progressFill"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="cardWrap" onClick={() => setFlipped((f) => !f)}>
        <div className={flipped ? "flashcard flipped" : "flashcard"}>
          <div className="face front">
            {progressMap[current.id] === "known" && <span className="badge known">Known</span>}
            {progressMap[current.id] === "learning" && (
              <span className="badge learning">Still learning</span>
            )}
            <Text fontSize="0.85rem" color="gray.500" mb={2}>
              {current.title} · {current.type}
            </Text>
            <Heading fontSize="1.3rem">{current.question}</Heading>
            <Text className="hint" color="gray.400" fontSize="0.8rem" mt={4}>
              Click to flip
            </Text>
          </div>
          <div className="face back">
            <Text fontSize="0.85rem" color="gray.500" mb={2}>
              Answer
            </Text>
            <Text fontSize="1.05rem">{current.answer}</Text>
            <Text className="hint" color="gray.400" fontSize="0.8rem" mt={4}>
              Click to flip back
            </Text>
          </div>
        </div>
      </div>

      <div className="actions">
        <Button colorScheme="orange" variant="outline" onClick={() => markAndNext("learning")}>
          Still learning
        </Button>
        <Button colorScheme="green" onClick={() => markAndNext("known")}>
          Got it
        </Button>
      </div>

      {finished && (
        <Text textAlign="center" color="green.600" fontWeight="bold" mt={4}>
          You've reached the last card! 🎉
        </Text>
      )}
    </DIV>
  );
};

const DIV = styled.div`
  max-width: 640px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-5);

  &.centered {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 60vh;
  }

  .topBar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-4);
    flex-wrap: wrap;
    gap: var(--space-2);
  }
  .backLink {
    color: var(--color-primary);
    font-weight: 600;
  }

  .progressTrack {
    height: 8px;
    border-radius: 999px;
    background: var(--color-border);
    overflow: hidden;
    margin-bottom: var(--space-6);
  }
  .progressFill {
    height: 100%;
    background: var(--color-primary);
    transition: width 0.2s ease;
  }

  .cardWrap {
    perspective: 1200px;
    cursor: pointer;
    margin-bottom: var(--space-5);
  }
  .flashcard {
    position: relative;
    width: 100%;
    min-height: 260px;
    transition: transform 0.5s;
    transform-style: preserve-3d;
  }
  .flashcard.flipped {
    transform: rotateY(180deg);
  }
  .face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: var(--space-6);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
  }
  .face.back {
    transform: rotateY(180deg);
    background: var(--color-primary-light);
  }
  .badge {
    position: absolute;
    top: 14px;
    right: 14px;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    border-radius: 999px;
    padding: 4px 10px;
  }
  .badge.known {
    background: #d7f5dc;
    color: #1e7a34;
  }
  .badge.learning {
    background: #ffe9cc;
    color: #a15c00;
  }

  .actions {
    display: flex;
    justify-content: center;
    gap: var(--space-3);
  }

  @media (max-width: 500px) {
    padding: var(--space-5) var(--space-3);
    .flashcard {
      min-height: 220px;
    }
    .actions button {
      flex: 1;
    }
  }
`;

export default StudyPage;
