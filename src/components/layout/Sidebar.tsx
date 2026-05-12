import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ListTodo, 
  FileCheck, 
  Database, 
  BookOpen, 
  Settings,
  Zap
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Sidebar.css';

const Sidebar = () => {
  const { t } = useLanguage();

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: t('nav.dashboard'), path: '/' },
    { icon: <ListTodo size={20} />, label: t('nav.queue'), path: '/queue' },
    { icon: <FileCheck size={20} />, label: t('nav.workspace'), path: '/review' },
    { icon: <Database size={20} />, label: t('nav.dataset'), path: '/evaluation' },
    { icon: <BookOpen size={20} />, label: t('nav.gaps'), path: '/gaps' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Zap size={24} fill="white" color="white" />
        </div>
        <span className="logo-text">VoltDesk</span>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/settings" className="nav-item">
          <Settings size={20} />
          <span>{t('nav.settings')}</span>
        </NavLink>
        <div className="user-profile">
          <div className="avatar">JD</div>
          <div className="user-info">
            <p className="user-name">Jane Doe</p>
            <p className="user-role">QA Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
