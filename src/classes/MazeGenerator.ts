import type { GenerationAlgorithm } from "./GenerationAlgorithm";


class MazeGenerator {
	private alghoritm: GenerationAlgorithm;

	constructor(alghoritm: GenerationAlgorithm){
		this.alghoritm = alghoritm;
	}

	async generate(){
		this.alghoritm.initGrid();
		return this.alghoritm.generate();
	}
}

export default MazeGenerator;