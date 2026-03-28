import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Code, 
  FileText, 
  Wand2, 
  Plus, 
  Trash2, 
  ChevronLeft, 
  Download,
  Share2,
  Layout,
  Languages,
  CheckCircle2,
  Trophy,
  Rocket,
  Sparkles,
  Zap,
  Menu,
  X
} from 'lucide-react';
import './CVBuilder.css';

const CVBuilder = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('personal');
  const [template, setTemplate] = useState('modern');
  const [cvData, setCvData] = useState({
    personal: { name: '', email: '', phone: '', title: '', location: '', website: '' },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    languages: []
  });

  const [magicQuery, setMagicQuery] = useState({ title: '', keywords: '' });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [cvScore, setCvScore] = useState(0);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  // Score Calculation
  useEffect(() => {
    let score = 0;
    if (cvData.personal.name) score += 20;
    if (cvData.summary) score += 20;
    if (cvData.experience.length > 0) score += 20;
    if (cvData.education.length > 0) score += 20;
    if (cvData.skills.length > 2) score += 20;
    setCvScore(score);
  }, [cvData]);

  const handleInputChange = (section, field, value, id = null) => {
    if (id !== null) {
      const newData = { ...cvData };
      const index = newData[section].findIndex(item => item.id === id);
      newData[section][index][field] = value;
      setCvData(newData);
    } else {
      setCvData({
        ...cvData,
        [section]: { ...cvData[section], [field]: value }
      });
    }
  };

  const handleMagicGenerate = async () => {
    if (!magicQuery.title) return alert('Lavozimni kiriting!');
    setIsGenerating(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5005';
      const res = await fetch(`${apiUrl}/api/ai-magic`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(magicQuery)
      });
      const data = await res.json();
      if (data.success) {
        setCvData({
          ...cvData,
          summary: data.data.summary,
          experience: data.data.experience,
          skills: data.data.skills
        });
        setActiveTab('summary');
      }
    } catch (err) { alert('AI bilan bog\'lanishda xato.'); }
    finally { setIsGenerating(false); }
  };

  const saveCv = async () => {
    setIsSaving(true);
    try {
       const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5005';
       await fetch(`${apiUrl}/api/cvs`, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(cvData)
       });
       alert('Muvaffaqiyatli saqlandi!');
       onBack();
    } catch (err) { alert('Saqlashda xato.'); }
    finally { setIsSaving(false); }
  };

  const tabs = [
    { id: 'magic', label: 'AI Magic', icon: <Sparkles size={18} /> },
    { id: 'personal', label: 'Shaxsiy', icon: <User size={18} /> },
    { id: 'summary', label: 'Maqsad', icon: <FileText size={18} /> },
    { id: 'experience', label: 'Tajriba', icon: <Briefcase size={18} /> },
    { id: 'education', label: 'Ta\'lim', icon: <GraduationCap size={18} /> },
    { id: 'skills', label: 'Ko\'nikmalar', icon: <Code size={18} /> },
    { id: 'templates', label: 'Dizayn', icon: <Layout size={18} /> }
  ];

  return (
    <motion.div className="cv-builder-wrapper" initial={{ x: '100%' }} animate={{ x: 0 }}>
      {/* Header */}
      <div className="builder-header">
         <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button onClick={onBack} className="btn-secondary builder-back-btn">
               <ChevronLeft size={20} /> <span className="desktop-only">Chiqish</span>
            </button>
            <div className="nav-logo desktop-only">
               <span>CV<span className="text-gradient">PRO</span> BUILDER</span>
            </div>
         </div>

         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="cv-score-widget glass-panel desktop-only">
               <div className="score-ring" style={{ borderColor: cvScore > 70 ? '#50c878' : '#ffd700' }}>{cvScore}%</div>
               <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Mukammallik</span>
            </div>
            <button className="btn-primary" onClick={saveCv} disabled={isSaving}>
              {isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
            </button>
         </div>
      </div>

      <div className="builder-main">
        {/* Mobile Toggle */}
        <button className="mobile-only sidebar-toggle" onClick={() => setShowMobileSidebar(!showMobileSidebar)}>
          {showMobileSidebar ? <X /> : <Menu />}
        </button>

        {/* Sidebar */}
        <div className={`builder-sidebar glass-panel ${showMobileSidebar ? 'mobile-show' : ''}`}>
           {tabs.map(tab => (
             <button 
               key={tab.id}
               className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
               onClick={() => { setActiveTab(tab.id); setShowMobileSidebar(false); }}
             >
               {tab.icon} <span className="tab-label">{tab.label}</span>
             </button>
           ))}
        </div>

        {/* Form */}
        <div className="builder-form shadow-xl">
           <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                 {activeTab === 'magic' && (
                   <div className="form-section">
                      <div className="flex-center" style={{ flexDirection: 'column', textAlign: 'center', gap: '24px', padding: '40px 0' }}>
                         <Zap size={64} className="text-gradient" />
                         <h2>AI Magic Mode</h2>
                         <p className="text-muted">Faqat o'z sohangizni ayting, biz butun CVingizni tayyorlab beramiz!</p>
                         <div className="form-group" style={{ width: '100%' }}>
                            <label>Sohangiz (Masalan: Senior Full-Stack Developer)</label>
                            <input type="text" placeholder="Karyerangizni yozing..." value={magicQuery.title} onChange={(e) => setMagicQuery({...magicQuery, title: e.target.value})} />
                         </div>
                         <div className="form-group" style={{ width: '100%' }}>
                            <label>Kalit so'zlar (React, Node.js, Python)</label>
                            <input type="text" placeholder="Eng yaxshi texnologiyalarni yozing..." value={magicQuery.keywords} onChange={(e) => setMagicQuery({...magicQuery, keywords: e.target.value})} />
                         </div>
                         <button className="btn-primary" onClick={handleMagicGenerate} style={{ width: '100%', padding: '20px' }} disabled={isGenerating}>
                            {isGenerating ? 'AI o\'ylamoqda...' : 'CVni generatsiya qilish ✨'}
                         </button>
                      </div>
                   </div>
                 )}

                 {activeTab === 'personal' && (
                   <div className="form-section">
                      <h2>Shaxsiy Ma'lumotlar</h2>
                      <div className="input-grid">
                         <div className="form-group"><label>To'liq Ism</label><input type="text" value={cvData.personal.name} onChange={(e) => handleInputChange('personal', 'name', e.target.value)} /></div>
                         <div className="form-group"><label>Lavozim</label><input type="text" value={cvData.personal.title} onChange={(e) => handleInputChange('personal', 'title', e.target.value)} /></div>
                         <div className="form-group"><label>Email</label><input type="email" value={cvData.personal.email} onChange={(e) => handleInputChange('personal', 'email', e.target.value)} /></div>
                         <div className="form-group"><label>Telefon</label><input type="text" value={cvData.personal.phone} onChange={(e) => handleInputChange('personal', 'phone', e.target.value)} /></div>
                      </div>
                   </div>
                 )}

                 {activeTab === 'summary' && (
                   <div className="form-section">
                      <h2>Professional Maqsad</h2>
                      <textarea rows="10" value={cvData.summary} onChange={(e) => setCvData({...cvData, summary: e.target.value})}></textarea>
                   </div>
                 )}

                 {/* Other tabs follow current structure but with improved styling */}
                 {activeTab === 'experience' && (
                   <div className="form-section">
                      <button className="btn-secondary" onClick={() => setCvData({ ...cvData, experience: [...cvData.experience, { id: Date.now(), company: '', position: '', duration: '', description: '' }] })}>
                         <Plus size={18} /> Qo'shish
                      </button>
                      {cvData.experience.map(exp => (
                        <div key={exp.id} className="glass-panel" style={{ padding: '20px', marginTop: '20px', borderRadius: '16px' }}>
                           <input placeholder="Kompaniya" style={{ marginBottom: '10px' }} value={exp.company} onChange={(e) => handleInputChange('experience', 'company', e.target.value, exp.id)} />
                           <input placeholder="Lavozim" value={exp.position} onChange={(e) => handleInputChange('experience', 'position', e.target.value, exp.id)} />
                        </div>
                      ))}
                   </div>
                 )}
              </motion.div>
           </AnimatePresence>
        </div>

        {/* Preview Area (Desktop Only) */}
        <div className={`builder-preview template-${template} desktop-only`}>
           <div className="preview-container shadow-2xl">
              <div className="cv-document">
                 <h1>{cvData.personal.name || 'Ism Familiya'}</h1>
                 <p className="text-emerald" style={{ fontWeight: 600 }}>{cvData.personal.title || 'Platformada yozing'}</p>
                 <div className="cv-contact">
                    <span>{cvData.personal.email}</span>
                    <span>{cvData.personal.phone}</span>
                 </div>
                 <div className="cv-section">
                    <h3>MAQSAD</h3><div className="cv-divider"></div>
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{cvData.summary || 'Summary...'}</p>
                 </div>
                 <div className="cv-section">
                    <h3>TAJRIBA</h3><div className="cv-divider"></div>
                    {cvData.experience.map(exp => (
                      <div key={exp.id} style={{ marginBottom: '12px' }}>
                        <strong>{exp.position}</strong> @ {exp.company}
                        <p style={{ fontSize: '0.85rem' }}>{exp.description}</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CVBuilder;
