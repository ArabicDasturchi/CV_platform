import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare, X, Send } from 'lucide-react';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div className="ai-assistant-wrapper" style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 2000 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="glass-panel"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            style={{ 
              width: '320px', 
              height: '400px', 
              borderRadius: '24px', 
              marginBottom: '20px', 
              display: 'flex', 
              flexDirection: 'column',
              padding: '20px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sparkles size={20} className="text-emerald" />
                <h4 style={{ margin: 0 }}>AI Yordamchi</h4>
              </div>
              <X size={20} onClick={() => setIsOpen(false)} style={{ cursor: 'pointer' }} />
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
              <div className="glass-panel" style={{ padding: '12px', borderRadius: '12px 12px 12px 0', alignSelf: 'flex-start', background: 'rgba(80, 200, 120, 0.1)' }}>
                Assalomu alaykum! Men sizga professional CV yaratishda yordam berishi mumkin bo'lgan sun'iy intellektman. Savolingiz bormi?
              </div>
              <div className="glass-panel" style={{ padding: '12px', borderRadius: '12px 12px 0 12px', alignSelf: 'flex-end', background: 'rgba(255, 215, 0, 0.1)' }}>
                Qaysi qolibni (template) tanlash yaxshiroq?
              </div>
              <div className="glass-panel" style={{ padding: '12px', borderRadius: '12px 12px 12px 0', alignSelf: 'flex-start', background: 'rgba(80, 200, 120, 0.1)' }}>
                Agar siz dasturchi bo'lsangiz, **Modern Professional** juda mos keladi. Dizaynerlik uchun esa **Creative Dark** ajoyib tanlov!
              </div>
            </div>

            <div style={{ marginTop: '20px', position: 'relative' }}>
              <input 
                type="text" 
                placeholder="Savol yozing..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{ width: '100%', padding: '12px 40px 12px 16px', borderRadius: '30px', border: '1px solid var(--glass-border)', background: 'var(--bg-hover)', color: '#fff' }}
              />
              <Send size={18} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        className="btn-primary"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          width: '64px', 
          height: '64px', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <Sparkles size={28} />
      </motion.button>
    </div>
  );
};

export default AIAssistant;
