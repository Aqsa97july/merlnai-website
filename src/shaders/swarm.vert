attribute float aPhase;
attribute float aSpeed;
attribute float aSize;
uniform float uTime;
uniform float uEnergy;
uniform float uTilt;
varying float vAlpha;
void main() {
  float angle = aPhase + uTime * aSpeed * (0.55 + uEnergy * 0.48);
  float radius = 1.15 + 0.12 * sin(aPhase * 3.0 + uTime * 0.3);
  vec3 p = vec3(cos(angle) * radius, sin(angle) * 0.72, sin(angle * 0.5 + aPhase) * 0.18);
  float c = cos(uTilt), s = sin(uTilt);
  p.yz = mat2(c, -s, s, c) * p.yz;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * (1.0 + uEnergy * 0.25) * (260.0 / max(1.0, -mv.z));
  vAlpha = 0.34 + 0.36 * (0.5 + 0.5 * sin(angle - 0.28));
}
