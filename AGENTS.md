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
