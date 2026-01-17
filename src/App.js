import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Header from "./common/Header";
import BestSeller from "./components/BestSeller" 
import Home from "./pages/Home";
import Features from "./pages/Features";
import Contact from './pages/Contact';
import Footer from './common/Footer';
import ContactUs from './components/ContactUs';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';


const App = () => {
  return (
    <Router>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginForm />} /> 
          <Route path="/register" element={<RegisterForm />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;


