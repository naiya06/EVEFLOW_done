import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyB7JvTpx_d_M0l5avNuKx_FdoCgOAUeNvQ',
  authDomain: 'nayaeveflow.firebaseapp.com',
  projectId: 'nayaeveflow',
  storageBucket: 'nayaeveflow.firebasestorage.app',
  messagingSenderId: '1012259040729',
  appId: '1:1012259040729:web:3dc2afc9488460b9b9bdc8',
  measurementId: "G-XJBDEGSM80"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };