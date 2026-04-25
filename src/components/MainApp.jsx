import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, Vote, ShieldHalf, Bell, ShieldAlert,
  Wallet, PieChart, ShoppingCart, Video, 
  MapPin, CheckCircle, LogOut
} from 'lucide-react';
import { payTagihan, getKasInfo } from '../utils/db';
import '../index.css';

export default function MainApp({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');
  const [panicStatus, setPanicStatus] = useState('Aman');
  const [voted, setVoted] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  
  // Real DB state
  const [isPaid, setIsPaid] = useState(user?.lunas || false);
  const [kasTotal, setKasTotal] = useState(0);

  useEffect(() => {
    setKasTotal(getKasInfo());
  }, []);

  const handlePanic = () => {
    setPanicStatus('DARURAT! Sirene Berbunyi...');
    setTimeout(() => alert(`Sistem: Mengirim Sinyal Darurat dari ${user.name} ke Keamanan & Radius 50m!`), 500);
    setTimeout(() => setPanicStatus('Aman'), 5000);
  };

  const handleVote = () => {
    setVoted(true);
    alert('Terima kasih, E-Voting Anda telah terenkripsi di blokchain RT.');
  };

  const handlePay = () => {
    alert('Membuka aplikasi pembayaran (OVO/GoPay/Mobile Banking)...');
    setTimeout(() => {
      alert(`Pembayaran Rp ${user.tagihan.toLocaleString()} Berhasil!`);
      payTagihan(user.id);
      setIsPaid(true);
      setKasTotal(getKasInfo()); // Reload global kas pool
    }, 1500);
  };

  const handleMenuClick = (menu) => {
    if (menu === 'vote') setActiveTab('vote');
    else if (menu === 'ronda') setActiveTab('ronda');
    else if (menu === 'cctv') alert('Menghubungkan ke server CCTV Blok A... [Live Feed sedang dimuat]');
    else if (menu === 'pasar') alert('Membuka Marketplace Warga: Menyediakan sembako dan lapak UMKM lingkungan.');
  };

  const handleScan = () => {
    setCameraActive(true);
    alert('Mengaktifkan kamera perangkat...');
    setTimeout(() => {
      setCameraActive(false);
      alert(`${user.name} berhasil Scan! Checkpoint Pos Utama divalidasi pada ` + new Date().toLocaleTimeString());
    }, 2000);
  };

  // Animation variants for tab transitions
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  if (!user) return null;

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header glass-panel" style={{ borderRadius: '0 0 20px 20px', borderTop: 'none', position: 'sticky', top: 0, zIndex: 10 }}>
        <div className="header-title">SmartRT</div>
        <div className="user-profile" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="icon-btn border-danger text-danger"
            onClick={onLogout}
            title="Keluar"
          >
            <LogOut size={16} />
          </motion.button>
          <div className="avatar-gradient" title="Profil Warga"></div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="content">
        <AnimatePresence mode="wait">
          
          {/* HOME TAB */}
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="tab-content"
            >
              <div className="welcome-section">
                <p className="greeting-small">Selamat Malam,</p>
                <h2 className="greeting-large">{user.name} <span className="text-highlight">({user.blok})</span></h2>
              </div>
              
              <div className="stats-grid">
                <motion.div whileHover={{ y: -5 }} className="stat-card glass-panel gradient-border">
                  <div className="stat-header">
                    <Wallet size={18} className={isPaid ? "text-secondary" : "text-danger"} />
                    <span className="stat-label">Tagihan Bulan Ini</span>
                  </div>
                  {!isPaid ? (
                    <>
                      <div className="stat-value text-danger">Rp {(user.tagihan / 1000)}K</div>
                      <button className="btn btn-danger btn-small" style={{ width: '100%' }} onClick={handlePay}>Bayar QRIS</button>
                    </>
                  ) : (
                    <>
                      <div className="stat-value text-secondary">Lunas</div>
                      <div className="stat-caption" style={{ color: '#10B981', marginTop: '10px', textAlign: 'center', fontWeight: 'bold' }}>✓ Terima Kasih</div>
                    </>
                  )}
                </motion.div>

                <motion.div whileHover={{ y: -5 }} className="stat-card glass-panel">
                  <div className="stat-header">
                    <PieChart size={18} className="text-secondary" />
                    <span className="stat-label">Kas RT Aktif</span>
                  </div>
                  <div className="stat-value text-secondary">Rp {(kasTotal / 1000000).toFixed(1)}M</div>
                  <div className="stat-caption">Transparan & Live</div>
                </motion.div>
              </div>

              {/* Enhanced Panic Button */}
              <div className="panic-container">
                <div className="panic-ring-outer">
                  <div className="panic-ring-inner">
                    <motion.button 
                      className={`panic-btn ${panicStatus !== 'Aman' ? 'active' : ''}`}
                      onClick={handlePanic}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ShieldAlert size={48} />
                      <span>SOS</span>
                    </motion.button>
                  </div>
                </div>
                <motion.div 
                  className="panic-status"
                  animate={{ color: panicStatus === 'Aman' ? '#10B981' : '#EF4444' }}
                >
                  {panicStatus}
                </motion.div>
              </div>

              <h3 className="section-title">Menu Cepat Warga</h3>
              <div className="menu-grid">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glass-panel menu-item" onClick={() => handleMenuClick('vote')}>
                  <div className="menu-icon-wrapper" style={{ background: 'rgba(79, 70, 229, 0.2)', color: '#4F46E5' }}><Vote size={24} /></div>
                  <div>E-Voting</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glass-panel menu-item" onClick={() => handleMenuClick('pasar')}>
                  <div className="menu-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B' }}><ShoppingCart size={24} /></div>
                  <div>Pasar Warga</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glass-panel menu-item" onClick={() => handleMenuClick('cctv')}>
                  <div className="menu-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10B981' }}><Video size={24} /></div>
                  <div>CCTV Blok</div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="glass-panel menu-item" onClick={() => handleMenuClick('ronda')}>
                  <div className="menu-icon-wrapper" style={{ background: 'rgba(236, 72, 153, 0.2)', color: '#EC4899' }}><ShieldHalf size={24} /></div>
                  <div>Jadwal Ronda</div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* E-VOTING TAB */}
          {activeTab === 'vote' && (
            <motion.div 
              key="vote"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="tab-content"
            >
              <div className="page-header">
                <div className="page-icon-wrapper bg-primary"><Vote size={28} /></div>
                <div>
                  <h2 className="page-title text-primary">E-Voting Warga</h2>
                  <p className="page-subtitle">Pemungutan suara resmi praktis & aman.</p>
                </div>
              </div>
              
              <div className="glass-panel vote-card" style={{ marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '5px' }}>Usulan Kenaikan Iuran Sampah 2026</h3>
                <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '20px' }}>Oleh: Ketua RT 04 • Berakhir besok</p>
                
                {!voted ? (
                  <div className="vote-actions">
                    <motion.button whileTap={{ scale: 0.95 }} className="btn btn-primary" onClick={handleVote}>Setuju (Rp 30rb)</motion.button>
                    <motion.button whileTap={{ scale: 0.95 }} className="btn btn-outline border-danger" onClick={handleVote}>Tolak (Tetap Rp 20rb)</motion.button>
                  </div>
                ) : (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="vote-success-msg"
                  >
                    <CheckCircle size={20} /> Suara Anda telah terekam di blockchain
                  </motion.div>
                )}
              </div>
              
              <div className="glass-panel">
                <h3 style={{ marginBottom: '15px' }}>Hasil Sementara (Live)</h3>
                <div className="progress-container">
                  <div className="progress-info">
                    <span>Setuju</span>
                    <span className="text-primary font-bold">70%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <motion.div 
                      className="progress-bar-fill bg-primary" 
                      initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1, delay: 0.2 }}
                    />
                  </div>
                </div>
                <div className="progress-container" style={{ marginTop: '15px' }}>
                  <div className="progress-info">
                    <span>Tolak</span>
                    <span className="text-danger font-bold">30%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <motion.div 
                      className="progress-bar-fill bg-danger" 
                      initial={{ width: 0 }} animate={{ width: '30%' }} transition={{ duration: 1, delay: 0.4 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* RONDA TAB */}
          {activeTab === 'ronda' && (
            <motion.div 
              key="ronda"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="tab-content"
            >
              <div className="page-header">
                <div className="page-icon-wrapper bg-secondary"><ShieldHalf size={28} /></div>
                <div>
                  <h2 className="page-title text-secondary">Scanner Ronda QR</h2>
                  <p className="page-subtitle">Validasi checkpoint patroli malam.</p>
                </div>
              </div>
              
              <div className="glass-panel scanner-card">
                <div className="scanner-frame">
                  <motion.div 
                    className="scanner-line"
                    animate={{ y: cameraActive ? [0, 180, 0] : 0, opacity: cameraActive ? 1 : 0 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <MapPin size={48} className="text-secondary" style={{ opacity: cameraActive ? 1 : 0.2, transition: '0.3s' }} />
                </div>
                <h3>Arahkan ke Tiang Checkpoint</h3>
                <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '20px' }}>Catatan jam & lokasi otomatis tersimpan.</p>
                <motion.button 
                  whileTap={{ scale: 0.95 }}
                  className={`btn btn-full ${cameraActive ? 'btn-danger' : 'btn-secondary btn-glow'}`}
                  onClick={cameraActive ? () => setCameraActive(false) : handleScan}
                >
                  {cameraActive ? 'Batalkan Scanner' : 'Buka Kamera Scanner'}
                </motion.button>
              </div>
              
              <h3 className="section-title" style={{ marginTop: '30px' }}>Riwayat Malam Ini</h3>
              <div className="list-group">
                <motion.div whileHover={{ x: 5 }} className="list-item">
                  <div className="list-item-content">
                    <div className="list-item-title">Checkpoint Pos Utara</div>
                    <div className="list-item-desc">Pak Slamet • 01:15 AM</div>
                  </div>
                  <div className="badge badge-success"><CheckCircle size={14} /> Valid</div>
                </motion.div>
                <motion.div whileHover={{ x: 5 }} className="list-item">
                  <div className="list-item-content">
                    <div className="list-item-title">Checkpoint Gang C</div>
                    <div className="list-item-desc">Pak Wahyu • 02:30 AM</div>
                  </div>
                  <div className="badge badge-success"><CheckCircle size={14} /> Valid</div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <footer className="bottom-nav glass-panel" style={{ borderRadius: '20px 20px 0 0', borderBottom: 'none', margin: '0' }}>
        <div className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Home size={24} className="nav-icon" />
          <span>Home</span>
        </div>
        <div className={`nav-item ${activeTab === 'vote' ? 'active' : ''}`} onClick={() => setActiveTab('vote')}>
          <Vote size={24} className="nav-icon" />
          <span>Voting</span>
        </div>
        <div className={`nav-item ${activeTab === 'ronda' ? 'active' : ''}`} onClick={() => setActiveTab('ronda')}>
          <ShieldHalf size={24} className="nav-icon" />
          <span>Patroli</span>
        </div>
      </footer>
    </div>
  );
}
