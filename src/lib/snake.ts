import type { ThemeMode } from './types';

export interface SnakeController {
	steer: (x: number, y: number) => void;
	destroy: () => void;
}

export function createSnakeGame(
	canvas: HTMLCanvasElement,
	getTheme: () => ThemeMode,
	onScore: (score: number) => void
): SnakeController {
	const ctx = canvas.getContext('2d');
	if (!ctx) {
		return { steer: () => {}, destroy: () => {} };
	}

	const GRID_COLS = 15;
	const GRID_ROWS = 18;
	let snake = [{ x: 5, y: 5 }];
	let dx = 1;
	let dy = 0;
	let food = randomFood();
	let frame = 0;
	let rafId = 0;
	let score = 0;

	function randomFood(): { x: number; y: number } {
		return {
			x: Math.floor(Math.random() * GRID_COLS),
			y: Math.floor(Math.random() * GRID_ROWS)
		};
	}

	function setSize(): void {
		canvas.width = canvas.clientWidth || 160;
		canvas.height = canvas.clientHeight || 190;
	}

	function steer(x: number, y: number): void {
		if (x !== 0 && dx === 0) {
			dx = x;
			dy = 0;
		}
		if (y !== 0 && dy === 0) {
			dx = 0;
			dy = y;
		}
	}

	function handleKey(event: KeyboardEvent): void {
		if (event.key === 'ArrowLeft') steer(-1, 0);
		if (event.key === 'ArrowRight') steer(1, 0);
		if (event.key === 'ArrowUp') steer(0, -1);
		if (event.key === 'ArrowDown') steer(0, 1);
	}

	function draw(): void {
		if (!ctx) return;
		const cw = canvas.width / GRID_COLS;
		const ch = canvas.height / GRID_ROWS;
		const isDark = getTheme() === 'dark';

		ctx.fillStyle = isDark ? '#181a17' : '#e6e4dc';
		ctx.fillRect(0, 0, canvas.width, canvas.height);

		ctx.fillStyle = isDark ? '#6ea889' : '#2c5c45';
		for (const segment of snake) {
			ctx.fillRect(segment.x * cw + 1, segment.y * ch + 1, cw - 2, ch - 2);
		}

		ctx.fillStyle = isDark ? '#eceae2' : '#121210';
		ctx.fillRect(food.x * cw + 2, food.y * ch + 2, cw - 4, ch - 4);
	}

	function step(): void {
		const head = { x: snake[0].x + dx, y: snake[0].y + dy };
		snake.unshift(head);

		if (head.x === food.x && head.y === food.y) {
			score += 1;
			onScore(score);
			food = randomFood();
		} else {
			snake.pop();
		}

		const hitWall = head.x < 0 || head.x >= GRID_COLS || head.y < 0 || head.y >= GRID_ROWS;
		const hitSelf = snake.slice(1).some((s) => s.x === head.x && s.y === head.y);
		if (hitWall || hitSelf) {
			snake = [{ x: 5, y: 5 }];
			dx = 1;
			dy = 0;
			score = 0;
			onScore(score);
		}
	}

	function loop(): void {
		rafId = requestAnimationFrame(loop);
		if (++frame < 16) return;
		frame = 0;
		draw();
		step();
	}

	setSize();
	window.addEventListener('keydown', handleKey);
	window.addEventListener('resize', setSize);
	rafId = requestAnimationFrame(loop);

	return {
		steer,
		destroy: () => {
			cancelAnimationFrame(rafId);
			window.removeEventListener('keydown', handleKey);
			window.removeEventListener('resize', setSize);
		}
	};
}
