import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, getDashboardPathForRole } from '../context/AuthContext';

// Public Layout & Pages
import PublicLayout from '../layouts/PublicLayout';
import HomePage from '../pages/HomePage';
import ArticleDetailPage from '../pages/ArticleDetailPage';
import CategoryPage from '../pages/CategoryPage';
import SearchPage from '../pages/SearchPage';
import VideosPage from '../pages/VideosPage';
import OpinionPage from '../pages/OpinionPage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import EditorialPolicyPage from '../pages/EditorialPolicyPage';
import CorrectionsPolicyPage from '../pages/CorrectionsPolicyPage';
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage';
import TermsPage from '../pages/TermsPage';

// Admin Layout & Pages
import AdminLayout from '../layouts/AdminLayout';
import AdminLogin from '../pages/admin/AdminLogin';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminArticleList from '../pages/admin/AdminArticleList';
import AdminArticleEditor from '../pages/admin/AdminArticleEditor';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminBreakingNews from '../pages/admin/AdminBreakingNews';
import AdminMedia from '../pages/admin/AdminMedia';
import AdminVideos from '../pages/admin/AdminVideos';
import AdminAuthors from '../pages/admin/AdminAuthors';
import AdminAds from '../pages/admin/AdminAds';
import AdminNewsletter from '../pages/admin/AdminNewsletter';
import AdminContactMessages from '../pages/admin/AdminContactMessages';
import AdminComments from '../pages/admin/AdminComments';
import AdminAnalytics from '../pages/admin/AdminAnalytics';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminSettings from '../pages/admin/AdminSettings';
import AdminCredentials from '../pages/admin/AdminCredentials';

const RoleGuard = ({ allowedRoles, children }) => {
  const { user } = useAuth();
  if (!user) return null;
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={getDashboardPathForRole(user.role)} replace />;
  }
  return children;
};

const AdminIndexRedirect = () => {
  const { user } = useAuth();
  return <Navigate to={getDashboardPathForRole(user?.role)} replace />;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. Public Website Routes */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="news/:slug" element={<ArticleDetailPage />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="videos" element={<VideosPage />} />
        <Route path="opinion" element={<OpinionPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="editorial-policy" element={<EditorialPolicyPage />} />
        <Route path="corrections-policy" element={<CorrectionsPolicyPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms" element={<TermsPage />} />

        {/* Bilingual Language-Specific Alternate Routes */}
        <Route path=":lang/news/:slug" element={<ArticleDetailPage />} />
        <Route path=":lang/category/:slug" element={<CategoryPage />} />
      </Route>

      {/* 2. Admin Authentication Route */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* 3. Protected Editorial Admin CMS Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminIndexRedirect />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route
          path="editor/dashboard"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminDashboard />
            </RoleGuard>
          }
        />
        <Route
          path="reporter/dashboard"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR', 'REPORTER']}>
              <AdminDashboard />
            </RoleGuard>
          }
        />

        {/* Shared Editorial Routes (Super Admin, Editor, Reporter) */}
        <Route path="articles" element={<AdminArticleList />} />
        <Route path="articles/create" element={<AdminArticleEditor />} />
        <Route path="articles/edit/:id" element={<AdminArticleEditor />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="credentials" element={<AdminCredentials />} />

        {/* Editor & Super Admin Routes */}
        <Route
          path="categories"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminCategories />
            </RoleGuard>
          }
        />
        <Route
          path="breaking-news"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminBreakingNews />
            </RoleGuard>
          }
        />
        <Route
          path="videos"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminVideos />
            </RoleGuard>
          }
        />
        <Route
          path="authors"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminAuthors />
            </RoleGuard>
          }
        />
        <Route
          path="advertisements"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminAds />
            </RoleGuard>
          }
        />
        <Route
          path="newsletter"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminNewsletter />
            </RoleGuard>
          }
        />
        <Route
          path="inquiries"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminContactMessages />
            </RoleGuard>
          }
        />
        <Route
          path="comments"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminComments />
            </RoleGuard>
          }
        />
        <Route
          path="analytics"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN', 'EDITOR']}>
              <AdminAnalytics />
            </RoleGuard>
          }
        />

        {/* Super Admin Only Routes */}
        <Route
          path="users"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <AdminUsers />
            </RoleGuard>
          }
        />
        <Route
          path="settings"
          element={
            <RoleGuard allowedRoles={['SUPER_ADMIN']}>
              <AdminSettings />
            </RoleGuard>
          }
        />
      </Route>

      {/* 4. 404 Fallback */}
      <Route
        path="*"
        element={
          <div className="min-h-screen bg-rm-bg flex flex-col items-center justify-center p-4 text-center">
            <h1 className="text-6xl font-serif font-black text-rm-red">404</h1>
            <p className="text-lg font-serif font-bold text-rm-ink mt-2">Page Not Found</p>
            <p className="text-xs text-rm-muted mt-1 mb-6">
              The page you are looking for does not exist or has been relocated.
            </p>
            <a
              href="/"
              className="px-5 py-2.5 bg-rm-ink hover:bg-rm-red text-white text-xs font-bold rounded transition-colors"
            >
              Return to Homepage
            </a>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
