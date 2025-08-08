"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    if (isAuthenticated) {
      router.push("/dashboard")
    } else {
      router.push("/login")
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f5f1eb' }}>
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at center, #d97706 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />
      <div className="relative z-10 text-center bg-white/95 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-amber-200/50">
        <h1 className="text-2xl font-bold text-amber-900">Cargando...</h1>
      </div>
    </div>
  )
}
