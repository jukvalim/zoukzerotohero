<script lang="ts">
	import '../app.css';
	import {
		baseLocale,
		deLocalizeUrl,
		getLocale,
		locales,
		localizeHref,
		setLocale,
		type Locale
	} from '$lib/paraglide/runtime';
	import Navigation from '$lib/Navigation.svelte';
	import { page } from '$app/stores';
	import { absoluteUrl, normalizePathname } from '$lib/site';

	let { children } = $props();
	let currentLocale = $derived(getLocale());

	// Check if Finnish language is disabled for this page
	let finnishDisabled = $derived($page.data?.disableFinnish ?? false);

	let delocalizedPath = $derived(deLocalizeUrl($page.url).pathname);
	let canonicalHref = $derived(
		absoluteUrl(normalizePathname(localizeHref(delocalizedPath, { locale: currentLocale })))
	);

	function alternateHref(locale: Locale): string {
		return absoluteUrl(normalizePathname(localizeHref(delocalizedPath, { locale })));
	}

	function switcherHref(locale: Locale): string {
		return normalizePathname(localizeHref(delocalizedPath, { locale }));
	}

	function rememberLocale(locale: Locale) {
		// Persist preference without navigating — the <a href> handles navigation.
		setLocale(locale, { reload: false });
	}
</script>

<svelte:head>
	<link rel="canonical" href={canonicalHref} />
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={alternateHref(locale)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={alternateHref(baseLocale)} />
</svelte:head>

<div class="grid grid-cols-12">
	<header
		class="col-span-10 col-start-2 flex items-center justify-between bg-white p-4 text-gray-800 mb-4 md:mb-8"
	>
		<!-- Left side: Add logo or site name here if needed
		<div class="flex items-center">

			<span class="font-bold text-lg"></span>
		</div>-->

		<Navigation />

		<nav class="flex items-center space-x-2" aria-label="Language">
			{#if currentLocale === 'en'}
				<span
					class="flex cursor-default items-center space-x-1 rounded bg-white px-2 py-1 font-bold text-gray-800"
					aria-current="true"
				>
					<span>🇬🇧</span><span>en</span>
				</span>
			{:else}
				<a
					href={switcherHref('en')}
					hreflang="en"
					data-sveltekit-reload
					class="flex cursor-pointer items-center space-x-1 rounded px-2 py-1 transition-colors"
					onclick={() => rememberLocale('en')}
				>
					<span>🇬🇧</span><span>en</span>
				</a>
			{/if}
			{#if finnishDisabled}
				<span
					class="flex cursor-not-allowed items-center space-x-1 rounded px-2 py-1 opacity-50 grayscale"
					aria-disabled="true"
					title="Finnish is not available for this page"
				>
					<span>🇫🇮</span><span>fi</span>
				</span>
			{:else if currentLocale === 'fi'}
				<span
					class="flex cursor-default items-center space-x-1 rounded bg-white px-2 py-1 font-bold text-gray-800"
					aria-current="true"
				>
					<span>🇫🇮</span><span>fi</span>
				</span>
			{:else}
				<a
					href={switcherHref('fi')}
					hreflang="fi"
					data-sveltekit-reload
					class="flex cursor-pointer items-center space-x-1 rounded px-2 py-1 transition-colors"
					onclick={() => rememberLocale('fi')}
				>
					<span>🇫🇮</span><span>fi</span>
				</a>
			{/if}
		</nav>
	</header>

	<main class="col-span-10 col-start-2 md:col-span-6 md:col-start-4">
		{@render children()}
	</main>
	<footer class="col-span-10 col-start-2 bg-white text-gray-800 mt-6">
	</footer>
</div>
