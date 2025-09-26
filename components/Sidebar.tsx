import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';

const Sidebar: React.FC = () => {
  const latestArticles = articles.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold mb-4">Latest Offers</h3>
        <ul className="space-y-3">
          {latestArticles.map((article) => (
            <li key={article.slug}>
              <Link to={`/articles/${article.slug}`} className="text-gray-700 hover:text-blue-600 transition-colors">
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-blue-600 text-white p-6 rounded-lg shadow-sm">
        <p className="font-semibold">Check the best supermarket deals updated every week on cataloguethisweek.com</p>
      </div>
    </div>
  );
};

export default Sidebar;
