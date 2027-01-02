import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	// La cible par défaut de Vite 7. Celle de Vite 8 (Safari 16.4) écrit les media
	// queries sous la forme `@media (width<=768px)`, que les iPhones d'avant iOS 16.4
	// ignorent : ils recevraient la mise en page de l'ordinateur.
	build: { target: ['chrome107', 'edge107', 'firefox104', 'safari16'] },
	plugins: [sveltekit({ adapter: adapter() })]
});
