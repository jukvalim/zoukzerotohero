<script lang="ts">
	import partner_pose_landscape from '$lib/assets/images/partner_pose_landscape.jpg';
	import partner_pose_portrait from '$lib/assets/images/partner_pose_portrait.jpg';
	import jukka from '$lib/assets/images/jukka.jpg';
	import anna from '$lib/assets/images/anna.jpg';
	import { Introduction, Accordion, Modal } from '$lib';
	import TryOutSaturday from '$lib/TryOutSaturday.svelte';
	import { TRY_OUT_FACEBOOK_URL } from '$lib/tryOutSaturday';
	import { BASICS_REGISTRATION_HASH, isEarlyBirdActive as checkEarlyBirdActive } from '$lib/basicsCourse';
	import { localizeHref } from '$lib/paraglide/runtime';
	import { absoluteUrl } from '$lib/site';
	import { onMount } from 'svelte';

	// Fixed headline
	const chosenHeadline = 'Brazilian Zouk Basics Course';

	const stepInLeaderUrl = 'https://holvi.com/shop/zoukzerotohero/product/6cc6f15f265702e3257e92c023a21a2b/';
	const stepInFollowerUrl = 'https://holvi.com/shop/zoukzerotohero/product/cf2861d03bb085e3fb5cfe9458e271bd/';
	const stepInCoupleUrl = 'https://holvi.com/shop/zoukzerotohero/product/736b59357238fbada22b856b0f97f949/';
	const allInLeaderUrl = 'https://holvi.com/shop/zoukzerotohero/product/111a195cefd15a9e2f7b51d94f425bd9/';
	const allInFollowerUrl = 'https://holvi.com/shop/zoukzerotohero/product/e55f28a17bbf939520ed30f82c31eb1a/';
	const allInCoupleUrl = 'https://holvi.com/shop/zoukzerotohero/product/40fc05fb4c5c2f16f220df170c90ea9a/';

	function buildUrlWithUtm(baseUrl: string, searchParams: URLSearchParams): string {
		const utm = new URLSearchParams();
		for (const [key, value] of searchParams.entries()) {
			if ((key.toLowerCase() === 'ref' || key.toLowerCase().startsWith('utm_')) && value) {
				utm.append(key, value);
			}
		}
		const qs = utm.toString();
		if (!qs) return baseUrl;
		const sep = baseUrl.includes('?') ? '&' : '?';
		return `${baseUrl}${sep}${qs}`;
	}


	// State for registration flow
	let selectedRole: string | null = $state(null); // 'leader', 'follower', or 'couple'
	let selectedPackage: string | null = $state(null); // 'step-in' or 'all-in'
	let finalRegistrationUrl = $state('');

	// State for teacher modal
	let isTeacherModalOpen = $state(false);

	// Registration & early bird configuration (deadline lives in basicsCourse.ts)
	const isRegistrationOpen = true;
	const earlyBirdDeadline = 'Thursday, December 31st, 2026';
	let isEarlyBirdActive = $state(checkEarlyBirdActive());

	// Pricing structure
	const pricing = {
		stepIn: {
			earlyBird: { individual: 260, couple: 460 },
			regular: { individual: 300, couple: 540 }
		},
		allIn: {
			earlyBird: { individual: 370, couple: 680 },
			regular: { individual: 410, couple: 760 }
		}
	};

	// Build URLs with UTM parameters
	let stepInLeaderUrlFinal = $state(stepInLeaderUrl);
	let stepInFollowerUrlFinal = $state(stepInFollowerUrl);
	let stepInCoupleUrlFinal = $state(stepInCoupleUrl);
	let allInLeaderUrlFinal = $state(allInLeaderUrl);
	let allInFollowerUrlFinal = $state(allInFollowerUrl);
	let allInCoupleUrlFinal = $state(allInCoupleUrl);

	onMount(() => {
		isEarlyBirdActive = checkEarlyBirdActive();
		try {
			// URL building with UTM parameters
			const params = new URLSearchParams(window.location.search);
			stepInLeaderUrlFinal = buildUrlWithUtm(stepInLeaderUrl, params);
			stepInFollowerUrlFinal = buildUrlWithUtm(stepInFollowerUrl, params);
			stepInCoupleUrlFinal = buildUrlWithUtm(stepInCoupleUrl, params);
			allInLeaderUrlFinal = buildUrlWithUtm(allInLeaderUrl, params);
			allInFollowerUrlFinal = buildUrlWithUtm(allInFollowerUrl, params);
			allInCoupleUrlFinal = buildUrlWithUtm(allInCoupleUrl, params);
		} catch {}
	});

	// Function to select role
	function selectRole(role: string) {
		selectedRole = role;
		selectedPackage = null; // Reset package selection
	}

	// Function to select package and set final URL
	function selectPackage(packageType: string) {
		selectedPackage = packageType;

		// Set the final registration URL based on selections
		if (selectedRole === 'leader' && packageType === 'step-in') {
			finalRegistrationUrl = stepInLeaderUrlFinal;
		} else if (selectedRole === 'leader' && packageType === 'all-in') {
			finalRegistrationUrl = allInLeaderUrlFinal;
		} else if (selectedRole === 'follower' && packageType === 'step-in') {
			finalRegistrationUrl = stepInFollowerUrlFinal;
		} else if (selectedRole === 'follower' && packageType === 'all-in') {
			finalRegistrationUrl = allInFollowerUrlFinal;
		} else if (selectedRole === 'couple' && packageType === 'step-in') {
			finalRegistrationUrl = stepInCoupleUrlFinal;
		} else if (selectedRole === 'couple' && packageType === 'all-in') {
			finalRegistrationUrl = allInCoupleUrlFinal;
		}
	}

	// Function to reset selections
	function resetSelections() {
		selectedRole = null;
		selectedPackage = null;
		finalRegistrationUrl = '';
	}

	function scrollToRegistration() {
		const element = document.getElementById(BASICS_REGISTRATION_HASH);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	}

	// Teacher modal functions
	function openTeacherModal() {
		isTeacherModalOpen = true;
	}

	function closeTeacherModal() {
		isTeacherModalOpen = false;
	}
