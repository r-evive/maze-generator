import type { TLocation, TMaze, TMazeProps } from "../types/maze";
import type { GenerationAlgorithm } from "./GenerationAlgorithm";

type TDirection = 'top' | 'right' | 'bottom' | 'left';

type TMazeNeighbour = TLocation & {
	type: TDirection,
}

type TOperations = {
	[key in TDirection]: number[]
}


class DFSMaze implements GenerationAlgorithm{
	private rows: number;
	private cols: number;
	private maze: TMaze;
	private visited: Map<string, boolean>;

	constructor({rows, cols}: TMazeProps){
		this.rows = rows;
		this.cols = cols;
		this.maze = [];
		this.visited = new Map<string, true>();
	}


	initGrid(){
		this.maze = Array.from({length: this.rows}, (_, r) => {
			return Array.from({length: this.cols}, (_, c) => (r === 0 && c === 0 ? 0 : 1))
		})
	}


	#shuffle(array: TMazeNeighbour[]) {
		let currentIndex = array.length;

		while (currentIndex != 0) {

			let randomIndex = Math.floor(Math.random() * currentIndex);
			currentIndex--;

			[array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
		}

		return array;
	}

	#addPassage(direction: TDirection, prevLocation: TLocation){
		const operations: TOperations = {
			top: [0, -1],
			bottom: [0, 1],
			left: [-1, 0],
			right: [1, 0]
		};

		const operation = operations[direction];

		this.maze[prevLocation.y + operation[1]][prevLocation.x + operation[0]] = 0;
	}

	#backtracker(x: number, y: number){
		this.visited.set(`${y}_${x}`, true);

		const neighbours: TMazeNeighbour[] = this.#shuffle([
			{type: 'top', y: y - 2, x: x,},
			{type: 'right', y: y, x: x + 2,},
			{type: 'bottom', y: y + 2, x: x,},
			{type: 'left', y: y, x: x - 2,}
		])

		for(const neighbour of neighbours){
			if((neighbour.x) < 0 || neighbour.y < 0 || neighbour.x >= this.rows || neighbour.y >= this.cols)
				continue;

			if(this.visited.has(`${neighbour.y}_${neighbour.x}`))
				continue;

			this.#addPassage(neighbour.type, {x: x, y: y})
			this.maze[neighbour.y][neighbour.x] = 0;

			this.#backtracker(neighbour.x, neighbour.y);
		}
	}

	generate(){
		this.#backtracker(0,0);
		return this.maze;
	}

}



export default DFSMaze;