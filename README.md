# STOP Help publishing project

Standalone, English-language documentation site built with VitePress. This directory is intended to become the **root of a separate, docs-only GitHub repository**. Do not publish the extension's source repository.

## Local development

Use Node.js 22 or later:

```powershell
npm ci
npm run dev
```

Open the localhost address printed by VitePress. To validate:

```powershell
npm test
npm run check
npm run build
npm run preview
```

The production files are written to `.vitepress/dist`. A local build deliberately omits canonical URLs and the sitemap until the real site origin is configured. Search runs locally in the browser; this site has no analytics, accounts, API keys, or backend.

## Publish to a separate GitHub Pages repository

1. Review and approve the sanitized content. Resolve any release-blocking findings in the private source audit; that audit is **not part of this publishing directory**.
2. Create the approved docs-only repository. Copy this directory's contents, **including** `.github`, `.vitepress`, and `.gitignore`, to its root. Exclude `node_modules`, `.vitepress/dist`, and `.vitepress/cache`.
3. Ensure the repository's default branch is `main`, or update `.github/workflows/deploy.yml` accordingly.
4. In **Settings > Pages**, choose **GitHub Actions** as the build source. Confirm that GitHub Pages is available under your organization's current plan and policies.
5. Push the reviewed publishing project. The included workflow tests, builds, verifies links and content, then deploys **only** the generated static site.
6. Confirm the final HTTPS URL. For a project repository it normally includes the repository name, such as `https://example.github.io/stop-help/`. The workflow obtains the actual origin and base path from GitHub Pages; no organization or repository name is hardcoded.
7. If using a custom domain, configure it through GitHub Pages, confirm domain ownership, and enforce HTTPS. Rebuild after the domain changes so canonical URLs and the sitemap match the new address.

To reproduce a project-path deployment locally:

```powershell
$env:DOCS_SITE_URL = 'https://example.github.io'
$env:DOCS_BASE = '/stop-help/'
npm run build
npm run preview
```

`DOCS_SITE_URL` must be an HTTPS origin without a path. `DOCS_BASE` must start and end with `/`, and may contain at most two path segments. A GitHub Actions build without an origin fails rather than producing incorrect indexing metadata.

## Connect Business Central Copilot

Publication and Copilot activation are separate steps. This project does not modify or publish the AL extension.

1. Confirm anonymous access to the published pages. Do not put an authentication layer in front of this help site if Copilot must read it.
2. Verify the generated `sitemap.xml` uses the final site URL. Submit the site/sitemap through [Bing Webmaster Tools](https://www.bing.com/webmasters/) and verify indexing. Submission is not a guarantee of immediate indexing.
3. Set the extension manifest's `help` property to the final, publisher-controlled HTTPS documentation root, without a query string or fragment. Keep that **hint URL** at most two path levels deep. Individual articles may be deeper: Copilot can use pages below that root.
4. Release the updated extension to a sandbox and enable Copilot Chat after satisfying Microsoft's prerequisites.
5. Ask representative questions from several business areas. Confirm that answers cite this site and accurately reflect its guidance.
6. Only roll out the manifest update after the site and sandbox behavior are approved.

See Microsoft's [Prepare your app Help for Copilot](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/ai-prepare-app-help-copilot) and [Copilot activation](https://learn.microsoft.com/en-us/dynamics365/business-central/enable-ai) guidance. The help-grounding feature is currently documented as a production-ready preview. Its operation, Bing indexing, tenant eligibility, and answer quality cannot be validated by a local static build.

A project site cannot place a favicon at the shared `github.io` domain root. The site includes its own browser favicon; a publisher-controlled custom domain is preferable if you need the domain-root branding behavior described by Microsoft.

The site's public Bing ownership-verification meta tag is maintained in `.vitepress/config.mjs`. Keep it in place after verification unless the site owner approves a change. Publishing the tag does not itself verify ownership or submit the sitemap.

### Sandbox acceptance questions

After publication and indexing, try these questions in Business Central Copilot Chat. Check the cited article and the substance of the answer, not just whether an answer appears.

| Question | What the answer should establish |
| --- | --- |
| How do I set default dimensions on a general journal batch? | **Setup Dimensions** proposes dimensions onto journal lines. |
| Which batch filter shows the combined IFRS accounting result? | No batch filter; an adjustment-only filter is not the combined result. |
| Can I change an expense allocation on a posted document? | Not through the documented pre-posting allocation workflow. |
| Where do I maintain translated tariff descriptions? | **Tariff Numbers > Translations**. |
| Why is my issuing bank missing from a cheque's bank lookup? | Check **Cheque Bank Account** and the bank/branch record. |
| Do cheque banks disappear from journal bank-account lookups? | No; they are marked and sorted last. |
| How can I print a posted customer payment again? | **Print Payment** on **Customer Ledger Entries**, without reposting. |
| What must I check on a VAT-only credit memo? | Related invoice, approved Full VAT setup, zero net amount and the correct VAT amount. |
| Does mixed retail payment create customer-ledger installments? | No; these are different functions. |
| Can I bypass credit approval by changing a customer's limit? | No; follow the approved credit-control process. |

Record pass/fail, the cited URL and any incorrect claims outside the public publishing repository. A local build cannot pass these tenant-side acceptance checks.

## Maintain the guides

- Edit Markdown under `content`. Keep pages short and focused on one task.
- Every topic needs a quoted `title`, quoted `description`, and one H1. Use relative Markdown links for related topics.
- The navigation catalog is in `scripts/catalog.mjs`; pages within each area are discovered automatically.
- Only `content` is rendered. The private evidence/audit and raw attachments must never be copied into this project.
- Do not add real customer examples, private endpoints, tenant identifiers, source discussions, or screenshots containing business data.
- Review source changes before revising a procedure. Work-item state alone does not establish that a feature is supported.
- Run the checks and build before publishing. The checks reject known private-source patterns, missing pages, broken local links, and source-document attachments in the generated output. They supplement, but do not replace, a human confidentiality and accuracy review.
- This project has no default license granting rights to redistribute source material. Publish only content your organization is authorized to publish, and use links rather than reproducing third-party manuals.

## Deployment boundaries

Building this project does not publish a site, create a repository, change repository visibility, or update an extension manifest. Hosting configuration, publication approval, Bing indexing, and sandbox testing are separate steps requiring access to the chosen services and final URL.
