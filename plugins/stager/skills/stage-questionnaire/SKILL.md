---
description: Build a band's Stager stage plot and rider together, step by step, answering short multiple-choice cards. Can start from scratch, from one of their Stager stages, or from an old rider file.
argument-hint: [what you know so far, optional]
disable-model-invocation: true
---

Help the person build a Stager stage plot (their rider: stage plot, input list, monitor mixes and technical info) through a series of short question cards. The stage is created early as a draft and updated after every card, so they can watch it take shape in the Stager editor.

What they've said so far (may be empty; don't ask what it already answers):

$ARGUMENTS

Use the Stager MCP tools: the `stager` server from this plugin, or a connected "Stager" connector. Call `get_stage_authoring_guide` once first. It has the stage JSON format, the layout rules and the item catalog; follow it for everything about the stage itself.

If the Stager tools are missing or ask for sign-in, tell the person to run `/mcp`, choose the Stager server and sign in to their Stager account, then run this command again.

## How to ask

- Ask every question with the **AskUserQuestion** tool: one card per step below, up to 4 questions per card, 2-4 options per question, a header of at most 12 characters. Use `multiSelect` where the step says "pick several". Don't add an "Other" option: the card always offers typing.
- Only ask what you don't know yet. Leave out questions the person, the starting stage or the rider already answered, and leave out a whole card when nothing on it is open.
- When you already have a likely answer (from the rider, the starting stage, or something they said), make it the first option and add " (from your rider)" or " (current)" to its label.
- Keep labels short and plain; put any explanation in the option's description.
- If they type "just make it" (or similar) anywhere, fill everything still open from the defaults and go to the check (step 9).
- If the AskUserQuestion tool isn't available, ask the same questions as numbered text instead, 2-4 per message, each with a suggested answer in [brackets], so "ok" accepts them all.
- Between cards, write at most one or two short lines. No long recaps until the check.

## Steps

### 1. How to start
Card with one question, "How do you want to start?":
- **From scratch**
- **From one of my Stager stages**
- **From an old rider**: a PDF, a photo or a text file of an earlier rider

Skip this card when `$ARGUMENTS` already says. Then:
- **Stager stage:** call `list_stages` and ask which one with a card (the 3-4 most recent as options; typing names another). Call `get_stage` and use its JSON as the starting point. The result is always a new stage made with `create_stage` under a new name; never `update_stage` the one they started from.
- **Old rider:** ask for the file with a card ("Where is the rider?": "I'll attach it", "I'll type the path"), then read it (the Read tool handles PDFs and images; for spreadsheets, ask them to export CSV or paste the rows). Reply with two short lists, **Found** (show, lineup, inputs, monitoring, contacts, backline) and **Looks outdated or unclear**, then continue with the cards, using what you found as the "(from your rider)" answers.

### 2. The show
1. **Band or act**: band names from their recent stages as options (from `list_stages`), if any; otherwise suggest typing it.
2. **Venue**: "Not decided yet", plus recent venues if their stage names show any.
3. **Kind of show**: Club gig / Festival / Theater or concert hall / Private or corporate. It sets the defaults below.
4. **Stage size**: Small (about 6 × 4 m) / Medium (about 8 × 5 m) / Large (about 10 × 7 m). Typing gives an exact size.

### 3. Who's on stage (pick several)
1. **Rhythm**: Drums / Bass / Percussion / None
2. **Instruments**: Electric guitar / Acoustic guitar / Keys / None (typing adds horns, strings, DJ…)
3. **Vocals** (one choice): Lead only / Lead + backing / Everyone sings / No vocals
4. **Extras**: Playback or laptop / Click and in-ear cues / Guest performers / None

### 4. Follow-ups (only what's needed)
How many of an instrument when it could be more than one ("How many guitarists?"), each player's picture (Female / Male), whether the lead singer also plays something, and who sings backing. Split across two cards if more than 4 questions are open.

### Create the draft
Now build the stage from what you know plus the defaults, call `create_stage` with its final name ("<Band or act> – <Venue>", or a short description), and reply in two lines: the editor link, and "Open it; it updates as we go." Don't show the JSON.

From here on, after each card: call `get_stage` first (the person may have moved things in the editor), apply the answers to that JSON, and save it with one `update_stage`. If a tool refuses the stage, fix what it names and try again. If it reports overlaps or warnings that matter, fix them in the same update.

### 5. Placement
1. **Layout**: Standard (drums back center, singer front center) / Singer off-center / Semicircle / I'll describe it
2. **Drum riser** (only with drums): Standard / Large / No riser
3. **Other risers** (pick several): Keys / Backing vocals / Percussion / None
4. **Front of stage** (pick several): Clear / Pedalboards / Teleprompter / Other gear

### 6. Monitoring
1. **Monitors**: Wedges for everyone / In-ears for everyone / A mix of both / The band brings its own system
2. **Who's on in-ears** (pick several; only for "a mix"): the players, up to 4 per question
3. **Fills**: Drum fill / Side fills / Both / Neither
4. **Monitor mixes in the output list**: Yes / No

### 7. Inputs
1. **Drum mics** (only with drums): Basic (kick, snare, 2 overheads) / Standard (adds hi-hat and toms) / Full (kick in and out, snare top and bottom, everything) / I'll list them
2. **Guitars** (only with guitars): Mic on the amp / Direct (DI or modeler) / Both
3. **Vocal mics** (only with vocals): Wired / Wireless / A mix
4. **Keys and playback** (only with keys or playback): Stereo / Mono (typing gives the number of playback channels)

### 8. Technical info (optional)
Card: "Add any of these to the rider?" (pick several): Contacts / Backline the venue provides / Mixing desks you accept / Notes (schedule, power, changeover). Say it's optional; "None" is fine.
Then short follow-up cards for what they picked. Contacts need typing: ask for name, role, phone and email per person in one question each, with "No more contacts" as an option.

### 9. Check
Show the input list as a table (channel, source, mic or DI, stand, position) and, in one line each, the monitoring and anything you assumed. Card: Looks right / Change something / Add channels. Apply changes with `get_stage` + `update_stage` and show the table again until it's right.

### 10. Finish
Reply with the editor link and the printable rider link, plus "Assumed:" with at most 5 bullets naming only the defaults you used (leave it out if none). Card: "Anything else?": Done / Make a festival version (a new stage, compact, with in-ears) / Change something.

## Defaults

Use these only for what the person didn't say, and mention the ones you used.
- `globalView` "top".
- Stage size, when they don't pick one, by number of performers: 1-2 → 6 × 4 m; 3-4 → 8 × 5 m; 5-6 → 10 × 7 m; 7-10 → 12 × 8 m; more → 14 × 10 m. Festival: one size smaller.
- Monitoring: a wedge in front of each performer; for a festival, in-ears for everyone.
- A drummer sits on a drum riser about 0.9 m wider and 0.8 m deeper than the kit (see the guide's RISERS section); "large" adds another 0.5 m each way.
- When a performer's gender isn't given, use the male template and say so. Use the generic role templates; a person-named one only when that person is named.
- Layout: drums center back, bass beside the drums, lead vocal center front, the other front-line players to either side, each amp behind its player.
- Inputs: the guide's I/O LISTS rules of thumb, with "Standard" drum mics; outputs only when asked for.
- Stage name: "<Band or act> – <Venue>" when known, otherwise a short description ("Five-Piece Rock Band").
