import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Passengers from './pages/Passengers';
import RoutesPage from './pages/Routes';
import Tickets from './pages/Tickets';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex">
        
        <Navbar />

        <main className="flex-grow bg-gray-50 py-8">
          <Routes>

            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/passengers"
              element={
                <ProtectedRoute>
                  <Passengers />
                </ProtectedRoute>
              }
            />

            <Route
              path="/routes"
              element={
                <ProtectedRoute>
                  <RoutesPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tickets"
              element={
                <ProtectedRoute>
                  <Tickets />
                </ProtectedRoute>
              }
            />

            <Route
              path="/reports"
              element={
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              }
            />

            {/* Default Redirect */}
            <Route
              path="/"
              element={<Navigate to="/passengers" />}
            />

          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;