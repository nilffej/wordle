import { TileColoringCode } from '@/types/wordle';

export function getStylesFromCode(code?: TileColoringCode) {
  if (!code) return '';
  let backgroundColor = '';
  if (code === '+') backgroundColor = 'bg-emerald-500';
  else if (code === '-') backgroundColor = 'bg-amber-400';
  else if (code === 'x') backgroundColor = 'bg-gray-400';
  return `${backgroundColor} text-white`;
}
