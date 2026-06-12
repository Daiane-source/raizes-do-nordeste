import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { usePoints } from '../contexts/PointsContext';
import PointsBadge from './PointsBadge';
import CartDrawer from './CartDrawer';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { getCartCount, setCartOpen } = useCart();
  const { points } = usePoints();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="header">
        <h1 onClick={() => navigate('/')}>
          🌿 RAÍZES <span>Nordeste</span>
        </h1>
        <div className="header-actions">
          {user && <PointsBadge points={points} />}
          <button className="icon-btn" onClick={() => navigate('/menu')}>
            📋
          </button>
          <button className="icon-btn" onClick={() => setCartOpen(true)}>
            🛒
            {getCartCount() > 0 && (
              <span className="cart-badge">{getCartCount()}</span>
            )}
          </button>
          {user ? (
            <>
              <button className="icon-btn" onClick={() => navigate('/profile')}>
                👤
              </button>
              <button className="icon-btn" onClick={handleLogout}>
                🚪
              </button>
            </>
          ) : (
            <button className="icon-btn" onClick={() => navigate('/login')}>
              🔑
            </button>
          )}
        </div>
      </header>
      <CartDrawer />
    </>
  );
};

export default Header;