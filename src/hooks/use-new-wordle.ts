import { NewWordleResponseData } from '@/types/wordle';
import { useEffect, useState } from 'react';

export default function useNewWordle() {
  const [word, setWord] = useState<string>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    fetch('/api/words')
      .then((response) => response.json())
      .then(({ word }: NewWordleResponseData) => setWord(word))
      .catch((error) => {
        console.error(error);
        setIsError(true);
      })
      .finally(() => setIsLoading(false));
  }, []);

  return { word, isLoading, isError };
}
