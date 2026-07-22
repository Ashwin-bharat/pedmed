import React, { useState, useEffect } from 'react';
import { Page } from './types';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { DashboardPage } from './pages/DashboardPage';
import { ImageAnalysisPage } from './pages/ImageAnalysisPage';
import { VoiceAnalysisPage } from './pages/VoiceAnalysisPage';
import { ChatbotPage } from './pages/ChatbotPage';
import { InsuranceValidatorPage } from './pages/InsuranceValidatorPage';
import { PageWrapper } from './components/PageWrapper';
import * as db from './utils/db';



const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('login');
    const [user, setUser] = useState<{ email: string } | null>(null);
    const apiKey = db.getApiKey();



    useEffect(() => {
        const loggedInUser = localStorage.getItem('pedmed_session');
        if (loggedInUser) {
            setUser(JSON.parse(loggedInUser));
            setCurrentPage('dashboard');
        }
    }, []);

    const handleLogin = (email: string) => {
        const userData = { email };
        localStorage.setItem('pedmed_session', JSON.stringify(userData));
        setUser(userData);
        setCurrentPage('dashboard');
    };

    const handleSignOut = () => {
        localStorage.removeItem('pedmed_session');
        setUser(null);
        setCurrentPage('login');
    };

    const navigateTo = (page: Page) => {
        setCurrentPage(page);
    };



    if (!user) {
        switch (currentPage) {
            case 'signup':
                return <SignUpPage navigateTo={navigateTo} onSignUpSuccess={handleLogin} />;
            case 'login':
            default:
                return <LoginPage navigateTo={navigateTo} onLoginSuccess={handleLogin} />;
        }
    }

    const renderPage = () => {
        switch (currentPage) {
            case 'image':
                return <ImageAnalysisPage navigateTo={navigateTo} userEmail={user.email} apiKey={apiKey} onOpenKeySettings={() => {}} />;

            case 'voice':
                return <VoiceAnalysisPage navigateTo={navigateTo} userEmail={user.email} apiKey={apiKey} />;
            case 'chat':
                return <ChatbotPage navigateTo={navigateTo} userEmail={user.email} apiKey={apiKey} />;
            case 'insurance':
                return <InsuranceValidatorPage navigateTo={navigateTo} apiKey={apiKey} />;
            case 'dashboard':
            default:
                return <DashboardPage navigateTo={navigateTo} />;

        }
    }

    return (
        <PageWrapper onSignOut={handleSignOut}>
           {renderPage()}
        </PageWrapper>
    );


};

export default App;
