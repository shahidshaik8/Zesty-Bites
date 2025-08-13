import { ReactNode } from "react";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";

interface AppLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
}

export const AppLayout = ({ children, showBottomNav = true }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Background gradient effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-orange/5 pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl animate-float animation-delay-2000 pointer-events-none" />
      
      {/* Header */}
      <Header />
      
      {/* Main content */}
      <main className={`relative z-10 ${showBottomNav ? 'pb-20' : 'pb-8'}`}>
        {children}
      </main>
      
      {/* Bottom Navigation */}
      {showBottomNav && <BottomNav />}
    </div>
  );
};