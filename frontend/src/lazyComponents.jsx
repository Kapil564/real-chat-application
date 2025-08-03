import { lazy } from 'react'

// Lazy load all page components
export const HomePage = lazy(() => import('./pages/HomePage'))
export const LoginPage = lazy(() => import('./pages/LoginPage'))
export const SignUpPage = lazy(() => import('./pages/SignUpPage'))
export const SettingPage = lazy(() => import('./pages/SettingPage'))
export const ProfilePage = lazy(() => import('./pages/ProfilePage'))

// Loading component