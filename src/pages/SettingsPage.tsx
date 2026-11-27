
import React from 'react';

import {
  HeartPulse,
  LayoutDashboard,
  Hospital,
  ClipboardList,
  MessageCircle,
  Settings,
  Search,
  Bell,
  UserCircle,
  MapPin,
  CalendarDays,
  ArrowRight,
  Plus,
  CheckCircle2,
  Clock3,
  Menu,
  X,
  Stethoscope,
  ChevronRight,
  Send,
  LogOut,
  Palette,
  ShieldCheck,
  Info,
  Activity,
  Sparkles
} from 'lucide-react';

import { specialties, faqs } from '../data';
import Heading from '../components/PageHeading';
import Service from '../components/ServiceCard';

export default function SettingsPage({
  page,
  requests,
  go,
  search,
  setSearch,
  healthUnits,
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
}) {
  return (
    <>
      <Heading
        eyebrow="PREFERÊNCIAS"
        title="Configurações"
        desc="Personalize sua experiência no Saúde Conecta."
      />

      <div className="settings-stack">
        <div className="settings-card">
          <h3>
            <UserCircle size={20} />
            Minha conta
          </h3>

          <div className="profile-row">
            <div className="avatar large">SC</div>

            <div>
              <b>Usuário demo</b>
              <small>Conta de demonstração</small>
            </div>

            <button
              className="outline-btn"
              onClick={() =>
                notice('Edição de perfil ainda não disponível')
              }
            >
              Editar perfil
            </button>
          </div>
        </div>

        <div className="settings-card">
          <h3>
            <Palette size={20} />
            Aparência
          </h3>

          <p className="muted">
            Escolha uma cor para personalizar o aplicativo.
          </p>

          <div className="color-options">
            {[
              '#2878c8',
              '#16a085',
              '#7952b3',
              '#e67e22',
              '#34495e'
            ].map((c) => (
              <button
                key={c}
                style={{ background: c }}
                className={theme === c ? 'color-active' : ''}
                onClick={() => setTheme(c)}
                aria-label={`Selecionar cor ${c}`}
              >
                {theme === c && (
                  <CheckCircle2 size={19} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-card">
          <h3>
            <Bell size={20} />
            Preferências
          </h3>

          <div className="toggle-row">
            <div>
              <b>Notificações</b>
              <small>Receber avisos do aplicativo</small>
            </div>

            <button
              className={`toggle ${notifications ? 'on' : ''}`}
              onClick={() => setNotifications(!notifications)}
            >
              <span />
            </button>
          </div>
        </div>

        <div className="settings-card">
          <h3>
            <ShieldCheck size={20} />
            Sobre
          </h3>

          <div className="about-row">
            <Info size={18} />

            <div>
              <b>Saúde Conecta</b>
              <small>Protótipo acadêmico · versão web</small>
            </div>
          </div>

          <button
            className="logout"
            onClick={() => setLogged(false)}
          >
            <LogOut size={17} />
            Sair
          </button>
        </div>
      </div>
    </>
  );
}
