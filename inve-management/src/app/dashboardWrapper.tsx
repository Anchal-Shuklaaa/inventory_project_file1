
'use client';

import React, { useEffect } from 'react';
import Navbar from '@/app/(components)/Navbar';
import Sidebar from '@/app/(components)/Sidebar';
import CartDrawer from '@/app/(components)/CartDrawer';
import StoreProvider, { useAppSelector } from './redux';
import { useRouter, usePathname } from 'next/navigation';

// Route protection
const AuthWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const publicRoutes = ['/login', '/signup', '/forgot-password']; // ✅ added here

    if (!token && !publicRoutes.includes(pathname)) {
      router.replace('/login');
    }

    if (token && publicRoutes.includes(pathname)) {
      router.replace('/dashboard');
    }
  }, [pathname, router]);

  return <>{children}</>;
};

// Main layout (Only for authenticated pages)
const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed
  );
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);
  const isCartOpen = useAppSelector((state) => state.global.isCartOpen);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div
      className={`${
        isDarkMode ? 'dark' : 'light'
      } flex bg-gray-50 text-gray-900 w-full min-h-screen overflow-hidden`}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main
        className={`flex flex-col flex-grow transition-all duration-300 py-7 px-9 bg-gray-50 
          ${isSidebarCollapsed ? 'md:pl-24' : 'md:pl-72'} 
          ${isCartOpen ? 'mr-[350px]' : 'mr-0'}`}
      >
        <Navbar />
        {children}
      </main>

      {/* Slide-in Cart Drawer */}
      <CartDrawer />
    </div>
  );
};

// Combined logic
const DashboardWrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const publicRoutes = ['/login', '/signup', '/forgot-password']; // ✅ also added here
  const isPublicPage = publicRoutes.includes(pathname);

  return (
    <StoreProvider>
      <AuthWrapper>
        {isPublicPage ? (
          children // Render public routes like login, signup, forgot-password
        ) : (
          <DashboardLayout>{children}</DashboardLayout> // Render protected layout
        )}
      </AuthWrapper>
    </StoreProvider>
  );
};

export default DashboardWrapper;
