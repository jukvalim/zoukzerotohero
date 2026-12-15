<script lang="ts">
	import head_movements_image from '$lib/assets/images/head_movement.jpg';
	import { localizeHref } from '$lib/paraglide/runtime';
	import { absoluteUrl } from '$lib/site';

	const isRegistrationOpen = true;
	const followerRegistrationsSoldOut = false;
	const leaderRegistrationsSoldOut = false;
	const coupleRegistrationsSoldOut = false;

	const followerUrl =
		'https://holvi.com/shop/zoukzerotohero/product/ffe5962a9122f8f7da1b9a6ac4104a08/';
	const leaderUrl =
		'https://holvi.com/shop/zoukzerotohero/product/6e02cdab12fa42054c3e564c26c3a2ae/';
	const coupleUrl =
		'https://holvi.com/shop/zoukzerotohero/product/81b71db12b87c55092d18f09a6589e4b/';
</script>

<svelte:head>
	<title>Head Movements Course</title>
	<meta property="og:title" content="Head Movements Course" />
	<meta
		property="og:description"
		content="Learn Brazilian Zouk Head Movements, eight weeks course. Monday evenings, 25 January – 15 March 2027."
	/>
	<meta property="og:url" content={absoluteUrl(localizeHref('/head-movements'))} />
	<meta property="og:image" content={head_movements_image} />
</svelte:head>

<h1 class="mb-8 text-2xl font-bold md:text-4xl">Head Movements Course</h1>

<h2 class="mb-4 text-xl font-bold md:text-2xl">Learn Brazilian Zouk Head Movements</h2>

<p class="mb-4">
	Fluid and beautiful head movements are one of the most distinctive characteristics of Brazilian
	Zouk. Would you like to learn them?
</p>

<div class="flex flex-col items-center">
	<img
		src={head_movements_image}
		alt="Head Movements - Brazilian Zouk Course"
		class="mb-4 h-auto w-full rounded-lg shadow-lg md:w-3/4"
	/>
	<p class="mt-2 text-center text-sm">Jukka and Anna &mdash; course teachers</p>
</div>

<p class="mt-4 mb-2">
	In this course, we'll start from the very basics of head movements, and progress with different
	types of head movements we use in Zouk:
</p>

<ul class="mb-2">
	<li>Vertical head movements</li>
	<li>Horizontal head movements (Frango Assado/Rotisserie)</li>
	<li>Head movements with steps</li>
	<li>Tilted turns</li>
</ul>

<p class="mb-4">
	<b>This course is not for beginners.</b> As a prerequisite, you should be able to do the following
	movements: Basic step, Viradinha, Lateral, Preparation (aka Lunge), Simple Turn and Pião.
</p>

<h2 class="mt-8 text-xl font-bold md:text-2xl">What You'll Get</h2>

<ul>
	<li>8 structured weekly classes (1.5 hours each, Mondays)</li>
	<li>Recap videos after each class</li>
	<li>Personalized feedback</li>
</ul>

<h2 class="mt-8 mb-4 text-xl font-bold md:text-2xl">Course Details</h2>

<ul>
	<li><b>Teachers:</b> Jukka and Anna</li>
	<li><b>Course dates:</b> Mondays, 25 January &ndash; 15 March 2027</li>
	<li><b>Duration:</b> 8 weeks</li>
	<li><b>Time:</b> Mondays, 19:30-21:00</li>
	<li>
		<b>Location:</b> <a href="https://www.helsinkidancecentral.com/">Helsinki Dance Central</a>,
		Sörnaisten Rantatie 33 C, 4th Floor
	</li>
	<li><b>Teaching language:</b> English</li>
	<li><b>Price:</b> 175€, couple registration 320€</li>
</ul>

{#if isRegistrationOpen}
	<h2 class="mt-8 mb-6 text-xl font-bold md:text-2xl">Sign up Now</h2>

	<div class="flex max-w-md flex-col gap-4 text-xl">
		{#if followerRegistrationsSoldOut}
			<span
				class="cursor-not-allowed rounded-md bg-gray-400 px-6 py-3 text-center font-medium whitespace-nowrap text-white"
				>Follower registration sold out</span
			>
		{:else}
			<a
				href={followerUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-md bg-blue-600 px-6 py-3 text-center font-medium whitespace-nowrap text-white transition-colors duration-200 hover:bg-blue-700"
				>👉 Register as a follower <span class="text-base font-normal opacity-90">(175€)</span></a
			>
		{/if}

		{#if leaderRegistrationsSoldOut}
			<span
				class="cursor-not-allowed rounded-md bg-gray-400 px-6 py-3 text-center font-medium whitespace-nowrap text-white"
				>Leader registration sold out</span
			>
		{:else}
			<a
				href={leaderUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-md bg-blue-600 px-6 py-3 text-center font-medium whitespace-nowrap text-white transition-colors duration-200 hover:bg-blue-700"
				>👉 Register as a leader <span class="text-base font-normal opacity-90">(175€)</span></a
			>
		{/if}

		{#if coupleRegistrationsSoldOut}
			<span
				class="cursor-not-allowed rounded-md bg-gray-400 px-6 py-3 text-center font-medium whitespace-nowrap text-white"
				>Couple registration sold out</span
			>
		{:else}
			<a
				href={coupleUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-md bg-blue-600 px-6 py-3 text-center font-medium whitespace-nowrap text-white transition-colors duration-200 hover:bg-blue-700"
				>👉 Couple registration <span class="text-base font-normal opacity-90">(320€)</span></a
			>
		{/if}
	</div>
{:else}
	<p class="mt-8 text-lg">Registration will open soon!</p>
{/if}

<!--
<hr class="my-8" />

<h2 class="mb-4 text-xl font-bold md:text-2xl">
	🤝 Spread the Zouk &dash; Referral Program & Discounts
</h2>

<p>
	Would you like to help us grow the Zouk community? Invite your friends to our <a
		href={localizeHref('/beginners')}>Zouk Zero to Hero Basics</a
	> and you'll get a 20€ discount for the head movements course.
</p>

<ul>
	<li>Ask us for your personal <b>discount code</b> to share</li>
	<li>
		For each person who signs up using your code, you get:
		<ul>
			<li>A <b>20€ discount</b> on head movements course</li>
			<li>
				Alternatively, a <b>15€ discount</b> on a private class with Jukka or Anna (1h), to be taken
				before end of the year
			</li>
		</ul>
	</li>
	<li>
		The person who signed up for Zouk Zero to Hero Basics gets:
		<ul>
			<li>A <b>30€ discount</b> on the course price</li>
			<li>They get to learn Brazilian Zouk!</li>
		</ul>
	</li>
</ul>
-->
