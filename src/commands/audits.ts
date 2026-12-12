import type { Command } from 'commander';
import type { ContextFactory } from '../types.js';
import { identifier } from '../schema/writeSchema.js';
import {
  pageQuery,
  pagination,
  read,
  withQuery,
  write,
  writeOptions,
  type PageOptions,
} from './shared.js';

interface AuditOptions extends PageOptions {
  project: string;
}

export function registerAuditsCommands(program: Command, context: ContextFactory): void {
  const audits = program
    .command('audits')
    .description('Read audit eligibility, requests and payment status');
  audits
    .command('options')
    .description('Read available audit options for a selected project')
    .requiredOption('--project <project-id>', 'Selected project ID')
    .action(async (options: AuditOptions, command: Command) => {
      identifier(options.project);
      const query = new URLSearchParams({ projectId: options.project });
      await read(
        command,
        context,
        withQuery('/api/agent/audits/options', query),
        'Loading audit options',
      );
    });
  pagination(
    audits
      .command('list')
      .description('List audit requests for a selected project')
      .requiredOption('--project <project-id>', 'Selected project ID'),
  ).action(async (options: AuditOptions, command: Command) => {
    identifier(options.project);
    const query = pageQuery(options);
    query.set('projectId', options.project);
    await read(command, context, withQuery('/api/agent/audits', query), 'Loading audit requests');
  });
  audits
    .command('get <audit-id>')
    .description('Read an audit request and its current status')
    .action(async (id: string, _options: unknown, command: Command) => {
      await read(command, context, `/api/agent/audits/${identifier(id)}`, 'Loading audit request');
    });
  audits
    .command('payment <audit-id>')
    .description('Read payment requirements and status without making a payment')
    .action(async (id: string, _options: unknown, command: Command) => {
      await read(
        command,
        context,
        `/api/agent/audits/${identifier(id)}/payment`,
        'Loading payment status',
      );
    });
  writeOptions(
    audits
      .command('create')
      .description('Request an additional audit with explicit authorisation for its website scope')
      .addHelpText(
        'after',
        '\nYour authorisation: true declaration and the validated website scope provide the required request authorisation. No second manual staff confirmation of website authority is required.\nEligibility, scope and commercial checks still apply. Individually requested reports retain staff quality review.\nIn-Depth Audits cover up to 100 pages using an included monthly audit first, otherwise 19 credits (£19 including VAT). Pro includes 5 monthly audits and Enterprise includes 20; Expert Review is priced separately.\nAn In-Depth Audit (plan automated) also needs maxPages (10 to 100) and maxCredits (19) in the input. They cap the request budget; they do not approve spending. Paid requests submitted by this client require spending approval in Tityra. Existing OAuth permissions do not authorise credit spending.\nUse projects monitoring get to read settings and update to pause. Enable paid monitoring and approve recurring credit budgets in Tityra.\n',
      ),
  ).action(async (_options: unknown, command: Command) => {
    await write(command, context, 'audit', '/api/agent/audits');
  });
}
