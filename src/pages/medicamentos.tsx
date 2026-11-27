
import { useState } from 'react';
import { Search, Pill, MapPin, Clock3 } from 'lucide-react';
import '../estilos/medicamentos.css';

type Medicamento = {
  id: number;
  nome: string;
  unidade: string;
  municipio: string;
  status: string;
  atualizado: string;
};

export default function MedicamentosPage() {
  const [busca, setBusca] = useState('');
  const [municipio, setMunicipio] = useState('');
  const [filtro, setFiltro] = useState('Todos');

  // Dados fictícios para demonstração do protótipo
  const medicamentos: Medicamento[] = [
    {
      id: 1,
      nome: 'Dipirona 500 mg',
      unidade: 'UBS Centro',
      municipio: 'Município de exemplo',
      status: 'Disponível',
      atualizado: 'Dado demonstrativo'
    },
    {
      id: 2,
      nome: 'Paracetamol 500 mg',
      unidade: 'UBS Centro',
      municipio: 'Município de exemplo',
      status: 'Consultar unidade',
      atualizado: 'Dado demonstrativo'
    },
    {
      id: 3,
      nome: 'Amoxicilina 500 mg',
      unidade: 'Hospital Municipal',
      municipio: 'Município de exemplo',
      status: 'Indisponível',
      atualizado: 'Dado demonstrativo'
    },
    {
      id: 4,
      nome: 'Losartana 50 mg',
      unidade: 'UBS Bairro',
      municipio: 'Município de exemplo',
      status: 'Disponível',
      atualizado: 'Dado demonstrativo'
    }
  ];

  const lista = medicamentos.filter((medicamento) => {
    const correspondeBusca =
      medicamento.nome.toLowerCase().includes(busca.toLowerCase()) ||
      medicamento.unidade.toLowerCase().includes(busca.toLowerCase());

    const correspondeMunicipio = medicamento.municipio
      .toLowerCase()
      .includes(municipio.toLowerCase());

    const correspondeStatus =
      filtro === 'Todos' || medicamento.status === filtro;

    return correspondeBusca && correspondeMunicipio && correspondeStatus;
  });

  return (
    <section className="med-page">

      <div className="med-heading">
        <span>REDE DE SAÚDE</span>
        <h1>Consulta de medicamentos</h1>
        <p>
          Pesquise medicamentos e consulte a disponibilidade
          informada pelas unidades de saúde.
        </p>
      </div>

      <div className="med-filtros">

        <label>
          <Search size={18} />
          <input
            type="text"
            placeholder="Pesquisar medicamento ou unidade"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </label>

        <label>
          <MapPin size={18} />
          <input
            type="text"
            placeholder="Pesquisar município"
            value={municipio}
            onChange={(e) => setMunicipio(e.target.value)}
          />
        </label>

        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        >
          <option value="Todos">Todos</option>
          <option value="Disponível">Disponível</option>
          <option value="Indisponível">Indisponível</option>
          <option value="Consultar unidade">Consultar unidade</option>
        </select>

      </div>

      <p className="med-aviso">
        Dados fictícios para demonstração. A disponibilidade
        deve ser confirmada diretamente com a unidade de saúde.
      </p>

      <div className="med-grid">
        {lista.map((medicamento) => (
          <div className="med-card" key={medicamento.id}>

            <div className="med-card-top">
              <Pill size={22} />
              <strong>{medicamento.nome}</strong>
            </div>

            <p>
              <MapPin size={16} />
              {medicamento.unidade} — {medicamento.municipio}
            </p>

            <span
              className={
                'med-status ' +
                (medicamento.status === 'Disponível'
                  ? 'med-ok'
                  : medicamento.status === 'Indisponível'
                    ? 'med-no'
                    : 'med-wait')
              }
            >
              {medicamento.status}
            </span>

            <p>
              <Clock3 size={16} />
              Atualização: {medicamento.atualizado}
            </p>

          </div>
        ))}
      </div>

      {lista.length === 0 && (
        <p>Nenhum medicamento encontrado.</p>
      )}

    </section>
  );
}
