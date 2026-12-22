// First-run graphics preset from what the browser tells us about the GPU, so a Chromebook or a
// phone starts smooth instead of stuttering (players leave in the first seconds if it lags).
// The in-game frame-rate watchdog still steps down further if needed.

export function gpuName(renderer) {
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return String((ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || '');
  } catch (_) {
    return '';
  }
}

export function pickQuality(renderer, { mobile = false } = {}) {
  const gpu = gpuName(renderer).toLowerCase();
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 8;
  const maxTex = renderer.capabilities?.maxTextureSize || 4096;
  if (/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/.test(gpu)) return 'low';
  if (mobile) {
    // recent iPhones/iPads and flagship Android GPUs can take medium
    if (/apple gpu|apple a1[5-9]|apple m\d/.test(gpu) || /adreno \(tm\) (7[3-9]\d|8\d\d)|mali-g(7[678]|7[12]\d|9\d\d|\d{4})\b|immortalis/.test(gpu)) return mem >= 4 ? 'medium' : 'low';
    return 'low';
  }
  if (mem <= 2 || cores <= 2 || maxTex < 8192) return 'low';
  if (/nvidia|geforce|quadro|rtx|gtx|radeon rx|radeon pro|radeon \(tm\) rx|apple m\d|apple gpu/.test(gpu)) return 'high';
  if (/intel.*(iris|arc|xe)|radeon/.test(gpu)) return cores >= 8 && mem >= 8 ? 'high' : 'medium';
  if (/intel|uhd|hd graphics|mali|adreno|powervr|videocore|mesa/.test(gpu)) return 'medium';
  if (cores <= 4 || mem <= 4) return 'medium';
  return 'high';
}

// Phones that cannot hold the low preset get one more step: fewer pixels, shadows drawn every second frame.
export const SAVER_SCALE = 0.8;

// Keep the rendering budget and the watchdog's next step together.
export const presets = {
  high:   { cap: 2, pixels: 3.7e6, scale: 1, samples: 4, bloom: 5, ao: true, detail: true, next: 'medium' },
  medium: { cap: 1.5, pixels: 2.2e6, scale: 0.9, samples: 2, bloom: 3, ao: false, detail: true, next: 'low' },
  low:    { cap: 1, pixels: 1.3e6, scale: 0.75, samples: 0, bloom: 0, ao: false, detail: false, next: null },
};
