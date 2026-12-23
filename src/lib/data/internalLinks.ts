import {
	type Icon,
	IconArtboard,
	IconBook,
	IconBraces,
	IconBriefcase,
	IconCode,
	IconCube,
	IconInfinity2,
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
		description: 'Learn more about me',
		icon: IconUser
	},
	{
		title: 'Now',
		href: '/now',
		description: "Read what I'm is currently up to",
		icon: IconRefresh
	},
	{
		title: 'Uses',
		href: '/uses',
		description: 'Discover what tools, programs, and gadgets I use',
		icon: IconTool
	},
	{
		title: 'Resume',
		href: '/resume',
		description: 'Take a look at my work experience',
		icon: IconBriefcase
	}
];

export const writing: InternalLinkGroup = [
	{
		title: 'Blog',
		href: '/blog',
		description: 'Longer form opinions and essays',
		icon: IconNews
	},
	{
		title: 'Guides',
		href: '/guides',
		description: 'Tutorials and walk-throughs',
		icon: IconBook
	},
	{
		title: 'Notes',
		href: '/notes',
		description: 'Short and simple thoughts and notes',
		icon: IconMessageDots
	},
	{
		title: 'View All Writing',
		href: '/writing',
		description: 'View all writing collections',
		icon: IconInfinity2
	}
];

export const projects: InternalLinkGroup = [
	{
		title: 'Frontend Development',
		href: '/projects/frontend',
		description: 'UI/UX Design & Implementation',
		icon: IconCode
	},
	{
		title: 'Backend Development',
		href: '/projects/backend',
		description: 'Business logic, databases, APIs',
		icon: IconBraces
	},
	{
		title: 'Graphic Design',
		href: '/projects/graphic-design',
		description: 'Graphic design and visual communication',
		icon: IconArtboard
	},
	{
		title: '3D Art',
		href: '/projects/3d-art',
		description: '3D modeling and animation',
		icon: IconCube
	},
	{
		title: 'View All Projects',
		href: '/projects',
		description: 'View all project collections',
		icon: IconInfinity2
	}
];
