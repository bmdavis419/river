import { Context, Effect, Schema } from 'effect';

// StreamMethods service interface - chunk type is carried via the builder
interface StreamMethodsService<Chunk> {
	append: (chunk: Chunk) => Effect.Effect<void>;
}

// Factory function that returns a typed tag
const StreamMethods = <Chunk>() => Context.GenericTag<StreamMethodsService<Chunk>>('StreamMethods');

// Helper to extract Chunk type from StreamMethodsService
type ExtractChunk<R> = R extends StreamMethodsService<infer C> ? C : never;

// Builder state types
type BuilderState = {
	inputSchema?: Schema.Schema<any>;
};

// The built stream definition
type RiverStreamDef<Input, Chunk> = {
	inputSchema: Schema.Schema<Input>;
	_chunk: Chunk;
	runner: (args: { input: Input }) => Effect.Effect<void, never, StreamMethodsService<Chunk>>;
};

// Builder with fluent API
class RiverStreamBuilder<Input = unknown> {
	private state: BuilderState;

	constructor(state: BuilderState = {}) {
		this.state = state;
	}

	input<I>(schema: Schema.Schema<I>): RiverStreamBuilder<I> {
		return new RiverStreamBuilder({ ...this.state, inputSchema: schema });
	}

	// Chunk type is inferred from the Effect's R (requirements) type
	runner<R extends StreamMethodsService<any>>(
		fn: (args: { input: Input }) => Effect.Effect<void, never, R>
	): RiverStreamDef<Input, ExtractChunk<R>> {
		if (!this.state.inputSchema) {
			throw new Error('input schema required');
		}
		return {
			inputSchema: this.state.inputSchema,
			_chunk: undefined as ExtractChunk<R>,
			runner: fn as any
		};
	}
}

function createRiverStream() {
	return new RiverStreamBuilder();
}

// --- Demo usage ---

// JUST CALL IT RIVER, not streams, RIVERS
const myDemoStream = createRiverStream()
	.input(Schema.String)
	.runner(({ input }) =>
		Effect.gen(function* () {
			// Chunk type is inferred from StreamMethods<string>()
			const stream = yield* StreamMethods<string>();

			const letters = input.split('');

			yield* Effect.forEach(letters, (letter) => stream.append(letter));
		})
	);

// Verify: Chunk type was inferred from the runner!
type DemoChunk = (typeof myDemoStream)['_chunk'];
//   ^? string

// I can do some wild shit with this now. Can make it so that the "stream methods" are implemented on a provider level. You can use the provider that's passed into the stream to get the impl of stream methods. God this is gonna be so much better...
