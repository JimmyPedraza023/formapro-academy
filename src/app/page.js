'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import KPICards from '@/components/KPICards'
import PaymentsTable from '@/components/PaymentsTable'
import PaymentsChart from '@/components/PaymentsChart'
import SearchFilter from '@/components/SearchFilter'

export default function Home() {
  const [pagos, setPagos] = useState([])
  const [pagosFiltrados, setPagosFiltrados] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPagos = async () => {
      const { data, error } = await supabase
        .from('pagos')
        .select('*')
        .order('fecha', { ascending: true })

      if (error) console.error(error)
      else {
        setPagos(data)
        setPagosFiltrados(data)
      }
      setLoading(false)
    }

    fetchPagos()
  }, [])

  if (loading) return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(31,38,135,0.1)]">
        <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-brand-600 font-medium">Cargando datos...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen pb-12 pt-6 px-4 sm:px-6 lg:px-8">
      <main className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/30 pb-6 mb-8 mt-2">
          <div>
            <h2 className="text-sm font-semibold text-brand-600 uppercase tracking-widest mb-1">Resumen General</h2>
            <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight drop-shadow-sm">
              FormaPro Academy
            </h1>
          </div>
          <p className="text-slate-600 font-medium mt-4 md:mt-0 bg-white/30 px-4 py-2 rounded-full backdrop-blur-md border border-white/40 shadow-sm text-sm">
            {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8">
          {/* Top Level KPIs */}
          <section>
            <KPICards pagos={pagos} />
          </section>

          {/* Filters & Chart */}
          <section className="bg-white/20 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-[0_8px_32px_rgba(14,165,233,0.05)]">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold tracking-tight text-slate-800">Análisis de Pagos</h3>
            </div>
            <div className="mb-8">
              <SearchFilter pagos={pagos} onFilter={setPagosFiltrados} />
            </div>
            
            <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 border border-white/50 shadow-inner">
              <PaymentsChart pagos={pagosFiltrados} />
            </div>
          </section>

          {/* Table */}
          <section className="bg-white/20 backdrop-blur-xl border border-white/40 rounded-3xl p-6 shadow-[0_8px_32px_rgba(14,165,233,0.05)] overflow-hidden">
            <div className="mb-6 flex items-center justify-between px-2">
              <h3 className="text-xl font-bold tracking-tight text-slate-800">Transacciones Recientes</h3>
              <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full border border-brand-200">
                {pagosFiltrados.length} registros
              </span>
            </div>
            <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-white/50 shadow-inner overflow-hidden">
              <PaymentsTable pagos={pagosFiltrados} />
            </div>
          </section>
        </div>

      </main>
    </div>
  )
}