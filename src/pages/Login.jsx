import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, senha);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px' }}>🔐 Entrar</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label>E-mail</label>
          <input type="email" style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        
        <div style={{ marginBottom: '16px' }}>
          <label>Senha</label>
          <input type="password" style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>

        {error && <div style={{ color: '#E53935', marginBottom: '16px', textAlign: 'center' }}>{error}</div>}

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: '24px' }}>
        <Link to="/register">Não tem conta? Cadastre-se</Link>
      </div>

      <div style={{ marginTop: '32px', padding: '16px', background: '#f5f5f5', borderRadius: '8px', fontSize: '0.8rem' }}>
        <p><strong>🔧 Demo:</strong></p>
        <p>E-mail: joao@email.com</p>
        <p>Senha: 123456</p>
      </div>
    </div>
  );
};

export default Login;