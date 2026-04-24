import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AddWordPage } from './pages/AddWordPage'
import { CasinoGamePage } from './pages/CasinoGamePage'
import { CasinoHubPage } from './pages/CasinoHubPage'
import { CategoriesPage } from './pages/CategoriesPage'
import { DashboardPage } from './pages/DashboardPage'
import { DictionaryPage } from './pages/DictionaryPage'
import { EditWordPage } from './pages/EditWordPage'
import { LoginPage } from './pages/LoginPage'
import { ReviewPage } from './pages/ReviewPage'
import { StatsPage } from './pages/StatsPage'
import { WelcomePage } from './pages/WelcomePage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/welcome" replace />} />
        <Route path="welcome" element={<WelcomePage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="dictionary" element={<DictionaryPage />} />
        <Route path="words/new" element={<AddWordPage />} />
        <Route path="words/:id/edit" element={<EditWordPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="review" element={<ReviewPage />} />
        <Route path="casino" element={<CasinoHubPage />} />
        <Route path="casino/roulette" element={<CasinoGamePage game="ROULETTE" />} />
        <Route path="casino/blackjack" element={<CasinoGamePage game="BLACKJACK" />} />
        <Route path="casino/plinko" element={<CasinoGamePage game="PLINKO" />} />
        <Route path="casino/slots" element={<CasinoGamePage game="SLOTS" />} />
        <Route path="stats" element={<StatsPage />} />
      </Route>
    </Routes>
  )
}
