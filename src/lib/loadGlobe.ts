// three.js and react-three-fiber are ~800 KB minified, so they load only on the globe page.
// The download (and the earth texture) starts as early as possible, in parallel with the
// page code and the station list, instead of after the stations arrive.
let globeModule: Promise<typeof import('@/components/Globe')> | null = null;

export const loadGlobe = () => {
  if (!globeModule) {
    globeModule = import('@/components/Globe');
    // Same CORS mode as three's TextureLoader, so its request is served from this one.
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/textures/earth.webp';
  }
  return globeModule;
};
