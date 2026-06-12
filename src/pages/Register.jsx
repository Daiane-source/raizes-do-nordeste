import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmSenha, setConfirmSenha] = useState('');
  const [aceiteLGPD, setAceiteLGPD] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (senha !== confirmSenha) {
      setError('As senhas não coincidem');
      return;
    }
    if (!aceiteLGPD) {
      setError('Você deve aceitar os termos da LGPD');
      return;
    }
    if (senha.length < 4) {
      setError('A senha deve ter pelo menos 4 caracteres');
      return;
    }

    setLoading(true);
    const result = await register(nome, email, senha);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>📝 Criar conta</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label>Nome completo</label>
          <input type="text" style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label>E-mail</label>
          <input type="email" style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        
        <div style={{ marginBottom: '16px' }}>
          <label>Senha</label>
          <input type="password" style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label>Confirmar senha</label>
          <input type="password" style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} value={confirmSenha} onChange={(e) => setConfirmSenha(e.target.value)} required />
        </div>

        <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" id="lgpd" checked={aceiteLGPD} onChange={(e) => setAceiteLGPD(e.target.checked)} />
          <label htmlFor="lgpd" style={{ fontSize: '0.85rem' }}>
            Aceito a Política de Privacidade conforme a LGPD
          </label>
        </div>

        {error && <div style={{ color: '#E53935', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <Link to="/login">Já tem conta? Faça login</Link>
      </div>
    </div>
  );
};

export default Register;