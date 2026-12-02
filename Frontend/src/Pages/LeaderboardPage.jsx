import React, { useEffect, useState } from "react";
import { Heading, Text, Spinner } from "@chakra-ui/react";
import { styled } from "styled-components";
import { MdLocalFireDepartment, MdEmojiEvents } from "react-icons/md";
import api from "../utils/api";

const MEDALS = ["#ffd43b", "#ced4da", "#eca45a"];

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get("/user/leaderboard")
      .then((res) => setLeaderboard(res.data?.leaderboard || []))
      .catch(() => setLeaderboard([]))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <DIV>
      <div className="headerRow">
        <MdEmojiEvents size={32} className="trophy" />
        <div>
          <Heading fontSize="1.6rem">Streak leaderboard</Heading>
          <Text color="gray.500" fontSize="0.95rem">
            Top students by longest daily study streak.
          </Text>
        </div>
      </div>

      {isLoading ? (
        <div className="centered">
          <Spinner size="lg" color="blue.500" />
        </div>
      ) : leaderboard.length === 0 ? (
        <Text color="gray.500" className="empty">
          No streaks yet — be the first to study today and start the board!
        </Text>
      ) : (
        <div className="list">
          {leaderboard.map((entry, idx) => (
            <div className="row" key={entry.username + idx}>
              <div className="rank" style={{ color: MEDALS[idx] || "var(--color-muted)" }}>
                #{idx + 1}
              </div>
              <div className="name">
                <Text fontWeight="700">{entry.username}</Text>
                <Text fontSize="0.8rem" color="gray.500">
                  {entry.questionsKnown} question{entry.questionsKnown === 1 ? "" : "s"} mastered
                </Text>
              </div>
              <div className="streak">
                <MdLocalFireDepartment className="flame" />
                <Text fontWeight="700">{entry.longestStreak}</Text>
                <Text fontSize="0.8rem" color="gray.500">
                  day best
                </Text>
              </div>
            </div>
          ))}
        </div>
      )}
    </DIV>
  );
};

const DIV = styled.div`
  max-width: 720px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-5);

  .headerRow {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    margin-bottom: var(--space-6);
  }
  .trophy {
    color: #ffd43b;
    flex-shrink: 0;
  }
  .centered {
    display: flex;
    justify-content: center;
    padding: var(--space-8) 0;
  }
  .empty {
    text-align: center;
    padding: var(--space-8) 0;
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
  }
  .row {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-4);
    border-radius: var(--radius-md);
    background: var(--color-surface);
    box-shadow: var(--shadow-sm);
  }
  .rank {
    font-weight: 800;
    font-size: 1.2rem;
    width: 44px;
    flex-shrink: 0;
  }
  .name {
    flex: 1;
  }
  .streak {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-direction: column;
    min-width: 70px;
  }
  .streak .flame {
    color: #ff6b35;
    font-size: 1.3rem;
  }

  @media (max-width: 500px) {
    padding: var(--space-5) var(--space-3);
  }
`;

export default LeaderboardPage;
