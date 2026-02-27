import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './App.css';
import Today from './Pages/Today';
import Saya from './Pages/Saya';
import Catatan from './Pages/Catatan';
import Footer from './components/Footer';

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center p-4">
          <h1>Something went wrong.</h1>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-pink-500 text-white rounded"
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  return (
    <ErrorBoundary>
      <Router>
        <div className="text-center">
          <ToastContainer position="top-right" autoClose={3000} />
          <Routes>
            <Route path="/" element={<Today />} />
            <Route path="/catatan" element={<Catatan />} />
            <Route path="/saya" element={<Saya />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ErrorBoundary>
  );
};

export default App;
