import React from 'react'
import Navbar from"./Components/navbar";
import Header from './Components/Header';
import Page from './Components/page';
import House from './Components/house';
import About from './Components/about';
import Contact from './components/contact';
import Image from './Components/image'
import Footer from './Components/footer';



function App() {
  return (
    <>
      <Navbar/>
      <Header/>
      <Page/>
      <House/>
      <About/>
      <Contact/>
      <Image/>
      <Footer/>
    </>
  );
}

export default App;
