import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, locals }) => {
  const code = url.searchParams.get('code');

  if (code) {
    const { error } = await locals.supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Toujours l'admin : la destination n'est pas lue dans l'adresse.
      throw redirect(303, '/admin');
    }
  }

  // En cas d'erreur, rediriger vers la page de login
  throw redirect(303, '/admin/login');
};

