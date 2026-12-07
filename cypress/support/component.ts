// Loaded automatically before every component spec.
// Registers cy.mount so specs can render React components.
// https://on.cypress.io/component-testing

import './commands';

import { mount } from 'cypress/react';

// Cypress declares Chainable inside a global namespace, so the augmentation has
// to use one too. The lint rule that prefers ES modules does not apply here.
declare global {
	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace Cypress {
		interface Chainable {
			mount: typeof mount;
		}
	}
}

Cypress.Commands.add('mount', mount);
