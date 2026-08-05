import Image from 'next/image';
import Link from 'next/link';

export function Logo({ href = '/', compact = false, className = '' }: { href?: string; compact?: boolean; className?: string }) {
  return (
    <Link href={href} className={`flex items-center shrink-0 hover:opacity-95 transition-opacity ${className}`} aria-label="Nidus, inicio">
      <span className={`relative block ${compact ? 'h-9 w-28' : 'h-12 w-40'}`}>
        <Image src="/nidus-logo.png" alt="Nidus" fill priority className="object-contain object-left" sizes="160px" />
      </span>
    </Link>
  );
}

