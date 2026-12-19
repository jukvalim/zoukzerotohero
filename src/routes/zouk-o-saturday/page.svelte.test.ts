import { page } from '@vitest/browser/context';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/zouk-o-saturday/+page.svelte', () => {
	it('should render h1 and key sections', async () => {
		render(Page);

		const heading = page.getByRole('heading', { level: 1 });
		await expect.element(heading).toBeInTheDocument();

		await expect.element(page.getByRole('heading', { name: /aikataulu|schedule/i })).toBeInTheDocument();
		await expect.element(page.getByRole('heading', { name: /hinnat|prices/i })).toBeInTheDocument();
		await expect.element(page.getByRole('heading', { name: /maksu|payment/i })).toBeInTheDocument();
		await expect.element(page.getByRole('heading', { name: /paikka|location/i })).toBeInTheDocument();
	});

	it('should link to the beginner course and Facebook event', async () => {
		render(Page);

		const basicsLink = page.getByRole('link', { name: /aloittelijakurssiin|beginner course/i });
		await expect.element(basicsLink).toBeInTheDocument();

		const facebookLink = page.getByRole('link', { name: /facebook/i });
		await expect.element(facebookLink).toBeInTheDocument();
	});
});
