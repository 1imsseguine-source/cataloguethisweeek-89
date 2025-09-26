
import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-900">
      <Header />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-9">
            {children}
          </div>
          <aside className="lg:col-span-3 mt-8 lg:mt-0">
            <Sidebar />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
