import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockApi } from '../data/mockApi';

const OrderStatus = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const steps = ['recebido', 'preparo', 'pronto', 'retirado'];
  const stepNames = { recebido: 'Recebido', preparo: 'Em preparo', pronto: 'Pronto', retirado: 'Retirado' };
  const stepIcons = { recebido: '📋', preparo: '🍳', pronto: '✅', retirado: '🏁' };

  useEffect(() => {
    loadStatus();
    const interval = setInterval(loadStatus, 3000);
    return () => clearInterval(interval);
  }, [orderId]);

  const loadStatus = async () => {
    const data = await mockApi.getPedidoStatus(parseInt(orderId));
    if (data) setOrder(data);
    setLoading(false);
  };

  const getStepIndex = () => steps.indexOf(order?.status);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Carregando...</div>;
  if (!order) return <div style={{ textAlign: 'center', padding: '50px' }}>Pedido não encontrado</div>;

  return (
    <div>
      <h2>📦 Pedido #{order.id}</h2>
      
      <div className="status-timeline">
        {steps.map((step, idx) => {
          const isCompleted = getStepIndex() > idx;
          const isActive = getStepIndex() === idx;
          return (
            <div key={step} className={`status-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
              <div className="status-icon">{stepIcons[step]}</div>
              <div>{stepNames[step]}</div>
            </div>
          );
        })}
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '12px', marginTop: '24px' }}>
        <h3>Detalhes</h3>
        {order.items?.map((item, idx) => (
          <div key={idx}>{item.quantity}x {item.nome}</div>
        ))}
        <div style={{ marginTop: '12px', fontWeight: 'bold' }}>Total: R$ {order.total.toFixed(2)}</div>
        <div>Pagamento: {order.formaPagamento}</div>
      </div>

      <button className="btn btn-primary" style={{ marginTop: '24px', width: '100%' }} onClick={() => navigate('/')}>
        Voltar ao início
      </button>
    </div>
  );
};

export default OrderStatus;