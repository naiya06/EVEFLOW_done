import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebaseConfig';
import { collection, addDoc, updateDoc, doc, getDoc } from 'firebase/firestore';
import { toast } from 'react-toastify';

const ArticleModal = ({ article, isEditing, isAdding, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    icon: '',
    date: new Date().toISOString().split('T')[0],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  const categories = [
    { 
      id: 'kesehatan', 
      label: 'Kesehatan',
      icon: 'bxs-heart-circle',
      color: 'text-rose-500'
    },
    { 
      id: 'nutrisi', 
      label: 'Nutrisi',
      icon: 'bxs-food-menu',
      color: 'text-emerald-500'
    },
    { 
      id: 'tips', 
      label: 'Tips & Trik',
      icon: 'bxs-bulb',
      color: 'text-violet-500'
    }
  ];

  useEffect(() => {
    const fetchArticle = async () => {
      if (article?.id && !isAdding) {
        try {
          setIsFetching(true);
          const docRef = doc(db, 'articles', article.id);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const articleData = docSnap.data();
            setFormData({
              title: articleData.title || '',
              description: articleData.description || '',
              category: articleData.category || '',
              icon: articleData.icon || '',
              date: articleData.date || new Date().toISOString().split('T')[0],
            });
          }
        } catch (error) {
          toast.error('Gagal memuat artikel');
        } finally {
          setIsFetching(false);
        }
      } else {
        setIsFetching(false);
      }
    };

    fetchArticle();
  }, [article?.id, isAdding]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!formData.title.trim() || !formData.description.trim() || !formData.category) {
        toast.error('Semua field harus diisi!');
        return;
      }

      const selectedCategory = categories.find(cat => cat.id === formData.category);
      const articleData = {
        ...formData,
        icon: selectedCategory.icon,
        updatedAt: new Date().toISOString(),
      };

      if (isAdding) {
        await addDoc(collection(db, 'articles'), {
          ...articleData,
          createdAt: new Date().toISOString(),
        });
        toast.success('Artikel berhasil ditambahkan!');
      } else if (isEditing && article?.id) {
        await updateDoc(doc(db, 'articles', article.id), articleData);
        toast.success('Artikel berhasil diperbarui!');
      }

      onClose();
    } catch (error) {
      console.error('Error:', error);
      toast.error('Gagal menyimpan artikel');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center">
              <i className={`bx ${formData.category ? categories.find(cat => cat.id === formData.category)?.icon : 'bxs-edit'} mr-2 ${formData.category ? categories.find(cat => cat.id === formData.category)?.color : 'text-gray-600'}`}></i>
              {isAdding ? 'Tambah Artikel Baru' : isEditing ? 'Edit Artikel' : 'Detail Artikel'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <i className="bx bx-x text-3xl"></i>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Kategori</label>
              <div className="grid grid-cols-3 gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat.id })}
                    className={`p-4 rounded-xl flex flex-col items-center transition-all ${
                      formData.category === cat.id 
                        ? 'bg-pink-50 border-2 border-pink-500' 
                        : 'border-2 border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <i className={`bx ${cat.icon} text-3xl ${cat.color}`}></i>
                    <span className="mt-2 text-sm font-medium">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Judul</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Deskripsi</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-500"
                rows="6"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Tanggal</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                disabled={isLoading}
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:bg-pink-300 flex items-center"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <i className="bx bx-loader-alt bx-spin mr-2"></i>
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <i className="bx bx-save mr-2"></i>
                    Simpan
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default ArticleModal;
