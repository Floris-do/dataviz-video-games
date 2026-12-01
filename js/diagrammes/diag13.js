import { listBy, getMedian } from "../utils.js";
import {
  COLOR_NORMAL,
  COLORS_SERIES,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawSalesBoxplot(games) {
  const salesByGenre = listBy(games, "Genre", "Global_Sales");
  const genres = Object.keys(salesByGenre).sort(
    (a, b) => getMedian(salesByGenre[b]) - getMedian(salesByGenre[a])
  );

  const traces = genres.map((genre) => ({
    type: "box",
    name: genre,
    y: salesByGenre[genre],
    boxpoints: false,
    boxmean: true,
    fillcolor: COLOR_NORMAL,
    line: { color: COLORS_SERIES[0], width: 1.5 },
    showlegend: false,
  }));

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Répartition des ventes par jeu, selon le genre" },
    dragmode: false,
    xaxis: {
      tickangle: -45,
      fixedrange: true,
    },
    yaxis: {
      title: { text: "Ventes d'un jeu (millions d'exemplaires)" },
      type: "log",
      tickvals: [0.01, 0.1, 1, 10],
      ticktext: ["0,01", "0,1", "1", "10"],
      fixedrange: true,
    },
  };

  Plotly.react("chart-sales-boxplot", traces, layout, PLOT_CONFIG);
}