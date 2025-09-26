
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { articles } from '../data/articles';

const ArticlePage: React.FC = () => {
  const { category, slug } = useParams();
  const articleSlug = `${category}/${slug}`;
  const article = articles.find((a) => a.slug === articleSlug);

  if (!article) {
    return (
      <Layout>
        <div className="bg-white p-8 rounded-lg shadow-sm text-center">
          <h1 className="text-4xl font-bold">Artículo no encontrado</h1>
          <p className="mt-4">Lo sentimos, no pudimos encontrar el artículo que estás buscando.</p>
          <Link to="/" className="mt-6 inline-block bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">
            Volver al Inicio
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="bg-white p-8 rounded-lg shadow-sm">
        <header className="mb-8 border-b pb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
            <span>{article.country}</span>
            <span>&bull;</span>
            <span>{article.category}</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">{article.title}</h1>
          <p className="text-gray-500 mt-2">Publicado el {article.publishDate}</p>
        </header>
        <div 
          className="prose prose-lg max-w-none prose-a:text-blue-600 prose-h2:font-bold prose-h3:font-semibold"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </Layout>
  );
};

export default ArticlePage;
