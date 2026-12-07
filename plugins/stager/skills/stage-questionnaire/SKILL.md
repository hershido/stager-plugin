---
description: Build a band's Stager stage plot and rider together, step by step, answering short multiple-choice cards. Can start from scratch, from one of their Stager stages, or from an old rider file.
argument-hint: [what you know so far, optional]
disable-model-invocation: true
---

Help the person build a Stager stage plot (their rider: stage plot, input list, monitor mixes and technical info) through a series of short question cards. The stage is created early as a draft and updated after every card, so they can watch it take shape in the Stager editor.

What they've said so far (may be empty; don't ask what it already answers):

$ARGUMENTS

Use the Stager MCP tools: the `stager` server from this plugin, or a connected "Stager" connector. Call `get_stage_authoring_guide` once first, with `plugin_version` set to "1.4.0" (this plugin's version). If its answer starts with an update notice, do what the notice says first (it asks the person with a card whether to update), then carry on. It has the stage JSON format, the layout rules and the item catalog; follow it for everything about the stage itself.

If the Stager tools are missing or ask for sign-in, tell the person to run `/mcp`, choose the Stager server and sign in to their Stager account, then run this command again.

## How to ask

- Ask every question with the **AskUserQuestion** tool: one card per step below, up to 4 questions per card, 2-4 options per question, a header of at most 12 characters. Use `multiSelect` where the step says "pick several". Don't add an "Other" option: the card always offers typing.
- Only ask what you don't know yet. Leave out questions the person, the starting stage or the rider already answered, and leave out a whole card when nothing on it is open.
- When you already have a likely answer (from the rider, the starting stage, or something they said), make it the first option and add " (from your rider)" or " (current)" to its label.
- Keep labels short and plain; put any explanation in the option's description.
- Name players by their role or name ("Drummer", "Guitar 2", "Jimbo J"). Don't group them under labels like "back-line" or "front-line".
- **Questions about the players** (pick several, such as who's on in-ears or who's female): when there are more than 4 players, put them on cards one after another, up to 4 options each. The first card's first option covers the whole band ("Everyone", or "None (all male)" for pictures), and the rest are players. If they pick it, skip the cards that follow.
- If they type "just make it" (or similar) anywhere, fill everything still open from the defaults and go to the check (step 9).
- If the AskUserQuestion tool isn't available, ask the same questions as numbered text instead, 2-4 per message, each with a suggested answer in [brackets], so "ok" accepts them all.
- Between cards, write at most one or two short lines saying what changed on the stage ("Moved the keys to the back row"). Don't narrate your own process or fixes ("adjusted the auto-fill", "moved a wedge off the kit") unless the person would notice the result.
- **Keep the links at hand.** Once the stage exists, end every reply that changed it with this line, using the real links: `Editor: <editor link> · Rider: <printable link>`. If the person asks for the link, give both in full again; never answer "see above".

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
One player can cover several instruments (a singer who plays electric and acoustic), so don't count people from the instruments. Ask:
1. **Doubling**: "Does anyone play more than one instrument?" No / Yes (typing says who plays what).
2. How many of an instrument when it could be more than one ("How many guitarists?").
3. Whether the lead singer also plays something, and who sings backing.
4. Pictures: "Which of these players are female?" (pick several), following the rule for questions about the players, with "None (all male)" first.
Split across two cards if more than 4 questions are open.

### Lineup check
Before building anything, write the lineup as one line per person: their name or role, what they play, and whether they sing. Start with the head count ("5 people:"). Card: "Is this the band?" with Looks right / Change something. Fix it until it's right; the draft must not start from a wrong head count.

### Create the draft
Now build the stage from the confirmed lineup plus the defaults, and call `create_stage` with its final name ("<Band or act> – <Venue>", or a short description). Reply with the links on their own lines, so they're easy to find later:

Editor: <editor link>
Rider: <printable link>
Open the editor; it updates as we go.

Don't show the JSON.

From here on, after each card: call `get_stage` first (the person may have moved things in the editor), apply the answers to that JSON, and save it with one `update_stage`. If a tool refuses the stage, fix what it names and try again. If it reports overlaps or warnings that matter, fix them in the same update.

Everyone who sings gets a mic on the plot: a "with mic" picture of their player, or a separate mic stand in front of them when their player has none (the guide has the details). Every DI input gets a DI box on the plot next to its source. Keep the performers clear of the stage edges, as the guide says.

When the person names a specific mic or DI for a channel ("open XLR", "Beta 58 wireless"), write it in that channel's mic column; the server keeps what you write and fills in only the empty ones.

Whenever people or gear move, also update the position of **every** input channel to where its source now stands (for example kick, snare and overheads all follow the drums to the back right), not only the channels you were asked about.

### 5. Placement
1. **Layout**: 2-3 options built from this lineup, each saying who stands where, for example "Back: keys, drums · Front: guitarist, singer, bassist" or "Back: drums · Front: keys, guitarist, singer, bassist". Put the current layout first, marked "(current)". Typing describes another.
2. **Drum riser** (only with drums): Standard / Large / No riser
3. **Other risers** (pick several): Keys / Backing vocals / Percussion / None
4. **Front of stage** (pick several): Clear / Pedalboards / Teleprompter / Other gear

### Power
Card with one question, "Where do you need power on stage?": At every player / Only at the backline (amps, keys, drums, playback) / No power points on the plot. Typing describes another setup. Place a power strip at each power point (the guide has the details) and list them in the rider's technical info.

### 6. Monitoring
1. **Monitors**: Wedges for everyone / In-ears for everyone / A mix of both / Not sure what the venue has. For "not sure", plan a wedge per performer and add a rider note asking the venue to confirm how many wedges and mixes it has. (Typing covers "the band brings its own system".)
2. **Who's on in-ears** (pick several; only for "a mix"): follow the rule for questions about the players, with "Everyone" first.
3. **Fills**: Drum fill / Side fills / Both / Neither
4. **Monitor mixes in the output list**: Yes / No. In-ear mixes are stereo (an L and an R output each) unless they say mono.

### 7. Inputs
1. **Drum mics** (only with drums): Basic (kick, snare, 2 overheads) / Standard (adds hi-hat and toms) / Full (kick in and out, snare top and bottom, everything) / I'll list them
2. **Guitars** (only with guitars): Mic on the amp / Direct (DI or modeler) / Both
3. **Vocal mics** (only with vocals): Wired / Wireless / A mix
4. **Keys and playback** (only with keys or playback): Stereo / Mono (typing gives the number of playback channels)

### 8. Technical info (optional)
Card with two questions; say it's optional:
1. **Start from an earlier stage?**: Copy from one of my stages / No, fill it in here
2. **Add to the rider** (pick several): Contacts / Backline the venue provides / Mixing desks you accept / Notes (schedule, power, changeover). "None" is fine.

For "Copy from one of my stages", ask with a card which stage (the 3-4 most recent stages of the same band or act as options, from `list_stages`), and which parts to copy (pick several): Contacts / Notes and schedule / Backline / Mixing desks. Read it with `get_stage`, copy those parts into this stage's technical info, and say in one line what you copied.
Then short follow-up cards for what they picked in question 2 and didn't copy. Contacts need typing: ask for name, role, phone and email per person in one question each, with "No more contacts" as an option.

### 9. Check
Call `get_stage` and build the table from it, so it matches what's saved. Show the input list as a table (channel, source, mic or DI, stand, position) and, in one line each, the monitoring and anything you assumed, then the links line. Card: Looks right / Change something / Add channels. Apply changes with `get_stage` + `update_stage` and show the table again until it's right.

### 10. Finish
Reply with the editor link and the printable rider link, each on its own line, plus "Assumed:" with at most 5 bullets naming only the defaults you used (leave it out if none). Card: "Anything else?": Done / Make a festival version (a new stage, compact, with in-ears) / Change something.

## Defaults

Use these only for what the person didn't say, and mention the ones you used.
- `globalView` "top".
- Stage size, when they don't pick one, by number of performers: 1-2 → 6 × 4 m; 3-4 → 8 × 5 m; 5-6 → 10 × 7 m; 7-10 → 12 × 8 m; more → 14 × 10 m. Festival: one size smaller.
- Monitoring: a wedge in front of each performer; for a festival, in-ears for everyone. In-ear mixes are stereo.
- A drummer sits on a drum riser about 0.9 m wider and 0.8 m deeper than the kit (see the guide's RISERS section); "large" adds another 0.5 m each way.
- When a performer's gender isn't given, use the male template and say so. Use the generic role templates; a person-named one only when that person is named.
- Layout: drums center back, bass beside the drums, lead vocal center front, the other front-line players to either side, each amp behind its player.
- Inputs: the guide's I/O LISTS rules of thumb, with "Standard" drum mics; outputs only when asked for.
- Stage name: "<Band or act> – <Venue>" when known, otherwise a short description ("Five-Piece Rock Band").
