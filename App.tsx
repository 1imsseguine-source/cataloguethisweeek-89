import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OffersPage from './pages/OffersPage';
import AboutPage from './pages/AboutPage';
import CountryPage from './pages/CountryPage';
import ContactPage from './pages/ContactPage';
import ArticlePage from './pages/ArticlePage';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/country" element={<CountryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        {/* Dynamic route for articles */}
        <Route path="/articles/:category/:slug" element={<ArticlePage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
