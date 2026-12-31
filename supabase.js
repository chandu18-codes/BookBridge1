
// BOOKBRIDGE - SUPABASE CONNECTION

const SUPABASE_URL = "sb_publishable_O5Ad15xCC1Vip6RtrmHc_w_KrUtrzN4";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_O5Ad15xCC1Vip6RtrmHc_w_KrUtrzN4";

// Create Supabase client
const bookbridgeSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// Make it available to other website pages
window.bookbridgeSupabase = bookbridgeSupabase;

console.log("BookBridge Supabase connected!");
