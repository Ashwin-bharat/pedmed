import React from 'react';
import { LogoIcon } from './icons';

interface PageWrapperProps {
    children: React.ReactNode;
    onSignOut: () => void;
}



export const PageWrapper: React.FC<PageWrapperProps> = ({ children, onSignOut }) => {
    return (
        <div className="min-h-screen gradient-bg text-slate-200 flex flex-col">
            <header className="py-4 px-6 md:px-12 flex justify-between items-center border-b border-slate-800/50 glass-strong sticky top-0 z-50">
                <div className="flex items-center">
                    <LogoIcon className="h-8" />
                </div>
                    <button 
                        onClick={onSignOut}
                        className="text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-slate-800/50"
                    >
                        Sign Out
                    </button>


            </header>
            <main className="flex-grow flex flex-col items-center justify-start p-4 md:p-8">
                {children}
            </main>
            <footer className="py-4 px-6 text-center text-xs text-slate-600 border-t border-slate-800/30">
                <p>Pedmed Health Assistant © {new Date().getFullYear()} — AI-powered health analysis for informational purposes only.</p>
            </footer>
        </div>
    );
};
