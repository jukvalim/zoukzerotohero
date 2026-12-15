<script lang="ts">
	import { onMount } from 'svelte';
	import { isEarlyBirdActive } from './basicsCourse';

	let { children }: { children: import('svelte').Snippet } = $props();
	let visible = $state(isEarlyBirdActive());

	onMount(() => {
		visible = isEarlyBirdActive();
	});
</script>

{#if visible}
	{@render children()}
{/if}
