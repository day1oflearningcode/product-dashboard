import { createClient } from "@supabase/supabase-js";

const storeUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const storeAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(storeUrl, storeAnonKey);