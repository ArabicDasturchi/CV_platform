import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Sparkles } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLogin && !formData.name) return setError("Ismni kiriting.");
    if (!formData.email || !formData.password) return setError("Barcha maydonlarni to'ldiring.");
    
    setLoading(true);
    setError('');

    const endpoint = isLogin ? '/api/login' : '/api/register';
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5005';
      const res = await fetch(`${apiUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        if (isLogin) {
          localStorage.setItem('cvpro_token', data.token);
          onAuthSuccess(data.user);
          onClose();
        } else {
          setIsLogin(true);
          setFormData({ ...formData, password: '' });
          alert('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! Endi kiring.');
        }
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Server bilan bog\'lanishda xatolik.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    // Google yordamida mock avtorizatsiya
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5005';
      const res = await fetch(`${apiUrl}/api/google-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'google_user@example.com',
          name: 'Google Foydalanuvchi',
          picture: 'https://ui-avatars.com/api/?name=Google+User&background=random'
        })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('cvpro_token', data.token);
        onAuthSuccess(data.user);
        onClose();
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Google orqali kirishda xatolik.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="auth-overlay glass-panel" style={{ position: 'fixed', inset: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }}>
          <motion.div 
            className="auth-modal shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            style={{ width: '400px', background: 'var(--bg-card)', padding: '40px', borderRadius: '32px', position: 'relative', border: '1px solid var(--glass-border)' }}
          >
            <button onClick={onClose} style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent' }}><X size={24} color="var(--text-main)" /></button>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <Sparkles className="text-emerald" size={40} style={{ margin: '0 auto 16px' }} />
              <h2 style={{ color: 'var(--text-main)' }}>{isLogin ? 'Xush Kelibsiz' : 'Ro\'yxatdan O\'tish'}</h2>
              <p className="text-muted">{isLogin ? 'Hisobingizga kirib davom eting' : 'Yangi hisob yarating'}</p>
            </div>

            {error && <div style={{ background: 'rgba(255, 77, 77, 0.1)', color: '#ff4d4d', padding: '12px', borderRadius: '12px', marginBottom: '20px', fontSize: '0.9rem', textAlign: 'center', border: '1px solid rgba(255, 77, 77, 0.2)' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label>To'liq ism</label>
                  <div style={{ position: 'relative' }}>
                    <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                    <input style={{ paddingLeft: '48px', width: '100%' }} type="text" placeholder="Ali Valiyev" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  </div>
                </div>
              )}
              <div className="form-group">
                <label>Elektron pochta</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                  <input style={{ paddingLeft: '48px', width: '100%' }} type="email" placeholder="example@mail.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Parol</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                  <input style={{ paddingLeft: '48px', width: '100%' }} type="password" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                </div>
              </div>

              <button className="btn-primary" style={{ width: '100%', padding: '16px', marginTop: '10px' }} disabled={loading}>
                {loading ? 'Kutmoqda...' : (isLogin ? 'Kirish' : 'Hisob Yaratish')}
              </button>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '24px 0' }}>
               <div style={{ height: '1px', background: 'var(--glass-border)', flex: 1 }}></div>
               <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>YOKI</span>
               <div style={{ height: '1px', background: 'var(--glass-border)', flex: 1 }}></div>
            </div>

            <button 
              onClick={handleGoogleLogin} 
              disabled={loading}
              style={{ 
                width: '100%', 
                padding: '16px', 
                background: 'var(--bg-hover)', 
                border: '1px solid var(--glass-border)', 
                borderRadius: '30px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '12px',
                color: 'var(--text-main)',
                fontWeight: 600,
                transition: 'var(--transition-fast)'
              }}
              className="google-btn"
            >
              <svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              Google orqali davom etish
            </button>

            <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              {isLogin ? 'Hisobingiz yo\'qmi?' : 'Hisobingiz bormi?'} {' '}
              <span 
                onClick={() => { setIsLogin(!isLogin); setError(''); setFormData({name: '', email: '', password: ''}); }} 
                style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
              >
                {isLogin ? 'Ro\'yxatdan o\'ting' : 'Kiring'}
              </span>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
