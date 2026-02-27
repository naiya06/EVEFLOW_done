import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "boxicons/css/boxicons.min.css";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { collection, query, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import Header from '../components/Header';
import ArticleModal from '../components/ArticleModal';
import ArticleCard from '../components/ArticleCard';
import { articleService } from '../services/articleService';

const Today = () => {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isEditing, setIsEditing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setIsLoading(true);
      const articlesRef = collection(db, 'articles');
      const q = query(articlesRef, orderBy('date', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const articlesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      setArticles(articlesData);
    } catch (error) {
      console.error('Error fetching articles:', error);
      toast.error('Gagal memuat artikel');
    } finally {
      setIsLoading(false);
    }
  };

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = async (articleId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
      try {
        await deleteDoc(doc(db, 'articles', articleId));
        toast.success('Artikel berhasil dihapus');
        fetchArticles(); // Refresh the list
      } catch (error) {
        console.error('Error deleting article:', error);
        toast.error('Gagal menghapus artikel');
      }
    }
  };



  return (
    <>
      <Header />
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 pt-20 pb-12"
      >
        <ToastContainer position="top-right" autoClose={3000} />
        
        {/* Hero Section */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className=" bg-gradient-to-r from-pink-500 to-rose-500 text-white py-12 mb-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center ">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <i className="bx bxs-heart-circle mr-3"></i>
              Edukasi Menstruasi
            </h1>
            <p className="text-xl text-rose-100">
              Temukan informasi menarik seputar menstruasi dan kesehatan reproduksi
            </p>
          </div>
        </motion.div>

        {/* Admin Actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg p-4"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">Kelola Artikel</h2>
              <button
                onClick ={() => setShowAddModal(true)}
                className="flex items-center px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
              >
                <i className="bx bx-plus mr-2"></i>
                Tambah Artikel
              </button>
            </div>
          </motion.div>
        </div>

        {/* Search and Filter Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Cari artikel..."
                  className="w-full pl-12 pr-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <i className="bx bx-search absolute left-4 top-3.5 text-xl text-pink-400"></i>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-600 font-medium">Filter:</span>
                <select
                  className="px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-500 transition-colors"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">Semua Kategori</option>
                  <option value="kesehatan">Kesehatan</option>
                  <option value="nutrisi">Nutrisi</option>
                  <option value="tips">Tips</option>
                </select>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Articles Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="text-5xl text-pink-500"
              >
                <i className='bx bx-loader-alt'></i>
              </motion.div>
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-12">
              <i className="bx bx-file text-6xl text-gray-300"></i>
              <p className="mt-4 text-gray-500">Belum ada artikel tersedia</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ArticleCard 
                    article={article} 
                    onClick={() => setSelectedArticle(article)}
                    onEdit={(article) => {
                      setSelectedArticle(article);
                      setIsEditing(true);
                    }}
                    onDelete={handleDelete}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Article Modal with Edit Mode */}
        <AnimatePresence>
          {(selectedArticle || showAddModal) && (
            <ArticleModal 
              article={selectedArticle}
              isEditing={isEditing}
              isAdding={showAddModal}
              onClose={() => {
                setSelectedArticle(null);
                setIsEditing(false);
                setShowAddModal(false);
              }}
              onSave={async (articleData) => {
                try {
                  if (showAddModal) {
                    // Handle adding new article
                    await articleService.addArticle(articleData);
                    toast.success('Artikel berhasil ditambahkan');
                    fetchArticles(); // Refresh the list after adding
                  } else if (isEditing) {
                    // Handle updating article
                    await articleService.updateArticle(selectedArticle.id, articleData);
                    toast.success('Artikel berhasil diperbarui');
                    fetchArticles(); // Refresh the list after updating
                  }
                  setSelectedArticle(null);
                  setIsEditing(false);
                  setShowAddModal(false);
                } catch (error) {
                  console.error('Error saving article:', error);
                  toast.error('Gagal menyimpan artikel');
                }
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default Today;