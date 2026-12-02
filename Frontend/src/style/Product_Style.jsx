import styled from "styled-components";

export const DIV = styled.div`
  /* Top Section */
  .topSec {
    width: 100%;
    background-color: var(--color-bg);
    background-image: radial-gradient(
      circle at 85% 0%,
      rgba(66, 99, 235, 0.14) 0,
      transparent 55%
    );
    background-repeat: no-repeat;
  }
  .topSecUpperBox {
    display: flex;
    justify-content: space-evenly;
    align-items: flex-end;
    height: 320px;
    gap: 2vw;
  }
  .topSecHeading {
    width: 32%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 15px;
  }
  .topSecHeading img {
    width: 32px;
    min-width: 24px;
    max-width: 40px;
    height: auto;
  }
  .topSecImages {
    display: flex;
    width: 43%;
    justify-content: flex-end;
    gap: 16px;
    align-items: flex-end;
  }
  .illoPanel {
    border-radius: var(--radius-lg, 16px);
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
    position: relative;
    z-index: 1;
  }
  .topSecImages .illoPanel {
    width: 160px;
    height: 160px;
  }
  .topSecLowerBox,
  .productContainer {
    width: 70%;
    margin: 40px auto;
    padding:1rem;
  }
  .productContainer {
    margin-top: 60px;
  }

  /* Info Section */
  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 70%;
    margin: 100px auto;
    gap: 40px;
  }
  .container-Right,
  .container-Left {
    width: 45%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
  }
  .container-Left .illoPanel,
  .container-Right .illoPanel {
    width: 100%;
    max-width: 400px;
    height: 260px;
  }

  /* FAQ Section */
  .faqSec {
    width: 70%;
    margin: 60px auto;
  }

  /* Download Buttons */
  .downloadButton {
    margin-top: 15px;
    display: flex;
    gap: 15px;
  }
  .downloadButton button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: var(--color-text, #1a1a2e);
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 12px 20px;
    font-weight: 600;
    cursor: pointer;
  }

  /* Feedback Section */
  .feedbackSec {
    width: 70%;
    margin: 100px auto;
  }
  .heading {
    display: flex;
    align-items: center;
    gap: 20px;
    font-size: xx-large;
    font-weight: bold;
  }
  .heading svg {
    color: var(--color-primary, #4263eb);
    flex-shrink: 0;
  }
  .innerFeedbackSec {
    display: flex;
    justify-content: space-between;
    margin: 40px 0;
    gap: 24px;
    flex-wrap: wrap;
  }
  .feedbackBox {
    width: 30%;
    min-width: 220px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    padding: 33px;
    justify-content: space-between;
    height: 220px;
    box-sizing: border-box;
  }
  .innerFeedbackBox {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .innerFeedbackBox .avatarCircle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-weight: 700;
    font-size: 0.8rem;
    margin: 0;
  }

  /* Responsive Design */
  @media screen and (max-width: 1023px) {
    .topSecLowerBox,
    .productContainer,
    .faqSec,
    .feedbackSec {
      width: 90%;
    }
    .container {
      flex-direction: column;
      gap: 40px;
      width: 90%;
      margin: 40px auto;
    }
    .container-Right,
    .container-Left {
      width: 100%;
    }
    .innerFeedbackSec {
      flex-wrap: wrap;
      justify-content: center;
      gap: 20px;
    }
    .feedbackBox {
      width: 45%;
      min-width: 180px;
    }
  }

  @media screen and (max-width: 767px) {
    .topSecLowerBox,
    .productContainer,
    .faqSec,
    .feedbackSec {
      width: 98%;
      margin: 20px auto;
    }
    .container {
      flex-direction: column;
      gap: 20px;
      width: 98%;
      margin: 40px auto;
    }
    .container-Right,
    .container-Left {
      width: 100%;
    }
    .feedbackSec {
      margin: 60px auto;
    }
    .innerFeedbackSec {
      flex-direction: column;
      gap: 40px;
    }
    .feedbackBox {
      width: 100%;
      min-width: unset;
    }
    .topSecUpperBox {
      flex-direction: column;
      height: auto;
      gap: 24px;
      align-items: flex-start;
    }
    .topSecHeading,
    .topSecImages {
      width: 100%;
    }
    .topSecImages {
      justify-content: flex-start;
    }
  }
`;