export const SUPER_ADMIN_EMAILS = [
  'jlbrea89@gmail.com',
  'admin@modernotech.com.ar',
] as const;

/**
 * Valida estrictamente que el hostname sea moderno.com.ar o un subdominio legítimo (*.moderno.com.ar).
 */
export function isAllowedModernoHostname(hostname: string): boolean {
  const normalized = hostname.trim().toLowerCase();
  if (!normalized) return false;
  return normalized === 'moderno.com.ar' || normalized.endsWith('.moderno.com.ar');
}

/**
 * Valida estrictamente redirect_to para prevenir Open Redirects.
 * Acepta únicamente rutas relativas seguras (/...) o URLs HTTPS hacia moderno.com.ar / *.moderno.com.ar sin credenciales.
 */
export function validateRedirectUrl(
  rawUrl: string | null | undefined,
  fallback: string = 'https://moderno.com.ar/dashboard'
): string {
  if (!rawUrl || typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes('\\')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return fallback;
    if (parsed.username || parsed.password) return fallback;
    if (!isAllowedModernoHostname(parsed.hostname)) return fallback;
    return parsed.toString();
  } catch {
    return fallback;
  }
}

/**
 * Verifica privilegios SUPER_ADMIN usando exclusivamente app_metadata.role y la lista blanca autorizada.
 * Nunca confía en user_metadata ni en datos enviados por el cliente.
 */
export function isSuperAdminUser(
  user: { email?: string | null; app_metadata?: Record<string, unknown> | null } | null | undefined
): boolean {
  if (!user?.email || !user.app_metadata) return false;
  const email = user.email.trim().toLowerCase();
  const isAuthorizedEmail = (SUPER_ADMIN_EMAILS as readonly string[]).includes(email);
  return isAuthorizedEmail && user.app_metadata.role === 'SUPER_ADMIN';
}

