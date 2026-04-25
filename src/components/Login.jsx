import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Shield, User, AlertCircle } from 'lucide-react';
import { loginUser } from '../utils/db';
import '../index.css';

export default function Login({ onLogin }) {
  const [nik, setNik] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!nik || !password) {
      setErrorMsg('NIK dan Kata Sandi wajib diisi.');
      return;
    }
    
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      
      const user = loginUser(nik, password);
      
      if (user) {
        onLogin(user); // Pass user to App.jsx
      } else {
        setErrorMsg('NIK atau Kata Sandi salah/belum terdaftar!');
      }
    }, 1500);
  };

  const handleContactRT = (e) => {
    e.preventDefault();
    alert(`[INFO] Anda akan diarahkan ke WhatsApp Ketua RT untuk meminta pembuatan akun.`);
    // Auto-fill logic removed to force using the new Admin features.
  }

  return (
    <div className="login-container">
      <div className="blobs-container">
        <div className="blob blob-3" style={{ top: '10%', left: '10%' }}></div>
        <div className="blob blob-4" style={{ bottom: '10%', right: '10%' }}></div>
      </div>

      <motion.div 
        className="login-card glass-panel"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
      >
        <div className="login-header">
          <div className="login-logo-ring">
            <Shield size={32} className="gradient-text" style={{ color: 'var(--primary)' }} />
          </div>
          <h2>Akses SmartRT</h2>
          <p>Login sebagai Warga / RT</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <AnimatePresence>
            {errorMsg && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="error-message"
                style={{ 
                  background: 'rgba(239, 68, 68, 0.2)', color: '#f87171', 
                  padding: '10px', borderRadius: '8px', fontSize: '0.85rem',
                  display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <AlertCircle size={16} /> {errorMsg}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="input-group">
            <User className="input-icon" size={20} />
            <input 
              type="text" 
              placeholder="NIK / No HP" 
              className="glass-input"
              value={nik}
              onChange={e => setNik(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <KeyRound className="input-icon" size={20} />
            <input 
              type="password" 
              placeholder="Kata Sandi / PIN" 
              className="glass-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-full btn-glow"
            disabled={loading || !nik || !password}
          >
            {loading ? (
              <motion.div 
                className="loading-spinner"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
            ) : "Masuk"}
          </button>
        </form>

        <div className="login-footer">
          <p>Belum terdaftar? <a href="#" onClick={handleContactRT} style={{ fontWeight: 'bold' }}>Hubungi Ketua RT</a></p>
        </div>
      </motion.div>
    </div>
  );
}
