import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './components/Index';
import Store from './components/Store';
import Library from './components/Library';
import Community from './components/Community';
import Support from './components/Support';
import Login from './components/Login';
import BestSellers from './components/Best-sellers';
import NewReleases from './components/New-releases';
import Deals from './components/Deals';
import Help from './components/Help';
import Contact from './components/Contact';
import Refunds from './components/Refunds';
import Status from './components/Status';
import About from './components/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/store" element={<Store />} />
        <Route path="/library" element={<Library />} />
        <Route path="/community" element={<Community />} />
        <Route path="/support" element={<Support />} />
        <Route path="/login" element={<Login />} />
        <Route path="/best-sellers" element={<BestSellers />} />
        <Route path="/new-releases" element={<NewReleases />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/help" element={<Help />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/refunds" element={<Refunds />} />
        <Route path="/status" element={<Status />} />
        <Route path="/about" element={<About />} />
        {/* Add more routes here as needed */}
      </Routes>
    </Router>
  );
}

export default App;
