import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "./contact";
import { saveEnquiry } from "./contact.server";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    // A filled honeypot means a bot: pretend success, store nothing.
    if (data.website) return { ok: true };
    return { ok: await saveEnquiry(data) };
  });
