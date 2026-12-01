import { MazeCell, MazeDefinition, Position } from '../types/game';

/**
 * Creates a raw grid with all internal and external walls closed.
 */
export function createGridWithAllWalls(rows: number, cols: number): MazeCell[][] {
  const grid: MazeCell[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: MazeCell[] = [];
    for (let c = 0; c < cols; c++) {
      row.push({
        row: r,
        col: c,
        walls: { top: true, right: true, bottom: true, left: true },
        isStart: r === 0 && c === 0,
        isExit: r === rows - 1 && c === cols - 1,
      });
    }
    grid.push(row);
  }
  return grid;
}

/**
 * Safely removes the wall between two adjacent cells.
 */
export function removeWallBetween(cell1: MazeCell, cell2: MazeCell): void {
  const dr = cell2.row - cell1.row;
  const dc = cell2.col - cell1.col;

  if (dr === -1 && dc === 0) {
    // cell2 is above cell1
    cell1.walls.top = false;
    cell2.walls.bottom = false;
  } else if (dr === 1 && dc === 0) {
    // cell2 is below cell1
    cell1.walls.bottom = false;
    cell2.walls.top = false;
  } else if (dr === 0 && dc === 1) {
    // cell2 is to the right of cell1
    cell1.walls.right = false;
    cell2.walls.left = false;
  } else if (dr === 0 && dc === -1) {
    // cell2 is to the left of cell1
    cell1.walls.left = false;
    cell2.walls.right = false;
  }
}

/**
 * Curated 8x8 Predefined Garden Maze
 * Handcrafted with multi-cell branches to showcase backtracking from dead ends
 */
export function getPredefinedMaze(): MazeDefinition {
  const rows = 8;
  const cols = 8;
  const grid = createGridWithAllWalls(rows, cols);

  const passages: [number, number, number, number][] = [
    // --- Initial fork from start (0,0) ---
    [0, 0, 0, 1],
    [0, 1, 0, 2],
    // Dead End 1 branch:
    [0, 2, 0, 3],
    [0, 3, 1, 3],
    [1, 3, 1, 4],
    [1, 4, 1, 5],
    [1, 5, 0, 5], // Dead end at (0,5)!

    // Main downward branch from (0,2):
    [0, 2, 1, 2],
    [1, 2, 2, 2],
    [2, 2, 2, 1],
    [2, 1, 1, 1],
    [1, 1, 1, 0],
    [1, 0, 2, 0],
    [2, 0, 3, 0],
    [3, 0, 4, 0], // Dead end at (4,0)!

    // Alternate branch from (2,2):
    [2, 2, 2, 3],
    [2, 3, 3, 3],
    // Branch from (3,3) going right:
    [3, 3, 3, 4],
    [3, 4, 4, 4],
    [4, 4, 4, 3],
    [4, 3, 5, 3],
    [5, 3, 5, 2],
    [5, 2, 6, 2], // Dead end at (6,2)!

    // Branch from (3,4) going down-right towards exit:
    [3, 4, 3, 5],
    [3, 5, 4, 5],
    [4, 5, 5, 5],
    [5, 5, 5, 4], // Dead end at (5,4)!

    // Continuation to exit from (5,5):
    [5, 5, 6, 5],
    [6, 5, 6, 6],
    // False fork at (6,6) going up:
    [6, 6, 5, 6],
    [5, 6, 4, 6],
    [4, 6, 3, 6],
    [3, 6, 2, 6],
    [2, 6, 2, 7], // Dead end at (2,7)!

    // Continuation from (6,6) to exit:
    [6, 6, 7, 6],
    [7, 6, 7, 7], // EXIT CELL B at (7,7)!

    // Extra passages:
    [0, 3, 0, 4],
    [0, 6, 0, 7],
    [0, 7, 1, 7],
    [6, 2, 6, 1],
    [6, 1, 7, 1],
    [7, 1, 7, 2],
    [6, 5, 7, 5],
    [7, 5, 7, 4],
    [7, 4, 6, 4],
  ];

  for (const [r1, c1, r2, c2] of passages) {
    if (grid[r1] && grid[r1][c1] && grid[r2] && grid[r2][c2]) {
      removeWallBetween(grid[r1][c1], grid[r2][c2]);
    }
  }

  return {
    id: 'garden-8x8',
    name: 'Garden Hedge Maze (8×8)',
    rows,
    cols,
    start: { row: 0, col: 0 },
    exit: { row: 7, col: 7 },
    cells: grid,
    description: 'Curated 8×8 hedge maze with dead ends.',
  };
}

/**
 * Procedural Randomized Garden Maze Generator
 * Generates a guaranteed solvable maze of any size (6x6, 8x8, 10x10, 12x12).
 */
export function generateGardenMaze(size: number = 8): MazeDefinition {
  const rows = size;
  const cols = size;
  const grid = createGridWithAllWalls(rows, cols);
  const visited: boolean[][] = Array.from({ length: rows }, () => Array(cols).fill(false));

  const stack: Position[] = [];
  const start: Position = { row: 0, col: 0 };
  const exit: Position = { row: rows - 1, col: cols - 1 };

  visited[0][0] = true;
  stack.push(start);

  const getUnvisitedNeighbours = (pos: Position): { pos: Position; cell: MazeCell }[] => {
    const neighbours: { pos: Position; cell: MazeCell }[] = [];
    const deltas = [
      { dr: -1, dc: 0 }, // Up
      { dr: 0, dc: 1 },  // Right
      { dr: 1, dc: 0 },  // Down
      { dr: 0, dc: -1 }, // Left
    ];

    for (const { dr, dc } of deltas) {
      const nr = pos.row + dr;
      const nc = pos.col + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc]) {
        neighbours.push({
          pos: { row: nr, col: nc },
          cell: grid[nr][nc],
        });
      }
    }
    return neighbours;
  };

  while (stack.length > 0) {
    const current = stack[stack.length - 1];
    const neighbours = getUnvisitedNeighbours(current);

    if (neighbours.length > 0) {
      const chosen = neighbours[Math.floor(Math.random() * neighbours.length)];
      removeWallBetween(grid[current.row][current.col], chosen.cell);
      visited[chosen.pos.row][chosen.pos.col] = true;
      stack.push(chosen.pos);
    } else {
      stack.pop();
    }
  }

  return {
    id: `garden-${rows}x${cols}-${Date.now()}`,
    name: `Garden Hedge Maze (${rows}×${cols})`,
    rows,
    cols,
    start,
    exit,
    cells: grid,
    description: `Botanical hedge maze of size ${rows}×${cols} with guaranteed exit.`,
  };
}
