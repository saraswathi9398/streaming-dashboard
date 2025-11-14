// app/layout.js
import './globals.css'; //  Import global CSS only here

export const metadata = {
  title: 'My Streaming Dashboard',
  description: 'Dashboard App',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

