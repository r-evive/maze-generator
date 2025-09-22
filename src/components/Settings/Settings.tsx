import { useCallback, type ChangeEvent } from 'react';
import { useMazeContext } from '../MazeContext';

const Settings = () => {
	const mazeContext = useMazeContext();

	const handleSizeChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		let value = event.currentTarget.value;
		let parsedValue = parseInt(value);

		mazeContext.setSize(parsedValue);
	}, []);


	return (
		<div className='maze-settings'>
			<div className="maze-option">
				<label>Size:</label>
				<input type="number" min={1} step={2} value={mazeContext.size} name='size' onChange={handleSizeChange}/>
			</div>
		</div>
	)
}

export default Settings