import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Starfield from './components/Starfield';
import Hero from './components/Hero';

const Home = () => (
  <div className="App relative">
    <Starfield />
    <div className="noise" />
    <Header />
    <Hero />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
