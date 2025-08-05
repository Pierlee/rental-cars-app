import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CarGrid from './components/CarGrid';

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<CarGrid />} />
      <Route path="/category/:type" element={<CarGrid />} />
    </Routes>
  );
};

export default AppRouter;
