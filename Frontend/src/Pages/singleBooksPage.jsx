import { Box, Heading, Text, Button, Spinner, useToast, Textarea } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { styled } from "styled-components";
import { MdVerified, MdBookmarkBorder, MdBookmark } from "react-icons/md";
import { useSelector } from "react-redux";
import {
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
} from "@chakra-ui/react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api";

const PAGE_SIZE = 10;

const SingleBooksPage = () => {
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [notesMap, setNotesMap] = useState({});
  const [openNoteId, setOpenNoteId] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");
  const toast = useToast({ position: "top" });

  const params = useParams();
  const token = useSelector((store) => store.auth.token);

  // Chapter index is cheap: titles + counts only, no question/answer text yet.
  const [meta, setMeta] = useState(null);
  const [metaLoading, setMetaLoading] = useState(true);

  // Each chapter's questions are only fetched, page by page, once the user
  // actually opens that chapter's accordion panel — so a chapter with 100+
  // questions never forces the whole book to be downloaded up front.
  const [chapterState, setChapterState] = useState({}); // title -> { questions, page, totalPages, total, loading }

  useEffect(() => {
    setMetaLoading(true);
    api
      .get(`/books/${params.subject}/${params.id}/chapters`)
      .then((res) => setMeta(res.data))
      .catch(() => setMeta(null))
      .finally(() => setMetaLoading(false));
  }, [params.subject, params.id]);

  useEffect(() => {
    if (!token) return;
    api
      .get("/user/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        const map = {};
        (res.data.user.notes || []).forEach((n) => {
          if (n.subject === params.subject && String(n.bookId) === params.id) {
            map[n.questionId] = n.text;
          }
        });
        setNotesMap(map);
      })
      .catch(() => {});
  }, [token, params.subject, params.id]);

  function loadChapterPage(title, page) {
    setChapterState((prev) => ({
      ...prev,
      [title]: { ...(prev[title] || { questions: [] }), loading: true },
    }));
    api
      .get(
        `/books/${params.subject}/${params.id}/chapters/${encodeURIComponent(title)}/questions`,
        { params: { page, limit: PAGE_SIZE } }
      )
      .then((res) => {
        const { questions, page: p, totalPages, total } = res.data;
        setChapterState((prev) => ({
          ...prev,
          [title]: {
            questions: p === 1 ? questions : [...(prev[title]?.questions || []), ...questions],
            page: p,
            totalPages,
            total,
            loading: false,
          },
        }));
      })
      .catch(() => {
        setChapterState((prev) => ({ ...prev, [title]: { ...(prev[title] || {}), loading: false } }));
      });
  }

  function handleAccordionChange(expandedIndexes) {
    const indexes = Array.isArray(expandedIndexes) ? expandedIndexes : [expandedIndexes];
    indexes.forEach((idx) => {
      const chapter = meta?.chapters?.[idx];
      if (chapter && !chapterState[chapter.title]) {
        loadChapterPage(chapter.title, 1);
      }
    });
  }

  function handleOpenNote(questionId) {
    setOpenNoteId((prev) => (prev === questionId ? null : questionId));
    setNoteDraft(notesMap[questionId] || "");
  }

  function handleSaveNote(questionId) {
    if (!token) {
      toast({ title: "Log in to save notes.", status: "info", duration: 4000 });
      return;
    }
    api
      .post(
        "/user/notes",
        { subject: params.subject, bookId: params.id, questionId, text: noteDraft },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        setNotesMap((prev) => ({ ...prev, [questionId]: noteDraft }));
        setOpenNoteId(null);
        toast({ title: "Note saved.", status: "success", duration: 3000 });
      })
      .catch(() => {
        toast({ title: "Failed to save note.", status: "error", duration: 4000 });
      });
  }

  const handleBookmark = (questionId) => {
    if (!token) {
      toast({ title: "Log in to bookmark questions.", status: "info", duration: 4000 });
      return;
    }
    api
      .post(
        "/user/bookmarks",
        { subject: params.subject, bookId: params.id, questionId },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        setBookmarkedIds((prev) => [...prev, questionId]);
        toast({ title: "Bookmarked!", status: "success", duration: 3000 });
      })
      .catch((err) => {
        toast({
          title: err.response?.data?.message || "Failed to bookmark.",
          status: "error",
          duration: 4000,
        });
      });
  };

  if (metaLoading) {
    return (
      <DIV>
        <Spinner thickness="4px" speed="0.65s" emptyColor="gray.200" color="blue.500" size="xl" />
      </DIV>
    );
  }

  if (!meta) {
    return (
      <DIV>
        <Text color="red.500">Couldn't load this book right now.</Text>
      </DIV>
    );
  }

  const totalQuestions = meta.chapters.reduce((sum, c) => sum + c.count, 0);

  return (
    <DIV>
      <div className="mainDiv">
        <Text fontWeight="bold" mb={2} textTransform="capitalize" className="muted">
          Subjects / {meta.subject}
        </Text>
        <div className="bookDetailsContainer">
          <div className="imgContainer">
            <div className="subjectIcon">{meta.subject?.charAt(0).toUpperCase()}</div>
          </div>
          <div className="textContainer">
            <Heading fontSize="1.5rem" textTransform="capitalize">
              {meta.subject} — Class {meta.class}
            </Heading>
            <Text fontWeight="bold" className="muted">
              {meta.chapters.length} chapter{meta.chapters.length !== 1 ? "s" : ""} · {totalQuestions} questions
            </Text>
          </div>
        </div>
        <div className="solHead">
          <Text fontWeight="bold">Textbook solutions</Text>
          <span className="solution">
            <MdVerified />
            Verified
          </span>
          <div style={{ marginLeft: "auto", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <Link to={`/study/${params.subject}/${params.id}`}>
              <Button size="sm" colorScheme="purple" variant="outline">
                Study with flashcards
              </Button>
            </Link>
            <Link to={`/quiz/${params.subject}/${params.id}`}>
              <Button size="sm" colorScheme="purple">
                Take a practice test
              </Button>
            </Link>
            <Link to={`/assignments/${params.subject}/${params.id}`}>
              <Button size="sm" colorScheme="orange" variant="outline">
                View assignments
              </Button>
            </Link>
          </div>
        </div>
        <div className="chapterContainer">
          <Accordion className="showHide" allowMultiple onChange={handleAccordionChange}>
            {meta.chapters.map((chapter, ci) => {
              const state = chapterState[chapter.title];
              return (
                <AccordionItem key={chapter.title} className="chapterDetails">
                  <h2>
                    <AccordionButton>
                      <Box className="chapter" as="span" flex="1" textAlign="left">
                        Chapter {ci + 1}: {chapter.title}
                        <span className="chapterCount">
                          {chapter.count} question{chapter.count !== 1 ? "s" : ""}
                        </span>
                      </Box>
                      <AccordionIcon />
                    </AccordionButton>
                  </h2>
                  <AccordionPanel className="exercise" pb={4}>
                    {!state || (state.loading && !state.questions?.length) ? (
                      <Box display="flex" justifyContent="center" py={4}>
                        <Spinner size="md" color="blue.500" />
                      </Box>
                    ) : (
                      <div className="chapterQaList">
                        {state.questions.map((ele) => (
                          <div className="qa" key={ele.id}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                                gap: "8px",
                              }}
                            >
                              <Heading fontSize="1.05rem" mb={2}>
                                Q : {ele.question}
                              </Heading>
                              <div style={{ display: "flex", gap: "4px", flexShrink: 0 }}>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  aria-label="Add or edit a note"
                                  onClick={() => handleOpenNote(ele.id)}
                                >
                                  {notesMap[ele.id] ? "📝" : "🖊️"}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  aria-label="Bookmark this question"
                                  isDisabled={bookmarkedIds.includes(ele.id)}
                                  onClick={() => handleBookmark(ele.id)}
                                >
                                  {bookmarkedIds.includes(ele.id) ? (
                                    <MdBookmark color="#4d4dec" size="1.3em" />
                                  ) : (
                                    <MdBookmarkBorder size="1.3em" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            <Text fontSize="0.97rem" className="answerText">
                              <strong>Answer :</strong> {ele.answer}
                            </Text>
                            {notesMap[ele.id] && openNoteId !== ele.id && (
                              <Box className="noteDisplay">
                                <Text fontSize="0.85rem" className="muted">
                                  <strong>Your note:</strong> {notesMap[ele.id]}
                                </Text>
                                <Button size="xs" variant="link" onClick={() => handleOpenNote(ele.id)}>
                                  Edit
                                </Button>
                              </Box>
                            )}
                            {openNoteId === ele.id && (
                              <Box className="noteEditor">
                                <Textarea
                                  size="sm"
                                  placeholder="Write a personal note for this question..."
                                  value={noteDraft}
                                  onChange={(e) => setNoteDraft(e.target.value)}
                                />
                                <div className="noteActions">
                                  <Button size="xs" onClick={() => setOpenNoteId(null)}>
                                    Cancel
                                  </Button>
                                  <Button size="xs" colorScheme="blue" onClick={() => handleSaveNote(ele.id)}>
                                    Save note
                                  </Button>
                                </div>
                              </Box>
                            )}
                          </div>
                        ))}
                        {state.page < state.totalPages && (
                          <Box textAlign="center" mt={2}>
                            <Button
                              size="sm"
                              variant="outline"
                              colorScheme="blue"
                              isLoading={state.loading}
                              onClick={() => loadChapterPage(chapter.title, state.page + 1)}
                            >
                              Load more questions ({state.questions.length} / {state.total})
                            </Button>
                          </Box>
                        )}
                      </div>
                    )}
                  </AccordionPanel>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
        <Box className="infoBox">
          <Text fontSize="0.95rem" textTransform="capitalize">
            At StudyBuddy, we're giving you the tools you need to take on {meta.subject} without
            having to carry around solutions manuals or printing out PDFs! Now, with
            expert-verified solutions for Class {meta.class} {meta.subject}, you'll learn how to
            solve your toughest homework problems, with step-by-step answers to every chapter
            exercise above.
          </Text>
        </Box>
      </div>
    </DIV>
  );
};

const DIV = styled.div`
  background: var(--color-bg);
  min-height: 100vh;
  padding: 2rem;
  display: flex;
  justify-content: center;

  .mainDiv {
    width: 90%;
    max-width: 1000px;
    padding: 32px 40px;
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    display: flex;
    flex-direction: column;
    gap: 40px;
    border: 1.5px solid var(--color-border);
  }

  .muted {
    color: var(--color-muted);
  }

  .bookDetailsContainer {
    display: flex;
    align-items: center;
    gap: 36px;
    flex-wrap: wrap;
    padding-bottom: 18px;
    border-bottom: 1.5px solid var(--color-border);
  }
  .subjectIcon {
    width: 90px;
    height: 90px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    font-weight: 800;
    color: #fff;
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
    box-shadow: var(--shadow-sm);
  }
  .textContainer {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .textContainer h2,
  .textContainer h1 {
    color: var(--color-primary);
    font-weight: 700;
  }

  .solHead {
    display: flex;
    align-items: center;
    gap: 18px;
    margin: 8px 0;
    flex-wrap: wrap;
  }
  .solution {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--color-primary-light);
    color: var(--color-primary-dark);
    border-radius: 18px;
    font-weight: 700;
    font-size: 1.05rem;
    padding: 6px 22px;
    box-shadow: var(--shadow-sm);
    letter-spacing: 0.5px;
  }
  .solution svg {
    color: #2b8a3e;
    font-size: 1.3em;
    vertical-align: middle;
  }

  .chapterContainer {
    margin-top: 10px;
  }
  .showHide {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .chapterDetails {
    background-color: var(--color-bg);
    border-radius: 14px;
    padding: 14px 22px;
    box-shadow: var(--shadow-sm);
    border: 1.5px solid var(--color-border);
    transition: box-shadow 0.2s, border 0.2s;
  }
  .chapterDetails:focus-within,
  .chapterDetails:hover {
    box-shadow: var(--shadow-md);
    border: 1.5px solid var(--color-primary);
  }
  .chapter {
    font-weight: 700;
    color: var(--color-primary);
    font-size: 1.08rem;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .chapterCount {
    font-weight: 500;
    font-size: 0.85rem;
    color: var(--color-muted);
  }
  .exercise {
    background: var(--color-surface);
    border-radius: 8px;
    margin-top: 8px;
    padding: 12px 16px;
    border: 1px solid var(--color-border);
  }
  .chapterQaList {
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  .qa {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-bottom: 18px;
    border-bottom: 1px solid var(--color-border);
  }
  .qa:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
  .qa h2,
  .qa h3,
  .qa h4 {
    color: var(--color-primary);
    font-weight: 600;
  }
  .answerText {
    color: var(--color-text);
  }
  .noteDisplay {
    background: var(--color-primary-light);
    border: 1px solid var(--color-border);
    border-radius: 8px;
    padding: 8px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .noteEditor {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .noteActions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }

  .infoBox {
    background: var(--color-bg);
    border-radius: 14px;
    padding: 20px 24px;
    margin-top: 18px;
    box-shadow: var(--shadow-sm);
    border: 1.5px solid var(--color-border);
    font-size: 1.01rem;
    color: var(--color-primary);
    line-height: 1.7;
  }

  @media (max-width: 900px) {
    .mainDiv {
      width: 98%;
      padding: 16px 4vw;
      border-radius: 14px;
    }
    .bookDetailsContainer {
      flex-direction: column;
      align-items: flex-start;
      gap: 18px;
      padding-bottom: 10px;
    }
    .chapterDetails {
      padding: 10px 8px;
    }
    .infoBox {
      padding: 14px 8px;
    }
  }

  @media (max-width: 600px) {
    padding: 0.8rem;
    .mainDiv {
      width: 100%;
      padding: 8px 2vw;
      box-shadow: none;
    }
    .chapterDetails {
      padding: 8px 4px;
      border-radius: 8px;
    }
    .infoBox {
      padding: 10px 4px;
      font-size: 0.97rem;
      border-radius: 8px;
    }
    .solHead {
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }
  }
`;

export default SingleBooksPage;
