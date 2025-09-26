
import React from 'react';
import Layout from '../components/Layout';

const AboutPage: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h1 className="text-4xl font-bold mb-4">Sobre Nosotros</h1>
        <p className="text-lg text-gray-600">
          En Cataloguethisweek, nuestra pasión es ayudarte a ahorrar. Recopilamos y organizamos los folletos y catálogos semanales de los principales supermercados para que puedas planificar tus compras de forma fácil e informada.
        </p>
        <p className="mt-4 text-gray-600">
          Nuestra misión es ser la herramienta número uno para los compradores inteligentes que buscan maximizar su presupuesto sin sacrificar la calidad.
        </p>
      </div>
    </Layout>
  );
};

export default AboutPage;
