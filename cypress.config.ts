import { defineConfig } from 'cypress';

export default defineConfig({
	e2e: {
		baseUrl: 'http://localhost:5173',
		// group26K is another team's project kept in this repo. Its specs are not
		// part of this test plan and are not run here.
		specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
	},

	component: {
		devServer: {
			framework: 'react',
			bundler: 'vite',
		},
		specPattern: 'src/**/*.cy.{js,jsx,ts,tsx}',
	},
});
