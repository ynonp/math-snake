'use client';

import { useEffect, useRef, useState } from 'react';

type Position = {
  x: number;
  y: number;
};

type Direction = 'up' | 'down' | 'left' | 'right';
type GameStatus = 'playing' | 'gameOver';

const GRID_SIZE = 20;
const GAME_TICK_INTERVAL = 150;

const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

function generateApple(snakeBody: Position[]): Position {
  let pos: Position;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snakeBody.some((s) => s.x === pos.x && s.y === pos.y));
  return pos;
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const gameTickRef = useRef<NodeJS.Timeout>();

  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>('right');
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [canvasSize, setCanvasSize] = useState(400);
  const [apple, setApple] = useState<Position>(() => generateApple(INITIAL_SNAKE));
  const appleRef = useRef<Position>(apple);

  // Direction queue to prevent input loss during rapid key presses
  const directionQueueRef = useRef<Direction[]>([]);
  const currentDirectionRef = useRef<Direction>('right');

  // Calculate responsive canvas size
  useEffect(() => {
    const updateCanvasSize = () => {
      const minDimension = Math.min(window.innerWidth, window.innerHeight);
      const size = Math.min(600, minDimension * 0.8);
      setCanvasSize(size);
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  // Keyboard input handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameStatus !== 'playing') return;

      let newDirection: Direction | null = null;

      // Map keys to directions
      switch (e.key.toLowerCase()) {
        case 'arrowup':
        case 'w':
          newDirection = 'up';
          break;
        case 'arrowdown':
        case 's':
          newDirection = 'down';
          break;
        case 'arrowleft':
        case 'a':
          newDirection = 'left';
          break;
        case 'arrowright':
        case 'd':
          newDirection = 'right';
          break;
      }

      if (!newDirection) return;

      // Prevent 180-degree reversals
      const opposites: Record<Direction, Direction> = {
        up: 'down',
        down: 'up',
        left: 'right',
        right: 'left',
      };

      const currentDir = directionQueueRef.current.length > 0
        ? directionQueueRef.current[directionQueueRef.current.length - 1]
        : currentDirectionRef.current;

      if (opposites[newDirection] !== currentDir) {
        directionQueueRef.current.push(newDirection);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStatus]);

  // Game tick - update snake position
  useEffect(() => {
    if (gameStatus !== 'playing') return;

    gameTickRef.current = setInterval(() => {
      setSnake((prevSnake) => {
        // Get next direction from queue or use current direction
        const nextDirection = directionQueueRef.current.shift() || currentDirectionRef.current;
        currentDirectionRef.current = nextDirection;

        const head = prevSnake[0];
        let newHead: Position;

        // Calculate new head position based on direction
        switch (nextDirection) {
          case 'up':
            newHead = { x: head.x, y: head.y - 1 };
            break;
          case 'down':
            newHead = { x: head.x, y: head.y + 1 };
            break;
          case 'left':
            newHead = { x: head.x - 1, y: head.y };
            break;
          case 'right':
            newHead = { x: head.x + 1, y: head.y };
            break;
        }

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameStatus('gameOver');
          return prevSnake;
        }

        // Check if snake eats the apple
        if (newHead.x === appleRef.current.x && newHead.y === appleRef.current.y) {
          const grownSnake = [newHead, ...prevSnake];
          const newApple = generateApple(grownSnake);
          appleRef.current = newApple;
          setApple(newApple);
          return grownSnake;
        }

        // Update snake position (move all segments)
        const newSnake = [newHead, ...prevSnake.slice(0, -1)];
        return newSnake;
      });
    }, GAME_TICK_INTERVAL);

    return () => {
      if (gameTickRef.current) {
        clearInterval(gameTickRef.current);
      }
    };
  }, [gameStatus]);

  // Rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvasSize / GRID_SIZE;

    const render = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvasSize, canvasSize);

      // Draw grid background
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, canvasSize, canvasSize);

      // Draw grid lines
      ctx.strokeStyle = '#2a2a2a';
      ctx.lineWidth = 1;
      for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, canvasSize);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(canvasSize, i * cellSize);
        ctx.stroke();
      }

      // Draw snake
      snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#22c55e' : '#16a34a'; // Head is brighter green
        ctx.fillRect(
          segment.x * cellSize + 1,
          segment.y * cellSize + 1,
          cellSize - 2,
          cellSize - 2
        );
      });

      // Draw apple
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(
        apple.x * cellSize + 1,
        apple.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );

      // Draw game over message
      if (gameStatus === 'gameOver') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(0, 0, canvasSize, canvasSize);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Game Over', canvasSize / 2, canvasSize / 2);
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [snake, apple, gameStatus, canvasSize]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-900">
      <main className="flex flex-col items-center gap-8 p-8">
        <h1 className="text-4xl font-bold text-white">Math Snake</h1>
        <canvas
          ref={canvasRef}
          data-testid="game-canvas"
          width={canvasSize}
          height={canvasSize}
          className="rounded-lg shadow-2xl"
        />
        <div className="text-center text-zinc-400">
          <p>Use Arrow Keys or WASD to move</p>
          {gameStatus === 'gameOver' && (
            <p className="mt-2 text-red-400 font-semibold" data-testid="game-over-text">
              Game Over - Refresh to play again
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

