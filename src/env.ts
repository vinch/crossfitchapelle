import { defineEnvVars } from '@sveltejs/kit/env';

// Les deux sont publiques par nature : le navigateur parle directement à
// Supabase, et ce sont les règles d'accès de la base (RLS) qui protègent.
export const variables = defineEnvVars({
  PUBLIC_SUPABASE_URL: {
    public: true,
    static: true,
    description: 'Adresse du projet Supabase.',
  },
  PUBLIC_SUPABASE_ANON_KEY: {
    public: true,
    static: true,
    description: 'Clé publique (anon) du projet Supabase.',
  },
});
