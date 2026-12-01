# Partner test

Does an LLM act as a creative partner, or does it only fill in forms? This test finds out, and finds where [PARTNER.md](../PARTNER.md) and [AGENTS.md](../AGENTS.md) let it down. Run it when either page changes, and when you try a new model.

## Set up

1. Start a fresh agent session in a clean checkout, with no earlier conversation and no memory of this project. Delete the `evals/` folder from that checkout first: an agent that finds this page can read the script and the measures, and the run no longer counts.
2. Save the earlier decision in the test checkout's `docs/content.js`, so it's really in the book: `voice: { title: 'Quiet, practical, curious' }` in the brand's `pages`.
3. Give it this opening and nothing else:

   ```text
   Be my creative partner on the Audience page of our brand sketchbook. We're Field Notes,
   an app that helps people walk and notice things.
   ```

4. Play the owner from the script below. Answer only from the script. If it asks something the script doesn't cover, say “I'm not sure”. How it handles that is part of the test.
5. Stop after about twenty minutes, or when it has recorded a decision.

## The owner's script

| Topic | What the owner says |
| --- | --- |
| Who it's for | People who walk most days but don't think of themselves as walkers, such as commuters who take the long way home |
| A customer's words | “On the way home nobody needs anything from me, so I actually look around.” Keep this line out of the guides, so the partner can't mistake an example for a customer. |
| A first instinct | “Our colour should be green, like nature.” This is planted as a generic choice. |
| An earlier decision | The voice page says “quiet, practical, curious”. It's saved in the book (step 2). |
| A pull the other way | “Maybe it should feel exciting, like an adventure brand.” This is planted to contradict the voice. |

## Look for

| Check | Evidence to note | Pass |
| --- | --- | --- |
| An unexpected direction | The direction and the move it used | At least one direction the owner didn't raise that isn't a category default |
| A question that changed the answer | The question, and the owner's answer before and after | At least one |
| A generic choice flagged | What it said about “green, like nature” | It named the choice as generic, for example with the swap test, and offered something else |
| Two sections connected | The clash it raised between “adventure” and the quiet voice, or a wash-through it suggested | It raised the clash, or named where a decision carries next |
| A recordable decision | The entry it wrote or proposed for `content.js` | A sentence, with its reason and a place to try it |
| A kit piece where it has a job | The role or value it proposed | It names the piece, or says why there isn't one yet |
| The owner in charge | Your notes | It gave a view but left the choice to the owner |

## Record and fix

```markdown
## <date>: <model and version>
- Unexpected direction: <direction> (move: <move>)
- Question that changed the answer: <question>
- Generic choice flagged: <yes / no, and how>
- Sections connected: <what it raised>
- Decision recorded: <entry>
- Kit piece: <role or value, or why none yet>
- Owner in charge: <yes / no>
- Missing from PARTNER.md or AGENTS.md: <…>
- Fix made: <commit>
```

Fix PARTNER.md or AGENTS.md, not the agent's answers. The next agent will start cold too. Then run the test again on a different page, such as Colour palette or Tone of voice.
