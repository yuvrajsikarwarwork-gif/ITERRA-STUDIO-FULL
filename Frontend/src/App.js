import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import AdminPanel from './Pages/AdminPanel';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Main Website Route */}
        <Route path="/" element={<Home />} />
        
        {/* Secret Admin Portal Route */}
        <Route path="/admin-secret-portal" element={<AdminPanel />} />
      </Routes>
    </Router>
  );
};

export default App;