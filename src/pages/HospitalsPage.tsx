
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

export default function HospitalsPage({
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
        eyebrow="REDE DE SAÚDE"
        title="Hospitais e UBS"
        desc="Consulte unidades cadastradas e informações de atendimento."
      />

      <div className="searchbox page-search">
        <Search size={17} />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filtrar por nome, bairro ou tipo..."
        />
      </div>

      <div className="unit-grid">
        {healthUnits
          .filter((u) =>
            (
              u.name +
              ' ' +
              u.kind +
              ' ' +
              u.address
            )
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((u, i) => (
            <div className="unit-card" key={u.name}>
              <div className="unit-top">
                <span className="stat-icon blue">
                  <Hospital />
                </span>

                <span className="unit-kind">
                  {u.kind}
                </span>
              </div>

              <h3>{u.name}</h3>

              <p className="unit-address">
                <MapPin size={16} />
                {u.address}
              </p>

              <p className="unit-hours">
                <Clock3 size={16} />
                {u.hours}
              </p>

              <div className="unit-footer">
                <span>
                  {u.distance}
                  <small>distância estimada</small>
                </span>

                <button
                  className="outline-btn"
                  onClick={() => {
                    setUnit(u.name);
                    go('request');
                  }}
                >
                  Solicitar
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
      </div>

      <div className="demo-note">
        <Info size={17} />

        <span>
          Unidades e distâncias exibidas são dados demonstrativos.
        </span>
      </div>
    </>
  );
}
