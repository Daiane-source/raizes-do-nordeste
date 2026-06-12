import React, { useState, useEffect } from 'react';
import { useCart } from '../contexts/CartContext';
import { mockApi } from '../data/mockApi';

const Menu = () => {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    loadProdutos();
  }, []);

  const loadProdutos = async () => {
    setLoading(true);
    const data = await mockApi.getProdutos(1);
    setProdutos(data);
    setLoading(false);
  };

  const handleAddToCart = (produto) => {
    addToCart(produto, 1);
    alert(`✅ ${produto.nome} adicionado ao carrinho!`);
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Carregando cardápio... 🍔</div>;
  }

  return (
    <div>
      <h2>📋 Cardápio</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>Unidade Centro</p>

      <div className="product-grid">
        {produtos.map(produto => (
          <div key={produto.id} className="product-card">
            <div className="product-image">{produto.imagem}</div>
            <div className="product-info">
              <h4 className="product-title">{produto.nome}</h4>
              <p className="product-description">{produto.descricao}</p>
              <div className="product-price">R$ {produto.preco.toFixed(2)}</div>
              <button className="add-btn" onClick={() => handleAddToCart(produto)}>
                🛒 Adicionar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;