import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'

function NotFoundPage() {
  return (
    <PageShell>
      <div className="hero rounded-box border border-base-300 bg-base-100 py-16 shadow-lg">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-black">404</h1>
            <p className="py-6">This page does not exist.</p>
            <Link to="/" className="btn btn-primary">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  )
}

export default NotFoundPage
