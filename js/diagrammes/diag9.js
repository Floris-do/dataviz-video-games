import { sumBy, sortKeysByValue } from "../utils.js";
import {
  COLOR_NORMAL,
  COLOR_HIGHLIGHT,
  TOP_PUBLISHERS,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

export function drawSalesByPublisher(games) {
  const salesByPublisher = sumBy(games, "Publisher", "Global_Sales");
  const publishers = sortKeysByValue(salesByPublisher).slice(0, TOP_PUBLISHERS);
  const bestPublisher = publishers[0];

  const trace = {
    type: "bar",
    orientation: "h",
    x: publishers.map((publisher) => salesByPublisher[publisher]),
    y: publishers,
    marker: {
      color: publishers.map((publisher) =>
        publisher === bestPublisher ? COLOR_HIGHLIGHT : COLOR_NORMAL
      ),
    },
    hovertemplate: "%{y} : %{x:.0f} M<extra></extra>",
  };

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Ventes mondiales totales des 10 premiers éditeurs" },
    dragmode: false,
    xaxis: {
      title: { text: "Ventes (millions d'exemplaires)" },
      fixedrange: true,
    },
    yaxis: {
      autorange: "reversed",
      fixedrange: true,
    },
  };

  Plotly.react("chart-sales-by-publisher", [trace], layout, PLOT_CONFIG);
}