# Craft, taste and inspiration

Most of this kit is about being correct: roles, contrast and checks that can be repeated. This sheet is about being good. Good means beautiful, distinctive and recognisably yours. Agents learn from the average of everything they've seen, so left alone they produce the average: competent, tidy and interchangeable. Taste is what pulls the work away from that. This sheet covers:

- how to write taste down so another person or an agent can work from it;
- the craft details that make work look considered;
- how a brand's strategy becomes visual decisions;
- how to critique, and how to keep agents from producing the same page every time;
- where to find great work, and the books worth owning.

Read it before any expressive work: a new surface, a campaign, a landing page or a fresh direction. Sources were checked on 29 November 2026.

## Why it matters

People judge how well something works partly by how it looks. NN/g describes the aesthetic-usability effect as “users' tendency to perceive attractive products as more usable” ([NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/)). The same article sets the limit: “A pretty design can make users forgiving of minor usability problems, but not of large ones.” In testing, a polished design “masked its usability issues and made them harder to identify”. So beauty earns patience. It never excuses a failing check, and an attractive prototype needs its usability tested just as hard.

Dieter Rams put it in two of his ten principles: “Good design is aesthetic” and “Good design is as little design as possible”, or “Less, but better” ([Vitsoe](https://www.vitsoe.com/gb/about/good-design)).

## Write taste down

Taste that lives in one person's head can't be handed to a colleague or an agent. Write it in forms they can use.

**An annotated mood board.** Collect 8 to 15 references. For each one, write a single line on *why* it's there: the specific quality to take from it, and what to leave behind. “This poster: the scale jump between headline and caption. Not the colour.” Without the note, an agent copies the whole thing, layout and all. With it, the agent takes the quality.

**Tensions, not adjectives.** “Modern, clean, friendly” describes every brand. Write three to five pairs that pull against each other, and say which way to lean:

| Tension | Push towards | Stop before |
| --- | --- | --- |
| Calm but not cold | Generous space, slow easing, muted colour | Grey on grey, no warmth anywhere |
| Precise but human | A strict grid and aligned figures | Nothing hand-made, nothing out of place |
| Quiet but not timid | Few elements, one confident accent | Everything the same size |

A tension tells you when you've gone too far. An adjective can't.

**One bold move per surface.** Each page, poster or screen gets one thing a person will remember: an outsized headline, a crop that runs off the edge, a single saturated field, an unexpected material. Name it in the brief. Two bold moves compete, and none is a template.

**Signature details.** Two to four small things that recur everywhere, such as a particular underline, a dotted divider, a way of numbering steps or a corner treatment. They're how a brand is recognised from a fragment. Most become tokens or small components ([GRAPHICS.md](GRAPHICS.md)).

**Anti-references.** What the brand is not, with examples. Rejected directions from earlier rounds make the best ones, because they show the line in your own work.

## The defaults to avoid

Generated pages and templates share a set of defaults. Any one can be right on purpose. Together, by accident, they make work look generated. Keep this list in the anti-references and ask what replaces each:

- one neutral sans serif for everything, usually Inter or the system font ([FONTS.md](FONTS.md));
- a purple-to-blue gradient, especially on a headline;
- frosted glass on every panel;
- three identical rounded cards with soft shadows, in a row;
- a centred hero: big headline, one sentence, two buttons, a gradient blob behind;
- icons in tinted circles, or emoji standing in for icons;
- every corner at the same 12 to 16 px radius;
- even spacing everywhere, with no rhythm and nothing grouped;
- stock photos of smiling people at laptops ([PHOTOGRAPHY.md](PHOTOGRAPHY.md));
- copy that promises to “unlock”, “supercharge” or “seamlessly” do anything ([WRITING.md](WRITING.md)).

**The swap test.** Put a competitor's name and logo on the work. If it still fits, it isn't yours yet.

## Craft: what makes work look considered

**Hierarchy.** A clear hierarchy “guides the eye to the most important elements on the page”, built from colour and contrast, scale and grouping ([NN/g](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)). Decide the first, second and third things a person should see. Make the steps between them big. Timid steps of a few pixels read as mistakes.

**Restraint and space.** Remove what doesn't earn its place, then give what's left room. Space is a material: it groups, separates and signals quality. Use one accent colour and keep it for what matters ([COLOUR.md](COLOUR.md)).

**Rhythm.** Take spacing from one scale, but don't make every gap equal. Tight inside a group and generous between groups is what makes a page read as organised ([LAYOUT.md](LAYOUT.md)). Repeat a motif often enough to be recognised, and break the pattern once, deliberately.

**Grouping.** The Gestalt principles explain why. Laws of UX gives a short definition of each ([Laws of UX](https://lawsofux.com/)):
- **Proximity:** things near each other look related.
- **Similarity:** things that share a visual trait look related, even when apart ([NN/g](https://www.nngroup.com/articles/gestalt-similarity/)).
- **Common region:** things inside one boundary look like a group ([NN/g](https://www.nngroup.com/articles/common-region/)).
- **Uniform connectedness:** things joined by a line or colour look more related than things that aren't.
- **Prägnanz:** people see a complex image in its simplest form.
- **Von Restorff:** the one thing that differs is the one remembered, which is why one accent beats five.

**Type that reads well.** Butterick's [Practical Typography](https://practicaltypography.com/typography-in-ten-minutes.html) starts from body text, because it sets the quality of the whole document:
- 15 to 25 px on the web;
- line spacing of 120 to 145% of the point size;
- 45 to 90 characters per line.

His [key rules](https://practicaltypography.com/summary-of-key-rules.html) include “Use curly quotation marks, not straight ones” and “Kerning should always be turned on”. Use real apostrophes, en dashes for ranges and true ellipses. [TYPOGRAPHY.md](TYPOGRAPHY.md) builds the scale.

**Optical corrections.** Shapes that are mathematically right can look wrong:
- Round and pointed shapes need to overshoot the baseline and cap height slightly to look the same size as square ones.
- A play icon centred by its box looks off-centre. Nudge it towards its point.
- Text in a button looks low when centred by its box. Check by eye.
- Large display type needs tighter tracking and hand-kerned pairs.
- Watch the rag of ragged text: avoid single words on the last line and steep steps down the right edge.
- Hanging punctuation, with opening quotes set outside the text edge, keeps the edge straight. The CSS [`hanging-punctuation`](https://developer.mozilla.org/en-US/docs/Web/CSS/hanging-punctuation) property has “Limited availability”, so pull the quote mark out with a negative indent where it matters.

**Cropping and tension.** A crop that cuts in close or runs off the edge has energy. A subject placed off-centre, with space in the direction it faces, has more tension than a centred one.

**Materiality.** Texture, grain, paper and print processes make digital work feel made. Use one material, consistently ([GRAPHICS.md](GRAPHICS.md)).

**A little imperfection.** A hand-drawn line, an irregular crop or a slightly rough edge signals that a person decided. Seeded randomness gives controlled imperfection that can be reproduced ([GRAPHICS.md](GRAPHICS.md), [ILLUSTRATION.md](ILLUSTRATION.md)).

## From strategy to expression

Positioning and values become visible through decisions. Write the link down, so a choice can be defended by the brief rather than by preference. Some common links:

| If the brand promises… | Type | Colour | Layout and motion | Imagery |
| --- | --- | --- | --- | --- |
| Calm and trust | Humanist or old-style text faces, generous leading | Low chroma, warm neutrals | Wide margins, slow easing, little movement | Natural light, real places |
| Precision and expertise | Grotesque or monospace accents, tabular figures | Restrained palette, one exact accent | Strict grid, aligned edges, crisp transitions | Detail shots, diagrams |
| Energy and play | Display faces with character, big scale jumps | Saturated accents, unexpected pairs | Broken grid, overshoot and bounce | Movement, cut-outs, illustration |
| Craft and care | Serif with texture, careful details | Earthy or printed colour | Asymmetry, visible process | Hands at work, materials |
| Access and openness | Plain, sturdy sans, large sizes | High contrast, clear roles | Simple paths, obvious actions | Real people doing the task |

These are starting points, not rules. The [brand guide worksheet](BRAND-GUIDE.md#work-from-a-conversation-to-a-brand-decision) shows the method with one value: give a photographer two shots of the same repair, and choose the one that delivers the promise.

## Critique

Critique the work against the brief, never the person. Bring the mood board, the tensions and the anti-references to every review.

**Questions to ask:**
- What do you see first, second and third? Is that the order that matters?
- What is the one bold move? Is there more than one?
- Which tension does it lean towards, and is that the right way?
- What here is a default nobody chose?
- What could be removed?
- Which reference does it beat, and which beats it?
- Would it pass the swap test?

**Ways to see the work fresh:**
- **Squint or blur it.** NN/g describes blurring a design to reveal its groups and hierarchy.
- **Compare side by side.** Put it next to the references and anti-references, at the same size.
- **Look at it small.** View it as a thumbnail, then at the size it will be seen.
- **Look at it in context:** in a feed, on a phone or on the wall.
- **Read it aloud.** This catches words that sound like nobody.

## Keeping agents from being formulaic

Agents converge on the middle. Give them the edges, and keep the choice with a person.

1. **Brief with taste, not adjectives.** Give the annotated mood board, the tensions, the one bold move you want, the signature details, the anti-references and the list of defaults above.
2. **Ask for three directions that differ on a named axis,** such as quiet ↔ loud, editorial ↔ product or geometric ↔ hand-made. Three variations of the same idea teach nothing.
3. **Make each direction explain itself.** It states its bold move, the tension it leans towards and the reference it takes from.
4. **Render them side by side** with `npm run review`, at real sizes and in each theme.
5. **For a second opinion, have a separate checker score them** with the [taste rubric](evals/taste-rubric.md): a second agent session that starts fresh and sees only what is written in the repository. Directions that fail a gate go back to the maker before a person sees them. It's optional; use it when the round matters. The checker's scores are notes for the reviewer, never the decision ([FIELD-GUIDE.md](FIELD-GUIDE.md#one-loop-for-making-new-things)).
6. **A person chooses.** Record what was chosen and why, and what was rejected and why, in a taste log beside the kit. The chosen direction joins the references. The rejected ones become anti-references, so taste builds up from round to round. When the person corrects a direction, write the correction into the tensions or anti-references, not only the chat.
7. **Then make it correct.** Run lint and the accessibility checks. A beautiful direction that fails them isn't finished ([ACCESSIBILITY.md](ACCESSIBILITY.md)).

**Prompt for a coding assistant**

```text
Read CRAFT.md, our mood board and taste log, and the brief for <surface>. Propose three
directions that differ along <axis>. For each, state its one bold move, the tension it leans
towards and the references it draws on, and check it against our anti-references and the
defaults list. Build each with the kit's roles and components only. Render all three side by
side with npm run review. Tell me which you'd pick and why. I'll make the call, and you'll
record the choice and the reasons in the taste log.
```

## Refine a working page

Once a page has real copy and a palette or type choice the owner likes, open it at the size its audience will use. Pick one question the current design leaves unresolved. These repositories offer different ways to answer it. Choose whichever fits the question.

| What you see | What to try |
| --- | --- |
| The headline, introduction and main action all compete for attention. | Start with **Impeccable**. Its critique can focus on a single section. Ask what draws the eye first and which change would make the intended reading order clearer. [Impeccable](https://github.com/pbakaus/impeccable) |
| The colours and fonts feel right, but the page could belong to anyone. | Use **Taste Skill** to explore the composition of the existing page. Keep the same words, colours and families. Compare the current layout with one that gives a distinctive brand detail more room. [Taste Skill](https://github.com/Leonxlnx/taste-skill) |
| The owner likes the direction but suspects a few details still feel templated. | **Hallmark** has a report-only audit for an existing page. Ask which repeated pattern weakens this particular brand. Try changing one instance and compare it with the original. [Hallmark](https://github.com/Nutlope/hallmark) |
| A working site is ready for an outside eye, or a more ambitious art direction is on the table. | Use **/jury** for a screenshot-backed critique on desktop and phone. Look at the evidence behind one finding that matters to your audience. Its score is an independent estimate. The same repository’s **/awwwards** is useful when the owner wants to explore a new direction for the site. [The /awwwards and /jury repository](https://github.com/juliobsz/skills) |

**Try it in the conversation**

> Open our page with the current brand kit. On a phone, does the accent colour draw your eye to the action we want someone to take? Show me the current version beside one alternative using the same palette. Tell me which you’d keep and why. Once we agree, record the choice and what we tried in the project book, rebuild, and show me where it changed in our sketchbook.

### More tools from the video

The first four repositories above cover critique and art direction. The rest solve more specific problems. The timestamps follow the [original Chase AI video](https://www.youtube.com/watch?v=N-vO8lhdxS4).

| Time | Resource | When it helps |
| --- | --- | --- |
| 4:30 | [Site Clone](https://github.com/cth9191/site-clone) | Analyses a live page and checks a reconstruction against screenshots. Use the teardown to understand how a reference handles a detail such as its navigation at phone width. |
| 5:14 | [React Bits](https://github.com/DavidHDev/react-bits) | A library of interactive React components. If a React project needs a particular interaction, try one component with the brand’s own colours, type and motion settings. |
| 5:59 | [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | A collection of design-system write-ups about existing brands. Compare how two describe typography or colour roles, then use the clearest example to help write your own rule. |
| 6:58 | [Oil Motion](https://github.com/oil-oil/oil-motion) | Connects animation to scrolling, dragging or pointer movement. Try it when the reader controls the pace, such as scrolling through the stages of a process. |
| 7:15 | [Animate](https://github.com/cth9191/animate) | Creates short, scripted canvas animations that can be rendered to video. Use it for a brand explainer and review a storyboard frame before committing to the full sequence. |
| 8:16 | [AnyMachine](https://github.com/apekshik/anymachine) | Adds controllable moving parts to a 3D model. Useful when showing how an object folds, opens or moves would explain the product better than a still. |
| 8:16 | [Blender to Web](https://github.com/cth9191/blender-to-web) | Takes a Blender asset into an interactive browser scene using Three.js. Use it when readers need to turn an object and inspect a detail themselves. |
| 9:26 | [Blueprint](https://github.com/Nyxera0x/blueprint) | Builds a 3D house in Blender from a sketch, floor plan or visual references. Useful for testing the form of a space in an architectural presentation. |

**Creator links.** The accompanying Claude Code training is at [Master Claude Code](https://chaseai.io/plus). The creator’s main site gathers tutorials and other learning resources at [Chase AI](https://www.chaseai.io).

## Where to find great work

Look widely and annotate what you keep. These sources are for learning *why* something works, not for copying.

- **Awards:** [D&AD](https://www.dandad.org/awards/), [The One Club](https://www.oneclub.org/), [Type Directors Club](https://www.tdc.org/), [European Design Awards](https://europeandesign.org/), [Red Dot](https://www.red-dot.org/), [Awwwards](https://www.awwwards.com/), [CSS Design Awards](https://www.cssdesignawards.com/), [FWA](https://thefwa.com/), and [Brand New Awards](https://www.underconsideration.com/brandnewawards/), “a judged competition … celebrating the best identity work produced around the world each year”.
- **Critique and publications:** [Brand New](https://www.underconsideration.com/brandnew/), [BP&O](https://bpando.org/), [The Brand Identity](https://the-brandidentity.com/), [It's Nice That](https://www.itsnicethat.com/), [AIGA Eye on Design](https://eyeondesign.aiga.org/), [Eye](https://www.eyemagazine.com/), [Communication Arts](https://www.commarts.com/).
- **Galleries:** [Godly](https://godly.website/), [Minimal Gallery](https://minimal.gallery/), [httpster](https://httpster.net/), and [Mobbin](https://mobbin.com/) for app patterns (paid).
- **Studios:** [Pentagram](https://www.pentagram.com/), [Koto](https://koto.studio/). Read their case studies for the reasoning, not only the pictures.
- **Principles:** [Laws of UX](https://lawsofux.com/), and Dieter Rams' [ten principles](https://www.vitsoe.com/gb/about/good-design).

## The canon

Books that repay owning. Read one properly rather than skimming five.

- Ellen Lupton, *Thinking with Type*: type for screen and page.
- Robert Bringhurst, *The Elements of Typographic Style*: the reference for typographic detail.
- Josef Müller-Brockmann, *Grid Systems in Graphic Design*: the grid as a way of thinking ([LAYOUT.md](LAYOUT.md)).
- Josef Albers, *Interaction of Color*: colour is relative ([COLOUR.md](COLOUR.md)).
- Karl Gerstner, *Designing Programmes*: design as a system of rules, the idea behind a token kit.
- Alina Wheeler, *Designing Brand Identity*: the process from strategy to identity.
- Massimo Vignelli, *The Vignelli Canon*: a short book of principles, available as a [free PDF from RIT](https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf).
- Matthew Butterick, [*Practical Typography*](https://practicaltypography.com/): free to read online.

## In the kit

- **Most of taste isn't tokens.** Keep the mood board, tensions, anti-references and taste log as documents beside the kit, for example `brand/craft.md`, and point to them from the start page ([AGENTS.md](AGENTS.md)).
- **Some of it is.** Signature details become tokens or components: an underline offset, a divider style, a step-number style. The one accent is a role. Texture strength and the seeds behind controlled imperfection are tokens too.
- **The rubric is an eval.** [evals/taste-rubric.md](evals/taste-rubric.md) scores work against this sheet. [evals/cold-start.md](evals/cold-start.md) tests whether a fresh agent can use the kit at all.
