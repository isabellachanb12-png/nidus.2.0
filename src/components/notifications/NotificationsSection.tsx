'use client';

import React, { useState, useEffect } from 'react';
import { AppNotification } from '@/models/Notification';
import { Bell, ShieldAlert, Users, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const NotificationsSection: React.FC = () => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchNotifications = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/notifications');
      const data = await res.json();
      if (data.success) {
        setNotifications(data.notifications);
      }
    } catch (e) {
      console.error('Error fetching notifications:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkRead = async (id: string) => {
    try {
      await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (e) {
      console.error('Error marking notification read:', e);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => void fetchNotifications(), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredNotifications = notifications.filter(n => {
    if (filterCategory === 'all') return true;
    return n.category === filterCategory;
  });

  const getCategoryIcon = (category: AppNotification['category']) => {
    switch (category) {
      case 'safety': return <ShieldAlert className="h-5 w-5 text-rose-500" />;
      case 'activity': return <Sparkles className="h-5 w-5 text-amber-500" />;
      case 'community': return <Users className="h-5 w-5 text-indigo-500" />;
      default: return <Bell className="h-5 w-5 text-slate-500" />;
    }
  };

  return (
    <section className="space-y-8 animate-fade-in">
      {/* Top Banner Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1b2a4a] via-[#16233d] to-[#0f172a] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-64 h-64 bg-[#f5b800]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-[#f5b800] text-xs font-bold border border-amber-500/30">
            <Bell className="h-3.5 w-3.5" />
            <span>Centro de Notificaciones Nidus</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            Notificaciones & Alertas
          </h1>
          <p className="text-sm text-slate-300">
            Mantente al día con invitaciones a actividades, novedades de comunidades y avisos de seguridad en Mérida.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-700/60 pt-4">
          {[
            { id: 'all', label: 'Todas' },
            { id: 'safety', label: '🛡️ Seguridad' },
            { id: 'activity', label: '✨ Actividades' },
            { id: 'community', label: '👥 Comunidad' },
            { id: 'system', label: '🔔 Sistema' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterCategory === cat.id
                  ? 'bg-[#f5b800] text-[#1b2a4a] shadow'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 rounded-2xl bg-slate-200 animate-pulse" />
          ))}
        </div>
      ) : filteredNotifications.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-3">
          <Bell className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="text-lg font-bold text-slate-800">Sin notificaciones por ahora</h3>
          <p className="text-xs text-slate-500">
            Te avisaremos cuando haya actualizaciones relevantes sobre tus actividades o comunidades.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => handleMarkRead(notif.id)}
              className={`rounded-2xl border p-5 transition-all flex items-start justify-between gap-4 cursor-pointer ${
                notif.read
                  ? 'bg-white border-slate-200/80 text-slate-700'
                  : 'bg-amber-50/40 border-amber-300/80 text-slate-900 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-slate-100 shrink-0">
                  {getCategoryIcon(notif.category)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-sm">{notif.title}</h3>
                    {!notif.read && (
                      <span className="h-2 w-2 rounded-full bg-[#f5b800]" />
                    )}
                    {notif.badgeText && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                        {notif.badgeText}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{notif.content}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{notif.timestamp}</p>
                </div>
              </div>

              {notif.link && (
                <Link
                  href={notif.link}
                  className="shrink-0 p-2 rounded-xl bg-[#1b2a4a] text-[#f5b800] hover:bg-slate-800 transition-colors text-xs font-bold flex items-center gap-1"
                >
                  <span>Ver</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
