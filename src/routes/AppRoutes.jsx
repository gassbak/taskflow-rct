import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "../components/layout/AppLayout";

import MembersPage from "../pages/Members/MembersPage";
import DashboardPage from "../pages/Dashboard/dashboardPage";
import ProjectsPage from "../pages/Projects/projectsPage";
import TasksPage from "../pages/Tasks/tasksPage";
import KanbanPage from "../pages/Kanban/kanbanPage";
import StatisticsPage from "../pages/Statistics/statisticsPage";
import SettingsPage from "../pages/Settings/settingsPage";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AppLayout>
            <DashboardPage />
          </AppLayout>
        }
      />

      <Route
        path="/dashboard"
        element={
          <AppLayout>
            <DashboardPage />
          </AppLayout>
        }
      />

      <Route
        path="/projects"
        element={
          <AppLayout>
            <ProjectsPage />
          </AppLayout>
        }
      />

      <Route
        path="/tasks"
        element={
          <AppLayout>
            <TasksPage />
          </AppLayout>
        }
      />

      <Route
        path="/kanban"
        element={
          <AppLayout>
            <KanbanPage />
          </AppLayout>
        }
      />

      <Route
        path="/members"
        element={
          <AppLayout>
            <MembersPage />
          </AppLayout>
        }
      />

      <Route
        path="/statistics"
        element={
          <AppLayout>
            <StatisticsPage />
          </AppLayout>
        }
      />

      <Route
        path="/settings"
        element={
          <AppLayout>
            <SettingsPage />
          </AppLayout>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />
    </Routes>
  );
}

export default AppRoutes;