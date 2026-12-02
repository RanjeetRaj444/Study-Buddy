import React, { useEffect, useState } from "react";
import { styled } from "styled-components";
import { Heading, Text, Spinner, Button } from "@chakra-ui/react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuiz(questions, extraAnswers) {
  const pool = questions.map((q) => q.answer).filter(Boolean);
  const siblingPool = extraAnswers.filter((a) => !pool.includes(a));

  return shuffle(questions).map((q) => {
    const wrongCandidates = shuffle(
      [...pool.filter((a) => a !== q.answer), ...siblingPool].filter((a) => a !== q.answer)
    );
    const uniqueWrong = [];
    for (const candidate of wrongCandidates) {
      if (!uniqueWrong.includes(candidate) && candidate !== q.answer) {
        uniqueWrong.push(candidate);
      }
      if (uniqueWrong.length === 3) break;
    }
    const options = shuffle([q.answer, ...uniqueWrong]);
    return { ...q, options, correct: q.answer };
  });
}

const QuizPage = () => {
  const params = useParams();
  const [book, setBook] = useState(null);
  const [siblingAnswers, setSiblingAnswers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quiz, setQuiz] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      api.get(`/books/${params.subject}/${params.id}`),
      api.get(`/books/${params.subject}`).catch(() => ({ data: [] })),
    ])
      .then(([bookRes, subjectRes]) => {
        setBook(bookRes.data);
        const others = (subjectRes.data || [])
          .filter((b) => b._id !== bookRes.data._id)
          .flatMap((b) => b.questions || [])
          .map((q) => q.answer)
          .filter(Boolean);
        setSiblingAnswers(others);
      })
      .finally(() => setIsLoading(false));
  }, [params.subject, params.id]);

  useEffect(() => {
    if (!book?.questions?.length) return;
    setQuiz(buildQuiz(book.questions, siblingAnswers));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }, [book, siblingAnswers, seed]);

  const current = quiz[index];
  const total = quiz.length;

  function pickOption(option) {
    if (selected) return;
    setSelected(option);
    if (option === current.correct) {
      setScore((s) => s + 1);
    }
  }

  function next() {
    if (index + 1 >= total) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  function retake() {
    setSeed((s) => s + 1);
  }

  if (isLoading) {
    return (
      <DIV className="centered">
        <Spinner thickness="4px" speed="0.65s" color="blue.500" size="xl" />
      </DIV>
    );
  }

  if (!total) {
    return (
      <DIV className="centered">
        <Text color="gray.500">No questions available to build a quiz from.</Text>
      </DIV>
    );
  }

  if (done) {
    const pct = Math.round((score / total) * 100);
    return (
      <DIV className="centered">
        <div className="resultCard">
          <Heading fontSize="1.4rem" mb={2}>
            Quiz complete!
          </Heading>
          <Text fontSize="2.2rem" fontWeight="bold" color="var(--color-primary)">
            {score}/{total}
          </Text>
          <Text color="gray.500" mb={5}>
            {pct}% correct
          </Text>
          <div className="resultActions">
            <Button colorScheme="purple" onClick={retake}>
              Retake quiz
            </Button>
            <Link to={`/study/${params.subject}/${params.id}`}>
              <Button variant="outline">Review in flashcards</Button>
            </Link>
            <Link to={`/books/${params.subject}/${params.id}`}>
              <Button variant="ghost">Back to solutions</Button>
            </Link>
          </div>
        </div>
      </DIV>
    );
  }

  return (
    <DIV>
      <div className="topBar">
        <Link to={`/books/${params.subject}/${params.id}`} className="backLink">
          ← Back to solutions
        </Link>
        <Text fontSize="0.85rem" color="gray.500">
          Question {index + 1} of {total}
        </Text>
      </div>

      <div className="progressTrack">
        <div className="progressFill" style={{ width: `${((index + 1) / total) * 100}%` }} />
      </div>

      <Text fontSize="0.85rem" color="gray.500" mb={2}>
        {current.title} · {current.type}
      </Text>
      <Heading fontSize="1.25rem" mb={5}>
        {current.question}
      </Heading>

      <div className="options">
        {current.options.map((option, i) => {
          let cls = "option";
          if (selected) {
            if (option === current.correct) cls += " correct";
            else if (option === selected) cls += " wrong";
          }
          return (
            <button key={i} className={cls} onClick={() => pickOption(option)} disabled={!!selected}>
              {option}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="nextRow">
          <Button colorScheme="purple" onClick={next}>
            {index + 1 >= total ? "See results" : "Next question"}
          </Button>
        </div>
      )}
    </DIV>
  );
};

const DIV = styled.div`
  max-width: 680px;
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
    margin-bottom: var(--space-5);
  }
  .progressFill {
    height: 100%;
    background: var(--color-primary);
    transition: width 0.2s ease;
  }

  .options {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    margin-bottom: var(--space-5);
  }
  .option {
    text-align: left;
    padding: var(--space-4);
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text);
    cursor: pointer;
    font-size: 0.95rem;
    transition: border-color 0.15s ease, background 0.15s ease;
  }
  .option:hover:not(:disabled) {
    border-color: var(--color-primary);
    background: var(--color-primary-light);
  }
  .option:disabled {
    cursor: default;
  }
  .option.correct {
    border-color: #2f9e44;
    background: #d7f5dc;
    color: #1e7a34;
    font-weight: 600;
  }
  .option.wrong {
    border-color: #e03131;
    background: #ffe3e3;
    color: #a61e1e;
    font-weight: 600;
  }

  .nextRow {
    display: flex;
    justify-content: flex-end;
  }

  .resultCard {
    text-align: center;
    padding: var(--space-6);
    border-radius: var(--radius-lg);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    box-shadow: var(--shadow-md);
  }
  .resultActions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-3);
  }

  @media (max-width: 500px) {
    padding: var(--space-5) var(--space-3);
  }
`;

export default QuizPage;
