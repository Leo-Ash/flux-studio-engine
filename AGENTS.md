<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Hero effects

- Keep the owner-supplied React Bits JavaScript/CSS sources in `src/components/react-bits`, with typed declarations and a dedicated Flux hero wrapper; this preserves their effects without a paid registry dependency.
- Resolve shader palettes from semantic CSS tokens, and keep effect initialization in React effects; this supports theme colors without browser access during server rendering.

## Presentation effects

- Keep supplied GlassSurface and GooeyNav sources and typed declarations alongside the other React Bits effects; local sources avoid license-dependent installation.
- Use the Flux navigation wrapper to convert semantic colors into shader RGB after hydration; this keeps the navigation SSR-safe and theme-adherent.
- Serve uploaded navigation logos through asset pointers and switch variants with the root theme class; this avoids a logo flash before hydration.
- Keep the architectural blueprint as an interactive client-side presentation, not a live telemetry panel; measured performance must never be inferred from illustrative drawings.

- Keep the supplied OptionWheel source local with declarations and a controlled selection prop; synchronize the left wheel with the scroll story without remounting it or hijacking page scrolling.
- Keep process illumination and drafting-tool rendering in semantic CSS tokens; use event-driven animation and static reduced-motion layouts.
- Keep supplied MetallicPaint and LatticeLoader sources local with declarations; resolve metallic colors after commit and retain readable text when WebGL is unavailable.
- Keep onboarding step loaders as short, client-only transitions without per-step persistence; only the existing final submission writes a lead.

- Mount the metallic entrance only when its dedicated below-hero section enters view; this preserves the introduction until the visitor reaches it.
- Keep inquiry validation in a browser-safe pure module with tests; run it after the short visual transition and never persist intermediate steps.
- Trace the closing signature from the supplied logo silhouette and drive its sequential SVG masks with scroll progress; this preserves the actual mark and supports reversible, reduced-motion-safe drawing.
- Drive blueprint previews and the controlled wheel from the same fractional scroll position, without stacked easing; this keeps them connected and prevents delayed selection feedback.
- Render navigation from the traced central silhouette and keep the closing mark in one SVG throughout its reveal; this removes the unwanted nav border and avoids mismatched image crossfades.
