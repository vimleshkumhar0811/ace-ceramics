import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

// Public Pages
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'

// Corporate Pages
import CompanyProfile from './pages/corporate/CompanyProfile'
import Infrastructure from './pages/corporate/Infrastructure'

// Collection Pages
import BySize from './pages/collection/BySize'
import BySurface from './pages/collection/BySurface'
import BySpace from './pages/collection/BySpace'

// Information Pages
import Certificate from './pages/information/Certificate'
import PackingDetails from './pages/information/PackingDetails'
import TechnicalSpecs from './pages/information/TechnicalSpecs'
import TilesCalculator from './pages/information/TilesCalculator'

// Blog Pages
import Blogs from './pages/Blogs'
import BlogDetail from './pages/BlogDetail'

// Other Pages
import AcrossTheGlobe from './pages/AcrossTheGlobe'
import ECatalogue from './pages/ECatalogue'
import EventsExhibition from './pages/EventsExhibition'
import SocialMedia from './pages/SocialMedia'
import Career from './pages/Career'
import ContactUs from './pages/ContactUs'

// Admin Pages
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import AdminProducts from './pages/admin/Products'
import AdminInquiries from './pages/admin/Inquiries'
import CompanyStats from './pages/admin/CompanyStats'
import Categories from './pages/admin/Categories'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }
  
  return isAuthenticated ? children : <Navigate to="/admin" replace />
}

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      {/* <Route path="/contact" element={<Contact />} /> */}
      
      {/* Corporate Routes */}
      <Route path="/company-profile" element={<CompanyProfile />} />
      <Route path="/infrastructure" element={<Infrastructure />} />
      
      {/* Collection Routes */}
      <Route path="/collection/size/:size" element={<BySize />} />
      <Route path="/collection/surface/:surface" element={<BySurface />} />
      <Route path="/collection/space/:space" element={<BySpace />} />
      
      {/* Information Routes */}
      <Route path="/certificate" element={<Certificate />} />
      <Route path="/packing-details" element={<PackingDetails />} />
      <Route path="/technical-specs" element={<TechnicalSpecs />} />
      <Route path="/tiles-calculator" element={<TilesCalculator />} />
      
      {/* Blog Routes */}
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blog/:id" element={<BlogDetail />} />
      
      {/* Other Routes */}
      <Route path="/across-the-globe" element={<AcrossTheGlobe />} />
      <Route path="/e-catalogue" element={<ECatalogue />} />
      <Route path="/events-exhibition" element={<EventsExhibition />} />
      <Route path="/social-media" element={<SocialMedia />} />
      <Route path="/career" element={<Career />} />
      <Route path="/contact-us" element={<ContactUs />} />
      
      {/* Admin Routes - Hidden */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route 
        path="/admin/dashboard" 
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/products" 
        element={
          <ProtectedRoute>
            <AdminProducts />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/inquiries" 
        element={
          <ProtectedRoute>
            <AdminInquiries />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/company-stats" 
        element={
          <ProtectedRoute>
            <CompanyStats />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/categories" 
        element={
          <ProtectedRoute>
            <Categories />
          </ProtectedRoute>
        } 
      />
      
      {/* 404 Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App