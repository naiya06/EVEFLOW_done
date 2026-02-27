import { db } from '../firebaseConfig';
import { collection, getDocs, doc, setDoc, updateDoc, query, where } from 'firebase/firestore';

export const periodService = {
  // Get all period logs
  getAllLogs: async () => {
    try {
      const q = query(collection(db, 'periodLogs'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error('Error fetching logs:', error);
      throw error;
    }
  },

  // Add or update period log
  saveLog: async (date, mood) => {
    try {
      const logRef = doc(collection(db, 'periodLogs'));
      await setDoc(logRef, {
        date,
        mood,
        createdAt: new Date().toISOString()
      });
      return true;
    } catch (error) {
      console.error('Error saving log:', error);
      throw error;
    }
  },

  // Update existing log
  updateLog: async (id, data) => {
    try {
      const docRef = doc(db, 'periodLogs', id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: new Date().toISOString()
      });
      return true;
    } catch (error) {
      console.error('Error updating log:', error);
      throw error;
    }
  }
}; 