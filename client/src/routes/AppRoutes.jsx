import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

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
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="articles" element={<AdminArticleList />} />
        <Route path="articles/create" element={<AdminArticleEditor />} />
        <Route path="articles/edit/:id" element={<AdminArticleEditor />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="breaking-news" element={<AdminBreakingNews />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="videos" element={<AdminVideos />} />
        <Route path="authors" element={<AdminAuthors />} />
        <Route path="advertisements" element={<AdminAds />} />
        <Route path="newsletter" element={<AdminNewsletter />} />
        <Route path="inquiries" element={<AdminContactMessages />} />
        <Route path="comments" element={<AdminComments />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="settings" element={<AdminSettings />} />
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

