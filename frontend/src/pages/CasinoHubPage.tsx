import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'

export function CasinoHubPage() {
  const [wallet, setWallet] = useState<any>()
  const [transactions, setTransactions] = useState<any[]>([])

  useEffect(() => {
    api.get('/casino/wallet').then((r) => setWallet(r.data))
    api.get('/casino/transactions').then((r) => setTransactions(r.data))
  }, [])

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white p-4 shadow">
        <h2 className="text-xl font-semibold">Casino Hub</h2>
        <p>Chips: {wallet?.chipsBalance ?? 0}</p>
        <p>Dollars: {wallet?.dollarsBalance?.toFixed?.(2) ?? 0}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          ['Roulette', '/casino/roulette'],
          ['Blackjack', '/casino/blackjack'],
          ['Plinko', '/casino/plinko'],
          ['Slots', '/casino/slots'],
        ].map(([label, href]) => (
          <Link key={href} className="rounded-xl bg-white p-4 shadow" to={href}>
            {label}
          </Link>
        ))}
      </div>
      <div className="rounded-xl bg-white p-4 shadow">
        <h3 className="mb-2 font-semibold">Recent Transactions</h3>
        <div className="space-y-1 text-sm">
          {transactions.map((tx) => (
            <p key={tx.id}>
              {tx.type} | chips: {tx.chipsAmount} | dollars: {tx.dollarsAmount}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
