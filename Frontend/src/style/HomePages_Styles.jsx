import { styled } from "styled-components";

export const DIV = styled.div`
  width: 100%;
  min-height: 100vh;
  background: var(--color-bg);
  padding-bottom: 40px;

  .recentMain {
    width: 90%;
    max-width: 1200px;
    margin: 40px auto 0 auto;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .excersizeContainer {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
    gap: 28px;
    margin-top: 18px;
    width: 100%;
  }

  .detailsContainer {
    background: var(--color-surface);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-direction: row;
    align-items: stretch;
    padding: 18px 16px;
    gap: 18px;
    transition: box-shadow 0.2s, transform 0.2s;
    min-height: 140px;
    cursor: pointer;
    border: 1.5px solid transparent;
  }
  .detailsContainer:hover {
    box-shadow: var(--shadow-md);
    border: 1.5px solid var(--color-primary);
    transform: translateY(-3px) scale(1.02);
  }

  .imageContainer {
    width: 90px;
    min-width: 70px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .imageContainer img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 12px;
    background: #f5f5f5;
    box-shadow: 0 1px 4px rgba(35, 64, 142, 0.06);
  }

  .subjectBadge {
    width: 80px;
    height: 80px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 2.1rem;
    box-shadow: 0 1px 4px rgba(35, 64, 142, 0.12);
  }

  .textContainer {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 7px;
    width: 100%;
  }

  .solution {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: var(--color-primary-light);
    color: var(--color-primary-dark);
    border-radius: 16px;
    font-weight: 600;
    font-size: 0.98rem;
    padding: 4px 14px;
    margin-top: 7px;
    box-shadow: 0 1px 4px rgba(35, 64, 142, 0.06);
  }
  .solution svg {
    color: #2b8a3e;
    font-size: 1.2em;
    vertical-align: middle;
  }

  .mid_container {
    width: 100%;
    display: flex;
    justify-content: center;
    margin: 40px 0;
  }

  .streakWidget {
    width: 100%;
    max-width: 420px;
    border-radius: 18px;
    box-shadow: 0 2px 12px rgba(35, 64, 142, 0.09);
    background: var(--color-surface);
    padding: 24px 28px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .streakHeader {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .streakHeader .flame {
    font-size: 2rem;
    color: #ff6b35;
  }
  .streakTitle {
    font-size: 1.25rem;
    font-weight: 700;
  }
  .streakSub {
    color: var(--color-text-muted, #666);
    font-size: 0.95rem;
  }
  .weekStrip {
    display: flex;
    justify-content: space-between;
    gap: 6px;
    margin-top: 8px;
  }
  .dayPill {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 8px 0;
    border-radius: 10px;
    background: var(--color-bg);
    font-size: 0.8rem;
    font-weight: 600;
    color: #999;
  }
  .dayPill .dayNum {
    font-size: 0.95rem;
    color: inherit;
  }
  .dayPill.active {
    background: linear-gradient(135deg, #ff6b35, #ff9d5c);
    color: #fff;
  }
  .dayPill.today {
    border: 2px solid var(--color-primary);
  }

  /* Tablet */
  @media (max-width: 900px) {
    .recentMain {
      width: 98%;
    }
    .excersizeContainer {
      gap: 18px;
    }
    .detailsContainer {
      flex-direction: column;
      align-items: flex-start;
      min-height: unset;
      padding: 14px 10px;
    }
    .imageContainer {
      width: 100%;
      justify-content: flex-start;
      margin-bottom: 8px;
    }
    .imageContainer img,
    .subjectBadge {
      width: 70px;
      height: 70px;
    }
    .streakWidget {
      max-width: 320px;
      padding: 18px 20px;
    }
  }

  /* Mobile */
  @media (max-width: 600px) {
    .recentMain {
      margin: 24px auto 0 auto;
    }
    .excersizeContainer {
      gap: 12px;
    }
    .detailsContainer {
      padding: 10px 6px;
      border-radius: 10px;
    }
    .imageContainer img,
    .subjectBadge {
      width: 54px;
      height: 54px;
      border-radius: 8px;
    }
    .streakWidget {
      max-width: 98vw;
      border-radius: 10px;
      padding: 14px 16px;
    }
    .weekStrip {
      gap: 3px;
    }
  }
`;