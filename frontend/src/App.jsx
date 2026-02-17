import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'

import Header from './components/common/Header'
import PrivateRoute from './components/common/PrivateRoute'
import DashboardLayout from './components/layout/DashboardLayout'

import Home from './pages/Home'
import Login from './pages/auth/Login'
import LoginOptions from './pages/auth/LoginOptions'
import BuilderRegister from './pages/auth/BuilderRegister'
import UserRegister from './pages/auth/UserRegister'

import Properties from './pages/marketplace/Properties'   // ✅ FIXED PATH
import Reviews from './pages/Reviews'
import HowItWorks from './pages/HowItWorks'
import Platform from './pages/Platform'

import BuilderDashboard from './pages/builder/BuilderDashboard'
import BuilderProperties from './pages/builder/BuilderProperties'
import CreateListing from './pages/builder/CreateListing'
import UserDashboard from './pages/UserDashboard'

function App() {
  const location = useLocation()

  const shouldHideHeader =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/builder') ||
    location.pathname.startsWith('/login') ||
    location.pathname.startsWith('/register')

  return (
    <>
      {!shouldHideHeader && <Header />}

      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginOptions />} />
        <Route path="/login/:userType" element={<Login />} />
        <Route path="/register/user" element={<UserRegister />} />
        <Route path="/register/builder" element={<BuilderRegister />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/platform" element={<Platform />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/how-it-works" element={<HowItWorks />} />

        {/* USER DASHBOARD */}
        <Route element={<PrivateRoute role="user" />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<UserDashboard />} />
          </Route>
        </Route>

        {/* BUILDER DASHBOARD */}
        <Route element={<PrivateRoute role="builder" />}>
          <Route element={<DashboardLayout />}>
            <Route path="/builder/dashboard" element={<BuilderDashboard />} />
            <Route path="/builder/properties" element={<BuilderProperties />} />
            <Route path="/builder/create" element={<CreateListing />} />
          </Route>
        </Route>

      </Routes>
    </>
  )
}


export default App


