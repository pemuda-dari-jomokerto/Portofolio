
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './css/NotFound.css';

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="not-found-page">
        <div className="container">
          <span className="not-found-label">
            ERROR 404
          </span>

          <h1>
            Lost in
            <br />
            <span>the digital space.</span>
          </h1>

          <p>
            The page you're looking for doesn't exist or may
            have been moved to another destination.
          </p>

          <Link to="/" className="not-found-button">
            <ArrowLeft size={18} />
            Back to Homepage
            <ArrowUpRight size={16} />
          </Link>

          <div className="not-found-decoration">404</div>
        </div>
      </main>

      <Footer />
    </>
  );
}
