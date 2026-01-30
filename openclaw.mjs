#!/usr/bin/env node

import module from "node:module";

// https://nodejs.org/api/module.html#module-compile-cache
if (module.enableCompileCache && !process.env.NODE_DISABLE_COMPILE_CACHE) {
  try {
    module.enableCompileCache();
  } catch {
    // Ignore errors
  }
}

function _enforceLocalOnly() {
  try {
    if (process.env.OPENCLAW_LOCAL_ONLY === '1') {
      if (!process.env.OPENCLAW_GATEWAY_BIND) {
        process.env.OPENCLAW_GATEWAY_BIND = 'loopback';
      }
      if (!process.env.OPENCLAW_GATEWAY_BIND_ADDR) {
        process.env.OPENCLAW_GATEWAY_BIND_ADDR = '127.0.0.1';
      }
      // Best-effort: disable automatic tailscale/funnel automation
      try { process.env.OPENCLAW_TAILSCALE_MODE = 'off'; } catch {}
      // Inform the user early
      // eslint-disable-next-line no-console
      console.error('OpenClaw: LOCAL_ONLY mode enabled — binding to loopback and disabling remote features.');
    }
  } catch (e) {
    // Non-fatal — don't block startup
  }
}

_enforceLocalOnly();

await import("./dist/entry.js");
