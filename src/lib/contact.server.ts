import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import type { EnquiryInput } from "./contact";

export async function saveEnquiry(data: EnquiryInput): Promise<boolean> {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const { error } = await supabasePublic.from("contact_enquiries").insert({
    name: data.name,
    email: data.email,
    phone: data.phone ? data.phone : null,
    enquiry_type: data.enquiryType,
    message: data.message,
  });
  if (error) {
    console.error("contact enquiry insert failed", error.message);
    return false;
  }
  return true;
}
