import api from '../config/api';

import { 
  addDoc,
  collection,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

import { db } from "../firebaseConfig";

export const articleService = {
  getAllArticles: async () => {
    try {
      const response = await api.get('/articles');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getArticle: async (id) => {
    try {
      const response = await api.get(`/articles/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Add new article with icon
  addArticle: async (articleData) => {
    try {
      const docRef = await addDoc(collection(db, 'articles'), {
        ...articleData,
        icon: articleData.category === 'kesehatan' ? 'bxs-heart-circle' :
              articleData.category === 'nutrisi' ? 'bxs-food-menu' : 'bxs-bulb',
        createdAt: new Date().toISOString()
      });
      return { id: docRef.id, ...articleData };
    } catch (error) {
      console.error('Error adding article:', error);
      throw error;
    }
  },

  // Update article
  updateArticle: async (id, articleData) => {
    try {
      const docRef = doc(db, 'articles', id);
      await updateDoc(docRef, {
        ...articleData,
        updatedAt: new Date().toISOString()
      });
      return { id, ...articleData };
    } catch (error) {
      console.error('Error updating article:', error);
      throw error;
    }
  },

  // Delete article
  deleteArticle: async (id) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
      return true;
    } catch (error) {
      console.error('Error deleting article:', error);
      throw error;
    }
  }
}; 