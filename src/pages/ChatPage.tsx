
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

export default function ChatPage({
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
  notice
}) {
  return (
    <>
      <Heading
        eyebrow="CENTRAL DE AJUDA"
        title="Assistente virtual"
        desc="Tire dúvidas sobre o Saúde Conecta e seus serviços."
      />

      <div className="chat-panel">
        <div className="chat-header">
          <span className="bot-avatar">
            <Sparkles />
          </span>

          <div>
            <b>Assistente Saúde Conecta</b>
            <small>
              <span className="online-dot" />
              Online · respostas automáticas
            </small>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((m, i) => (
            <div
              className={`chat-message ${m.who}`}
              key={i}
            >
              <span
                className={
                  m.who === 'bot'
                    ? 'bot-avatar small'
                    : 'user-chat-avatar'
                }
              >
                {m.who === 'bot' ? (
                  <Sparkles size={15} />
                ) : (
                  <UserCircle size={15} />
                )}
              </span>

              <div className="bubble-message">
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="quick-questions">
          {[
            'Como encontro hospitais?',
            'Como faço uma solicitação?',
            'Quais especialidades existem?',
            'Como acompanho meus pedidos?'
          ].map((q) => (
            <button
              key={q}
              onClick={() => {
                setChatInput(q);
                setTimeout(() => {}, 0);
              }}
            >
              {q}
            </button>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            placeholder="Digite sua dúvida aqui..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && answerChat()
            }
          />

          <button
            className="primary send"
            onClick={answerChat}
          >
            <Send size={17} />
          </button>
        </div>
      </div>
    </>
  );
}
