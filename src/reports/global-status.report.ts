import type { PositionReport } from '../types/report.types';
import { escapeHtml } from '../utils/html.utils';
import { getPositionReportKey, getPositionPlanPrits } from '../utils/position.utils';
import { sortReportPositions } from './position-order.report';

function getDefaultSelection(positions: PositionReport[]): Set<string> {
  return new Set(
    positions
      .filter(
        (position) =>
          getPositionPlanPrits(position).length ||
          Object.values(position.testPlans ?? {}).some((prit) => prit.trim()),
      )
      .map((position) => position.position),
  );
}

export function createPositionPicker(positions: PositionReport[]): string {
  const selected = getDefaultSelection(positions);
  const selectionKey = JSON.stringify(
    positions.map((position) => [
      position.position,
      position.testPlanPrit.trim(),
      position.testPlanPrits,
      position.testPlans,
    ]),
  );
  const choices = positions
    .map((position) => position.position)
    .map(
      (position, index) => `
    <label class="global-position-choice">
      <input type="checkbox" data-position-toggle value="${escapeHtml(position)}" ${selected.has(position) ? 'checked' : ''}
        aria-controls="global-status-row-${index} overall-position-${encodeURIComponent(position)}" />
      <span>${escapeHtml(position)}</span>
    </label>
  `,
    )
    .join('');

  return `
    <div id="position-picker-section" data-selection-key="${escapeHtml(selectionKey)}" data-editor-only>
      <fieldset class="global-position-picker" data-editor-only>
        <legend><span>Selecione os Postos</span>
        <button type="button" class="global-position-collapse" data-toggle-position-picker
          aria-expanded="true" aria-controls="global-position-content">Minimizar</button></legend>
        <div id="global-position-content">
          <div class="global-position-options">${choices}</div>
          <div class="global-position-actions">
            <button type="button" data-select-all-positions>Selecionar todos</button>
            <button type="button" data-clear-positions>Limpar seleção</button>
            <button type="button" data-restore-overall hidden>Restaurar tabelas removidas</button>
          </div>
        </div>
        <span id="global-position-count" role="status" aria-live="polite">${selected.size} ${selected.size === 1 ? 'posto selecionado' : 'postos selecionados'}</span>
      </fieldset>
    </div>`;
}

export function createGlobalStatusTable(positions: PositionReport[]): string {
  const selected = getDefaultSelection(positions);
  const reportKey = getPositionReportKey(positions);
  const rows = sortReportPositions(positions)
    .flatMap(report => {
      const versions = [...new Set((report.fixVersions ?? []).map(value => value.trim()).filter(Boolean))];
      return (versions.length ? versions : ['']).map((version, versionIndex) => ({ report, version, versionIndex }));
    })
    .sort((a, b) => a.version === b.version ? 0 : !a.version ? 1 : !b.version ? -1 : a.version.localeCompare(b.version, 'pt', { numeric: true }))
    .map(({ report, version, versionIndex }) => {
      const position = report.position;
      const index = positions.indexOf(report);
      return `
    <tr id="global-status-row-${index}${versionIndex ? '-' + versionIndex : ''}" data-global-status-row data-installation-key="${escapeHtml(version)}" data-position="${escapeHtml(position)}" data-report-position="${escapeHtml(position)}" ${selected.has(position) ? '' : 'hidden'}>
      <th scope="row" style="padding:12px;border:1px solid #dce5f0;background:#edf3fc;text-align:left;font-size:11px;color:#0747a6;">
        <button type="button" data-editor-only data-remove-status-row
          aria-label="${escapeHtml('Excluir ' + position + (version ? ' — ' + version : ''))}"
          title="Excluir esta linha. Recarregue a página para restaurar."
          onclick="this.closest('[data-global-status-row]').remove()"
          style="float:right;margin-left:6px;padding:0 5px;border:1px solid #c1c7d0;border-radius:4px;background:#fff;color:#44546f;font:14px Arial;cursor:pointer;">×</button>
        ${escapeHtml(position)}
      </th>
      <td style="padding:10px 12px;border:1px solid #dce5f0;background:#ffffff;">
        <div class="installation-status-fields">
          <span data-installation-dot aria-hidden="true" style="color:#8993a4;font-size:14px;line-height:1;vertical-align:middle;">●</span>
          <select data-installation-select aria-label="Status de instalação de ${escapeHtml(position)}">
            <option value="" data-color="#8993a4">--</option>
            <option value="ok" data-color="#22a06b">OK</option>
            <option value="nok" data-color="#de350b">NOK</option>
          </select>
          <input data-installation-version type="text" maxlength="100"
            ${positions[index].fixVersions !== undefined ? 'data-version-from-plan' : ''}
            value="${escapeHtml(version)}"
            aria-label="Versão instalada de ${escapeHtml(position)}"
            placeholder="Versão instalada" title="Versão instalada (opcional)" />
        </div>
      </td>
    </tr>
  `;
    })
    .join('');

  return `
    <div id="global-status-section" data-position-section ${selected.size ? '' : 'hidden'} style="margin:0 0 20px;">
      <h2 style="margin:0 0 10px;font-size:14px;line-height:1.3;color:#142e57;">Estado global</h2>
      <button type="button" data-editor-only data-restore-global-status
        style="margin-bottom:10px;padding:5px 8px;border:1px solid #c1c7d0;border-radius:4px;background:#fff;color:#0747a6;cursor:pointer;">Restaurar linhas removidas</button>
      <table id="global-status-table" class="report-summary-table" data-report-key="${escapeHtml(reportKey)}"
        aria-label="Estado global por posto" cellpadding="0" cellspacing="0"
        style="width:100%;border-collapse:collapse;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#172b4d;">
        <thead>
          <tr>
            <th scope="col" width="16%" style="padding:13px 12px;border:1px solid #244779;background:#244779;color:#ffffff;width:16%;text-align:left;overflow-wrap:anywhere;">Postos</th>
            <th scope="col" width="84%" style="padding:13px 12px;border:1px solid #244779;background:#244779;color:#ffffff;width:84%;text-align:left;overflow-wrap:anywhere;">Status de instalação</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    </div>
  `;
}
