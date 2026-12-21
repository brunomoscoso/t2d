import { JIRA_URL } from '../config/jira.config';
import type { ReleaseLinks } from '../types/report.types';
import { escapeHtml } from '../utils/html.utils';
import { getConfiguredReleaseLinks } from '../utils/release-links.utils';
import { normalizePrit } from '../utils/prit.utils';

export function createReleaseLinksSection(
  links: ReleaseLinks = getConfiguredReleaseLinks(),
): string {
  const baseUrl = JIRA_URL.replace(/\/+$/, '');
  const versionOf = (title = '') =>
    title.match(/(?:^|[^\w.])v?(\d+(?:\.\d+)+)(?![\w.])/i)?.[1] ?? '';

  function row(
    label: string,
    href: string,
    text: string,
    index: number,
    position?: string,
    dashboardId?: string,
  ): string {
    const cellStyle =
      'padding:14px 16px;text-align:left;vertical-align:middle;line-height:1.5;white-space:normal;word-wrap:break-word;overflow-wrap:anywhere;';
    const border = index ? 'border-top:1px solid #dce5f0;' : '';
    const content = href
      ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="color:#0052cc;text-decoration:none;font-weight:500;">${escapeHtml(text)}</a>`
      : '<span style="color:#5e6c84;">Não informado</span>';
    return `<tr ${dashboardId === undefined ? '' : `data-dashboard-link-id="${escapeHtml(dashboardId)}"`} ${position === undefined ? 'data-position-independent' : `data-report-position="${escapeHtml(position)}"`}>
      <th scope="row" style="${cellStyle}${border}border-right:1px solid #dce5f0;background:#edf3fc;color:#0747a6;font-weight:bold;">${escapeHtml(label)}</th>
      <td style="${cellStyle}${border}background:${index % 2 ? '#f8faff' : '#ffffff'};">${content}</td>
    </tr>`;
  }

  const entries = links.testPlans.map((plan) => ({
    version: versionOf(plan.title),
    render: (index: number) => {
      const label = `Test Plan — ${plan.label ?? plan.position}`;
      const prit = plan.prit.trim() ? normalizePrit(plan.prit) : '';
      const position = plan.position;
      if (!prit) return row(label, '', '', index, position);
      const title = plan.title?.trim();
      return row(
        label,
        `${baseUrl}/browse/${encodeURIComponent(prit)}`,
        title ? `[${prit}] ${title}` : `[${prit}]`,
        index,
        position,
      );
    },
  }));

  const dashboards = links.dashboards ?? [
    { pageId: links.dashboardPageId ?? '', title: links.dashboardTitle },
  ];
  for (const dashboard of dashboards) {
    const dashboardPageId = dashboard.pageId.trim();
    entries.push({
      version: versionOf(dashboard.title),
      render: (index: number) =>
        row(
          'Dashboard da release',
          dashboardPageId
            ? `${baseUrl}/secure/Dashboard.jspa?selectPageId=${encodeURIComponent(dashboardPageId)}`
            : '',
          dashboard.title?.trim() || `Dashboard ${dashboardPageId}`,
          index,
          undefined,
          dashboardPageId,
        ),
    });
  }
  const rows = entries
    .sort((a, b) =>
      a.version === b.version
        ? 0
        : !a.version
          ? 1
          : !b.version
            ? -1
            : a.version.localeCompare(b.version, 'pt', { numeric: true }),
    )
    .map((entry, index) => entry.render(index));

  return `<section id="release-links-section" data-position-section aria-labelledby="release-links-title" style="margin:0 0 20px;font-family:Arial,Helvetica,sans-serif;color:#172b4d;">
    <h2 id="release-links-title" style="margin:0 0 10px;font-size:14px;line-height:1.3;color:#142e57;">Links da Release</h2>
    <table id="release-links-table" class="report-summary-table" aria-label="Planos de teste e dashboard da release" width="100%" cellpadding="0" cellspacing="0"
      style="width:100%;max-width:100%;table-layout:fixed;border:1px solid #dce5f0;border-spacing:0;border-collapse:separate;border-radius:10px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;">
      <thead><tr>
        <th scope="col" width="28%" style="width:28%;padding:13px 16px;background:#244779;color:#ffffff;text-align:left;border-top-left-radius:9px;">Descrição</th>
        <th scope="col" style="padding:13px 16px;background:#244779;color:#ffffff;text-align:left;border-top-right-radius:9px;">Link de Acesso</th>
      </tr></thead>
      <tbody>${rows.join('\n')}</tbody>
    </table>
  </section>`;
}
