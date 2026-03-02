import { riverEndpointHandler } from "@davis7dotsh/river-adapter-tanstack";
import { createFileRoute } from "@tanstack/react-router";
import { myRiverRouter } from "@/lib/river/router";

const { GET, POST } = riverEndpointHandler(myRiverRouter);

export const Route = createFileRoute("/api/river/")({
	server: {
		handlers: {
			GET,
			POST,
		},
	},
});
