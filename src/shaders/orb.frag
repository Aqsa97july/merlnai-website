uniform vec3 uInk;
uniform vec3 uPlum;
uniform vec3 uLilac;
uniform vec3 uPearl;
uniform vec3 uWhite;
uniform float uEnergy;
uniform float uRipple;
uniform float uTime;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
varying vec3 vWorld;

void main() {
  vec3 n = normalize(vNormal);
  vec3 lightDir = normalize(vec3(-0.62, 0.74, 0.55));
  float diffuse = max(dot(n, lightDir), 0.0);
  float fresnel = pow(1.0 - max(dot(n, normalize(vView)), 0.0), 2.5);
  float field = smoothstep(-0.4, 0.65, vNoise + diffuse * 0.28 + uEnergy * 0.1);
  vec3 base = mix(uInk, uPlum, smoothstep(0.02, 0.72, field));
  base = mix(base, uLilac, smoothstep(0.42, 0.9, field + uEnergy * 0.06));
  base = mix(base, uPearl, smoothstep(0.78, 1.0, diffuse + vNoise * 0.16));
  base = mix(base, uInk, (1.0 - diffuse) * 0.38);
  float rippleWave = abs(length(vWorld.xy) - (0.12 + uRipple * 1.25));
  float ripple = (1.0 - smoothstep(0.018, 0.06, rippleWave)) * (1.0 - smoothstep(0.72, 1.0, uRipple));
  base = mix(base, uLilac, ripple * 0.72);
  float rim = smoothstep(0.32, 0.78, fresnel);
  base = mix(base, uWhite, rim * 0.76);
  float light = 0.82 + diffuse * 0.22 + fresnel * 0.08;
  gl_FragColor = vec4(base * light, 0.98);
}
