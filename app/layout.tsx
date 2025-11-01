export const metadata = {
  title: "Agentic Video",
  description: "Play and record video in your browser",
};

import "./globals.css";
import React from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <h1>Agentic Video</h1>
            <p className="subtitle">Play from file/URL or record via webcam</p>
          </header>
          <main>{children}</main>
          <footer className="footer">
            <span>Built with Next.js</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
