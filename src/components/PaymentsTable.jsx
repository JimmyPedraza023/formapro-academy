export default function PaymentsTable({ pagos }) {
    const formatCurrency = (amount, currency) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: currency || 'COP',
        }).format(amount)
    }

    const formatFecha = (fecha) => {
        return new Date(fecha).toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
    }

    const badgeEstado = (estado) => {
        const estilos = {
            completed: 'bg-green-100 text-green-700',
            refunded: 'bg-red-100 text-red-700',
            failed: 'bg-gray-100 text-gray-700',
        }
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${estilos[estado] || 'bg-gray-100 text-gray-600'}`}>
                {estado}
            </span>
        )
    }

    return (
        <div className="mb-8">
            <h2 className="text-lg font-semibold mb-3">Tabla de Pagos</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-4 py-3 text-left">ID Pago</th>
                            <th className="px-4 py-3 text-left">Nombre</th>
                            <th className="px-4 py-3 text-left">Curso</th>
                            <th className="px-4 py-3 text-right">Importe</th>
                            <th className="px-4 py-3 text-center">Estado</th>
                            <th className="px-4 py-3 text-left">Fecha</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {pagos.map((pago) => (
                            <tr key={pago.id_pago} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 font-mono text-gray-500">{pago.id_pago}</td>
                                <td className="px-4 py-3 font-medium">{pago.nombre}</td>
                                <td className="px-4 py-3 text-gray-600">{pago.curso}</td>
                                <td className="px-4 py-3 text-right font-medium">
                                    {formatCurrency(pago.importe, pago.moneda)}
                                </td>
                                <td className="px-4 py-3 text-center">{badgeEstado(pago.estado)}</td>
                                <td className="px-4 py-3 text-gray-500">{formatFecha(pago.fecha)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}