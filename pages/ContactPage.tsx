
import React from 'react';
import Layout from '../components/Layout';

const ContactPage: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h1 className="text-4xl font-bold mb-4">Contacto</h1>
        <p className="text-lg text-gray-600">
          ¿Tienes preguntas o sugerencias? Nos encantaría escucharte. Por favor, contáctanos a través de la información en nuestro sitio principal.
        </p>
        <a href="https://cataloguethisweek.com" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">
          Visitar Sitio Principal
        </a>
      </div>
    </Layout>
  );
};

export default ContactPage;