</script>

<svelte:head>
	<title>Zouk Zero to Hero Basics - {chosenHeadline}</title>
	<meta
		name="description"
		content="Brazilian Zouk beginner course in Helsinki. Mondays 18:00–19:30, 8 weeks from January 25th 2027. No partner needed. Early bird from €260."
	/>
	<meta property="og:title" content="Zouk Zero to Hero Basics - Brazilian Zouk Basics Course" />
	<meta
		property="og:description"
		content="Learn to social dance in 8 weeks. Monday evenings starting January 25th 2027, no partner needed."
	/>
	<meta property="og:url" content={absoluteUrl(localizeHref('/basics'))} />
	<meta property="og:image" content={partner_pose_landscape} />
</svelte:head>


<!-- Hero Section -->
<div
	class="relative mb-12 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4 md:p-12"
>
	<!-- Background Pattern -->
	<div class="absolute inset-0 opacity-5">
		<div class="absolute -top-4 -right-4 h-32 w-32 rounded-full bg-purple-400"></div>
		<div class="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-pink-400"></div>
		<div class="absolute top-1/2 right-1/4 h-16 w-16 rounded-full bg-blue-400"></div>
	</div>

	<div class="relative z-10">
		<!-- Main Headline -->
		<div class="mb-4 text-center">
			<h1
				class="mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-4xl font-bold text-transparent md:text-6xl lg:text-7xl"
			>
				Zouk Zero to Hero Basics
			</h1>
			<h2 class="mb-4 text-2xl font-bold text-gray-800 md:text-3xl">
				{chosenHeadline}
			</h2>
			<p class="mx-auto max-w-3xl text-xl text-gray-600 md:text-2xl">
				Learn to Social Dance in 8 Weeks &mdash; Even If You've Never Danced Before
			</p>
		</div>

		<!-- Key Benefits Preview -->
		<div class="mb-8 grid gap-4 md:grid-cols-3">
			<div
				class="flex items-center justify-center rounded-xl bg-white/80 p-4 text-center shadow-lg backdrop-blur"
			>
				<div class="flex flex-col items-center">
					<span class="mb-2 text-3xl">💃</span>
					<span class="font-semibold text-gray-800">No Partner Needed</span>
				</div>
			</div>
			<div
				class="flex items-center justify-center rounded-xl bg-white/80 p-4 text-center shadow-lg backdrop-blur"
			>
				<div class="flex flex-col items-center">
					<span class="mb-2 text-3xl">👣</span>
					<span class="font-semibold text-gray-800">No previous dance experience needed</span>
				</div>
			</div>
			<div
				class="flex items-center justify-center rounded-xl bg-white/80 p-4 text-center shadow-lg backdrop-blur"
			>
				<div class="flex flex-col items-center">
					<span class="mb-2 text-3xl">🌟</span>
					<span class="font-semibold text-gray-800">Structured learning in classes & support videos</span>
				</div>
			</div>
		</div>

		<!-- Enhanced CTA Section -->
		<div class="mb-4 text-center">
			<!-- Try Zouk with course teachers at Zouk'o'Saturday -->
			<TryOutSaturday>
				<div class="mb-6 rounded-xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4">
					<p class="mb-3 text-lg font-medium text-orange-800">
						<span class="font-bold text-orange-600">🎉 Want to try Zouk with Jukka and Anna?</span>
					</p>
					<p class="mb-4 text-sm text-orange-700">
						Join us this Saturday, 26.9, at Zouk'o'Saturday — a great way to get a taste before the course starts.
					</p>
					<a
						href={TRY_OUT_FACEBOOK_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-block rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl plausible-event-name=TryItOutZoukOSaturdayClick"
					>
						<span class="flex items-center justify-center">
							<span class="mr-2">🎪</span>
							Zouk'o'Saturday — event details
						</span>
					</a>
				</div>
			</TryOutSaturday>

			<div class="mb-4">
				<p class="text-lg font-medium text-gray-700">
					<span class="font-bold text-red-600">Starts Monday, January 25th, 2027</span>
				</p>
			</div>

			{#if isRegistrationOpen}
				<div class="mx-auto flex max-w-lg justify-center">
					<button
						onclick={scrollToRegistration}
						class="plausible-event-name=TopRegistrationClick w-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-2xl"
					>
						Register Now
					</button>
				</div>
			{:else}
				<div class="mx-auto max-w-lg rounded-xl border-2 border-blue-200 bg-white/80 p-6 shadow-lg backdrop-blur">
					<p class="mb-2 text-xl font-bold text-blue-800">Registration will open soon!</p>
				</div>
			{/if}
		</div>
	</div>
</div>

<!-- Course Details Section -->
<div class="mb-12">
	<h2 class="mb-6 text-center text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-blue-100 p-2">🗓️</span>
		Course Details
	</h2>

	<div class="rounded-xl border border-blue-200 bg-blue-50 p-6">
		<div class="grid gap-6 md:grid-cols-2">
			<div>
				<div class="mb-3 flex items-center">
					<span class="mr-3 text-xl">📅</span>
					<span class="font-bold">Schedule</span>
				</div>
				<ul class="space-y-2 text-blue-700">
					<li><b>Start date:</b> Monday, January 25th, 2027</li>
					<li><b>End date:</b> Monday, March 15th, 2027</li>
					<li><b>Duration:</b> 8 weeks</li>
					<li><b>Time:</b> Mondays, 18:00-19:30</li>
				</ul>
			</div>
			<div>
				<div class="mb-3 flex items-center">
					<span class="mr-3 text-xl">📍</span>
					<span class="font-bold">Location & Team</span>
				</div>
				<ul class="space-y-2 text-blue-700">
					<li><b>Location:</b> Helsinki Dance Central, Sörnäisten Rantatie 33 C, 4th Floor</li>
					<li><b>Teachers:</b> Jukka & Anna
						<button
							onclick={openTeacherModal}
							class="ml-2 text-blue-600 underline hover:text-blue-800"
						>
							Learn more
						</button>
					</li>
				</ul>
			</div>
			<div>
				<div class="mb-3 flex items-center">
					<span class="mr-3 text-xl">💰</span>
					<span class="font-bold">Price</span>
				</div>
				<ul class="space-y-2 text-blue-700">
					{#if isEarlyBirdActive}
						<li><b>Early bird price</b> until {earlyBirdDeadline}</li>
						<li><b>Step In package</b>: <span class="line-through">€{pricing.stepIn.regular.individual}</span> €{pricing.stepIn.earlyBird.individual} (individual), <span class="line-through">€{pricing.stepIn.regular.couple}</span> €{pricing.stepIn.earlyBird.couple} (couple)</li>
						<li><b>All In package</b>: <span class="line-through">€{pricing.allIn.regular.individual}</span> €{pricing.allIn.earlyBird.individual} (individual), <span class="line-through">€{pricing.allIn.regular.couple}</span> €{pricing.allIn.earlyBird.couple} (couple), includes Saturday classes & socials and money-back guarantee</li>
					{:else}
						<li><b>Step In package</b>: €{pricing.stepIn.regular.individual} (individual), €{pricing.stepIn.regular.couple} (couple)</li>
						<li><b>All In package</b>: €{pricing.allIn.regular.individual} (individual), €{pricing.allIn.regular.couple} (couple), includes Saturday classes & socials and money-back guarantee</li>
					{/if}
					<li>Lower prices for couple registration</li>
					<li class="font-medium text-green-800">Epassi &amp; Edenred accepted</li>
					{#if isRegistrationOpen}
						<li>More details available when choosing package</li>
					{/if}
				</ul>
			</div>
		</div>
	</div>
</div>

<!-- Video Section -->
<div class="mb-6">
	<div class="mb-6 text-center">
		<h3 class="mb-2 text-2xl font-bold text-gray-800">See What It's Like</h3>
		<p class="text-gray-600">Here's some video from one of our Helsinki socials</p>
	</div>

	<div class="relative">
		<iframe
			class="w-full rounded-xl shadow-2xl"
			style="aspect-ratio: 16/9;"
			width="100%"
			src="https://www.youtube.com/embed/bFPCRmFNvjU?si=2_LukWGlPQeiNVja&autoplay=1&mute=1&loop=1&playlist=bFPCRmFNvjU&modestbranding=1&showinfo=0"
			title="YouTube video player"
			frameborder="0"
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerpolicy="strict-origin-when-cross-origin"
			allowfullscreen
		></iframe>
	</div>
</div>

<!-- Story & Teacher Image -->
<div class="mb-6 md:mb-12 md:grid md:grid-cols-2 md:items-center md:gap-8">
	<div class="mb-4 p-6 md:mb-0">
		<p class="mb-4 text-lg">
			Have you ever seen Brazilian Zouk or another couple dance and thought, "That looks amazing...
			but I could never do that"?
		</p>
		<p class="text-lg font-medium">We're here to prove you wrong&mdash;in the best way.</p>
	</div>

	<div class="flex flex-col items-center">
		<picture>
			<source srcset={partner_pose_landscape} media="(min-width: 768px)" />
			<img
				src={partner_pose_portrait}
				alt="Jukka and Anna"
				class="h-auto w-full max-w-sm rounded-xl shadow-2xl md:max-w-md"
			/>
		</picture>
		<p class="mt-4 text-center text-sm text-gray-600">Jukka and Anna &mdash; course teachers</p>
		<button
			onclick={openTeacherModal}
			class="mt-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-lg"
		>
			Learn more about your teachers
		</button>
	</div>
</div>

<!-- Course Description -->
<div class="mb-12 rounded-xl border bg-white p-6 shadow-lg">
	<p class="text-lg leading-relaxed">
		Whether you're a complete beginner, have some experience but social dancing is still a challenge
		or a dancer from another style, this course is designed to get you confidently social dancing in
		just eight weeks. No partner needed. No previous experience required. Just curiosity, a
		willingness to try, and a bit of consistency.
	</p>
</div>

<!-- What You'll Get Section -->
<div class="mb-12">
	<h2 class="mb-6 text-center text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-green-100 p-2">🎁</span>
		What You'll Get
	</h2>

	<div class="grid gap-6 md:grid-cols-2">
		<div class="rounded-xl border border-green-200 bg-green-50 p-6">
			<h3 class="mb-3 font-bold text-green-800">📚 Core Learning</h3>
			<ul class="space-y-2 text-green-700">
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span><b>8 structured weekly classes</b> (1.5 hours each, Mondays)</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span
						><b>Structured learning</b> &mdash; basics, variations and techniques selected to be useful
						for social dancing</span
					>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span><b>Recap & practice videos</b> after each class</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>Bonus <b>practice materials</b></span>
				</li>
			</ul>
		</div>

		<div class="rounded-xl border border-blue-200 bg-blue-50 p-6">
			<h3 class="mb-3 font-bold text-blue-800">🤝 Support</h3>
			<ul class="space-y-2 text-blue-700">
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span><b>Rotating partners</b> &mdash; no need to bring your own</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span
						><a href={localizeHref('/community-guidelines')} target="_blank" rel="noopener" class="underline"
							>Inclusive, welcoming community</a
						> + WhatsApp group</span
					>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span><b>Personalized feedback & confidence-building</b></span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>Clear guidance on <b>how to start dancing at parties</b></span>
				</li>
			</ul>
		</div>
	</div>

	<!-- Optional Package Section -->
	<div class="mt-6 rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 p-6">
		<div class="mb-3 flex items-center">
			<span class="mr-3 text-2xl">⭐</span>
			<h3 class="font-bold text-purple-800">Optional: All In Package</h3>
		</div>
		<p class="mb-4 text-purple-700">
			Want to maximize your learning? Add these extras to your core course:
		</p>
		<div class="grid gap-4 md:grid-cols-2">
			<div class="rounded-lg border border-purple-200 bg-white/50 p-4">
				<div class="mb-2 flex items-center">
					<span class="mr-2 text-xl">🎪</span>
					<span class="font-semibold text-purple-800">Zouk'o'Saturdays</span>
				</div>
				<p class="text-sm text-purple-700">
					<a href={localizeHref('/zouk-o-saturday')} class="underline">8 additional sessions</a> (1.5 hours of drop-in classes + 1.5 hours of social dancing each)
				</p>
			</div>
			<div class="rounded-lg border border-purple-200 bg-white/50 p-4">
				<div class="mb-2 flex items-center">
					<span class="mr-2 text-xl">🛡️</span>
					<span class="font-semibold text-purple-800">Money-back guarantee</span>
				</div>
				<p class="text-sm text-purple-700">
					If you show up, do the work, and still don't feel able to dance socially, we'll refund you in full.
				</p>
			</div>
		</div>
	</div>
</div>

<!-- Who It's For Section
<div class="mb-12">
	<h2 class="mb-6 text-center text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-purple-100 p-2">🙋</span>
		Who It's For
	</h2>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		<div class="rounded-lg border border-purple-200 bg-purple-50 p-4 text-center">
			<div class="mb-2 text-2xl">🆕</div>
			<p class="mb-2 font-medium text-purple-800">Total beginners</p>
			<p class="text-sm text-purple-700">With no dance experience whatsoever</p>
		</div>
		<div class="rounded-lg border border-purple-200 bg-purple-50 p-4 text-center">
			<div class="mb-2 text-2xl">💃</div>
			<p class="mb-2 font-medium text-purple-800">Other dance styles</p>
			<p class="text-sm text-purple-700">Social dancers from salsa, bachata, tango, etc.</p>
		</div>
		<div class="rounded-lg border border-purple-200 bg-purple-50 p-4 text-center">
			<div class="mb-2 text-2xl">🌟</div>
			<p class="mb-2 font-medium text-purple-800">Confidence seekers</p>
			<p class="text-sm text-purple-700">Wanting to improve movement and self-assurance</p>
		</div>
		<div class="rounded-lg border border-purple-200 bg-purple-50 p-4 text-center">
			<div class="mb-2 text-2xl">👥</div>
			<p class="mb-2 font-medium text-purple-800">Community enthusiasts</p>
			<p class="text-sm text-purple-700">Looking for a fun, low-pressure way to meet others</p>
		</div>
		<div class="rounded-lg border border-purple-200 bg-purple-50 p-4 text-center">
			<div class="mb-2 text-2xl">📱</div>
			<p class="mb-2 font-medium text-purple-800">Screen time refugees</p>
			<p class="text-sm text-purple-700">
				Fed up with all the screen time, wanting to move in real life
			</p>
		</div>
		<div class="rounded-lg border border-purple-200 bg-purple-50 p-4 text-center">
			<div class="mb-2 text-2xl">❤️</div>
			<p class="mb-2 font-medium text-purple-800">Connection seekers</p>
			<p class="text-sm text-purple-700">Craving meaningful human interaction and expression</p>
		</div>
	</div>
</div> -->

<!-- Philosophy Section -->
<div class="mb-12 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 p-8 text-center">
	<p class="mb-4 text-lg font-medium">
		We believe partner dance—and Brazilian Zouk in particular—is more than just steps. It's about
		connection, expression, and community.
	</p>
	<p class="text-lg">
		This course is our way of bringing people together, inviting new people into our dance scene,
		and doing things differently.
	</p>
</div>


<!-- Pricing Section
<div class="mb-12">
	<h2 class="mb-6 text-center text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-green-100 p-2">💰</span>
		Pricing & Value
	</h2>

	<div class="mb-6 rounded-xl border border-green-200 bg-green-50 p-6">
		<h3 class="mb-4 text-center font-bold text-green-800">What's Included</h3>
		<div class="grid gap-6 md:grid-cols-2">
			<div class="text-center">
				<div class="mb-2 text-3xl font-bold text-green-600">9</div>
				<div class="text-green-700">Hours of course classes on Mondays</div>
			</div>
			<div class="text-center">
				<div class="mb-2 text-3xl font-bold text-green-600">15</div>
				<div class="text-green-700">
					Extra <a href={localizeHref('/zouk-o-saturday')} target="_blank" rel="noopener" class="underline"
						>Zouk'o'Saturday</a
					> drop-in and social dancing hours
				</div>
			</div>
		</div>
	</div>


	<div class="mb-6 grid gap-6 md:grid-cols-3">
		<div class="rounded-xl border border-gray-200 bg-white p-6 text-center">
			<h3 class="mb-3 font-bold text-gray-800">Regular Price</h3>
			<div class="text-2xl font-bold text-gray-800">€300</div>
		</div>
		<div class="rounded-xl border border-gray-200 bg-white p-6 text-center">
			<h3 class="mb-3 font-bold text-gray-800">Couple Price</h3>
			<div class="mb-1 text-sm text-gray-600">(Two people together)</div>
			<div class="text-2xl font-bold text-gray-800">€540</div>
		</div>
	</div>

	<Accordion
		title="Value Breakdown *"
		analyticsEvent="ValueBreakdownAccordionOpen"
		buttonClass="bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200"
		contentClass="bg-blue-50"
		titleClass="text-lg font-semibold text-blue-800"
	>
		<div class="grid gap-4 md:grid-cols-3">
			<div class="text-center">
				<div class="mb-1 text-2xl font-bold text-blue-600">24</div>
				<div class="text-sm text-blue-700">Total Hours</div>
			</div>
			<div class="text-center">
				<div class="mb-1 text-2xl font-bold text-blue-600">€12.50</div>
				<div class="text-sm text-blue-700">Per Hour (Regular)</div>
			</div>
		</div>
		<div class="mt-4 text-center text-sm text-blue-600">
			* Value breakdown doesn't account for things like practice materials or money-back guarantee.
		</div>
	</Accordion>
</div>

<hr class="my-12 border-gray-300" />
-->

<!-- Ready to Join Section -->
<div id={BASICS_REGISTRATION_HASH} class="mb-12 text-center">
	<h2 class="mb-6 text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-purple-100 p-2">🔗</span>
		Ready to Join?
	</h2>

	<div class="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">
		<p class="font-medium text-green-800">
			Epassi &amp; Edenred accepted —
			<a href="mailto:jukka@zoukzerotohero.com" class="underline">email us</a>
			for payment details.
		</p>
	</div>

	{#if !isRegistrationOpen}
		<div class="mb-8 rounded-xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-8">
			<p class="mb-4 text-2xl font-bold text-blue-800">Registration will open soon!</p>
		</div>
	{:else}
	<!--
	<div
		class="mb-8 rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 p-8"
	>
		<p class="mb-4 text-lg font-medium">Make this the moment you finally start dancing.</p>
		<p class="mb-4 text-lg">
			Join the course, show up, and if it's not working for you&mdash;we'll make it right.
		</p>
		<p class="text-lg">
			Due to space limitations, places are limited.
		</p>
	</div>
	-->

	<!-- Step 1: Choose Your Role -->
	{#if !selectedRole}
		<div class="mb-8">
			<h3 class="mb-6 text-xl font-bold text-gray-800">Step 1: Choose Your Role</h3>
			<div class="mx-auto flex max-w-4xl flex-col justify-center gap-4 md:flex-row">
				<button
					onclick={() => selectRole('leader')}
					class="group plausible-event-name=LeaderRoleClick relative overflow-hidden rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-12 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-2xl"
				>
					<span class="relative z-10 flex items-center justify-center">
						👉 &nbsp;Register as Leader
					</span>
					<div
						class="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 transition-opacity group-hover:opacity-100"
					></div>
				</button>

				<button
					onclick={() => selectRole('follower')}
					class="group plausible-event-name=FollowerRoleClick relative overflow-hidden rounded-full bg-gradient-to-r from-purple-500 to-purple-600 px-12 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-purple-600 hover:to-purple-700 hover:shadow-2xl"
				>
					<span class="relative z-10 flex items-center justify-center">
						👉 &nbsp;Register as Follower
					</span>
				</button>

				<button
					onclick={() => selectRole('couple')}
					class="group plausible-event-name=CoupleRoleClick relative overflow-hidden rounded-full bg-gradient-to-r from-green-500 to-green-600 px-12 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-green-600 hover:to-green-700 hover:shadow-2xl"
				>
					<span class="relative z-10 flex items-center justify-center">
						👉 &nbsp;Register as Couple
					</span>
				</button>
			</div>
		</div>
	{/if}

	<!-- Step 2: Choose Your Package -->
	{#if selectedRole && !selectedPackage}
		<div class="mb-8">
			<div class="mb-4 flex items-center justify-center">
				<button
					onclick={resetSelections}
					class="mr-4 text-sm text-gray-500 hover:text-gray-700 underline"
				>
					← Back to role selection
				</button>
				<h3 class="text-xl font-bold text-gray-800">
					Step 2: Choose Your Package for {selectedRole === 'couple' ? 'Couple' : selectedRole === 'leader' ? 'Leader' : 'Follower'} Registration
				</h3>
			</div>

			{#if isEarlyBirdActive}
				<div class="mb-6 rounded-xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4 text-center">
					<p class="text-lg font-semibold text-orange-800">
						🎉 Early Bird Pricing Active!
					</p>
					<p class="text-sm text-orange-700">
						Save money by registering by {earlyBirdDeadline}
					</p>
				</div>
			{/if}

			<div class="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
				<!-- Step In Package -->
				<div class="flex flex-col rounded-xl border-2 border-gray-200 bg-white p-6 text-left transition-all duration-300 hover:border-blue-300 hover:shadow-lg">
					<div class="mb-4">
						<h4 class="text-2xl font-bold text-gray-800">Step In</h4>
						{#if isEarlyBirdActive}
							<div class="mb-2">
								<div class="text-3xl font-bold text-blue-600">
									€{selectedRole === 'couple' ? pricing.stepIn.earlyBird.couple : pricing.stepIn.earlyBird.individual}
								</div>
								<div class="text-lg text-gray-500">
									<span class="line-through">€{selectedRole === 'couple' ? pricing.stepIn.regular.couple : pricing.stepIn.regular.individual}</span>
									<span class="ml-2 text-sm text-green-600 font-semibold">Early Bird Price</span>
								</div>
							</div>
						{:else}
							<div class="text-3xl font-bold text-blue-600">
								€{selectedRole === 'couple' ? pricing.stepIn.regular.couple : pricing.stepIn.regular.individual}
							</div>
						{/if}
					</div>
					<ul class="mb-6 space-y-2 text-gray-700">
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							Weekly Monday classes (8 weeks)
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							Recap materials &mdash; videos and materials to help you practice what you learn in classes
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							Bonus materials &mdash; additional videos and materials that go beyond what is taught in classes. If you want to go deeper and learn more at home,
							we're happy to help you out.
						</li>
					</ul>
					<button
						onclick={() => selectPackage('step-in')}
						class="mt-auto w-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-xl plausible-event-name=StepInPackageClick"
					>
						Choose Step In
					</button>
				</div>

				<!-- All In Package -->
				<div class="flex flex-col rounded-xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-left transition-all duration-300 hover:border-purple-300 hover:shadow-lg relative">
					<div class="mb-4">
						<h4 class="text-2xl font-bold text-gray-800">All In</h4>
						{#if isEarlyBirdActive}
							<div class="mb-2">
								<div class="text-3xl font-bold text-purple-600">
									€{selectedRole === 'couple' ? pricing.allIn.earlyBird.couple : pricing.allIn.earlyBird.individual}
								</div>
								<div class="text-lg text-gray-500">
									<span class="line-through">€{selectedRole === 'couple' ? pricing.allIn.regular.couple : pricing.allIn.regular.individual}</span>
									<span class="ml-2 text-sm text-green-600 font-semibold">Early Bird Price</span>
								</div>
							</div>
						{:else}
							<div class="text-3xl font-bold text-purple-600">
								€{selectedRole === 'couple' ? pricing.allIn.regular.couple : pricing.allIn.regular.individual}
							</div>
						{/if}
					</div>
					<ul class="mb-6 space-y-2 text-gray-700">
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							Everything in Step In
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							<span><a href={localizeHref('/zouk-o-saturday')} target="_blank" rel="noopener" class="underline">Zouk'o'Saturdays</a> (8 additional sessions)</span>
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							Money-back guarantee &mdash; If you attend all the Mondays and at least two of the Zouk'o'Saturdays, but still don't feel able to dance socially, we'll refund you in full.
						</li>
					</ul>
					<button
						onclick={() => selectPackage('all-in')}
						class="mt-auto w-full rounded-full bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-purple-600 hover:to-purple-700 hover:shadow-xl plausible-event-name=AllInPackageClick"
					>
						Choose All In
					</button>
				</div>
			</div>
		</div>
	{/if}

	<!-- Final Registration Button -->
	{#if selectedRole && selectedPackage && finalRegistrationUrl}
		<div class="mb-8">
			<div class="mb-4 flex items-center justify-center">
				<button
					onclick={resetSelections}
					class="mr-4 text-sm text-gray-500 hover:text-gray-700 underline"
				>
					← Back to package selection
				</button>
				<h3 class="text-xl font-bold text-gray-800">Complete Your Registration</h3>
			</div>

			<div class="mb-6 rounded-xl border border-green-200 bg-green-50 p-6">
				<p class="mb-2 text-lg font-medium text-green-800">
					{selectedRole === 'couple' ? 'Couple' : selectedRole === 'leader' ? 'Leader' : 'Follower'} Registration - {selectedPackage === 'step-in' ? 'Step In' : 'All In'} Package
				</p>
				{#if isEarlyBirdActive}
					<div class="mb-2">
						<p class="text-2xl font-bold text-green-600">
							€{selectedRole === 'couple' ?
								(selectedPackage === 'step-in' ? pricing.stepIn.earlyBird.couple : pricing.allIn.earlyBird.couple) :
								(selectedPackage === 'step-in' ? pricing.stepIn.earlyBird.individual : pricing.allIn.earlyBird.individual)
							}
						</p>
						<p class="text-sm text-green-700">
							Early Bird Price (Save €{selectedRole === 'couple' ?
								(selectedPackage === 'step-in' ? pricing.stepIn.regular.couple - pricing.stepIn.earlyBird.couple : pricing.allIn.regular.couple - pricing.allIn.earlyBird.couple) :
								(selectedPackage === 'step-in' ? pricing.stepIn.regular.individual - pricing.stepIn.earlyBird.individual : pricing.allIn.regular.individual - pricing.allIn.earlyBird.individual)
							}!)
						</p>
					</div>
				{:else}
					<p class="text-2xl font-bold text-green-600">
						€{selectedRole === 'couple' ?
							(selectedPackage === 'step-in' ? pricing.stepIn.regular.couple : pricing.allIn.regular.couple) :
							(selectedPackage === 'step-in' ? pricing.stepIn.regular.individual : pricing.allIn.regular.individual)
						}
					</p>
				{/if}
			</div>

			<a
				href={finalRegistrationUrl}
				target="_blank"
				rel="noopener"
				class="group plausible-event-name=FinalRegistrationClick relative mx-auto block max-w-md overflow-hidden rounded-full bg-gradient-to-r from-green-500 to-green-600 px-12 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-green-600 hover:to-green-700 hover:shadow-2xl"
			>
				<span class="relative z-10 flex items-center justify-center">
					👉 &nbsp;&nbsp;Complete Registration
				</span>
				<div
					class="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 opacity-0 transition-opacity group-hover:opacity-100"
				></div>
			</a>
		</div>
	{/if}
	{/if}
</div>

<!-- Leader/Follower Accordion -->
<Accordion title="Leader? Follower? What are those?" analyticsEvent="LeaderFollowerAccordionOpen">
	<p class="mb-4 text-lg">
		In partner dances like Brazilian Zouk, there are two roles that work together to create the
		dance: leader and follower.
	</p>
	<p class="text-lg">
		Traditionally, the leader has been a man and the follower a woman. But nowadays, it's not that
		unusual for a woman to dance as a leader or a man to dance as a follower. Feel free to register
		as either role, regardless of your gender.
	</p>
</Accordion>

<!-- Teacher Modal -->
<Modal isOpen={isTeacherModalOpen} title="Meet Your Teachers" size="xl" on:close={closeTeacherModal}>
	<!-- Teacher Introduction Video -->
	<div class="mb-8">
		<div class="mb-4 text-center">
			<h4 class="mb-2 text-lg font-semibold text-gray-800">Get to know Jukka and Anna</h4>
		</div>
		<div class="relative">
			<iframe
				class="w-full rounded-xl shadow-lg md:aspect-video"
				style="aspect-ratio: 9/16;"
				width="100%"
				src="https://www.youtube.com/embed/Vx7Wm4mq9Qw?si=2_LukWGlPQeiNVja&modestbranding=1&showinfo=0"
				title="Meet Your Teachers - Jukka and Anna"
				frameborder="0"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerpolicy="strict-origin-when-cross-origin"
				allowfullscreen
			></iframe>
		</div>
	</div>

	<section class="space-y-12">
		<Introduction imgSrc={jukka} imgAlt="Jukka" name="Jukka Välimaa" alwaysExpanded>
			<p class="mb-2">
				Jukka is the main organizer for Zouk Zero to Hero. He started learning Brazilian Zouk in
				2010, never stopped, and does not intend to stop. The craft and the art of the dance - and
				of teaching the dance - is endlessly fascinating to him.
			</p>
			<p class="mb-2">
				His main teachers have been Freddy and Andressa, and he taught for many years at Helsinki
				Dance Central. He teaches mostly in Helsinki, but has also taught in many other European
				countries over the years.
			</p>
		</Introduction>

		<Introduction imgSrc={anna} imgAlt="Anna" name="Anna Zahrmann" alwaysExpanded>
			<p class="mb-2">
				Anna caught the Brazilian Zouk bug in 2020 (thanks, Jukka and Kristina!) — and quickly found
				herself hooked. Inspired by the creativity and freedom the dance offers, what began as a
				hobby soon grew into a deep passion. She started her journey learning from Jukka & Kristina
				and Freddy & Andressa, and later traveled across Europe to study with top international
				teachers and immerse herself in the global Zouk community.
			</p>
			<p class="mb-2">
				Over time, Anna transitioned from student to assistant, and now teaches and organizes events
				in the local Zouk scene.
			</p>
		</Introduction>
	</section>
</Modal>

<!-- Zouk'o'Saturdays Accordion
<Accordion
	title="Do I need to go to all the included Saturdays?"
	analyticsEvent="ZoukSaturdaysAccordionOpen"
>
	<p class="mb-2 text-lg">
		No. You don't have to attend all the
		<a href={localizeHref('/zouk-o-saturday')} target="_blank" rel="noopener" class="underline">Zouk'o'Saturdays</a
		>. They are included, but how many you attend is up to you.
	</p>

	<p class="text-lg">
		That said, we encourage you to go to as many as you can! When learning a new skill, the more
		practice you get, the better. Also, our money-back guarantee only applies if you attend at least
		two of them.
	</p>
</Accordion> -->

<!-- Can I benefit Accordion -->
<Accordion
	title="I've attended many Brazilian Zouk drop-in classes already. Can I benefit from this course?"
	analyticsEvent="CanIBenefitAccordionOpen"
>
	<p class="mb-2 text-lg">
		Yes. Drop-in classes can be great for getting a feel for the dance, but they don't usually go
		deep into details or technique.
	</p>
	<p class="mb-2 text-lg">
		Usually, when we teach introductory drop-in classes, we teach enough basics for people to get
		by, but there is no time to go deep. It's not that we wouldn't like to, but we have to move fast for
		the class to fit everyone.
	</p>

	<p class="mb-2 text-lg">
		In this course, we will work not only on teaching you enough basics to dance, but also on making
		those basics work as well possible. This will improve your dance more in the short
		and long run than just collecting new moves.
	</p>
	<p class="text-lg">
		You may want to check out this article by Jukka that went viral in the global Zouk community more than 10 years ago:
		<a
			href="https://zouksidedown.wordpress.com/2014/04/20/zouk-back-to-basics/"
			target="_blank"
			rel="noopener"
			class="underline"
		>
			Zouk: Back to Basics (2014)
		</a>
	</p>
</Accordion>

<!-- Epassi / Edenred Accordion -->
<Accordion
	title="Can I pay with Epassi or Edenred vouchers?"
	analyticsEvent="EpassiEdenredAccordionOpen"
>
	<p class="mb-2 text-lg">
		Yep! Email
		<a href="mailto:jukka@zoukzerotohero.com" class="underline">jukka@zoukzerotohero.com</a>
		for details.
	</p>
</Accordion>

<!-- Contact Information -->
<p class="mb-4 text-center text-gray-600">
	Any more questions? Contact us at
	<a href="mailto:jukka@zoukzerotohero.com" class="underline">via email</a>
	or
	<a
		href="https://www.facebook.com/profile.php?id=61551733333069"
		target="_blank"
		rel="noopener"
		class="underline">with Facebook Messenger</a
	>.
</p>

<div
	class="mb-24 rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-blue-50 p-8 text-center md:mb-12"
>
	<div class="mb-6 text-center"></div>
	<p class="mb-2 text-3xl font-bold text-green-800">🙌 See you in class! 🙌</p>
</div>

<!-- Sticky mobile CTA -->
{#if isRegistrationOpen}
	<div
		class="fixed right-0 bottom-0 left-0 z-50 border-t border-gray-200 bg-white/95 backdrop-blur md:hidden"
	>
		<div class="mx-auto flex max-w-xl items-center justify-center p-3">
			<button
				onclick={scrollToRegistration}
				class="plausible-event-name=MobileCTAClick w-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 text-center text-sm font-bold text-white shadow-md transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-lg"
			>
				Register now
			</button>
		</div>
	</div>
{/if}
