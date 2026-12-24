import { getCollection } from 'astro:content';

export async function getBlogPosts(includePreview = false) {
	const posts = await getCollection('blog', ({ data }) =>
		!data.draft && (includePreview || !data.previewOnly),
	);
	return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function postPath(id: string) {
	return `/blog/${id}/`;
}
