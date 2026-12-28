# UIK contributor guide

- Start by reading [README.md](README.md), the existing gallery and its specification. Check current repository files before changing anything.
- This is a public catalogue. Keep private source code, internal identifiers/links, exact unpublished tokens, screenshots, audit records and confidential product or customer data out of it.
- Reuse existing agreed work. Preserve legacy Accordion separately from AccordionPanel. Preserve canonical names, anatomy, styles and interaction conventions. Mark any unverified API or visual correspondence.
- Present the base component and curated ready-to-view variants in the gallery, an optional configurator in a separate tab and linked documentation. Place screen-level collections in compositions. The six-section navigation is live. Maintain stable identifiers in catalog.json; update generated Markdown with node scripts/export-docs.mjs and verify with --check. Scenarios has no published complete flows yet. Canvas is planned; discuss major design changes before implementation. Preserve the distinction between publication and verified implementation.
- Discuss new design hypotheses first. An explicit request to implement or publish authorizes that task. Work on one component at a time, verify behavior and links and record the actual publication milestone in the authorized project documentation.
