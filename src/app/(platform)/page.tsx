import { PersonalizedHero } from '@/components/home/PersonalizedHero';
import { ShortcutCards } from '@/components/home/ShortcutCards';
import { getSessionStudent } from '@/lib/auth';
import { WeatherService } from '@/services/WeatherService';

export default async function DashboardPage() {
  const [student, weather] = await Promise.all([getSessionStudent(), WeatherService.getMeridaWeather()]);
  if (!student) return null;
  return <><PersonalizedHero student={student} weather={weather} onOpenRegister={() => {}} /><div className="mt-8"><h2 className="text-2xl font-black">Todo lo que necesitas, en un solo lugar</h2><p className="mt-1 text-slate-500">Elige una sección para continuar explorando.</p><div className="mt-5"><ShortcutCards onSelectSection={() => {}} /></div></div></>;
}
