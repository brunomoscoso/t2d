export const reportLayoutStyles = `
:root { --ink:#172b44; --muted:#607189; --line:#e1e7ef; --blue:#245bd7; --surface:#fff; }
body { background:#f3f5f9; color:var(--ink); font-family:"Segoe UI",Arial,sans-serif; padding:24px 28px 48px; font-size:12px; }
.report-toolbar { background:#fff; color:var(--ink); border:1px solid var(--line); border-radius:16px; padding:24px 28px; gap:20px; box-shadow:0 4px 20px #1c355008; margin-bottom:28px; }
.report-eyebrow { color:#65778f; font-size:10px; letter-spacing:2px; margin-bottom:8px; }
.report-toolbar h1 { font-size:25px; font-weight:650; letter-spacing:-.7px; }
.report-toolbar-description { color:var(--muted); }
.report-toolbar-buttons { gap:10px; align-items:center; }
#copy-email-button { background:var(--blue); border:1px solid var(--blue); color:white; box-shadow:0 3px 8px #245bd71a; }
#download-report-button { background:#fff; border:1px solid #d5deeb; color:#334b69; box-shadow:none; }
#copy-email-button,#download-report-button { border-radius:9px; padding:12px 18px; font-size:12px; min-height:42px; }
#copy-email-button:hover { background:#1949bc; }
#download-report-button:hover { background:#f3f6fb; border-color:#aabedb; }
#copy-email-status { color:#52677f; min-height:0; margin-top:8px; }
#copy-email-status:empty { display:none; }


.report-workspace { --picker-width:270px; --picker-gap:24px; }
.email-container { color:var(--ink); }
.intro-text { font-family:inherit!important; color:#334b69; font-size:14px; font-weight:600; }
#observations { background:white;border:1px solid var(--line);border-radius:12px;padding:18px 20px;line-height:1.75;min-height:84px;box-shadow:none;font-size:12px; }
#main-blockers-section,#overall-results-section,#global-status-section,#release-links-section,#position-defects-section,#dnr-section,.position-block,.dashboard-block { background:#fff!important;border:1px solid var(--line)!important;border-radius:14px!important;padding:20px!important;margin-bottom:24px!important;box-shadow:0 2px 6px #263e5803!important; }
.email-container h2 { font-family:"Segoe UI",Arial,sans-serif!important;font-size:17px!important;font-weight:650!important;letter-spacing:-.25px;color:#1b3657!important;margin-bottom:16px!important;line-height:1.4!important; }
.email-container h3 { font-family:"Segoe UI",Arial,sans-serif!important;font-size:14px!important;line-height:1.6!important;color:#334e70!important; }
.report-summary-table { font-family:"Segoe UI",Arial,sans-serif!important;font-size:12px!important;border-color:var(--line)!important;box-shadow:none!important; }
.report-summary-table th,.report-summary-table td { border-color:#e4eaf2!important;line-height:1.65!important; }
#global-status-table thead th,#release-links-table thead th,#main-blockers-table thead th { background:#263e60!important;color:#fff!important;font-size:11px!important;letter-spacing:.25px;padding:12px 14px!important; }
#global-status-table tbody th,#release-links-table tbody th { background:#f5f8fc!important;color:#285083!important;font-weight:600!important; }
#global-status-table td,#global-status-table tbody th,#release-links-table td,#release-links-table tbody th { padding:12px 14px!important; }
.email-container a { text-underline-offset:3px; }
#release-links-table a { color:#245bd7!important;line-height:1.7; }
.report-summary-table tbody tr:hover td { box-shadow:inset 0 0 0 999px #245bd704; }
.overall-results-table th,.overall-results-table td { padding:10px 8px!important; }
.overall-results-table strong { font-size:16px!important;font-variant-numeric:tabular-nums; }
[data-overall-position] { padding-bottom:18px;border-bottom:1px solid #edf0f5; }
[data-overall-position]:last-child { border-bottom:0;padding-bottom:0;margin-bottom:0!important; }
.email-container [style*="font-size:11px"] { font-size:12px!important; }
.email-container input,.email-container textarea,.email-container select { border-color:#dbe3ee!important;border-radius:7px!important;font-family:"Segoe UI",Arial,sans-serif!important;font-size:12px!important;line-height:1.5!important;box-shadow:none!important; }
.email-container textarea { padding:10px 12px!important; }
.installation-status-fields { gap:10px;grid-template-columns:10px 76px minmax(0,1fr); }
.installation-status-fields input { background:#fafbfd!important; }
button { transition:background .15s,border-color .15s,box-shadow .15s; }
.email-container button:not(#copy-email-button):not(#download-report-button),.global-position-actions button,.global-position-collapse { border:1px solid #d8e2ee!important;border-radius:7px!important;background:#fff!important;color:#315b8e!important;font-family:"Segoe UI",Arial,sans-serif!important;font-size:11px!important;line-height:1.4!important;padding:7px 10px!important;box-shadow:0 1px 2px #172b4d04; }
.email-container button:hover,.global-position-actions button:hover,.global-position-collapse:hover { background:#edf3fd!important;border-color:#acc4e7!important; }
.email-container [data-remove-status-row],.email-container [data-remove-report-section],.email-container [data-dismiss-extraction-warnings],.email-container .remove-overall-table { padding:4px 7px!important;min-width:27px;min-height:27px;border-color:#e1e7ef!important;color:#718197!important;box-shadow:none!important; }
.email-container [data-remove-status-row]:hover,.email-container [data-remove-report-section]:hover,.email-container .remove-overall-table:hover { color:#b83443!important;background:#fff1f2!important;border-color:#f0c4ca!important; }
.global-position-picker { background:#fff!important;border:1px solid var(--line)!important;border-radius:14px!important;padding:20px 14px 16px!important;box-shadow:0 5px 20px #21375006!important; }
.global-position-picker legend { color:#233d60!important;font-size:12px;padding:0 5px!important;gap:8px; }
.global-position-collapse { font-weight:500; }
.global-position-options { gap:5px; }
.global-position-choice { padding:10px!important;border:1px solid transparent;border-radius:8px!important;color:#53657d;min-height:38px; }
.global-position-choice:has(input:checked) { background:#edf3ff!important;border-color:#dbe7fd;color:#234e9c!important;font-weight:600; }
.global-position-choice input { width:15px;height:15px;accent-color:#245bd7; }
.global-position-actions { gap:7px; }
.global-position-actions button { padding:8px 9px!important; }
#global-position-count { font-size:11px;color:#6b7d94;border-color:var(--line);padding-top:14px; }
[data-extraction-warnings] { border:1px solid #ecd7a7!important;border-left:4px solid #d8a03c!important;border-radius:10px;background:#fffbf0!important;padding:16px 18px!important;color:#80602b!important;margin:0 0 24px!important; }
[data-extraction-warnings] h2 { color:#80602b!important;font-size:14px!important;margin-bottom:6px!important; }
[data-extraction-warnings] p,[data-extraction-warnings] li { font-size:12px;line-height:1.6; }
:focus-visible { outline:3px solid #95b9fc!important;outline-offset:3px!important; }
@media(max-width:1099px) { body{padding:16px;} .report-workspace{padding-right:0;} .report-toolbar{padding:20px;} }
@media(max-width:600px) { .report-toolbar h1{font-size:22px;} .report-toolbar-buttons{width:100%;} .report-toolbar-buttons button{flex:1;} #main-blockers-section,#overall-results-section,#global-status-section,#release-links-section{padding:14px!important;} .installation-status-fields{grid-template-columns:10px 76px;} .installation-status-fields input{grid-column:1/-1;} }
@media print {  body{background:#fff;} }


body { background:#e2e8f1; }
:root { --line:#c8d3e2; }
.report-toolbar { background:linear-gradient(115deg,#183660,#0755c9);border-color:#194f9a;color:#fff;box-shadow:0 6px 18px #19395720; }
.report-toolbar h1 { color:#fff; }
.report-eyebrow { color:#c9dcff; }
.report-toolbar-description,#copy-email-status { color:#e3edff; }
#copy-email-button { background:#fff;border-color:#fff;color:#164a99;box-shadow:0 3px 8px #08265126; }
#copy-email-button:hover { background:#eaf1ff; }
#download-report-button { background:#ffffff0d;border-color:#8fafe0;color:#fff; }
#download-report-button:hover { background:#ffffff20;border-color:#fff; }
#main-blockers-section,#overall-results-section,#global-status-section,#release-links-section,#position-defects-section,#dnr-section,.position-block,.dashboard-block { border-color:#c5d1e1!important;box-shadow:0 4px 12px #253c5710!important; }
#observations,.global-position-picker { border-color:#c5d1e1!important;box-shadow:0 3px 12px #253c5710!important; }
.position-block { background:#f4f7fb!important; }
.position-block .operation-card { background:#fff!important;border-color:#c6d3e4!important;box-shadow:0 2px 6px #263e5808; }
.email-container table,.email-container table th,.email-container table td,.email-container table [style*="font-size:11px"],.email-container table [style*="font-size:12px"] { font-size:11px!important; }
.email-container table input,.email-container table textarea,.email-container table select { font-size:11px!important; }
.overall-results-table strong { font-size:14px!important; }
.email-container table th,.email-container table td { border-color:#d3ddeb!important; }
#global-status-table thead th,#release-links-table thead th,#main-blockers-table thead th { background:#244779!important; }
.global-position-choice:has(input:checked) { background:#e3edff!important;border-color:#bfd2f4; }
@media print { body{background:#fff;} }
`;
