import type { Picture } from "@sveltejs/enhanced-img";

export type BlogPost = {
	slug?: string;
	title: string;
	description?: string | undefined;
	publishedAt: string;
	updatedAt?: string | undefined;
	draft: boolean;
	featured?: boolean | undefined;
	archived?: boolean | undefined;
	cover?: Picture | undefined;
	coverAlt?: string | undefined;
	author?: string | undefined;
	topic?: string | undefined;
	category?: string | undefined;
	tags?: string[] | undefined;
	body: string;
};
