# Spec Requirements: Game Board and Snake Movement

## Initial Description
Game Board and Snake Movement — Implement the core game canvas with snake entity that responds to arrow key controls, moves continuously, and detects wall collisions for game over.

## Requirements Discussion

### First Round Questions

**Q1:** I assume the game board should be a fixed grid (like 20x20 cells) rendered using HTML5 Canvas for smooth animations. Is that correct, or would you prefer CSS Grid for simpler DOM-based rendering?
**Answer:** Yes, HTML5 Canvas with fixed grid (20x20 cells).

**Q2:** I'm thinking the snake should start at 3 segments in the center of the board, moving right initially at a moderate speed (around 150ms per move). Should we use these defaults, or do you have specific preferences for starting length, position, and speed?
**Answer:** Yes, use these defaults (3 segments, center position, moving right, 150ms speed).

**Q3:** For arrow key controls, I assume we should use standard WASD or Arrow keys with the ability to prevent the snake from reversing direction (e.g., can't press left while moving right). Is that the expected behavior?
**Answer:** Yes, support both Arrow keys and WASD. Prevent reversing direction.

**Q4:** The snake should move continuously in the current direction without requiring constant key presses, correct? Once a direction is set, it keeps moving until a new direction is pressed?
**Answer:** Yes, continuous movement in current direction.

**Q5:** For wall collisions, I assume hitting any of the four borders should immediately trigger game over and stop the game. Should we display a "Game Over" message, or just halt the game state for now?
**Answer:** Yes, display a "Game Over" message on wall collision.

**Q6:** Should the game board be responsive (scale to different screen sizes) or have a fixed pixel dimension optimized for desktop? And should it support mobile touch controls, or keyboard-only for now?
**Answer:** Responsive - scale to different screen sizes.

**Q7:** Are there any features explicitly out of scope for this first implementation? For example: pause functionality, difficulty settings, sound effects, or animation effects?
**Answer:** No features explicitly out of scope mentioned.

### Existing Code to Reference

No similar existing features identified for reference.

## Visual Assets

No visual assets provided.

## Requirements Summary

### Functional Requirements
- **Game Board**: 20x20 grid rendered on HTML5 Canvas
- **Responsive Design**: Canvas scales to different screen sizes while maintaining grid structure
- **Snake Entity**: Starts with 3 segments at center of board
- **Initial Movement**: Snake moves right at start with 150ms interval per move
- **Continuous Movement**: Snake moves automatically in current direction without key press required
- **Keyboard Controls**: Support both Arrow keys (↑↓←→) and WASD for direction changes
- **Direction Reversal Prevention**: Cannot reverse direction (e.g., can't go left while moving right)
- **Wall Collision Detection**: Detect when snake head hits any of the four board borders
- **Game Over State**: Display "Game Over" message when wall collision occurs
- **Game Halt**: Stop game loop when game over condition is met

### Reusability Opportunities

No existing components or patterns identified. This is the first feature being built for the game.

### Scope Boundaries

**In Scope:**
- HTML5 Canvas game board (20x20 grid)
- Snake rendering and movement system
- Keyboard input handling (Arrow keys + WASD)
- Continuous automatic movement
- Wall collision detection
- Game over state with message display
- Responsive canvas sizing

**Out of Scope:**
- Apple spawning (separate feature)
- Math question modal (separate feature)
- Score tracking (separate feature)
- Snake growth mechanism (separate feature)
- Self-collision detection (separate feature)
- Pause functionality (may be added later)
- Sound effects (may be added later)
- Mobile touch controls (keyboard-only for now)

### Technical Considerations
- **Tech Stack**: Next.js 16, React 19, TypeScript 5, Tailwind CSS 4
- **Rendering**: HTML5 Canvas with requestAnimationFrame for smooth game loop
- **State Management**: React hooks (useState, useEffect, useReducer)
- **Keyboard Events**: Browser keyboard event listeners
- **Responsive Approach**: Canvas should scale while maintaining aspect ratio and grid proportions
- **Pure Client-Side**: No backend required, all game logic runs in browser
