import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
	base: "/catan-dice-roller/",
	resolve: { tsconfigPaths: true },
	plugins: [tailwindcss(), viteReact()],
	test: {
		environment: "jsdom",
	},
});
