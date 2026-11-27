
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

export default function HomePage({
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
      <div className="page-heading">
        <div>
          <span className="eyebrow">PAINEL DO USUÁRIO</span>

          <h1>
            Olá, seja bem-vindo!{' '}
            <span className="wave">✦</span>
          </h1>

          <p>O que você precisa hoje?</p>
        </div>

        <div className="date-pill">
          <CalendarDays size={16} />
          {new Date().toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
          })}
        </div>
      </div>

      <section className="hero">
        <div className="hero-text">
          <span className="hero-tag">
            <HeartPulse size={15} />
            CUIDADO AO SEU ALCANCE
          </span>

          <h2>
            Cuide da sua saúde
            <br />
            com mais <em>facilidade.</em>
          </h2>

          <p>
            Encontre unidades, solicite atendimento e acompanhe
            seus pedidos de forma simples e prática.
          </p>

          <button
            className="hero-btn"
            onClick={() => go('request')}
          >
            Solicitar atendimento
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="hero-graphic">
          <div className="hero-circle">
            <HeartPulse size={72} />
            <span className="hero-cross">+</span>
          </div>

          <span className="bubble bubble1">
            <CheckCircle2 size={18} />
            Cuidado conectado
          </span>

          <span className="bubble bubble2">
            <MapPin size={18} />
            Perto de você
          </span>
        </div>
      </section>

      <div className="stats-grid">
        <div className="stat">
          <span className="stat-icon blue">
            <Hospital />
          </span>

          <div>
            <strong>03</strong>
            <small>Unidades de exemplo</small>
          </div>
        </div>

        <div className="stat">
          <span className="stat-icon green">
            <ClipboardList />
          </span>

          <div>
            <strong>{requests.length}</strong>
            <small>Solicitações registradas</small>
          </div>
        </div>

        <div className="stat">
          <span className="stat-icon violet">
            <Clock3 />
          </span>

          <div>
            <strong>
              {requests.filter(
                r => r.status === 'Pendente'
              ).length}
            </strong>

            <small>Pedidos em andamento</small>
          </div>
        </div>
      </div>

      <section className="section-block">
        <div className="section-title">
          <div>
            <h2>Serviços disponíveis</h2>
            <p>Escolha por onde deseja começar.</p>
          </div>

          <a onClick={() => go('hospitals')}>
            Ver todos
            <ArrowRight size={15} />
          </a>
        </div>

        <div className="service-grid">
          <Service
            icon={<Hospital />}
            title="Hospitais e UBS"
            desc="Encontre unidades de saúde"
            tone="blue"
            click={() => go('hospitals')}
          />

          <Service
            icon={<CalendarDays />}
            title="Atendimento"
            desc="Faça uma nova solicitação"
            tone="green"
            click={() => go('request')}
          />

          <Service
            icon={<ClipboardList />}
            title="Minhas solicitações"
            desc="Acompanhe seus pedidos"
            tone="violet"
            click={() => go('myrequests')}
          />

          <Service
            icon={<MessageCircle />}
            title="Assistente virtual"
            desc="Tire suas dúvidas"
            tone="orange"
            click={() => go('chat')}
          />
        </div>
      </section>

      <section className="bottom-callout">
        <div className="callout-icon">
          <Stethoscope />
        </div>

        <div>
          <b>Precisa de orientação?</b>

          <p>
            Converse com nosso assistente virtual para saber
            como usar o Saúde Conecta.
          </p>
        </div>

        <button
          className="secondary"
          onClick={() => go('chat')}
        >
          Falar com assistente
          <ArrowRight size={15} />
        </button>
      </section>
    </>
  );
}
