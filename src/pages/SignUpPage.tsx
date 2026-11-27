
import React, { useState } from 'react';
import { UserPlus, User, Mail, Phone, Lock, ArrowLeft, HeartPulse } from 'lucide-react';
import '../estilos/cadastro.css';

type CadastroPageProps = {
  onBack: () => void;
};

export default function CadastroPage({ onBack }: CadastroPageProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  function cadastrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setErro('');
    setSucesso('');

    if (
      !nome ||
      !email ||
      !cpf ||
      !telefone ||
      !senha ||
      !confirmarSenha
    ) {
      setErro('Preencha todos os campos.');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    if (senha !== confirmarSenha) {
      setErro('As senhas não são iguais.');
      return;
    }

    setSucesso('Cadastro realizado com sucesso!');
  }

  return (
    <main className="cadastro-page">
      <section className="cadastro-card">

        <button
          type="button"
          className="cadastro-voltar"
          onClick={onBack}
        >
          <ArrowLeft size={18} />
          Voltar ao login
        </button>

        <div className="cadastro-logo">
          <span>
            <HeartPulse size={28} />
          </span>
          <strong>Saúde Conecta</strong>
        </div>

        <div className="cadastro-header">
          <div className="cadastro-icon">
            <UserPlus size={27} />
          </div>

          <h1>Crie sua conta</h1>
          <p>
            Preencha seus dados para acessar o Saúde Conecta.
          </p>
        </div>

        <form onSubmit={cadastrar} className="cadastro-form">

          <div className="cadastro-campo">
            <label>Nome completo</label>
            <div className="cadastro-input">
              <User size={18} />
              <input
                type="text"
                placeholder="Digite seu nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
          </div>

          <div className="cadastro-campo">
            <label>E-mail</label>
            <div className="cadastro-input">
              <Mail size={18} />
              <input
                type="email"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="cadastro-duplo">
            <div className="cadastro-campo">
              <label>CPF</label>
              <div className="cadastro-input">
                <User size={18} />
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                />
              </div>
            </div>

            <div className="cadastro-campo">
              <label>Telefone</label>
              <div className="cadastro-input">
                <Phone size={18} />
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="cadastro-campo">
            <label>Senha</label>
            <div className="cadastro-input">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Crie uma senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
            </div>
          </div>

          <div className="cadastro-campo">
            <label>Confirmar senha</label>
            <div className="cadastro-input">
              <Lock size={18} />
              <input
                type="password"
                placeholder="Digite a senha novamente"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
              />
            </div>
          </div>

          {erro && (
            <p className="cadastro-mensagem erro">
              {erro}
            </p>
          )}

          {sucesso && (
            <p className="cadastro-mensagem sucesso">
              {sucesso}
            </p>
          )}

          <button type="submit" className="cadastro-botao">
            Criar minha conta
          </button>

        </form>

        <p className="cadastro-footer">
          Já possui uma conta?{' '}
          <button type="button" onClick={onBack}>
            Fazer login
          </button>
        </p>

      </section>
    </main>
  );
}
