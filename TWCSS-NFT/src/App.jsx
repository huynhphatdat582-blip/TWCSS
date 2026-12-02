import { useEffect, useState } from 'react'
import nftImage from './assets/nft.png'
import './App.css'

export default function App() {
  const [seconds, setSeconds] = useState(12 * 3600 + 3 * 60 + 44)
  useEffect(() => {
    const timer = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000)
    return () => clearInterval(timer)
  }, [])
  const time = [Math.floor(seconds / 3600), Math.floor(seconds % 3600 / 60), seconds % 60]
    .map(n => String(n).padStart(2, '0')).join(' : ')
  return (
    <main className="min-h-screen bg-[#08060b] px-5 py-5 font-sans">
      <section className="mx-auto grid max-w-[940px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map(id => <NFTCard key={id} time={time} onCollect={() => alert(`Bạn đã chọn NFT số ${id} (mô phỏng).`)} />)}
      </section>
    </main>
  )
}

function NFTCard({ time, onCollect }) {
  return (
    <article className="rounded-xl bg-[#151721] p-4 text-white">
      <img src={nftImage} alt="Mutant Ape NFT" className="aspect-square w-full rounded-lg object-cover" />
      <h2 className="mt-4 text-lg font-bold">MutantApeYachtClub</h2>
      <p className="text-sm text-gray-400">Created by <span className="text-[#4561ff]">0xa858d...2ef1</span></p>
      <div className="mt-4 flex justify-between text-xs text-gray-400">
        <div>Current Bid<p className="mt-1 text-sm font-bold text-white">1.0324 ETH</p></div>
        <div className="text-right">Remaining Time<p className="mt-1 text-sm font-bold text-white">{time}</p></div>
      </div>
      <button onClick={onCollect} disabled={time === '00 : 00 : 00'} className="mt-9 w-full rounded-md bg-[#3043ed] py-3 text-sm font-bold transition hover:bg-blue-600 disabled:opacity-50">Collect Now</button>
    </article>
  )
}
