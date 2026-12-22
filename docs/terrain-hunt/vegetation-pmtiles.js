const VEGE_PMTILES_BASE = "https://tiles.tjmsy.net/vege";

const VEGE_GREEN_FILL_COLOR = [
  "match",
  ["get", "level"],
  1,
  "#C5FFBA",
  2,
  "#C5FFBA",
  3,
  "#8bff74",
  4,
  "#8bff74",
  5,
  "#3DFF17",
  6,
  "#3DFF17",
  7,
  "#3DFF17",
  "#3DFF17",
];

/** @type {Array<{ id: string; bounds: [number, number, number, number]; attribution: string; minzoom: number; maxzoom: number; file?: string }>} */
export const VEGE_SOURCES = [
  {
    id: "vege_shizuoka-izu-seibu",
    bounds: [
      138.73535156250003, 34.56085936708385, 139.02099609375, 35.04798673426733,
    ],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/shizuoka-2020-pointcloud' target='_blank'>VIRTUAL SHIZUOKA 静岡県 伊豆西部 点群データ  </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_shizuoka-minami-alps",
    bounds: [
      138.0322265625, 35.083955579276434, 138.2958984375, 35.65729624809628,
    ],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/shizuoka-2022-pointcloud' target='_blank'>VIRTUAL SHIZUOKA 静岡県 北部（南アルプス） 点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_shizuoka-toubu",
    bounds: [138.4936523, 35.1019341, 138.9111328, 35.46067],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/shizuoka-2021-pointcloud' target='_blank'>VIRTUAL SHIZUOKA 静岡県 富士山および静岡東部 点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_shizuoka-chuseibu",
    bounds: [137.4609375, 34.5789524, 138.6474609, 35.3352932],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/virtual-shizuoka-mw' target='_blank'>VIRTUAL SHIZUOKA 静岡県 中・西部 点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_shizuoka-hokuseibu",
    bounds: [137.878418, 35.0299964, 138.2299805, 35.3532161],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/shizuoka-2025-pointcloud' target='_blank'>VIRTUAL SHIZUOKA 静岡県 北西部 点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_shizuoka-izu-toubu",
    bounds: [138.7353516, 34.6151267, 139.1967773, 35.4248679],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/shizuoka-2019-pointcloud' target='_blank'>VIRTUAL SHIZUOKA 静岡県 富士山南東部・伊豆東部 点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_kanagawa-kenoubu",
    bounds: [139.1748047, 35.371135, 139.4384766, 35.6037187],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/kanagawa-2020-1-pointcloud' target='_blank'>神奈川県 令和2年度県央部3次元点群データ</a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_kanagawa-seibu",
    bounds: [138.8891602, 35.1199086, 139.3505859, 35.6751474],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/kanagawa-2024-pointcloud' target='_blank'>神奈川県 令和6年度県西部、相模原3次元点群データ</a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_kanagawa-yokohamahokubu",
    bounds: [139.3945312, 35.38905, 139.7021484, 35.6572962],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/kanagawa-2022-pointcloud' target='_blank'>神奈川県 令和4年度横浜北部、川崎3次元点群データ</a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_kanagawa-yokohamananbu",
    bounds: [139.2407227, 35.1199086, 139.7680664, 35.46067],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/kanagawa-2021-pointcloud' target='_blank'>神奈川県 令和3年度横浜南部、湘南、横須賀三浦3次元点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_yamanashi",
    bounds: [
      138.16406250000003, 35.15584570226543, 139.15283203125003,
      35.99578538642033,
    ],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/yamanashi-pointcloud-2024' target='_blank'>山梨県点群データ</a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_tokyo-tousho",
    bounds: [
      139.06494140625003, 33.027087580028734, 139.8779296875,
      34.813803317113155,
    ],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/tokyopc-shima-2023' target='_blank'>東京都デジタルツイン実現プロジェクト 島しょ地域点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_tokyo-tama",
    bounds: [
      138.93310546875003, 35.49645605658416, 139.6142578125, 35.90684930677119,
    ],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/tokyopc-tama-2023' target='_blank'>東京都デジタルツイン実現プロジェクト 多摩地域点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_tokyo-kubu",
    bounds: [
      139.54833984375, 35.51434313431818, 139.92187500000003, 35.83562838887371,
    ],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/tokyopc-23ku-2024' target='_blank'>東京都デジタルツイン実現プロジェクト 区部点群データ </a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_saitama",
    bounds: [
      138.69140625, 35.74651225991851, 139.54833984375, 36.297418186508104,
    ],
    attribution:
      "<a href='https://www.geospatial.jp/ckan/dataset/mountainous-area-pointcloud-saitama' target='_blank'>埼玉県 山間部点群データ</a>",
    minzoom: 14,
    maxzoom: 14,
  },
  {
    id: "vege_urban_mask",
    file: "vegetation-urban-mask.pmtiles",
    bounds: [137.460938, 33.045364, 139.921875, 35.960223],
    attribution:
      "<a href='https://docs.overturemaps.org/attribution/' target='_blank'>Overture Maps Foundation</a> <a href='https://esa-worldcover.org/' target='_blank'>ESA WorldCover</a>",
    minzoom: 10,
    maxzoom: 10,
  },
];

function vegePmtilesUrl(source) {
  const file = source.file ?? `${source.id.replace(/^vege_/, "")}.pmtiles`;
  return `pmtiles://${VEGE_PMTILES_BASE}/${file}`;
}

/** @param {typeof maplibregl} maplibregl */
export function initVegePmtilesProtocol(maplibregl) {
  const protocol = new pmtiles.Protocol();
  maplibregl.addProtocol("pmtiles", protocol.tile);
}

/** @param {maplibregl.Map} map */
export function registerVegeSources(map) {
  for (const source of VEGE_SOURCES) {
    map.addSource(source.id, {
      type: "vector",
      url: vegePmtilesUrl(source),
      bounds: source.bounds,
      attribution: source.attribution,
      minzoom: source.minzoom,
      maxzoom: source.maxzoom,
    });
  }
}

function regionSlug(sourceId) {
  return sourceId.replace(/^vege_/, "");
}

/** @param {maplibregl.Map} map */
export function addVegeLayers(map) {
  const vegetationSources = VEGE_SOURCES.filter(
    (s) => s.id !== "vege_urban_mask",
  );

  for (const source of vegetationSources) {
    const slug = regionSlug(source.id);
    map.addLayer(
      {
        id: `vegetation-open-${slug}`,
        type: "fill",
        source: source.id,
        "source-layer": "vegetation",
        minzoom: 14,
        filter: ["==", ["get", "kind"], "open"],
        paint: {
          "fill-color": "#ffb853",
        },
      },
      "208-boulder-field-ofm-landcover",
    );
  }

  for (const source of vegetationSources) {
    const slug = regionSlug(source.id);
    map.addLayer(
      {
        id: `vegetation-green-${slug}`,
        type: "fill",
        source: source.id,
        "source-layer": "vegetation",
        minzoom: 14,
        filter: ["==", ["get", "kind"], "green"],
        paint: {
          "fill-color": VEGE_GREEN_FILL_COLOR,
        },
      },
      "208-boulder-field-ofm-landcover",
    );
  }

  map.addLayer(
    {
      id: "vege-urban-mask",
      type: "fill",
      source: "vege_urban_mask",
      "source-layer": "vegetation_mask",
      minzoom: 14,
      layout: {
        visibility: "visible",
      },
      paint: {
        "fill-color": "#98B010",
      },
    },
    "208-boulder-field-ofm-landcover",
  );
}
