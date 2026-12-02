import { styled } from "styled-components";

export const DIV = styled.div`
  box-sizing: border-box;
  overflow-x: hidden;

  .Top_containertion {
    position: relative;
    background-image: linear-gradient(
        120deg,
        rgba(20, 20, 43, 0.75),
        rgba(20, 20, 43, 0.35)
      ),
      url(${(props) => props.image1});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    display: flex;
    align-items: center;
    min-height: 60vh;
  }
  .topContainer {
    color: white;
    width: min(560px, 90%);
    margin: 0 auto 0 8%;
    padding: var(--space-8) 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-5);
  }
  .topContainer h1 {
    font-size: clamp(1.75rem, 3vw, 2.5rem);
    line-height: 1.2;
  }
  .topContainer p {
    font-size: 1.05rem;
    opacity: 0.92;
  }

  .heading {
    width: min(760px, 85%);
    margin: var(--space-8) auto var(--space-7);
    text-align: center;
    font-size: clamp(1.3rem, 2.4vw, 1.9rem);
    color: var(--color-text);
  }

  .seccondBtn {
    width: fit-content;
    padding: 0 var(--space-6);
    height: 48px;
    border-radius: var(--radius-sm);
    background-color: var(--color-primary);
    color: white;
    font-weight: 600;
    border: none;
    transition: background-color 0.15s ease, transform 0.15s ease;
  }
  .seccondBtn:hover {
    background-color: var(--color-primary-dark);
    color: white;
    transform: translateY(-1px);
  }

  .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-7);
    width: min(1040px, 88%);
    margin: var(--space-8) auto;
  }
  .container .container-Right,
  .container .container-Left {
    flex: 1 1 320px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-4);
  }
  .container-Right img {
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    width: 100%;
  }
  .container_Heading {
    font-size: clamp(1.25rem, 2vw, 1.6rem);
    color: var(--color-text);
  }
  .container_Desc {
    color: var(--color-muted);
    line-height: 1.6;
  }

  .work {
    display: flex;
    align-items: flex-start;
    gap: var(--space-4);
    padding: var(--space-3);
    border-radius: var(--radius-md);
    transition: background-color 0.15s ease;
  }
  .work:hover {
    background-color: var(--color-primary-light);
  }
  .work img {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
  }
  .work p {
    color: var(--color-muted);
    line-height: 1.5;
  }
  .p {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--color-text);
  }

  .bottomsec {
    margin-top: var(--space-9);
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
  }
  .secLast {
    text-align: center;
    font-size: clamp(1.3rem, 2.4vw, 1.9rem);
  }
  .studentLove {
    width: min(1040px, 88%);
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-5);
  }
  .studentLove > div {
    background-color: var(--color-surface);
    box-shadow: var(--shadow-sm);
    border-radius: var(--radius-md);
    overflow: hidden;
    flex: 1 1 280px;
    max-width: 320px;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }
  .studentLove > div:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-md);
  }
  .studentLove img {
    width: 100%;
    height: 180px;
    object-fit: cover;
  }
  .studentLove p,
  .studentLove .container_Desc {
    padding: var(--space-4);
    color: var(--color-muted);
    line-height: 1.6;
  }

  .bottom {
    margin-top: var(--space-9);
    padding: var(--space-8) var(--space-4);
    background-color: var(--color-primary-light);
  }
  .containers {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-7);
    width: min(1040px, 88%);
    margin: 0 auto;
  }
  .containers .container-Left,
  .containers .container-Right {
    flex: 1 1 320px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-4);
  }
  .containers img {
    border-radius: var(--radius-lg);
  }

  .illoPanel {
    width: 100%;
    min-height: 220px;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-md);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }
  .illoPanel::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: radial-gradient(
      circle at 20% 20%,
      rgba(255, 255, 255, 0.22) 0,
      transparent 45%
    );
  }
  .illoPanel svg {
    color: rgba(255, 255, 255, 0.95);
    filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15));
    position: relative;
    z-index: 1;
  }

  .avatarCircle {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: 700;
    font-size: 1.1rem;
    margin: var(--space-4) var(--space-4) 0;
  }

  @media only screen and (max-width: 1024px) {
    .container,
    .containers {
      width: 92%;
    }
  }

  @media only screen and (max-width: 768px) {
    .Top_containertion {
      min-height: 50vh;
    }
    .topContainer {
      width: 92%;
      margin: 0 auto;
      text-align: left;
      padding: var(--space-7) 0;
    }
    .container,
    .containers {
      flex-direction: column;
      gap: var(--space-5);
      margin: var(--space-7) auto;
    }
    .container .container-Right,
    .container .container-Left,
    .containers .container-Left,
    .containers .container-Right {
      flex: 1 1 auto;
      width: 100%;
    }
    .container-Right {
      order: 2;
    }
    .bottomsec {
      margin-top: var(--space-7);
    }
    .bottom {
      padding: var(--space-7) var(--space-4);
    }
  }

  @media only screen and (max-width: 480px) {
    .topContainer h1 {
      font-size: 1.5rem;
    }
    .seccondBtn {
      width: 100%;
    }
    .studentLove > div {
      max-width: 100%;
    }
  }
`;
