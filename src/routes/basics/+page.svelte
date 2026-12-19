<script lang="ts">
	import partner_pose_landscape from '$lib/assets/images/partner_pose_landscape.jpg';
	import partner_pose_portrait from '$lib/assets/images/partner_pose_portrait.jpg';
	import jukka from '$lib/assets/images/jukka.jpg';
	import anna from '$lib/assets/images/anna.jpg';
	import { Introduction, Accordion, Modal } from '$lib';
	import TryOutSaturday from '$lib/TryOutSaturday.svelte';
	import { TRY_OUT_FACEBOOK_URL } from '$lib/tryOutSaturday';
	import { BASICS_REGISTRATION_HASH, isEarlyBirdActive as checkEarlyBirdActive } from '$lib/basicsCourse';
	import { m } from '$lib/paraglide/messages.js';
	import { localizeHref } from '$lib/paraglide/runtime';
	import { absoluteUrl } from '$lib/site';
	import { onMount } from 'svelte';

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
	const earlyBirdDeadline = m['basics.early_bird_deadline']();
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

	function roleLabel(role: string | null): string {
		if (role === 'couple') return m['basics.role_couple']();
		if (role === 'leader') return m['basics.role_leader']();
		return m['basics.role_follower']();
	}

	function packageLabel(packageType: string | null): string {
		return packageType === 'step-in' ? m['basics.package_step_in']() : m['basics.package_all_in']();
	}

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
	<title>{m['seo.basics_title']()}</title>
	<meta name="description" content={m['seo.basics_description']()} />
	<meta property="og:title" content={m['seo.basics_title']()} />
	<meta property="og:description" content={m['seo.basics_og_description']()} />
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
				{m['basics.brand_title']()}
			</h1>
			<h2 class="mb-4 text-2xl font-bold text-gray-800 md:text-3xl">
				{m['basics.headline']()}
			</h2>
			<p class="mx-auto max-w-3xl text-xl text-gray-600 md:text-2xl">
				{m['basics.tagline']()}
			</p>
		</div>

		<!-- Key Benefits Preview -->
		<div class="mb-8 grid gap-4 md:grid-cols-3">
			<div
				class="flex items-center justify-center rounded-xl bg-white/80 p-4 text-center shadow-lg backdrop-blur"
			>
				<div class="flex flex-col items-center">
					<span class="mb-2 text-3xl">💃</span>
					<span class="font-semibold text-gray-800">{m['basics.benefit_no_partner']()}</span>
				</div>
			</div>
			<div
				class="flex items-center justify-center rounded-xl bg-white/80 p-4 text-center shadow-lg backdrop-blur"
			>
				<div class="flex flex-col items-center">
					<span class="mb-2 text-3xl">👣</span>
					<span class="font-semibold text-gray-800">{m['basics.benefit_no_experience']()}</span>
				</div>
			</div>
			<div
				class="flex items-center justify-center rounded-xl bg-white/80 p-4 text-center shadow-lg backdrop-blur"
			>
				<div class="flex flex-col items-center">
					<span class="mb-2 text-3xl">🌟</span>
					<span class="font-semibold text-gray-800">{m['basics.benefit_structured']()}</span>
				</div>
			</div>
		</div>

		<!-- Enhanced CTA Section -->
		<div class="mb-4 text-center">
			<!-- Try Zouk with course teachers at Zouk'o'Saturday -->
			<TryOutSaturday>
				<div class="mb-6 rounded-xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4">
					<p class="mb-3 text-lg font-medium text-orange-800">
						<span class="font-bold text-orange-600">🎉 {m['basics.try_out_title']()}</span>
					</p>
					<p class="mb-4 text-sm text-orange-700">
						{m['basics.try_out_description']()}
					</p>
					<a
						href={TRY_OUT_FACEBOOK_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-block rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl plausible-event-name=TryItOutZoukOSaturdayClick"
					>
						<span class="flex items-center justify-center">
							<span class="mr-2">🎪</span>
							{m['basics.try_out_link']()}
						</span>
					</a>
				</div>
			</TryOutSaturday>

			<div class="mb-4">
				<p class="text-lg font-medium text-gray-700">
					<span class="font-bold text-red-600">{m['basics.starts']()}</span>
				</p>
			</div>

			{#if isRegistrationOpen}
				<div class="mx-auto flex max-w-lg justify-center">
					<button
						onclick={scrollToRegistration}
						class="plausible-event-name=TopRegistrationClick w-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-2xl"
					>
						{m['basics.register_now']()}
					</button>
				</div>
			{:else}
				<div class="mx-auto max-w-lg rounded-xl border-2 border-blue-200 bg-white/80 p-6 shadow-lg backdrop-blur">
					<p class="mb-2 text-xl font-bold text-blue-800">{m['basics.registration_opens_soon']()}</p>
				</div>
			{/if}
		</div>
	</div>
</div>

<!-- Course Details Section -->
<div class="mb-12">
	<h2 class="mb-6 text-center text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-blue-100 p-2">🗓️</span>
		{m['basics.course_details_title']()}
	</h2>

	<div class="rounded-xl border border-blue-200 bg-blue-50 p-6">
		<div class="grid gap-6 md:grid-cols-2">
			<div>
				<div class="mb-3 flex items-center">
					<span class="mr-3 text-xl">📅</span>
					<span class="font-bold">{m['basics.schedule_label']()}</span>
				</div>
				<ul class="space-y-2 text-blue-700">
					<li><b>{m['basics.start_date_label']()}</b> {m['basics.start_date_value']()}</li>
					<li><b>{m['basics.end_date_label']()}</b> {m['basics.end_date_value']()}</li>
					<li><b>{m['basics.duration_label']()}</b> {m['basics.duration_value']()}</li>
					<li><b>{m['basics.time_label']()}</b> {m['basics.time_value']()}</li>
				</ul>
			</div>
			<div>
				<div class="mb-3 flex items-center">
					<span class="mr-3 text-xl">📍</span>
					<span class="font-bold">{m['basics.location_team_label']()}</span>
				</div>
				<ul class="space-y-2 text-blue-700">
					<li><b>{m['basics.location_label']()}</b> {m['basics.location_value']()}</li>
					<li><b>{m['basics.teachers_label']()}</b> {m['basics.teachers_names']()}
						<button
							onclick={openTeacherModal}
							class="ml-2 text-blue-600 underline hover:text-blue-800"
						>
							{m['basics.learn_more']()}
						</button>
					</li>
				</ul>
			</div>
			<div>
				<div class="mb-3 flex items-center">
					<span class="mr-3 text-xl">💰</span>
					<span class="font-bold">{m['basics.price_label']()}</span>
				</div>
				<ul class="space-y-2 text-blue-700">
					{#if isEarlyBirdActive}
						<li><b>{m['basics.early_bird_until']({ deadline: earlyBirdDeadline })}</b></li>
						<li>
							<b>{m['basics.step_in_package_label']()}</b>:
							<span class="line-through">€{pricing.stepIn.regular.individual}</span>
							€{pricing.stepIn.earlyBird.individual} ({m['basics.price_individual']()}),
							<span class="line-through">€{pricing.stepIn.regular.couple}</span>
							€{pricing.stepIn.earlyBird.couple} ({m['basics.price_couple']()})
						</li>
						<li>
							<b>{m['basics.all_in_package_label']()}</b>:
							<span class="line-through">€{pricing.allIn.regular.individual}</span>
							€{pricing.allIn.earlyBird.individual} ({m['basics.price_individual']()}),
							<span class="line-through">€{pricing.allIn.regular.couple}</span>
							€{pricing.allIn.earlyBird.couple} ({m['basics.price_couple']()}),
							{m['basics.includes_saturdays_guarantee']()}
						</li>
					{:else}
						<li>
							<b>{m['basics.step_in_package_label']()}</b>: €{pricing.stepIn.regular.individual}
							({m['basics.price_individual']()}), €{pricing.stepIn.regular.couple}
							({m['basics.price_couple']()})
						</li>
						<li>
							<b>{m['basics.all_in_package_label']()}</b>: €{pricing.allIn.regular.individual}
							({m['basics.price_individual']()}), €{pricing.allIn.regular.couple}
							({m['basics.price_couple']()}), {m['basics.includes_saturdays_guarantee']()}
						</li>
					{/if}
					<li>{m['basics.lower_couple_prices']()}</li>
					<li class="font-medium text-green-800">{m['basics.epassi_edenred']()}</li>
					{#if isRegistrationOpen}
						<li>{m['basics.more_details_when_choosing']()}</li>
					{/if}
				</ul>
			</div>
		</div>
	</div>
</div>

<!-- Video Section -->
<div class="mb-6">
	<div class="mb-6 text-center">
		<h3 class="mb-2 text-2xl font-bold text-gray-800">{m['basics.video_title']()}</h3>
		<p class="text-gray-600">{m['basics.video_subtitle']()}</p>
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
			{m['basics.story_p1']()}
		</p>
		<p class="text-lg font-medium">{m['basics.story_p2']()}</p>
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
		<p class="mt-4 text-center text-sm text-gray-600">{m['basics.teachers_caption']()}</p>
		<button
			onclick={openTeacherModal}
			class="mt-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-lg"
		>
			{m['basics.learn_more_teachers']()}
		</button>
	</div>
</div>

<!-- Course Description -->
<div class="mb-12 rounded-xl border bg-white p-6 shadow-lg">
	<p class="text-lg leading-relaxed">
		{m['basics.course_description']()}
	</p>
</div>

<!-- What You'll Get Section -->
<div class="mb-12">
	<h2 class="mb-6 text-center text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-green-100 p-2">🎁</span>
		{m['basics.what_you_get_title']()}
	</h2>

	<div class="grid gap-6 md:grid-cols-2">
		<div class="rounded-xl border border-green-200 bg-green-50 p-6">
			<h3 class="mb-3 font-bold text-green-800">📚 {m['basics.core_learning_title']()}</h3>
			<ul class="space-y-2 text-green-700">
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>{m['basics.core_classes']()}</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>{m['basics.core_structured']()}</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>{m['basics.core_recap']()}</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>{m['basics.core_bonus']()}</span>
				</li>
			</ul>
		</div>

		<div class="rounded-xl border border-blue-200 bg-blue-50 p-6">
			<h3 class="mb-3 font-bold text-blue-800">🤝 {m['basics.support_title']()}</h3>
			<ul class="space-y-2 text-blue-700">
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>{m['basics.support_rotating']()}</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span
						><a href={localizeHref('/community-guidelines')} target="_blank" rel="noopener" class="underline"
							>{m['basics.support_community_link']()}</a
						>
						{m['basics.support_community_suffix']()}</span
					>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>{m['basics.support_feedback']()}</span>
				</li>
				<li class="flex items-start">
					<span class="mr-2">✓</span>
					<span>{m['basics.support_parties']()}</span>
				</li>
			</ul>
		</div>
	</div>

	<!-- Optional Package Section -->
	<div class="mt-6 rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50 p-6">
		<div class="mb-3 flex items-center">
			<span class="mr-3 text-2xl">⭐</span>
			<h3 class="font-bold text-purple-800">{m['basics.optional_all_in_title']()}</h3>
		</div>
		<p class="mb-4 text-purple-700">
			{m['basics.optional_all_in_intro']()}
		</p>
		<div class="grid gap-4 md:grid-cols-2">
			<div class="rounded-lg border border-purple-200 bg-white/50 p-4">
				<div class="mb-2 flex items-center">
					<span class="mr-2 text-xl">🎪</span>
					<span class="font-semibold text-purple-800">{m['basics.optional_saturdays_title']()}</span>
				</div>
				<p class="text-sm text-purple-700">
					<a href={localizeHref('/zouk-o-saturday')} class="underline"
						>{m['basics.optional_saturdays_link']()}</a
					>{m['basics.optional_saturdays_body_after']()}
				</p>
			</div>
			<div class="rounded-lg border border-purple-200 bg-white/50 p-4">
				<div class="mb-2 flex items-center">
					<span class="mr-2 text-xl">🛡️</span>
					<span class="font-semibold text-purple-800">{m['basics.optional_guarantee_title']()}</span>
				</div>
				<p class="text-sm text-purple-700">
					{m['basics.optional_guarantee_body']()}
				</p>
			</div>
		</div>
	</div>
</div>

<!-- Philosophy Section -->
<div class="mb-12 rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 p-8 text-center">
	<p class="mb-4 text-lg font-medium">
		{m['basics.philosophy_p1']()}
	</p>
	<p class="text-lg">
		{m['basics.philosophy_p2']()}
	</p>
</div>

<!-- Ready to Join Section -->
<div id={BASICS_REGISTRATION_HASH} class="mb-12 text-center">
	<h2 class="mb-6 text-2xl font-bold md:text-3xl">
		<span class="mr-3 inline-block rounded-full bg-purple-100 p-2">🔗</span>
		{m['basics.ready_title']()}
	</h2>

	<div class="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">
		<p class="font-medium text-green-800">
			{m['basics.epassi_banner_before']()}
			<a href="mailto:jukka@zoukzerotohero.com" class="underline">{m['basics.epassi_banner_email']()}</a>
			{m['basics.epassi_banner_after']()}
		</p>
	</div>

	{#if !isRegistrationOpen}
		<div class="mb-8 rounded-xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-8">
			<p class="mb-4 text-2xl font-bold text-blue-800">{m['basics.registration_opens_soon']()}</p>
		</div>
	{:else}
	<!-- Step 1: Choose Your Role -->
	{#if !selectedRole}
		<div class="mb-8">
			<h3 class="mb-6 text-xl font-bold text-gray-800">{m['basics.step1_title']()}</h3>
			<div class="mx-auto flex max-w-4xl flex-col justify-center gap-4 md:flex-row">
				<button
					onclick={() => selectRole('leader')}
					class="group plausible-event-name=LeaderRoleClick relative overflow-hidden rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-12 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-2xl"
				>
					<span class="relative z-10 flex items-center justify-center">
						👉 &nbsp;{m['basics.register_as_leader']()}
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
						👉 &nbsp;{m['basics.register_as_follower']()}
					</span>
				</button>

				<button
					onclick={() => selectRole('couple')}
					class="group plausible-event-name=CoupleRoleClick relative overflow-hidden rounded-full bg-gradient-to-r from-green-500 to-green-600 px-12 py-4 font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:from-green-600 hover:to-green-700 hover:shadow-2xl"
				>
					<span class="relative z-10 flex items-center justify-center">
						👉 &nbsp;{m['basics.register_as_couple']()}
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
					{m['basics.back_to_role']()}
				</button>
				<h3 class="text-xl font-bold text-gray-800">
					{m['basics.step2_title']({ role: roleLabel(selectedRole) })}
				</h3>
			</div>

			{#if isEarlyBirdActive}
				<div class="mb-6 rounded-xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 p-4 text-center">
					<p class="text-lg font-semibold text-orange-800">
						🎉 {m['basics.early_bird_active_title']()}
					</p>
					<p class="text-sm text-orange-700">
						{m['basics.early_bird_active_body']({ deadline: earlyBirdDeadline })}
					</p>
				</div>
			{/if}

			<div class="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
				<!-- Step In Package -->
				<div class="flex flex-col rounded-xl border-2 border-gray-200 bg-white p-6 text-left transition-all duration-300 hover:border-blue-300 hover:shadow-lg">
					<div class="mb-4">
						<h4 class="text-2xl font-bold text-gray-800">{m['basics.package_step_in']()}</h4>
						{#if isEarlyBirdActive}
							<div class="mb-2">
								<div class="text-3xl font-bold text-blue-600">
									€{selectedRole === 'couple' ? pricing.stepIn.earlyBird.couple : pricing.stepIn.earlyBird.individual}
								</div>
								<div class="text-lg text-gray-500">
									<span class="line-through">€{selectedRole === 'couple' ? pricing.stepIn.regular.couple : pricing.stepIn.regular.individual}</span>
									<span class="ml-2 text-sm text-green-600 font-semibold">{m['basics.early_bird_price_label']()}</span>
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
							{m['basics.step_in_feature_classes']()}
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							{m['basics.step_in_feature_recap']()}
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							{m['basics.step_in_feature_bonus']()}
						</li>
					</ul>
					<button
						onclick={() => selectPackage('step-in')}
						class="mt-auto w-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-xl plausible-event-name=StepInPackageClick"
					>
						{m['basics.choose_step_in']()}
					</button>
				</div>

				<!-- All In Package -->
				<div class="flex flex-col rounded-xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-left transition-all duration-300 hover:border-purple-300 hover:shadow-lg relative">
					<div class="mb-4">
						<h4 class="text-2xl font-bold text-gray-800">{m['basics.package_all_in']()}</h4>
						{#if isEarlyBirdActive}
							<div class="mb-2">
								<div class="text-3xl font-bold text-purple-600">
									€{selectedRole === 'couple' ? pricing.allIn.earlyBird.couple : pricing.allIn.earlyBird.individual}
								</div>
								<div class="text-lg text-gray-500">
									<span class="line-through">€{selectedRole === 'couple' ? pricing.allIn.regular.couple : pricing.allIn.regular.individual}</span>
									<span class="ml-2 text-sm text-green-600 font-semibold">{m['basics.early_bird_price_label']()}</span>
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
							{m['basics.all_in_feature_everything']()}
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							<span
								><a href={localizeHref('/zouk-o-saturday')} target="_blank" rel="noopener" class="underline"
									>{m['basics.all_in_feature_saturdays_link']()}</a
								>{m['basics.all_in_feature_saturdays_after']()}</span
							>
						</li>
						<li class="flex items-start">
							<span class="mr-2 text-green-500">✓</span>
							{m['basics.all_in_feature_guarantee']()}
						</li>
					</ul>
					<button
						onclick={() => selectPackage('all-in')}
						class="mt-auto w-full rounded-full bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-3 font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-purple-600 hover:to-purple-700 hover:shadow-xl plausible-event-name=AllInPackageClick"
					>
						{m['basics.choose_all_in']()}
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
					{m['basics.back_to_package']()}
				</button>
				<h3 class="text-xl font-bold text-gray-800">{m['basics.complete_registration_title']()}</h3>
			</div>

			<div class="mb-6 rounded-xl border border-green-200 bg-green-50 p-6">
				<p class="mb-2 text-lg font-medium text-green-800">
					{m['basics.registration_summary']({
						role: roleLabel(selectedRole),
						packageName: packageLabel(selectedPackage)
					})}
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
							{m['basics.early_bird_save']({
								amount: String(
									selectedRole === 'couple'
										? selectedPackage === 'step-in'
											? pricing.stepIn.regular.couple - pricing.stepIn.earlyBird.couple
											: pricing.allIn.regular.couple - pricing.allIn.earlyBird.couple
										: selectedPackage === 'step-in'
											? pricing.stepIn.regular.individual - pricing.stepIn.earlyBird.individual
											: pricing.allIn.regular.individual - pricing.allIn.earlyBird.individual
								)
							})}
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
					👉 &nbsp;&nbsp;{m['basics.complete_registration']()}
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
<Accordion title={m['basics.leader_follower_accordion_title']()} analyticsEvent="LeaderFollowerAccordionOpen">
	<p class="mb-4 text-lg">
		{m['basics.leader_follower_p1']()}
	</p>
	<p class="text-lg">
		{m['basics.leader_follower_p2']()}
	</p>
</Accordion>

<!-- Teacher Modal -->
<Modal isOpen={isTeacherModalOpen} title={m['basics.teachers_modal_title']()} size="xl" on:close={closeTeacherModal}>
	<!-- Teacher Introduction Video -->
	<div class="mb-8">
		<div class="mb-4 text-center">
			<h4 class="mb-2 text-lg font-semibold text-gray-800">{m['basics.teachers_modal_video_heading']()}</h4>
		</div>
		<div class="relative">
			<iframe
				class="w-full rounded-xl shadow-lg md:aspect-video"
				style="aspect-ratio: 9/16;"
				width="100%"
				src="https://www.youtube.com/embed/Vx7Wm4mq9Qw?si=2_LukWGlPQeiNVja&modestbranding=1&showinfo=0"
				title={m['basics.teachers_modal_video_title']()}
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
				{m['who_are_we.jukka_1']()}
			</p>
			<p class="mb-2">
				{m['who_are_we.jukka_2']()}
			</p>
		</Introduction>

		<Introduction imgSrc={anna} imgAlt="Anna" name="Anna Zahrmann" alwaysExpanded>
			<p class="mb-2">
				{m['who_are_we.anna_1']()}
			</p>
			<p class="mb-2">
				{m['who_are_we.anna_2']()}
			</p>
		</Introduction>
	</section>
</Modal>

<!-- Can I benefit Accordion -->
<Accordion
	title={m['basics.can_benefit_accordion_title']()}
	analyticsEvent="CanIBenefitAccordionOpen"
>
	<p class="mb-2 text-lg">
		{m['basics.can_benefit_p1']()}
	</p>
	<p class="mb-2 text-lg">
		{m['basics.can_benefit_p2']()}
	</p>

	<p class="mb-2 text-lg">
		{m['basics.can_benefit_p3']()}
	</p>
	<p class="text-lg">
		{m['basics.can_benefit_p4_before']()}
		<a
			href="https://zouksidedown.wordpress.com/2014/04/20/zouk-back-to-basics/"
			target="_blank"
			rel="noopener"
			class="underline"
		>
			{m['basics.can_benefit_article_link']()}
		</a>
	</p>
</Accordion>

<!-- Epassi / Edenred Accordion -->
<Accordion
	title={m['basics.epassi_accordion_title']()}
	analyticsEvent="EpassiEdenredAccordionOpen"
>
	<p class="mb-2 text-lg">
		{m['basics.epassi_accordion_body_before']()}
		<a href="mailto:jukka@zoukzerotohero.com" class="underline">jukka@zoukzerotohero.com</a>
		{m['basics.epassi_accordion_body_after']()}
	</p>
</Accordion>

<!-- Contact Information -->
<p class="mb-4 text-center text-gray-600">
	{m['basics.contact_before']()}
	<a href="mailto:jukka@zoukzerotohero.com" class="underline">{m['basics.contact_email']()}</a>
	{m['basics.contact_or']()}
	<a
		href="https://www.facebook.com/profile.php?id=61551733333069"
		target="_blank"
		rel="noopener"
		class="underline">{m['basics.contact_facebook']()}</a
	>.
</p>

<div
	class="mb-24 rounded-xl border border-green-200 bg-gradient-to-r from-green-50 to-blue-50 p-8 text-center md:mb-12"
>
	<div class="mb-6 text-center"></div>
	<p class="mb-2 text-3xl font-bold text-green-800">🙌 {m['basics.see_you']()} 🙌</p>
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
				{m['basics.register_now_mobile']()}
			</button>
		</div>
	</div>
{/if}
