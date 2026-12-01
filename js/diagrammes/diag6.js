import { sumBy, countBy, sortKeysByValue, getBestKey } from "../utils.js";
import {
  COLORS_SERIES,
  TOP_PLATFORMS_AREA,
  PLOT_TEMPLATE,
  PLOT_CONFIG,
} from "../config/config.js";

function getSalesByYear(games, platform) {
  const platformGames = games.filter((game) => game.Platform === platform);
  return sumBy(platformGames, "Year", "Global_Sales");
}

export function drawPlatformLifeCycles(games) {
  const salesByPlatform = sumBy(games, "Platform", "Global_Sales");
  const topPlatforms = sortKeysByValue(salesByPlatform).slice(0, TOP_PLATFORMS_AREA);

  const salesByPlatformAndYear = {};
  topPlatforms.forEach((platform) => {
    salesByPlatformAndYear[platform] = getSalesByYear(games, platform);
  });

  topPlatforms.sort(
    (a, b) =>
      getBestKey(salesByPlatformAndYear[a]) - getBestKey(salesByPlatformAndYear[b])
  );

  const years = Object.keys(countBy(games, "Year")).sort();

  const traces = topPlatforms.map((platform, index) => {
    const salesByYear = salesByPlatformAndYear[platform];
    const color = COLORS_SERIES[index];

    return {
      type: "scatter",
      mode: "lines",
      stackgroup: "platforms",
      name: platform,
      x: years,
      y: years.map((year) => salesByYear[year] || 0),
      line: { color: color, width: 0.5 },
      fillcolor: color,
      hovertemplate: "%{fullData.name} : %{y:.0f} M<extra></extra>",
    };
  });

  const layout = {
    template: PLOT_TEMPLATE,
    title: { text: "Cycle de vie des plateformes" },
    dragmode: false,
    hovermode: "x unified",
    legend: { orientation: "h", x: 0, y: -0.22, yanchor: "top" },
    xaxis: {
      type: "category",
      tickangle: -45,
      fixedrange: true,
    },
    yaxis: {
      title: { text: "Ventes (millions d'exemplaires)" },
      fixedrange: true,
    },
  };

  Plotly.react("chart-platforms-by-year", traces, layout, PLOT_CONFIG);
}