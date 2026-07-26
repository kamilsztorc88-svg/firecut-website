<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# FIRE CUT — project conventions

- Built from the brief in `../BauEnergy/FIRE_CUT.MD`. Read it before making content or
  scope decisions — it defines tone, required sections, and hard constraints (e.g. no
  fabricated CNBOP certification claims).
- Content lives in `src/data/*.ts`, not hardcoded in components. Add/edit copy there.
- `src/lib/site-config.ts` holds placeholder company data (`[... — uzupełnij]` markers).
  Never invent real-looking NIP/REGON/KRS/address/phone values — keep the bracketed
  placeholder convention until the user supplies real data.
- The contact/configurator form posts JSON to `src/app/api/contact/route.ts`, which only
  logs unless `CONTACT_WEBHOOK_URL` is set — see `README.md` for the full env var list.
- Full requirements, known limitations, and manual follow-ups are documented in
  `README.md` — check it before assuming something is finished.
