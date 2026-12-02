import { styled } from "styled-components";

export const DIV = styled.div`
  background-color: #14142b;
  color: #d7d8ea;
  margin-top: var(--space-9);

  .top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-6);
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-7) var(--space-5);
  }
  .container {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    min-width: 160px;
  }
  .container p.heading {
    color: #fff;
    font-size: 1.05rem;
  }
  .container p {
    display: flex;
    justify-content: flex-start;
    color: #b9bad4;
    font-size: 0.9rem;
    cursor: pointer;
    transition: color 0.15s ease;
  }
  .container p:hover {
    color: #fff;
  }
  .container select {
    background-color: #1f1f3d;
    color: #fff;
    border: 1px solid #33335c;
    border-radius: var(--radius-sm);
  }
  .footerBotom {
    border-top: 1px solid #262647;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-5);
    max-width: var(--container-max);
    margin: 0 auto;
    padding: var(--space-5) var(--space-5) var(--space-7);
  }
  .icons {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }
  .iconContainer {
    display: flex;
    gap: var(--space-5);
    font-size: 1.2rem;
    color: #b9bad4;
  }
  .iconContainer svg {
    cursor: pointer;
    transition: color 0.15s ease;
  }
  .iconContainer svg:hover {
    color: var(--color-primary);
  }
  .footerImage img {
    height: 36px;
    width: auto;
    filter: brightness(0) invert(1);
    opacity: 0.85;
  }

  @media only screen and (max-width: 900px) {
    .top {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
  }
  @media only screen and (max-width: 650px) {
    .top {
      grid-template-columns: repeat(2, 1fr);
    }
    .footerBotom {
      flex-direction: column;
      align-items: flex-start;
    }
  }
  @media only screen and (max-width: 380px) {
    .top {
      grid-template-columns: 1fr;
    }
  }
`;
