import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Block from "./components/Block/Block"
import Maze from "./components/Maze/Maze"
import MazeGenerator from "./classes/MazeGenerator";
import { useMazeContext } from "./components/MazeContext";
import Settings from "./components/Settings/Settings";
import Generate from "./components/Generate/Generate";
import Loader from "./components/Loader/Loader";
import Save from "./components/Save/Save";
import DFSMaze from "./classes/DFSMaze";
import { validateMazeSize } from "./utils/utils";

function App() {
	const [maze, setMaze] = useState<number[][]>([]);
	const {size, id} = useMazeContext();
	const [isLoading, setIsLoading] = useState<boolean>(false);


	const handleGenerate = useCallback(() => {
		setIsLoading(true);
		setMaze([])

		const _size = validateMazeSize(size);

		const mazeGen = new MazeGenerator(new DFSMaze({rows: _size, cols: _size}));

		mazeGen.generate().then((maze) => {
			setMaze(maze);
			setIsLoading(false);
		})
	}, [size])

	useEffect(() => {
		handleGenerate();
	}, [id, handleGenerate])

	return (
		<div className="app">
			<h1>Select maze size:</h1>
			<Settings/>
			<div className="buttons">
				<Generate/>
				<Save/>
			</div>
			{isLoading ? <Loader/> : <Maze maze={maze}/>}
		</div>
	)
}

export default App
