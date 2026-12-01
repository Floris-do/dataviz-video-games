import { countBy } from "../utils.js";
import {
  COLOR_NORMAL,
  COLOR_INCOMPLETE,
  INCOMPLETE_YEAR,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawGamesByYear(games) {
  const gamesByYear = countBy(games, "Year");
  const years = Object.keys(gamesByYear).sort();

  const trace = {
    type: "bar",
    x: years,
    y: years.map((year) => gamesByYear[year]),
    marker: {
      color: years.map((year) =>
        year === INCOMPLETE_YEAR ? COLOR_INCOMPLETE : COLOR_NORMAL
      ),
    },
    hovertemplate: "%{x} : %{y} jeux<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Nombre de jeux sortis par année" },
    dragmode: false,
    xaxis: {
      title: { text: "Année" },
      type: "category",
      tickangle: -45,
      fixedrange: true,
    },
    yaxis: {
      title: { text: "Nombre de jeux" },
      fixedrange: true,
    },
  };

  Plotly.react("chart-games-by-year", [trace], layout, PLOT_CONFIG);
}