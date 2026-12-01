import { FIRST_YEAR, LAST_YEAR, UNKNOWN_PUBLISHERS } from "./config/config.js";

export function hasYearInPeriod(game) {
  const year = Number(game.Year);
  return year >= FIRST_YEAR && year <= LAST_YEAR;
}

export function hasKnownPublisher(game) {
  return !UNKNOWN_PUBLISHERS.includes(game.Publisher);
}

export function sumBy(games, groupColumn, valueColumn) {
  const totals = {};

  games.forEach((game) => {
    const group = game[groupColumn];
    const value = Number(game[valueColumn]) || 0;
    totals[group] = (totals[group] || 0) + value;
  });

  return totals;
}

export function sumColumn(games, column) {
  return games.reduce((total, game) => total + (Number(game[column]) || 0), 0);
}

export function countBy(games, groupColumn) {
  const counts = {};

  games.forEach((game) => {
    const group = game[groupColumn];
    counts[group] = (counts[group] || 0) + 1;
  });

  return counts;
}

export function meanBy(games, groupColumn, valueColumn) {
  const totals = sumBy(games, groupColumn, valueColumn);
  const counts = countBy(games, groupColumn);
  const means = {};

  Object.keys(totals).forEach((group) => {
    means[group] = totals[group] / counts[group];
  });

  return means;
}

export function listBy(games, groupColumn, valueColumn) {
  const lists = {};

  games.forEach((game) => {
    const group = game[groupColumn];
    if (!lists[group]) lists[group] = [];
    lists[group].push(Number(game[valueColumn]));
  });

  return lists;
}

export function getMedian(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 1) return sorted[middle];
  return (sorted[middle - 1] + sorted[middle]) / 2;
}

export function getTopGames(games, count) {
  return [...games]
    .sort((a, b) => Number(b.Global_Sales) - Number(a.Global_Sales))
    .slice(0, count);
}

export function sortKeysByValue(values) {
  return Object.keys(values).sort((a, b) => values[b] - values[a]);
}

export function getBestKey(totals) {
  return Object.keys(totals).reduce((best, key) =>
    totals[key] > totals[best] ? key : best
  );
}