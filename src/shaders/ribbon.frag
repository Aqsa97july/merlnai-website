uniform vec3 uTint;
uniform vec3 uPearl;
uniform float uOpacity;
varying float vAlong;
varying float vGlow;

void main() {
  vec3 color = mix(uTint, uPearl, vGlow);
  float alpha = uOpacity + vGlow * 0.68;
  gl_FragColor = vec4(color, alpha);
}
