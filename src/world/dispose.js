// Plot scaffolding owns its geometry but borrows the valley's material palette.
export function disposeTree(root, { geometryOnly = false, extraTextures = [] } = {}) {
  const resources = new Set();
  function texture(t) {
    if (t?.isTexture && !t.isRenderTargetTexture) resources.add(t);
  }
  function material(m) {
    if (!m || resources.has(m)) return;
    resources.add(m);
    for (const value of Object.values(m)) texture(value);
    for (const u of Object.values(m.uniforms || {})) texture(u.value);
  }
  extraTextures.forEach(texture);
  root.traverse((o) => {
    if (o.geometry) resources.add(o.geometry);
    if (o.isInstancedMesh || o.isLight && o.dispose) resources.add(o);
    if (geometryOnly) return;
    if (Array.isArray(o.material)) o.material.forEach(material);
    else material(o.material);
    material(o.customDepthMaterial);
    material(o.customDistanceMaterial);
  });
  for (const resource of resources) resource.dispose();
  root.removeFromParent();
}
