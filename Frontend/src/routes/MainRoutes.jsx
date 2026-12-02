import React from "react";
import { Route, Routes } from "react-router-dom";
import LandingPage from "../Pages/LandingPage";
import Admin from "../Pages/Admin/Admin";
import Homepage from "../Pages/Homepage";
import SingleBooksPage from "../Pages/singleBooksPage";
import SolutionPage from "../Pages/solutionPage";
import BrowsePage from "../Pages/BrowsePage";
import StudyPage from "../Pages/StudyPage";
import QuizPage from "../Pages/QuizPage";
import LeaderboardPage from "../Pages/LeaderboardPage";
import NotFoundPage from "../Pages/NotFoundPage";

import ProductPage from "../Pages/ProductPage";
import { useSelector } from "react-redux";
import PriveteRoute from "./priveteRoute";
import AdminRoute from "./AdminRoute";

const MainRoutes = () => {
  let token = useSelector((store) => store.auth.token);
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={token !== undefined ? <Homepage /> : <LandingPage />}
        />
        <Route path="/explanations" element={<ProductPage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/study/:subject/:id" element={<StudyPage />} />
        <Route path="/quiz/:subject/:id" element={<QuizPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route
          path="/admin/*"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />
        <Route
          path="/books/:subject/:id"
          element={
            <PriveteRoute>
              <SingleBooksPage />
            </PriveteRoute>
          }
        />
        <Route path="/solution/:id" element={<SolutionPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
};

export default MainRoutes;
