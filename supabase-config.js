// supabase-config.js
const SUPABASE_URL = 'https://fhgtqbgmxwbtmrhqtccc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_8s1KVw9S7bKhOcNrGp-6xg__gPzUR-I';

// Storage adapter lưu session vào Cookie dùng chung cho *.financesmart-money.com
const sharedCookieStorage = {
  getItem: (key) => {
    const match = document.cookie.match(new RegExp('(^|;\\s*)' + key + '=([^;]*)'));
    return match ? decodeURIComponent(match[2]) : null;
  },
  setItem: (key, value) => {
    const isProd = window.location.hostname.endsWith('financesmart-money.com');
    const domain = isProd ? '; domain=.financesmart-money.com' : '';
    document.cookie = `${key}=${encodeURIComponent(value)}${domain}; path=/; max-age=2592000; SameSite=Lax; Secure`;
  },
  removeItem: (key) => {
    const isProd = window.location.hostname.endsWith('financesmart-money.com');
    const domain = isProd ? '; domain=.financesmart-money.com' : '';
    document.cookie = `${key}=${domain}; path=/; max-age=0`;
  }
};

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: sharedCookieStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Cập nhật lại toàn bộ URL về financesmart-money.com
const MODULE_URLS = {
  arsmart: 'https://ar.financesmart-money.com',
  apsmart: 'https://ap.financesmart-money.com',
  customersmart: 'https://customer.financesmart-money.com',
  inventorysmart: 'https://inventory.financesmart-money.com',
  rebatesmart: 'https://rebate.financesmart-money.com',
  legalsmart: 'https://legal.financesmart-money.com'
};

// Tương thích ngược với toàn bộ trang cũ của AR-Smart dùng biến sbClient
window.sbClient = supabaseClient;
window.supabaseClient = supabaseClient;
