import React, { useState, useEffect } from 'react';

const LGPDPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('lgpd_consent');
    if (!consent) {
      setIsOpen(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('lgpd_consent', 'true');
    localStorage.setItem('lgpd_date', new Date().toISOString());
    setIsOpen(false);
  };

  const acceptEssentials = () => {
    localStorage.setItem('lgpd_consent', 'essentials');
    localStorage.setItem('lgpd_date', new Date().toISOString());
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className={`lgpd-popup open`}>
      <div className="lgpd-content">
        <div>
          <strong>🔒 Privacidade e LGPD</strong>
          <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
            Utilizamos cookies e seus dados para melhorar sua experiência, processar pedidos 
            e gerenciar o programa de fidelidade.
          </p>
        </div>
        <div className="lgpd-buttons">
          <button className="btn btn-outline" onClick={acceptEssentials}>
            Apenas essenciais
          </button>
          <button className="btn btn-primary" onClick={acceptAll}>
            Aceitar todos
          </button>
        </div>
      </div>
    </div>
  );
};

export default LGPDPopup;