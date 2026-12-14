uniform vec3 uPlum;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float alpha = (1.0 - smoothstep(0.18, 0.5, d)) * vAlpha;
  gl_FragColor = vec4(uPlum, alpha);
}
