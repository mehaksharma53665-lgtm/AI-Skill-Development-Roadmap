# AI Skill Development Roadmap

A beginner-friendly, neon-themed roadmap website built with HTML, CSS, JavaScript, Node.js and Express.

## Requirements
- Node.js (LTS): https://nodejs.org/
- Visual Studio Code: https://code.visualstudio.com/

## Run the project
1. Open this folder in VS Code.
2. Open Terminal > New Terminal.
3. Run `npm install` once.
4. Run `npm start`.
5. Open `http://localhost:3000` in your browser.

## API endpoints
- `GET /api/health` - checks whether the server is running.
- `GET /api/roadmap` - returns all roadmap modules.
- `GET /api/roadmap?level=beginner` - filters by level.
- `GET /api/roadmap?search=python` - searches roadmap topics.

## Edit the roadmap
Open `data/roadmap.json` and edit the modules. Keep each module's `id`, `title`, `level`, `duration`, `icon`, `description`, `topics` and `resources` fields.

## Notes
- Learning progress is saved in the browser using localStorage.
- Roadmap content is stored locally in JSON and served through the Express API.
- No API key is required for this starter project.
- Never put private API keys in frontend JavaScript or public GitHub repositories.
