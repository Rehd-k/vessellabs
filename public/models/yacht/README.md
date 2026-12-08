# Vessel model drop-in

Current hero asset (already wired):

```text
public/container_ship.glb
→ /container_ship.glb
```

You can also keep models here:

```text
public/models/yacht/yacht.glb
```

Configured in [`app/component/3d/yachtConfig.ts`](../../../app/component/3d/yachtConfig.ts).

## Replace / swap the model

1. Put your `.glb` in `public/` (or this folder).
2. Set `modelUrl` and `usePlaceholder: false` in `yachtConfig.ts`.
3. Refresh the dev server.
4. Tune framing:

| Knob | Purpose |
|------|---------|
| `position` | World placement — keep vessel on the right/centre so left copy has space |
| `rotation` | Yaw for bow-toward-viewer three-quarter; fix exporter forward-axis here |
| `fit.targetLength` | Primary size control (longest axis after auto-normalize) |
| `fit.waterlineOffset` | How deep the hull sits in the water |
| `scale` | Fine uniform scale after fit |
| `lookAt` | Camera focus point used by `CameraController` |
| `motion.*` | Bob / roll / pitch / yaw / forward / sail amplitudes |

Development builds log GLB **node** and **animation** names to the console as `[YachtModel]` so you can wire sails later.

## Model requirements

- Prefer compressed GLB (Draco or Meshopt); keep roughly **under 5–8 MB** for mobile.
- Y-up, real-world metres; typical LOA ~12–20 m then scale in config.
- Forward axis often differs by exporter — fix with `rotation`, do not rewrite the scene graph.
- PBR materials preferred. Overly emissive / game-like materials are softened slightly in `YachtModel`.
- Rigged sails or animation clips named like `sail` / `wind` / `cloth` are auto-played when present.
- Otherwise `SailAnimation` applies a subtle procedural sway to meshes named like `mainsail` / `jib` / `genoa`, or to the placeholder sails.

## Architecture

- `YachtRoot` — pose + movement + sails
- `YachtModel` — GLB load (or placeholder)
- `YachtPlaceholder` — temporary procedural yacht only
- `yachtConfig.ts` — single config file for path and framing

If the GLB fails to load, the scene falls back to the placeholder automatically.
