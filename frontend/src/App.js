import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Starfield from './components/Starfield';
import Hero from './components/Hero';
import About from './components/About';
import Archive from './components/Archive';
import Mixes from './components/Mixes';
import Words from './components/Words';
import Book from './components/Book';
import Footer from './components/Footer';

const Home = () => (
  <div className="App relative">
    <Starfield />
    <div className="noise" />
    <Header />
    <Hero />
    <About />
    <Archive />
    <Mixes />
    <Words />
    <Book />
    <Footer />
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
