/**
 * Satellite imagery draped over the globe when you zoom in.
 *
 * Default: Esri World Imagery, the free global imagery basemap with street-level detail in
 * most populated places (zoom 17 to 19). Esri requires the attribution shown below while
 * the tiles are on screen. For commercial traffic Esri asks for an ArcGIS Location
 * Platform account: set `VITE_ARCGIS_API_KEY` and the tiles come from the keyed basemap
 * service instead (the free tier covers 2M basemap tiles a month).
 *
 * Any other XYZ raster source can be used instead with `VITE_SATELLITE_TILE_URL`
 * (`{z}`, `{x}`, `{y}` placeholders), `VITE_SATELLITE_ATTRIBUTION` and
 * `VITE_SATELLITE_MAX_ZOOM`. The host must send CORS headers (`Access-Control-Allow-Origin`).
 */
const env = import.meta.env;

const arcgisKey: string | undefined = env.VITE_ARCGIS_API_KEY || undefined;

const ESRI_IMAGERY = arcgisKey
  ? `https://ibasemaps-api.arcgis.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?token=${encodeURIComponent(arcgisKey)}`
  : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

const ESRI_ATTRIBUTION = 'Powered by Esri · Esri, Maxar, Earthstar Geographics, and the GIS User Community';

export const SATELLITE_TILE_URL: string = env.VITE_SATELLITE_TILE_URL || ESRI_IMAGERY;

export const SATELLITE_ATTRIBUTION: string = env.VITE_SATELLITE_TILE_URL
  ? env.VITE_SATELLITE_ATTRIBUTION || ''
  : ESRI_ATTRIBUTION;

/** Deepest zoom requested. 18 is about 0.6 m per pixel: houses, cars and street markings. */
export const SATELLITE_MAX_ZOOM: number = Number(env.VITE_SATELLITE_MAX_ZOOM) || 18;
