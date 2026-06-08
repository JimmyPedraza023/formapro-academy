export default function KPICards({ pagos }) {
    const completados = pagos.filter(p => p.estado === 'completed')
    const reembolsos = pagos.filter(p => p.estado === 'refunded')

    // Agrupa ingresos por moneda
    const ingresosPorMoneda = completados.reduce((acc, p) => {
        const moneda = p.moneda || 'COP'
        if (!acc[moneda]) acc[moneda] = 0
        acc[moneda] += Number(p.importe)
        return acc
    }, {})

    // Formatea cada moneda por separado
    const formatearIngresos = () => {
        return Object.entries(ingresosPorMoneda).map(([moneda, total]) =>
            new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: moneda,
                maximumFractionDigits: 0
            }).format(total)
        ).join(' · ')
    }

    // Ticket medio solo en COP (moneda principal)
    const ingresosCOP = ingresosPorMoneda['COP'] || 0
    const completadosCOP = completados.filter(p => p.moneda === 'COP').length
    const ticketMedio = completadosCOP > 0 ? ingresosCOP / completadosCOP : 0

    const formatCurrency = (amount, moneda = 'COP') => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: moneda,
            maximumFractionDigits: 0
        }).format(amount)
    }

    const cards = [
        {
            titulo: 'Ingresos Totales',
            valor: formatearIngresos() || '$0',
            descripcion: 'Solo pagos completados',
            icon: (
                <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            bgGlow: 'shadow-[0_0_20px_rgba(16,185,129,0.15)]',
            textGradient: 'bg-gradient-to-br from-emerald-600 to-teal-500 text-transparent bg-clip-text',
            borderLight: 'border-emerald-200/50'
        },
        {
            titulo: 'Pagos Completados',
            valor: completados.length,
            descripcion: 'Transacciones exitosas',
            icon: (
                <svg className="w-6 h-6 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            bgGlow: 'shadow-[0_0_20px_rgba(14,165,233,0.15)]',
            textGradient: 'bg-gradient-to-br from-brand-600 to-blue-500 text-transparent bg-clip-text',
            borderLight: 'border-brand-200/50'
        },
        {
            titulo: 'Ticket Medio',
            valor: formatCurrency(ticketMedio, 'COP'),
            descripcion: 'Promedio por pago en COP',
            icon: (
                <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
            bgGlow: 'shadow-[0_0_20px_rgba(99,102,241,0.15)]',
            textGradient: 'bg-gradient-to-br from-indigo-600 to-violet-500 text-transparent bg-clip-text',
            borderLight: 'border-indigo-200/50'
        },
        {
            titulo: 'Reembolsos',
            valor: reembolsos.length,
            descripcion: 'Pagos devueltos',
            icon: (
                <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                </svg>
            ),
            bgGlow: 'shadow-[0_0_20px_rgba(244,63,94,0.15)]',
            textGradient: 'bg-gradient-to-br from-rose-600 to-red-500 text-transparent bg-clip-text',
            borderLight: 'border-rose-200/50'
        }
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card) => (
                <div
                    key={card.titulo}
                    className={`relative overflow-hidden rounded-3xl bg-white/30 backdrop-blur-xl border border-white/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/40 ${card.bgGlow}`}
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-2xl bg-white/50 backdrop-blur-sm border ${card.borderLight} shadow-sm`}>
                            {card.icon}
                        </div>
                    </div>
                    <div>
                        <p className={`text-3xl font-extrabold mb-1 tracking-tight ${card.textGradient}`}>{card.valor}</p>
                        <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">{card.titulo}</h3>
                        <p className="text-xs text-slate-500 mt-2 font-medium">{card.descripcion}</p>
                    </div>
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
                </div>
            ))}
        </div>
    )
}