import React from 'react';
import { Icons } from '@/utils/Icons';
import { useGame } from './hooks/useGame';

const Game: React.FC = () => {
  const { gameUrl, gameName, gameProvider, handleClose } = useGame();

  if (!gameUrl) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center mt-28 p-4 text-white">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mb-4" />
        {(gameName || gameProvider) && (
          <p className="text-sm text-gray-400">
            {gameName}
            {gameProvider ? ` · ${gameProvider}` : ''}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full mt-[125px]  h-[calc(100vh-125px)] lg:h-[calc(100vh-var(--top-offset))] flex justify-center bg-black">
      <button
        onClick={handleClose}
        className="flex gap-x-2 items-center px-2 py-1 absolute top-2 text-white shadow-md bg-[#EAAD07] opacity-50  hover:opacity-100 rounded-full z-[8]"
      >
        <span className="text-sm">Close</span>
        <Icons.close className="h-5 w-5 bg-primary-dark rounded-full p-1" />
      </button>
      <iframe
        src={gameUrl}
        title={gameName || 'casino game'}
        className="h-full w-full"
        allow="autoplay; fullscreen"
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      />
    </div>
  );
};

export default Game;
