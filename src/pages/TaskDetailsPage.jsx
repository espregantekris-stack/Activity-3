import { Link, useNavigate, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell'
import TaskForm from '../components/TaskForm'
import { useState } from 'react'

function TaskDetailsPage({ getTaskById, updateTask, deleteTask }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)

  const task = getTaskById(id)

  if (!task) {
    return (
      <PageShell>
        <div className="alert alert-warning">
          <span>Task not found. It may have been removed.</span>
        </div>
        <div className="mt-4">
          <Link to="/tasks" className="btn btn-primary btn-sm">
            Back to All Tasks
          </Link>
        </div>
      </PageShell>
    )
  }

  const handleDelete = () => {
    if (!window.confirm('Delete this task permanently?')) return
    deleteTask(task.id)
    navigate('/tasks')
  }

  const handleUpdate = (values) => {
    updateTask(task.id, values)
    setIsEditing(false)
  }

  return (
    <PageShell>
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-3xl font-black tracking-tight">Task Details</h1>
          <div className="flex gap-2">
            <button
              type="button"
              className="btn btn-outline btn-primary btn-sm"
              onClick={() => setIsEditing((prev) => !prev)}
            >
              {isEditing ? 'Close Editor' : 'Edit'}
            </button>
            <button type="button" className="btn btn-outline btn-error btn-sm" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>

        {isEditing ? (
          <TaskForm
            formTitle="Edit Task"
            submitLabel="Save Changes"
            initialValues={task}
            onSubmit={handleUpdate}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <article className="card border border-base-300 bg-base-100 shadow-xl">
            <div className="card-body space-y-4">
              <h2 className="card-title text-2xl">{task.title}</h2>
              <p className="leading-relaxed text-base-content/85">{task.description}</p>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-box bg-base-200 p-3">
                  <p className="text-xs uppercase text-base-content/60">Status</p>
                  <p className="font-semibold">{task.status}</p>
                </div>
                <div className="rounded-box bg-base-200 p-3">
                  <p className="text-xs uppercase text-base-content/60">Priority</p>
                  <p className="font-semibold">{task.priority}</p>
                </div>
                <div className="rounded-box bg-base-200 p-3">
                  <p className="text-xs uppercase text-base-content/60">Due Date</p>
                  <p className="font-semibold">{task.dueDate}</p>
                </div>
                <div className="rounded-box bg-base-200 p-3">
                  <p className="text-xs uppercase text-base-content/60">Updated</p>
                  <p className="font-semibold">{new Date(task.updatedAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </article>
        )}

        <Link to="/tasks" className="btn btn-ghost btn-sm">
          Back to All Tasks
        </Link>
      </section>
    </PageShell>
  )
}

export default TaskDetailsPage
