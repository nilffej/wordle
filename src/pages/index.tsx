import Board from '@/components/board';
import useNewWordle from '@/hooks/use-new-wordle';

export default function Home() {
  const { word } = useNewWordle();

  return (
    <div className="min-h-screen min-w-screen p-8">
      <div className="flex flex-col items-center gap-8">
        <div className="text-2xl text-gray-500 italic">
          we have wordle at home
        </div>
        <Board word={word} />
      </div>
    </div>
  );
}
