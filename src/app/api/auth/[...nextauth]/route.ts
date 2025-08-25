import NextAuth from 'next-auth';
import { NextAuthOptions } from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import { SupabaseAdapter } from '@auth/supabase-adapter';
import { supabaseAdmin } from '@/lib/supabase';

export const authOptions: NextAuthOptions = {
  adapter: SupabaseAdapter({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    secret: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  }),
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      profile(profile) {
        return {
          id: profile.id.toString(),
          name: profile.name || profile.login,
          email: profile.email,
          image: profile.avatar_url,
          github_username: profile.login,
          github_id: profile.id.toString(),
        };
      },
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        // Fetch user subscription info
        const { data: userProfile } = await supabaseAdmin
          .from('users')
          .select('subscription_tier, subscription_expires_at')
          .eq('id', user.id)
          .single();
        
        if (userProfile) {
          session.user.subscription_tier = userProfile.subscription_tier;
          session.user.subscription_expires_at = userProfile.subscription_expires_at;
        }
      }
      return session;
    },
    async signIn({ user, account, profile }) {
      if (account?.provider === 'github' && profile) {
        try {
          // Check if user exists
          const { data: existingUser } = await supabaseAdmin
            .from('users')
            .select('id')
            .eq('github_id', profile.id.toString())
            .single();

          if (!existingUser) {
            // Create new user
            await supabaseAdmin
              .from('users')
              .insert({
                id: user.id,
                email: user.email!,
                name: user.name!,
                avatar_url: user.image,
                github_username: profile.login,
                github_id: profile.id.toString(),
                subscription_tier: 'free',
              });
          }
        } catch (error) {
          console.error('Error handling user sign in:', error);
          return false;
        }
      }
      return true;
    },
  },
  pages: {
    signIn: '/',
    error: '/auth/error',
  },
  session: {
    strategy: 'database',
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };