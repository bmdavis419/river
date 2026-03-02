import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { myRiverClient } from "@/lib/river/client";

export const Route = createFileRoute("/")({ component: App });

function App() {
	const basicCaller = myRiverClient.basic.useStream({
		onChunk: (chunk) => {
			console.log(chunk);
		},
		onStart: () => {
			console.log("starting stream");
		},
		onSuccess: () => {
			console.log("stream ended");
		},
		onFatalError: (error) => {
			console.error(error);
		},
		onInfo: (info) => {
			console.log(info);
		},
	});

	useEffect(() => {
		basicCaller.resume("123");
	}, [basicCaller.resume]);

	return (
		<div>
			<h1>Hello World</h1>
			<button
				type="button"
				onClick={() => basicCaller.start({ prompt: "Hello, world!" })}
			>
				Start
			</button>
		</div>
	);
}
