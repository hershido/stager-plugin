# Stager plugin for Claude Code

Build live-event stage plots in your [Stager](https://stager-editor.web.app)
account from Claude Code, in the terminal or the Claude desktop app's Code tab.

## Install

In Claude Code:

```
/plugin marketplace add hershido/stager-plugin
/plugin install stager@stager-plugin
```

Or from a shell:

```bash
claude plugin marketplace add hershido/stager-plugin
claude plugin install stager@stager-plugin
```

Then sign in once: run `/mcp`, choose the **stager** server, and sign in to
Stager in the browser window that opens. Click **Allow**.

## Commands

- `/stager:quick-stage <description>` builds a stage right away from what you
  describe, filling gaps with sensible defaults, and tells you what it assumed.
  Example: `/stager:quick-stage five-piece rock band, drum riser, wedges for everyone`
- `/stager:stage-questionnaire` asks a few short rounds of questions (band,
  stage size, monitoring, inputs), shows a recap, and builds the stage when you
  say yes.

Each reply includes a link that opens the stage in the Stager editor. New
stages are private to your account. Claude can create and change your stages,
but can't delete or share them.

You can also just ask, for example "make me a Stager stage plot for an acoustic
duo", without a command.

## Using Stager in claude.ai instead

In claude.ai, go to Settings → Connectors → Add custom connector and enter
`https://stager-editor.web.app/mcp`.
