import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Intro from './components/Intro';
import Login from './components/Login';
import MainApp from './components/MainApp';
import AdminApp from './components/AdminApp';
import { initDB } from './utils/db';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('intro'); // 'intro', 'login', 'app', 'admin'
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    initDB(); // Initialize DB on first load
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('app');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  return (
    <div className="app-root">
      <AnimatePresence mode="wait">
        {currentView === 'intro' && (
          <motion.div 
            key="intro" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0, y: -50, transition: { duration: 0.5 } }}
            className="view-container"
          >
            <Intro onNext={() => setCurrentView('login')} />
          </motion.div>
        )}

        {currentView === 'login' && (
          <motion.div 
            key="login" 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.5 } }} 
            exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.5 } }}
            className="view-container"
          >
            <Login onLogin={handleLoginSuccess} />
          </motion.div>
        )}

        {currentView === 'app' && currentUser && (
          <motion.div 
            key="app" 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }} 
            className="view-container"
          >
            <MainApp user={currentUser} onLogout={handleLogout} />
          </motion.div>
        )}

        {currentView === 'admin' && currentUser && (
          <motion.div 
            key="admin" 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }} 
            className="view-container"
          >
            <AdminApp onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
