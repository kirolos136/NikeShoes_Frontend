import logo from './logo.svg';
import './App.css';
import Nav from './Components/Nav';
import Home from './Components/Home/Home';
import Products from './Components/Products/Products';
import About from './Components/About/About';
import FeatureCards from './Components/FeatureCards/FeatureCards';
import Testimonials from './Components/Testimonials/Testimonials';
import NewsletterSignup from './Components/SignUp/SignUp';
import ContactUs from './Components/contactUs/ContactUs';



function App() {
  return (
    <div className="App">
      <Nav/>
      <Home/>
      <About/>
      <FeatureCards/>
      <Products/>
      <Testimonials/>
      <NewsletterSignup/>
      <ContactUs/>
    </div>
  );
}

export default App;
