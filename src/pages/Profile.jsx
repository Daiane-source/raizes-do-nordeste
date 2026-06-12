import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePoints } from '../contexts/PointsContext';

const Profile = () => {
  const { user } = useAuth();
  const { points } = usePoints();

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Faça login para ver seu perfil</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>👤 Meu Perfil</h2>
      <div style={{ background: 'white', padding: '24px', borderRadius: '12px', marginTop: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <p><strong>Nome:</strong> {user.nome}</p>
        <p><strong>E-mail:</strong> {user.email}</p>
        <p><strong>⭐ Pontos:</strong> {points} pontos</p>
        <p><strong>💰 Valor em descontos:</strong> R$ {(points / 10).toFixed(2)}</p>
      </div>

      <div style={{ marginTop: '24px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h4>🔒 LGPD - Seus direitos</h4>
        <p style={{ fontSize: '0.85rem' }}>Você pode solicitar a exclusão dos seus dados a qualquer momento enviando um e-mail para privacidade@raizes.com.br</p>
      </div>
    </div>
  );
};

export default Profile;