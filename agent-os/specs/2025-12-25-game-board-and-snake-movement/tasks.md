# Task Breakdown: Game Board and Snake Movement

## Overview
Total Tasks: 4 task groups with 24 sub-tasks

## Task List

### Game Foundation

#### Task Group 1: Canvas Setup and Rendering Infrastructure
**Dependencies:** None

- [x] 1.0 Complete canvas rendering infrastructure
  - [x] 1.1 Write 2-8 focused tests for canvas rendering
    - Test canvas element initialization
    - Test grid dimensions are 20x20
    - Test canvas renders on mount
    - Test responsive scaling maintains aspect ratio
    - Limit to maximum 8 focused tests
  - [x] 1.2 Create game page component structure
    - Create new component in `app/page.tsx`
    - Use TypeScript with proper type definitions
    - Follow Next.js page component pattern
    - Export default function
  - [x] 1.3 Initialize HTML5 Canvas element
    - Create canvas ref using useRef
    - Set up canvas element in JSX
    - Get 2D rendering context
    - Configure canvas dimensions
  - [x] 1.4 Implement responsive canvas sizing
    - Calculate canvas size based on viewport
    - Maintain square aspect ratio
    - Scale grid cell size proportionally
    - Support desktop screen sizes
  - [x] 1.5 Set up game rendering loop
    - Use requestAnimationFrame for smooth rendering
    - Clear canvas on each frame
    - Render 20x20 grid structure
    - Store animation frame ID in useRef
  - [x] 1.6 Apply Tailwind CSS layout styling
    - Center canvas on page with flex utilities
    - Use min-h-screen for full viewport height
    - Apply appropriate spacing
    - Follow existing globals.css patterns
  - [x] 1.7 Ensure canvas rendering tests pass
    - Run ONLY the tests written in 1.1
    - Verify canvas initializes correctly
    - Verify grid renders properly
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 1.1 pass
- Canvas element renders on page
- 20x20 grid structure is visible
- Canvas scales responsively while maintaining aspect ratio
- Rendering loop runs smoothly using requestAnimationFrame

### Snake System

#### Task Group 2: Snake Entity and Movement Logic
**Dependencies:** Task Group 1

- [x] 2.0 Complete snake entity and movement system
  - [x] 2.1 Write 2-8 focused tests for snake functionality
    - Test snake initializes with 3 segments at center
    - Test snake starts moving right
    - Test snake moves automatically every 150ms
    - Test snake head position updates correctly
    - Test visual distinction between head and body
    - Limit to maximum 8 focused tests
  - [x] 2.2 Define snake state structure
    - Create type definition for snake segment {x, y}
    - Initialize snake state with useState
    - Start with 3 segments at center position (10, 10)
    - Set initial direction to 'right'
  - [x] 2.3 Implement snake rendering
    - Render each segment at correct grid position
    - Scale segment size to grid cell dimensions
    - Visually distinguish head from body segments
    - Use contrasting colors for clarity
  - [x] 2.4 Implement continuous movement logic
    - Set up 150ms interval using useEffect
    - Update snake position based on current direction
    - Move head in current direction
    - Update body segments to follow head
    - Stop movement when game over
  - [x] 2.5 Ensure snake movement tests pass
    - Run ONLY the tests written in 2.1
    - Verify snake renders with 3 segments
    - Verify continuous movement works
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 2.1 pass
- Snake initializes with 3 segments at center (10, 10)
- Snake moves automatically in current direction
- Snake updates position every 150ms
- Head is visually distinct from body segments

### Input Controls

#### Task Group 3: Keyboard Input and Direction Control
**Dependencies:** Task Group 2

- [x] 3.0 Complete keyboard input system
  - [x] 3.1 Write 2-8 focused tests for input handling
    - Test Arrow keys change direction
    - Test WASD keys change direction
    - Test direction reversal prevention (no 180° turns)
    - Test direction change applies on next tick
    - Limit to maximum 8 focused tests
  - [x] 3.2 Set up keyboard event listeners
    - Add keydown event listener using useEffect
    - Listen for Arrow keys (↑↓←→)
    - Listen for WASD keys
    - Clean up listener on component unmount
  - [x] 3.3 Implement direction mapping
    - Map W/↑ to 'up'
    - Map A/← to 'left'
    - Map S/↓ to 'down'
    - Map D/→ to 'right'
  - [x] 3.4 Implement direction reversal prevention
    - Prevent left when moving right
    - Prevent right when moving left
    - Prevent up when moving down
    - Prevent down when moving up
  - [x] 3.5 Update direction state on valid key press
    - Store direction in state
    - Apply direction change on next game tick
    - Queue direction changes to prevent input loss
  - [x] 3.6 Ensure keyboard input tests pass
    - Run ONLY the tests written in 3.1
    - Verify arrow keys work
    - Verify WASD keys work
    - Verify reversal prevention works
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 3.1 pass
- Both Arrow keys and WASD control snake direction
- Cannot reverse direction (e.g., left while moving right)
- Direction changes apply smoothly on next tick
- No input loss during rapid key presses

