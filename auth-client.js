// ===== إعدادات Supabase في مكان واحد =====
// لو عملت مشروع Supabase جديد: غيّر الرابطين دول بس (Project URL و anon/publishable key).
export const SUPABASE_URL = 'https://qgilfubcnavitfhqmidj.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_XYhvHo3cpN8IVII8PZ0GiQ_yzvHvUgl';
// رابط الموقع على الويب (لروابط الإيميل: تأكيد الحساب وإعادة تعيين كلمة المرور)
export const WEB_URL = 'https://seary-elnaharda.vercel.app';
// رابط العودة للتطبيق بعد الدخول بجوجل
export const APP_SCHEME_CALLBACK = 'soralnaharda://auth-callback';

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const storage = {
  getItem: (k) => localStorage.getItem(k),
  setItem: (k, v) => localStorage.setItem(k, v),
  removeItem: (k) => localStorage.removeItem(k),
};

// العميل الرئيسي: نفس الإعدادات في كل الصفحات (علشان الجلسة تفضل محفوظة بعد تسجيل الدخول)
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { flowType: 'implicit', detectSessionInUrl: false, persistSession: true, autoRefreshToken: true,
          storageKey: 'soralnaharda-auth', storage },
});
window.supabase = supabase;

// عميل إعادة تعيين كلمة المرور: بدون PKCE عشان الرابط يشتغل حتى لو اتفتح في متصفح تاني غير التطبيق
export function makeRecoveryClient(detect) {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { flowType: 'implicit', detectSessionInUrl: !!detect, persistSession: true,
            storageKey: 'soralnaharda-recovery', storage },
  });
}

export function isNativeApp() {
  return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
}

// رجوع جوجل للتطبيق عبر الرابط soralnaharda://auth-callback#access_token=...  (أو ?code=...)
async function handleAuthUrl(rawUrl) {
  try {
    if (!rawUrl || rawUrl.indexOf('auth-callback') === -1) return;
    const url = new URL(rawUrl);
    const hp = new URLSearchParams((url.hash || '').replace(/^#/, ''));
    let ok = false;
    if (hp.get('access_token') && hp.get('refresh_token')) {
      const { error } = await supabase.auth.setSession({ access_token: hp.get('access_token'), refresh_token: hp.get('refresh_token') });
      ok = !error;
    } else if (url.searchParams.get('code')) {
      const { error } = await supabase.auth.exchangeCodeForSession(url.searchParams.get('code'));
      ok = !error;
    }
    const B = window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
    if (B && B.close) { try { await B.close(); } catch (e) {} }
    if (ok) {
      const p = location.pathname;
      if (p.endsWith('index.html') || p === '/' ) { location.reload(); } else { window.location.replace('index.html'); }
    }
  } catch (e) { console.error('auth callback', e); }
}
let listening = false;
export function listenForAppAuthCallback() {
  if (listening || !isNativeApp()) return;
  const App = window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (!App) return;
  listening = true;
  App.addListener('appUrlOpen', (event) => handleAuthUrl(event.url));
  if (App.getLaunchUrl) { App.getLaunchUrl().then((r) => { if (r && r.url) handleAuthUrl(r.url); }).catch(() => {}); }
}
listenForAppAuthCallback();
