'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

const routeLabels: Record<string, string> = {
  'discover': 'Descubre Mérida',
  'safe-mode': 'Modo Seguro',
  'community': 'Comunidad',
  'notifications': 'Notificaciones',
  'profile': 'Perfil Estudiantil',
  'alerts': 'Alertas',
  'guides': 'Guías'
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs font-medium text-slate-500">
      <Link href="/" className="flex items-center gap-1 hover:text-slate-900 transition-colors">
        <Home className="h-3.5 w-3.5" />
        <span>Inicio</span>
      </Link>
      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join('/')}`;
        const isLast = index === segments.length - 1;
        const label = routeLabels[segment] || segment.replace(/-/g, ' ');

        return (
          <div key={href} className="flex items-center gap-2">
            <ChevronRight className="h-3 w-3 text-slate-400" />
            {isLast ? (
              <span className="font-semibold text-slate-900 capitalize">{label}</span>
            ) : (
              <Link href={href} className="hover:text-slate-900 transition-colors capitalize">
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
