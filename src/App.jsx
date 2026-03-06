import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import Navbar from './components/Navbar.jsx'
import EnquiryModal from './components/EnquiryModal.jsx'

const HomePage = lazy(() => import('./pages/Home.jsx'))
const AboutPage = lazy(() => import('./pages/About.jsx'))
const ServicesPage = lazy(() => import('./pages/Services.jsx'))
const ProcessPage = lazy(() => import('./pages/Process.jsx'))
const ContactPage = lazy(() => import('./pages/Contact.jsx'))

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return null
}

export default function App() {
  const location = useLocation()
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-primary-dark font-body text-text-secondary">
      <ScrollToTop />
      <Navbar onOpenEnquiry={() => setIsEnquiryOpen(true)} />

      <Suspense fallback={<LoadingScreen />}>
        <main className="relative z-10">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </Suspense>

      <Footer />
      <FloatingButtons />
      <EnquiryModal open={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />
    </div>
  )
}
