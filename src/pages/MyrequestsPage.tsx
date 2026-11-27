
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

export default function MyrequestsPage({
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
        eyebrow="ACOMPANHAMENTO"
        title="Minhas solicitações"
        desc="Veja o histórico e acompanhe o status dos seus pedidos de atendimento."
      />

      <div className="requests-head">
        <span>
          {requests.length} pedido(s) registrado(s)
        </span>

        <button
          className="primary"
          onClick={() => go('request')}
        >
          <Plus size={17} />
          Nova solicitação
        </button>
      </div>

      {requests.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">
            <ClipboardList size={38} />
          </span>

          <h3>Nenhuma solicitação por enquanto</h3>

          <p>
            Quando você solicitar um atendimento, ele
            aparecerá aqui para acompanhamento.
          </p>

          <button
            className="primary"
            onClick={() => go('request')}
          >
            Solicitar atendimento
            <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <div className="request-list">
          {requests.map((r) => (
            <div
              className="request-card"
              key={r.id}
            >
              <div className="request-card-title">
                <span className="stat-icon blue">
                  <Stethoscope />
                </span>

                <div>
                  <h3>{r.specialty}</h3>
                  <small>
                    Pedido #{String(r.id).slice(-5)}
                  </small>
                </div>

                <span className="status pending">
                  <Clock3 size={14} />
                  {r.status}
                </span>
              </div>

              <div className="request-meta">
                <span>
                  <Hospital size={16} />
                  {r.unit}
                </span>

                <span>
                  <CalendarDays size={16} />
                  Solicitado em {r.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
