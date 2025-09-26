
import React from 'react';
import Layout from '../components/Layout';

const OffersPage: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h1 className="text-4xl font-bold mb-4">Nuestras Ofertas</h1>
        <p className="text-lg text-gray-600">
          Esta página mostrará una selección curada de las mejores ofertas de la semana de todos los supermercados. Vuelve pronto para más detalles. Mientras tanto, visita nuestra <a href="https://cataloguethisweek.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">página principal</a> para ver todos los catálogos.
        </p>
      </div>
    </Layout>
  );
};

export default OffersPage;
