// Di bagian imports, tambahkan:
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Saya = () => {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    birthDate: '',
    address: '',
    profileImage: null,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const docRef = doc(db, 'profiles', 'your-profile-id'); // Ganti dengan ID dinamis jika ada
      const docSnap = await getDoc(docRef);
   
      if (docSnap.exists()) {
        setProfile(docSnap.data());
      } else {
        toast.error('Gagal memuat data profil');
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Terjadi kesalahan saat memuat data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (!profile.name || !profile.age || !profile.birthDate || !profile.address) {
        toast.warning('Semua field harus diisi');
        return;
      }

      if (isNaN(profile.age) || profile.age <= 0) {
        toast.warning('Usia harus berupa angka positif');
        return;
      }

      const docRef = doc(db, 'profiles', 'your-profile-id');
      await setDoc(
        docRef,
        {
          ...profile,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setIsEditing(false);
      toast.success('Profil berhasil diperbarui');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Terjadi kesalahan saat memperbarui profil');
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    console.log(file);
    if (file) {
      if (file.size > 5000000) {
        toast.warning('Ukuran gambar terlalu besar (max 5MB)');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto p-4 pt-20">
        <ToastContainer position="top-right" autoClose={3000} />
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-3xl font-bold text-pink-600 text-center mb-8">Profil Saya</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <div className="relative">
                <div className="aspect-square w-full rounded-lg overflow-hidden border-4 border-pink-500">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100">
                      <i className="bx bxs-user text-4xl text-gray-500"></i>
                    </div>
                  )}
                  {isEditing && (
                    <label className="absolute bottom-3 right-3 bg-pink-500 text-white p-2 rounded-full cursor-pointer hover:bg-pink-600">
                      <i className="bx bxs-camera text-xl"></i>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    placeholder="Nama"
                    className="w-full p-3 border-2 border-pink-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                  />
                  <input
                    type="number"
                    value={profile.age}
                    onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                    placeholder="Usia"
                    className="w-full p-3 border-2 border-pink-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                  />
                  <input
                    type="date"
                    value={profile.birthDate}
                    onChange={(e) => setProfile({ ...profile, birthDate: e.target.value })}
                    className="w-full p-3 border-2 border-pink-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                  />
                  <textarea
                    value={profile.address}
                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    placeholder="Alamat"
                    className="w-full p-3 border-2 border-pink-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                    rows="3"
                  />
                </div>
              ) : (
                <div className="space-y-4 bg-pink-50 p-6 rounded-xl">
                  <p><strong>Nama:</strong> {profile.name || 'Belum diisi'}</p>
                  <p><strong>Usia:</strong> {profile.age ? `${profile.age} tahun` : 'Belum diisi'}</p>
                  <p><strong>Tanggal Lahir:</strong> {profile.birthDate || 'Belum diisi'}</p>
                  <p><strong>Alamat:</strong> {profile.address || 'Belum diisi'}</p>
                </div>
              )}

              <div className="mt-6 flex justify-end space-x-3">
                {isEditing ? (
                  <>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                    >
                      Batal
                    </button>
                    <button
                      onClick={handleSave}
                      className={`px-6 py-2 text-white rounded-lg ${
                        isSaving ? 'bg-gray-400 cursor-not-allowed' : 'bg-pink-500 hover:bg-pink-600'
                      }`}
                      disabled={isSaving}
                    >
                      {isSaving ? 'Menyimpan...' : 'Simpan'}
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
                  >
                    Edit Profil
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Saya;
