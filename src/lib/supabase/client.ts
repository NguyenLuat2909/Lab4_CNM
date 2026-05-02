import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "@/types/database";
import { getSupabasePublicEnv } from "@/lib/supabase/env";
import type { AppSupabaseClient } from "@/lib/supabase/types";

export function createSupabaseBrowserClient() {
  const { supabaseUrl, supabasePublishableKey } = getSupabasePublicEnv();

  const supabase = createBrowserClient<Database>(
    supabaseUrl,
    supabasePublishableKey,
  );

  return supabase as unknown as AppSupabaseClient;
}
