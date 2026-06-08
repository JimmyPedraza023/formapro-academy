# FormaPro Academy — Dashboard

Dashboard web para visualización y seguimiento de pagos de FormaPro Academy. Construido con Next.js y conectado a Supabase en tiempo real.

## Vista general

Permite monitorear el estado de los pagos, analizar ingresos por curso y exportar datos, todo desde una interfaz limpia y responsive.

## Funcionalidades

- KPIs en tiempo real: ingresos totales, pagos completados, reembolsos y ticket medio
- Formateo dinámico de moneda (COP, USD, EUR) sin valores hardcodeados
- Gráfico de barras de ingresos por curso y pie chart de distribución por estado
- Búsqueda por nombre o curso en tiempo real
- Filtro por estado (completados / reembolsados)
- Exportación de datos a CSV

## Stack

- [Next.js 14](https://nextjs.org/) — framework frontend
- [Supabase](https://supabase.com/) — base de datos y autenticación
- [Recharts](https://recharts.org/) — gráficos
- [Tailwind CSS](https://tailwindcss.com/) — estilos
- [Vercel](https://vercel.com/) — despliegue

## Seguridad

Las credenciales de Supabase se manejan exclusivamente mediante variables de entorno. La `service_role key` nunca se expone en el cliente — solo se usa la `anon key` con Row Level Security habilitado en Supabase.

## Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL= 
NEXT_PUBLIC_SUPABASE_ANON_KEY= 
```

## Instalación local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.