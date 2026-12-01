export const DATA_FILE = "./base/vgsales.csv";

export const FIRST_YEAR = 1980;
export const LAST_YEAR = 2016;
export const INCOMPLETE_YEAR = "2016";

export const COLOR_NORMAL = "#a9c7ee";
export const COLOR_HIGHLIGHT = "#eb6834";
export const COLOR_INCOMPLETE = "#b4b9c4";
export const COLOR_LINE = "#2a78d6";
export const COLOR_TEXT = "#4a5468";
export const COLOR_TITLE = "#0f1c33";
export const COLOR_GRID = "#e6eaf2";
export const FONT_FAMILY = '"Bricolage Grotesque Variable", system-ui, sans-serif';

export const TOP_PLATFORMS_BAR = 12;
export const TOP_PLATFORMS_AREA = 8;

export const COLORS_SERIES = [
  "#2a78d6",
  "#eb6834",
  "#14b8a6",
  "#f2c14e",
  "#8b5cf6",
  "#38bdf8",
  "#ec4899",
  "#84cc16",
];

export const UNKNOWN_PUBLISHERS = ["N/A", "Unknown"];
export const TOP_PUBLISHERS = 10;
export const MIN_GAMES_PUBLISHER = 30;

export const REGIONS = {
  NA_Sales: "Amérique du Nord",
  EU_Sales: "Europe",
  JP_Sales: "Japon",
  Other_Sales: "Autres",
};

export const COLORSCALE_HEATMAP = [
  [0, "#eef4fc"],
  [1, "#12386b"],
];

export const TOP_GAMES = 10;
export const HIT_THRESHOLD = 1;
export const SALES_BIN_EDGES = [0.01, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 100];

export const PLOT_TEMPLATE = {
  layout: {
    font: { family: FONT_FAMILY, size: 13, color: COLOR_TEXT },
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    colorway: COLORS_SERIES,
    title: {
      x: 0.5,
      xanchor: "center",
      xref: "container",
      font: { family: FONT_FAMILY, size: 17, color: COLOR_TITLE },
    },
    xaxis: {
      gridcolor: COLOR_GRID,
      linecolor: COLOR_GRID,
      zerolinecolor: COLOR_GRID,
      automargin: true,
    },
    yaxis: {
      gridcolor: COLOR_GRID,
      linecolor: COLOR_GRID,
      zerolinecolor: COLOR_GRID,
      automargin: true,
    },
    hoverlabel: {
      font: { family: FONT_FAMILY, size: 13 },
      bgcolor: "#ffffff",
      bordercolor: COLOR_GRID,
    },
  },
};

export const PLOT_CONFIG = {
  displayModeBar: false,
  doubleClick: false,
  responsive: true,
};