<svelte:head>
	<title>IFBA Blog</title>
</svelte:head>

<script lang="ts">
	import { goto } from '$app/navigation';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function formatDate(date: string): string {
		return new Date(date).toLocaleDateString('pt-BR');
	}

	function buildQuery(params: {
		page?: number;
		size?: number;
		categoryId?: number | null;
		keyword?: string;
	}) {
		const searchParams = new URLSearchParams();
		const page = params.page ?? data.filters.page;
		const size = params.size ?? data.filters.size;
		const categoryId = params.categoryId ?? null;
		const nextKeyword = params.keyword ?? '';

		searchParams.set('page', String(page));
		searchParams.set('size', String(size));

		if (categoryId !== null) {
			searchParams.set('categoryId', String(categoryId));
		}

		if (nextKeyword.trim()) {
			searchParams.set('keyword', nextKeyword.trim());
		}

		return `/?${searchParams.toString()}`;
	}

	async function showAllPosts() {
		await goto(buildQuery({ page: 0 }));
	}

	async function filterByCategory(categoryId: number) {
		await goto(buildQuery({ page: 0, categoryId, keyword: '' }));
	}

	async function goToPage(page: number) {
		await goto(
			buildQuery({
				page,
				categoryId: data.filters.categoryId,
				keyword: data.filters.keyword
			})
		);
	}
</script>

<section class="hero">
	<h1>Svelte Blog App</h1>
	<p class="hero__description">Blog de exemplo desenvolvido na disciplina de Programação Web</p>

	<div class="tag-list" aria-label="Categories">
		<button
			class="tag-list__item"
			class:tag-list__item--active={!data.filters.categoryId && !data.filters.keyword}
			type="button"
			onclick={showAllPosts}
		>
			Todos
		</button>

		{#each data.categories as category}
			<button
				class="tag-list__item"
				class:tag-list__item--active={data.filters.categoryId === category.id && !data.filters.keyword}
				type="button"
				onclick={() => filterByCategory(category.id!)}
			>
				{category.name}
			</button>
		{/each}
	</div>
</section>

<section class="post-grid" aria-label="Featured blog posts">
	{#if data.posts.content.length > 0}
		{#each data.posts.content as post (post.id)}
			<a class="post-card-link" href={`/posts/${post.id}`}>
				<article class="post-card">
					<div class="post-card__content">
						<p class="post-card__category">{post.category.name}</p>
						<h2>{post.title}</h2>
						<p class="post-card__excerpt">{post.body}</p>

						<div class="post-card__author">
							<div>
								<p class="post-card__author-name">{post.user.name}</p>
								<p class="post-card__date">{formatDate(post.creationDate)}</p>
							</div>
						</div>
					</div>
				</article>
			</a>
		{/each}
	{:else}
		<p>Nenhum post encontrado.</p>
	{/if}
</section>

{#if data.posts.totalPages > 1}
	<nav class="pagination" aria-label="Paginação dos posts">
		{#each Array.from({ length: data.posts.totalPages }, (_, index) => index) as page}
			<button
				class="pagination__item"
				class:pagination__item--active={page === data.posts.number}
				type="button"
				onclick={() => goToPage(page)}
			>
				{page + 1}
			</button>
		{/each}
	</nav>
{/if}
