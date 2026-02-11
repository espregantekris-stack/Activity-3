import { useMemo, useState } from 'react'

const defaultValues = {
  title: '',
  description: '',
  status: 'Pending',
  priority: 'Medium',
  dueDate: '',
}

function TaskForm({
  formTitle,
  submitLabel,
  initialValues = defaultValues,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState({ ...defaultValues, ...initialValues })
  const [errors, setErrors] = useState({})

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!values.title.trim()) {
      nextErrors.title = 'Title is required.'
    } else if (values.title.trim().length < 3) {
      nextErrors.title = 'Title must be at least 3 characters.'
    }

    if (!values.description.trim()) {
      nextErrors.description = 'Description is required.'
    } else if (values.description.trim().length < 8) {
      nextErrors.description = 'Description must be at least 8 characters.'
    }

    if (!values.dueDate) {
      nextErrors.dueDate = 'Due date is required.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      status: values.status,
      priority: values.priority,
      dueDate: values.dueDate,
    })

    if (!initialValues.id) {
      setValues(defaultValues)
      setErrors({})
    }
  }

  return (
    <section className="card border border-base-300 bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl">{formTitle}</h2>
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Title</legend>
            <input
              type="text"
              name="title"
              className={`input input-bordered w-full ${errors.title ? 'input-error' : ''}`}
              value={values.title}
              onChange={handleChange}
              placeholder="Task title"
            />
            {errors.title && <p className="text-error text-xs">{errors.title}</p>}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Description</legend>
            <textarea
              name="description"
              className={`textarea textarea-bordered min-h-28 w-full ${errors.description ? 'textarea-error' : ''}`}
              value={values.description}
              onChange={handleChange}
              placeholder="Describe the task"
            />
            {errors.description && <p className="text-error text-xs">{errors.description}</p>}
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-3">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Status</legend>
              <select
                name="status"
                className="select select-bordered w-full"
                value={values.status}
                onChange={handleChange}
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Priority</legend>
              <select
                name="priority"
                className="select select-bordered w-full"
                value={values.priority}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Due Date</legend>
              <input
                type="date"
                name="dueDate"
                min={minDate}
                className={`input input-bordered w-full ${errors.dueDate ? 'input-error' : ''}`}
                value={values.dueDate}
                onChange={handleChange}
              />
              {errors.dueDate && <p className="text-error text-xs">{errors.dueDate}</p>}
            </fieldset>
          </div>

          <div className="card-actions justify-end gap-2">
            {onCancel && (
              <button type="button" onClick={onCancel} className="btn btn-ghost">
                Cancel
              </button>
            )}
            <button type="submit" className="btn btn-primary">
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default TaskForm
