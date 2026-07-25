import { createClient } from "@supabase/supabase-js";

// Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env — see README
// for the storage bucket setup this depends on.
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export const MEDIA_BUCKET = "media";
