import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
// TrustedBy moved to Services
import { Services } from './components/Services';
import { About } from './components/About';
// Contact removed
import { Footer } from './components/Footer';
import { GeminiChat } from './components/GeminiChat';
import { SplashScreen } from './components/SplashScreen';
import { DemoPage } from './components/DemoPage';
import { Manifesto } from './components/Manifesto';
import { ONDCPage } from './components/ONDCPage';
import { OneTicketPage } from './components/OneTicketPage';
import { AboutUs } from './components/AboutUs';
import { Terms } from './components/Terms';
import { Privacy } from './components/Privacy';
import { ArticlePage } from './components/ArticlePage';
import { NewsroomPage } from './components/NewsroomPage';
import { HyperautomationPage, ImpactPage, IDPPage } from './components/ServicePages';
import { ThemeProvider } from './ThemeContext';

const AppContent: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'home' | 'demo' | 'manifesto' | 'ondc' | 'oneticket' | 'about-us' | 'terms' | 'privacy' | 'hyperautomation' | 'impact' | 'idp' | 'newsroom' | 'article-view'>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen font-sans relative overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <SplashScreen onAnimationComplete={() => setLoading(false)} />
      
      <div className={`transition-all duration-700 ease-out ${loading ? 'blur-xl scale-105 opacity-50 pointer-events-none transform' : 'opacity-100'}`}>
        
        <Header 
            showLogo={!loading} 
            onNavigate={(view) => {
                // @ts-ignore - Header view type is slightly less detailed but compatible
                setCurrentView(view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
        />
        
        <main className="flex-grow">
          {currentView === 'home' ? (
            <>
              <Hero />
              {/* TrustedBy moved inside Services */}
              <Services onNavigate={(view) => {
                  if(view === 'hyperautomation' || view === 'impact' || view === 'idp') {
                      setCurrentView(view);
                  }
              }}/>
              <About onNavigate={setCurrentView} />
              {/* Contact Removed */}
            </>
          ) : currentView === 'demo' ? (
            <DemoPage onBack={() => setCurrentView('home')} />
          ) : currentView === 'ondc' ? (
             <ONDCPage onBack={() => setCurrentView('home')} />
          ) : currentView === 'oneticket' ? (
             <OneTicketPage onBack={() => setCurrentView('home')} />
          ) : currentView === 'newsroom' ? (
             <NewsroomPage 
                onBack={() => setCurrentView('home')} 
                onOpenArticle={(id) => {
                    setSelectedArticleId(id);
                    setCurrentView('article-view');
                }}
             />
          ) : currentView === 'article-view' ? (
             <ArticlePage 
                onBack={() => setCurrentView('newsroom')} 
                articleId={selectedArticleId}
             />
          ) : currentView === 'about-us' ? (
             <AboutUs onBack={() => setCurrentView('home')} />
          ) : currentView === 'terms' ? (
             <Terms onBack={() => setCurrentView('home')} />
          ) : currentView === 'privacy' ? (
             <Privacy onBack={() => setCurrentView('home')} />
          ) : currentView === 'hyperautomation' ? (
             <HyperautomationPage onBack={() => setCurrentView('home')} />
          ) : currentView === 'impact' ? (
             <ImpactPage onBack={() => setCurrentView('home')} />
          ) : currentView === 'idp' ? (
             <IDPPage onBack={() => setCurrentView('home')} />
          ) : (
            <Manifesto onBack={() => setCurrentView('home')} />
          )}
        </main>
        
        <Footer />
        <GeminiChat />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;