import styled from "styled-components";

export const SolutionContainer = styled.div`
  max-width: 800px;
  width: 92%;
  margin: var(--space-7) auto var(--space-7);
  padding: var(--space-5);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
`;

export const SolutionTitle = styled.h2`
  font-size: clamp(1.4rem, 3vw, 1.9rem);
  font-weight: bold;
  text-align: center;
  margin-bottom: var(--space-6);
  color: var(--color-primary-dark);
`;

export const BookDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-5);
  margin-top: var(--space-5);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  transition: background-color 0.15s ease;

  &:hover {
    background-color: var(--color-primary-light);
  }
`;

export const BookImage = styled.img`
  width: 160px;
  height: 220px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 2px solid var(--color-primary);
`;

export const BookInfo = styled.div`
  flex: 1 1 220px;
`;

export const BookAuthor = styled.h1`
  font-size: clamp(1.25rem, 2.4vw, 1.75rem);
  font-weight: 700;
  margin-bottom: var(--space-2);
  color: var(--color-text);
`;

export const BookSolutionNo = styled.p`
  font-size: 0.95rem;
  margin-bottom: var(--space-2);
  font-weight: bold;
  color: var(--color-muted);
`;

export const BookTitle = styled.h3`
  font-size: 1rem;
  font-weight: bold;
  color: var(--color-muted);
  margin-bottom: var(--space-2);
`;

export const BookCategory = styled.h1`
  font-size: 1rem;
  font-weight: bold;
  margin-bottom: var(--space-1);
  color: var(--color-muted);
`;

export const BookDescription = styled.p`
  font-size: 1rem;
  margin-bottom: var(--space-2);
  line-height: 1.7;
  color: var(--color-text);
`;
