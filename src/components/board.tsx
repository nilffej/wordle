import { useCallback, useEffect, useRef, useState } from 'react';
import WordRow from './word-row';
import Keyboard from './keyboard';
import { TileColoringCode } from '@/types/wordle';

interface BoardProps {
  word?: string;
}

function getCodeString(word: string, guess: string) {
  let codeStr = '';
  for (let i = 0; i < guess.length; ++i) {
    if (word[i] === guess[i]) {
      codeStr += '+';
    } else if (word.includes(guess[i])) {
      codeStr += '-';
    } else {
      codeStr += 'x';
    }
  }
  return codeStr;
}

export default function Board({ word = '' }: BoardProps) {
  const [guesses, setGuesses] = useState<{ guess: string; code: string }[]>(
    new Array(6).fill({ guess: '', code: '' }),
  );
  const [guessedLetters, setGuessedLetters] = useState<
    Map<string, TileColoringCode>
  >(new Map());

  const [attempt, setAttempt] = useState({
    attemptNumber: 0,
    guess: '',
  });
  const guessRef = useRef<typeof attempt>(attempt);

  const handleAnswerSubmit = useCallback(() => {
    const guess = guessRef.current.guess;
    const code = getCodeString(word, guess);

    setGuesses((prev) => {
      const newState = [...prev];
      newState[guessRef.current.attemptNumber] = { guess, code };
      return newState;
    });
    setGuessedLetters((prev) => {
      const newState = new Map(prev);
      for (let i = 0; i < guess.length; ++i) {
        if (code[i] === '+') {
          newState.set(guess[i], '+');
        } else if (code[i] === '-' && newState.get(guess[i]) !== '+') {
          newState.set(guess[i], '-');
        } else if (!newState.has(guess[i])) {
          newState.set(guess[i], 'x');
        }
      }
      return newState;
    });
    setAttempt(({ attemptNumber }) => ({
      attemptNumber: attemptNumber + 1,
      guess: '',
    }));
  }, [word]);

  useEffect(() => {
    guessRef.current = attempt;
  }, [attempt]);

  useEffect(() => {
    const keyDownHandler = (event: KeyboardEvent) => {
      const isAlphabeticKeyDown =
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey &&
        event.key.match(/[a-z]/i) &&
        guessRef.current.guess.length < 5;

      if (isAlphabeticKeyDown) {
        setAttempt((prev) => ({ ...prev, guess: prev.guess + event.key }));
      } else if (event.key === 'Enter' && guessRef.current.guess.length === 5) {
        handleAnswerSubmit();
      } else if (event.key === 'Backspace') {
        setAttempt((prev) => ({ ...prev, guess: prev.guess.slice(0, -1) }));
      }
    };

    window.addEventListener('keydown', keyDownHandler);
    return () => window.removeEventListener('keydown', keyDownHandler);
  }, [handleAnswerSubmit]);

  return (
    <>
      <div className="flex flex-col gap-2">
        {guesses.map(({ guess, code }, index) => {
          const isActive = index === attempt.attemptNumber;
          return (
            <WordRow
              key={`guess-${index}`}
              guess={isActive ? attempt.guess : guess}
              code={code}
              isActive={isActive}
            />
          );
        })}
      </div>
      <Keyboard guessedLetters={guessedLetters} />
    </>
  );
}
