import { getStylesFromCode } from '@/common/utils';
import { TileColoringCode } from '@/types/wordle';
import { twMerge } from 'tailwind-merge';

const TILES = new Array(5).fill(null);

interface WordRowProps {
  guess: string;
  code: string;
  isActive: boolean;
}

export default function WordRow({ guess, code, isActive }: WordRowProps) {
  const isSubmittedGuess = !isActive && code.length;
  return (
    <div className="flex gap-2">
      {TILES.map((_tile, index) => (
        <div
          key={`guess-${guess}-letter-${index}`}
          className={twMerge(
            'flex size-16 cursor-default items-center justify-center rounded-lg border-gray-300 text-4xl font-black uppercase select-none',
            isSubmittedGuess
              ? `${getStylesFromCode(code[index] as TileColoringCode)}`
              : 'border',
          )}
        >
          {guess[index]}
        </div>
      ))}
    </div>
  );
}
