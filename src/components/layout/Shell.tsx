import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/sections/Footer';

/**
 * AppShell — theme provider plus the once-mounted chrome (navbar, footer).
 * No preloader, cursor, or smooth-scroll layers: the page paints directly.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <div className="app-shell">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="relative z-10 pt-24 outline-none">
          {children}
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
