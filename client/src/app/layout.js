import './globals.css'; // CHANGED: Use './' instead of '../'
import { AuthProvider } from '../context/AuthContext';

export const metadata = {
  title: 'Personal Manager',
  description: 'Notes & Bookmarks App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}