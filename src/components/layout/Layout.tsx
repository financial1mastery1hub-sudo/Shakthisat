import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import TicketPopup from './TicketPopup';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Header />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
      <TicketPopup />
    </div>
  );
};

export default Layout;