import React from "react";
import Navbar from "./components/navbar.jsx";
import Home from "./components/home.jsx";
import About from "./components/about.jsx";
import Porfolio from "./components/portfolio.jsx";
import Experince from "./components/experince.jsx";
import Footer from "./components/footer.jsx";
import Contact from "./components/contact.jsx";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <>
      <div>
        <Navbar />
        <Home />
        <About />
        <Porfolio />
        <Experince />
        <Contact />
        <Footer />
      </div>
      <Toaster />
    </>
  );
}

export default App;
