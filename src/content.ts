/** All of the words live here, so they can be edited without touching the design. */

/** `{ hand }` is set in handwriting. */
export type Segment = string | { hand: string }
export type Paragraph = Segment[] | string

export type CharacterName = 'mochi' | 'maple' | 'ren' | 'kuro'

export const characters: Record<CharacterName, { name: string; tap: string }> = {
  mochi: { name: 'Mochi', tap: 'Psst! A little understanding goes a long way.' },
  maple: { name: 'Maple', tap: 'Some connections grow in unexpected ways.' },
  ren: { name: 'Ren', tap: 'Even the strongest need people they can count on.' },
  kuro: { name: 'Kuro', tap: 'Don’t make me say it twice. Just communicate!' },
}

export const opening = {
  eyebrow: 'Hey, you.',
  title: 'Before you decide what this chapter means...',
  subtitle: 'I wanted you to read something.',
  button: 'Open this little story',
  mochi: 'Psst! Someone has something to say.',
}

export const start = {
  eyebrow: 'Chapter one',
  title: 'Funny how some stories begin.',
  paragraphs: [
    'We met without knowing what this would become.',
    'What started as a random connection slowly turned into conversations, familiar habits, shared plans and a place in each other’s everyday lives.',
    'Somewhere between all the conversations, the laughter, the disagreements and the things we planned to build, you became someone I genuinely didn’t want to lose.',
    'We didn’t have a perfectly written story. We were figuring things out as we went.',
    [{ hand: 'But it was ours, in its own way.' }],
  ] as Paragraph[],
  button: 'Turn the page',
}

export const plans = {
  eyebrow: 'Chapter two',
  title: 'We were building more than businesses.',
  paragraphs: [
    'Firefox was never just another project in my mind.',
    'It represented ideas, ambition, possibilities and the excitement of building something together.',
    'I loved the thought of having someone with whom I could share both the difficult days and the little victories.',
    'And somewhere along the way, the person I was building plans with became someone I cared about far beyond those plans.',
    [{ hand: 'Some connections become important before we even realise how much they mean to us.' }],
  ] as Paragraph[],
  milestones: ['Ideas', 'Creativity', 'Shared ambitions'],
  ren: 'Big dreams require a little teamwork!',
}

export const stubborn = {
  eyebrow: 'Chapter three',
  title: 'Well, we aren’t exactly easy characters.',
  paragraphs: [
    'Sometimes I overthink.',
    'Sometimes you have your own way of looking at things.',
    'Sometimes we both get stubborn.',
    'And sometimes a simple conversation becomes much more complicated than it needed to be.',
    'But perhaps that’s the thing about getting to know someone. You discover their wonderful sides, their difficult sides and all the little things in between.',
  ] as Paragraph[],
  kuro: 'Hmph! Both of you are too stubborn sometimes.',
  agree: 'Kuro has a point',
  agreed: 'Finally! Someone understands.',
  mochi: 'Psst... just talk!',
}

export const apology = {
  eyebrow: 'Chapter four',
  title: 'Some things could have been handled better.',
  paragraphs: [
    'I know I overthink sometimes.',
    'Sometimes I let my worries speak before giving a situation the chance to explain itself.',
    'Maybe I should have asked more questions instead of allowing my assumptions to take over.',
    [{ hand: 'And for the part where I hurt you, I’m genuinely sorry.' }],
    'I never wanted a misunderstanding to turn into distance between us.',
    'My questions didn’t come from wanting to make your life difficult. They came from caring about something that had become important to me.',
    'I don’t want us to become two people who stop communicating because one conversation went wrong.',
    [{ hand: 'I’d rather we learn how to understand each other better.' }],
  ] as Paragraph[],
}

