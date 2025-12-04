import type { Effect } from 'effect';
import type z from 'zod';
import type { RiverError } from './errors';

type RiverStreamRunner<InputType, ChunkType> = (args: {
	input: InputType;
	streamRunId: string;
	streamStorageId: string;
	abortSignal: AbortSignal;
}) => Effect.Effect<void, RiverError>;

type RiverStream<InputType, ChunkType> = {
	_phantom?: {
		inputType: InputType;
		chunkType: ChunkType;
	};
	inputSchema: z.ZodType<InputType>;
};
