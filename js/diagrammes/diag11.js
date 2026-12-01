import {
  COLOR_NORMAL,
  COLOR_HIGHLIGHT,
  HIT_THRESHOLD,
  SALES_BIN_EDGES,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

const LAST_BIN = SALES_BIN_EDGES.length - 2;

function formatNumber(number) {
  return String(number).replace(".", ",");
}

function getBinLabel(index) {
  const start = SALES_BIN_EDGES[index];
  const end = SALES_BIN_EDGES[index + 1];

  if (index === LAST_BIN) return `${formatNumber(start)} et plus`;
  return `${formatNumber(start)} à ${formatNumber(end)}`;
}

function countGamesByBin(games) {
  const counts = SALES_BIN_EDGES.slice(0, -1).map(() => 0);

  games.forEach((game) => {
    const sales = Number(game.Global_Sales);
    const index = SALES_BIN_EDGES.filter((edge) => sales >= edge).length - 1;

    if (index >= 0 && index <= LAST_BIN) counts[index] += 1;
  });

  return counts;
}

export function drawSalesDistribution(games) {
  const counts = countGamesByBin(games);
  const labels = counts.map((count, index) => getBinLabel(index));

  const trace = {
    type: "bar",
    x: labels,
    y: counts,
    text: counts,
    textposition: "outside",
    cliponaxis: false,
    marker: {
      color: counts.map((count, index) =>
        SALES_BIN_EDGES[index] >= HIT_THRESHOLD ? COLOR_HIGHLIGHT : COLOR_NORMAL
      ),
    },
    hovertemplate: "De %{x} M : %{y} jeux<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Nombre de jeux selon leurs ventes mondiales" },
    dragmode: false,
    xaxis: {
      title: { text: "Ventes d'un jeu (millions d'exemplaires)" },
      fixedrange: true,
    },
    yaxis: {
      title: { text: "Nombre de jeux" },
      fixedrange: true,
    },
  };

  Plotly.react("chart-sales-distribution", [trace], layout, PLOT_CONFIG);
}