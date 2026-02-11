import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const MotionArticle = motion.article

const priorityBadge = {
  High: 'badge-error',
  Medium: 'badge-warning',
  Low: 'badge-success',
}

const statusBadge = {
  Pending: 'badge-neutral',
  'In Progress': 'badge-info',
  Completed: 'badge-success',
}

function TaskCard({ task, onDelete }) {
  return (
    <MotionArticle
      layout
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 250, damping: 18 }}
      className="card border border-base-300 bg-base-100 shadow-md"
    >
      <div className="card-body">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="card-title text-lg">{task.title}</h3>
          <span className={`badge ${priorityBadge[task.priority] ?? 'badge-ghost'}`}>{task.priority}</span>
          <span className={`badge ${statusBadge[task.status] ?? 'badge-ghost'}`}>{task.status}</span>
        </div>

        <p className="line-clamp-2 text-sm text-base-content/80">{task.description}</p>
        <p className="text-xs text-base-content/60">Due: {task.dueDate}</p>

        <div className="card-actions justify-end gap-2">
          <Link to={`/${task.id}`} className="btn btn-sm btn-outline btn-primary">
            View Details
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-error btn-outline"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </MotionArticle>
  )
}

export default TaskCard
