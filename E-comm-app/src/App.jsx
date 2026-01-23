import Header from './Components/Organisam/Header/';
import Footer from './Components/Organisam/Footer';
import './App.css';
import Home from './Pages/Home';
import { Button } from 'react-bootstrap';
import HeroSection from './Components/Organisam/HeroSection';

function App() {
  return (
    <>
      <div className="app-container">
        <Header />
        <main className='content'>
          <Button/>
          <Home/>
          

        </main>
        
        <Footer />
      </div>
    </>
  );
}

export default App;
