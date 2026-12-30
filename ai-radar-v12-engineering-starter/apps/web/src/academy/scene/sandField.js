import { fbm, smoothstep, mix } from './noise.js';

/**
 * SANDSCOPE sand field — the dome is bedded into the steeper slip face of a tall dune wall.
 *
 * World orientation: +Z is the window side. The rear (-Z) and right-rear are a high, steeper
 * sand wall that climbs over and wraps the rock shell; +Z still falls gently into a broad basin,
 * giving the interior a downhill, overlook view. Far dunes remain soft; only the host dune's
 * face is deliberately steeper so it reads as a sand wall holding the dome.
 */
export const SAND_RADIUS = 14.0;

export function sandHeight(x, z) {
  const r = Math.hypot(x, z);

  // Soft S-shaped main dune profile: high behind the dome, low in front.
  const base = 4.1 * Math.tanh((2.56 - z) / 22.08) + 1.7;

  // A tall, steeper host dune rises directly behind the dome (crest around y≈15 m). Its windward
  // sand wall climbs the shell to roughly 10 m at the rear; only the window face stays uncovered.
  const rearHump = 9.5 * Math.exp(-Math.pow(z + 26.0 - 0.24 * x, 2) / (2 * 15.5 * 15.5) - (x * x) / (2 * 36.0 * 36.0));
  // A small rear-only rise bends the ridge asymmetrically, without lifting the front apron.
  const shoulder = 0.45 * Math.exp(-(x * x) / (2 * 52.0 * 52.0)) * (1 - smoothstep(-30.0, 2.0, z));

  // Front basin: a long, gentle fall toward +Z. No sudden drop; max gradient about 10°.
  const basin = 7.4 * smoothstep(14.0, 138.0, z);

  let h = base + rearHump + shoulder - basin;

  // Wind-scoured sand shoulders on both rear flanks of the dome. The right-hand drift climbs much
  // higher and further forward, making the "set into a high sand wall" gesture legible from the
  // front-right hero camera. Both fade before the window opening, so the aperture stays clear.
  const flankDrift = 3.2 * Math.exp(
    -Math.pow((x - 12.1) / 11.0, 2) - Math.pow((z + 3.2) / 10.8, 2)
  );
  const rearLeftDrift = 2.15 * Math.exp(
    -Math.pow((x + 12.4) / 10.6, 2) - Math.pow((z + 4.6) / 10.8, 2)
  );
  h += flankDrift + rearLeftDrift;

  // Broad, low-amplitude rolling dunes across the vista. Wavelengths are long so slopes stay soft.
  const wA = fbm(x * 0.018 + 3.1, z * 0.018 - 1.2, 3, 17, 0.52) - 0.5;
  const wB = fbm(x * 0.036 - 2.0, z * 0.036 + 5.0, 3, 31, 0.5) - 0.5;
  // Gentle, readable dunes: amplitudes of ~0.5–1.35 m over 45–100 m wavelengths keep slopes soft
  // while still giving the basin recognisable rolling crests from both outside and the window.
  const roll1 = 1.42 * Math.sin((x * 0.086 + z * 0.036) + wA * 2.8 + 0.45);
  const roll2 = 1.02 * Math.sin((x * -0.042 + z * 0.092) + wA * 2.4 + wB * 1.35 + 1.5);
  const roll3 = 0.56 * Math.sin((x * 0.124 - z * 0.028) + wB * 2.6 + 0.9);
  // one broad shoulder-shaped swell in the forward basin; adds a focal crest below the window
  const vistaSwell = 2.25 * Math.exp(-Math.pow((z - 46.0 + 0.18 * x) / 21.0, 2) - Math.pow((x + 8.0) / 44.0, 2));
  // These secondary swells fade slightly on the high rear face so the engineering of the embedded
  // dome stays legible; they still flow under the dome's front apron and across the basin.
  const rollFade = 1.0 - 0.4 * smoothstep(-8, -30, z) * Math.exp(-(x * x) / (2 * 55 * 55));
  // A smooth sandy apron around the exposed front of the dome: rolling swells fade in gently
  // only beyond ~15 m from the rock, so sand never rises into the window sill and the first
  // downhill view stays open. Flanking dunes outside that apron still roll freely.
  const frontOnly = smoothstep(-2.0, 11.0, z);
  const apron = smoothstep(14.6, 27.5, r);
  // Only a tapered sight corridor in front of the window stays smooth. Flanking foreground dunes
  // (outside ~30–40° of the window axis) may roll gently closer, framing the dome from outside.
  const outsideCorridor = smoothstep(0.52, 0.72, Math.abs(x) / Math.max(r, 1e-4));
  const nearFade = smoothstep(14.6, 21.5, r);
  // Rear face: normal gentle rolls start after nearFade. Front: the central corridor waits until
  // apron is complete, while flank dunes outside it may roll in earlier and frame the dome.
  const rollWeight = nearFade * rollFade * (apron + (1.0 - apron) * frontOnly * outsideCorridor);
  h += (roll1 + roll2 + roll3) * rollWeight + vistaSwell * (0.25 + 0.75 * apron);

  // Almost invisible long wave used purely to break perfect bilateral symmetry.
  h += 0.16 * Math.sin(x * 0.028 + z * 0.015 + 0.6);

  // Fine wind ripples in geometry only near the dome and foreground; tiny amplitude.
  const micro = Math.sin((x * 0.72 + z * 0.69) * 1.05 + wB * 1.7) * 0.012
    + Math.sin((x * 0.3 - z * 0.95) * 1.35 + wA * 2.0) * 0.009;
  h += micro * (0.55 + 0.45 * (1 - smoothstep(28, 85, r)));

  // Natural terrain is left intact everywhere. It rises into the dome's rear rock wall on its own,
  // while the terrain shader discards only fragments inside the inner cavity (hidden by the floor).
  return h;
}

/** Approximate local slope magnitude, exposed here so QA can assert that hills stay gentle. */
export function sandSlope(x, z, eps = 0.35) {
  const dx = (sandHeight(x + eps, z) - sandHeight(x - eps, z)) / (2 * eps);
  const dz = (sandHeight(x, z + eps) - sandHeight(x, z - eps)) / (2 * eps);
  return Math.hypot(dx, dz);
}
