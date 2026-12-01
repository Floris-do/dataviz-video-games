import { DATA_FILE } from "../config/config.js";

function trimRow(row) {
  const cleanRow = {};
  for (const key in row) {
    cleanRow[key.trim()] = row[key].trim();
  }
  return cleanRow;
}

export async function loadData() {
  const text = await d3.text(DATA_FILE);
  const cleanText = text
    .replace(/,[ \t]+"/g, ',"')
    .replace(/"[ \t]+,/g, '",');

  return d3.csvParse(cleanText, trimRow);
}
