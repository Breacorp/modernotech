import type { User } from '@supabase/supabase-js';
import { supabaseAuthClient } from './client';
import { isSuperAdminUser } from './security';

export interface ModernoProfile {
  id: string;
  email: string;
  full_name?: string | null;
  avatar_url?: string | null;
}

export interface OrganizationMembership {
  organization_id: string;
  role: string;
  status: string;
}

export interface ProductMembership {
  product_code: string;
  role: string;
  status: string;
}

export interface ModernoSessionContext {
  user: User;
  isSuperAdmin: boolean;
  profile: ModernoProfile | null;
  organizations: OrganizationMembership[];
  products: ProductMembership[];
}

/**
 * Resuelve y valida el contexto completo de identidad desde Supabase Auth + esquema identity.
 * Verifica el JWT contra Supabase Auth (nunca confía solo en cookies o user_metadata).
 */
export async function getAuthenticatedContext(accessToken: string): Promise<ModernoSessionContext | null> {
  if (!accessToken) return null;

  const { data: userData, error: userError } = await supabaseAuthClient.auth.getUser(accessToken);
  if (userError || !userData.user) {
    return null;
  }

  const user = userData.user;
  const isSuperAdmin = isSuperAdminUser(user);

  const [profileRes, orgRes, prodRes] = await Promise.all([
    supabaseAuthClient.schema('identity').from('profiles').select('id, email, full_name, avatar_url').eq('id', user.id).maybeSingle(),
    supabaseAuthClient.schema('identity').from('organization_members').select('organization_id, role, status').eq('user_id', user.id),
    supabaseAuthClient.schema('identity').from('product_memberships').select('product_code, role, status').eq('user_id', user.id),
  ]);

  return {
    user,
    isSuperAdmin,
    profile: (profileRes.data as ModernoProfile | null) ?? null,
    organizations: (orgRes.data as OrganizationMembership[] | null) ?? [],
    products: (prodRes.data as ProductMembership[] | null) ?? [],
  };
}

