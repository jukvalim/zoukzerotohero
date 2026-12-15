<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import { localizeHref } from '$lib/paraglide/runtime';
	import ZoukLinks from '$lib/ZoukLinks.svelte';
	import TryOutSaturday from '$lib/TryOutSaturday.svelte';
	import BasicsCourse from '$lib/BasicsCourse.svelte';
	import EarlyBird from '$lib/EarlyBird.svelte';
	import { TRY_OUT_FACEBOOK_URL } from '$lib/tryOutSaturday';
	import { getBasicsRegistrationHref } from '$lib/basicsCourse';
	import { absoluteUrl, normalizePathname } from '$lib/site';

	function hrefFor(path: string): string {
		return normalizePathname(localizeHref(path));
	}
	import beginners_course_image from '$lib/assets/images/beginners_course.jpeg';
</script>

<svelte:head>
	<title>{m['seo.home_title']()}</title>
	<meta name="description" content={m['seo.home_description']()} />
	<meta property="og:title" content={m['seo.home_title']()} />
	<meta property="og:description" content={m['seo.home_description']()} />
	<meta property="og:url" content={absoluteUrl(hrefFor('/'))} />
</svelte:head>

<div class="flex items-center mb-4">
	<img src="/favicon.png" alt="Zouk Zero to Hero logo" class="h-12 mr-4" />
	<h1 class="text-2xl font-bold md:text-4xl">Zouk Zero to Hero</h1>
</div>
<p class="mb-4">{m.zouk_zero_to_hero_description()}</p>

<a href="https://youtube.com/playlist?list=PLMobPDbOvaMSq0LnWI-Ue2r6i2ks3HoKw&si=VL8G04FbV3tLQKWd" class="underline">
	{m.brazilian_zouk_youtube_playlist_link_text()}
</a>

<TryOutSaturday>
	<div class="mt-8 rounded-xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4">
		<p class="mb-2 text-lg font-bold text-orange-800">{m.try_zouk_saturday_title()}</p>
		<p class="mb-3 text-orange-700">{m.try_zouk_saturday_description()}</p>
		<a
			href={TRY_OUT_FACEBOOK_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="underline font-medium text-orange-800"
		>
			{m.try_zouk_saturday_link()}
		</a>
	</div>
</TryOutSaturday>

<BasicsCourse>
	<hr class="my-8" />

	<h2 class="mb-4 text-xl font-bold md:text-2xl">{m.beginners_course_title()}</h2>
	<div class="flex flex-col">
		<p class="mb-3">{m.beginners_course_description()}</p>
		<ul class="mb-3 list-disc space-y-1 pl-5 text-gray-800">
			<li>{m.beginners_course_schedule()}</li>
			<li>{m.beginners_course_location()}</li>
			<li>{m.beginners_course_requirements()}</li>
			<li>{m.beginners_course_price()}</li>
		</ul>
		<EarlyBird>
			<p class="mb-2 font-medium text-orange-800">{m.beginners_course_early_bird()}</p>
		</EarlyBird>
		<p class="mb-4 text-sm text-gray-700">{m.beginners_course_payment_benefits()}</p>
		<div class="mb-4 flex flex-wrap items-center gap-4">
			<a
				href={getBasicsRegistrationHref()}
				class="inline-block rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 font-bold text-white shadow-md transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-lg"
			>
				{m.beginners_course_register()}
			</a>
			<a href={hrefFor('/basics')} class="underline">
				{m.beginners_course_link_text()}
			</a>
		</div>
		<a href={hrefFor('/basics')}>
			<img
				src={beginners_course_image}
				alt="Basics course"
				class="w-full rounded-lg shadow-lg md:w-1/2"
			/>
		</a>
	</div>
</BasicsCourse>

<hr class="my-8" />

<ZoukLinks />
