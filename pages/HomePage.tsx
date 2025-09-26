import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { articles } from '../data/articles';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <h1 className="text-4xl font-bold mb-4">Bienvenido a Nuestro Blog de Ahorro</h1>
        <p className="text-lg text-gray-600 mb-6">
          Tu plataforma de referencia para descubrir las últimas <a href="https://cataloguethisweek.com" className="text-blue-600 hover:underline">Offers This Week</a>. Explora el <strong>Weekly ad</strong> y el <strong>Weekly flyer</strong> de tus supermercados favoritos en países como el Reino Unido y Sudáfrica. Nuestra misión es ayudarte a encontrar los <strong>Specials this week</strong> para que ahorres en cada compra.
        </p>
        <p className="text-gray-600 mb-8">
          Desde el <a href="https://cataloguethisweek.com/category/uk/aldi-offers-this-week/" className="text-blue-600 hover:underline">Aldi weekly ad</a> en el Reino Unido hasta los <a href="https://cataloguethisweek.com/category/za/makro-specials-this-week/" className="text-blue-600 hover:underline">Makro specials</a> en Sudáfrica, te ofrecemos guías detalladas y consejos prácticos. No te pierdas el <strong>Catalogue this week</strong> y planifica tus compras de manera inteligente.
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-3xl font-bold mb-6">Artículos Recientes</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {articles.map((article) => (
            <div key={article.slug} className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 flex-grow">
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                  <span>{article.publishDate}</span>
                  <span>&bull;</span>
                  <span>{article.category}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  <Link to={`/articles/${article.slug}`} className="hover:text-blue-600 transition-colors">
                    {article.title}
                  </Link>
                </h3>
                <p className="text-gray-600">{article.intro}</p>
              </div>
              <div className="p-6 bg-gray-50">
                <Link to={`/articles/${article.slug}`} className="font-semibold text-blue-600 hover:text-blue-800">
                  Leer Más &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
