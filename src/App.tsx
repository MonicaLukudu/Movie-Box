import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar';
import Home from './Pages/Home';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex bg-black min-h-screen text-white">
        <Navbar />
        <main className="flex-1 ml-64 p-8">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}