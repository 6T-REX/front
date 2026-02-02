import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@/app/components/LoginPage';
import { MainLayout } from '@/app/components/MainLayout';
import { Dashboard } from '@/app/components/Dashboard';
import { VehicleTracking } from '@/app/components/VehicleTracking';
import { TrackingResult } from '@/app/components/TrackingResult';
import { ProtectedRoute } from '@/app/components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="vehicle-tracking" element={<VehicleTracking />} />
          <Route path="tracking-result" element={<TrackingResult />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
