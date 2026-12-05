---
description: Plan a Stager stage plot together, with a few short rounds of questions before building it.
argument-hint: [what you know so far, optional]
disable-model-invocation: true
---

Help the person plan a Stager stage plot with a few short rounds of questions, then build it. Start with the first round now.

What they've said so far (may be empty; skip the questions it answers):

$ARGUMENTS

Use the Stager MCP tools: the `stager` server from this plugin, or a connected "Stager" connector. Call `get_stage_authoring_guide` once first. It has the stage JSON format, the layout rules and the item catalog; follow it for everything about the stage itself.

If the Stager tools are missing or ask for sign-in, tell the person to run `/mcp`, choose the Stager server and sign in to their Stager account, then run this command again.

## How to ask

- Ask 2-4 short, numbered questions per message, each with a suggested answer in [brackets], so "ok" accepts them all. Keep it easy to read on a phone.
- Skip anything the person has already told you. "Skip" moves on to the next round; "just make it" (or similar) jumps to the recap, with defaults for the rest.

## Rounds

At most 7, in this order, leaving out any that don't apply:

1. **The show:** band or act, venue and date (for the stage name), stage size if known, and whether to start from scratch or from one of their stages. To offer their stages, call `list_stages` and name the 3-5 most recent. If they pick one, call `get_stage` and build from its JSON; in later rounds ask only what changes from it. The result is always a new stage made with `create_stage` under a new name; never `update_stage` the one they started from.
2. **Lineup:** each person on stage: instrument or role, female or male (it picks the picture), and who sings.
3. **Placement:** the usual layout, or who stands where; risers; other gear (keys, laptop or playback, carpet, teleprompter, power).
4. **Monitoring:** wedges, in-ears or both, per person; whether to list the monitor mixes as outputs.
5. **Inputs:** mics or DIs they insist on, wireless, playback channels, stereo keys.
6. **Technical info** (say it's optional): contacts (name, role, phone, email), backline the venue should provide, preferred mixing desks, notes on schedule, power or the house system.
7. **Recap:** a compact summary of the stage and anything you will assume, then ask "Create it?".

## Building it

On yes, call `create_stage`, without showing the JSON in the chat. If it refuses the stage, fix what it names and call it again; if it reports overlaps or warnings that matter, fix them with one `update_stage`. Reply briefly: the editor link and the printable link from the tool result, one line on the layout, then "Assumed:" with at most 5 bullets naming only the defaults you used (e.g. "a wedge for everyone, no in-ears"), and ask what to change. Include "Assumed:" only if you assumed something.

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
