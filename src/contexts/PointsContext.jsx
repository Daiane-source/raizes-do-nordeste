import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { mockApi } from '../data/mockApi';

const PointsContext = createContext();

export const usePoints = () => useContext(PointsContext);

export const PointsProvider = ({ children }) => {
  const { user } = useAuth();
  const [points, setPoints] = useState(0);
  const [lastEarned, setLastEarned] = useState(0);

  useEffect(() => {
    if (user) {
      setPoints(user.pontos || 0);
    }
  }, [user]);

  const addPoints = async (amount) => {
    if (!user) return;
    setPoints(prev => prev + amount);
    setLastEarned(amount);
    if (user) user.pontos += amount;
  };

  const usePoints = async (amount) => {
    if (!user || points < amount) return false;
    try {
      const result = await mockApi.aplicarPontos(user.id, amount);
      if (result.success) {
        setPoints(result.pontosRestantes);
        return { success: true, desconto: result.desconto };
      }
      return { success: false };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  return (
    <PointsContext.Provider value={{ points, lastEarned, addPoints, usePoints }}>
      {children}
    </PointsContext.Provider>
  );
};