import React, { useEffect, useState } from "react";

import Navbar from "./otherComponent/navbar";
import { styled } from "styled-components";

import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  useDisclosure,
  Select,
  useToast,
} from "@chakra-ui/react";
import { useSelector } from "react-redux";
import api from "../../utils/api";

const SUBJECTS = ["biology", "chemistry", "physics"];

export default function Product() {
  const token = useSelector((store) => store.auth.token);
  const toast = useToast({ position: "top" });

  const [subject, setSubject] = useState("biology");
  const [books, setBooksData] = useState([]);
  const [newClass, setNewClass] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    type: "Theory",
    question: "",
    answer: "",
  });

  const { isOpen: isCreateOpen, onOpen: onCreateOpen, onClose: onCreateClose } = useDisclosure();
  const { isOpen: isQuestionOpen, onOpen: onQuestionOpen, onClose: onQuestionClose } = useDisclosure();

  const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

  function handleApiError(error, fallback) {
    const message = error.response?.data?.message || fallback;
    toast({ title: message, status: "error", duration: 5000, isClosable: true });
  }

  async function getAllData() {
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

  useEffect(() => {
    getAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject]);

  return (
    <div>
      <Navbar Path={"Pages / Product"} RouteName={"Product Preview"} />
      <Div>
        <div className="subjectPicker">
          <Select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            width="200px"
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </Select>
          <Button colorScheme="whatsapp" onClick={onCreateOpen}>
            + New Book
          </Button>
        </div>

        <div className="productShow">
          {books.length === 0 && <p>No books yet for {subject}.</p>}
          {books.map((book) => (
            <div className="bookCard" key={book._id}>
              <div className="bookHeader">
                <h3>
                  {subject.charAt(0).toUpperCase() + subject.slice(1)} — Class {book.class}
                </h3>
                <div>
                  <Button
                    colorScheme="linkedin"
                    size="xs"
                    onClick={() => {
                      setSelectedBook(book);
                      onQuestionOpen();
                    }}
                  >
                    Add Question
                  </Button>
                  <Button colorScheme="red" size="xs" onClick={() => deleteBook(book._id)}>
                    Delete Book
                  </Button>
                </div>
              </div>
              <ul className="questionList">
                {book.questions.map((q) => (
                  <li key={q.id}>
                    <span>
                      <strong>{q.title}</strong> ({q.type}): {q.question}
                    </span>
                    <Button
                      colorScheme="red"
                      size="xs"
                      onClick={() => deleteQuestion(book._id, q.id)}
                    >
                      Delete
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Modal isOpen={isCreateOpen} onClose={onCreateClose}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Add Book (Class)</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <div className="addBookModel" style={{ display: "flex", flexDirection: "column" }}>
                <p style={{ fontWeight: "600" }}>Subject</p>
                <input type="text" value={subject} disabled style={{ border: "1px solid black" }} />
                <p style={{ fontWeight: "600" }}>Class (e.g. 11 or 12)</p>
                <input
                  type="text"
                  value={newClass}
                  style={{ border: "1px solid black" }}
                  onChange={(e) => setNewClass(e.target.value)}
                />
                <Button colorScheme="whatsapp" onClick={createBook} mt={"10px"}>
                  Create
                </Button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>

        <Modal isOpen={isQuestionOpen} onClose={onQuestionClose}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Add Question</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <div className="addBookModel" style={{ display: "flex", flexDirection: "column" }}>
                <p style={{ fontWeight: "600" }}>Chapter / Topic title</p>
                <input
                  type="text"
                  style={{ border: "1px solid black" }}
                  value={newQuestion.title}
                  onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                />
                <p style={{ fontWeight: "600" }}>Type</p>
                <Select
                  value={newQuestion.type}
                  onChange={(e) => setNewQuestion({ ...newQuestion, type: e.target.value })}
                >
                  <option value="Theory">Theory</option>
                  <option value="Numerical">Numerical</option>
                </Select>
                <p style={{ fontWeight: "600" }}>Question</p>
                <textarea
                  style={{ border: "1px solid black" }}
                  rows="4"
                  value={newQuestion.question}
                  onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                ></textarea>
                <p style={{ fontWeight: "600" }}>Answer</p>
                <textarea
                  style={{ border: "1px solid black" }}
                  rows="4"
                  value={newQuestion.answer}
                  onChange={(e) => setNewQuestion({ ...newQuestion, answer: e.target.value })}
                ></textarea>
                <Button colorScheme="whatsapp" onClick={addQuestion} mt={"10px"}>
                  Add Question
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
height: 540px;
border-radius:10px;
background-color: white;
overflow-y: scroll;
padding:10px;
position: relative;

.subjectPicker{
  display:flex;
  gap:10px;
  margin-bottom:10px;
  align-items:center;
}
.productShow{
  display: grid;
  grid-template-columns: 48% 48%;
  justify-content: space-around;
  gap: 10px;
}
.bookCard{
    display: flex;
    flex-direction: column;
    padding:10px;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
    margin-bottom:10px;
    gap:10px;
}
.bookHeader{
  display:flex;
  justify-content: space-between;
  align-items:center;
  flex-wrap: wrap;
  gap: 8px;
}
.bookHeader>h3{
    font-weight:bold;
}
.bookHeader>div{
    display: flex;
    gap:10px;
}
.questionList{
  list-style:none;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:8px;
}
.questionList li{
  display:flex;
  justify-content: space-between;
  align-items:center;
  gap: 10px;
  font-size: 0.85rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 6px;
}


@media screen and (max-width:700px){
  height:610px;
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
