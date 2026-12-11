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
    if (/apple gpu|apple a1[5-9]|apple m\d/.test(gpu) || /adreno \(tm\) (7[3-9]\d|8\d\d)|mali-g7[1-9]|mali-g[89]\d|immortalis/.test(gpu)) return mem >= 4 ? 'medium' : 'low';
    return 'low';
  }
  if (mem <= 2 || cores <= 2 || maxTex < 8192) return 'low';
  if (/nvidia|geforce|quadro|rtx|gtx|radeon rx|radeon pro|radeon \(tm\) rx|apple m\d|apple gpu/.test(gpu)) return 'high';
  if (/intel.*(iris|arc|xe)|radeon/.test(gpu)) return cores >= 8 && mem >= 8 ? 'high' : 'medium';
  if (/intel|uhd|hd graphics|mali|adreno|powervr|videocore|mesa/.test(gpu)) return 'medium';
  if (cores <= 4 || mem <= 4) return 'medium';
  return 'high';
}
