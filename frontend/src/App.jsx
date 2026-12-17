import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { LoaderCircle } from "lucide-react";

import {
  ProtectedRoute,
} from "./components/layout/ProtectedRoute";

// ==========================================
// LAZY LOADED APPLICATION LAYOUT
// ==========================================

const AppLayout = lazy(() =>
  import("./components/layout/AppLayout").then(
    (module) => ({
      default: module.AppLayout,
    })
  )
);

// ==========================================
// PUBLIC PAGES
// ==========================================

const Login = lazy(() =>
  import("./pages/auth/Login")
);

const Register = lazy(() =>
  import("./pages/auth/Register")
);

// ==========================================
// PRIVATE PAGES
// ==========================================

const Dashboard = lazy(() =>
  import("./pages/Dashboard")
);

const Leads = lazy(() =>
  import("./pages/Leads")
);

const Contacts = lazy(() =>
  import("./pages/Contacts")
);

const Pipeline = lazy(() =>
  import("./pages/Pipeline")
);

const Notes = lazy(() =>
  import("./pages/Notes")
);

const Tasks = lazy(() =>
  import("./pages/Tasks")
);

const Settings = lazy(() =>
  import("./pages/Settings")
);

// ==========================================
// PAGE LOADING COMPONENT
// ==========================================

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4">

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50">

        <LoaderCircle className="h-8 w-8 animate-spin text-brand-600" />

      </div>

      <div className="text-center">

        <h2 className="text-lg font-semibold text-ink">
          AI-CRM
        </h2>

        <p className="mt-1 text-sm text-ink-soft">
          Loading your workspace...
        </p>

      </div>

    </div>
  );
}

// ==========================================
// LAZY PAGE WRAPPER
// ==========================================

function LazyPage({ children }) {
  return (
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  );
}

// ==========================================
// APPLICATION ROUTES
// ==========================================

export default function App() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route
        path="/login"
        element={
          <LazyPage>
            <Login />
          </LazyPage>
        }
      />

      <Route
        path="/register"
        element={
          <LazyPage>
            <Register />
          </LazyPage>
        }
      />

      {/* Protected Routes */}

      <Route
        element={
          <ProtectedRoute>
            <Suspense fallback={<PageLoader />}>
              <AppLayout />
            </Suspense>
          </ProtectedRoute>
        }
      >

        {/* Dashboard */}

        <Route
          path="/"
          element={
            <LazyPage>
              <Dashboard />
            </LazyPage>
          }
        />

        {/* Lead Management */}

        <Route
          path="/leads"
          element={
            <LazyPage>
              <Leads />
            </LazyPage>
          }
        />

        {/* Contact Management */}

        <Route
          path="/contacts"
          element={
            <LazyPage>
              <Contacts />
            </LazyPage>
          }
        />

        {/* Sales Pipeline */}

        <Route
          path="/pipeline"
          element={
            <LazyPage>
              <Pipeline />
            </LazyPage>
          }
        />

        {/* Notes Management */}

        <Route
          path="/notes"
          element={
            <LazyPage>
              <Notes />
            </LazyPage>
          }
        />

        {/* Follow-ups */}

        <Route
          path="/tasks"
          element={
            <LazyPage>
              <Tasks />
            </LazyPage>
          }
        />

        {/* Settings */}

        <Route
          path="/settings"
          element={
            <LazyPage>
              <Settings />
            </LazyPage>
          }
        />

      </Route>

      {/* Unknown Route Fallback */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}