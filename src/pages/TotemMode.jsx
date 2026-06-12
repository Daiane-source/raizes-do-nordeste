import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { mockApi } from '../data/mockApi';

const TotemMode = () => {
  const [produtos, setProdutos] = useState([]);
  const [step, setStep] = useState('menu');
  const [formaPagamento, setFormaPagamento] = useState('credito');
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const { cart, addToCart, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart } = useCart();

  useEffect(() => {
    loadProdutos();
  }, []);

  const loadProdutos = async () => {
    const data = await mockApi.getProdutos(1);
    setProdutos(data);
  };

  const handlePayment = async () => {
    setLoading(true);
    try {
      const paymentResult = await mockApi.processarPagamento({ valor: getCartTotal(), numero: '4111111111111111' });
      if (paymentResult.success) {
        const orderResult = await mockApi.createPedido(cart, getCartTotal(), formaPagamento, null);
        if (orderResult.success) {
          setOrderNumber(orderResult.order.id);
          setStep('success');
          clearCart();
        }
      }
    } catch (error) {
      alert('Erro no pagamento');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="totem-mode" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
        <div style={{ background: 'white', padding: '60px', borderRadius: '24px' }}>
          <div style={{ fontSize: '4rem' }}>✅</div>
          <h1>Pedido realizado!</h1>
          <h2 style={{ fontSize: '2rem', margin: '20px 0' }}>#{orderNumber}</h2>
          <p>Retire no balcão</p>
          <button className="btn btn-primary" style={{ marginTop: '30px', fontSize: '1.2rem' }} onClick={() => window.location.reload()}>
            Novo Pedido
          </button>
        </div>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="totem-mode" style={{ padding: '40px', textAlign: 'center' }}>
        <h1 style={{ color: 'white', marginBottom: '40px' }}>💰 Pagamento</h1>
        <div style={{ background: 'white', borderRadius: '24px', padding: '40px', maxWidth: '500px', margin: '0 auto' }}>
          <h2>Total: R$ {getCartTotal().toFixed(2)}</h2>
          <select style={{ padding: '16px', fontSize: '1.2rem', width: '100%', margin: '24px 0', borderRadius: '12px' }} value={formaPagamento} onChange={(e) => setFormaPagamento(e.target.value)}>
            <option value="credito">Cartão Crédito</option>
            <option value="debito">Cartão Débito</option>
            <option value="pix">Pix</option>
          </select>
          <button className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '16px 32px' }} onClick={handlePayment} disabled={loading}>
            {loading ? 'Processando...' : 'Pagar'}
          </button>
          <button className="btn btn-outline" style={{ marginTop: '16px' }} onClick={() => setStep('menu')}>Voltar</button>
        </div>
      </div>
    );
  }

  return (
    <div className="totem-mode">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'white' }}>🌿 RAÍZES - TOTEM</h1>
        <button className="btn btn-secondary" onClick={() => setStep('payment')} disabled={getCartCount() === 0}>
          🛒 Carrinho ({getCartCount()}) - R$ {getCartTotal().toFixed(2)}
        </button>
      </div>

      <div className="product-grid">
        {produtos.map(produto => {
          const cartItem = cart.find(i => i.id === produto.id);
          const qty = cartItem?.quantity || 0;
          return (
            <div key={produto.id} className="product-card" style={{ textAlign: 'center' }}>
              <div className="product-image" style={{ fontSize: '5rem' }}>{produto.imagem}</div>
              <div className="product-info">
                <h3>{produto.nome}</h3>
                <p className="product-price">R$ {produto.preco.toFixed(2)}</p>
                {qty > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '12px' }}>
                    <button className="btn btn-outline" onClick={() => updateQuantity(produto.id, qty - 1)}>-</button>
                    <span style={{ fontSize: '1.2rem' }}>{qty}</span>
                    <button className="btn btn-outline" onClick={() => updateQuantity(produto.id, qty + 1)}>+</button>
                  </div>
                )}
                {qty === 0 && (
                  <button className="btn btn-primary" style={{ marginTop: '12px' }} onClick={() => addToCart(produto, 1)}>
                    Adicionar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TotemMode;