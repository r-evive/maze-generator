import { useMemo, type Ref } from 'react';
import Block from '../Block/Block';
import type { TMaze } from '../../types/maze';

type TMazeProps = {
	maze: TMaze;
}

const Maze = ({maze}: TMazeProps) => {
	const generateMaze = useMemo(() => {
		const colLength = maze.length;

		return maze.map((row, rIndex) => {
			const rowLength = row.length;

			return row.map((column, cIndex) => {
				return <Block isFilled={column === 1}
					key={`${rIndex}_${cIndex}`}
					isFirst={rIndex === 0 && cIndex === 0}
					isLast={(rIndex === colLength - 1) && (cIndex === rowLength - 1)}
				/>
			})
		})
	}, [maze])

	const getGridSize = useMemo(() => {
		const rows = maze.length
		const columns = maze?.[0]?.length || 0;
		return {
			gridTemplateRows: `repeat(${rows}, 1fr)`,
			gridTemplateColumns: `repeat(${columns}, 1fr)`,
		}
	}, [maze])

	return (
		<div className="maze" id="maze" style={getGridSize}>
			{generateMaze}
		</div>
	)
}

export default Maze
