import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  FileText, 
  Cpu, 
  Zap, 
  ChevronRight, 
  CheckCircle, 
  Layout,
  Globe,
  Star,
  Users,
  ShieldCheck,
  CreditCard,
  MessageSquare,
  Menu,
  X,
  Plus,
  LogOut,
  User as UserIcon,
  Trash2,
  Edit3,
  Sun,
  Moon,
  TrendingUp,
  Download
} from 'lucide-react';
import CVBuilder from './components/CVBuilder';
import AIAssistant from './components/AIAssistant';
import AuthModal from './components/AuthModal';
import './App.css';

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showBuilder, setShowBuilder] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedCvs, setSavedCvs] = useState([]);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check local storage for existing user
    const token = localStorage.getItem('cvpro_token');
    if (token) {
       // Simulate session restore
       setUser({ name: 'Foydalanuvchi', email: 'user@example.com' });
       fetchCvs();
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchCvs = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5005';
      const res = await fetch(`${apiUrl}/api/cvs`);
      const data = await res.json();
      if (data.success) setSavedCvs(data.cvs);
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => {
    localStorage.removeItem('cvpro_token');
    setUser(null);
    setShowBuilder(false);
  };

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8 }
  };

  return (
    <div className={`app-container ${mobileMenuOpen ? 'menu-open' : ''}`}>
      <AnimatePresence>
        {showBuilder && (
          <CVBuilder onBack={() => setShowBuilder(false)} />
        )}
      </AnimatePresence>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onAuthSuccess={(userData) => {
          setUser(userData);
          fetchCvs();
        }} 
      />

      <AIAssistant />

      {/* Navigation */}
      <motion.nav 
        className={`nav-bar glass-panel ${scrolled ? 'scrolled-nav' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        <div className="nav-logo">
          <Sparkles className="text-emerald" size={32} />
          <span>CV<span className="text-gradient">PRO</span> AI</span>
        </div>
        
        <div className="nav-links desktop-only">
          <a href="#features">Xususiyatlar</a>
          <a href="#pricing">Narxlar</a>
          <button className="btn-secondary" onClick={() => !user ? setIsAuthOpen(true) : null}>
            {user ? `Salom, ${user.name.split(' ')[0]}` : 'Kirish'}
          </button>
          <button className="btn-primary" onClick={() => user ? setShowBuilder(true) : setIsAuthOpen(true)}>
            {user ? 'CV Yaratish' : 'Boshlash'}
          </button>
          {user && <button onClick={handleLogout} className="text-dim" style={{ background: 'transparent' }}><LogOut size={20} /></button>}
          
          <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
            className="text-dim hover-white" 
            style={{ background: 'transparent', padding: '8px', border: '1px solid var(--glass-border)', borderRadius: '50%', display: 'flex' }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <button className="mobile-only" style={{ background: 'transparent' }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="mobile-sidebar glass-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
          >
             <div style={{ padding: '100px 40px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                <a href="#features" onClick={() => setMobileMenuOpen(false)}>Xususiyatlar</a>
                <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Narxlar</a>
                <div className="divider" style={{ background: 'var(--glass-border)', height: '1px' }}></div>
                <button className="btn-primary" style={{ width: '100%' }} onClick={() => { setMobileMenuOpen(false); user ? setShowBuilder(true) : setIsAuthOpen(true); }}>
                  CV Yaratish
                </button>
                {user ? (
                  <button className="btn-secondary" style={{ width: '100%' }} onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>Chiqish</button>
                ) : (
                  <button className="btn-secondary" style={{ width: '100%' }} onClick={() => { setIsAuthOpen(true); setMobileMenuOpen(false); }}>Kirish</button>
                )}
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section or Dashboard */}
      {!user ? (
        <section className="hero-section container">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="flex-center" style={{ marginBottom: '24px' }}>
              <span className="glass-panel text-emerald" style={{ padding: '10px 24px', borderRadius: '40px', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--secondary-glow)' }}>
                <Star size={16} fill="var(--secondary)" /> O'zbekistonning Ishonchli AI Platformasi
              </span>
            </div>
            <h1 className="hero-title">
              Karyerangizni <br /><span className="text-gradient">AI Kuchida</span> Quring
            </h1>
            <p className="hero-subtitle">
              CVPRO AI - Har doim orzuingizdagi ishni topishingizga ko'maklashadi. Professional, tezkor va zamonaviy yondashuv.
            </p>
            <div className="flex-center" style={{ gap: '20px', marginTop: '40px' }}>
              <button className="btn-primary" onClick={() => setIsAuthOpen(true)} style={{ padding: '20px 50px', fontSize: '1.2rem' }}>
                Hozir Boshlash <ChevronRight size={22} />
              </button>
            </div>
          </motion.div>
        </section>
      ) : (
        <section className="container" style={{ paddingTop: '160px', paddingBottom: '100px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
             <div>
               <h2>Salom, <span className="text-gradient">{user.name}</span>!</h2>
               <p className="text-muted">Karyerangizni boshqarish paneli</p>
             </div>
             <button className="btn-primary" onClick={() => setShowBuilder(true)} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Plus size={20} /> Yangi CV Yaratish
             </button>
           </div>

           {/* Dashboard Stats */}
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '60px' }}>
              <div className="glass-panel" style={{ padding: '30px', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                 <div style={{ background: 'var(--primary-glow)', color: 'var(--primary)', padding: '16px', borderRadius: '16px' }}><FileText size={32} /></div>
                 <div><h3 style={{ fontSize: '2rem', margin: 0 }}>{savedCvs.length}</h3><p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>Jami CVlar</p></div>
              </div>
              <div className="glass-panel" style={{ padding: '30px', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                 <div style={{ background: 'var(--secondary-glow)', color: 'var(--secondary)', padding: '16px', borderRadius: '16px' }}><TrendingUp size={32} /></div>
                 <div><h3 style={{ fontSize: '2rem', margin: 0 }}>{savedCvs.length > 0 ? '85%' : '0%'}</h3><p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>O'rtacha Sifat</p></div>
              </div>
              <div className="glass-panel" style={{ padding: '30px', borderRadius: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                 <div style={{ background: 'rgba(0, 122, 255, 0.1)', color: '#007aff', padding: '16px', borderRadius: '16px' }}><Download size={32} /></div>
                 <div><h3 style={{ fontSize: '2rem', margin: 0 }}>{savedCvs.length * 2}</h3><p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>Yuklab olinganlar</p></div>
              </div>
           </div>
           
           <h3 style={{ marginBottom: '24px' }}>Mening CVlarim</h3>
           <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
              {savedCvs.length > 0 ? savedCvs.map(cv => (
                <motion.div key={cv.id} className="glass-card" style={{ padding: '30px', position: 'relative', overflow: 'hidden' }} {...fadeIn}>
                   <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '100px', height: '100px', background: 'var(--primary-glow)', filter: 'blur(30px)', borderRadius: '50%' }}></div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                      <div style={{ background: 'rgba(80, 200, 120, 0.1)', color: 'var(--secondary)', padding: '10px', borderRadius: '14px' }}>
                        <FileText size={24} />
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                         <button className="text-dim hover-white" style={{ background: 'var(--bg-hover)', padding: '8px', borderRadius: '50%' }}><Edit3 size={18} /></button>
                         <button className="text-dim hover-red" style={{ background: 'var(--bg-hover)', padding: '8px', borderRadius: '50%' }}><Trash2 size={18} /></button>
                      </div>
                   </div>
                   <h3 style={{ fontSize: '1.4rem', marginBottom: '8px', position: 'relative', zIndex: 1 }}>{cv.personal.title || 'Professional CV'}</h3>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--secondary)' }}></div>
                      <p className="text-muted" style={{ fontSize: '0.9rem', margin: 0 }}>{new Date(cv.createdAt).toLocaleDateString()}</p>
                   </div>
                   <button className="btn-secondary" style={{ width: '100%', fontSize: '0.95rem', padding: '14px', position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                     <Download size={18} /> PDF Yuklab olish
                   </button>
                </motion.div>
              )) : (
                <div className="glass-panel" style={{ gridColumn: '1 / -1', padding: '80px', textAlign: 'center', borderRadius: '32px', borderStyle: 'dashed', borderWidth: '2px' }}>
                   <div style={{ width: '80px', height: '80px', background: 'var(--bg-hover)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: 'var(--text-muted)' }}><FileText size={40} /></div>
                   <h3 style={{ marginBottom: '16px' }}>Hali CV yaratilmadi</h3>
                   <p className="text-muted" style={{ marginBottom: '24px' }}>Karyerangizni yangi bosqichga olib chiqish uchun birinchi CVingizni yarating.</p>
                   <button onClick={() => setShowBuilder(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto' }}><Plus size={18} /> Yangi CV</button>
                </div>
              )}
           </div>
        </section>
      )}

      {/* Common UI Sections */}
      <section id="features" className="container" style={{ padding: '120px 0' }}>
         <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>Nega <span className="text-emerald">CVPRO</span>?</h2>
         </div>
         <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {[
              { icon: <Cpu />, title: "AI Magic Generator", desc: "Faqat mavzuni ayting, qolganini AIga qo'ying." },
              { icon: <Globe />, title: "Ko'p tilli tizim", desc: "Diplomatsiya va xalqaro ishlar uchun hamma tillarda." },
              { icon: <CreditCard />, title: "Xavfsiz To'lovlar", desc: "Hamma to'lovlar 100% himoyalangan." }
            ].map((item, i) => (
              <div key={i} className="glass-card" style={{ padding: '32px' }}>
                <div style={{ color: 'var(--primary)', marginBottom: '20px' }}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p className="text-muted" style={{ marginTop: '10px' }}>{item.desc}</p>
              </div>
            ))}
         </div>
      </section>

      <footer className="container" style={{ padding: '60px 0', borderTop: '1px solid var(--glass-border)' }}>
        <p className="text-dim" style={{ textAlign: 'center' }}>© 2026 CVPRO AI Platforms. Professional darajadagi kelajak.</p>
      </footer>
    </div>
  );
};

export default App;
