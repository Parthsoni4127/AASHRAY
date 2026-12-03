import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { Suspense, lazy } from 'react'
import LoadingScreen from './components/ui/LoadingScreen'
import FloatingArchitectAssistant from './components/assistant/FloatingArchitectAssistant'

// Lazy loaded pages
const LandingPage = lazy(() => import('./pages/LandingPage'))
const SignInPage = lazy(() => import('./pages/auth/SignInPage'))
const SignUpPage = lazy(() => import('./pages/auth/SignUpPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const DashboardLayout = lazy(() => import('./layouts/DashboardLayout'))
const DashboardOverview = lazy(() => import('./pages/dashboard/DashboardOverview'))
const MyProjects = lazy(() => import('./pages/dashboard/MyProjects'))
const AIStudio = lazy(() => import('./pages/dashboard/AIStudio'))
const InteriorStudio = lazy(() => import('./pages/dashboard/InteriorStudio'))
const ExteriorStudio = lazy(() => import('./pages/dashboard/ExteriorStudio'))
const VastuAssistant = lazy(() => import('./pages/dashboard/VastuAssistant'))
const GardenDesigner = lazy(() => import('./pages/dashboard/GardenDesigner'))
const AIArchitect = lazy(() => import('./pages/dashboard/AIArchitect'))
const SavedDesigns = lazy(() => import('./pages/dashboard/SavedDesigns'))
const Settings = lazy(() => import('./pages/dashboard/Settings'))
const ArchitectureViewer = lazy(() => import('./pages/dashboard/ArchitectureViewer'))

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isConfigured } = useAuth()
  if (loading) return <LoadingScreen />
  // In dev mode (Supabase not configured), allow access
  if (!isConfigured) return <>{children}</>
  if (!user) return <Navigate to="/signin" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<DashboardOverview />} />
          <Route path="projects" element={<MyProjects />} />
          <Route path="ai-studio" element={<AIStudio />} />
          <Route path="interior" element={<InteriorStudio />} />
          <Route path="exterior" element={<ExteriorStudio />} />
          <Route path="vastu" element={<VastuAssistant />} />
          <Route path="garden" element={<GardenDesigner />} />
          <Route path="ai-architect" element={<AIArchitect />} />
          <Route path="saved" element={<SavedDesigns />} />
          <Route path="settings" element={<Settings />} />
          <Route path="viewer" element={<ArchitectureViewer />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FloatingArchitectAssistant />
    </Suspense>
  )
}
