import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar';
import Home from './Pages/Home';


export default function App() {
  return (
    <BrowserRouter>
      <div className="flex bg-black min-h-screen text-white">
        <Navbar />
        <main className="main-container flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}