import { Route, Routes } from 'react-router-dom';
import './css/App.css';
import Home from './pages/Home';
import Favorites from './pages/Favorite';
import Try from './pages/Try';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import { MovieProvider } from './contents/MovieContext';
function App() {
  return (
    <>
      <MovieProvider>
        <NavBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />

            <Route path="/try" element={<Try />} />
          </Routes>
        </main>
        <Footer />
      </MovieProvider>
    </>
  );
}

export default App;
