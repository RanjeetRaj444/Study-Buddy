import React, { useEffect, useMemo, useState } from "react";

import Navbar from "./otherComponent/navbar";
import { styled } from "styled-components";

import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useDisclosure,
  Select,
  Textarea,
  useToast,
} from "@chakra-ui/react";
import { useSelector } from "react-redux";
import api from "../../utils/api";

export default function Product() {
  const token = useSelector((store) => store.auth.token);
  const toast = useToast({ position: "top" });

  const [subjects, setSubjects] = useState([]);
  const [subject, setSubject] = useState("");
  const [books, setBooksData] = useState([]);
  const [search, setSearch] = useState("");
  const [expandedChapters, setExpandedChapters] = useState({});
  const [newClass, setNewClass] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [chapterMode, setChapterMode] = useState("existing");
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    type: "Theory",
    question: "",
    answer: "",
  });
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", type: "Theory", question: "", answer: "" });
  const [bulkBookId, setBulkBookId] = useState(null);
  const [bulkChapterTitle, setBulkChapterTitle] = useState("");
  const [bulkText, setBulkText] = useState("");
  const [bulkBusy, setBulkBusy] = useState(false);

  const { isOpen: isCreateOpen, onOpen: onCreateOpen, onClose: onCreateClose } = useDisclosure();
  const { isOpen: isQuestionOpen, onOpen: onQuestionOpen, onClose: onQuestionClose } = useDisclosure();
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure();
  const { isOpen: isBulkOpen, onOpen: onBulkOpen, onClose: onBulkClose } = useDisclosure();

  const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

  function handleApiError(error, fallback) {
    const message = error.response?.data?.message || fallback;
    toast({ title: message, status: "error", duration: 5000, isClosable: true });
  }

  async function getAllData() {
    if (!subject) return;
    try {
      const res = await api.get(`/books/${subject}`);
      setBooksData(res.data);
    } catch (error) {
      handleApiError(error, "Failed to load books.");
    }
  }

  async function createBook() {
    if (!newClass.trim()) {
      toast({ title: "Class is required.", status: "warning", duration: 4000 });
      return;
    }
    try {
      await api.post(`/books/${subject}`, { class: newClass, questions: [] }, authHeaders);
      toast({ title: "Book created.", status: "success", duration: 4000 });
      setNewClass("");
      onCreateClose();
      getAllData();
    } catch (error) {
      handleApiError(error, "Failed to create book (admin access required).");
    }
  }

  async function deleteBook(id) {
    try {
      await api.delete(`/books/${subject}/${id}`, authHeaders);
      toast({ title: "Book deleted.", status: "success", duration: 4000 });
      getAllData();
    } catch (error) {
      handleApiError(error, "Failed to delete book (admin access required).");
    }
  }

  async function addQuestion() {
    if (!newQuestion.title || !newQuestion.question || !newQuestion.answer) {
      toast({ title: "Title, question and answer are required.", status: "warning", duration: 4000 });
      return;
    }
    try {
      await api.post(`/books/${subject}/${selectedBook._id}/questions`, newQuestion, authHeaders);
      toast({ title: "Question added.", status: "success", duration: 4000 });
      setNewQuestion({ title: "", type: "Theory", question: "", answer: "" });
      onQuestionClose();
      getAllData();
    } catch (error) {
      handleApiError(error, "Failed to add question (admin access required).");
    }
  }

  async function deleteQuestion(bookId, questionId) {
    try {
      await api.delete(`/books/${subject}/${bookId}/questions/${questionId}`, authHeaders);
      toast({ title: "Question removed.", status: "success", duration: 4000 });
      getAllData();
    } catch (error) {
      handleApiError(error, "Failed to delete question (admin access required).");
    }
  }

  function openEditQuestion(bookId, question) {
    setEditingQuestion({ bookId, id: question.id });
    setEditForm({ title: question.title, type: question.type, question: question.question, answer: question.answer });
    onEditOpen();
  }

  async function saveEditedQuestion() {
    if (!editForm.title || !editForm.question || !editForm.answer) {
      toast({ title: "Title, question and answer are required.", status: "warning", duration: 4000 });
      return;
    }
    try {
      await api.put(
        `/books/${subject}/${editingQuestion.bookId}/questions/${editingQuestion.id}`,
        editForm,
        authHeaders
      );
      toast({ title: "Question updated.", status: "success", duration: 4000 });
      onEditClose();
      getAllData();
    } catch (error) {
      handleApiError(error, "Failed to update question (admin access required).");
    }
  }

  function openBulkImport(bookId, chapterTitle) {
    setBulkBookId(bookId);
    setBulkChapterTitle(chapterTitle || "");
    setBulkText("");
    onBulkOpen();
  }

  async function submitBulkImport() {
    let parsed;
    try {
      parsed = JSON.parse(bulkText);
      if (!Array.isArray(parsed)) throw new Error("not an array");
    } catch {
      toast({
        title: "Invalid JSON",
        description: 'Paste an array like [{"type":"Theory","question":"...","answer":"..."}]',
        status: "error",
        duration: 6000,
      });
      return;
    }
    if (!bulkChapterTitle.trim()) {
      toast({ title: "Chapter title is required.", status: "warning", duration: 4000 });
      return;
    }
    const questions = parsed.map((q) => ({
      title: bulkChapterTitle.trim(),
      type: q.type === "Numerical" ? "Numerical" : "Theory",
      question: q.question,
      answer: q.answer,
    }));
    if (questions.some((q) => !q.question || !q.answer)) {
      toast({ title: "Every item needs a question and answer.", status: "warning", duration: 4000 });
      return;
    }
    setBulkBusy(true);
    try {
      const res = await api.post(
        `/books/${subject}/${bulkBookId}/questions/bulk`,
        { questions },
        authHeaders
      );
      toast({ title: `${res.data.added} questions imported.`, status: "success", duration: 4000 });
      onBulkClose();
      getAllData();
    } catch (error) {
      handleApiError(error, "Bulk import failed (admin access required).");
    } finally {
      setBulkBusy(false);
    }
  }

  useEffect(() => {
    api
      .get("/books/meta/subjects")
      .then((res) => {
        const list = res.data || [];
        setSubjects(list);
        if (list.length > 0) setSubject((prev) => prev || list[0].subject);
      })
      .catch(() => setSubjects([]));
  }, []);

  useEffect(() => {
    getAllData();
    setExpandedChapters({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject]);

  const q = search.trim().toLowerCase();

  const booksWithChapters = useMemo(() => {
    return books.map((book) => {
      const byTitle = new Map();
      for (const question of book.questions) {
        if (q && !question.title.toLowerCase().includes(q) && !question.question.toLowerCase().includes(q)) continue;
        if (!byTitle.has(question.title)) byTitle.set(question.title, []);
        byTitle.get(question.title).push(question);
      }
      return { ...book, chapters: [...byTitle.entries()].map(([title, qs]) => ({ title, questions: qs })) };
    });
  }, [books, q]);

  function toggleChapter(key) {
    setExpandedChapters((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div>
      <Navbar Path={"Pages / Content"} RouteName={"Content Manager"} />
      <Div>
        <div className="subjectPicker">
          <Select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            width="220px"
            bg="var(--color-bg)"
          >
            {subjects.map((s) => (
              <option key={s.subject} value={s.subject}>
                {s.subject.charAt(0).toUpperCase() + s.subject.slice(1)}
              </option>
            ))}
          </Select>
          <Input
            placeholder="Search chapters or questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            maxW="280px"
            bg="var(--color-bg)"
          />
          <Button colorScheme="whatsapp" onClick={onCreateOpen}>
            + New Book
          </Button>
        </div>

        <div className="productShow">
          {booksWithChapters.length === 0 && <p className="emptyMsg">No books yet for {subject}.</p>}
          {booksWithChapters.map((book) => (
            <div className="bookCard" key={book._id}>
              <div className="bookHeader">
                <div>
                  <h3>
                    {subject.charAt(0).toUpperCase() + subject.slice(1)} — Class {book.class}
                  </h3>
                  <span className="bookMeta">
                    {book.chapters.length} chapters · {book.questions.length} questions
                  </span>
                </div>
                <div>
                  <Button
                    colorScheme="purple"
                    size="xs"
                    onClick={() => {
                      setSelectedBook(book);
                      setChapterMode("new");
                      setNewQuestion({ title: "", type: "Theory", question: "", answer: "" });
                      onQuestionOpen();
                    }}
                  >
                    + Add Chapter
                  </Button>
                  <Button
                    colorScheme="linkedin"
                    size="xs"
                    isDisabled={book.chapters.length === 0}
                    onClick={() => {
                      setSelectedBook(book);
                      setChapterMode("existing");
                      setNewQuestion({ title: book.chapters[0]?.title || "", type: "Theory", question: "", answer: "" });
                      onQuestionOpen();
                    }}
                  >
                    + Add Q&amp;A
                  </Button>
                  <Button colorScheme="red" size="xs" onClick={() => deleteBook(book._id)}>
                    Delete Book
                  </Button>
                </div>
              </div>

              <div className="chapterList">
                {book.chapters.length === 0 && (
                  <p className="emptyMsg" style={{ padding: "6px 0" }}>
                    No chapters yet — click "+ Add Chapter" to create the first one.
                  </p>
                )}
                {book.chapters.map((chapter) => {
                  const key = `${book._id}__${chapter.title}`;
                  const open = !!expandedChapters[key];
                  return (
                    <div className="chapterGroup" key={key}>
                      <button className="chapterToggle" onClick={() => toggleChapter(key)}>
                        <span>{chapter.title}</span>
                        <span className="chapterCount">{chapter.questions.length} Q{open ? " ▲" : " ▼"}</span>
                      </button>
                      {open && (
                        <>
                          <ul className="questionList">
                            {chapter.questions.map((question) => (
                              <li key={question.id}>
                                <span>
                                  <strong>({question.type})</strong> {question.question}
                                </span>
                                <div className="questionActions">
                                  <Button
                                    colorScheme="blue"
                                    variant="outline"
                                    size="xs"
                                    onClick={() => openEditQuestion(book._id, question)}
                                  >
                                    Edit
                                  </Button>
                                  <Button
                                    colorScheme="red"
                                    size="xs"
                                    onClick={() => deleteQuestion(book._id, question.id)}
                                  >
                                    Delete
                                  </Button>
                                </div>
                              </li>
                            ))}
                          </ul>
                          <button
                            className="bulkImportLink"
                            onClick={() => openBulkImport(book._id, chapter.title)}
                          >
                            + Bulk import more Q&amp;A into this chapter
                          </button>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <Modal isOpen={isCreateOpen} onClose={onCreateClose}>
          <ModalOverlay />
          <ModalContent bg="var(--color-surface)" color="var(--color-text)">
            <ModalHeader>Add Book (Class)</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <div className="addBookModel" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p style={{ fontWeight: "600" }}>Subject</p>
                <Input value={subject} isDisabled />
                <p style={{ fontWeight: "600" }}>Class (e.g. 11 or 12)</p>
                <Input value={newClass} onChange={(e) => setNewClass(e.target.value)} />
                <Button colorScheme="whatsapp" onClick={createBook} mt={"10px"}>
                  Create
                </Button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>

        <Modal isOpen={isQuestionOpen} onClose={onQuestionClose}>
          <ModalOverlay />
          <ModalContent bg="var(--color-surface)" color="var(--color-text)">
            <ModalHeader>{chapterMode === "new" ? "Add New Chapter" : "Add Question to Chapter"}</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <div className="addBookModel" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {chapterMode === "new" ? (
                  <>
                    <p style={{ fontWeight: "600" }}>New chapter title</p>
                    <Input
                      placeholder="e.g. Diversity in the Living World"
                      value={newQuestion.title}
                      onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                    />
                  </>
                ) : (
                  <>
                    <p style={{ fontWeight: "600" }}>Chapter</p>
                    <Select
                      value={newQuestion.title}
                      onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                    >
                      {(selectedBook?.questions || [])
                        .reduce((acc, qn) => (acc.includes(qn.title) ? acc : [...acc, qn.title]), [])
                        .map((title) => (
                          <option key={title} value={title}>
                            {title}
                          </option>
                        ))}
                    </Select>
                  </>
                )}
                <p style={{ fontWeight: "600" }}>Type</p>
                <Select
                  value={newQuestion.type}
                  onChange={(e) => setNewQuestion({ ...newQuestion, type: e.target.value })}
                >
                  <option value="Theory">Theory</option>
                  <option value="Numerical">Numerical</option>
                </Select>
                <p style={{ fontWeight: "600" }}>Question</p>
                <Textarea
                  rows="4"
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                />
                <p style={{ fontWeight: "600" }}>Answer</p>
                <Textarea
                  rows="4"
                  value={newQuestion.answer}
                  onChange={(e) => setNewQuestion({ ...newQuestion, answer: e.target.value })}
                />
                <Button colorScheme="whatsapp" onClick={addQuestion} mt={"10px"}>
                  {chapterMode === "new" ? "Create Chapter" : "Add Question"}
                </Button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>

        <Modal isOpen={isEditOpen} onClose={onEditClose}>
          <ModalOverlay />
          <ModalContent bg="var(--color-surface)" color="var(--color-text)">
            <ModalHeader>Edit Question</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p style={{ fontWeight: "600" }}>Chapter / Topic title</p>
                <Input
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                />
                <p style={{ fontWeight: "600" }}>Type</p>
                <Select
                  value={editForm.type}
                  onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                >
                  <option value="Theory">Theory</option>
                  <option value="Numerical">Numerical</option>
                </Select>
                <p style={{ fontWeight: "600" }}>Question</p>
                <Textarea
                  rows="4"
                  value={editForm.question}
                  onChange={(e) => setEditForm({ ...editForm, question: e.target.value })}
                />
                <p style={{ fontWeight: "600" }}>Answer</p>
                <Textarea
                  rows="4"
                  value={editForm.answer}
                  onChange={(e) => setEditForm({ ...editForm, answer: e.target.value })}
                />
                <Button colorScheme="blue" onClick={saveEditedQuestion} mt={"10px"}>
                  Save Changes
                </Button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>

        <Modal isOpen={isBulkOpen} onClose={onBulkClose} size="xl">
          <ModalOverlay />
          <ModalContent bg="var(--color-surface)" color="var(--color-text)">
            <ModalHeader>Bulk Import Questions</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p style={{ fontWeight: "600" }}>Chapter title</p>
                <Input
                  value={bulkChapterTitle}
                  onChange={(e) => setBulkChapterTitle(e.target.value)}
                />
                <p style={{ fontWeight: "600" }}>
                  Paste a JSON array — every item needs <code>question</code> and <code>answer</code>
                  (<code>type</code> optional, defaults to Theory)
                </p>
                <Textarea
                  rows="10"
                  fontFamily="monospace"
                  fontSize="0.82rem"
                  placeholder={
                    '[\n  {"type": "Theory", "question": "What is photosynthesis?", "answer": "..."},\n  {"type": "Numerical", "question": "Calculate...", "answer": "..."}\n]'
                  }
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                />
                <Button colorScheme="whatsapp" onClick={submitBulkImport} isLoading={bulkBusy} mt={"10px"}>
                  Import
                </Button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Div>
    </div>
  );
}
const Div = styled.div`
width: 100%;
border-radius: var(--radius-md);
background-color: var(--color-surface);
border: 1px solid var(--color-border);
overflow-y: auto;
padding:16px;
position: relative;

.subjectPicker{
  display:flex;
  gap:10px;
  margin-bottom:14px;
  align-items:center;
  flex-wrap: wrap;
}
.emptyMsg{
  color: var(--color-muted);
  text-align: center;
  padding: 30px 0;
}
.productShow{
  display: grid;
  grid-template-columns: 48% 48%;
  justify-content: space-around;
  gap: 10px;
  max-height: 560px;
  overflow-y: auto;
}
.bookCard{
    display: flex;
    flex-direction: column;
    padding:14px;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    margin-bottom:10px;
    gap:10px;
    background: var(--color-bg);
}
.bookHeader{
  display:flex;
  justify-content: space-between;
  align-items:flex-start;
  flex-wrap: wrap;
  gap: 8px;
}
.bookHeader>div:first-child{
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.bookHeader>div:first-child>h3{
    font-weight:bold;
    color: var(--color-text);
}
.bookMeta{
  font-size: 0.78rem;
  color: var(--color-muted);
}
.bookHeader>div:last-child{
    display: flex;
    gap:10px;
}
.chapterList{
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.chapterGroup{
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.chapterToggle{
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--color-surface);
  border: none;
  padding: 8px 10px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text);
  text-align: left;
}
.chapterCount{
  color: var(--color-muted);
  font-weight: 500;
  font-size: 0.78rem;
  flex-shrink: 0;
}
.questionList{
  list-style:none;
  padding: 6px 10px;
  display:flex;
  flex-direction:column;
  gap:8px;
  background: var(--color-surface);
}
.questionList li{
  display:flex;
  justify-content: space-between;
  align-items:center;
  gap: 10px;
  font-size: 0.82rem;
  color: var(--color-text);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 6px;
}
.questionActions{
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}
.bulkImportLink{
  background: none;
  border: none;
  border-top: 1px dashed var(--color-border);
  color: var(--color-primary);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 8px 10px;
  cursor: pointer;
  text-align: left;
}
.bulkImportLink:hover{
  text-decoration: underline;
}


@media screen and (max-width:1000px){
  .productShow{
    display: flex;
    flex-direction: column;
  }
}
@media screen and (max-width:500px){
  .bookHeader{
    flex-direction: column;
    align-items: flex-start;
}
  .questionList li{
    flex-direction: column;
    align-items: flex-start;
  }
}

`;
