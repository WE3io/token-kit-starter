# Prompt alignment check

Each sketchbook topic teaches with its own words: a purpose, an exercise, a worked-example question and tool steps. The method lives in the guides it links. When the two drift apart, the agent follows the page and skips the research. The first pilot built a bland book this way. The page said to use one font family in every job, while [TYPOGRAPHY.md](../TYPOGRAPHY.md#choose-a-set-for-its-purpose) says most systems need two, chosen by job.

`npm run check` catches the mechanical half: every topic names one to three guide sections in `docs/manual.js`, and each file and heading exists. This check covers the half a script can't: whether the words agree.

## When to run it

- Before each release.
- After a guide's method changes. The change and its topic prompts belong in the same commit, and this check confirms them.

## Run it

1. Start a fresh agent session with no earlier conversation.
2. For each topic in `docs/manual.js`, give it:
   - the topic's `purpose`, `start`, `label` and `detail`;
   - its exercise and tool steps from `docs/toolkits.js` and `docs/plates.js`;
   - the guide sections it lists in `guides`.
3. Ask, for each topic:

```text
Read the guide sections first, then the topic's words. List:
1. Contradictions: the topic tells the reader to do something the guide advises against.
2. Omissions: a step the guide treats as part of the method that the topic leaves out.
3. Wrong links: a guide section that doesn't hold the method the topic teaches.
Quote both sides for each finding. Say "none" when a topic is aligned.
```

## Judge

| Question | Target |
| --- | --- |
| Contradictions | None |
| Omissions | None in the method's core steps. Leaving out detail that belongs to a later page is fine. |
| Wrong links | None |

A person reads the findings and decides which side is right. Sometimes the guide is out of date, not the page. Fix the losing side, and rerun the check for that topic.

## Record

Keep each run in `evals/results/`, named by date: the topics checked, the findings, and what was changed for each one.
