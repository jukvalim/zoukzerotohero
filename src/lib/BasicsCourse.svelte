<script lang="ts">
	import { onMount } from 'svelte';
	import { isBasicsCourseVisible } from './basicsCourse';

	let { children }: { children: import('svelte').Snippet } = $props();
	let visible = $state(isBasicsCourseVisible());

	onMount(() => {
		visible = isBasicsCourseVisible();
	});
</script>

{#if visible}
	{@render children()}
{/if}
