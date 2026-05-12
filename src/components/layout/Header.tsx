import React from 'react';
import { Search, Bell, HelpCircle, Languages, Play } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useDemo } from '../demo/DemoContext';
import DemoProgressBar from '../demo/DemoProgressBar';
import './Header.css';

const Header = ({ title }: { title: string }) => {
  const { language, setLanguage, t } = useLanguage();
  const { isActive, startDemo } = useDemo();

  return (
    <header className="header-container">
      <div className="header-top">
        <div className="header-left">
          <h1>{title}</h1>
        </div>
        
        <div className="header-right">
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder={t('search.placeholder')} />
          </div>
          
          <div className="header-actions">
            {!isActive && (
              <button 
                className="run-demo-btn"
                onClick={startDemo}
                title="Run Demo Workflow"
              >
                <Play size={16} fill="currentColor" />
                <span>Run Demo</span>
              </button>
            )}

            <button 
              className="language-switch"
              onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
              title="Switch Language"
            >
              <Languages size={18} />
              <span>{language.toUpperCase()}</span>
            </button>

            <button className="icon-button">
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>
            <button className="icon-button">
              <HelpCircle size={20} />
            </button>
          </div>
        </div>
      </div>
      
      {isActive && <DemoProgressBar />}
    </header>
  );
};

export default Header;
