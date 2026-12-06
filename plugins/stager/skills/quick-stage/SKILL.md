---
description: Build a Stager stage plot right away from a short description, without asking questions.
argument-hint: <describe the band and the stage>
disable-model-invocation: true
---

Make a Stager stage plot right away from this description:

$ARGUMENTS

If the description above is empty, ask for one line about the band and the stage, then continue.

Use the Stager MCP tools: the `stager` server from this plugin, or a connected "Stager" connector. Call `get_stage_authoring_guide` once first, with `plugin_version` set to "1.3.2" (this plugin's version). If its answer starts with an update notice, do what the notice says first (it asks the person with a card whether to update), then carry on. It has the stage JSON format, the layout rules and the item catalog; follow it for everything about the stage itself.

If the Stager tools are missing or ask for sign-in, tell the person to run `/mcp`, choose the Stager server and sign in to their Stager account, then run this command again.

## Steps

1. Ask nothing. Fill every gap from the defaults below.
2. Call `create_stage`, without showing the JSON in the chat. If it refuses the stage, fix what it names and call it again. If it reports overlaps or warnings that matter, fix them with one `update_stage`.
3. Reply briefly: the editor link and the printable link from the tool result, one line on the layout, then "Assumed:" with at most 5 bullets naming only the defaults you used (e.g. "a wedge for everyone, no in-ears"), and ask what to change.
4. For each change they ask for: `get_stage`, apply it (move each input channel's position along with its source), one `update_stage`, and a one-line reply about what changed on the stage. End every such reply with `Editor: <editor link> · Rider: <printable link>`; if they ask for the link, give both in full again, never "see above".

## Defaults

Use these only for what the person didn't say, and mention the ones you used.
- `globalView` "top".
- Stage size by number of performers: 1-2 → 6 × 4 m; 3-4 → 8 × 5 m; 5-6 → 10 × 7 m; 7-10 → 12 × 8 m; more → 14 × 10 m.
- A drummer sits on a drum riser about 0.9 m wider and 0.8 m deeper than the kit (see the guide's RISERS section).
- One wedge in front of each performer (see MONITORS); in-ears only when asked for.
- When a performer's gender isn't given, use the male template and say so. Use the generic role templates; a person-named one only when that person is named.
- Layout: drums center back, bass beside the drums, lead vocal center front, the other front-line players to either side, each amp behind its player.
- Inputs: a full input list following the guide's I/O LISTS rules of thumb; outputs only when asked for.
- Stage name: "<Band or act> – <Venue>" when known, otherwise a short description ("Five-Piece Rock Band").
