import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, UserPlus, LogOut, Trash2, Shield
} from 'lucide-react';
import { getUsers, deleteUser, addUser, getKasInfo } from '../utils/db';
import '../index.css';

export default function AdminApp({ onLogout }) {
  const [wargaList, setWargaList] = useState([]);
  const [totalKas, setTotalKas] = useState(0);

  // Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newNik, setNewNik] = useState('');
  const [newPass, setNewPass] = useState('');
  const [newBlok, setNewBlok] = useState('');

  const loadData = () => {
    const users = getUsers().filter(u => u.role === 'warga');
    setWargaList(users);
    setTotalKas(getKasInfo());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddWarga = (e) => {
    e.preventDefault();
    if (!newName || !newNik || !newPass || !newBlok) return;

    addUser({ name: newName, nik: newNik, password: newPass, blok: newBlok });
    setShowAddForm(false);
    
    // Reset form
    setNewName(''); setNewNik(''); setNewPass(''); setNewBlok('');
    
    // Toast & Reload
    alert('Warga berhasil ditambahkan! Silakan simulasikan login menggunakan NIK & Sandi tersebut.');
    loadData();
  };

  const handleDelete = (id) => {
    if (confirm('Yakin ingin menghapus warga ini?')) {
      deleteUser(id);
      loadData();
    }
  };

  return (
    <div className="app-container" style={{ background: 'var(--dark)' }}>
      {/* Header Admin */}
      <header className="header glass-panel" style={{ borderRadius: '0 0 20px 20px', borderTop: 'none', position: 'sticky', top: 0, zIndex: 10 }}>
        <div className="header-title" style={{ background: 'linear-gradient(to right, #10B981, #047857)', WebkitBackgroundClip: 'text' }}>
          RT Dashboard
        </div>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onLogout}
          className="icon-btn border-danger text-danger"
          title="Keluar"
        >
          <LogOut size={20} />
        </motion.button>
      </header>

      <div className="content">
        <div className="welcome-section">
          <p className="greeting-small">Akses Khusus Admin</p>
          <h2 className="greeting-large">Ketua RT 04</h2>
        </div>

        {/* Statistik */}
        <div className="stats-grid">
          <div className="stat-card glass-panel gradient-border" style={{ borderColor: 'var(--secondary)' }}>
            <div className="stat-header">
              <Users size={18} className="text-secondary" />
              <span className="stat-label">Total Warga Terdaftar</span>
            </div>
            <div className="stat-value text-secondary">{wargaList.length} KK</div>
          </div>
          <div className="stat-card glass-panel">
            <div className="stat-header">
              <Shield size={18} className="text-primary" />
              <span className="stat-label">Total Kas RT</span>
            </div>
            <div className="stat-value text-primary">Rp {(totalKas / 1000000).toFixed(1)}M</div>
          </div>
        </div>

        {/* Manajemen Warga Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 className="section-title" style={{ margin: 0 }}>Daftar Warga</h3>
          <button 
            className="btn btn-secondary btn-small btn-glow" 
            onClick={() => setShowAddForm(!showAddForm)}
            style={{ display: 'flex', gap: '8px' }}
          >
            <UserPlus size={16} /> Tambah Warga
          </button>
        </div>

        {/* Form Tambah Warga */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div 
              initial={{ opacity: 0, height: 0, scale: 0.95 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.95 }}
              style={{ overflow: 'hidden', marginBottom: '20px' }}
            >
               <form onSubmit={handleAddWarga} className="glass-panel" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--secondary)' }}>
                  <h4 style={{ marginBottom: '15px', color: 'var(--secondary)' }}>Registrasi Warga Baru</h4>
                  <div style={{ display: 'grid', gap: '12px' }}>
                    <input type="text" placeholder="Nama Lengkap" className="glass-input" style={{ paddingLeft: '16px' }} value={newName} onChange={e=>setNewName(e.target.value)} required />
                    <input type="text" placeholder="Blok / Nomor Rumah (Contoh: B-05)" className="glass-input" style={{ paddingLeft: '16px' }} value={newBlok} onChange={e=>setNewBlok(e.target.value)} required />
                    <input type="text" placeholder="NIK (Digunakan untuk Login)" className="glass-input" style={{ paddingLeft: '16px' }} value={newNik} onChange={e=>setNewNik(e.target.value)} required />
                    <input type="text" placeholder="Kata Sandi / PIN" className="glass-input" style={{ paddingLeft: '16px' }} value={newPass} onChange={e=>setNewPass(e.target.value)} required />
                    <button type="submit" className="btn btn-secondary" style={{ marginTop: '5px' }}>Simpan Akun</button>
                  </div>
               </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* List of Warga */}
        <div className="list-group">
          {wargaList.map((warga) => (
            <div key={warga.id} className="list-item" style={{ cursor: 'default' }}>
              <div>
                <div className="list-item-title">{warga.name}</div>
                <div className="list-item-desc">NIK: {warga.nik} • Blok: {warga.blok}</div>
                <div style={{ fontSize: '0.75rem', color: warga.lunas ? '#10B981' : '#EF4444', marginTop: '4px' }}>
                  Status Iuran: {warga.lunas ? 'Lunas' : 'Belum Bayar'}
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                className="icon-btn" 
                style={{ color: '#EF4444', border: 'none', background: 'rgba(239, 68, 68, 0.1)' }}
                onClick={() => handleDelete(warga.id)}
                title="Hapus Warga"
              >
                <Trash2 size={18} />
              </motion.button>
            </div>
          ))}

          {wargaList.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', margin: '30px 0' }}>
              Belum ada warga terdaftar.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
