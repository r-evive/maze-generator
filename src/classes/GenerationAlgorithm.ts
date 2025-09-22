import type { TMaze } from "../types/maze";

export interface GenerationAlgorithm{
	initGrid():  void;
	generate(): TMaze;
}