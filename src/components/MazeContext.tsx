import React, { createContext, useContext, useState, type Dispatch, type PropsWithChildren, type SetStateAction } from 'react'


type TMazeContext = {
	size: number;
	setSize: Dispatch<SetStateAction<number>>
	id: number;
	setId: Dispatch<SetStateAction<number>>
}

const MazeContext = createContext<TMazeContext | undefined>(undefined);


type TMazeContextProvider = PropsWithChildren & {

}

export const MazeContextProvider = ({children}: TMazeContextProvider) => {
	const [size, setSize] = useState<number>(5);
	const [id, setId] = useState<number>(1);

	return <MazeContext.Provider value={{size, setSize, id, setId}}>
		{children}
	</MazeContext.Provider>
}

export const useMazeContext = () => {
	const context = useContext(MazeContext);

	if (!context) {
		throw new Error('useMazeContext must be used within a MazeContextProvider');
	}

	return context;
}