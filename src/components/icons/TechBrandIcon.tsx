import {
  siCss,
  siDocker,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPm2,
  siPostgresql,
  siReact,
  siRedis,
  siRedux,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  react: siReact,
  nextjs: siNextdotjs,
  javascript: siJavascript,
  typescript: siTypescript,
  html5: siHtml5,
  css3: siCss,
  tailwindcss: siTailwindcss,
  redux: siRedux,
  nodejs: siNodedotjs,
  express: siExpress,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  redis: siRedis,
  linux: siLinux,
  nginx: siNginx,
  git: siGit,
  github: siGithub,
  pm2: siPm2,
  docker: siDocker,
};

interface TechBrandIconProps {
  techId: string;
  color?: string;
  className?: string;
}

/**
 * Renders authentic official SVG paths from `simple-icons` for every brand,
 * plus dedicated crisp vector marks for AWS and REST API.
 */
export function TechBrandIcon({ techId, color, className = 'h-6 w-6' }: TechBrandIconProps) {
  if (techId === 'aws') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        role="img"
        aria-label="AWS"
      >
        <path
          d="M6.8 11.4c0 .4.04.73.13.97.09.25.21.51.37.79.06.09.08.18.08.26 0 .11-.07.22-.22.34l-.73.48c-.1.07-.2.1-.3.1-.12 0-.24-.06-.36-.17a3.3 3.3 0 0 1-.43-.56c-.12-.2-.24-.44-.36-.71-.91 1.07-2.06 1.61-3.44 1.61-.98 0-1.76-.28-2.34-.84-.58-.56-.87-1.31-.87-2.25 0-1 .35-1.81 1.06-2.42.71-.61 1.66-.92 2.86-.92.39 0 .8.03 1.22.09.42.06.86.16 1.32.28v-.92c0-.96-.2-1.63-.6-2.01-.4-.39-1.08-.58-2.04-.58-.44 0-.89.05-1.35.16-.46.11-.91.24-1.35.42-.2.08-.35.14-.44.16-.09.03-.16.04-.21.04-.18 0-.28-.14-.28-.41v-.64c0-.21.03-.37.1-.47.07-.1.2-.19.4-.28.44-.23.97-.41 1.59-.56.62-.15 1.28-.22 1.98-.22 1.51 0 2.61.34 3.31 1.02.69.68 1.04 1.71 1.04 3.09v4.17Zm-4.96 1.44c.38 0 .78-.07 1.19-.21.41-.14.77-.39 1.08-.76.18-.22.32-.47.39-.74.08-.28.12-.61.12-.99v-.48c-.34-.09-.7-.15-1.07-.2-.37-.04-.74-.07-1.09-.07-.77 0-1.34.15-1.7.46-.37.31-.55.76-.55 1.35 0 .55.14.97.43 1.25.28.27.68.39 1.2.39Zm8.87 1.18c-.21 0-.35-.04-.44-.11-.09-.08-.17-.24-.24-.48L7.32 4.65c-.07-.24-.11-.4-.11-.48 0-.19.09-.29.29-.29h1.14c.22 0 .37.04.45.12.09.07.17.24.24.48l1.94 7.65 1.8-7.65c.06-.24.13-.41.23-.48.1-.08.25-.12.46-.12h.93c.22 0 .37.04.46.12.1.07.18.24.23.48l1.82 7.74 2-7.74c.07-.24.15-.41.24-.48.09-.08.24-.12.45-.12h1.08c.2 0 .3.09.3.29 0 .06-.01.12-.02.19-.02.07-.04.17-.09.3L18.1 13.43c-.07.24-.15.4-.24.48-.09.07-.24.11-.44.11h-.99c-.22 0-.37-.04-.47-.12-.09-.08-.17-.24-.23-.49l-1.79-7.45-1.77 7.44c-.06.25-.13.41-.23.49-.09.08-.25.12-.47.12h-.77Z"
          fill="#F7F7FF"
        />
        <path
          d="M21.45 17.64C18.92 19.51 15.25 20.5 12.1 20.5c-4.43 0-8.42-1.64-11.43-4.36-.24-.21-.03-.51.26-.34 3.25 1.89 7.27 3.03 11.42 3.03 2.8 0 5.88-.58 8.71-1.78.43-.18.78.28.39.59Zm1.05-1.2c-.32-.41-2.14-.2-2.96-.1-.25.03-.29-.19-.06-.35 1.45-1.02 3.82-.72 4.1-.38.28.35-.07 2.74-1.44 3.88-.21.18-.41.08-.32-.15.31-.77 1-2.49.68-2.9Z"
          fill="#FF9900"
        />
      </svg>
    );
  }

  if (techId === 'restapi') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        role="img"
        aria-label="REST API"
      >
        <path
          d="M7 5C5.3 5 4.5 5.9 4.5 7.5V9.6C4.5 10.7 3.8 11.5 2.5 12C3.8 12.5 4.5 13.3 4.5 14.4V16.5C4.5 18.1 5.3 19 7 19"
          stroke={color || '#00C8FF'}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M17 5C18.7 5 19.5 5.9 19.5 7.5V9.6C19.5 10.7 20.2 11.5 21.5 12C20.2 12.5 19.5 13.3 19.5 14.4V16.5C19.5 18.1 18.7 19 17 19"
          stroke={color || '#00C8FF'}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="9.2" cy="12" r="1.4" fill="#F7F7FF" />
        <circle cx="14.8" cy="12" r="1.4" fill={color || '#00C8FF'} />
        <path d="M10.6 12H13.4" stroke="#8B5CF6" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  const icon = SIMPLE_ICON_MAP[techId];
  if (!icon) return null;

  // Ensure dark brand colors stay luminous against #050508
  const safeFill =
    color ||
    (techId === 'nextjs' || techId === 'express' || techId === 'github'
      ? '#F7F7FF'
      : techId === 'pm2'
        ? '#A78BFA'
        : `#${icon.hex}`);

  return (
    <svg
      viewBox="0 0 24 24"
      fill={safeFill}
      className={className}
      role="img"
      aria-label={icon.title}
    >
      <path d={icon.path} />
    </svg>
  );
}
