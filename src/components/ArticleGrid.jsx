import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ArticleCard from './ArticleCard';

const ArticleGrid = ({ articles, onArticleClick }) => {
  return (
    <AnimatePresence>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: index * 0.1 }}
          >
            <ArticleCard 
              article={article} 
              onClick={onArticleClick}
            />
          </motion.div>
        ))}
      </div>
    </AnimatePresence>
  );
};

export default ArticleGrid; 