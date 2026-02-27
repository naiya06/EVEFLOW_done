import { db } from '../firebaseConfig';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export const profileService = {
  // Get profile
  getProfile: async (userId) => {
    try {
      if (!userId) {
        throw new Error('User ID is required to fetch profile.');
      }

      const docRef = doc(db, 'profiles', userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        console.warn(`No profile found for user ID: ${userId}`);
        return null;
      }
    } catch (error) {
      console.error('Error fetching profile:', error.message);
      throw new Error('Failed to fetch profile. Please try again later.');
    }
  },

  // Update profile
  updateProfile: async (userId, profileData) => {
    try {
      if (!userId) {
        throw new Error('User ID is required to update profile.');
      }
      if (!profileData || typeof profileData !== 'object') {
        throw new Error('Profile data must be a valid object.');
      }

      const docRef = doc(db, 'profiles', userId);
      await setDoc(
        docRef,
        {
          ...profileData,
          updatedAt: serverTimestamp(), // Use Firestore's server time
        },
        { merge: true } // Merge data instead of overwriting
      );

      console.log(`Profile updated successfully for user ID: ${userId}`);
      return true;
    } catch (error) {
      console.error('Error updating profile:', error.message);
      throw new Error('Failed to update profile. Please try again later.');
    }
  },
};
