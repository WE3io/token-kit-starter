# Motion with a purpose

Motion tells people what happened, where things went and what to do next. Done well, it also carries a brand's character. Done carelessly, it slows people down or makes them unwell. This sheet covers:

- what motion is for, and a catalogue of the kinds of motion;
- how interactions should move: duration, easing and springs;
- how to monitor movement on screen, and how to keep motion safe;
- tools and tokens.

The spring curves, the parallax and the 3D depth were built and checked in Chrome on 29 November 2026. Browser support comes from the web-features dataset that feeds MDN's Baseline labels.

## What motion is for

Nielsen Norman Group's summary: “Animation in UX must be unobtrusive, brief, and subtle” ([The role of animation](https://www.nngroup.com/articles/animation-purpose-ux/)). Its uses:

- **Feedback:** “noticeable feedback that an action has been recognized”.
- **State and mode changes:** something opened, saved or switched.
- **Spatial orientation:** zooming in for detail, sliding for forward and back.
- **Signifiers:** movement that shows what a gesture will do.
- **Attention:** used sparingly. NN/g calls attention-grabbing motion that pressures people a dark pattern.

Apple's guidance is blunter: “Add motion purposefully … Don't add motion for the sake of adding motion” ([Apple motion](https://developer.apple.com/design/human-interface-guidelines/motion)). Microsoft's Fluent names four principles: functional, natural, consistent and appealing ([Fluent 2 motion](https://fluent2.microsoft.design/motion)).

On top of those jobs, a brand may keep one or two **signature moments**, such as an animated mark or a loader. Treat them like brand assets: designed once, approved and reused.

## A catalogue of motion

| Kind | What it does | How to build it on the web | Take care |
| --- | --- | --- | --- |
| **Micro-interactions** | Hover, press, toggle and check feedback | CSS transitions | Keep them fast: Carbon uses 70 ms for these and checks for 90–120 ms |
| **State and layout changes** | Expand, collapse, reorder, filter | Transitions. View Transitions for complex changes. | Keep the same object recognisable throughout |
| **Enter and exit** | Dialogs, menus, toasts and popovers appear and leave | [`@starting-style`](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style) and `transition-behavior: allow-discrete`, in every current browser since August 2024 | Entering takes slightly longer than leaving |
| **Shared-element and page transitions** | A thumbnail grows into its page, and content morphs between views | The [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API). Within a page it's in every current browser since October 2025. Between pages it works in Chrome and Safari but not Firefox. | Make it progressive: the page must work without it |
| **Scroll-driven reveals and progress** | Content eases in as it enters, and progress bars follow reading | [`animation-timeline`](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline) with `view()` and `scroll()`, in every current browser since 27 October 2026 | Never hide content until a script runs |
| **Parallax** | Layers move at different speeds to suggest depth | `scroll()` timelines with a different travel per layer (see the worked example) | A known vestibular trigger, so reduce or remove it |
| **3D depth** | Perspective, tilt on hover, layers lifted off a card | [`perspective`](https://developer.mozilla.org/en-US/docs/Web/CSS/perspective), `transform-style: preserve-3d` and `translateZ`, widely supported | Several properties flatten 3D (see below) |
| **Springs and gestures** | Dragging, swiping, flinging and settling, motion that follows the finger | [`linear()`](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear) for spring-shaped curves. A JavaScript spring when momentum must carry over. | Apple: “realistic feedback motion that follows people's gestures and expectations” |
| **Loading and progress** | Skeletons, spinners and progress bars | Transitions and keyframes | Keep them calm and stop them when the work is done |
| **Ambient motion** | Moving gradients, particles, marquees, background video | Keyframes or video | If it starts by itself and lasts more than five seconds, people need a way to pause it ([WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)) |
| **Kinetic typography** | Headlines that build, split or move | Keyframes, or a library such as GSAP's text tools | It must read clearly at rest |
| **Animated illustration** | Characters, icons and diagrams that move | [Lottie](https://github.com/airbnb/lottie-web) and [dotLottie](https://github.com/LottieFiles/dotlottie-web) (MIT), or [Rive](https://github.com/rive-app/rive-wasm) (runtime MIT) for interactive state machines | Respect reduced motion inside the player too |
| **Data transitions** | Charts that update | Transitions on chart marks | Keep each mark the same object as it moves |
| **Real 3D** | Models and scenes | [Three.js](https://github.com/mrdoob/three.js) (MIT) | Weigh the cost on performance and battery |

## How interactions should move

**Duration.** NN/g: “the duration of most animations should be in the range of 100–500 ms”, so “look for the shortest time that an animation can take without being jarring”:

- simple feedback takes about 100 ms;
- a modal takes 200–300 ms;
- 400 ms is for “big movements across large screens”;
- entering takes longer than leaving: a popup “may take 300ms to appear, but only 200 or 250ms to disappear” ([animation duration](https://www.nngroup.com/articles/animation-duration/)).

Material adds: “duration should increase as the area/traversal of an animation increases.”

**Easing.**

- **Entering, and responding to input:** ease out (decelerate). NN/g: “Most frequently, you'll want to use an ease-out animation.”
- **Leaving:** ease in (accelerate). Carbon explains why: the element “speeds up as it exits from view, implying that its departure from the screen is permanent”.
- **Moving within the screen:** a standard curve.
- **Rare, expressive moments:** an emphasized curve.

**Two systems' tokens to learn from**

| | IBM Carbon ([motion](https://carbondesignsystem.com/elements/motion/overview/)) | Material ([Android motion docs](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)) |
| --- | --- | --- |
| Durations | Fast-01 70 ms (micro-interactions), fast-02 110 ms (fades), moderate-01 150 ms, moderate-02 240 ms (toasts), slow-01 400 ms, slow-02 700 ms (dimming the background) | Sixteen steps from 50 to 1,000 ms: short (50–200), medium (250–400), long (450–600) and extra long (700–1,000) |
| Standard | Productive `cubic-bezier(0.2, 0, 0.38, 0.9)`, expressive `cubic-bezier(0.4, 0.14, 0.3, 1)` | `cubic-bezier(0.2, 0, 0, 1)` |
| Entering | `cubic-bezier(0, 0, 0.38, 0.9)` and `(0, 0, 0.3, 1)` | Decelerate `(0, 0, 0, 1)`, emphasized decelerate `(0.05, 0.7, 0.1, 1)` |
| Exiting | `cubic-bezier(0.2, 0, 1, 0.9)` and `(0.4, 0.14, 1, 1)` | Accelerate `(0.3, 0, 1, 1)`, emphasized accelerate `(0.3, 0, 0.8, 0.15)` |
| Character | Productive motion for “efficiency and responsiveness”, expressive motion for “occasional, important moments” | Springs given as damping and stiffness: fast spatial 0.9 and 1,400, default spatial 0.9 and 700, slow spatial 0.9 and 300 |

**Springs.** A spring is described by its mass, its stiffness (or tension) and its damping (or friction) rather than by a duration. Josh Comeau calls springs “a secret ingredient; they make all animations taste better” ([spring physics](https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/)). Material: “Small component animations like switches should use the fast spring, full screen animations or transitions should use the slow spring.”

CSS has no spring, but `linear()`, in every current browser since December 2023, can trace one. We simulated two springs and turned them into CSS that Chrome accepts:

```css
/* Material's default spatial spring (damping 0.9, stiffness 700): settles in 317 ms, 0.2% overshoot */
--ease-spring-spatial: linear(0, 0.049, 0.161, 0.295, 0.43, 0.553, 0.659, 0.746, 0.815, 0.868, 0.909,
  0.938, 0.96, 0.975, 0.985, 0.992, 0.996, 0.999, 1, 1.001, 1.001, 1.002, 1.001, 1.001, 1);
--duration-spring-spatial: 317ms;

/* A playful spring (damping 0.5, stiffness 300): settles in 733 ms, 16% overshoot */
--ease-spring-playful: linear(0, 0.045, 0.16, 0.315, 0.487, 0.656, 0.808, 0.936, 1.034, 1.103, 1.144,
  1.161, 1.161, 1.146, 1.123, 1.096, 1.068, 1.042, 1.019, 1.001, 0.988, 0.979, 0.974, 0.973, 0.975,
  0.978, 0.982, 0.987, 0.991, 0.995, 0.999, 1.001, 1.003, 1.004, 1.004, 1.004, 1.004, 1.003, 1.002, 1.002, 1);
--duration-spring-playful: 733ms;
```

A `linear()` spring is a fixed curve. It looks like a spring, but it doesn't carry momentum when interrupted. For dragging and flinging, use a JavaScript spring that keeps the current velocity, such as [Motion](https://motion.dev/) or [GSAP](https://gsap.com/). Jake Archibald's [linear() easing generator](https://github.com/jakearchibald/linear-easing-generator) makes curves like these.

**Borrow from animation's twelve principles.** Disney's animators listed squash and stretch, anticipation, staging, straight-ahead and pose-to-pose action, follow-through and overlapping action, slow in and slow out, arcs, secondary action, timing, exaggeration, solid drawing and appeal ([twelve principles](https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation)). Five matter most in interfaces:

- **Slow in and slow out** is easing.
- **Staging** means one important movement at a time.
- **Follow-through** means children settling just after their parent, as a short stagger.
- **Arcs** make paths feel natural.
- **Timing** sets duration by distance and size.

Use exaggeration sparingly.

**Choreograph.** Things that belong together move together. A child moves with its parent, items in a list enter with a short offset between them, and only one thing leads at a time. Every animation should be interruptible: input never waits for motion to finish.

## Worked example: parallax and depth from tokens

```css
@keyframes parallax { to { transform: translateY(var(--travel)); } }
.back  { --travel: 220px; }
.mid   { --travel: 110px; }
.front { --travel: 0px; }
@media (prefers-reduced-motion: no-preference) {
  .layer { animation: parallax linear both; animation-timeline: scroll(root); animation-range: 0 520px; }
}

.scene { perspective: 800px; }
.card  { transform-style: preserve-3d; transform: rotateX(14deg) rotateY(-22deg); }
.card .chip  { transform: translateZ(40px); }
.card .title { transform: translateZ(70px); }
```

In Chrome, at half the scroll range, the back layer had moved 110 px, the middle 55 px and the front not at all. That's three speeds from tokens, with no script. The animation runs only when people haven't asked for reduced motion. Declare `animation-timeline` after the `animation` shorthand, because the shorthand resets it.

The card's chip and title lift off its surface. 3D flattens if an element has `overflow` other than visible, `opacity` below 1, a `filter`, `clip-path`, `mask-image` or `mix-blend-mode` ([`transform-style`](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-style)). `preserve-3d` isn't inherited, so set it on every layer between the scene and the moving parts.

## Monitor movement on screen

- **Animate only transform and opacity** where you can. They don't trigger layout, and other properties make the browser recalculate the page on every frame ([high-performance animations](https://web.dev/articles/animations-guide)). Use `scale()` instead of width and height, and `translate()` instead of top and left.
- **Cumulative Layout Shift (CLS)** measures unexpected movement: content jumping as the page loads or updates. Good is 0.1 or less, and poor is above 0.25. Shifts within 500 ms of a person's input don't count, and `transform` animations don't shift layout ([CLS](https://web.dev/articles/cls)).
- **Interaction to Next Paint (INP)** measures how quickly the screen responds to clicks, taps and keys. Good is 200 ms or less, and poor is above 500 ms. It adds up input delay, processing and the time to present the next frame ([INP](https://web.dev/articles/inp)).
- **Long Animation Frames** report frames delayed by more than 50 ms, along with the scripts responsible. They're available in Chrome and Edge, not Firefox or Safari ([Long Animation Frames API](https://developer.chrome.com/docs/web-platform/long-animation-frames)).
- **Measure real use.** The `web-vitals` library reports CLS and INP from visitors' browsers. Judge at the 75th percentile, separately for phones and desktops. In development, browser performance tools show dropped frames, paint flashing and layout-shift regions.

## Keep motion safe

- **Honour reduced motion.** [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), widely supported since January 2020, tells you someone has asked for less movement. Reduced doesn't mean nothing: replace travel, zoom and parallax with a fade, and keep colour and opacity changes.
- **Know the triggers.** Val Head lists movement across large distances, layers moving at different speeds or against the scroll (exaggerated parallax and scroll-jacking), and 3D zooms. In contrast, “animation that involves only non-moving properties, like opacity, color, and blurs, are unlikely to be problematic” ([Designing Safer Web Animation](https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/)). Apple warns against sustained oscillation, especially around 0.2 Hz.
- **Meet WCAG:**
  - motion that starts by itself and lasts more than five seconds needs a pause, stop or hide control ([2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), level A);
  - nothing may flash more than three times a second ([2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html), level A);
  - motion triggered by interaction can be turned off unless it's essential ([2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), level AAA). Its notes say vestibular reactions “include dizziness, nausea and headaches”, and that parallax is usually not essential.
- **Never hide content waiting for motion.** If content starts invisible until a script reveals it, a slow or failed script leaves the page blank. Hide content only after the motion script has run.

## Tools

| Job | Tools |
| --- | --- |
| **Shape curves** | [cubic-bezier.com](https://cubic-bezier.com/) (Lea Verou), [easings.net](https://easings.net/), the [linear() easing generator](https://github.com/jakearchibald/linear-easing-generator) for springs and bounces |
| **Animate in code** | The browser's own [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) (widely supported), [Motion](https://motion.dev/) (MIT), [Anime.js](https://animejs.com/) (MIT) |
| **Scroll and timelines** | [GSAP](https://gsap.com/): free on any website or app, its plugins included, under its own [standard licence](https://gsap.com/standard-license), which isn't open source and doesn't allow use inside no-code visual animation tools that compete with Webflow. [Theatre.js](https://github.com/theatre-js/theatre) (Apache 2.0) has had no releases since 2024. |
| **Animated illustration** | [Lottie](https://github.com/airbnb/lottie-web) and [dotLottie](https://github.com/LottieFiles/dotlottie-web) (MIT), [Rive](https://rive.app/) (runtime MIT) |
| **3D** | [Three.js](https://threejs.org/) (MIT) |
| **Measure** | The `web-vitals` library, browser performance panels, the Long Animation Frames API |

## Learn from these

- **Systems:** [IBM Carbon motion](https://carbondesignsystem.com/elements/motion/overview/), [Material motion](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md), [Fluent 2 motion](https://fluent2.microsoft.design/motion) and [Apple motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- **Research:** NN/g on [animation duration](https://www.nngroup.com/articles/animation-duration/) and the [role of animation](https://www.nngroup.com/articles/animation-purpose-ux/)
- **Craft:** the [twelve principles of animation](https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation), Josh Comeau on [springs](https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/), and Val Head on [safer web animation](https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/)

**Prompt for a coding assistant**

```text
Using MOTION.md, set up motion tokens for this project:
- Durations: instant, fast, moderate, slow and deliberate, within 100–500 ms for most.
- Easings: standard, entering, exiting and emphasized.
- Two springs, generated as linear() curves with their durations.
- A reduced-motion version of every moving token.
Then add hover and press feedback, enter and exit transitions for dialogs and menus, one
scroll-driven reveal that never hides content before it runs, and, only where it helps the
story, one parallax section. Animate only transform and opacity. Check that everything stops or
fades under prefers-reduced-motion, and report CLS and INP from a test run. Don't change the
token files until I agree.
```

## In the token files

- **Durations:** DTCG has a `duration` type, a number with a unit of `ms` or `s`. Name durations by job (fast, moderate, slow) rather than by number.
- **Easings:** `cubicBezier` takes four numbers, `[x1, y1, x2, y2]`, with the x values between 0 and 1.
- **Transitions:** the `transition` composite bundles a duration, a delay and a timing function.
- **Springs:** the format has no spring type. Store damping and stiffness as an extension, and let the build generate the `linear()` curve and its duration, as in the example above.
- **Distances and depth:** travel for reveals and each parallax layer, staggers, and perspective.
- **Reduced motion as a context:** build a reduced version of every moving token, with no travel and fades in place of movement, rather than patching components one by one.

## Lessons from building a kit

- **Build the reduced-motion context from every moving token** automatically, so nothing new can move in it by accident.
- **Make motion opt-in on a page, and keep content visible until the motion script runs.** An earlier version hid content up front, and a failed script would have left pages blank.
- **Export durations, easings and springs for motion tools** such as After Effects and Lottie, so video and web move alike.
- **Keep brand moments separate** (an animated mark, a loader, a cursor), and mark them pending until the brand owner approves.
- **Give slides their own transitions and builds.** Presentation software has different controls from the web.
