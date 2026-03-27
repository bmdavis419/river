import { Schema } from 'effect';

export class RiverError extends Schema.TaggedError<RiverError>()('RiverError', {
	message: Schema.String,
	// TODO: figure out some better types for this shit
	type: Schema.Literal('internal', 'network', 'unknown'),
	cause: Schema.optional(Schema.Unknown),
	context: Schema.optional(Schema.Record({ key: Schema.String, value: Schema.Unknown }))
}) {}
