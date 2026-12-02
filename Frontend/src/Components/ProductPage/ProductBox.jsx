import { styled } from "styled-components";
import { MdVerified } from "react-icons/md";
import { Text, Heading } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const ProductBox = ({ data }) => {
  const chapterCount = new Set((data.questions || []).map((q) => q.title)).size;
  const questionCount = (data.questions || []).length;

  return (
    <DIV>
      <Link to={`/books/${data.subject}/${data._id}`}>
        <div className="detailsContainer">
          <div className="imageContainer">
            <div className="initial">{data.subject?.charAt(0).toUpperCase()}</div>
          </div>
          <div className="textContainer">
            <div>
              <Heading fontSize="md" textTransform="capitalize">
                {data.subject} — Class {data.class}
              </Heading>
              <Text fontSize="sm" className="muted">
                {chapterCount} chapter{chapterCount !== 1 ? "s" : ""} · {questionCount} question
                {questionCount !== 1 ? "s" : ""}
              </Text>
            </div>
            <Text className="solution">
              <span className="icon">
                <MdVerified />
              </span>
              {questionCount} solutions
            </Text>
          </div>
        </div>
      </Link>
    </DIV>
  );
};

const DIV = styled.div`
  .muted {
    color: var(--color-muted);
  }
  .detailsContainer {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: stretch;
    padding: 15px;
    border-radius: 20px;
    box-shadow: var(--shadow-sm);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    transition: border-bottom 0.2s;
    min-height: 160px;
    width: 100%;
    gap: 18px;
  }
  .detailsContainer:hover {
    border-bottom: 4px solid var(--color-primary);
  }
  .imageContainer {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .initial {
    width: 72px;
    height: 72px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    font-weight: 800;
    color: #fff;
    background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  }

  .solution {
    display: flex;
    align-items: center;
    gap: 10px;
    background-color: var(--color-primary-light);
    border-radius: 20px;
    padding: 7px 18px;
    font-size: 1rem;
    font-weight: 600;
    color: var(--color-primary-dark);
    min-width: 120px;
    margin-top: 14px;
    width: fit-content;
    transition: background 0.2s;
  }
  .solution .icon {
    display: flex;
    align-items: center;
  }
  .solution .icon svg {
    font-size: 1.25em;
    color: #2b8a3e;
    vertical-align: middle;
  }

  @media (max-width: 900px) {
    .detailsContainer {
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
      min-height: unset;
    }
    .imageContainer,
    .textContainer {
      width: 100%;
      min-width: unset;
    }
    .solution {
      margin-top: 10px;
      font-size: 0.98rem;
      padding: 6px 14px;
    }
  }

  @media (max-width: 600px) {
    .detailsContainer {
      padding: 10px;
      border-radius: 14px;
      gap: 10px;
    }
    .solution {
      font-size: 0.93rem;
      padding: 5px 10px;
      min-width: 90px;
      margin-top: 8px;
    }
  }
`;

export default ProductBox;
