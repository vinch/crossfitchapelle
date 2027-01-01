import { error, redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, url }) => {
  const {
    data: { session },
  } = await locals.supabase.auth.getSession();

  if (url.pathname === '/admin/login') {
    return { session };
  }

  if (!session) {
    throw redirect(303, '/admin/login');
  }

  // La session vient d'un cookie : c'est la base qui vérifie le jeton et dit si
  // le compte est administrateur.
  const {
    data: isAdmin,
    error: adminError,
    status,
  } = await locals.supabase.rpc('is_admin');

  if (status === 401) {
    throw redirect(303, '/admin/login');
  }

  if (adminError) {
    console.error('is_admin:', adminError.code, adminError.message);
    throw error(503, "Impossible de vérifier l'accès pour le moment. Réessayez plus tard.");
  }

  if (!isAdmin) {
    throw redirect(303, '/admin/login?refused');
  }

  return { session };
};
