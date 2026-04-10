// ============================================================
// Discharge Compass — React Frontend (app.js)
// Single-file React app loaded via CDN
// ============================================================

const { useState, useEffect, useCallback } = React;

const API = 'http://localhost:3001';

// ── Translation store ─────────────────────────────────────────
const T = {
  en: {
    appName: 'Discharge Compass',
    tagline: 'Simple. Clear. Safe.',
    login: 'Sign In',
    signup: 'Create Account',
    email: 'Email',
    password: 'Password',
    role: 'Role',
    name: 'Full Name',
    doctor: 'Doctor',
    nurse: 'Nurse',
    patient: 'Patient',
    dashboard: 'Dashboard',
    totalPatients: 'Total Patients',
    totalDischarges: 'Total Discharges',
    recentDischarges: 'Recent Discharges',
    newDischarge: '+ New Discharge',
    viewSummary: 'View My Discharge Summary',
    logout: 'Sign Out',
    patientDetails: 'Patient Details',
    patientName: 'Patient Name',
    age: 'Age',
    diagnosis: 'Diagnosis',
    medicines: 'Medicines',
    medicineName: 'Medicine Name',
    dosage: 'Dosage',
    frequency: 'Frequency',
    addMedicine: '+ Add Medicine',
    diet: 'Diet Instructions',
    activity: 'Activity',
    warningSigns: 'Warning Signs',
    followUp: 'Follow-up',
    followUpDate: 'Follow-up Date',
    followUpDoctor: 'Doctor',
    generate: 'Generate Discharge Instructions',
    visualMode: '🖼 Visual Mode',
    textMode: '📝 Text Mode',
    langEn: 'EN',
    langKn: 'ಕನ್ನಡ',
    discharge: 'Discharge Summary',
    atHome: 'At Home Care',
    warnings: '⚠️ Warning Signs',
    followUpSection: 'Follow-up Appointment',
    teachBack: 'Understanding Check',
    q1: 'When will you take your medicine?',
    q2: 'What will you do if you get a fever?',
    q3: 'When is your next doctor visit?',
    understood: 'Patient confirmed understanding',
    submit: 'Mark as Understood ✓',
    required: 'This field is required',
    lettersOnly: 'Only letters allowed',
    numbersOnly: 'Only numbers allowed',
    noRecords: 'No discharge records found',
    back: '← Back',
    addItem: '+ Add',
    rest: 'Rest',
    water: 'Stay Hydrated',
    medicine: 'Medicine',
    warning: 'Warning',
    welcomeBack: 'Welcome back',
  },
  kn: {
    appName: 'ಡಿಸ್ಚಾರ್ಜ್ ಕಂಪಾಸ್',
    tagline: 'ಸರಳ. ಸ್ಪಷ್ಟ. ಸುರಕ್ಷಿತ.',
    login: 'ಲಾಗಿನ್',
    signup: 'ಖಾತೆ ತೆರೆಯಿರಿ',
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    role: 'ಪಾತ್ರ',
    name: 'ಹೆಸರು',
    doctor: 'ವೈದ್ಯರು',
    nurse: 'ನರ್ಸ್',
    patient: 'ರೋಗಿ',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    totalPatients: 'ಒಟ್ಟು ರೋಗಿಗಳು',
    totalDischarges: 'ಒಟ್ಟು ಡಿಸ್ಚಾರ್ಜ್',
    recentDischarges: 'ಇತ್ತೀಚಿನ ಡಿಸ್ಚಾರ್ಜ್',
    newDischarge: '+ ಹೊಸ ಡಿಸ್ಚಾರ್ಜ್',
    viewSummary: 'ಡಿಸ್ಚಾರ್ಜ್ ಸಾರಾಂಶ ನೋಡಿ',
    logout: 'ಲಾಗ್ ಔಟ್',
    patientDetails: 'ರೋಗಿಯ ವಿವರಗಳು',
    patientName: 'ರೋಗಿಯ ಹೆಸರು',
    age: 'ವಯಸ್ಸು',
    diagnosis: 'ರೋಗ ನಿದಾನ',
    medicines: 'ಔಷಧಿಗಳು',
    medicineName: 'ಔಷಧಿ ಹೆಸರು',
    dosage: 'ಪ್ರಮಾಣ',
    frequency: 'ಎಷ್ಟು ಬಾರಿ',
    addMedicine: '+ ಔಷಧಿ ಸೇರಿಸಿ',
    diet: 'ಆಹಾರ ಸೂಚನೆಗಳು',
    activity: 'ಚಟುವಟಿಕೆ',
    warningSigns: 'ಎಚ್ಚರಿಕೆ ಸಂಕೇತಗಳು',
    followUp: 'ಮುಂದಿನ ಭೇಟಿ',
    followUpDate: 'ಭೇಟಿ ದಿನಾಂಕ',
    followUpDoctor: 'ವೈದ್ಯರು',
    generate: 'ಡಿಸ್ಚಾರ್ಜ್ ಸೂಚನೆ ತಯಾರಿಸಿ',
    visualMode: '🖼 ದೃಶ್ಯ ಮೋಡ್',
    textMode: '📝 ಪಠ್ಯ ಮೋಡ್',
    langEn: 'EN',
    langKn: 'ಕನ್ನಡ',
    discharge: 'ಡಿಸ್ಚಾರ್ಜ್ ಸಾರಾಂಶ',
    atHome: 'ಮನೆ ಆರೈಕೆ',
    warnings: '⚠️ ಎಚ್ಚರಿಕೆ ಸಂಕೇತಗಳು',
    followUpSection: 'ಮುಂದಿನ ಭೇಟಿ',
    teachBack: 'ತಿಳುವಳಿಕೆ ಪರೀಕ್ಷೆ',
    q1: 'ನೀವು ಔಷಧಿ ಯಾವಾಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತೀರಿ?',
    q2: 'ಜ್ವರ ಬಂದರೆ ಏನು ಮಾಡುತ್ತೀರಿ?',
    q3: 'ಮುಂದಿನ ವೈದ್ಯರ ಭೇಟಿ ಯಾವಾಗ?',
    understood: 'ರೋಗಿಯು ಅರ್ಥ ಮಾಡಿಕೊಂಡಿದ್ದಾರೆ',
    submit: 'ಅರ್ಥ ಆಯಿತು ✓',
    required: 'ಈ ಮಾಹಿತಿ ಅಗತ್ಯ',
    lettersOnly: 'ಅಕ್ಷರಗಳು ಮಾತ್ರ',
    numbersOnly: 'ಸಂಖ್ಯೆಗಳು ಮಾತ್ರ',
    noRecords: 'ಯಾವುದೇ ದಾಖಲೆ ಇಲ್ಲ',
    back: '← ಹಿಂದೆ',
    addItem: '+ ಸೇರಿಸಿ',
    rest: 'ವಿಶ್ರಾಂತಿ',
    water: 'ನೀರು ಕುಡಿಯಿರಿ',
    medicine: 'ಔಷಧಿ',
    warning: 'ಎಚ್ಚರಿಕೆ',
    welcomeBack: 'ಸ್ವಾಗತ',
  },
};

