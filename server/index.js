import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = process.env.PORT || 5005;
const SECRET_KEY = 'cvpro-ai-secret-key';

app.use(cors());
app.use(bodyParser.json());

// Mock Databases
let users = [];
let cvs = [];

// --- AUTH ENDPOINTS ---

app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Iltimos, barcha maydonlarni to\'ldiring.' });
  if (users.find(u => u.email === email)) return res.status(400).json({ success: false, message: 'Bu email ro\'yxatdan o\'tgan.' });
  
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now(), name, email, password: hashedPassword };
  users.push(newUser);
  res.json({ success: true, message: 'Foydalanuvchi ro\'yxatdan o\'tdi.' });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ success: false, message: 'Email va parolni kiriting.' });
  
  const user = users.find(u => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, message: 'Email yoki parol noto\'g\'ri.' });
  }
  const token = jwt.sign({ id: user.id }, SECRET_KEY);
  res.json({ success: true, token, user: { name: user.name, email: user.email, picture: null } });
});

app.post('/api/google-login', (req, res) => {
  const { email, name, picture } = req.body;
  if (!email) return res.status(400).json({ success: false, message: 'Google akkauntida xatolik.' });
  
  let user = users.find(u => u.email === email);
  if (!user) {
    user = { id: Date.now(), name: name || 'Google User', email, password: '', picture };
    users.push(user);
  }
  
  const token = jwt.sign({ id: user.id }, SECRET_KEY);
  res.json({ success: true, token, user: { name: user.name, email: user.email, picture: user.picture } });
});

// --- CV ENDPOINTS ---

app.post('/api/cvs', (req, res) => {
  const newCv = { ...req.body, id: Date.now(), createdAt: new Date() };
  cvs.push(newCv);
  res.json({ success: true, cv: newCv });
});

app.get('/api/cvs', (req, res) => {
  res.json({ success: true, cvs });
});

// --- AI MAGIC GENERATOR ---

app.post('/api/ai-magic', (req, res) => {
  const { title, keywords } = req.body;
  
  const aiGeneratedData = {
    summary: `${title} sohasida ko'p yillik tajribaga ega bo'lgan va innovatsion yechimlarni xush ko'ruvchi mutaxassisman. ${keywords || ''} texnologiyalari bilan ishlashda mahoratliman va natijaga yo'naltirilganman.`,
    experience: [
      {
        id: Date.now(),
        company: "Global Tech Solutions",
        position: `Senior ${title}`,
        duration: "2019 - Present",
        description: `Mazkur lavozimda men murakkab muammolarni hal qilish, samaradorlikni 40% ga oshiradigan tizimlarni optimallashtirish va xalqaro jamoalarda yetakchilik qilish bilan shug'ullanaman.`
      },
      {
        id: Date.now() + 1,
        company: "Creative Innovations Co",
        position: `Junior ${title}`,
        duration: "2016 - 2019",
        description: `Boshlang'ich bosqichda ko'p qirrali loyihalarda ishtirok etdim va sohamdagi eng yaxshi amaliyotlarni o'zlashtirdim.`
      }
    ],
    skills: ["Loyiha boshqaruvi", "Strategik rejalashtirish", "Team Leadership", keywords || "Texnik mahorat"]
  };
  
  res.json({ success: true, data: aiGeneratedData });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
