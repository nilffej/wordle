import { getStylesFromCode } from '@/common/utils';
import { TileColoringCode } from '@/types/wordle';
import { twMerge } from 'tailwind-merge';

interface KeyboardProps {
  guessedLetters: Map<string, TileColoringCode>;
}

const KEYBOARD = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

export default function Keyboard({ guessedLetters }: KeyboardProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      {KEYBOARD.map((row, index) => (
        <div key={`keyboard-row-${index}`} className="flex gap-1">
          {row.split('').map((letter) => (
            <div
              key={`keyboard-letter-${letter}`}
              className={twMerge(
                'select-non flex h-12 w-8 cursor-default items-center justify-center rounded-md bg-gray-200 font-bold uppercase',
                getStylesFromCode(guessedLetters.get(letter)),
              )}
            >
              {letter}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
