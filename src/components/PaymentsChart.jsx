'use client'

import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie,
    Cell, Legend
} from 'recharts'

const COLORES_ESTADO = {
    completed: '#22c55e',
    refunded: '#ef4444',
    failed: '#9ca3af'
}

export default function PaymentsChart({ pagos }) {
    // Data para barras — ingresos por curso (solo completed)
    const ingresosPorCurso = pagos.reduce((acc, pago) => {
        if (!acc[pago.curso]) acc[pago.curso] = 0
        acc[pago.curso] += Number(pago.importe)
        return acc
    }, {})
    const dataBarras = Object.entries(ingresosPorCurso).map(([curso, importe]) => ({
        curso,
        importe
    }))

    // Data para pie — distribución por estado
    const conteoEstados = pagos.reduce((acc, pago) => {
        if (!acc[pago.estado]) acc[pago.estado] = 0
        acc[pago.estado]++
        return acc
    }, {})
    const dataPie = Object.entries(conteoEstados).map(([estado, cantidad]) => ({
        estado,
        cantidad
    }))

    const formatYAxis = (value) => {
        if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
        if (value >= 1000) return `${(value / 1000).toFixed(0)}k`
        return value
    }

    const CustomTooltipBarras = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                    <p className="font-medium text-gray-700">{label}</p>
                    <p className="text-green-600 font-bold">
                        {new Intl.NumberFormat('es-CO', {
                            style: 'currency',
                            currency: 'COP'
                        }).format(payload[0].value)}
                    </p>
                </div>
            )
        }
        return null
    }

    const CustomTooltipPie = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                    <p className="font-medium text-gray-700 capitalize">{payload[0].name}</p>
                    <p className="font-bold" style={{ color: payload[0].payload.fill }}>
                        {payload[0].value} pago{payload[0].value !== 1 ? 's' : ''}
                    </p>
                </div>
            )
        }
        return null
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Barras — ingresos por curso */}
            <div className="rounded-xl border border-gray-200 p-5 bg-white">
                <h2 className="text-lg font-semibold mb-3">Ingresos por Curso</h2>
                {dataBarras.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={dataBarras} margin={{ top: 5, right: 20, left: 10, bottom: 60 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="curso"
                                tick={{ fontSize: 12, fill: '#6b7280' }}
                                angle={-35}
                                textAnchor="end"
                                interval={0}
                            />
                            <YAxis tickFormatter={formatYAxis} tick={{ fontSize: 12, fill: '#6b7280' }} />
                            <Tooltip content={<CustomTooltipBarras />} />
                            <Bar dataKey="importe" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="text-gray-400 text-sm text-center mt-20">Sin datos para mostrar</p>
                )}
            </div>

            {/* Pie — distribución por estado */}
            <div className="rounded-xl border border-gray-200 p-5 bg-white">
                <h2 className="text-lg font-semibold mb-3">Distribución por Estado</h2>
                {dataPie.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={dataPie}
                                dataKey="cantidad"
                                nameKey="estado"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                label={({ estado, percent }) =>
                                    `${estado} ${(percent * 100).toFixed(0)}%`
                                }
                            >
                                {dataPie.map((entry) => (
                                    <Cell
                                        key={entry.estado}
                                        fill={COLORES_ESTADO[entry.estado] || '#9ca3af'}
                                    />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltipPie />} />
                            <Legend formatter={(value) => <span className="capitalize text-sm">{value}</span>} />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="text-gray-400 text-sm text-center mt-20">Sin datos para mostrar</p>
                )}
            </div>
        </div>
    )
}