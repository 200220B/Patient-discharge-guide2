// ============================================================
// Discharge Compass — Express Backend
// ============================================================
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'discharge_compass_secret_2024';

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// ── In-memory stores (replace with DB in production) ─────────
const users = [
  // Pre-seeded demo accounts
  { id: 1, name: 'Dr. Arun Kumar',   email: 'doctor@demo.com',  password: bcrypt.hashSync('doctor123', 10),  role: 'doctor'  },
  { id: 2, name: 'Nurse Priya',      email: 'nurse@demo.com',   password: bcrypt.hashSync('nurse123', 10),   role: 'nurse'   },
  { id: 3, name: 'Ravi Patient',     email: 'patient@demo.com', password: bcrypt.hashSync('patient123', 10), role: 'patient' },
];
const dischargeRecords = [];
let nextUserId = 4;
let nextRecordId = 1;

// ── Middleware: verify JWT ─────────────────────────────────────
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    req.user = jwt.verify(auth.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// ── POST /signup ───────────────────────────────────────────────
app.post('/signup', async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: nextUserId++, name, email, password: hashed, role };
  users.push(user);
  const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// ── POST /login ────────────────────────────────────────────────
app.post('/login', async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  const user = users.find(u => u.email === email && u.role === role);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials or role mismatch' });
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// ── POST /generate-discharge ───────────────────────────────────
app.post('/generate-discharge', authMiddleware, (req, res) => {
  const { patient, medicines, diet, activity, warningSigns, followUp, patientId } = req.body;
  if (!patient?.name || !patient?.age || !patient?.diagnosis) {
    return res.status(400).json({ error: 'Patient name, age, and diagnosis are required' });
  }

  // Simple medical-term simplifier map
  const simplify = (text) => {
    if (!text) return text;
    const map = {
      'hypertension': 'high blood pressure',
      'myocardial infarction': 'heart attack',
      'diabetes mellitus': 'diabetes (high blood sugar)',
      'dyspnea': 'difficulty breathing',
      'edema': 'swelling',
      'febrile': 'having fever',
      'analgesic': 'pain reliever',
      'antipyretic': 'fever reducer',
      'oral': 'by mouth',
      'subcutaneous': 'under the skin',
      'intravenous': 'into the vein',
      'PRN': 'when needed',
      'BID': 'twice a day',
      'TID': 'three times a day',
      'QID': 'four times a day',
      'OD': 'once a day',
      'nocte': 'at night',
      'tachycardia': 'fast heartbeat',
      'bradycardia': 'slow heartbeat',
      'diuretic': 'water pill (helps remove extra fluid)',
      'anticoagulant': 'blood thinner',
      'hypertensive': 'high blood pressure related',
      'hypoglycemia': 'low blood sugar',
      'nausea': 'feeling sick / urge to vomit',
    };
    let result = text.toLowerCase();
    Object.entries(map).forEach(([term, simple]) => {
      result = result.replace(new RegExp(term, 'gi'), simple);
    });
    return result.charAt(0).toUpperCase() + result.slice(1);
  };

  const record = {
    id: nextRecordId++,
    createdBy: req.user.id,
    createdAt: new Date().toISOString(),
    patientId: patientId || null,
    patient: {
      name: patient.name,
      age: patient.age,
      diagnosis: simplify(patient.diagnosis),
      originalDiagnosis: patient.diagnosis,
    },
    medicines: medicines?.map(m => ({ ...m, simplified: simplify(m.name) })) || [],
    diet: diet || [],
    activity: activity || [],
    warningSigns: warningSigns || [],
    followUp: followUp || {},
    understood: false,
  };

  dischargeRecords.push(record);
  res.json({ success: true, record });
});

// ── GET /records ───────────────────────────────────────────────
app.get('/records', authMiddleware, (req, res) => {
  if (req.user.role === 'patient') {
    const records = dischargeRecords.filter(r => r.patientId === req.user.id);
    return res.json(records);
  }
  // Doctor / nurse sees all
  res.json(dischargeRecords);
});

// ── GET /records/:id ───────────────────────────────────────────
app.get('/records/:id', authMiddleware, (req, res) => {
  const record = dischargeRecords.find(r => r.id === parseInt(req.params.id));
  if (!record) return res.status(404).json({ error: 'Record not found' });
  res.json(record);
});

// ── PATCH /records/:id/understood ─────────────────────────────
app.patch('/records/:id/understood', authMiddleware, (req, res) => {
  const record = dischargeRecords.find(r => r.id === parseInt(req.params.id));
  if (!record) return res.status(404).json({ error: 'Record not found' });
  record.understood = req.body.understood;
  res.json({ success: true, record });
});

// ── GET /stats ─────────────────────────────────────────────────
app.get('/stats', authMiddleware, (req, res) => {
  res.json({
    totalPatients: users.filter(u => u.role === 'patient').length,
    totalDischarges: dischargeRecords.length,
    recentDischarges: dischargeRecords.slice(-5).reverse(),
  });
});

app.listen(PORT, () => {
  console.log(`\n🏥 Discharge Compass server running at http://localhost:${PORT}`);
  console.log('\nDemo accounts:');
  console.log('  Doctor  → doctor@demo.com  / doctor123');
  console.log('  Nurse   → nurse@demo.com   / nurse123');
  console.log('  Patient → patient@demo.com / patient123\n');
});
