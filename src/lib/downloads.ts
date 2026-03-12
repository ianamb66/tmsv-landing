export type ComparativeRow = {
  beneficio: string;
  presenting: string;
  aaa: string;
  aa: string;
  regional: string;
};

export function downloadComparativeCSV(rows: ComparativeRow[], filename = 'comparativa_patrocinios_2026.csv') {
  const headers = ['Beneficio', 'Presenting', 'AAA', 'AA', 'Regional'];
  const csvRows = rows.map((row) =>
    [`"${row.beneficio}"`, `"${row.presenting}"`, `"${row.aaa}"`, `"${row.aa}"`, `"${row.regional}"`].join(','),
  );

  const csvContent = [headers.join(','), ...csvRows].join('\n');
  const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
