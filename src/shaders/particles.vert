uniform float uTime;
uniform float uPointScale;
attribute float aPhase;
attribute float aSpeed;
attribute float aSize;
varying float vAlpha;

void main() {
  vec3 p = position;
  p.x = mod(p.x + uTime * aSpeed + 6.0, 12.0) - 6.0;
  p.y += sin(uTime * 0.42 + aPhase) * 0.035;
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = clamp(aSize * uPointScale / max(1.0, -mvPosition.z), 1.0, 4.2);
  vAlpha = 0.18 + 0.28 * (0.5 + 0.5 * sin(uTime + aPhase));
}
