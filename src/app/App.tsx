import { Toaster } from "@/shared/ui/toaster";
import { Toaster as Sonner } from "@/shared/ui/sonner";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/features/auth/auth.context";
import AdminRoute from "@/features/auth/AdminRoute";
import AdminLayout from "@/features/admin/layout/AdminLayout";
import Dashboard from "@/features/admin/pages/Dashboard";
import Users from "@/features/admin/pages/Users";
import Annonces from "@/features/admin/pages/Annonces";
import AdminDeals from "@/features/admin/pages/AdminDeals";
import AdminDealForm from "@/features/admin/pages/AdminDealForm";
import AdminDenied from "@/features/admin/pages/AdminDenied";
import DealBox from "@/features/admin/pages/DealBox";
import Categories from "@/features/admin/pages/Categories";
import Stats from "@/features/admin/pages/Stats";
import Settings from "@/features/admin/pages/Settings";
import AdminPage from "@/features/misc/AdminPage";
import Login from "@/features/auth/Login";

export default function App() {
  return (
    <TooltipProvider>
      <Toaster />
        <Sonner richColors position="top-right" />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/admin-denied" element={<AdminDenied />} />
            <Route path="/admin-tekh-control" element={<AdminPage />} />
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="users" element={<Users />} />
              <Route path="annonces" element={<Annonces />} />
              <Route path="deals" element={<AdminDeals />} />
              <Route path="deals/new" element={<AdminDealForm />} />
              <Route path="deals/:id/edit" element={<AdminDealForm />} />
              <Route path="dealbox" element={<DealBox />} />
              <Route path="categories" element={<Categories />} />
              <Route path="stats" element={<Stats />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="/" element={<Navigate to="/admin" replace />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  );
}
