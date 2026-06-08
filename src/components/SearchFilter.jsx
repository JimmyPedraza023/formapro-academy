'use client'
import { useState, useEffect } from 'react'

export default function SearchFilter({ pagos, onFilter }) {
    const [busqueda, setBusqueda] = useState('')
    const [estado, setEstado] = useState('todos')

    useEffect(() => {
        let resultado = pagos

        if (busqueda) {
            resultado = resultado.filter(p =>
                p.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
                p.curso?.toLowerCase().includes(busqueda.toLowerCase())
            )
        }

        if (estado !== 'todos') {
            resultado = resultado.filter(p => p.estado === estado)
        }

        onFilter(resultado)
    }, [busqueda, estado, pagos])

    const exportCSV = () => {
        const headers = ['id_pago', 'nombre', 'curso', 'importe', 'moneda', 'estado', 'fecha']
        const rows = pagos.map(p => headers.map(h => p[h]).join(','))
        const csv = [headers.join(','), ...rows].join('\n')
        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'pagos.csv'
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-2">
            <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-brand-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Buscar por nombre o curso..."
                    value={busqueda}
                    onChange={e => setBusqueda(e.target.value)}
                    className="w-full bg-white/40 backdrop-blur-md border border-white/50 rounded-xl pl-10 pr-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/60 transition-all text-sm shadow-sm"
                />
            </div>
            <select
                value={estado}
                onChange={e => setEstado(e.target.value)}
                className="bg-white/40 backdrop-blur-md border border-white/50 rounded-xl px-4 py-2.5 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/60 transition-all shadow-sm appearance-none cursor-pointer"
            >
                <option value="todos">Todos los estados</option>
                <option value="completed">Completados</option>
                <option value="refunded">Reembolsados</option>
            </select>
            <button
                onClick={exportCSV}
                className="group relative overflow-hidden bg-brand-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:shadow-[0_0_25px_rgba(14,165,233,0.5)] transition-all"
            >
                <span className="relative z-10 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Exportar
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-600 to-brand-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
        </div>
    )
}