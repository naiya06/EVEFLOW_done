import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { motion } from 'framer-motion';
import './catatan.css';
import Header from '../components/Header';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { db } from '../firebaseConfig';
import { collection, doc, getDocs, setDoc, updateDoc, query } from 'firebase/firestore';

const Catatan = () => {
  const [selectedDates, setSelectedDates] = useState([]);
  const [mood, setMood] = useState('');
  const [periodLogs, setPeriodLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const moods = [
    { emoji: '😊', label: 'Senang', icon: 'bx-smile' },
    { emoji: '😐', label: 'Biasa', icon: 'bx-meh' },
    { emoji: '😢', label: 'Sedih', icon: 'bx-sad' },
    { emoji: '😡', label: 'Marah', icon: 'bx-angry' },
    { emoji: '🤒', label: 'Sakit', icon: 'bx-plus-medical' }
  ];

  useEffect(() => {
    fetchPeriodLogs();
  }, []);

  const fetchPeriodLogs = async () => {
    try {
      setIsLoading(true);
      const q = query(collection(db, 'periodLogs'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPeriodLogs(data);
      const logDates = data.map(log => new Date(log.date).toDateString());
      setSelectedDates(logDates);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Gagal memuat data catatan');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDateClick = (selectedDate) => {
    const dateString = selectedDate.toDateString();
    if (selectedDates.includes(dateString)) {
      setSelectedDates(selectedDates.filter(date => date !== dateString));
    } else {
      setSelectedDates([...selectedDates, dateString]);
    }
  };

  const handleMoodSelect = async (selectedMood) => {
    try {
      setMood(selectedMood.emoji);
      const newLog = {
        date: selectedDates.map(date => new Date(date).toISOString().split('T')[0]),
        mood: selectedMood.emoji,
        symptoms: [],
        notes: ''
      };

      const existingLogs = periodLogs.filter(log => selectedDates.includes(new Date(log.date).toDateString()));

      for (const log of existingLogs) {
        const docRef = doc(db, 'periodLogs', log.id);
        await updateDoc(docRef, { mood: selectedMood.emoji });
      }

      const newDates = selectedDates.filter(date => !existingLogs.some(log => new Date(log.date).toDateString() === date));
      for (const date of newDates) {
        const docRef = doc(collection(db, 'periodLogs'));
        await setDoc(docRef, { ...newLog, date: new Date(date).toISOString().split('T')[0] });
      }

      toast.success('Mood berhasil disimpan');
      fetchPeriodLogs();
    } catch (error) {
      console.error('Error:', error);
      toast.error('Gagal menyimpan mood');
    }
  };

  const tileClassName = ({ date }) => {
    const dateString = date.toDateString();
    const classes = [];

    if (selectedDates.includes(dateString)) {
      classes.push('bg-pink-300 text-white hover:bg-pink-400');
    }
    if (dateString === new Date().toDateString()) {
      classes.push('bg-pink-500 text-white font-bold');
    }

    return classes.join(' ');
  };

  return (
    <>
      <Header />
      {isLoading ? (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-pink-500"></div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 pt-20 space-y-8 bg-gradient-to-b from-pink-50 to-white min-h-screen"
        >
          <ToastContainer position="top-right" autoClose={3000} />

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-bold text-pink-600 flex items-center justify-center space-x-2"
          >
            <i className="bx bxs-book-heart text-4xl"></i>
            <span>Catatan Harian</span>
          </motion.h2>

          <div className="max-w-4xl mx-auto">
            {/* Calendar Section */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-xl shadow-lg p-6 mb-8"
            >
              <Calendar
                onClickDay={handleDateClick}
                value={new Date()}
                tileClassName={tileClassName}
                className="mx-auto rounded-lg border-none"
              />
            </motion.div>

            {/* Mood Selection Section */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-semibold text-pink-600 mb-6 flex items-center">
                <i className="bx bxs-heart-circle mr-2"></i>
                Mood Hari Ini: {selectedDates.length > 0 ? selectedDates.map(date => new Date(date).toLocaleDateString('id-ID', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })).join(', ') : 'Pilih tanggal'}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {moods.map((moodItem, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 bg-white rounded-xl shadow-md cursor-pointer 
                      ${mood === moodItem.emoji ? 'ring-2 ring-pink-500 bg-pink-50' : 'hover:bg-pink-50'}
                      transition-all duration-300`}
                    onClick={() => handleMoodSelect(moodItem)}
                  >
                    <div className="flex flex-col items-center space-y-2">
                      <span className="text-3xl">{moodItem.emoji}</span>
                      <span className="text-sm text-gray-600">{moodItem.label}</span>
                      <i className={`bx ${moodItem.icon} text-pink-500 text-xl`}></i>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Catatan;
