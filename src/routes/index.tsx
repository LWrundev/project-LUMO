import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router";
import DemoLayout from "@/pages/layout/DemoLayout";
import PageTransition from "@/components/layout/PageTransition";
import MainLayout from "@/pages/layout/MainLayout";

import Wellcome from "@/pages/subPages/Wellcome";
import Profile from "@/pages/mainPages/Profile";
import LoadingOverlay from "@/components/layout/LoadingOverlay";
// - 延遲載入的路由
const Login = lazy(() => import("@/pages/subPages/Login"));
const Chats = lazy(() => import("@/pages/mainPages/Chats"));
const Groups = lazy(() => import("@/pages/mainPages/Groups"));
const QuickMatch = lazy(() => import("@/pages/mainPages/QuickMatch"));
const Swipe = lazy(() => import("@/pages/mainPages/Swipe"));
const Settings = lazy(() => import("@/pages/subPages/Settings"));
const PlanetsInfo = lazy(() => import("@/pages/planetsinfo/PlanetsInfo"));
const QuizResult = lazy(() => import("@/pages/subPages/QuizResult"));
const Quiz = lazy(() => import("@/pages/subPages/Quiz"));
const MatchResult = lazy(() => import("@/pages/subPages/MatchResult"));
const ChatRoom = lazy(() => import("@/pages/subPages/ChatRoom"));
const SwipeResult = lazy(() => import("@/pages/subPages/SwipeResult"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<LoadingOverlay />}>
      <Routes>
        <Route element={<DemoLayout />}>
          <Route path="/" element={<Navigate to="/profile" replace />} />
          <Route element={<MainLayout />}>
            <Route path="profile">
              <Route
                index
                element={
                  <PageTransition>
                    <Profile />
                  </PageTransition>
                }
              />
              <Route
                path="planets-info/:slog"
                element={
                  <PageTransition>
                    <PlanetsInfo />
                  </PageTransition>
                }
              />
            </Route>
            <Route
              path="chats"
              element={
                <PageTransition>
                  <Chats />
                </PageTransition>
              }
            />

            <Route
              path="groups"
              element={
                <PageTransition>
                  <Groups />
                </PageTransition>
              }
            />
            <Route
              path="quick-match"
              element={
                <PageTransition>
                  <QuickMatch />
                </PageTransition>
              }
            />
            <Route
              path="swipe"
              element={
                <PageTransition>
                  <Swipe />
                </PageTransition>
              }
            />
          </Route>
          <Route
            path="chats/:conversationId"
            element={
              <PageTransition>
                <ChatRoom />
              </PageTransition>
            }
          />
          <Route
            path="setting"
            element={
              <PageTransition>
                <Settings />
              </PageTransition>
            }
          />
          <Route
            path="quiz-result"
            element={
              <PageTransition>
                <QuizResult />
              </PageTransition>
            }
          />
          <Route
            path="quiz"
            element={
              <PageTransition>
                <Quiz />
              </PageTransition>
            }
          />

          <Route path="quick-match-result" element={<MatchResult />} />
          <Route path="swipe-result" element={<SwipeResult />} />
          <Route
            path="wellcome"
            element={
              <PageTransition>
                <Wellcome />
              </PageTransition>
            }
          />
          <Route
            path="login"
            element={
              <PageTransition>
                <Login />
              </PageTransition>
            }
          />
        </Route>
      </Routes>
    </Suspense>
  );
}

// import Login from "@/pages/subPages/Login";
// import Chats from "@/pages/mainPages/Chats";
// import Groups from "@/pages/mainPages/Groups";
// import QuickMatch from "@/pages/mainPages/QuickMatch";
// import Swipe from "@/pages/mainPages/Swipe";
// import Settings from "@/pages/subPages/Settings";
// import PlanetsInfo from "@/pages/planetsinfo/PlanetsInfo";
// import QuizResult from "@/pages/subPages/QuizResult";
// import Quiz from "@/pages/subPages/Quiz";

// import MatchResult from "@/pages/subPages/MatchResult";
// import ChatRoom from "@/pages/subPages/ChatRoom";
// import SwipeResult from "@/pages/subPages/SwipeResult";
