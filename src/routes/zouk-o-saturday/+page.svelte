<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import { localizeHref } from '$lib/paraglide/runtime';
	import { absoluteUrl, normalizePathname } from '$lib/site';
	import TryOutSaturday from '$lib/TryOutSaturday.svelte';
	import { getZoukOSaturdayFacebookUrl } from '$lib/tryOutSaturday';
	import { onMount } from 'svelte';

	function hrefFor(path: string): string {
		return normalizePathname(localizeHref(path));
	}

	let facebookUrl = $state(getZoukOSaturdayFacebookUrl());

	onMount(() => {
		facebookUrl = getZoukOSaturdayFacebookUrl();
	});
</script>

<svelte:head>
	<title>{m['seo.zouk_o_saturday_title']()}</title>
	<meta name="description" content={m['seo.zouk_o_saturday_description']()} />
	<meta property="og:title" content={m['seo.zouk_o_saturday_title']()} />
	<meta property="og:description" content={m['seo.zouk_o_saturday_description']()} />
	<meta property="og:url" content={absoluteUrl(hrefFor('/zouk-o-saturday'))} />
</svelte:head>

<h1 class="mb-4 text-2xl font-bold md:text-4xl">{m['zouk_o_saturday.title']()}</h1>

<p class="mb-4">{m['zouk_o_saturday.intro']()}</p>

<div class="mb-6 rounded-xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-sky-50 p-4">
	<p class="mb-2 text-lg font-bold text-blue-900">{m['zouk_o_saturday.restart']()}</p>
	<p class="text-blue-800">{m['zouk_o_saturday.welcome_note']()}</p>
</div>

<TryOutSaturday>
	<p class="mb-6 font-medium">{m['zouk_o_saturday.this_saturday']()}</p>
</TryOutSaturday>

<h2 class="mb-4 mt-8 text-xl font-bold md:text-2xl">{m['zouk_o_saturday.schedule_title']()}</h2>
<ul class="mb-4 list-disc space-y-3 pl-5 text-gray-800">
	<li>
		<span class="font-semibold">{m['zouk_o_saturday.schedule_beginner_time']()}</span>
		— {m['zouk_o_saturday.schedule_beginner_label']()}.
		{m['zouk_o_saturday.schedule_beginner_desc']()}
	</li>
	<li>
		<span class="font-semibold">{m['zouk_o_saturday.schedule_second_time']()}</span>
		— {m['zouk_o_saturday.schedule_second_label']()}.
		{m['zouk_o_saturday.schedule_second_desc']()}
	</li>
	<li>
		<span class="font-semibold">{m['zouk_o_saturday.schedule_social_time']()}</span>
		— {m['zouk_o_saturday.schedule_social_label']()}.
		{m['zouk_o_saturday.schedule_social_desc']()}
	</li>
</ul>

<h2 class="mb-4 mt-8 text-xl font-bold md:text-2xl">{m['zouk_o_saturday.prices_title']()}</h2>
<ul class="mb-2 list-disc space-y-1 pl-5 text-gray-800">
	<li>{m['zouk_o_saturday.price_one_class']()}</li>
	<li>{m['zouk_o_saturday.price_two_classes']()}</li>
	<li>{m['zouk_o_saturday.price_social_only']()}</li>
</ul>
<p class="mb-4 text-gray-800">{m['zouk_o_saturday.price_social_free']()}</p>

<h2 class="mb-4 mt-8 text-xl font-bold md:text-2xl">{m['zouk_o_saturday.payment_title']()}</h2>
<p class="mb-4">{m['zouk_o_saturday.payment_desc']()}</p>

<h2 class="mb-4 mt-8 text-xl font-bold md:text-2xl">{m['zouk_o_saturday.how_title']()}</h2>
<ul class="mb-4 list-disc space-y-1 pl-5 text-gray-800">
	<li>{m['zouk_o_saturday.how_drop_in']()}</li>
	<li>{m['zouk_o_saturday.how_saturdays']()}</li>
	<li>{m['zouk_o_saturday.how_no_partner']()}</li>
</ul>

<h2 class="mb-4 mt-8 text-xl font-bold md:text-2xl">{m['zouk_o_saturday.location_title']()}</h2>
<p class="mb-1 font-semibold">{m['zouk_o_saturday.location_name']()}</p>
<p class="mb-1">{m['zouk_o_saturday.location_address']()}</p>
<p class="mb-4">{m['zouk_o_saturday.location_entrance']()}</p>

<div class="mb-8 mt-8 rounded-xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4">
	<p class="mb-2 text-lg font-bold text-orange-800">{m['zouk_o_saturday.basics_title']()}</p>
	<p class="mb-3 text-orange-700">{m['zouk_o_saturday.basics_desc']()}</p>
	<a href={hrefFor('/basics')} class="font-medium text-orange-800 underline">
		{m['zouk_o_saturday.basics_link']()}
	</a>
</div>

<a class="mb-2 underline" href={facebookUrl} target="_blank" rel="noopener noreferrer">
	{m['zouk_o_saturday.fb_link']()}
</a>
