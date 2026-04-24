import { Link } from 'react-router-dom'

export function WelcomePage() {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-2 text-2xl font-semibold">Welcome - Train First</h2>
      <p className="mb-4 text-slate-600">
        Start with French -&gt; Chinese revision to earn casino chips. Then use chips in mini-games to win dollars.
      </p>
      <div className="flex gap-3">
        <Link to="/review" className="rounded bg-emerald-600 px-4 py-2 text-white">
          Start Training
        </Link>
        <Link to="/casino" className="rounded bg-slate-800 px-4 py-2 text-white">
          Go To Casino
        </Link>
      </div>
    </div>
  )
}
