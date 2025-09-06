
import { createClient } from '@supabase/supabase-js';

export default {
  async fetch(request, env, ctx) {
    const authHeader = request.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return new Response('Unauthorized: Missing or invalid Authorization header', { status: 401 });
    }

    const token = authHeader.split(' ')[1];

    try {
      // Initialize Supabase client with a dummy URL and key for JWT verification
      // The actual URL and key are not used for JWT verification, only the secret
      const supabase = createClient('https://dummy.supabase.co', 'dummy_key');

      // Verify the JWT using the secret from environment variables
      const { data: user, error } = await supabase.auth.verifyJwt(token, env.SUPABASE_JWT_SECRET);

      if (error) {
        console.error('JWT Verification Error:', error);
        return new Response(`Unauthorized: ${error.message}`, { status: 401 });
      }

      // If JWT is valid, you can now access user data from 'user.user'
      // For this MVP, we just return a success message
      return new Response('Access Granted: JWT is valid!', { status: 200 });

    } catch (e) {
      console.error('Unexpected error during JWT verification:', e);
      return new Response(`Internal Server Error: ${e.message}`, { status: 500 });
    }
  },
};


