import Header from './Components/Organisam/Header/';
import Footer from './Components/Organisam/Footer';
import './App.css';
import Home from './Pages/Home';

function App() {
  return (
    <>
      <div className="app-container">
        <Header />
        <main className='content'>
          <Home/>

        </main>
        
        <Footer />
      </div>
    </>
  );
}

export default App;
