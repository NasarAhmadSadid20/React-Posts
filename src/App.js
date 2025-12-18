import Header from "./Components/header/Header";
import About from "./Components/About/About";
import Services from "./Components/services/Services"
import Blog from "./Components/blag/Blog";
import Footer from "./Components/footer/Footer";
import "./responsive.css";

function App() {
  return (
    <>
      <Header />
      <About />
      <Services />
      <Blog />
      <Footer /> 
    </>
  );
}

export default App;
