// Open decisions: three to five candidates shown live on a topic page while a choice is open.
//
// The LLM writes them into the book as page.review = { question, options: [...] }. Each option can
// carry: name and note; values (the exact entry to record if it's chosen); roles and files (font
// families by job and their files in docs/assets/, for an audition); colours (hex values); image
// (a repository path) with alt; title and notes (words to compare). Choosing one hands it back to the
// LLM, which records it, moves the others to the page's tried list and removes the review.

// A pairing audition: every line labelled with its role and the family doing it, in the book's own words.
const AUDITION = [
  ['Eyebrow', 'eyebrow', 'utility', book => book('about')?.title, 'The Mend Club'],
  ['Heading 1', 'heading1', 'display', book => book('purpose')?.title, 'Bring it back to life on Saturday'],
  ['Lead', 'lead', 'body', book => book('mission')?.title, 'Neighbours fix lamps, bikes and jackets together, with tools and tea provided.'],
  ['Button', 'label', 'body', book => book('onramp')?.title, 'Book a repair'],
  ['Caption', 'caption', 'body', () => '', 'Saturday workshop, the community hall'],
  ['Heading 2', 'heading2', 'display', book => book('values')?.title, 'What we fix'],
  ['Body', 'body', 'body', book => book('about')?.notes, 'Bring the thing that stopped working. A volunteer sits with you, shows you how it opens, and stays until it works again or you know why it won’t.'],
  ['Quote', 'quote', 'display', book => book('value')?.title, '“I came in with a dead toaster and left knowing how it works.”'],
  ['Heading 3', 'heading3', 'display', () => '', 'Next session'],
  ['Panel text', 'small', 'body', book => book('positioning')?.title, 'Free to join. Tools, parts and tea are on the table.'],
  ['Date label', 'figures', 'utility', () => '', 'Sat 14 Mar · 10:00–13:00']
];
const letterFor = index => String.fromCharCode(65 + index);
const firstFamily = stack => String(stack || '').split(',')[0].trim().replace(/^["']|["']$/g, '');

function reviewPanel(topic, page) {
  const review = page?.review;
  const options = (Array.isArray(review?.options) ? review.options : []).slice(0, 5);
  if (!options.length) return null;
  const panel = el('section', '', 'review-panel');
  const heading = el('h4', 'Open decision' + (review.question ? ': ' + review.question : ''));
  heading.id = 'review-' + topic.id; panel.setAttribute('aria-labelledby', heading.id);
  const receipt = el('p', '', 'review-receipt'); receipt.setAttribute('role', 'status');
  panel.append(heading, el('p', 'These are candidates, not decisions yet. Compare them here, then choose one with your LLM.', 'review-hint'));
  const grid = el('div', '', 'review-options');
  options.forEach((option, index) => grid.append(reviewOption(topic, review, options, option, index, receipt)));
  panel.append(grid, receipt);
  return panel;
}

function reviewOption(topic, review, options, option, index, receipt) {
  const card = el('article', '', 'review-option');
  const letter = letterFor(index);
  const name = el('h5'); name.append(el('span', letter, 'review-letter'), ' ', option.name || 'Option ' + letter);
  card.append(name);
  if (option.note) card.append(el('p', option.note, 'review-note'));
  if (option.roles) card.append(audition(option));
  if (Array.isArray(option.colours) && option.colours.length) {
    const swatches = el('div', '', 'review-swatches');
    for (const colour of option.colours.filter(c => colourStudy.hex(c))) {
      const chip = el('span'); chip.append(el('i'), el('small', colour)); chip.querySelector('i').style.backgroundColor = colour;
      swatches.append(chip);
    }
    card.append(swatches);
  }
  if (safeImage(option.image)) { const image = el('img', '', 'review-image'); image.src = option.image; image.alt = option.alt || ''; card.append(image); }
  if (option.title) card.append(el('p', option.title, 'review-title'));
  if (option.notes) card.append(el('p', option.notes));
  const choose = el('button', 'Choose ' + letter);
  choose.type = 'button';
  choose.setAttribute('aria-label', 'Choose ' + letter + ': ' + (option.name || 'option ' + letter));
  choose.onclick = () => {
    const others = options.filter(o => o !== option).map(o => letterFor(options.indexOf(o)) + ', ' + (o.name || 'unnamed'));
    const values = option.values || (option.roles ? {roles: option.roles, ...(option.files?.display ? {font: option.files.display} : {})} : {});
    handToLLM(topic.id, receipt,
      'For "' + (review.question || 'the open decision') + '", I choose ' + letter + ', ' + (option.name || 'unnamed') + '.' +
      (others.length ? ' The others were ' + others.join('; ') + '.' : '') + ' Remove the open review once it is recorded.',
      values);
  };
  card.append(choose);
  return card;
}

function audition(option) {
  const lines = el('div', '', 'audition');
  const book = id => pageFor({id});
  for (const [label, style, role, from, fallback] of AUDITION) {
    const stack = option.roles[role] || option.roles.body || option.roles.display;
    const line = el('div', '', 'audition-line');
    line.append(el('small', label + ' · ' + role + ': ' + (firstFamily(stack) || 'not set'), 'review-label'));
    const sample = el(style === 'label' ? 'span' : 'p', from(book) || fallback, 'text-' + style + (style === 'label' ? ' audition-button' : ''));
    if (stack) sample.style.fontFamily = stack;
    if (style === 'quote') sample.style.fontStyle = 'italic';
    const file = option.files?.[role] || (!option.roles[role] && option.files?.body);
    if (typeof file === 'string' && /\.(woff2?|ttf|otf)$/i.test(file)) renderFont(sample, file);
    line.append(sample); lines.append(line);
  }
  return lines;
}
