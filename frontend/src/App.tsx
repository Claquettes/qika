import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AccountPage } from './pages/AccountPage'
import { AddWordPage } from './pages/AddWordPage'
import { CategoriesPage } from './pages/CategoriesPage'
import { DictionaryPage } from './pages/DictionaryPage'
import { EditWordPage } from './pages/EditWordPage'
import { LoginPage } from './pages/LoginPage'
import { ReviewPage } from './pages/ReviewPage'
import { SettingsPage } from './pages/SettingsPage'
import { StatsPage } from './pages/StatsPage'
import { WelcomePage } from './pages/WelcomePage'
import { useSettings } from './store/settings'

export default function App() {
  // The key redraws every text in the new language.
  return (
    <Routes key={useSettings().language}>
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
        <Route path="review" element={<ReviewPage />} />
        <Route element={<DictionaryPage />}>
          <Route path="dictionary" element={null} />
          <Route path="words/new" element={<AddWordPage />} />
          <Route path="words/:id/edit" element={<EditWordPage />} />
        </Route>
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
