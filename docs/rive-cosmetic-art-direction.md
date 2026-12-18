# ZukkoLab premium profile cosmetics — Rive art direction

## Quality bar

These assets are intended to feel like premium Discord profile effects, not generic app stickers. Do not ship flat emoji, text glyphs, repeated circles, simple gradients, or code-drawn feather shapes as premium animation.

The runtime is only a player. Visual quality comes from the authored `.riv` artwork: layered shapes, convincing volume, controlled highlights, soft shadows, restrained particles, and a deliberately composed silhouette around the avatar.

## File contract

- Format: Rive `.riv` (native runtime).
- Canvas: transparent background; no baked avatar photo or solid backdrop.
- Artboard names: `Wings`, `Frame`, `Aura`, `Badge`, `Decoration`.
- State machine: `Cosmetic`.
- Default state: `Idle`; looping, seamless, no abrupt first/last frame.
- Optional triggers: `Equip` (short reveal) and `Celebrate` (brief flourish).
- Keep the art within a safe region; no clipping at common phone aspect ratios.
- The animation must remain legible at profile-avatar scale and not obscure the face or username.
- Respect reduced-motion settings by allowing playback to pause.

## Category direction

### Wings
Two independently rigged, mirrored-but-not-identical wings. Layer primary, secondary and tertiary feathers; use subtle depth/parallax, slow breathing motion, and a natural opening/settling cycle. Avoid simple feather-shaped repeated polygons.

### Frames
A custom silhouette around the avatar, not just a circular border. Use material-specific highlights (metal, glass, ice, energy) and a restrained traveling specular highlight. Keep the face unobstructed.

### Auras
Build depth behind the avatar with soft volumetric-looking light, sparse particles and slow drift. Avoid orbit-line wireframes and large opaque circles.

### Badges
A sculpted emblem with readable silhouette, layered metal/enamel materials and a subtle idle glint. Avoid emoji or a flat icon inside a gradient disc.

### Decorations
Use a clear focal object and deliberate secondary motion. Avoid random particle clutter.

## Performance

- Target 60 FPS on supported phones; prefer efficient vector shapes and restrained particle counts.
- Keep loops smooth and low-amplitude; avoid continuous fast rotation.
- Do not animate the whole artboard if only one detail needs motion.
- Validate memory and GPU use with multiple cosmetics visible at once.
- Test on an actual Android build; Metro/web preview is not a substitute for native runtime validation.

## Publishing checklist

1. Upload the authored `.riv` file through the admin catalog.
2. Set asset format to `rive` and attach it to the intended category.
3. Preview in the shop before publishing.
4. Equip it and verify own profile and public profile render the same asset.
5. Check reduced motion, slow network, missing asset and older app versions.
6. Publish only after visual and device QA.

## Current implementation boundary

The app now has native Rive playback plumbing for shop previews and equipped profile cosmetics. This repository change does **not** include finished category artwork. Do not label a product premium until its authored `.riv` asset has passed the checklist above.
