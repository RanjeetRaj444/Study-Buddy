import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
// import { getOneBook } from "../Redux/Books/action";
import {
  SolutionContainer,
  SolutionTitle,
  BookDetails,
  BookImage,
  BookInfo,
  BookAuthor,
  BookSolutionNo,
  BookTitle,
  BookCategory,
  BookDescription,
} from "../style/SolutionPage_Styles";

const SolutionPage = () => {
  const id = useParams();
  const dispatch = useDispatch();
  const data = useSelector((store) => store.books.data);

  useEffect(() => {
    // dispatch(getOneBook(id.id));
  }, []);

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ backgroundColor: "var(--color-bg)" }}>
      <SolutionContainer>
        <SolutionTitle>Welcome to Solution</SolutionTitle>
        <BookDetails>
          <BookImage src={data.image} alt={data.title || "Book cover"} />
          <BookInfo>
            <BookAuthor>{data.author}</BookAuthor>
            <BookSolutionNo>Solution No: {data.solution_No}</BookSolutionNo>
            <BookTitle>{data.title}</BookTitle>
            <BookCategory>Category: {data.category}</BookCategory>
          </BookInfo>
        </BookDetails>
        <div
          style={{
            borderRadius: "var(--radius-md)",
            marginTop: "var(--space-6)",
            backgroundColor: "var(--color-surface)",
            padding: "var(--space-5)",
          }}
        >
          <BookDescription>{data.solution}</BookDescription>
        </div>
      </SolutionContainer>
    </div>
  );
};

export default SolutionPage;
