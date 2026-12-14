import { BrowserRouter, Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Players from './pages/Players';
import Ballparks from './pages/Ballparks';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
        <Navbar />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/players" element={<Players />} />
            <Route path="/ballparks" element={<Ballparks />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
