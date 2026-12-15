import { page } from '@vitest/browser/context';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/head-movements/+page.svelte', () => {
	it('should render h1', async () => {
		render(Page);

		const heading = page.getByRole('heading', { level: 1 });
		await expect.element(heading).toHaveTextContent('Head Movements Course');
	});

	it('should link to open Holvi registrations', async () => {
		render(Page);

		await expect
			.element(page.getByRole('link', { name: /Register as a follower/ }))
			.toHaveAttribute(
				'href',
				'https://holvi.com/shop/zoukzerotohero/product/ffe5962a9122f8f7da1b9a6ac4104a08/'
			);
		await expect
			.element(page.getByRole('link', { name: /Register as a leader/ }))
			.toHaveAttribute(
				'href',
				'https://holvi.com/shop/zoukzerotohero/product/6e02cdab12fa42054c3e564c26c3a2ae/'
			);
		await expect
			.element(page.getByRole('link', { name: /Couple registration/ }))
			.toHaveAttribute(
				'href',
				'https://holvi.com/shop/zoukzerotohero/product/81b71db12b87c55092d18f09a6589e4b/'
			);
	});
});
