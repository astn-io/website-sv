import {
	type Icon,
	IconArtboard,
	IconBook,
	IconBriefcase,
	IconCode,
	IconCube,
	IconMessageDots,
	IconNews,
	IconRefresh,
	IconTool,
	IconUser
} from '@tabler/icons-svelte';

export type InternalLink = {
	title: string;
	href: string;
	description: string;
	icon?: Icon;
};

export type InternalLinkGroup = InternalLink[];

export const about: InternalLinkGroup = [
	{
		title: 'About Me',
		href: '/about',
		description: 'Learn more about Austin.',
		icon: IconUser
	},
	{
		title: 'Now',
		href: '/now',
		description: 'Read what Austin is currently up to.',
		icon: IconRefresh
	},
	{
		title: 'Uses',
		href: '/uses',
		description: 'Discover what tools, programs, and gadgets Austin uses.',
		icon: IconTool
	},
	{
		title: 'Resume',
		href: '/resume',
		description: "Take a look at Austin's work experience.",
		icon: IconBriefcase
	}
];

export const writing: InternalLinkGroup = [
	{
		title: 'Blog',
		href: '/blog',
		description: 'Opinions and essays by Austin.',
		icon: IconNews
	},
	{
		title: 'Guides',
		href: '/guides',
		description: 'Tutorials and walk-throughs covering a variety of topics.',
		icon: IconBook
	},
	{
		title: 'Notes',
		href: '/notes',
		description: 'Simple and short thoughts and notes by Austin.',
		icon: IconMessageDots
	}
];

export const projects: InternalLinkGroup = [
	{
		title: 'Frontend Development',
		href: '/projects/frontend',
		description: 'View all frontend projects by Austin.',
		icon: IconCode
	},
	{
		title: 'Graphic Design',
		href: '/projects/graphic-design',
		description: 'View all projects by Austin that cover visual communication.',
		icon: IconArtboard
	},
	{
		title: '3D Design & Animation',
		href: '/projects/3d-art',
		description: 'View all 3D projects made by Austin.',
		icon: IconCube
	}
];
