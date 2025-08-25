import { createClient } from '@supabase/supabase-js';
import { createClientComponentClient, createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Client-side Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Client component Supabase client (for use in client components)
export const createSupabaseClient = () => createClientComponentClient();

// Server component Supabase client (for use in server components)
export const createSupabaseServerClient = () => createServerComponentClient({ cookies });

// Admin client with service role key (for server-side admin operations)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Database type definitions
export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          avatar_url: string | null;
          github_username: string | null;
          github_id: string;
          subscription_tier: 'free' | 'premium';
          subscription_expires_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          avatar_url?: string | null;
          github_username?: string | null;
          github_id: string;
          subscription_tier?: 'free' | 'premium';
          subscription_expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          avatar_url?: string | null;
          github_username?: string | null;
          github_id?: string;
          subscription_tier?: 'free' | 'premium';
          subscription_expires_at?: string | null;
          updated_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          blockchain: string;
          token_name: string | null;
          token_symbol: string | null;
          repository_url: string | null;
          deployment_status: 'draft' | 'building' | 'deployed' | 'failed';
          container_id: string | null;
          canister_id: string | null;
          preview_url: string | null;
          live_url: string | null;
          backend_type: 'supabase' | 'icp' | 'hybrid';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          blockchain: string;
          token_name?: string | null;
          token_symbol?: string | null;
          repository_url?: string | null;
          deployment_status?: 'draft' | 'building' | 'deployed' | 'failed';
          container_id?: string | null;
          canister_id?: string | null;
          preview_url?: string | null;
          live_url?: string | null;
          backend_type?: 'supabase' | 'icp' | 'hybrid';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          description?: string | null;
          blockchain?: string;
          token_name?: string | null;
          token_symbol?: string | null;
          repository_url?: string | null;
          deployment_status?: 'draft' | 'building' | 'deployed' | 'failed';
          container_id?: string | null;
          canister_id?: string | null;
          preview_url?: string | null;
          live_url?: string | null;
          backend_type?: 'supabase' | 'icp' | 'hybrid';
          updated_at?: string;
        };
      };
      project_settings: {
        Row: {
          id: string;
          project_id: string;
          supabase_url: string | null;
          supabase_anon_key: string | null;
          icp_canister_ids: Record<string, string> | null;
          environment_variables: Record<string, string> | null;
          custom_domain: string | null;
          ssl_enabled: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          supabase_url?: string | null;
          supabase_anon_key?: string | null;
          icp_canister_ids?: Record<string, string> | null;
          environment_variables?: Record<string, string> | null;
          custom_domain?: string | null;
          ssl_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          supabase_url?: string | null;
          supabase_anon_key?: string | null;
          icp_canister_ids?: Record<string, string> | null;
          environment_variables?: Record<string, string> | null;
          custom_domain?: string | null;
          ssl_enabled?: boolean;
          updated_at?: string;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          stripe_subscription_id: string | null;
          status: 'active' | 'inactive' | 'cancelled' | 'past_due';
          current_period_start: string;
          current_period_end: string;
          tier: 'free' | 'premium';
          payment_method: 'stripe' | 'crypto';
          crypto_payment: Record<string, any> | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          stripe_subscription_id?: string | null;
          status?: 'active' | 'inactive' | 'cancelled' | 'past_due';
          current_period_start: string;
          current_period_end: string;
          tier?: 'free' | 'premium';
          payment_method?: 'stripe' | 'crypto';
          crypto_payment?: Record<string, any> | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          stripe_subscription_id?: string | null;
          status?: 'active' | 'inactive' | 'cancelled' | 'past_due';
          current_period_start?: string;
          current_period_end?: string;
          tier?: 'free' | 'premium';
          payment_method?: 'stripe' | 'crypto';
          crypto_payment?: Record<string, any> | null;
          updated_at?: string;
        };
      };
      containers: {
        Row: {
          id: string;
          project_id: string;
          image: string;
          status: 'running' | 'stopped' | 'building' | 'error';
          ports: number[];
          environment: Record<string, string>;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          image: string;
          status?: 'running' | 'stopped' | 'building' | 'error';
          ports?: number[];
          environment?: Record<string, string>;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          image?: string;
          status?: 'running' | 'stopped' | 'building' | 'error';
          ports?: number[];
          environment?: Record<string, string>;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
};