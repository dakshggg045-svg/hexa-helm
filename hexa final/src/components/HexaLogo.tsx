import { useTheme } from '../context/ThemeContext';

export default function HexaLogo({ className = '', size = 40 }: { className?: string; size?: number }) {
  const { theme } = useTheme();
  const strokeColor = theme === 'dark' ? '#F8FAFC' : '#0F172A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Hexagon outline */}
      <path
        d="M24 4L42.186 14.5V35.5L24 46L5.814 35.5V14.5L24 4Z"
        stroke={strokeColor}
        strokeWidth="2.5"
        fill="none"
      />
      {/* Code brackets inside */}
      <path
        d="M17 18L12 24L17 30"
        stroke="#2563EB"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 18L36 24L31 30"
        stroke="#2563EB"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 16L22 32"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
