export const validateMazeSize = (size: number) =>{
	if(size <= 0) return 5;
	if(size > 201) return 201;
	if(size % 2 === 0) return size + 1;

	return size;
}