### Collision and Game Over

#### Task Group 4: Wall Collision Detection and Game Over State
**Dependencies:** Task Group 3

- [x] 4.0 Complete collision detection and game over system
  - [x] 4.1 Write 2-8 focused tests for collision and game over
    - Test wall collision when x < 0
    - Test wall collision when x > 19
    - Test wall collision when y < 0
    - Test wall collision when y > 19
    - Test game over message displays on collision
    - Test game stops on collision
    - Limit to maximum 8 focused tests
  - [x] 4.2 Implement wall collision detection
    - Check snake head position each tick
    - Detect collision when x < 0 or x > 19
    - Detect collision when y < 0 or y > 19
    - Trigger game over immediately on detection
  - [x] 4.3 Create game status state management
    - Add game status state (playing, gameOver)
    - Initialize status to 'playing'
    - Update to 'gameOver' on collision
    - Use status to control game loop
  - [x] 4.4 Implement game over UI
    - Display "Game Over" message overlay on canvas
    - Center message on canvas
    - Use clear, readable typography
    - Maintain final game state visible
  - [x] 4.5 Stop game loop on game over
    - Stop movement updates when gameOver
    - Stop processing keyboard input when gameOver
    - Cancel animation frame when gameOver
    - Maintain final snake position on screen
  - [x] 4.6 Ensure collision detection tests pass
    - Run ONLY the tests written in 4.1
    - Verify all wall collisions detected
    - Verify game over message displays
    - Verify game stops correctly
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 4.1 pass
- Wall collisions detected on all four borders
- Game over message displays immediately on collision
- Game loop stops when game over occurs
- Final game state remains visible on screen

### Integration Testing

#### Task Group 5: End-to-End Workflow Validation
**Dependencies:** Task Groups 1-4

- [x] 5.0 Review existing tests and fill critical gaps only
  - [x] 5.1 Review tests from Task Groups 1-4
    - Review the 2-8 tests from canvas rendering (Task 1.1)
    - Review the 2-8 tests from snake movement (Task 2.1)
    - Review the 2-8 tests from input handling (Task 3.1)
    - Review the 2-8 tests from collision detection (Task 4.1)
    - Total existing tests: approximately 8-32 tests
  - [x] 5.2 Analyze test coverage gaps for this feature only
    - Identify critical user workflows that lack coverage
    - Focus ONLY on gaps related to game board and snake movement
    - Do NOT assess entire application test coverage
    - Prioritize end-to-end game play workflows
  - [x] 5.3 Write up to 10 additional strategic tests maximum
    - Test complete game flow: start → move → hit wall → game over
    - Test direction changes during continuous movement
    - Test responsive canvas with different viewport sizes
    - Test rapid keyboard input doesn't break game state
    - Add maximum of 10 new tests to fill critical gaps
    - Do NOT write comprehensive coverage for all scenarios
  - [x] 5.4 Run feature-specific tests only
    - Run ONLY tests related to this spec's feature
    - Expected total: approximately 18-42 tests maximum
    - Do NOT run the entire application test suite
    - Verify all critical workflows pass

**Acceptance Criteria:**
- All feature-specific tests pass (approximately 18-42 tests total)
- Critical user workflows for game board and snake movement are covered
- No more than 10 additional tests added when filling in testing gaps
- Testing focused exclusively on this spec's feature requirements
- Complete game flow works end-to-end

## Execution Order

Recommended implementation sequence:
1. Canvas Setup and Rendering Infrastructure (Task Group 1)
2. Snake Entity and Movement Logic (Task Group 2)
3. Keyboard Input and Direction Control (Task Group 3)
4. Wall Collision Detection and Game Over State (Task Group 4)
5. End-to-End Workflow Validation (Task Group 5)

## Technical Notes

**State Management:**
- Use React hooks (useState, useEffect, useRef)
- Track snake segments as array of {x, y} positions
- Track current direction (up, down, left, right)
- Track game status (playing, gameOver)

**Performance Considerations:**
- Use requestAnimationFrame for rendering loop
- Use useRef for canvas element and animation frame ID
- Clean up event listeners and intervals on unmount
- Optimize canvas drawing to reduce repaints

**Styling Approach:**
- Use Tailwind CSS utility classes for layout
- Follow existing globals.css patterns
- Apply CSS custom properties (--background, --foreground)
- Maintain dark mode compatibility
