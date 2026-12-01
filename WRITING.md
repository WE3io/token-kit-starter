# Writing, voice and microcopy

Words are part of the design. A button label, an error message or a headline carries the brand as much as its colour does. Words also decide whether a person can finish what they came to do. This sheet covers:

- voice and tone, and how to write them down;
- plain language;
- microcopy: buttons, links, errors, empty states and confirmations;
- inclusive language;
- writing for translation and right-to-left scripts.

Sources were checked on 29 November 2026.

## Voice and tone

**Voice stays, tone changes.** Mailchimp's style guide puts it simply: “You have the same voice all the time, but your tone changes” ([Mailchimp](https://styleguide.mailchimp.com/voice-and-tone/)). A welcome message and a failed payment come from the same voice in different tones.

**Four dimensions of tone.** NN/g describes tone along four spectrums: formal vs. casual, serious vs. funny, respectful vs. irreverent, and matter-of-fact vs. enthusiastic. “Think of each of the four dimensions as a spectrum” ([NN/g](https://www.nngroup.com/articles/tone-of-voice-dimensions/)). Its advice: “Keep your brand personality consistent, but vary the tone to fit the user's emotional state and the topic.”

**Clarity first.** Mailchimp's tone is “usually informal, but it's always more important to be clear than entertaining”. It also warns that “forced humor can be worse than none at all”. A joke in an error message costs the person time when they're already stuck.

## Write the voice down

Like taste ([CRAFT.md](CRAFT.md)), a voice has to be written down before someone else can use it.

- **Three or four principles, each with its limit.** Use a “this, not that” form: “Plainspoken, not blunt”, “Warm, not chummy”, “Confident, not boastful”.
- **Target words and anti-words.** NN/g suggests choosing a few words for the tone you want and some for the tone you don't.
- **Before and after.** Give one real line rewritten in the voice, for each principle.
- **Tone by situation.** Write a short table: welcome, success, waiting, error, warning before something destructive, apology, legal.
- **A vocabulary list.** Record the words the brand uses and the words it avoids, including product names and how to write them. This list is the writing equivalent of tokens. An agent can check copy against it.

**Worked example.** Field Notes helps people walk and notice things. Its voice is “quiet, practical, curious”:

| Situation | Instead of | Field Notes writes |
| --- | --- | --- |
| Call to action | Get started now! | See the checklist |
| Success | Awesome! Your checklist has been saved successfully. | Checklist saved. |
| Error | Invalid input. | Enter a walk name. |
| Warning | Warning: conditions may be hazardous. | The lower path floods after heavy rain. Take the ridge path instead. |

## Plain language

“The first rule of plain language is: write for your audience” ([digital.gov](https://digital.gov/guides/plain-language)). Plain isn't simplistic: “One of the most common plain language myths is that you have to ‘dumb down’ your content … That's not true.” Its principles include topic sentences, the active voice, lists, and tables where appropriate ([principles](https://digital.gov/guides/plain-language/principles)).

The [Microsoft Writing Style Guide's top tips](https://learn.microsoft.com/en-us/style-guide/top-10-tips-style-voice) say the same in practice:
- “Shorter is always better.”
- Write like you speak, and “Read your text aloud.”
- Use contractions.
- Get to the point: “Lead with what's most important.”
- Prune every excess word.
- When in doubt, don't capitalise. Use sentence case for headings, buttons and labels.
- Start statements with a verb.

## Microcopy

### Buttons

GOV.UK: “Write button text in sentence case, describing the action it performs” ([button](https://design-system.service.gov.uk/components/button/)).
- Say what happens. Use “Save and continue” when the step saves, and “Continue” when it doesn't. Use “Pay” to make a payment.
- Add words when the action needs them, such as “Add another address” or “Accept and claim a tax refund”.
- Use one main button per page.
- For destructive actions, name what will be lost, and don't rely on red alone: “Do not only rely on the red colour of a warning button to communicate the serious nature of the action.”

### Links

Ask: “What will the user get when they click this link?” ([NN/g](https://www.nngroup.com/articles/writing-links/)).
- Avoid “Read more” and “Click here”.
- Put the important words first, because “people mostly look at the first 2 words of a link”.
- The same link text should always go to the same place.

### Errors

GOV.UK's guidance for error messages ([error message](https://design-system.service.gov.uk/components/error-message/)): “Describe what has happened and tell them how to fix it. The message must be in plain English, use positive language and get to the point.”

- **Give an instruction, not a description.** “Enter your first name” is clearer than “First name must have an entry”.
- **Be specific.** Avoid general errors such as “An error occurred”, “This field is required” or “Select an option”.
- **Words to avoid:**
  - technical jargon;
  - blaming words: “forbidden”, “illegal”, “you forgot”, “prohibited”;
  - “please”, because it implies a choice;
  - “sorry”, because it doesn't help fix the problem;
  - “valid” and “invalid”;
  - “oops”.
- **Keep messages consistent.** Use the same wording next to the field and in the error summary.
- **Keep what was entered.** Don't clear the field.

A casual brand can relax its tone elsewhere. Errors stay plain. A visible word such as “Error:” or a hidden prefix for screen readers keeps the meaning from depending on colour, as in this starter's [style guide](example/guide.html). The [components sheet](COMPONENTS.md) covers where each message appears.

### Empty states, waiting and success

- **Empty states:** say what will appear here and how to add the first one.
- **Waiting:** say what's happening, and how long it will take if you know.
- **Success:** confirm what happened in a few words. Don't celebrate routine actions.
- **Destructive confirmations:** name the thing and the consequence, and label the buttons with the actions, such as “Delete walk” and “Keep walk”, never “Yes” and “No”.

## Inclusive language

- **Write about people, not conditions.** “Focus on people, not disabilities,” and avoid “words that imply pity, such as stricken with or suffering from” ([Microsoft](https://learn.microsoft.com/en-us/style-guide/bias-free-communication)). Google's guide uses “uses a wheelchair” rather than “wheelchair-bound” ([Google](https://developers.google.com/style/inclusive-documentation)).
- **Use gender-neutral terms:**
  - “chair” or “moderator”, not “chairman”;
  - “workforce” or “staff”, not “manpower”;
  - “you”, a plural or “they” rather than a generic “he” or “she”.

  For a real person, “use the pronouns that person prefers”.
- **Replace loaded terms:**
  - “primary/subordinate”, not “master/slave”;
  - “allowlist” and “blocklist”.

  On first use, Google names the old term in parentheses: “allowlist (sometimes called a whitelist)”.
- **Avoid ableist idioms** such as “crazy”, “insane”, “blind to” and “dumb”. Use “final check”, not “sanity check”.
- **Don't call things easy.** Google avoids “simple”, “easy” and “quick” because they “introduce an opinion”. What's easy for the writer may not be for the reader.
- **Avoid generalising** about people, countries and cultures, “not even positive or neutral generalizations” (Microsoft).

## Writing for translation and other scripts

**Leave room for text to grow.** The W3C gives these average expansions from English, citing IBM's figures for European languages ([W3C](https://www.w3.org/International/articles/article-text-size)):

| Characters in English | Expected length |
| --- | --- |
| Up to 10 | 200–300% |
| 11–20 | 180–200% |
| 21–30 | 160–180% |
| 31–50 | 140–160% |
| 51–70 | 151–170% (as published) |
| Over 70 | 130% |

Short strings grow the most, so buttons, tabs and labels need flexible widths. “Allow text to reflow and avoid small fixed-width containers.” Compound nouns in German, Finnish and Dutch make long unbreakable words. Chinese, Japanese, Korean and Thai need more line height. “Think twice about abbreviations.”

**Write so it translates.** Avoid idioms and metaphors, which are “difficult for translation” (Google). Keep sentences whole rather than assembling them from fragments, because word order changes between languages.

**A brand in more than one language:**
- **List the languages on the About page**, with the main one first, such as `en, pt`. With two or more, the sketchbook shows a language switcher, and the kit adds the switcher's tokens ([COMPONENTS.md](COMPONENTS.md#contract-language-switcher)).
- **Write the main language first.** Then add each page's words in the other languages. A page that isn't translated yet shows the main language, marked as such.
- **Give the voice and vocabulary a version in each language.** A voice translated word for word rarely sounds like the brand. Write the preferred and avoided words for each language, and have a native speaker read them aloud.
- **Name each language in itself:** “Português”, never a flag.

**Right-to-left scripts.** For Arabic, Hebrew, Persian and Urdu:
- Set the direction in the markup: “Add dir="rtl" to the html tag any time the overall document direction is right-to-left.” The W3C advises: “Never use CSS to apply the base direction” ([W3C](https://www.w3.org/International/questions/qa-html-dir)).
- Use `dir="auto"` on form fields and on text people enter.
- Use logical CSS properties (`margin-inline-start`, `padding-block`) instead of left and right, so layouts flip without extra rules ([LAYOUT.md](LAYOUT.md#right-to-left-and-longer-text)).
- The `:dir()` selector is widely available since December 2023 and matches inherited direction ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/:dir)).
- Directional icons need mirroring ([ICONS.md](ICONS.md#right-to-left)).

## Punctuation and typography

Use curly quotes and apostrophes, en dashes for ranges, true ellipses and non-breaking spaces between numbers and units. These details are covered in [CRAFT.md](CRAFT.md#craft-what-makes-work-look-considered) and [TYPOGRAPHY.md](TYPOGRAPHY.md).

## In the kit

- **Words aren't tokens.** Keep the voice principles, tone table and vocabulary list as a document beside the kit, for example `brand/voice.md`, and point to it from the start page.
- **Component contracts include their words** ([COMPONENTS.md](COMPONENTS.md)): the default label, the error messages and the empty state. A component without its copy isn't finished.
- **Keep strings out of layouts** wherever a product will be translated, so translators can work on them without touching markup.
- **Languages are tokens; translations aren't.** `locale.default` and `locale.supported` hold the language tags for pages and apps. Each page's translated words live in the book.

**Prompt for a coding assistant**

```text
Read WRITING.md and our voice document. Write the copy for <screen or component>: headings,
labels, buttons, help text, empty state, success and every error. Use sentence case, say what
each button does, give each error as an instruction, and use only words from our vocabulary
list. Check every string against the words to avoid. Show the copy in a table with the
situation and tone for each line, then read it aloud for anything that sounds like nobody.
Mark strings that will grow most in translation.
```
