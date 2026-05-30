import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-50">
      <Navbar />
      <main className="flex-grow relative">
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/[0.02] to-transparent" />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
