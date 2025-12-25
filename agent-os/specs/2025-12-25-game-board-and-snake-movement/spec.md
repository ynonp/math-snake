# Specification: Game Board and Snake Movement

## Goal
Create an interactive Snake game with HTML5 Canvas rendering, keyboard controls, continuous movement, and collision detection for game-over scenarios.

## User Stories
- As a player, I want to control a snake using arrow keys or WASD so that I can navigate the game board
- As a player, I want the snake to move continuously in one direction so that I don't have to repeatedly press keys
- As a player, I want to see a "Game Over" message when I hit a wall so that I know the game has ended

## Specific Requirements

**Game Board Canvas**
- Render a 20x20 grid using HTML5 Canvas API
- Scale responsively to different screen sizes while maintaining aspect ratio
- Maintain fixed grid structure (20x20 cells) regardless of canvas pixel dimensions
- Use requestAnimationFrame for smooth rendering loop
- Center the canvas on the page with appropriate spacing

**Snake Entity**
- Initialize snake with 3 segments positioned at the center of the board (grid position 10,10)
- Snake starts moving right (east direction) automatically
- Each segment occupies exactly one grid cell
- Visually distinguish the snake head from body segments
- Update snake position every 150ms (game tick interval)

**Keyboard Input System**
- Listen for both Arrow keys (↑↓←→) and WASD keys
- Map W/↑ to up, A/← to left, S/↓ to down, D/→ to right
- Store the current direction in game state
- Prevent 180-degree direction reversals (cannot go left while moving right, or up while moving down)
- Queue direction changes to prevent input loss during rapid key presses

**Continuous Movement**
- Snake moves automatically in the current direction at 150ms intervals
- Movement continues without requiring key presses
- New direction applies on the next game tick after key press
- Movement stops only when game over condition is met

**Wall Collision Detection**
- Check if snake head position exceeds grid boundaries (0-19 for both x and y)
- Collision occurs when head x < 0, x > 19, y < 0, or y > 19
- Trigger game over immediately upon collision detection
- Stop all game loop updates when collision is detected

**Game Over State**
- Display "Game Over" message overlaid on the canvas
- Stop snake movement and input processing
- Maintain final game state visible on screen
- Use clear, readable typography for the message
- Center the message on the canvas

**State Management**
- Use React hooks (useState, useEffect, useRef) for game state
- Track snake segments as array of {x, y} positions
- Track current direction (up, down, left, right)
- Track game status (playing, gameOver)
- Use useRef for canvas element and animation frame ID

**Responsive Design**
- Calculate canvas size based on viewport dimensions
- Maintain square aspect ratio for the game board
- Scale grid cell size proportionally to canvas size
- Support desktop screen sizes (tablet and mobile keyboard-only for now)

## Visual Design

No visual assets provided.

## Existing Code to Leverage

**Next.js Page Component Pattern**
- Follow the structure in `app/page.tsx` for creating the game page component
- Use TypeScript with proper type definitions
- Export default function for the page component

**Tailwind CSS Styling**
- Use Tailwind utility classes from `app/globals.css` for layout and styling
- Apply responsive design utilities (flex, items-center, justify-center, min-h-screen)
- Use existing CSS custom properties for colors (--background, --foreground)
- Follow the dark mode pattern established in globals.css with media queries

**Layout Structure**
- Reuse the centered layout pattern from existing `app/layout.tsx`
- Apply font variables (geistSans, geistMono) consistently
- Maintain the existing metadata structure for SEO

## Out of Scope
- Apple/food spawning and eating mechanics
- Math question modal that appears after eating
- Score tracking and display
- Snake growth when eating food
- Self-collision detection (snake hitting its own body)
- Pause/resume functionality
- Game restart button
- Difficulty levels or speed adjustments
- Sound effects or audio
- Mobile touch controls
- High score persistence
- Visual effects or animations beyond basic rendering
