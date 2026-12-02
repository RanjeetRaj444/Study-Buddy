import React, { useEffect, useMemo, useState } from "react";
import { styled } from "styled-components";
import { Heading, Text, Spinner, Button } from "@chakra-ui/react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../utils/api";

const BrowsePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [subjects, setSubjects] = useState([]);
  const [subject, setSubject] = useState(searchParams.get("subject") || null);
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get("/books/meta/subjects")
      .then((res) => {
        const list = res.data || [];
        setSubjects(list);
        const wanted = searchParams.get("subject");
        if (!wanted || !list.some((s) => s.subject === wanted)) {
          setSubject(list[0]?.subject || null);
        }
      })
      .catch(() => setSubjects([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!subject) return;
    setIsLoading(true);
    setError(false);
    api
      .get(`/books/${subject}`)
      .then((res) => setBooks(res.data))
      .catch(() => setError(true))
      .finally(() => setIsLoading(false));
  }, [subject]);

  function handleSelectSubject(key) {
    setSubject(key);
    setSearchParams({ subject: key });
  }

  const cards = useMemo(
    () =>
      books.map((book) => {
        const chapters = new Set((book.questions || []).map((q) => q.title));
        return {
          id: book._id,
          class: book.class,
          chapterCount: chapters.size,
          questionCount: (book.questions || []).length,
        };
      }),
    [books]
  );

  return (
    <DIV>
      <div className="header">
        <Heading fontSize="2rem" className="title">
          Browse textbooks
        </Heading>
        <Text color="gray.600">
          Pick a subject and jump straight into a chapter's questions and solutions.
        </Text>
      </div>

      <div className="tabs">
        {subjects.map((s) => (
          <button
            key={s.subject}
            className={subject === s.subject ? "tab active" : "tab"}
            style={{ textTransform: "capitalize" }}
            onClick={() => handleSelectSubject(s.subject)}
          >
            {s.subject}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="centered">
          <Spinner thickness="4px" speed="0.65s" color="blue.500" size="xl" />
        </div>
      ) : error ? (
        <div className="centered">
          <Text color="red.500">Couldn't load books right now. Please try again.</Text>
        </div>
      ) : cards.length === 0 ? (
        <div className="centered">
          <Text color="gray.500">No books found for this subject yet.</Text>
        </div>
      ) : (
        <div className="grid">
          {cards.map((card) => (
            <Link key={card.id} to={`/books/${subject}/${card.id}`} className="card">
              <div className="cardBadge" style={{ textTransform: "capitalize" }}>{subject}</div>
              <Heading fontSize="1.2rem" className="cardTitle">
                Class {card.class}
              </Heading>
              <Text color="gray.600" fontSize="0.9rem">
                {card.chapterCount} chapter{card.chapterCount !== 1 ? "s" : ""} ·{" "}
                {card.questionCount} question{card.questionCount !== 1 ? "s" : ""}
              </Text>
              <Button size="sm" colorScheme="blue" mt={3} alignSelf="flex-start">
                View solutions
              </Button>
            </Link>
          ))}
        </div>
      )}
    </DIV>
  );
};

const DIV = styled.div`
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-6) var(--space-5);

  .header {
    margin-bottom: var(--space-5);
  }
  .title {
    margin-bottom: var(--space-2);
  }
  .tabs {
    display: flex;
    gap: var(--space-2);
    margin-bottom: var(--space-6);
    flex-wrap: wrap;
  }
  .tab {
    padding: 10px 20px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--color-border);
    background: var(--color-surface);
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .tab:hover {
    border-color: var(--color-primary);
  }
  .tab.active {
    background: var(--color-primary);
    border-color: var(--color-primary);
    color: white;
  }
  .centered {
    display: flex;
    justify-content: center;
    padding: var(--space-8) 0;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: var(--space-5);
  }
  .card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: var(--space-5);
    background: var(--color-surface);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--color-border);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .card:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md);
  }
  .cardBadge {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--color-primary);
    background: var(--color-primary-light);
    border-radius: 999px;
    padding: 4px 10px;
    margin-bottom: var(--space-3);
  }
  .cardTitle {
    margin-bottom: var(--space-1);
  }

  @media (max-width: 600px) {
    padding: var(--space-5) var(--space-3);
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: var(--space-3);
    }
  }
`;

export default BrowsePage;
