import { AnimatePresence } from 'framer-motion'
import PageShell from '../components/PageShell'
import TaskCard from '../components/TaskCard'

function AllTasksPage({ tasks, deleteTask }) {
  return (
    <PageShell>
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-black tracking-tight">All Tasks</h1>
          <span className="badge badge-primary badge-lg">{tasks.length}</span>
        </div>

        {tasks.length === 0 ? (
          <div className="alert border border-base-300 bg-base-100 shadow">
            <span>No tasks saved in Local Storage yet.</span>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence>
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} onDelete={deleteTask} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>
    </PageShell>
  )
}

export default AllTasksPage
