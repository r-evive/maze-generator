import React from 'react'
import { useMazeContext } from '../MazeContext'

const Generate = () => {
	const { setId } = useMazeContext()

	const handleGenerate = () => {
		setId(prev => prev + 1)
	}

	return <button className="maze-generate" onClick={handleGenerate}>Generate</button>
}

export default Generate
