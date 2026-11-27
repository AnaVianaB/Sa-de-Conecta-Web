
import React, { useEffect, useState } from 'react';

import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate
} from 'react-router-dom';

import {
  HeartPulse,
  LayoutDashboard,
  Hospital,
  ClipboardList,
  MessageCircle,
  Settings,
  Search,
  Bell,
  MapPin,
  CalendarDays,
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  ChevronRight,
  Activity,
  Sparkles
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import { healthUnits as initialHealthUnits, faqs } from './data';

import HomePage from './pages/HomePage';
import HospitalsPage from './pages/HospitalsPage';
import RequestPage from './pages/RequestPage';
import MyrequestsPage from './pages/MyrequestsPage';
import ChatPage from './pages/ChatPage';
import SettingsPage from './pages/SettingsPage';
import SignUpPage from './pages/SignUpPage';
import AdminPage from './pages/AdminPage';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import './estilos/index.css';

type RequestItem = {
  id: number;
  specialty: string;
  unit: string;
  date: string;
  status: string;
};

type ChatMessage = {
  who: 'bot' | 'user';
  text: string;
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const pathToPage: Record<string, string> = {
    '/': 'home',
    '/home': 'home',
    '/hospitals': 'hospitals',
    '/request': 'request',
    '/myrequests': 'myrequests',
    '/chat': 'chat',
    '/settings': 'settings',
    '/admin': 'admin'
  };

  const page = pathToPage[location.pathname] ?? 'home';

  const [logged, setLogged] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [mobile, setMobile] = useState(false);

  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [adminHealthUnits, setAdminHealthUnits] = useState(initialHealthUnits);
  const [specialty, setSpecialty] = useState('');
  const [unit, setUnit] = useState('');

  const [toast, setToast] = useState('');
  const [search, setSearch] = useState('');

  const [theme, setTheme] = useState('#2878c8');
  const [notifications, setNotifications] = useState(true);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      who: 'bot',
      text: 'Olá! Sou o assistente Saúde Conecta. Como posso ajudar você hoje?'
    }
  ]);

  const [chatInput, setChatInput] = useState('');

  // Registra a sessão ativa do visitante para o painel administrativo.
  useEffect(() => {
    const storageKey = 'saude-conecta-online';
    const sessionId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const heartbeat = () => {
      const now = Date.now();
      let sessions: Record<string, number> = {};
      try { sessions = JSON.parse(localStorage.getItem(storageKey) || '{}') as Record<string, number>; } catch { sessions = {}; }
      sessions[sessionId] = now;
      for (const [id, lastSeen] of Object.entries(sessions)) if (now - lastSeen > 45000) delete sessions[id];
      localStorage.setItem(storageKey, JSON.stringify(sessions));
    };
    heartbeat();
    const timer = window.setInterval(heartbeat, 15000);
    const onUnload = () => {
      try { const sessions = JSON.parse(localStorage.getItem(storageKey) || '{}') as Record<string, number>; delete sessions[sessionId]; localStorage.setItem(storageKey, JSON.stringify(sessions)); } catch { /* ignora falha de armazenamento */ }
    };
    window.addEventListener('pagehide', onUnload);
    return () => { window.clearInterval(timer); window.removeEventListener('pagehide', onUnload); onUnload(); };
  }, []);

  const nav: [string, string, LucideIcon][] = [
    ['home', 'Visão geral', LayoutDashboard],
    ['hospitals', 'Hospitais e UBS', Hospital],
    ['request', 'Solicitar atendimento', CalendarDays],
    ['myrequests', 'Minhas solicitações', ClipboardList],
    ['chat', 'Assistente virtual', MessageCircle],
    ['settings', 'Configurações', Settings]
  ];

  function notice(text: string) {
    setToast(text);
    setTimeout(() => setToast(''), 2800);
  }

  function addRequest() {
    if (!specialty || !unit) {
      notice('Selecione uma especialidade e uma unidade');
      return;
    }

    setRequests((previousRequests) => [
      {
        id: Date.now(),
        specialty,
        unit,
        date: new Date().toLocaleDateString('pt-BR'),
        status: 'Pendente'
      },
      ...previousRequests
    ]);

    setSpecialty('');
    setUnit('');

    navigate('/myrequests');
    notice('Solicitação registrada com sucesso!');
  }

  function answerChat() {
    const raw = chatInput.trim();

    if (!raw) return;

    const lower = raw.toLowerCase();

    let reply =
      'Posso ajudar com hospitais, solicitações, especialidades ou acompanhamento. Escolha um dos atalhos abaixo ou pergunte de outra forma.';

    if (
      lower.includes('hospital') ||
      lower.includes('ubs') ||
      lower.includes('unidade')
    ) {
      reply = faqs[0][1];
    } else if (
      lower.includes('solicit') ||
      lower.includes('consulta') ||
      lower.includes('agend')
    ) {
      reply = faqs[1][1];
    } else if (lower.includes('especial')) {
      reply = faqs[2][1];
    } else if (
      lower.includes('acompan') ||
      lower.includes('status')
    ) {
      reply = faqs[3][1];
    } else if (
      lower.includes('oi') ||
      lower.includes('olá') ||
      lower.includes('ola')
    ) {
      reply =
        'Oi! Bem-vindo ao Saúde Conecta. Quer encontrar uma unidade ou solicitar atendimento?';
    }

    setMessages((previousMessages) => [
      ...previousMessages,
      { who: 'user', text: raw },
      { who: 'bot', text: reply }
    ]);

    setChatInput('');
  }

  const go = (key: string) => {
    const routeByKey: Record<string, string> = {
      home: '/home',
      hospitals: '/hospitals',
      request: '/request',
      myrequests: '/myrequests',
      chat: '/chat',
      settings: '/settings',
      admin: '/admin'
    };

    navigate(routeByKey[key] ?? '/home');
    setMobile(false);
  };

  // Exibe a página de cadastro
  if (!logged && showSignup) {
    return (
      <SignUpPage
        onBack={() => setShowSignup(false)}
      />
    );
  }

  // Exibe a página de login
  if (!logged) {
    return (
      <div className="login-wrap">
        <div className="login-side">
          <div className="brand">
            <span className="brand-icon">
              <HeartPulse />
            </span>

            <span>
              Saúde <b>Conecta</b>
            </span>
          </div>

          <div className="login-art">
            <div className="art-orbit orbit1" />
            <div className="art-orbit orbit2" />

            <div className="health-illustration">
              <HeartPulse size={74} />
              <span className="plus">+</span>
            </div>

            <div className="float-card card-a">
              <Activity size={20} />

              <div>
                <b>Saúde em primeiro lugar</b>
                <small>Informação e cuidado perto de você</small>
              </div>
            </div>

            <div className="float-card card-b">
              <MapPin size={20} />

              <div>
                <b>Unidades próximas</b>
                <small>Encontre atendimento</small>
              </div>
            </div>
          </div>

          <div className="login-caption">
            <h1>
              Seu cuidado,
              <br />
              mais conectado.
            </h1>

            <p>
              Encontre serviços de saúde, solicite atendimentos e acompanhe
              tudo em um só lugar.
            </p>
          </div>
        </div>

        <div className="login-form">
          <div className="mobile-brand brand">
            <span className="brand-icon">
              <HeartPulse />
            </span>

            <span>
              Saúde <b>Conecta</b>
            </span>
          </div>

          <div className="login-box">
            <span className="eyebrow">BEM-VINDO(A)</span>

            <h2>Acesse sua conta</h2>

            <p className="muted">
              Entre com seus dados para continuar.
            </p>

            <label>E-mail</label>
            <input type="email" placeholder="seu@email.com" />

            <label>Senha</label>
            <input type="password" placeholder="Digite sua senha" />

            <a
              className="forgot"
              onClick={() =>
                notice(
                  'Recuperação de senha não disponível nesta demonstração'
                )
              }
            >
              Esqueci minha senha
            </a>

            <button
              className="primary wide"
              onClick={() => setLogged(true)}
            >
              Entrar <ArrowRight size={17} />
            </button>

            <div className="signup">
              Ainda não possui conta?{' '}
              <a onClick={() => setShowSignup(true)}>
                Cadastre-se
              </a>
            </div>

            <p className="login-foot">
              Ao continuar, você acessa a demonstração do Saúde Conecta.
            </p>
            <button className="admin-login-link" onClick={() => { setLogged(true); navigate('/admin'); }}>Acesso administrativo</button>
          </div>
        </div>
      </div>
    );
  }

  const pageProps = {
    page,
    requests,
    go,
    search,
    setSearch,
    healthUnits: adminHealthUnits,
    specialty,
    setSpecialty,
    unit,
    setUnit,
    addRequest,
    notifications,
    theme,
    setTheme,
    setNotifications,
    messages,
    chatInput,
    setChatInput,
    answerChat,
    notice,
    setLogged
  };

  if (page === 'admin') {
    return <AdminPage healthUnits={adminHealthUnits} setHealthUnits={setAdminHealthUnits} requests={requests} setRequests={setRequests} onBack={() => navigate('/home')} />;
  }

  return (
    <div
      className="app"
      style={{ '--accent': theme } as React.CSSProperties}
    >
      <aside className={`sidebar ${mobile ? 'show' : ''}`}>
        <div className="brand">
          <span className="brand-icon">
            <HeartPulse />
          </span>

          <span>
            Saúde <b>Conecta</b>
          </span>

          <button
            className="close-mobile"
            onClick={() => setMobile(false)}
          >
            <X />
          </button>
        </div>

        <div className="side-label">MENU PRINCIPAL</div>

        <Navbar
          items={nav}
          active={page}
          onNavigate={go}
          requestCount={requests.length}
        />

        <div className="sidebar-bottom">
          <div className="help-box">
            <span className="help-icon">
              <Sparkles size={18} />
            </span>

            <b>Precisa de ajuda?</b>

            <p>Nosso assistente está pronto para ajudar.</p>

            <button onClick={() => go('chat')}>
              Conversar agora <ArrowRight size={15} />
            </button>
          </div>

          <button
            className="profile-mini"
            onClick={() => go('settings')}
          >
            <div className="avatar">SC</div>

            <div>
              <b>Usuário demo</b>
              <small>Minha conta</small>
            </div>

            <ChevronRight size={16} />
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button
            className="hamburger"
            onClick={() => setMobile(!mobile)}
          >
            <Menu />
          </button>

          <div className="searchbox">
            <Search size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar serviços, unidades..."
              onKeyDown={(e) =>
                e.key === 'Enter' && go('hospitals')
              }
            />
          </div>

          <div className="top-actions">
            <button
              className="icon-btn"
              onClick={() =>
                notice(
                  notifications
                    ? 'Você não tem novos avisos'
                    : 'Notificações desativadas'
                )
              }
            >
              <Bell size={19} />

              {notifications && (
                <span className="notification-dot" />
              )}
            </button>

            <span className="top-divider" />

            <button
              className="user-chip"
              onClick={() => go('settings')}
            >
              <div className="avatar">SC</div>
              <span>Usuário demo</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </header>

        <main className="content">
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            <Route
              path="/home"
              element={<HomePage {...pageProps} />}
            />

            <Route
              path="/hospitals"
              element={<HospitalsPage {...pageProps} />}
            />

            <Route
              path="/request"
              element={<RequestPage {...pageProps} />}
            />

            <Route
              path="/myrequests"
              element={<MyrequestsPage {...pageProps} />}
            />

            <Route
              path="/chat"
              element={<ChatPage {...pageProps} />}
            />

            <Route
              path="/settings"
              element={<SettingsPage {...pageProps} />}
            />

            <Route path="/admin" element={<Navigate to="/admin" replace />} />

            <Route
              path="*"
              element={<Navigate to="/home" replace />}
            />
          </Routes>
        </main>

        <Footer />
      </div>

      {mobile && (
        <div
          className="mobile-overlay"
          onClick={() => setMobile(false)}
        />
      )}

      {toast && (
        <div className="toast">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
