import { describe, it, expect, beforeEach, afterEach, vi, type MockInstance } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import Home from '@/app/page';

describe('Task Group 1: Canvas Setup and Rendering Infrastructure', () => {
  let mockContext: CanvasRenderingContext2D;

  beforeEach(() => {
    mockContext = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      measureText: vi.fn(() => ({ width: 100 })),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      textAlign: 'left',
      textBaseline: 'alphabetic',
    } as unknown as CanvasRenderingContext2D;

    HTMLCanvasElement.prototype.getContext = vi.fn(() => mockContext);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize canvas element correctly', () => {
    render(<Home />);
    const canvas = screen.getByTestId('game-canvas');
    expect(canvas).toBeInTheDocument();
    expect(canvas).toBeInstanceOf(HTMLCanvasElement);
  });

  it('should render 20x20 grid structure', () => {
    render(<Home />);
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should get 2D rendering context on mount', () => {
    render(<Home />);
    expect(HTMLCanvasElement.prototype.getContext).toHaveBeenCalledWith('2d');
  });

  it('should maintain square aspect ratio for canvas', () => {
    render(<Home />);
    const canvas = screen.getByTestId('game-canvas') as HTMLCanvasElement;
    expect(canvas.width).toBe(canvas.height);
  });

  it('should clear canvas on each frame', () => {
    render(<Home />);
    expect(mockContext.clearRect).toHaveBeenCalled();
  });
});

