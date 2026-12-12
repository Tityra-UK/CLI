# Changelog

## Unreleased

- Allow `maxPages` and `maxCredits` in `tityra audits create` input. In-Depth Audit requests (plan `automated`) require both, validated as the server does: `maxPages` an integer from 10 to 100 and `maxCredits` 19. They cap the request budget; spending approval stays in Tityra.

## 1.2.1

- Speed up command start-up by loading prompts and progress indicators only when the terminal needs them. JSON output and non-interactive commands skip both libraries.

## 1.2.0

- Add `tityra findings get <report-id> <finding-id>` to read a single finding from a published report using the existing `findings:read` permission.

## 1.1.9

- Rewrite the README with installation, sign-in and command examples for working with Tityra audits, reports and findings.

## 1.1.8

- Decode report and finding responses directly from the received buffer. PDF downloads now check the first five bytes without copying the document.

## 1.1.7

- Recognise organisation SSO renewal as an authentication failure and direct users to browser sign-in without exposing private server responses.
- Document the organisation scope and eight-hour limit of SSO-authorised connections, including access removed through SCIM.

## 1.1.6

- Explain included monthly audits and the fixed 19-credit In-Depth Audit price.
- Document current Pro and Enterprise monthly and annual subscriptions.
- Keep audit credit spending and recurring approval in Tityra.
- Identify TITYRA LTD as the package operator.

## 1.1.5

- Add agent skills for public audit planning, released report review and authorised finding updates.
- Include the skills in the npm package and document installation from the official repository.
- Preserve selected-project access, revision checks and stable retry keys in agent workflows.

## 1.1.4

- Stop cancelled OAuth sign-in during discovery and token exchange without saving credentials.
- Reject malformed UTF-8 JSON from files and standard input before sending account changes.
- Update the development dependency override for the minimatch security fix.

## 1.1.3

- Reject monitoring enablement before transport and direct customers to recurring credit approval in Tityra.
- Describe funding errors without implying that monitoring needs a paid subscription.

## 1.1.2

- Explain organisation prepaid credits and the Starter, Pro and Enterprise plans.
- Update audit command help for credit budgets and spending approval in Tityra.
- Make the 100-page limit explicit for In-Depth Audits and weekly monitoring.
- Clarify credit-funded monitoring on every plan and the CLI's pause-only financial boundary.

## 1.1.1

- Update customer-facing audit terminology to describe website content audits.
- Clarify the content delivery, structure and context covered by the service.

## 1.1.0

- Clarify that audit requests use explicit authorisation and validated scope without a second manual staff authority confirmation, while retaining report quality and commercial checks.
- Add selected-project monitoring reads and confirmed enable, pause, resume and scope changes.
- Require a new explicit `monitoring:write` grant for changes, preserving revision checks and stable retry keys.
- Explain that confirmed website and scope authorisation enables monitoring without separate administrator approval.
- Expose monitoring settings in the interactive project menu without adding write permissions.
- Show server-provided pricing status, including genuine included weekly audits, in audit tables.
- Clarify the first-request schedule, automatic admission of overdue audits and organisation Billing Profile eligibility.
- Clarify Scale and Enterprise workspace plans, monthly and annual Enterprise pricing and
  per-project weekly AX Audit monitoring in the package documentation.
- Specify that Expert Review always follows the separately paid request and checkout flow.
- Explain that AX Audit and Expert Review requests submitted with `audits create` are separately priced;
  billing assignment and subscription changes stay in the Tityra application.

## 1.0.0

- Stable `@tityra/cli` release, version `1.0.0`, distributed through npm's `latest` tag.
- TypeScript/ESM tooling for Node.js 22.14 and later.
- Interactive workspace with session checks, project selection and Tityra's bird mark.
- Scoped OAuth/PKCE login, credential protection and rotating refresh tokens.
- Commands for audits, reports, finding challenges, discussions and remediation,
  with JSON output, explicit mutation confirmation and revision safeguards.
- Repository policies, cross-platform checks and a non-root container build.
- Explicit maintainer-triggered npm publishing through OIDC trusted publishing.
- Authenticated release archive verification that preserves every TAR byte,
  including file modes, with read-only verification of existing release tags.
