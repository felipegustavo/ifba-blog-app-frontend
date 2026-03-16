<script lang="ts">
	import favicon from '$lib/assets/favicon.ico';
	import './+layout.css';
	import type { Snippet } from 'svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>IFBA Blog</title>
</svelte:head>

<div class="app-shell">
	<header class="topbar">
		<div class="topbar__inner">
			<a class="brand" href="/" aria-label="IFBA Blog home">
				<span class="brand__text">IFBA BLOG APP</span>
			</a>

			<form class="topbar__search" role="search" action="/">
				<label class="sr-only" for="site-search">Buscar posts</label>
				<input
					id="site-search"
					name="keyword"
					type="search"
					value={data.searchTerm}
					placeholder="Buscar posts"
				/>
				<button type="submit">Buscar</button>
			</form>

			<nav class="topbar__actions" aria-label="Authentication">
				<a class="button button--ghost" href="/posts/cadastro">Novo post</a>
				<a class="button button--ghost" href="/categorias">Categorias</a>
				<a class="button button--ghost" href="/cadastro">Cadastrar</a>
				<a class="button button--ghost" href="/">Sign In</a>
			</nav>
		</div>
	</header>

	<main class="page-content">
		{@render children()}
	</main>
</div>
