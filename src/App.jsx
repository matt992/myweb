import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Stats from './components/Stats'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import CtaBand from './components/CtaBand'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // 落地時校正捲動：無 hash 且停在頁首附近 → 校正殘留偏移；有 hash → 等內容渲染後跳到目標區塊
  useEffect(() => {
    const { hash } = window.location
    if (!hash) {
      if (window.scrollY > 0 && window.scrollY < 160) {
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      return
    }
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ behavior: 'instant', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div id="top" className="min-h-screen bg-[#F6F1EA] text-[#2E2A26]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#2E2A26] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#F6F1EA]"
      >
        跳至主要內容
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Statement />
        <Stats />
        <Services />
        <HowItWorks />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
