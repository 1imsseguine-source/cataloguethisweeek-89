
import React from 'react';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';

const CountryPage: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h1 className="text-4xl font-bold mb-4">Selecciona tu País</h1>
        <p className="text-lg text-gray-600 mb-6">
          Actualmente ofrecemos guías detalladas para los siguientes países. Haz clic en uno para ver artículos relevantes.
        </p>
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold text-blue-600">Reino Unido (UK)</h2>
            <p className="text-gray-600">Encuentra ofertas de Aldi, Lidl, Asda, y más.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-blue-600">Sudáfrica (ZA)</h2>
            <p className="text-gray-600">Descubre especiales de Makro, Checkers, Shoprite, y otros.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CountryPage;
