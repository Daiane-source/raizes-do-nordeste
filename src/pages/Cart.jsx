import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>🛒 Carrinho vazio</h2>
        <button className="btn btn-primary" onClick={() => navigate('/menu')}>Voltar ao cardápio</button>
      </div>
    );
  }

  return (
    <div>
      <h2>🛒 Meu Carrinho ({getCartCount()} itens)</h2>
      
      <div style={{ marginTop: '24px' }}>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid #ddd' }}>
            <div>
              <h4>{item.nome}</h4>
              <p>R$ {item.preco.toFixed(2)}</p>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ccc', cursor: 'pointer', background: '#fff' }}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: '30px', height: '30px', borderRadius: '50%', border: '1px solid #ccc', cursor: 'pointer', background: '#fff' }}>+</button>
              <button onClick={() => removeFromCart(item.id)} style={{ background: '#E53935', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' }}>Remover</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '24px', textAlign: 'right' }}>
        <h3>Total: R$ {getCartTotal().toFixed(2)}</h3>
        <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={() => navigate('/checkout')}>
          Finalizar Pedido
        </button>
      </div>
    </div>
  );
};

export default Cart;