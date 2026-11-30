/*
  GLSL shaders for the Crater, kept as strings so they need no extra build setup.
  The /* glsl *\/ tag lets editor extensions (e.g. "Comment tagged templates") highlight them.

  How the lava lake works, top to bottom:
  1. Perspective: the bottom of the screen becomes a lake surface seen at an angle.
  2. Domain warping: noise bends the coordinates so nothing looks grid-like.
  3. Voronoi cracks: the distance to the nearest cell edge = the cracks between crust plates.
  4. Heat: more noise decides how hot each spot is; hot spots break through the crust.
  5. Color ramp: dark crust -> magma -> molten -> white-hot.
*/

export const lavaVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // A 2x2 plane drawn straight onto the screen: no camera involved.
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const lavaFragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;        // 0..1, origin bottom-left
  uniform vec3 uCrust;        // color of the cooled crust plates
  uniform vec3 uMagma;        // glowing red-orange
  uniform vec3 uMolten;       // hottest yellow
  uniform float uCrustAlpha;  // how opaque the crust is (lower in light mode)

  varying vec2 vUv;

  // ---------- noise helpers ----------
  float hash1(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453);
  }
  // Smooth random value at any point
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash1(i), hash1(i + vec2(1.0, 0.0)), u.x),
               mix(hash1(i + vec2(0.0, 1.0)), hash1(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  // Fractal noise: several layers of noise, each finer and fainter
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = rot * p * 2.0 + 3.1; a *= 0.5; }
    return v;
  }
  // Distance to the nearest edge between Voronoi cells (Inigo Quilez's method).
  // Each cell is a crust plate; small distance = we're in a crack.
  float crackDistance(vec2 p, float t) {
    vec2 n = floor(p), f = fract(p);
    vec2 mg = vec2(0.0), mr = vec2(0.0);
    float md = 8.0;
    for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = 0.5 + 0.45 * sin(t + 6.2831 * hash2(n + g)); // cell centers wobble slowly
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) { md = d; mr = r; mg = g; }
    }
    md = 8.0;
    for (int j = -2; j <= 2; j++)
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = 0.5 + 0.45 * sin(t + 6.2831 * hash2(n + g));
      vec2 r = g + o - f;
      if (dot(mr - r, mr - r) > 0.00001) md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
    }
    return md;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / uResolution.y;

    // 1. Perspective: everything below the horizon is lake surface.
    float horizon = 0.56;
    float depth = horizon - uv.y;               // > 0 below the horizon
    float lake = smoothstep(0.0, 0.38, depth);  // fades out toward the horizon
    vec2 p = vec2((uv.x - 0.5) * aspect, 1.0) / max(depth, 0.03) * 0.5;
    p.y -= uTime * 0.08;                        // the surface slowly drifts toward you

    // 2. Domain warping
    vec2 warp = vec2(fbm(p * 0.6 + uTime * 0.05), fbm(p * 0.6 + 7.3 - uTime * 0.04));
    vec2 q = p + (warp - 0.5) * 1.6;

    // 3. Cracks between plates; their width varies along their length
    float edge = crackDistance(q * 1.1, uTime * 0.25);
    float width = 0.04 + 0.08 * fbm(q * 2.5 + uTime * 0.2);
    float crack = 1.0 - smoothstep(0.0, width, edge);

    // 4. Heat, plus the cursor warming the lava near it
    float heat = fbm(q * 1.7 - uTime * 0.15);
    float mouseHeat = smoothstep(0.4, 0.0, distance(vec2(uv.x * aspect, uv.y), vec2(uMouse.x * aspect, uMouse.y)));
    float glow = crack * (0.55 + heat * 0.9) + mouseHeat * (0.15 + crack * 0.7);
    glow += smoothstep(0.58, 0.85, heat) * 0.4; // molten pools breaking through
    glow = clamp(glow, 0.0, 1.4);

    // 5. Color ramp
    vec3 col = uCrust * (0.7 + 0.6 * heat);
    col = mix(col, uMagma, smoothstep(0.0, 0.7, glow));
    col = mix(col, uMolten, smoothstep(0.65, 1.2, glow));
    col += vec3(1.0, 0.85, 0.6) * pow(clamp(glow - 1.0, 0.0, 1.0), 2.0); // white-hot cores

    float alpha = lake * clamp(uCrustAlpha + glow * 1.2, 0.0, 1.0);

    // Heat haze glowing over the lake's far edge (added light, so it has no alpha of its own)
    float pulse = 0.85 + 0.15 * sin(uTime * 1.3);
    float haze = exp(-pow((uv.y - horizon + 0.04) * 7.0, 2.0)) * 0.3 * pulse;

    // Premultiplied alpha output (the material has premultipliedAlpha: true)
    gl_FragColor = vec4(col * alpha + uMagma * haze, alpha);
  }
`;

/* ---------- Embers: sparks rising from the lake ---------- */

export const emberVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec4 aSeed;       // 4 random numbers per ember
  varying float vLife;

  void main() {
    float speed = 0.035 + aSeed.y * 0.07;
    float life = fract(aSeed.x + uTime * speed);      // 0 -> 1, then loops
    float x = (aSeed.z * 2.0 - 1.0) * 1.05
            + sin(uTime * (0.6 + aSeed.w) + aSeed.x * 20.0) * 0.05 * life; // sway as it rises
    float y = -1.05 + life * 1.5;                     // rises from the bottom edge
    gl_Position = vec4(x, y, 0.0, 1.0);
    gl_PointSize = (2.0 + aSeed.w * 4.0) * uPixelRatio * (1.0 - life * 0.6);
    vLife = life;
  }
`;

export const emberFragment = /* glsl */ `
  uniform vec3 uMagma;
  uniform vec3 uMolten;
  varying float vLife;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);                          // soft round dot
    a *= smoothstep(0.0, 0.1, vLife) * (1.0 - smoothstep(0.55, 1.0, vLife)); // fade in, burn out
    vec3 col = mix(uMolten, uMagma, vLife);                     // cools from yellow to red
    gl_FragColor = vec4(col * a, a);
  }
`;
