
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

export default function RequestPage({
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
        eyebrow="NOVO PEDIDO"
        title="Solicitar atendimento"
        desc="Escolha uma especialidade e uma unidade de saúde para encaminhar seu pedido."
      />

      <div className="request-layout">
        <div className="request-main">

          <div className="form-card">
            <div className="form-step">
              <span>1</span>

              <div>
                <h3>Tipo de consulta</h3>
                <p>Selecione a especialidade desejada.</p>
              </div>
            </div>

            <div className="specialty-grid">
              {specialties.map((s) => (
                <button
                  key={s}
                  className={`specialty ${
                    specialty === s ? 'selected' : ''
                  }`}
                  onClick={() => setSpecialty(s)}
                >
                  <Stethoscope size={19} />

                  {s}

                  {specialty === s && (
                    <CheckCircle2
                      className="selected-check"
                      size={18}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="form-card">
            <div className="form-step">
              <span>2</span>

              <div>
                <h3>Unidade de saúde</h3>
                <p>Escolha onde deseja receber atendimento.</p>
              </div>
            </div>

            <div className="unit-select-list">
              {healthUnits.map((u) => (
                <button
                  className={`unit-select ${
                    unit === u.name ? 'chosen' : ''
                  }`}
                  key={u.name}
                  onClick={() => setUnit(u.name)}
                >
                  <span className="unit-select-icon">
                    <Hospital size={21} />
                  </span>

                  <span className="unit-select-copy">
                    <b>{u.name}</b>
                    <small>{u.address}</small>
                    <em>
                      {u.kind} · {u.hours}
                    </em>
                  </span>

                  {unit === u.name ? (
                    <CheckCircle2
                      size={20}
                      className="chosen-check"
                    />
                  ) : (
                    <span className="radio" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <button
            className="primary submit-request"
            onClick={addRequest}
          >
            <ClipboardList size={18} />
            Enviar solicitação
          </button>

          <button
            className="text-button"
            onClick={() => go('myrequests')}
          >
            Ver minhas solicitações
          </button>

        </div>

        <aside className="request-summary">
          <span className="summary-icon">
            <ClipboardList />
          </span>

          <h3>Resumo do pedido</h3>

          <p>Confira suas escolhas antes de enviar.</p>

          <div className="summary-row">
            <small>Especialidade</small>
            <b>{specialty || 'Não selecionada'}</b>
          </div>

          <div className="summary-row">
            <small>Unidade</small>
            <b>{unit || 'Não selecionada'}</b>
          </div>

          <div className="summary-foot">
            <Info size={16} />
            Seu pedido será registrado como pendente e poderá
            ser acompanhado na área de solicitações.
          </div>
        </aside>
      </div>
    </>
  );
}