// ── Utility helpers ───────────────────────────────────────────
function t(key, lang) { return T[lang]?.[key] || T.en[key] || key; }

function getToken() { return localStorage.getItem('dc_token'); }
function getUser()  { try { return JSON.parse(localStorage.getItem('dc_user')); } catch { return null; } }
function setAuth(token, user) {
  localStorage.setItem('dc_token', token);
  localStorage.setItem('dc_user', JSON.stringify(user));
}
function clearAuth() {
  localStorage.removeItem('dc_token');
  localStorage.removeItem('dc_user');
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

// ══════════════════════════════════════════════════════════════
// COMPONENT: App (Root)
// ══════════════════════════════════════════════════════════════
function App() {
  const [page, setPage]       = useState('login'); // login | signup | dashboard | form | output
  const [user, setUser]       = useState(getUser);
  const [lang, setLang]       = useState('en');
  const [visual, setVisual]   = useState(false);
  const [record, setRecord]   = useState(null);
  const [records, setRecords] = useState([]);
  const [stats, setStats]     = useState(null);
  const [error, setError]     = useState('');

  useEffect(() => {
    if (user) {
      setPage('dashboard');
      loadStats();
      if (user.role === 'patient') loadRecords();
    }
  }, [user]);

  const loadStats = async () => {
    try { setStats(await apiFetch('/stats')); } catch {}
  };
  const loadRecords = async () => {
    try { setRecords(await apiFetch('/records')); } catch {}
  };

  const handleLogin = async ({ email, password, role }) => {
    try {
      setError('');
      const data = await apiFetch('/login', { method: 'POST', body: { email, password, role } });
      setAuth(data.token, data.user);
      setUser(data.user);
    } catch (e) { setError(e.message); }
  };

  const handleSignup = async (form) => {
    try {
      setError('');
      const data = await apiFetch('/signup', { method: 'POST', body: form });
      setAuth(data.token, data.user);
      setUser(data.user);
    } catch (e) { setError(e.message); }
  };

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    setRecord(null);
    setPage('login');
  };

  const handleGenerate = async (formData) => {
    try {
      setError('');
      const data = await apiFetch('/generate-discharge', { method: 'POST', body: formData });
      setRecord(data.record);
      await loadStats();
      setPage('output');
    } catch (e) { setError(e.message); }
  };

  const handleViewRecord = (rec) => {
    setRecord(rec);
    setPage('output');
  };

  const toggleLang   = () => setLang(l => l === 'en' ? 'kn' : 'en');
  const toggleVisual = () => setVisual(v => !v);

  const commonProps = { lang, user, error, setError, toggleLang, toggleVisual, visual };

  return (
    <div className="app-root">
      <TopBar user={user} lang={lang} visual={visual} toggleLang={toggleLang} toggleVisual={toggleVisual} onLogout={handleLogout} onDash={() => setPage('dashboard')} />

      {!user && page === 'login'  && <LoginPage  {...commonProps} onLogin={handleLogin}  goSignup={() => setPage('signup')} />}
      {!user && page === 'signup' && <SignupPage {...commonProps} onSignup={handleSignup} goLogin={() => setPage('login')}  />}

      {user && page === 'dashboard' && (
        <DashboardPage {...commonProps} user={user} stats={stats} records={records}
          onNewDischarge={() => setPage('form')}
          onViewRecord={handleViewRecord}
        />
      )}
      {user && page === 'form'      && <DischargeForm {...commonProps} onSubmit={handleGenerate} onBack={() => setPage('dashboard')} />}
      {user && page === 'output'    && <OutputPage    {...commonProps} record={record} onBack={() => setPage('dashboard')} />}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// COMPONENT: TopBar
// ══════════════════════════════════════════════════════════════
function TopBar({ user, lang, visual, toggleLang, toggleVisual, onLogout, onDash }) {
  return (
    <header className="topbar">
      <div className="topbar-brand" onClick={user ? onDash : undefined}>
        <span className="brand-icon">🧭</span>
        <span className="brand-name">{t('appName', lang)}</span>
      </div>
      {user && (
        <div className="topbar-actions">
          <button className="btn-pill" onClick={toggleVisual}>
            {visual ? t('textMode', lang) : t('visualMode', lang)}
          </button>
          <button className="btn-pill lang-pill" onClick={toggleLang}>
            {lang === 'en' ? t('langKn', lang) : t('langEn', lang)}
          </button>
          <span className="user-badge">{user.role === 'doctor' ? '👨‍⚕️' : user.role === 'nurse' ? '👩‍⚕️' : '🧑‍🦽'} {user.name}</span>
          <button className="btn-outline-sm" onClick={onLogout}>{t('logout', lang)}</button>
        </div>
      )}
    </header>
  );
}

// ══════════════════════════════════════════════════════════════
// COMPONENT: LoginPage
// ══════════════════════════════════════════════════════════════
function LoginPage({ lang, error, onLogin, goSignup }) {
  const [form, setForm] = useState({ email: '', password: '', role: 'doctor' });
  const [errs, setErrs] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email)    e.email    = t('required', lang);
    if (!form.password) e.password = t('required', lang);
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => { ev.preventDefault(); if (validate()) onLogin(form); };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-hero">
          <div className="auth-logo">🧭</div>
          <h1>{t('appName', lang)}</h1>
          <p className="tagline">{t('tagline', lang)}</p>
        </div>
        <form onSubmit={submit} className="auth-form">
          <label>{t('email', lang)}
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@hospital.com" />
            {errs.email && <span className="field-err">{errs.email}</span>}
          </label>
          <label>{t('password', lang)}
            <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="••••••••" />
            {errs.password && <span className="field-err">{errs.password}</span>}
          </label>
          <label>{t('role', lang)}
            <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
              <option value="doctor">{t('doctor', lang)}</option>
              <option value="nurse">{t('nurse', lang)}</option>
              <option value="patient">{t('patient', lang)}</option>
            </select>
          </label>
          {error && <div className="api-err">{error}</div>}
          <button type="submit" className="btn-primary full">{t('login', lang)}</button>
        </form>
        <div className="demo-hint">
          <strong>Demo:</strong> doctor@demo.com / doctor123
        </div>
        <p className="auth-switch">Don't have an account? <button className="link-btn" onClick={goSignup}>{t('signup', lang)}</button></p>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// COMPONENT: SignupPage
// ══════════════════════════════════════════════════════════════
function SignupPage({ lang, error, onSignup, goLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'doctor' });
  const [errs, setErrs] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name)     e.name     = t('required', lang);
    else if (!/^[a-zA-Z\s]+$/.test(form.name)) e.name = t('lettersOnly', lang);
    if (!form.email)    e.email    = t('required', lang);
    if (!form.password) e.password = t('required', lang);
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => { ev.preventDefault(); if (validate()) onSignup(form); };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-hero">
          <div className="auth-logo">🧭</div>
          <h1>{t('appName', lang)}</h1>
          <p className="tagline">{t('signup', lang)}</p>
        </div>
        <form onSubmit={submit} className="auth-form">
          <label>{t('name', lang)}
            <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Dr. Arun Kumar" />
            {errs.name && <span className="field-err">{errs.name}</span>}
          </label>
          <label>{t('email', lang)}
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@hospital.com" />
            {errs.email && <span className="field-err">{errs.email}</span>}
          </label>
          <label>{t('password', lang)}
            <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="••••••••" />
            {errs.password && <span className="field-err">{errs.password}</span>}
          </label>
          <label>{t('role', lang)}
            <select value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
              <option value="doctor">{t('doctor', lang)}</option>
              <option value="nurse">{t('nurse', lang)}</option>
              <option value="patient">{t('patient', lang)}</option>
            </select>
          </label>
          {error && <div className="api-err">{error}</div>}
          <button type="submit" className="btn-primary full">{t('signup', lang)}</button>
        </form>
        <p className="auth-switch">Already have an account? <button className="link-btn" onClick={goLogin}>{t('login', lang)}</button></p>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// COMPONENT: DashboardPage
// ══════════════════════════════════════════════════════════════
function DashboardPage({ lang, user, stats, records, onNewDischarge, onViewRecord }) {
  const isStaff = user.role === 'doctor' || user.role === 'nurse';

  return (
    <div className="page-container">
      <div className="dash-header">
        <div>
          <h1 className="dash-greeting">{t('welcomeBack', lang)}, <span className="accent-text">{user.name}</span> {user.role === 'doctor' ? '👨‍⚕️' : user.role === 'nurse' ? '👩‍⚕️' : '🧑‍🦽'}</h1>
          <p className="dash-sub">{t('dashboard', lang)}</p>
        </div>
        {isStaff && <button className="btn-primary" onClick={onNewDischarge}>{t('newDischarge', lang)}</button>}
      </div>

      {isStaff && stats && (
        <div className="stat-cards">
          <StatCard icon="👥" label={t('totalPatients', lang)} value={stats.totalPatients} color="blue" />
          <StatCard icon="📋" label={t('totalDischarges', lang)} value={stats.totalDischarges} color="green" />
          <StatCard icon="✅" label="Understood" value={stats.recentDischarges?.filter(r=>r.understood).length || 0} color="accent" />
        </div>
      )}

      {isStaff && stats?.recentDischarges?.length > 0 && (
        <div className="section-card">
          <h2 className="section-title">{t('recentDischarges', lang)}</h2>
          <div className="record-list">
            {stats.recentDischarges.map(rec => (
              <RecordRow key={rec.id} rec={rec} lang={lang} onClick={() => onViewRecord(rec)} />
            ))}
          </div>
        </div>
      )}

      {user.role === 'patient' && (
        <div className="patient-dash">
          {records.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p>{t('noRecords', lang)}</p>
            </div>
          ) : (
            <div className="section-card">
              <h2 className="section-title">{t('discharge', lang)}</h2>
              {records.map(rec => (
                <RecordRow key={rec.id} rec={rec} lang={lang} onClick={() => onViewRecord(rec)} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className={`stat-card stat-${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function RecordRow({ rec, lang, onClick }) {
  return (
    <div className="record-row" onClick={onClick}>
      <div className="record-info">
        <span className="record-name">{rec.patient?.name}</span>
        <span className="record-diag">{rec.patient?.diagnosis}</span>
      </div>
      <div className="record-meta">
        <span className="record-date">{new Date(rec.createdAt).toLocaleDateString()}</span>
        {rec.understood && <span className="badge-understood">✓ Understood</span>}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// COMPONENT: DischargeForm
// ══════════════════════════════════════════════════════════════
function DischargeForm({ lang, error, onSubmit, onBack }) {
  const [patient, setPatient]       = useState({ name: '', age: '', diagnosis: '' });
  const [medicines, setMedicines]   = useState([{ name: '', dosage: '', frequency: '' }]);
  const [diet, setDiet]             = useState(['']);
  const [activity, setActivity]     = useState(['']);
  const [warningSigns, setWarnings] = useState(['']);
  const [followUp, setFollowUp]     = useState({ date: '', doctor: '' });
  const [errs, setErrs]             = useState({});

  const validate = () => {
    const e = {};
    if (!patient.name)      e.name = t('required', lang);
    else if (!/^[a-zA-Z\s]+$/.test(patient.name)) e.name = t('lettersOnly', lang);
    if (!patient.age)       e.age  = t('required', lang);
    else if (isNaN(patient.age) || patient.age <= 0) e.age = t('numbersOnly', lang);
    if (!patient.diagnosis) e.diagnosis = t('required', lang);
    setErrs(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      patient,
      medicines: medicines.filter(m => m.name),
      diet:         diet.filter(Boolean),
      activity:     activity.filter(Boolean),
      warningSigns: warningSigns.filter(Boolean),
      followUp,
    });
  };

  const updateMed = (i, key, val) => {
    const updated = [...medicines];
    updated[i] = { ...updated[i], [key]: val };
    setMedicines(updated);
  };

  const updateList = (setter, list, i, val) => {
    const updated = [...list]; updated[i] = val; setter(updated);
  };

  const addToList = (setter, list) => setter([...list, '']);
  const addMed    = ()  => setMedicines([...medicines, { name: '', dosage: '', frequency: '' }]);

  return (
    <div className="page-container">
      <div className="form-header">
        <button className="btn-ghost" onClick={onBack}>{t('back', lang)}</button>
        <h1 className="form-title">{t('newDischarge', lang)}</h1>
      </div>

      <form onSubmit={handleSubmit} className="split-form">
        {/* LEFT PANEL */}
        <div className="form-left">
          <div className="form-card">
            <h2 className="card-title">👤 {t('patientDetails', lang)}</h2>
            <label>{t('patientName', lang)}
              <input type="text" value={patient.name}
                onChange={e => setPatient({...patient, name: e.target.value})}
                placeholder="Ravi Kumar" />
              {errs.name && <span className="field-err">{errs.name}</span>}
            </label>
            <label>{t('age', lang)}
              <input type="number" value={patient.age} min="0" max="150"
                onChange={e => setPatient({...patient, age: e.target.value})}
                placeholder="45" />
              {errs.age && <span className="field-err">{errs.age}</span>}
            </label>
            <label>{t('diagnosis', lang)}
              <textarea value={patient.diagnosis}
                onChange={e => setPatient({...patient, diagnosis: e.target.value})}
                placeholder="e.g. Hypertension, Myocardial infarction…" rows="3" />
              {errs.diagnosis && <span className="field-err">{errs.diagnosis}</span>}
            </label>
          </div>

          <div className="form-card">
            <h2 className="card-title">📅 {t('followUp', lang)}</h2>
            <label>{t('followUpDate', lang)}
              <input type="date" value={followUp.date} onChange={e => setFollowUp({...followUp, date: e.target.value})} />
            </label>
            <label>{t('followUpDoctor', lang)}
              <input type="text" value={followUp.doctor} onChange={e => setFollowUp({...followUp, doctor: e.target.value})} placeholder="Dr. Arun Kumar" />
            </label>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="form-right">
          <div className="form-card">
            <h2 className="card-title">💊 {t('medicines', lang)}</h2>
            {medicines.map((m, i) => (
              <div key={i} className="med-row">
                <input placeholder={t('medicineName', lang)} value={m.name}      onChange={e => updateMed(i,'name',e.target.value)} />
                <input placeholder={t('dosage', lang)}       value={m.dosage}    onChange={e => updateMed(i,'dosage',e.target.value)} />
                <input placeholder={t('frequency', lang)}    value={m.frequency} onChange={e => updateMed(i,'frequency',e.target.value)} />
              </div>
            ))}
            <button type="button" className="btn-ghost-sm" onClick={addMed}>{t('addMedicine', lang)}</button>
          </div>

          <div className="form-card">
            <h2 className="card-title">🥗 {t('diet', lang)}</h2>
            {diet.map((d, i) => (
              <input key={i} type="text" value={d} placeholder="e.g. Low sodium diet"
                onChange={e => updateList(setDiet, diet, i, e.target.value)} />
            ))}
            <button type="button" className="btn-ghost-sm" onClick={() => addToList(setDiet, diet)}>{t('addItem', lang)}</button>
          </div>

          <div className="form-card">
            <h2 className="card-title">🏃 {t('activity', lang)}</h2>
            {activity.map((a, i) => (
              <input key={i} type="text" value={a} placeholder="e.g. Light walking 30 mins/day"
                onChange={e => updateList(setActivity, activity, i, e.target.value)} />
            ))}
            <button type="button" className="btn-ghost-sm" onClick={() => addToList(setActivity, activity)}>{t('addItem', lang)}</button>
          </div>

          <div className="form-card warning-card">
            <h2 className="card-title">⚠️ {t('warningSigns', lang)}</h2>
            {warningSigns.map((w, i) => (
              <input key={i} type="text" value={w} placeholder="e.g. Chest pain, Shortness of breath"
                onChange={e => updateList(setWarnings, warningSigns, i, e.target.value)} />
            ))}
            <button type="button" className="btn-ghost-sm" onClick={() => addToList(setWarnings, warningSigns)}>{t('addItem', lang)}</button>
          </div>
        </div>
      </form>

      {error && <div className="api-err">{error}</div>}

      <div className="form-footer">
        <button className="btn-primary large" onClick={handleSubmit}>🚀 {t('generate', lang)}</button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// COMPONENT: OutputPage
// ══════════════════════════════════════════════════════════════
function OutputPage({ lang, visual, record, onBack }) {
  const [checks, setChecks]       = useState({ q1: false, q2: false, q3: false });
  const [submitted, setSubmitted] = useState(record?.understood || false);

  if (!record) return <div className="page-container"><p>No record found.</p></div>;

  const allChecked = checks.q1 && checks.q2 && checks.q3;
  const questions  = [
    { key: 'q1', text: t('q1', lang) },
    { key: 'q2', text: t('q2', lang) },
    { key: 'q3', text: t('q3', lang) },
  ];

  const handleUnderstood = async () => {
    try {
      await apiFetch(`/records/${record.id}/understood`, { method: 'PATCH', body: { understood: true } });
      setSubmitted(true);
    } catch {}
  };

  const printPage = () => window.print();

  return (
    <div className="page-container output-page">
      <div className="output-header">
        <button className="btn-ghost" onClick={onBack}>{t('back', lang)}</button>
        <h1 className="output-title">{t('discharge', lang)}</h1>
        <button className="btn-outline-sm" onClick={printPage}>🖨 Print</button>
      </div>

      {/* Patient info banner */}
      <div className="patient-banner">
        <div className="patient-banner-info">
          <span className="patient-big-name">{record.patient.name}</span>
          <span className="patient-age">Age {record.patient.age}</span>
        </div>
        <div className="patient-banner-date">
          <span>Discharge: {new Date(record.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}</span>
        </div>
      </div>

      {visual ? (
        /* ── VISUAL MODE ── */
        <div className="visual-grid">
          <VisualCard icon="🏥" title={t('diagnosis', lang)} color="blue">
            <p className="visual-text">{record.patient.diagnosis}</p>
          </VisualCard>

          {record.medicines.length > 0 && (
            <VisualCard icon="💊" title={t('medicines', lang)} color="green">
              {record.medicines.map((m, i) => (
                <div key={i} className="visual-item">
                  <span className="visual-item-name">{m.simplified || m.name}</span>
                  <span className="visual-item-sub">{m.dosage} · {m.frequency}</span>
                </div>
              ))}
            </VisualCard>
          )}

          {record.diet.length > 0 && (
            <VisualCard icon="🥗" title={t('diet', lang)} color="green">
              {record.diet.map((d, i) => <p key={i} className="visual-item-p">✔ {d}</p>)}
            </VisualCard>
          )}

          {record.activity.length > 0 && (
            <VisualCard icon="🛏️" title={t('activity', lang)} color="blue">
              {record.activity.map((a, i) => <p key={i} className="visual-item-p">✔ {a}</p>)}
            </VisualCard>
          )}

          {record.warningSigns.length > 0 && (
            <VisualCard icon="⚠️" title={t('warnings', lang)} color="red">
              {record.warningSigns.map((w, i) => (
                <div key={i} className="warning-chip">🔴 {w}</div>
              ))}
            </VisualCard>
          )}

          {(record.followUp?.date || record.followUp?.doctor) && (
            <VisualCard icon="📅" title={t('followUpSection', lang)} color="blue">
              {record.followUp.date   && <p className="visual-text">📆 {new Date(record.followUp.date).toLocaleDateString('en-IN', {day:'numeric',month:'long',year:'numeric'})}</p>}
              {record.followUp.doctor && <p className="visual-text">👨‍⚕️ {record.followUp.doctor}</p>}
            </VisualCard>
          )}
        </div>
      ) : (
        /* ── TEXT MODE ── */
        <div className="text-output">
          <Section title={`🏥 ${t('diagnosis', lang)}`}>
            <p>{record.patient.diagnosis}</p>
          </Section>

          {record.medicines.length > 0 && (
            <Section title={`💊 ${t('medicines', lang)}`}>
              <ul className="output-list">
                {record.medicines.map((m, i) => (
                  <li key={i}><strong>{m.simplified || m.name}</strong> — {m.dosage}, {m.frequency}</li>
                ))}
              </ul>
            </Section>
          )}

          {(record.diet.length > 0 || record.activity.length > 0) && (
            <Section title={`🏠 ${t('atHome', lang)}`}>
              {record.diet.length > 0 && <>
                <p className="sub-heading">🥗 {t('diet', lang)}</p>
                <ul className="output-list">{record.diet.map((d,i)=><li key={i}>{d}</li>)}</ul>
              </>}
              {record.activity.length > 0 && <>
                <p className="sub-heading">🏃 {t('activity', lang)}</p>
                <ul className="output-list">{record.activity.map((a,i)=><li key={i}>{a}</li>)}</ul>
              </>}
            </Section>
          )}

          {record.warningSigns.length > 0 && (
            <Section title={t('warnings', lang)} warning>
              <ul className="output-list warning-list">
                {record.warningSigns.map((w,i) => <li key={i}>🔴 {w}</li>)}
              </ul>
            </Section>
          )}

          {(record.followUp?.date || record.followUp?.doctor) && (
            <Section title={`📅 ${t('followUpSection', lang)}`}>
              {record.followUp.date   && <p>Date: <strong>{new Date(record.followUp.date).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</strong></p>}
              {record.followUp.doctor && <p>Doctor: <strong>{record.followUp.doctor}</strong></p>}
            </Section>
          )}
        </div>
      )}

      {/* ── TEACH-BACK ── */}
      <div className="teach-back-card">
        <h2 className="teach-title">🧠 {t('teachBack', lang)}</h2>
        {questions.map(q => (
          <label key={q.key} className="teach-question">
            <input type="checkbox" checked={checks[q.key]}
              onChange={e => setChecks({...checks, [q.key]: e.target.checked})} />
            <span>{q.text}</span>
          </label>
        ))}
        {!submitted ? (
          <button className="btn-primary" disabled={!allChecked} onClick={handleUnderstood}>
            {t('submit', lang)}
          </button>
        ) : (
          <div className="understood-badge">✅ {t('understood', lang)}</div>
        )}
      </div>
    </div>
  );
}

function VisualCard({ icon, title, color, children }) {
  return (
    <div className={`visual-card visual-${color}`}>
      <div className="visual-card-header">
        <span className="visual-card-icon">{icon}</span>
        <span className="visual-card-title">{title}</span>
      </div>
      <div className="visual-card-body">{children}</div>
    </div>
  );
}

function Section({ title, warning, children }) {
  return (
    <div className={`output-section ${warning ? 'output-warning-section' : ''}`}>
      <h3 className="output-section-title">{title}</h3>
      <div className="output-section-body">{children}</div>
    </div>
  );
}

// ── Mount App ─────────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
