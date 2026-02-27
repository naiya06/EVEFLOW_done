import React from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

const ArticleCard = ({ article, onClick, onEdit, onDelete }) => {
  const categoryStyles = {
    kesehatan: {
      bg: 'bg-rose-500',
      icon: 'bxs-heart-circle',
      iconColor: 'text-rose-500'
    },
    nutrisi: {
      bg: 'bg-emerald-500',
      icon: 'bxs-food-menu',
      iconColor: 'text-emerald-500'
    },
    tips: {
      bg: 'bg-violet-500',
      icon: 'bxs-bulb',
      iconColor: 'text-violet-500'
    }
  };

  const style = categoryStyles[article.category] || categoryStyles.kesehatan;

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group relative"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={`${style.bg} w-12 h-12 rounded-full flex items-center justify-center`}>
            <i className={`bx ${style.icon} text-2xl text-white`}></i>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(article);
              }}
              className="p-2 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors opacity-0 group-hover:opacity-100"
            >
              <i className="bx bx-edit text-lg"></i>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(article.id);
              }}
              className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
            >
              <i className="bx bx-trash text-lg"></i>
            </button>
            <span className={`${style.bg} px-4 py-1 rounded-full text-white text-sm`}>
              {article.category}
            </span>
          </div>
        </div>

        <div onClick={() => onClick(article)} className="cursor-pointer">
          <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors line-clamp-2">
            {article.title}
          </h3>
          
          <p className="text-gray-600 mb-4 line-clamp-3">
            {article.description?.replace(/<[^>]*>/g, '')}
          </p>
          
          <div className="flex justify-between items-center text-sm mt-auto">
            <span className="text-gray-500 flex items-center">
              <i className="bx bx-calendar mr-2 text-pink-500"></i>
              {format(new Date(article.date), 'd MMMM yyyy', { locale: id })}
            </span>
            <span className="text-pink-500 flex items-center group-hover:translate-x-2 transition-transform">
              Baca selengkapnya
              <i className="bx bx-right-arrow-alt ml-1 text-xl"></i>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ArticleCard;
