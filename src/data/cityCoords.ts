// Lightweight lookup of Canadian city -> [lat, lng].
// Covers every city currently present in the actors table; add more as needed.
export const CITY_COORDS: Record<string, [number, number]> = {
  Toronto: [43.6532, -79.3832],
  Montreal: [45.5019, -73.5674],
  'Montréal': [45.5019, -73.5674],
  Vancouver: [49.2827, -123.1207],
  Ottawa: [45.4215, -75.6972],
  Calgary: [51.0447, -114.0719],
  Edmonton: [53.5461, -113.4938],
  Halifax: [44.6488, -63.5752],
  Winnipeg: [49.8951, -97.1384],
  Waterloo: [43.4643, -80.5204],
  Hamilton: [43.2557, -79.8711],
  Victoria: [48.4284, -123.3656],
  Fredericton: [45.9636, -66.6431],
  'Quebec City': [46.8139, -71.2080],
  Saskatoon: [52.1332, -106.6700],
  Guelph: [43.5448, -80.2482],
  Levis: [46.7382, -71.2465],
  "Baie-d'Urfe": [45.4126, -73.9118],
  London: [42.9849, -81.2453],
  'Rivière-du-Loup': [47.8278, -69.5394],
  Banff: [51.1784, -115.5708],
  Brampton: [43.7315, -79.7624],
  Charlottetown: [46.2382, -63.1311],
  'Coast Salish Traditional Territories': [49.2827, -123.1207],
  Dryden: [49.7797, -92.8375],
  'Happy Valley-Goose Bay': [53.3017, -60.3261],
  Kitchener: [43.4516, -80.4925],
  Orillia: [44.6084, -79.4197],
  'Port Alberni': [49.2339, -124.8055],
  'Prince George': [53.9171, -122.7497],
  'Prince Rupert': [54.3150, -130.3208],
  Regina: [50.4452, -104.6189],
  'Saint John': [45.2733, -66.0633],
  Surrey: [49.1913, -122.8490],
  Sydney: [46.1368, -60.1942],
  'Thunder Bay': [48.3809, -89.2477],
  Wendake: [46.8564, -71.3556],
  'West Vancouver': [49.3286, -123.1601],
  Yellowknife: [62.4540, -114.3718],
};


// Province centroids (fallback when city is unknown)
export const PROVINCE_CENTROID: Record<string, [number, number]> = {
  ON: [50.0, -85.0],
  QC: [52.0, -72.0],
  BC: [54.0, -125.0],
  AB: [55.0, -115.0],
  SK: [55.0, -106.0],
  MB: [55.0, -98.0],
  NS: [45.0, -63.0],
  NB: [46.5, -66.5],
  NL: [53.0, -60.0],
  PE: [46.4, -63.2],
  YT: [64.0, -135.0],
  NT: [65.0, -120.0],
  NU: [70.0, -90.0],
  National: [56.0, -96.8],
};

export function coordsFor(city: string, province: string): [number, number] {
  return CITY_COORDS[city] ?? PROVINCE_CENTROID[province] ?? PROVINCE_CENTROID.National;
}
