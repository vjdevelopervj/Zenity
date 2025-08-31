import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { SearchProvider } from './context/SearchContext';
import Navbar from './components/Navbar'
import './App.css'
import 'boxicons/css/boxicons.min.css';
import Beranda from './components/Beranda';
import DaftarAnime from './components/DaftarAnime';
import AnimeTerbaru from './components/AnimeTerbaru';
import Batch from './components/Batch';

function App() {

  return (
    <SearchProvider>
      <Router>
        <div>
          <Navbar />
          <main>
            <Routes>
              <Route path='/' element={<Beranda />} />
              <Route path='/daftar' element={<DaftarAnime />} />
              <Route path='/anime-terbaru' element={<AnimeTerbaru />} />
              <Route path='/batch' element={<Batch />} />
            </Routes>
          </main>
        </div>
      </Router>
    </SearchProvider>
  )
}

export default App