export const memories = {
  eyebrow: 'Chapter five',
  title: 'Some things still matter.',
  hint: 'Tap a card to turn it over.',
  cards: [
    {
      title: 'The beginning',
      front: 'A reminder of how unexpectedly we met.',
      back: 'A random connection. Neither of us needed to know where it would lead for it to count.',
    },
    {
      title: 'The conversations',
      front: 'All the little conversations that became part of everyday life.',
      back: 'Not every conversation has to be big to become one you’re glad to have.',
    },
    {
      title: 'The ambitions',
      front: 'The ideas and dreams we started building together.',
      back: 'Ideas feel different when there is someone to build them with.',
    },
    {
      title: 'The little things',
      front: 'The jokes, familiar habits, flowers and thoughtful gestures.',
      back: 'Small things have a quiet way of becoming the special ones.',
    },
    {
      title: 'The feelings',
      front: 'The connection that gradually became more meaningful.',
      back: 'It wasn’t planned. It grew, a little at a time.',
    },
    {
      title: 'The understanding',
      front: 'The importance of being able to talk even when things get difficult.',
      back: 'We don’t have to be perfect at understanding each other. We just have to be willing to try.',
    },
  ],
}

export const powerUp = {
  eyebrow: 'Chapter six',
  title: 'Power up our communication.',
  button: 'Charge up',
  charging: 'Charging…',
  first: 'Even the strongest warriors need teamwork.',
  second: 'And even the closest people need honest conversations.',
}

export const matters = {
  eyebrow: 'Chapter seven · No guessing. No keeping score.',
  title: 'What matters now.',
  paragraphs: [
    'I don’t want a connection where either of us has to keep proving who cares more.',
    'I don’t want us to measure every mistake or turn every disagreement into a reason to walk away.',
    'I’d rather have honest conversations, even when they’re uncomfortable.',
    'I’d rather understand you than assume things about you.',
    'And I’d hope for the same in return.',
    'I don’t expect perfection from you. I don’t think you should expect it from me either.',
    'I just want honesty, consideration and the willingness to understand each other.',
  ] as Paragraph[],
  statements: ['Listen before assuming.', 'Talk instead of withdrawing.', 'Understand instead of keeping score.'],
  creed: 'We don’t have to be perfect at understanding each other. We just have to be willing to try.',
  sign: 'Communication is super effective!',
}

export const mainLetter = {
  eyebrow: 'A letter',
  title: 'Something I want you to know',
  paragraphs: [
    'There’s something I want you to know.',
    'You became important to me in ways I never planned.',
    'I don’t regret meeting you, the conversations we’ve had, the things we’ve built or the feelings that grew between us.',
    'I know things aren’t always easy with us. We have our own ways of thinking, our own fears and sometimes our own stubbornness.',
    'But I don’t want us to confuse having a difficult time with having nothing worth holding on to.',
    'I am sorry for my part in what happened.',
    'I’m not asking you to forget anything, nor am I asking you to pretend everything is fine.',
    'I just hope we can give ourselves the chance to talk, understand and decide what we want without anger speaking for either of us.',
    'I don’t want to force an outcome. I just don’t want something meaningful to be left behind without an honest conversation.',
    'Whatever happens, I want what we shared to be treated with honesty and respect.',
  ],
}

export const surprise = {
  trigger: 'A hidden gift',
  lines: [
    'Some things aren’t easy to put into words.',
    'But this little surprise is one way of saying that you matter.',
  ],
  button: 'Keep exploring',
}

export const finale = {
  title: 'Some chapters deserve a conversation before an ending.',
  support: 'I’ve said my part. I’ll leave the rest to an honest conversation between us.',
  continued: 'To be continued...',
  ready: 'Whenever you’re ready.',
  button: 'Let’s talk',
  reply: 'No rush. Take your time.',
}

/**
 * "Let's talk" opens this WhatsApp chat. Country code and number, digits only.
 * Leave it empty to show only the reply, without opening anything.
 */
export const whatsappNumber = '923368055263'

export const footer = 'Made with a little thought, a lot of memories and genuine care.'