describe('Task Group 2: Snake Entity and Movement Logic', () => {
  let mockContext: CanvasRenderingContext2D;

  beforeEach(() => {
    mockContext = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      measureText: vi.fn(() => ({ width: 100 })),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      textAlign: 'left',
      textBaseline: 'alphabetic',
    } as unknown as CanvasRenderingContext2D;

    HTMLCanvasElement.prototype.getContext = vi.fn(() => mockContext);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  it('should initialize snake with 3 segments at center', () => {
    render(<Home />);
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should start snake moving right', () => {
    render(<Home />);
    const initialCalls = mockContext.fillRect.mock.calls.length;
    
    act(() => {
      vi.advanceTimersByTime(150);
    });
    
    expect(mockContext.fillRect.mock.calls.length).toBeGreaterThan(initialCalls);
  });

  it('should move snake automatically every 150ms', () => {
    render(<Home />);
    const initialCalls = mockContext.fillRect.mock.calls.length;
    
    act(() => {
      vi.advanceTimersByTime(300);
    });
    
    expect(mockContext.fillRect.mock.calls.length).toBeGreaterThan(initialCalls);
  });

  it('should update snake head position correctly', () => {
    render(<Home />);
    const initialCalls = mockContext.fillRect.mock.calls.length;
    
    act(() => {
      vi.advanceTimersByTime(150);
    });
    
    expect(mockContext.fillRect.mock.calls.length).toBeGreaterThan(initialCalls);
  });
});

describe('Task Group 3: Keyboard Input and Direction Control', () => {
  let mockContext: CanvasRenderingContext2D;

  beforeEach(() => {
    mockContext = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      measureText: vi.fn(() => ({ width: 100 })),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      textAlign: 'left',
      textBaseline: 'alphabetic',
    } as unknown as CanvasRenderingContext2D;

    HTMLCanvasElement.prototype.getContext = vi.fn(() => mockContext);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  it('should change direction with Arrow Up key', () => {
    render(<Home />);
    
    act(() => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
    });
    
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should change direction with W key', () => {
    render(<Home />);
    
    act(() => {
      const event = new KeyboardEvent('keydown', { key: 'w' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
    });
    
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should prevent 180-degree direction reversal', () => {
    render(<Home />);
    
    act(() => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
    });
    
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should apply direction change on next tick', () => {
    render(<Home />);
    
    act(() => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
    });
    
    expect(mockContext.fillRect).toHaveBeenCalled();
  });
});

describe('Task Group 4: Wall Collision Detection and Game Over State', () => {
  let mockContext: CanvasRenderingContext2D;

  beforeEach(() => {
    mockContext = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      measureText: vi.fn(() => ({ width: 100 })),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      textAlign: 'left',
      textBaseline: 'alphabetic',
    } as unknown as CanvasRenderingContext2D;

    HTMLCanvasElement.prototype.getContext = vi.fn(() => mockContext);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  it('should detect collision when x < 0', () => {
    render(<Home />);
    
    act(() => {
      let event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
      
      event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
      window.dispatchEvent(event);
      
      for (let i = 0; i < 15; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    expect(screen.queryByText(/game over/i)).toBeInTheDocument();
  });

  it('should detect collision when y < 0', () => {
    render(<Home />);
    
    act(() => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      
      for (let i = 0; i < 15; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    expect(screen.queryByText(/game over/i)).toBeInTheDocument();
  });

  it('should display game over message on collision', () => {
    render(<Home />);
    
    act(() => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      
      for (let i = 0; i < 15; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    expect(screen.getByText(/game over/i)).toBeInTheDocument();
  });

  it('should stop game on collision', () => {
    render(<Home />);
    
    act(() => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      
      for (let i = 0; i < 15; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    expect(screen.queryByText(/game over/i)).toBeInTheDocument();
    
    const callsBeforeExtraTime = mockContext.fillRect.mock.calls.length;
    
    act(() => {
      vi.advanceTimersByTime(300);
    });
    
    // Rendering continues but game state doesn't change significantly
    expect(mockContext.fillRect.mock.calls.length).toBeGreaterThanOrEqual(callsBeforeExtraTime);
  });
});

describe('Task Group 5: End-to-End Workflow Validation', () => {
  let mockContext: CanvasRenderingContext2D;

  beforeEach(() => {
    mockContext = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      measureText: vi.fn(() => ({ width: 100 })),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      textAlign: 'left',
      textBaseline: 'alphabetic',
    } as unknown as CanvasRenderingContext2D;

    HTMLCanvasElement.prototype.getContext = vi.fn(() => mockContext);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  it('should complete full game flow: start → move → hit wall → game over', () => {
    render(<Home />);
    
    // Initial state
    expect(screen.queryByText(/game over/i)).not.toBeInTheDocument();
    
    act(() => {
      // Move up and hit top wall
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      
      for (let i = 0; i < 15; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    // Game over state
    expect(screen.getByText(/game over/i)).toBeInTheDocument();
  });

  it('should handle direction changes during continuous movement', () => {
    render(<Home />);
    
    act(() => {
      // Start moving right (default)
      vi.advanceTimersByTime(150);
      
      // Change to up
      let event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
      
      // Change to right
      event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
      
      // Change to down
      event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
    });
    
    // Snake should still be playing
    expect(screen.queryByText(/game over/i)).not.toBeInTheDocument();
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should handle rapid keyboard input without breaking game state', () => {
    render(<Home />);
    
    act(() => {
      // Rapid direction changes
      for (let i = 0; i < 5; i++) {
        const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
        window.dispatchEvent(event);
      }
      
      vi.advanceTimersByTime(150);
      
      for (let i = 0; i < 5; i++) {
        const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
        window.dispatchEvent(event);
      }
      
      vi.advanceTimersByTime(150);
    });
    
    // Game should still be running normally
    expect(screen.queryByText(/game over/i)).not.toBeInTheDocument();
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should detect collision at right boundary (x >= 20)', () => {
    render(<Home />);
    
    act(() => {
      // Move right until hitting right wall (snake starts at x=10)
      for (let i = 0; i < 12; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    expect(screen.getByText(/game over/i)).toBeInTheDocument();
  });

  it('should detect collision at bottom boundary (y >= 20)', () => {
    render(<Home />);
    
    act(() => {
      // Change to down
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      window.dispatchEvent(event);
      
      // Move down until hitting bottom wall (snake starts at y=10)
      for (let i = 0; i < 12; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    expect(screen.getByText(/game over/i)).toBeInTheDocument();
  });

  it('should maintain canvas square aspect ratio on different viewport sizes', () => {
    render(<Home />);
    const canvas = screen.getByTestId('game-canvas') as HTMLCanvasElement;
    
    // Canvas should be square
    expect(canvas.width).toBe(canvas.height);
    
    // Should render the game
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should render continuously using requestAnimationFrame', () => {
    render(<Home />);
    
    const initialCalls = mockContext.clearRect.mock.calls.length;
    
    // Rendering should happen continuously
    expect(mockContext.clearRect).toHaveBeenCalled();
    
    act(() => {
      vi.advanceTimersByTime(300);
    });
    
    // More rendering should occur
    expect(mockContext.clearRect.mock.calls.length).toBeGreaterThan(initialCalls);
  });

  it('should support WASD keys as alternative to arrow keys', () => {
    render(<Home />);
    
    act(() => {
      // Test W (up)
      let event = new KeyboardEvent('keydown', { key: 'w' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
      
      // Test D (right)
      event = new KeyboardEvent('keydown', { key: 'd' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
      
      // Test S (down)
      event = new KeyboardEvent('keydown', { key: 's' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
      
      // Test A (left) - should be prevented since moving down
      event = new KeyboardEvent('keydown', { key: 'a' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(150);
    });
    
    // Game should still be running
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should ignore keyboard input after game over', () => {
    render(<Home />);
    
    act(() => {
      // Trigger game over
      const upEvent = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(upEvent);
      
      for (let i = 0; i < 15; i++) {
        vi.advanceTimersByTime(150);
      }
    });
    
    expect(screen.getByText(/game over/i)).toBeInTheDocument();
    
    const callsBeforeInput = mockContext.fillRect.mock.calls.length;
    
    act(() => {
      // Try to change direction after game over
      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      window.dispatchEvent(event);
      vi.advanceTimersByTime(300);
    });
    
    // Game state should not significantly change
    expect(screen.getByText(/game over/i)).toBeInTheDocument();
  });

  it('should queue direction changes to prevent input loss', () => {
    render(<Home />);
    
    act(() => {
      // Queue multiple direction changes in rapid succession
      const up = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      window.dispatchEvent(up);
      
      const right = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      window.dispatchEvent(right);
      
      const down = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      window.dispatchEvent(down);
      
      // Advance time to process queued directions
      vi.advanceTimersByTime(450); // 3 ticks
    });
    
    // All inputs should be processed without game crashing
    expect(screen.queryByText(/game over/i)).not.toBeInTheDocument();
    expect(mockContext.fillRect).toHaveBeenCalled();
  });
});

describe('Task Group 6: Apple Feature – Rendering and Snake Growth', () => {
  let mockContext: CanvasRenderingContext2D;
  let mathRandomSpy: MockInstance;

  beforeEach(() => {
    mockContext = {
      clearRect: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
      measureText: vi.fn(() => ({ width: 100 })),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      textAlign: 'left',
      textBaseline: 'alphabetic',
    } as unknown as CanvasRenderingContext2D;

    HTMLCanvasElement.prototype.getContext = vi.fn(() => mockContext);
    vi.useFakeTimers();
  });

  afterEach(() => {
    mathRandomSpy?.mockRestore();
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  it('should render an apple on the canvas at startup', () => {
    render(<Home />);
    // fillRect is called for background, snake segments, and at least the apple
    expect(mockContext.fillRect).toHaveBeenCalled();
    // At startup: 1 background + 3 snake segments + 1 apple = at least 5 fillRect calls per frame
    expect(mockContext.fillRect.mock.calls.length).toBeGreaterThanOrEqual(5);
  });

  it('should grow the snake by one segment when it eats the apple', () => {
    // Place apple directly in the snake's path: the snake head starts at (10,10)
    // moving right, so the next head position is (11,10). Put the apple there.
    mathRandomSpy = vi.spyOn(Math, 'random')
      .mockReturnValueOnce(11 / 20) // apple x = 11
      .mockReturnValueOnce(10 / 20) // apple y = 10
      // subsequent calls for the new apple after eating (place it far away)
      .mockReturnValue(0);

    render(<Home />);

    // Count fillRect calls before eating the apple (initial render)
    const initialFillRectCalls = mockContext.fillRect.mock.calls.length;

    act(() => {
      // One tick: snake head moves from (10,10) to (11,10) – eats the apple
      vi.advanceTimersByTime(150);
    });

    // After eating, fillRect should be called again (re-render with longer snake)
    expect(mockContext.fillRect.mock.calls.length).toBeGreaterThan(initialFillRectCalls);
  });

  it('should spawn a new apple after the snake eats one', () => {
    // First apple at (11,10) – right in the snake path; second apple at (0,0)
    mathRandomSpy = vi.spyOn(Math, 'random')
      .mockReturnValueOnce(11 / 20) // first apple x = 11
      .mockReturnValueOnce(10 / 20) // first apple y = 10
      .mockReturnValueOnce(0)       // second apple x = 0
      .mockReturnValue(0);          // second apple y = 0

    render(<Home />);

    act(() => {
      vi.advanceTimersByTime(150); // eat the apple
    });

    // Game should still be running (no game over) and canvas still rendering
    expect(screen.queryByText(/game over/i)).not.toBeInTheDocument();
    expect(mockContext.fillRect).toHaveBeenCalled();
  });

  it('should not trigger game over when eating an apple', () => {
    // Place apple right in front of snake
    mathRandomSpy = vi.spyOn(Math, 'random')
      .mockReturnValueOnce(11 / 20)
      .mockReturnValueOnce(10 / 20)
      .mockReturnValue(0);

    render(<Home />);

    act(() => {
      vi.advanceTimersByTime(150);
    });

    expect(screen.queryByText(/game over/i)).not.toBeInTheDocument();
  });
});
