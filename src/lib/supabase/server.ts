import { createServerClient } from '@supabase/ssr';
import type { RequestEvent } from '@sveltejs/kit';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY } from '$app/env/public';
import type { Database } from './types.ts';

export function createClient({ cookies, setHeaders }: Pick<RequestEvent, 'cookies' | 'setHeaders'>) {
  return createServerClient<Database>(
    PUBLIC_SUPABASE_URL,
    PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookies.set(name, value, options);
            });
            // Une réponse qui pose un cookie de session ne doit pas être mise en cache.
            setHeaders(headers);
          } catch (err) {
            // Attendu si la réponse est déjà partie : la session sera rafraîchie
            // à la prochaine requête.
            console.error('setAll:', err);
          }
        },
      },
    }
  );
}
