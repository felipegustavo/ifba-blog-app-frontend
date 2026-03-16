import { getAllCategories } from '$lib/services/category.service';
import { getAllPosts, getPostsByCategory, getPostsByKeyword } from '$lib/services/post.service';
import type { PageLoad } from './$types';

const DEFAULT_PAGE = 0;
const DEFAULT_SIZE = 10;

export const load: PageLoad = async ({ url }) => {
	const page = Number(url.searchParams.get('page') ?? DEFAULT_PAGE);
	const size = Number(url.searchParams.get('size') ?? DEFAULT_SIZE);
	const categoryIdParam = url.searchParams.get('categoryId');
	const keyword =
		url.searchParams.get('keyword')?.trim() ?? url.searchParams.get('q')?.trim() ?? '';

	let posts;

	if (keyword) {
		posts = await getPostsByKeyword(keyword, page, size);
	} else if (categoryIdParam) {
		posts = await getPostsByCategory(Number(categoryIdParam), page, size);
	} else {
		posts = await getAllPosts(page, size);
	}

	return {
		categories: await getAllCategories(),
		posts,
		filters: {
			page,
			size,
			categoryId: categoryIdParam ? Number(categoryIdParam) : null,
			keyword
		}
	};
};
