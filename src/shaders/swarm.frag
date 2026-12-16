uniform vec3 uColor;
varying float vAlpha;
void main() {
  vec2 p = gl_PointCoord - vec2(0.5);
  float d = length(p);
  float head = 1.0 - smoothstep(0.16, 0.5, d);
  float tail = (1.0 - smoothstep(0.12, 0.48, d)) * smoothstep(0.0, 0.48, gl_PointCoord.x);
  float alpha = max(head, tail * 0.42) * vAlpha;
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(uColor, alpha);
}
