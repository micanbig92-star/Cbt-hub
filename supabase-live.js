
"use strict";

// Server-only Supabase connection checker.
// Never expose the secret key to the browser.

async function checkSupabaseConnection() {
  const url = String(process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = String(process.env.SUPABASE_SECRET_KEY || "");

  if (!url || !key) {
    return { configured: false, connected: false };
  }

  try {
    const response = await fetch(
      url + "/rest/v1/schools?select=id&limit=1",
      {
        headers: {
          apikey: key,
          Authorization: "Bearer " + key,
          Accept: "application/json"
        },
        signal: AbortSignal.timeout(8000)
      }
    );

    if (!response.ok) {
      return {
        configured: true,
        connected: false,
        reason: "authentication_or_database_error"
      };
    }

    return { configured: true, connected: true };
  } catch {
    return {
      configured: true,
      connected: false,
      reason: "network_error"
    };
  }
}

module.exports = { checkSupabaseConnection };

