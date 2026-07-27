import React from 'react';

export const FiverrIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 12c0 6.075-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1s11 4.925 11 11zm-13.882-3.15h-2.118v6.3h2.118v-3.324c0-1.152.706-1.583 1.341-1.583.565 0 .918.324.918 1.058v3.849h2.117v-4.132c0-1.624-.952-2.318-2.188-2.318-1.024 0-1.765.53-2.188 1.15zm8.882 1.482h-3.53v1.236h2.294v1.306h-2.294v2.276h-2.118v-6.3h5.648v1.482z" />
  </svg>
);

export const UpworkIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703 0 1.491-1.212 2.702-2.704 2.702zm0-8.14c-4.223 0-6.143 3.398-6.685 5.234-1.272-1.921-2.029-4.307-2.102-6.732H6.38v8.683c0 2.052-1.67 3.723-3.723 3.723S0 14.255 0 12.203V3.52h3.39v8.683c0 .181.147.328.328.328s.328-.147.328-.328V3.52h5.782c.119 3.529 1.139 7.026 3.018 9.691-.19.231-.387.453-.591.666-.312-.313-.604-.648-.871-1.002h-3.74c.487.893 1.092 1.728 1.802 2.49l-1.94 1.94 2.398 2.398 1.94-1.94c1.233 1.136 2.673 2.029 4.254 2.612v-3.561c-.886-.341-1.706-.843-2.433-1.488l.685-.685c1.472 1.025 3.195 1.624 5.013 1.624 4.512 0 8.18-3.668 8.18-8.18 0-4.513-3.668-8.181-8.18-8.181z" />
  </svg>
);

export const BehanceIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.101 0-5.333-2.164-5.333-5.32 0-3.17 2.138-5.38 5.253-5.38 3.327 0 5.08 2.317 4.793 5.7h-7.613c.094 1.353.988 2.222 2.43 2.222 1.258 0 2.05-.595 2.383-1.222h2.813zm-4.726-5.26c-1.127 0-1.879.623-2.072 1.76h4.152c-.068-1.096-.867-1.76-2.08-1.76zm-10.871-2.74h-8.129v11h8.498c2.406 0 4.102-1.191 4.102-3.141 0-1.282-.693-2.227-1.842-2.68 1.024-.389 1.571-1.246 1.571-2.395 0-1.637-1.393-2.784-4.2-2.784zm-5.129 2.5h2.366c1.17 0 1.834.436 1.834 1.229 0 .857-.703 1.328-1.884 1.328h-2.316v-2.557zm0 4.25h2.617c1.326 0 2.08.471 2.08 1.385 0 1.002-.857 1.488-2.138 1.488h-2.559v-2.873z" />
  </svg>
);

export const KworkIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-2.1 6.5h2.4v4.35l3.85-4.35h2.95l-4.7 5.15 4.95 5.85h-3.05l-3.95-4.8v4.8h-2.4V6.5z" />
  </svg>
);

export interface PlatformLink {
  name: string;
  url: string;
  icon: React.FC<{ className?: string }>;
  colorClass: string;
  hoverBorderClass: string;
  bgClass: string;
  badgeColor: string;
}

export const PLATFORM_LINKS: PlatformLink[] = [
  {
    name: 'Fiverr',
    url: 'https://www.fiverr.com/s/Q7l6lL1',
    icon: FiverrIcon,
    colorClass: 'text-emerald-400',
    hoverBorderClass: 'hover:border-emerald-400/80',
    bgClass: 'bg-emerald-500/10',
    badgeColor: 'border-emerald-500/30 text-emerald-300'
  },
  {
    name: 'Upwork',
    url: 'https://www.upwork.com/freelancers/~010817ba1895dccd02?mp_source=share',
    icon: UpworkIcon,
    colorClass: 'text-lime-400',
    hoverBorderClass: 'hover:border-lime-400/80',
    bgClass: 'bg-lime-500/10',
    badgeColor: 'border-lime-500/30 text-lime-300'
  },
  {
    name: 'Behance',
    url: 'https://www.behance.net/sundayayomide405',
    icon: BehanceIcon,
    colorClass: 'text-blue-400',
    hoverBorderClass: 'hover:border-blue-400/80',
    bgClass: 'bg-blue-500/10',
    badgeColor: 'border-blue-500/30 text-blue-300'
  },
  {
    name: 'Kwork',
    url: 'https://kwork.com/user/ayomidesunday',
    icon: KworkIcon,
    colorClass: 'text-orange-400',
    hoverBorderClass: 'hover:border-orange-400/80',
    bgClass: 'bg-orange-500/10',
    badgeColor: 'border-orange-500/30 text-orange-300'
  }
];
