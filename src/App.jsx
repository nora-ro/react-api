import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Products from './products/products'; 
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
      
        <nav style={{ padding: '20px', background: '#331843' }}>
          <Link to="/" style={{ marginRight: '15px', color: 'white', textDecoration: 'none' }}>Home</Link>
          <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>Shop</Link>
        </nav>

        <Routes>
          <Route path="/" element={<h2 style={{textAlign: 'center', marginTop: '20px'}}>Welcome to Home Page</h2>} />
          <Route path="/products" element={<Products />} />
          <Route path="*" element={<h2 className='black' style={{textAlign: 'center', marginTop: '20px'}}> 404 - Page Not Found </h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
