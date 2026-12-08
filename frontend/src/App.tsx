
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import PortfolioDetail from './pages/PortfolioDetail';
import NotFound from './pages/NotFound';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
