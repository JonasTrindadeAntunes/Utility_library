import { defineConfig } from 'vite';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
	plugins: [
		dts({
			insertTypesEntry: true,
		}),
		visualizer({ open: true }),
	],
	build: {
		minify: 'esbuild',
		lib: {
			entry: [resolve(__dirname, 'src/index.ts')],
			name: 'utility_lib_miew',
			fileName: (format, name) => {
				if (format === 'es') {
					return `${name}.js`;
				}
				return `${name}.${format}`;
			},
		},
		rollupOptions: {
			// Exclude test files from the build
			external: ['tests/**', 'src/**/*.test.ts', '**/*.test.ts'],
		},
	},
});
