# Product Roadmap

1. [ ] Game Board and Snake Movement — Implement the core game canvas with snake entity that responds to arrow key controls, moves continuously, and detects wall collisions for game over. `S`
2. [ ] Apple Spawning and Collision — Add apple entity that spawns at random positions on the board, detects when snake head collides with it, and triggers apple consumption. `XS`
3. [ ] Math Question Modal — Create a modal UI that displays multiplication questions (randomly generated from 1-100 range), pauses game state, and accepts text input for answers. `S`
4. [ ] Answer Validation and Feedback — Implement answer checking logic that validates user input, provides immediate feedback (correct/incorrect), and only resumes game on correct answers. `XS`
5. [ ] Snake Growth Mechanism — Add snake body growth functionality that increases snake length by one segment each time an apple is eaten and a question is answered correctly. `S`
6. [ ] Score Tracking — Display current score that increments with each correct answer, persists during gameplay session, and shows final score on game over. `XS`
7. [ ] Self-Collision Detection — Implement game over logic when snake head collides with its own body, allowing the game to increase in difficulty as snake grows. `XS`
8. [ ] Game Restart Functionality — Add restart button and keyboard shortcut that resets game state, clears score, and reinitializes snake and apple positions. `XS`

> Notes
> - Order items by technical dependencies and product architecture
> - Each item should represent an end-to-end (frontend + backend) functional and testable feature
