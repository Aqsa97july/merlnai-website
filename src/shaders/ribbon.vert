uniform float uTime;
uniform float uPulse;
uniform float uPulseStart;
uniform float uPulseOn;
uniform float uScroll;
uniform float uViewHeight;
uniform vec2 uPointer;
varying float vAlong;
varying float vGlow;

void main() {
  vec3 p = position;
  vAlong = max(0.0, (uv.x - uPulseStart) / max(0.001, 1.0 - uPulseStart));
  float envelope = sin(uv.x * 3.14159265);
  float cursorPull = exp(-abs(uv.x - uPointer.x) * 7.0) * uPointer.y;
  p.y += sin(uv.x * 8.0 + uTime * 0.42) * 0.018 * envelope;
  p.y += cursorPull * 0.1 * envelope;
  float converge = smoothstep(0.36, 1.0, uv.x) * uScroll;
  p.y = mix(p.y, -uViewHeight * 0.44, converge);
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float pulseDistance = abs(uv.x - uPulse);
  vGlow = uPulseOn * (1.0 - smoothstep(0.0, 0.045, pulseDistance));
}
