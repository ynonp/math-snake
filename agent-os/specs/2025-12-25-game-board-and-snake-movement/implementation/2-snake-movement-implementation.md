# Implementation Report: Snake Entity and Movement Logic

**Task Group:** 2
**Date:** December 25, 2025
**Status:** ✅ Complete

## Summary

Implemented the snake entity with 3 initial segments, automatic continuous movement at 150ms intervals, and visual distinction between head and body.

## Implementation Details

### Components Modified
- [app/page.tsx](../../../app/page.tsx) - Added snake state and movement logic

### Key Features Implemented

1. **Snake State Structure**
   - Defined `Position` type: `{ x: number; y: number }`
   - Initialized snake with 3 segments starting at center (10, 10)
   - Snake body follows head in array order

2. **Movement System**
   - Implemented 150ms game tick using `setInterval`
   - Snake moves automatically in current direction without key input
   - Head calculates new position based on direction
   - Body segments follow by shifting positions

3. **Visual Rendering**
   - Head rendered in bright green (#22c55e)
   - Body segments in darker green (#16a34a)
   - Segments scaled to grid cell size with 1px padding for visual separation

4. **State Management**
   - Direction stored in ref to prevent queue-related race conditions
   - Game tick properly cleaned up on unmount and game over
   - Movement stops when gameStatus changes to 'gameOver'

### Tests Written
- ✅ Snake initializes with 3 segments at center
- ✅ Snake starts moving right
- ✅ Snake moves automatically every 150ms
- ✅ Snake head position updates correctly

**Total Tests:** 4/4 passing

## Code Structure

```typescript
// Snake state
const [snake, setSnake] = useState<Position[]>([
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
]);

// Movement interval
useEffect(() => {
  if (gameStatus !== 'playing') return;
  
  gameTickRef.current = setInterval(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      let newHead: Position;
      
      // Calculate based on direction...
      
      const newSnake = [newHead, ...prevSnake.slice(0, -1)];
      return newSnake;
    });
  }, GAME_TICK_INTERVAL);
  
  return () => clearInterval(gameTickRef.current);
}, [gameStatus]);

// Rendering
snake.forEach((segment, index) => {
  ctx.fillStyle = index === 0 ? '#22c55e' : '#16a34a';
  ctx.fillRect(
    segment.x * cellSize + 1,
    segment.y * cellSize + 1,
    cellSize - 2,
    cellSize - 2
  );
});
```

## Acceptance Criteria Met
✅ All 4 tests pass  
✅ Snake initializes with 3 segments at (10, 10)  
✅ Automatic movement in current direction  
✅ 150ms update interval  
✅ Head visually distinct from body

## Notes
- Snake doesn't grow in this implementation (growth will be added with food mechanic)
- Movement uses array slicing to maintain constant length
- Refs used for animation frame and interval IDs ensure proper cleanup
