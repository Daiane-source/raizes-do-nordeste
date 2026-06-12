import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { usePoints } from '../contexts/PointsContext';
import { mockApi } from '../data/mockApi';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { points, usePoints } = usePoints();
  const [loading, setLoading] = useState(false);
  const [formaPagamento, setFormaPagamento] = useState('credito');
  const [usandoPontos, setUsandoPontos] = useState(false);
  const [desconto, setDesconto] = useState(0);

  const totalOriginal = getCartTotal();
  const totalComDesconto = totalOriginal - desconto;

  const handleApplyPoints = async () => {
    if (!user) {
      alert('Faça login para usar pontos!');
      return;
    }
    const maxPontos = Math.min(points, totalOriginal * 10);
    if (maxPontos < 10) {
      alert('Você precisa de pelo menos 10 pontos');
      return;
    }
    const result = await usePoints(maxPontos);
    if (result.success) {
      setDesconto(result.desconto);
      setUsandoPontos(true);
      alert(`✅ Desconto de R$ ${result.desconto.toFixed(2)} aplicado!`);
    }
  };

  const handlePayment = async () => {
    if (cart.length === 0) {
      alert('Carrinho vazio');
      return;
    }

    setLoading(true);
    try {
      const paymentResult = await mockApi.processarPagamento({ 
        valor: totalComDesconto, 
        numero: '4111111111111111' 
      });
      if (paymentResult.success) {
        const orderResult = await mockApi.createPedido(cart, totalComDesconto, formaPagamento, user?.id);
        if (orderResult.success) {
          clearCart();
          navigate(`/order-status/${orderResult.order.id}`);
        }
      }
    } catch (error) {
      alert('Erro no pagamento. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Carrinho vazio</h2>
        <button className="btn btn-primary" onClick={() => navigate('/menu')}>Voltar</button>
      </div>
    );
  }

  return (
    <div>
      <h2>💳 Finalizar Pedido</h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginTop: '24px' }}>
        <div style={{ flex: 2 }}>
          <h3>Itens</h3>
          {cart.map(item => (
            <div key={item.id} style={{ padding: '12px', borderBottom: '1px solid #ddd' }}>
              {item.quantity}x {item.nome} - R$ {(item.preco * item.quantity).toFixed(2)}
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3>Resumo</h3>
            <div style={{ marginTop: '16px' }}>
              <div>Subtotal: R$ {totalOriginal.toFixed(2)}</div>
              {desconto > 0 && <div style={{ color: 'green' }}>Desconto: -R$ {desconto.toFixed(2)}</div>}
              <div style={{ marginTop: '12px', fontSize: '1.3rem', fontWeight: 'bold', color: '#D2691E' }}>
                Total: R$ {totalComDesconto.toFixed(2)}
              </div>
            </div>

            {user && points > 0 && !usandoPontos && (
              <button className="btn btn-secondary" style={{ width: '100%', marginTop: '16px' }} onClick={handleApplyPoints}>
                ⭐ Usar {Math.min(points, totalOriginal * 10)} pontos
              </button>
            )}

            <div style={{ marginTop: '24px' }}>
              <label>Forma de pagamento:</label>
              <select 
                className="btn btn-outline" 
                style={{ width: '100%', marginTop: '8px' }} 
                value={formaPagamento} 
                onChange={(e) => setFormaPagamento(e.target.value)}
              >
                <option value="credito">💳 Cartão de Crédito</option>
                <option value="debito">💳 Cartão de Débito</option>
                <option value="pix">📱 Pix</option>
                <option value="dinheiro">💵 Dinheiro</option>
              </select>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '24px' }} 
              onClick={handlePayment} 
              disabled={loading}
            >
              {loading ? 'Processando...' : '💳 Pagar Agora'}
            </button>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '24px', padding: '12px', background: '#f5f5f5', borderRadius: '8px', fontSize: '0.8rem', textAlign: 'center' }}>
        🔒 Em conformidade com a LGPD - Seus dados de pagamento são processados por gateway externo seguro.
      </div>
    </div>
  );
};

export default Checkout;
