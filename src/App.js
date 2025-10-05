import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  return (
   <div className='App'>
   <Navbar />
   <Home />
   <Services />
   <Contact />

   </div>
  );
}

export default App;
