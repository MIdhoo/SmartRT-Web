import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck, Zap, Users, ShieldAlert } from 'lucide-react';
import '../index.css';

export default function Intro({ onNext }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="intro-container">
      {/* Hero Section */}
      <section className="intro-section hero-section">
        <div className="blobs-container">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>
        
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="badge-glow">
            <span>Versi 2.0.4. Beta</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="hero-title">
            Masa Depan<br /><span className="gradient-text">Lingkungan Kita</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="hero-subtitle">
            SmartRT adalah inovasi digital untuk warga. Dari E-Voting, Keamanan 24 Jam, hingga transparansi kas RT dalam genggaman Anda.
          </motion.p>

          <motion.div variants={itemVariants} className="scroll-indicator">
            <p>Scroll untuk menjelajah</p>
            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown size={28} />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Feature 1 */}
      <section className="intro-section feature-section">
        <motion.div 
          className="feature-card glass-panel-heavy"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="feature-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10B981' }}>
            <ShieldCheck size={36} />
          </div>
          <h2>Keamanan Terpadu & SOS Pintar</h2>
          <p>Tombol SOS terhubung langsung dengan pihak keamanan dan warga sekitar radius 50 meter. Pantau juga CCTV blok secara live.</p>
        </motion.div>
      </section>

      {/* Feature 2 */}
      <section className="intro-section feature-section">
        <motion.div 
          className="feature-card glass-panel-heavy"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="feature-icon-wrapper" style={{ background: 'rgba(79, 70, 229, 0.2)', color: '#4F46E5' }}>
            <Users size={36} />
          </div>
          <h2>E-Voting & Demokrasi Warga</h2>
          <p>Tak perlu lagi kumpul RT. Ikuti pemilihan atau jajak pendapat (seperti kenaikan iuran) secara online yang aman dengan teknologi blockchain.</p>
        </motion.div>
      </section>

      {/* Call to Action */}
      <section className="intro-section cta-section">
        <motion.div 
          className="cta-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          <Zap size={48} className="cta-icon gradient-text" />
          <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Siap Bergabung?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>
            Akses lingkungan pintar Anda sekarang juga. Nikmati era baru bertetangga.
          </p>
          
          <button className="btn btn-primary btn-large btn-glow" onClick={onNext}>
            Masuk ke SmartRT <ChevronDown size={20} style={{ transform: 'rotate(-90deg)', marginLeft: '10px' }}/>
          </button>
        </motion.div>
      </section>
    </div>
  );
}
