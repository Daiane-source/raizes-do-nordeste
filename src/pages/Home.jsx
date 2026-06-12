import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
        color: 'white',
        padding: '40px 20px',
        borderRadius: '16px',
        textAlign: 'center',
        marginBottom: '32px'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>🌿 Raízes do Nordeste</h2>
        <p>Sabor que vem do coração! Peça já o seu lanche.</p>
        {!user && (
          <button className="btn btn-secondary" style={{ marginTop: '20px' }} onClick={() => navigate('/login')}>
            Faça login e ganhe pontos!
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', margin: '32px 0' }}>
        <button className="btn btn-primary" onClick={() => navigate('/menu')}>🍔 Ver Cardápio</button>
        <button className="btn btn-outline" onClick={() => window.open('/?mode=totem', '_blank')}>🖥️ Modo Totem</button>
      </div>

      <div style={{
        background: '#f5f5f5',
        padding: '20px',
        borderRadius: '12px',
        marginTop: '32px',
        textAlign: 'center'
      }}>
        <h3>⭐ Programa de Fidelidade</h3>
        <p>Ganhe 1 ponto para cada real gasto! Acumule e troque por descontos.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '8px' }}>10 pontos = R$1 de desconto</p>
      </div>

      <div style={{
        background: '#f5f5f5',
        padding: '16px',
        borderRadius: '8px',
        marginTop: '24px',
        textAlign: 'center',
        fontSize: '0.8rem'
      }}>
        <p>🔒 Em conformidade com a Lei Geral de Proteção de Dados (LGPD)</p>
      </div>
    </div>
  );
};

export default Home;