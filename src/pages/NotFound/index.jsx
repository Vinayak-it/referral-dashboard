import { Link } from 'react-router-dom'

import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

import './index.css'

const NotFound = () => (
  <>
    <Navbar />

    <div className="not-found-container">
      <h1>404</h1>

      <p>Page not found</p>

      <Link to="/" className="back-button">
        Back to dashboard
      </Link>
    </div>

    <Footer />
  </>
)

export default NotFound