import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import NavBar from './components/NavBar'
import { useTasks } from './hooks/useTasks'
import AllTasksPage from './pages/AllTasksPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import TaskDetailsPage from './pages/TaskDetailsPage'

function App() {
  const taskApi = useTasks()
  const location = useLocation()

  return (
    <div data-theme="business" className="min-h-screen bg-base-200 text-base-content">
      <NavBar totalTasks={taskApi.tasks.length} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage {...taskApi} />} />
          <Route path="/tasks" element={<AllTasksPage {...taskApi} />} />
          <Route path="/:id" element={<TaskDetailsPage {...taskApi} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
