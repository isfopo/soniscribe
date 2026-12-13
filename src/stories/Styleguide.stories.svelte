<script module>
	import preview from '../../.storybook/preview';
	import Styleguide from './Styleguide.svelte';

	const { Story } = preview.meta({
		title: 'Styleguide',
		component: Styleguide,
		tags: ['autodocs']
	});
</script>

<Story name="Overview" />
