'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, Compass, House, LogOut, MapPin, ShieldAlert, Users, User } from 'lucide-react';
import { Student } from '@/models/Student';
import { Logo } from './Logo';
import { Breadcrumbs } from './Breadcrumbs';

const links = [
  { href: '/', label: 'Inicio', icon: House },
  { href: '/discover', label: 'Descubre Mérida', icon: Compass },
  { href: '/safe-mode', label: 'Modo seguro', icon: ShieldAlert },
  { href: '/community', label: 'Comunidad', icon: Users },
  { href: '/notifications', label: 'Notificaciones', icon: Bell },
  { href: '/profile', label: 'Perfil', icon: User },
];

export function AppShell({ student, children }: { student: Student; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.replace('/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col bg-white border-r border-slate-200/80 p-6 z-40 shadow-sm">
        <Logo />
        <p className="mt-2 text-xs leading-relaxed text-slate-500 font-medium">
          Tu plataforma integral universitaria en Mérida.
        </p>

        <nav className="mt-8 space-y-1.5 flex-1">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3.5 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#1b2a4a] text-[#f5b800] shadow-md shadow-slate-900/10'
                    : 'text-slate-600 hover:bg-amber-50/80 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-[#f5b800]' : 'text-slate-500'}`} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Location & Status Widget */}
        <div className="rounded-2xl bg-amber-50/90 p-4 border border-amber-200/70 mb-4">
          <div className="flex items-center gap-2 text-amber-900 font-semibold text-xs">
            <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
            <span>Mérida, Yucatán</span>
          </div>
          <p className="mt-1 text-[11px] text-amber-800/90 font-medium">
            Seguridad alta • Clima 28°C
          </p>
        </div>

        {/* User Mini Profile */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <Link href="/profile" className="flex items-center gap-3 min-w-0 hover:opacity-80 transition-opacity">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5b800] font-black text-[#1b2a4a] shadow-sm">
              {student.firstName.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">
                {student.firstName} {student.lastName}
              </p>
              <p className="text-[10px] text-slate-500 truncate">{student.university}</p>
            </div>
          </Link>
          <button
            onClick={logout}
            className="rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:pl-72 flex-1 flex flex-col">
        {/* Header Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-7">
          <div className="lg:hidden">
            <Logo compact />
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Nidus • Plataforma Estudiantil
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/notifications"
              className="relative rounded-xl p-2 text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Notificaciones"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#f5b800] ring-2 ring-white" />
            </Link>

            <Link
              href="/profile"
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 p-1.5 hover:bg-slate-50 transition-colors"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f5b800] font-black text-[#1b2a4a] text-xs">
                {student.firstName.charAt(0)}
              </div>
              <div className="hidden text-left sm:block pr-2">
                <p className="text-xs font-bold leading-tight">{student.firstName} {student.lastName}</p>
                <p className="text-[10px] text-slate-500">{student.university.split(' ')[0]}</p>
              </div>
            </Link>
          </div>
        </header>

        {/* Main Body */}
        <main className="mx-auto w-full max-w-7xl px-4 py-6 pb-28 sm:px-7 flex-1">
          <Breadcrumbs />
          {children}
        </main>

        {/* Mobile Navigation Bar */}
        <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-slate-200/90 bg-white/95 backdrop-blur-md px-1 py-2 shadow-lg lg:hidden">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={`flex min-w-0 flex-col items-center gap-1 px-2 py-1 text-[10px] font-semibold transition-colors ${
                  isActive ? 'text-[#1b2a4a]' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#f5b800]' : 'text-slate-400'}`} />
                <span className="truncate max-w-[64px]">{label.split(' ')[0]}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
