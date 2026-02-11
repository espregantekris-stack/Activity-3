import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import TaskForm from '../components/TaskForm'

function HomePage({ createTask, tasks }) {
  const recentTasks = tasks.slice(0, 3)

  return (
    <PageShell>
      <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <TaskForm
          formTitle="Create New Task"
          submitLabel="Add Task"
          onSubmit={createTask}
        />

        <aside className="card border border-base-300 bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title text-2xl">Quick Preview</h2>
            <p className="text-sm text-base-content/70">
              Recently updated tasks. Click one to open full details.
            </p>

            {recentTasks.length === 0 ? (
              <div className="alert">
                <span>No tasks yet. Create your first one.</span>
              </div>
            ) : (
              <ul className="grid grid-cols-2 gap-2 rounded-box bg-base-200/70 p-2 [direction:rtl]">
                {recentTasks.map((task) => (
                  <li key={task.id} className="[direction:ltr]">
                    <Link to={`/${task.id}`} className="btn btn-ghost btn-sm w-full justify-start">
                      {task.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <div className="card-actions justify-end">
              <Link to="/tasks" className="btn btn-outline btn-primary btn-sm">
                View All Tasks
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </PageShell>
  )
}

export default HomePage
