/* ============================================================
   English File Advanced (4th Ed) — Workbook Homework (pp. 19–21)
   3A: Vocab 3c (p. 19), Grammar 5a–5d (pp. 19–20)
   3B: Vocab 1a–1c (p. 21)
   ============================================================ */

const HINTS = {
  // 3c — Phrases with get (particles)
  "3c_2": "Phrasal verb meaning <em>travel from place to place</em> (e.g. around a town or island).",
  "3c_3": "<code>get ___ with sth</code> = escape punishment or avoid getting caught for doing something wrong.",
  "3c_4": "<code>get ___ with sth</code> = fail to make enough progress and fall late on a schedule.",
  "3c_5": "<code>get ___ of doing sth</code> = avoid a duty or obligation, often by making an excuse.",
  "3c_6": "<code>get sb ___</code> = make someone feel depressed, sad, or discouraged.",
  "3c_7": "<code>get ___ sb/sth</code> = recover emotionally from a breakup, illness, or disappointment.",
  "3c_8": "<code>get ___ to sb</code> = succeed in making someone understand what you are saying.",
  "3c_9": "<code>get ___ (on sth)</code> = manage to live or survive financially with a limited income.",
  "3c_10": "<code>get ___ to sb</code> = reply or return someone's call/message later.",
  "3c_11": "<code>get ___ with sb</code> = start a romantic relationship with someone.",
  "3c_12": "<code>get ___ sth</code> = succeed in entering a profession, university, or field of work.",

  // 5a — Word order with get
  "5a_2": "Causative structure: <code>We're + getting + [object] + [past participle] + [time]</code>.",
  "5a_3": "Structure: <code>Ben + was lucky + [clause with passive get: didn't get + past participle] + [place]</code>.",
  "5a_4": "Future plan + causative: <code>I'm + going to + get + [object] + [past participle] + [time]</code>.",
  "5a_5": "Polite request + persuade structure: <code>Could + you + get + [person] + to + [infinitive]</code>?",
  "5a_6": "Structure: <code>I + love it + when + [subject] + start + getting + [comparative]</code>.",
  "5a_7": "Structure: <code>We + need to + get + [person] + to + [verb phrase]</code>.",
  "5a_8": "Passive <em>get</em> for an unfortunate event: <code>My + [noun] + got + [past participle] + [prepositional phrase]</code>.",

  // 5b — Conversations with get
  "5b_2": "Use <code>get + [person] + to + infinitive</code> (meaning persuade/ask someone to do something).",
  "5b_3": "Remember: <code>get used to</code> is followed by <code>-ing</code> (gerund), not the bare infinitive.",
  "5b_4": "<em>It's</em> here = <em>It has</em>. Use Present Perfect (<code>got</code> or <code>been getting</code>) + comparative for a gradual change.",
  "5b_5": "Causative <em>get</em> in Present Continuous for a planned arrangement: <code>We're getting + [object] + [past participle]</code>.",
  "5b_6": "Use <code>get + [person] + to + infinitive</code> (meaning manage to persuade them).",
  "5b_7": "Informal passive with modal <em>might</em>: <code>might + get + [past participle]</code>.",
  "5b_8": "Suggestion with <em>could</em>: <code>could + get + [person] + to + infinitive</code>.",
  "5b_9": "Informal passive in Past Simple (<em>in the last match</em>): <code>got + [past participle]</code>.",
  "5b_10": "Ongoing change right now: Present Continuous <code>it's + getting + [comparative]</code>.",

  // 5c — Questions with get
  "5c_2": "Past Simple (<em>When was the last time...</em>) + causative <code>get + [object] + serviced</code>.",
  "5c_3": "After <em>take you to</em>, use bare infinitive <code>get</code> + the adjective for preparing yourself to go out.",
  "5c_4": "Present Simple question (<em>normally</em>): auxiliary <code>do</code> + <code>get + to + infinitive</code> (from the list).",
  "5c_5": "Life experience question (<em>ever</em>): Present Perfect <code>Have you ever + [past participle of get] + [word from list]</code>.",
  "5c_6": "Present Simple habit (<em>usually</em>): auxiliary <code>do</code> + phrase with <em>get</em> meaning <em>throw away / dispose of</em>.",
  "5c_7": "3rd person singular (<em>anyone... who</em>) in Present Simple + idiom with <em>get</em> meaning <em>annoys you</em>.",
  "5c_8": "Present Simple habit (<em>usually</em>): auxiliary <code>do</code> + phrasal verb meaning <em>travel from place to place</em>.",
  "5c_9": "After <em>don't</em>, use bare infinitive <code>get</code> + phrase meaning <em>understand something funny</em>.",
  "5c_10": "Present Simple with <em>it</em>: auxiliary <code>does</code> + <code>get</code> + adjective for nightfall.",

  // 1a — 3B Conflict and warfare (word bank)
  "1a_2": "People who are forced to flee their country because of war, violence, or persecution.",
  "1a_3": "Ordinary people who are not members of the armed forces or police.",
  "1a_4": "A senior officer in charge of a military organization or unit (singular).",
  "1a_5": "Collocation: <code>the armed ___</code> = a country's military (army, navy, and air force).",
  "1a_6": "Plural noun used for large groups of soldiers deployed in an area.",
  "1a_7": "People who are killed or injured in a war, battle, or accident.",
  "1a_8": "People who remain alive after an accident, disaster, or attack.",
  "1a_9": "Shooters who fire at targets from a hidden position at long range.",
  "1a_10": "A country (singular) that has agreed to support and help another country in a war.",

  // 1b — 3B Conflict and warfare (letter clues)
  "1b_2": "Noun (5 letters): a military operation where an army surrounds a castle or city to cut off supplies.",
  "1b_3": "Verb (9 letters): to remove a leader or government from power by force.",
  "1b_4": "Noun (9 letters): a temporary agreement to stop fighting so peace talks or medical aid can happen.",
  "1b_5": "Verb (5 letters): to fire heavy explosive artillery at a city or area.",
  "1b_6": "Noun (6 letters): a formal written agreement between countries to end a war or guarantee peace.",
  "1b_7": "Two capitalized words (5 + 3 letters): a war fought between groups of citizens within the same country.",
  "1b_8": "Verb (4 letters): to steal goods from shops or buildings during a war, riot, or disaster.",
  "1b_9": "Noun (10 letters): a sudden, complete overthrow of a political system (like France in 1789).",
  "1b_10": "Verb (7 letters): to put someone to death as a legal or political punishment.",
  "1b_11": "Noun (4 letters, from French): a sudden, illegal seizure of government power, often by the military.",

  // 1c — 3B Conflict and warfare (verbs & metaphorical sense)
  "1c_2": "Verb meaning <em>beat / overcome</em>. (a) is active Past Simple (a code beating people = metaphorical), (b) is passive Past Simple (<em>by William...</em>).",
  "1c_3": "Verb meaning <em>give up / hand over</em>. Both follow <em>forced to</em> (infinitive). Which one is literal warfare vs. handing over belongings?",
  "1c_4": "Verb meaning <em>take prisoner</em> (literal) or <em>attract attention</em> (metaphorical). Watch the tenses: <em>Lately</em> → Present Perfect; <em>yesterday</em> → Past Simple.",
  "1c_5": "Phrasal verb meaning <em>start suddenly</em> (wars, fires, arguments). Both are Past Simple. Which one is NOT a literal war?",
  "1c_6": "Verb meaning <em>set free</em> (literal) or <em>make information public</em> (metaphorical). (a) passive Past Simple; (b) Present Perfect with <em>just</em>.",
  "1c_7": "Phrasal verb meaning <em>destroy with explosives</em> (literal) or <em>suddenly become a big scandal/argument</em> (metaphorical). Note <em>recently</em> in (b).",
  "1c_8": "Verb meaning <em>officially announce</em> (state of emergency = literal political/war term) vs. <em>state firmly in personal life</em> (metaphorical).",

  // 3B 2a — Pronunciation: stress in word families
  "2a_3": "Say both aloud: sur-<strong>VIVE</strong> vs. sur-<strong>VI</strong>-vor. Does the main stress stay on the 2nd syllable?",
  "2a_4": "Words ending in <code>-tion</code> always stress the syllable right before <code>-tion</code> (ex-e-<strong>CU</strong>-tion). Compare with <strong>EX</strong>-e-cute.",
  "2a_5": "Compare co-<strong>MMAN</strong>-der and co-<strong>MMAN</strong>-ding. Adding <code>-ing</code> rarely shifts word stress.",
  "2a_6": "Words ending in <code>-ic</code> almost always stress the syllable right before <code>-ic</code> (his-<strong>TO</strong>-ric). Compare with <strong>HIS</strong>-to-ry.",
  "2a_7": "Compare <strong>CAP</strong>-tive and <strong>CAP</strong>-ture. Both are two-syllable words stressed at the start.",
  "2a_8": "Compare be-<strong>SIEGE</strong> and be-<strong>SIEGED</strong>. Adding <code>-d/-ed</code> does not change the stressed syllable.",
  "2a_9": "Compare <strong>VIC</strong>-tor (1st syllable) with vic-<strong>TO</strong>-ri-ous (2nd syllable, right before <code>-ious</code>).",
  "2a_10": "Compare re-vo-<strong>LU</strong>-tion and re-vo-<strong>LU</strong>-tion-ary (in British English, both keep main stress on the 3rd syllable).",

  // 3B 3 — Language in context: history brought to life
  "3_2": "Word from the list related to designing/planning: in (a) it means <em>secretly arranging</em> (verb, -ing); in (b) it's a university subject (noun).",
  "3_3": "Word from the list with two meanings: in (a) <em>follow someone in a royal/official position</em>; in (b) <em>achieve a goal</em>. Notice the grammar after <em>will</em> and <em>Did you</em>!",
  "3_4": "Word from the list meaning someone who works for a state or household. Look at the article <em>a</em> before both blanks.",
  "3_5": "Word from the list: in (a) <em>mixing a drink with a spoon</em> (verb after <em>went on</em>); in (b) <em>emotionally moving / exciting</em> (adjective before <em>performance</em>).",

  // 3B 4a — Discourse markers (2): circle the correct option
  "4a_2": "The second sentence explains/clarifies what was just said (<em>€800 would only just cover my rent</em>). Which marker introduces an explanation?",
  "4a_3": "The speaker is adding a second, extra reason for not cooking tonight.",
  "4a_4": "Maths is <em>by far my best subject</em>, so the choice of degree is clear and unsurprising.",
  "4a_5": "The speaker is summarizing after considering everything (<em>I've read all the applications</em>).",
  "4a_6": "The speaker is giving a strong justification/reminder (<em>she's been doing the same job for over five years</em>).",
  "4a_7": "The speaker is returning to an earlier topic after being interrupted.",
  "4a_8": "Introduces the negative consequence of NOT taking a jacket.",

  // 3B 4b — Discourse markers (2): conversations
  "4b_2": "Phrase: <code>In other ___</code> = saying the same thing more simply/directly.",
  "4b_3": "Formal phrase: <code>As ___</code> = concerning / regarding (starts with <code>r</code>).",
  "4b_4": "Phrase: <code>As a ___ of fact</code> = actually / to tell the truth (starts with <code>m</code>).",
  "4b_5": "Phrase: <code>On the ___</code> = generally / considering everything (starts with <code>wh</code>).",
  "4b_6": "Phrase: <code>By the ___</code> = used to introduce a new/unrelated topic (starts with <code>w</code>).",
  "4b_7": "Phrase: <code>That's to ___</code> = in other words / specifically (starts with <code>s</code>).",
  "4b_8": "Phrase: <code>In any ___</code> = anyway / regardless of that (starts with <code>c</code>).",
  "4b_9": "Phrase: <code>on the other ___</code> = introducing a contrasting point (starts with <code>h</code>).",
  "4b_10": "Phrase: <code>at ___</code> = introducing a positive side of a bad situation (starts with <code>l</code>).",

  // 3B 4c — Discourse markers (2): complete the sentences
  "4c_1": "<em>After all</em> introduces a strong reason or reminder (e.g. <em>...history often repeats itself / we can learn from previous mistakes</em>).",
  "4c_2": "<em>all in all</em> summarizes your overall choice (e.g. <em>...I find the Renaissance the most fascinating</em>).",
  "4c_3": "<em>At least</em> highlights a small positive aspect (e.g. <em>...international organizations are trying to negotiate peace</em>).",
  "4c_4": "<em>As a matter of fact</em> adds a surprising or specific detail (e.g. <em>...I don't really enjoy historical films / I just watched Gladiator last night</em>).",
  "4c_5": "<em>Basically</em> gives the main, simple truth (e.g. <em>...I only remember a few famous dates and kings</em>).",
  "4c_6": "<em>Actually</em> introduces a real or slightly unexpected answer (e.g. <em>...I'd love to meet Leonardo da Vinci</em>).",
  "4c_7": "<em>As far as ... are concerned</em> expresses your personal opinion on that topic (e.g. <em>...I think they should focus mainly on peacekeeping and disaster relief</em>).",
  "4c_8": "<em>on the other hand</em> introduces a contrasting disadvantage (e.g. <em>...tickets are expensive and watching at home is much more comfortable</em>)."
};

const DATA = {
  vocab3c: {
    id: "vocab3c",
    title: "3c · Complete the sentences with a particle.",
    subtitle: "3A Vocabulary: phrases with get (Workbook p. 19)",
    items: [
      {
        num: 1,
        example: true,
        before: "Stop chatting to your friends and <strong>get</strong> ",
        exampleAns: "on",
        after: " <strong>with</strong> your homework!"
      },
      {
        num: 2,
        before: "It's a tiny island, so you can hire bikes to <strong>get</strong> ",
        after: ".",
        answers: ["around", "about"]
      },
      {
        num: 3,
        before: "We <strong>got</strong> ",
        after: " <strong>with</strong> not doing the homework because the teacher forgot to take it in!",
        answers: ["away"]
      },
      {
        num: 4,
        before: "They've <strong>got</strong> really ",
        after: " with the project, so they'll have to work late until they finish it.",
        answers: ["behind"]
      },
      {
        num: 5,
        before: "Ryan is trying to <strong>get</strong> ",
        after: " <strong>of</strong> spending the weekend with his in-laws by saying he's got too much work.",
        answers: ["out"]
      },
      {
        num: 6,
        before: "My gran has stopped reading all the bad news in the paper because she says it <strong>gets her</strong> ",
        after: ".",
        answers: ["down"]
      },
      {
        num: 7,
        before: "My sister has finally <strong>got</strong> ",
        after: " her ex-boyfriend and started socializing again.",
        answers: ["over"]
      },
      {
        num: 8,
        before: "I've tried to explain to my girlfriend exactly how I feel, but I can't <strong>get</strong> ",
        after: " to her.",
        answers: ["through"]
      },
      {
        num: 9,
        before: "Luc can't <strong>get</strong> ",
        after: " on what he earns, so he's looking for some extra work.",
        answers: ["by"]
      },
      {
        num: 10,
        before: "I need to talk to you urgently. Can you <strong>get</strong> ",
        after: " to me as soon as you've heard this message?",
        answers: ["back"]
      },
      {
        num: 11,
        before: "Nicola <strong>got</strong> ",
        after: " with David when they were on a safari in Botswana, and they got married five years later.",
        answers: ["together"]
      },
      {
        num: 12,
        before: "Emma is studying economics in the hope of <strong>getting</strong> ",
        after: " accountancy.",
        answers: ["into"]
      }
    ]
  },

  grammar5a: {
    id: "grammar5a",
    title: "5a · Order the words to complete the sentences.",
    subtitle: "3A Grammar: get (Workbook p. 19) — Click the words in order to build each sentence.",
    items: [
      {
        num: 1,
        example: true,
        words: ["from", "got", "my", "cousin", "just", "message", "a"],
        prefix: "I've",
        exampleAns: "just got a message from my cousin",
        suffix: "."
      },
      {
        num: 2,
        words: ["our", "delivered", "new", "getting", "today", "sofa"],
        prefix: "We're",
        suffix: ".",
        answers: ["getting our new sofa delivered today"]
      },
      {
        num: 3,
        words: ["lucky", "hurt", "he", "in", "was", "get", "crash", "didn't", "the"],
        prefix: "Ben",
        suffix: ".",
        answers: ["was lucky he didn't get hurt in the crash"]
      },
      {
        num: 4,
        words: ["eyes", "to", "tested", "going", "my", "later", "get"],
        prefix: "I'm",
        suffix: ".",
        answers: ["going to get my eyes tested later"]
      },
      {
        num: 5,
        words: ["back", "get", "you", "to", "call", "Debbie", "me"],
        prefix: "Could",
        suffix: "?",
        answers: ["you get Debbie to call me back"]
      },
      {
        num: 6,
        words: ["love", "the", "start", "getting", "it", "days", "longer", "when"],
        prefix: "I",
        suffix: ".",
        answers: ["love it when the days start getting longer"]
      },
      {
        num: 7,
        words: ["to", "heating", "to", "get", "look", "at", "need", "someone", "our"],
        prefix: "We",
        suffix: ".",
        answers: ["need to get someone to look at our heating"]
      },
      {
        num: 8,
        words: ["house", "got", "outside", "my", "car", "from", "stolen"],
        prefix: "My",
        suffix: ".",
        answers: ["car got stolen from outside my house"]
      }
    ]
  },

  grammar5b: {
    id: "grammar5b",
    title: "5b · Complete the conversations with the correct form of get and the word in brackets.",
    subtitle: "3A Grammar: get (Workbook p. 20)",
    items: [
      {
        num: 1,
        example: true,
        a: "How did you miss the train?",
        bBefore: "There was a massive queue for tickets when we ",
        exampleAns: "got to the station",
        bAfter: ".",
        cue: "(station)"
      },
      {
        num: 2,
        a: "Will you help me put away the shopping?",
        bBefore: "Sorry, I'm busy. Can't you ",
        bAfter: "?",
        cue: "(someone else / help)",
        answers: ["get someone else to help", "get someone else to help you"]
      },
      {
        num: 3,
        a: "Why are you so tired all the time?",
        bBefore: "I can't ",
        bAfter: " so early.",
        cue: "(used / get up)",
        answers: ["get used to getting up"]
      },
      {
        num: 4,
        a: "What's public transport like where you live?",
        bBefore: "Not bad. It's ",
        bAfter: " in recent years.",
        cue: "(better)",
        answers: ["got better", "been getting better", "gotten better"]
      },
      {
        num: 5,
        a: "Why are you staying at your parents' next week?",
        bBefore: "We're ",
        bAfter: ".",
        cue: "(new flooring / install)",
        answers: ["getting new flooring installed"]
      },
      {
        num: 6,
        a: "Why are you so fed up?",
        bBefore: "I can't ",
        bAfter: " their dinner.",
        cue: "(the children / eat)",
        answers: ["get the children to eat"]
      },
      {
        num: 7,
        a: "Aren't you pleased about your promotion?",
        bBefore: "Not really – I might ",
        bAfter: " to London.",
        cue: "(sent)",
        answers: ["get sent"]
      },
      {
        num: 8,
        a: "How am I going to get to the airport?",
        bBefore: "You could ",
        bAfter: " you.",
        cue: "(Jack / take)",
        answers: ["get Jack to take"]
      },
      {
        num: 9,
        a: "Why isn't Harry on the team today?",
        bBefore: "He ",
        bAfter: " in the last match.",
        cue: "(injured)",
        answers: ["got injured"]
      },
      {
        num: 10,
        a: "Is your ankle still painful?",
        bBefore: "Yes, it's ",
        bAfter: ". I don't think I can go any further.",
        cue: "(worse)",
        answers: ["getting worse"]
      }
    ]
  },

  grammar5c: {
    id: "grammar5c",
    title: "5c · Complete the questions with the correct form of get and a word or phrase from the list.",
    subtitle: "3A Grammar: get (Workbook p. 20)",
    wordBank: [
      { text: "a joke", example: false },
      { text: "around", example: false },
      { text: "a taxi", example: true },
      { text: "caught", example: false },
      { text: "dark", example: false },
      { text: "on your nerves", example: false },
      { text: "ready", example: false },
      { text: "rid of", example: false },
      { text: "to fix", example: false },
      { text: "your car", example: false }
    ],
    items: [
      {
        num: 1,
        example: true,
        parts: ["How often ", { ex: "do" }, " you ", { ex: "get a taxi" }, "?"]
      },
      {
        num: 2,
        parts: [
          "When was the last time you ",
          { id: "5c_2_0", size: "md", answers: ["got your car"] },
          " serviced?"
        ]
      },
      {
        num: 3,
        parts: [
          "How long does it take you to ",
          { id: "5c_3_0", size: "md", answers: ["get ready"] },
          " on special occasions?"
        ]
      },
      {
        num: 4,
        parts: [
          "Who ",
          { id: "5c_4_0", size: "sm", answers: ["do"] },
          " you normally ",
          { id: "5c_4_1", size: "md", answers: ["get to fix"] },
          " your computer?"
        ]
      },
      {
        num: 5,
        parts: [
          "",
          { id: "5c_5_0", size: "sm", answers: ["Have", "Did"] },
          " you ever ",
          { id: "5c_5_1", size: "md", answers: ["got caught", "gotten caught", "get caught"] },
          " speeding? How fast were you going?"
        ]
      },
      {
        num: 6,
        parts: [
          "How ",
          { id: "5c_6_0", size: "sm", answers: ["do"] },
          " you usually ",
          { id: "5c_6_1", size: "md", answers: ["get rid of"] },
          " old clothes?"
        ]
      },
      {
        num: 7,
        parts: [
          "Is there anyone in your family who ",
          { id: "5c_7_0", size: "lg", answers: ["gets on your nerves"] },
          " a bit? Who and why?"
        ]
      },
      {
        num: 8,
        parts: [
          "How ",
          { id: "5c_8_0", size: "sm", answers: ["do"] },
          " you usually ",
          { id: "5c_8_1", size: "md", answers: ["get around"] },
          " in your town / city?"
        ]
      },
      {
        num: 9,
        parts: [
          "What do you usually do if you don't ",
          { id: "5c_9_0", size: "md", answers: ["get a joke"] },
          " and everyone else is laughing? Why?"
        ]
      },
      {
        num: 10,
        parts: [
          "What time ",
          { id: "5c_10_0", size: "sm", answers: ["does"] },
          " it ",
          { id: "5c_10_1", size: "md", answers: ["get dark"] },
          " in the winter where you live?"
        ]
      }
    ]
  },

  grammar5d: {
    id: "grammar5d",
    title: "5d · Answer six of the questions in c about you.",
    subtitle: "3A Grammar: personal response (Workbook p. 20) — Your answers save automatically.",
    example: "I get a taxi late at night if I've missed the last train – probably about twice a year.",
    questionOptions: [
      "Q1: How often do you get a taxi?",
      "Q2: When was the last time you got your car serviced?",
      "Q3: How long does it take you to get ready on special occasions?",
      "Q4: Who do you normally get to fix your computer?",
      "Q5: Have you ever got caught speeding?",
      "Q6: How do you usually get rid of old clothes?",
      "Q7: Is there anyone in your family who gets on your nerves a bit?",
      "Q8: How do you usually get around in your town / city?",
      "Q9: What do you usually do if you don't get a joke?",
      "Q10: What time does it get dark in the winter where you live?"
    ]
  },

  vocab1a: {
    id: "vocab1a",
    title: "1a · Complete the sentences with a word from the list.",
    subtitle: "3B Vocabulary: conflict and warfare (Workbook p. 21)",
    wordBank: [
      { text: "ally", example: false },
      { text: "casualties", example: false },
      { text: "civilians", example: false },
      { text: "commander", example: false },
      { text: "forces", example: false },
      { text: "refugees", example: false },
      { text: "snipers", example: false },
      { text: "survivors", example: false },
      { text: "troops", example: false },
      { text: "the wounded", example: true }
    ],
    items: [
      {
        num: 1,
        example: true,
        before: "Ambulances took ",
        exampleAns: "the wounded",
        after: " to nearby hospitals to be treated for their injuries."
      },
      {
        num: 2,
        before: "Forced to leave their homes, thousands of ",
        after: " have crossed the border and are now living in camps in neighbouring countries.",
        answers: ["refugees"]
      },
      {
        num: 3,
        before: "The bomb killed three ",
        after: "; a waiter and two customers in the restaurant.",
        answers: ["civilians"]
      },
      {
        num: 4,
        before: "The new ",
        after: " of the air force will be meeting the President later today.",
        answers: ["commander"]
      },
      {
        num: 5,
        before: "You have to be physically fit if you want to join the armed ",
        after: ".",
        answers: ["forces"]
      },
      {
        num: 6,
        before: "The government has announced the withdrawal of 10,000 ",
        after: " in the area.",
        answers: ["troops"]
      },
      {
        num: 7,
        before: "There were several ",
        after: " in the fighting: we think five people were killed.",
        answers: ["casualties"]
      },
      {
        num: 8,
        before: "There were no ",
        after: " of the plane crash; the passengers and crew all died in the accident.",
        answers: ["survivors"]
      },
      {
        num: 9,
        before: "Several people were shot by isolated ",
        after: " hiding in the hills.",
        answers: ["snipers"]
      },
      {
        num: 10,
        before: "Britain's closest ",
        after: " during the First World War was France.",
        answers: ["ally"]
      }
    ]
  },

  vocab1b: {
    id: "vocab1b",
    title: "1b · Complete the sentences.",
    subtitle: "3B Vocabulary: conflict and warfare (Workbook p. 21) — Type the full word matching the letter clue.",
    items: [
      {
        num: 1,
        example: true,
        before: "The government used force to put down the ",
        pattern: "r e b _ _ _ _ _ _",
        exampleAns: "rebellion",
        after: "."
      },
      {
        num: 2,
        before: "The ",
        pattern: "s _ _ g _",
        after: " lasted until food ran out and the people in the castle eventually surrendered.",
        answers: ["siege"]
      },
      {
        num: 3,
        before: "The ultimate aim of the rebels is to ",
        pattern: "o v _ _ t _ _ _ _",
        after: " the government.",
        answers: ["overthrow"]
      },
      {
        num: 4,
        before: "The two armies agreed to a ",
        pattern: "c _ _ s _ f _ _ _",
        after: " to give medics a chance to tend to the wounded.",
        answers: ["ceasefire"]
      },
      {
        num: 5,
        before: "The inhabitants were able to leave before the rebels began to ",
        pattern: "s h _ _ _",
        after: " the city.",
        answers: ["shell"]
      },
      {
        num: 6,
        before: "The two sides signed a ",
        pattern: "t r _ _ _ _",
        after: " that would guarantee peace in the future.",
        answers: ["treaty"]
      },
      {
        num: 7,
        before: "Brothers fought against brothers during the American ",
        pattern: "C _ _ _ _  W _ _",
        after: ", which broke out between the North and the South in 1861.",
        answers: ["Civil War"]
      },
      {
        num: 8,
        before: "Civilians have begun to ",
        pattern: "l _ _ _",
        after: " shops in their search for food.",
        answers: ["loot"]
      },
      {
        num: 9,
        before: "The ",
        pattern: "r e v _ _ _ _ _ _ _",
        after: " in France in 1789 changed the country from a monarchy to a republic.",
        answers: ["revolution"]
      },
      {
        num: 10,
        before: "They planned to ",
        pattern: "e x _ _ _ _ _",
        after: " the old dictator for his war crimes as soon as he was deposed.",
        answers: ["execute"]
      },
      {
        num: 11,
        before: "The army generals attempted to seize power in a ",
        pattern: "c _ _ _",
        after: ", but they were unsuccessful.",
        answers: ["coup"]
      }
    ]
  },

  vocab1c: {
    id: "vocab1c",
    title: "1c · Complete each pair of sentences with the correct form of a verb from the list. Then circle the sentence where the verb is used in a metaphorical sense.",
    subtitle: "3B Vocabulary: conflict and warfare (Workbook p. 21)",
    wordBank: [
      { text: "blow up", example: false },
      { text: "break out", example: false },
      { text: "capture", example: false },
      { text: "declare", example: false },
      { text: "defeat", example: false },
      { text: "release", example: false },
      { text: "retreat", example: true },
      { text: "surrender", example: false }
    ],
    items: [
      {
        num: 1,
        example: true,
        metaAnswer: "b",
        a: ["The army was forced to ", { ex: "retreat" }, " after suffering heavy losses."],
        b: ["The boats couldn't land until the waves ", { ex: "retreated" }, " and the beach was uncovered."]
      },
      {
        num: 2,
        metaAnswer: "a",
        a: [
          "At first, the secret code ",
          { id: "1c_2a_0", size: "md", answers: ["defeated"] },
          " authorities, but a brilliant mathematician managed to break it."
        ],
        b: [
          "King Harold of England ",
          { id: "1c_2b_0", size: "md", answers: ["was defeated"] },
          " by William of Normandy at the Battle of Hastings in 1066."
        ]
      },
      {
        num: 3,
        metaAnswer: "b",
        a: [
          "The rebel soldiers were forced to ",
          { id: "1c_3a_0", size: "md", answers: ["surrender"] },
          " because they were outnumbered."
        ],
        b: [
          "At the border, migrants are forced to ",
          { id: "1c_3b_0", size: "md", answers: ["surrender"] },
          " their possessions while they apply for permission to enter the country."
        ]
      },
      {
        num: 4,
        metaAnswer: "a",
        a: [
          "Lately, the fight against climate change ",
          { id: "1c_4a_0", size: "md", answers: ["has captured", "captured"] },
          " the attention of the world's press."
        ],
        b: [
          "Government troops ",
          { id: "1c_4b_0", size: "md", answers: ["captured"] },
          " over 200 rebel soldiers during yesterday's fighting."
        ]
      },
      {
        num: 5,
        metaAnswer: "a",
        a: [
          "Our family get-together was a disaster – an argument ",
          { id: "1c_5a_0", size: "md", answers: ["broke out"] },
          " in the first five minutes."
        ],
        b: [
          "The First World War ",
          { id: "1c_5b_0", size: "md", answers: ["broke out"] },
          " in July 1914."
        ]
      },
      {
        num: 6,
        metaAnswer: "b",
        a: [
          "The prisoners ",
          { id: "1c_6a_0", size: "md", answers: ["were released"] },
          " once the authorities were convinced that they didn't pose a danger."
        ],
        b: [
          "The government ",
          { id: "1c_6b_0", size: "sm", answers: ["has", "have"] },
          " just ",
          { id: "1c_6b_1", size: "md", answers: ["released"] },
          " the names of soldiers who are wanted for war crimes."
        ]
      },
      {
        num: 7,
        metaAnswer: "b",
        a: [
          "The rebels threatened to ",
          { id: "1c_7a_0", size: "md", answers: ["blow up"] },
          " the plane if their demands weren't met."
        ],
        b: [
          "A diplomatic row ",
          { id: "1c_7b_0", size: "md", answers: ["has blown up", "blew up"] },
          " recently over some comments made by the President."
        ]
      },
      {
        num: 8,
        metaAnswer: "b",
        a: [
          "The government ",
          { id: "1c_8a_0", size: "md", answers: ["declared", "has declared"] },
          " a state of emergency and warned people not to leave their homes."
        ],
        b: [
          "Her fiancé ",
          { id: "1c_8b_0", size: "md", answers: ["declared"] },
          " that he would marry her as soon as he returned from the war."
        ]
      }
    ]
  },

  pron2a: {
    id: "pron2a",
    title: "2a · Underline the stressed syllables in the pairs of words. Write S (same) or D (different).",
    subtitle: "3B Pronunciation: stress in word families (Workbook p. 22) — Click the stressed syllable in each word, then choose S or D.",
    items: [
      { num: 1, example: true, w1: ["loo", "ter"], s1: 0, w2: ["loo", "ting"], s2: 0, sd: "S" },
      { num: 2, example: true, w1: ["re", "bel (n)"], s1: 0, w2: ["re", "be", "lli", "ous"], s2: 1, sd: "D" },
      { num: 3, w1: ["sur", "vive"], s1: 1, w2: ["sur", "vi", "vor"], s2: 1, sd: "S" },
      { num: 4, w1: ["ex", "e", "cute"], s1: 0, w2: ["ex", "e", "cu", "tion"], s2: 2, sd: "D" },
      { num: 5, w1: ["co", "mman", "der"], s1: 1, w2: ["co", "mman", "ding"], s2: 1, sd: "S" },
      { num: 6, w1: ["his", "to", "ry"], s1: 0, w2: ["his", "to", "ric"], s2: 1, sd: "D" },
      { num: 7, w1: ["cap", "tive"], s1: 0, w2: ["cap", "ture"], s2: 0, sd: "S" },
      { num: 8, w1: ["be", "siege"], s1: 1, w2: ["be", "sieged"], s2: 1, sd: "S" },
      { num: 9, w1: ["vic", "tor"], s1: 0, w2: ["vic", "to", "ri", "ous"], s2: 1, sd: "D" },
      { num: 10, w1: ["re", "vo", "lu", "tion"], s1: 2, w2: ["re", "vo", "lu", "tion", "ary"], s2: 2, sd: "S" }
    ]
  },

  lic3: {
    id: "lic3",
    title: "3 · Complete each pair of sentences with a word from the list. Write N (noun), V (verb), or A (adjective).",
    subtitle: "3B Language in Context: history brought to life (Workbook p. 22)",
    wordBank: [
      { text: "engineering", example: false },
      { text: "gripping", example: true },
      { text: "servant", example: false },
      { text: "stirring", example: false },
      { text: "succeed", example: false }
    ],
    items: [
      {
        num: 1,
        example: true,
        a: ["Erin was so scared on the rollercoaster that her hands went white from ", { ex: "gripping" }, " the bar."],
        posA: "V",
        b: ["The book I'm reading at the moment is absolutely ", { ex: "gripping" }, " – I can't put it down."],
        posB: "A"
      },
      {
        num: 2,
        a: ["They spent a long time ", { id: "3_2a", size: "md", answers: ["engineering"] }, " a secret meeting with the enemy, but in the end they never met."],
        posA: "V",
        b: ["My son has nearly finished his degree in ", { id: "3_2b", size: "md", answers: ["engineering"] }, "."],
        posB: "N"
      },
      {
        num: 3,
        a: ["Who will ", { id: "3_3a", size: "md", answers: ["succeed"] }, " the Queen as the next monarch?"],
        posA: "V",
        b: ["Did you ", { id: "3_3b", size: "md", answers: ["succeed"] }, " in getting a place at the university you want to go to?"],
        posB: "V"
      },
      {
        num: 4,
        a: ["As a police officer, Matthew is a ", { id: "3_4a", size: "md", answers: ["servant"] }, " of the government."],
        posA: "N",
        b: ["My cousins expect my aunt to do everything for them; they treat her like a ", { id: "3_4b", size: "md", answers: ["servant"] }, "."],
        posB: "N"
      },
      {
        num: 5,
        a: ["Lucas didn't say anything; he just went on ", { id: "3_5a", size: "md", answers: ["stirring"] }, " his tea."],
        posA: "V",
        b: ["The orchestra and choir gave a ", { id: "3_5b", size: "md", answers: ["stirring"] }, " performance of Carl Orff's <em>Carmina Burana</em>."],
        posB: "A"
      }
    ]
  },

  grammar4a: {
    id: "grammar4a",
    title: "4a · Circle the correct discourse marker.",
    subtitle: "3B Grammar: discourse markers (2): adverbs and adverbial expressions (Workbook p. 22)",
    items: [
      { num: 1, example: true, before: "", options: ["Basically", "At least"], answer: "Basically", after: ", Sam and Ella are incompatible – they have absolutely nothing in common." },
      { num: 2, before: "I couldn't get by on what my brother earns. ", options: ["I mean", "Incidentally"], answer: "I mean", after: ", €800 would only just cover my rent!" },
      { num: 3, before: "I don't feel like cooking tonight. ", options: ["Besides", "On the whole"], answer: "Besides", after: ", there's nothing in the fridge." },
      { num: 4, before: "", options: ["Obviously", "Regarding"], answer: "Obviously", after: ", I'm going to study maths at university as it's by far my best subject." },
      { num: 5, before: "I've read all the applications and ", options: ["by the way", "all in all"], answer: "all in all", after: ", I think Adam is the best person for the job." },
      { num: 6, before: "Alex should have been promoted by now. ", options: ["Anyway", "After all"], answer: "After all", after: ", she's been doing the same job for over five years." },
      { num: 7, before: "", options: ["As I was saying", "Talking of"], answer: "As I was saying", after: " before I was interrupted, we need to make a decision." },
      { num: 8, before: "You'll need to take a jacket, ", options: ["that is", "otherwise"], answer: "otherwise", after: " you might be cold later." }
    ]
  },

  grammar4b: {
    id: "grammar4b",
    title: "4b · Complete the conversations with a discourse marker.",
    subtitle: "3B Grammar: discourse markers (2) (Workbook p. 23) — Type the full missing word.",
    items: [
      { num: 1, example: true, a: "Have you got your tickets for the Taylor Swift concert yet?", bBefore: "Yes, I have. ", exampleAns: "Talking", bAfter: " of the concert, have you heard her new album yet?" },
      { num: 2, a: "How did your interview go?", bBefore: "Better than I expected. In other ", clue: "w...", bAfter: ", I got the job!", answers: ["words"] },
      { num: 3, a: "Could you tell us about our accommodation?", bBefore: "As ", clue: "r...", bAfter: " sleeping arrangements, you'll be staying at a youth hostel.", answers: ["regards"] },
      { num: 4, a: "Are you going to Jay's party on Saturday?", bBefore: "No, I'm not. As a ", clue: "m...", bAfter: " of fact, I haven't been invited.", answers: ["matter"] },
      { num: 5, a: "Was it a good meeting with management?", bBefore: "On the ", clue: "wh...", bAfter: ", I think it went well, but there are still some areas of disagreement.", answers: ["whole"] },
      { num: 6, a: "Thanks for filling me in on what I missed.", bBefore: "No problem. By the ", clue: "w...", bAfter: ", there's another meeting on Wednesday. Did you know?", answers: ["way"] },
      { num: 7, a: "Can we talk about this with our colleagues?", bBefore: "No, this is confidential information. That's to ", clue: "s...", bAfter: ", you mustn't mention it to anyone.", answers: ["say"] },
      { num: 8, a: "Did you buy anything in the sales?", bBefore: "No, I didn't see anything I liked. In any ", clue: "c...", bAfter: ", I can't really afford any new clothes at the moment.", answers: ["case"] },
      { num: 9, a: "What's it like to be famous?", bBefore: "Well, of course it's great that people like my music, but on the other ", clue: "h...", bAfter: ", the media attention is very tiring.", answers: ["hand"] },
      { num: 10, a: "We're going to Lucy and George's for dinner on Saturday.", bBefore: "Well, they aren't my favourite couple, but at ", clue: "l...", bAfter: " we won't have to cook.", answers: ["least"] }
    ]
  },

  grammar4c: {
    id: "grammar4c",
    title: "4c · Complete the sentences in a suitable way.",
    subtitle: "3B Grammar: discourse markers (2) — personal responses (Workbook p. 23)",
    items: [
      { num: 1, prompt: "It's important to learn about the past. After all," },
      { num: 2, prompt: "It's hard to say what my favourite period in history is, but all in all," },
      { num: 3, prompt: "There are many areas of conflict in the world. At least," },
      { num: 4, prompt: "What's my favourite historical film? As a matter of fact," },
      { num: 5, prompt: "I don't remember much about history lessons at school. Basically," },
      { num: 6, prompt: "I was once asked which character from history I'd like to meet. Actually," },
      { num: 7, prompt: "As far as my country's armed forces are concerned," },
      { num: 8, prompt: "On the one hand, it's great seeing a film on the big screen in a cinema, but on the other hand," }
    ]
  }
};

const HOMEWORK_GROUPS = [
  {
    id: "tema-11-01-2027",
    title: "Tema 11.01.2027",
    subtitle: "Unit 3B · Grammar: Discourse Markers Ex. 4a–4c (WB pp. 22–23)",
    style: "group-main",
    exercises: [
      { id: "grammar4a", code: "4a", unit: "3B", page: "WB p. 22", title: "Grammar: discourse markers (choice)", desc: "Circle the correct discourse marker (7 items)" },
      { id: "grammar4b", code: "4b", unit: "3B", page: "WB p. 23", title: "Grammar: discourse markers (dialogues)", desc: "Complete conversations with a discourse marker (9 items)" },
      { id: "grammar4c", code: "4c", unit: "3B", page: "WB p. 23", title: "Grammar: complete sentences (open)", desc: "Finish 8 sentences with discourse markers in your own words" }
    ]
  }
];

const PAST_HOMEWORK_GROUPS = [
  {
    id: "tema-21-12-2026",
    category: "previous",
    title: "Tema 21.12.2026",
    subtitle: "Unit 3A & 3B · Grammar Ex. 5 & Vocabulary (WB pp. 19–21)",
    style: "group-prev",
    exercises: [
      { id: "vocab3c", code: "3c", unit: "3A", page: "WB p. 19", title: "Vocabulary: phrases with get", desc: "Complete sentences with a particle (11 items)" },
      { id: "grammar5a", code: "5a", unit: "3A", page: "WB p. 19", title: "Grammar: get (word order)", desc: "Order the words to complete the sentences (7 items)" },
      { id: "grammar5b", code: "5b", unit: "3A", page: "WB p. 20", title: "Grammar: get (conversations)", desc: "Correct form of get and the words in brackets (9 items)" },
      { id: "grammar5c", code: "5c", unit: "3A", page: "WB p. 20", title: "Grammar: get (questions)", desc: "Complete questions using the word bank (9 items)" },
      { id: "grammar5d", code: "5d", unit: "3A", page: "WB p. 20", title: "Grammar: about you (open)", desc: "Answer six of the questions in 5c about you (6 answers)" },
      { id: "vocab1a", code: "1a", unit: "3B", page: "WB p. 21", title: "Vocabulary: conflict & warfare", desc: "Complete sentences from the word bank (9 items)" },
      { id: "vocab1b", code: "1b", unit: "3B", page: "WB p. 21", title: "Vocabulary: conflict & warfare", desc: "Complete words from letter clues (10 items)" },
      { id: "vocab1c", code: "1c", unit: "3B", page: "WB p. 21", title: "Vocabulary: literal vs. metaphorical", desc: "Verb forms + circle metaphorical sentences (7 pairs)" }
    ]
  },
  {
    id: "tema-23-12-2026",
    category: "previous",
    title: "Tema 23.12.2026",
    subtitle: "Unit 3B · Pronunciation Ex. 2 & Language in Context Ex. 3 (WB p. 22)",
    style: "group-prev",
    exercises: [
      { id: "pron2a", code: "2a", unit: "3B", page: "WB p. 22", title: "Pronunciation: word stress", desc: "Mark stressed syllables & choose Same (S) or Different (D)" },
      { id: "lic3", code: "3", unit: "3B", page: "WB p. 22", title: "Language in Context: history", desc: "Word bank + Noun (N), Verb (V), or Adjective (A)" }
    ]
  }
];

const ALL_EXERCISES = HOMEWORK_GROUPS.flatMap((g) => g.exercises.map((ex) => ({ ...ex, groupTitle: g.title })));
const GRADED_SECTIONS = ["vocab3c", "grammar5a", "grammar5b", "grammar5c", "vocab1a", "vocab1b", "vocab1c", "pron2a", "lic3", "grammar4a", "grammar4b"];
const GENERIC_EXERCISES = {};
const GENERIC_WORD_BANKS = [];

// Register external declarative unit modules (e.g. data/unit4.js, data/unit5.js...)
(window.WB_MODULES || []).forEach((mod) => {
  if (mod.hints) Object.assign(HINTS, mod.hints);
  if (mod.exercises) {
    Object.entries(mod.exercises).forEach(([id, cfg]) => {
      GENERIC_EXERCISES[id] = cfg;
      if (cfg.type !== "open") GRADED_SECTIONS.push(id);
      if (cfg.wordBank) GENERIC_WORD_BANKS.push(id);
    });
  }
  if (mod.groups) {
    mod.groups.forEach((g) => {
      HOMEWORK_GROUPS.push(g);
      g.exercises.forEach((ex) => ALL_EXERCISES.push({ ...ex, groupTitle: g.title }));
    });
  }
});

// Append past homework groups after previous units so chronological order (pp. 4–21) is preserved
PAST_HOMEWORK_GROUPS.forEach((g) => {
  HOMEWORK_GROUPS.push(g);
  g.exercises.forEach((ex) => ALL_EXERCISES.push({ ...ex, groupTitle: g.title }));
});

const THEME_KEY = "ef4_adv_wb_theme";
const GUEST_DISMISSED_KEY = "ef4_adv_wb_guest_seen";

function createEmptyProgress() {
  return {
    inputs: {},
    order: {},       // { "5a_2": [idx, idx, ...] }
    meta: {},        // { "1c_2": "a" | "b" }
    choices: {},     // { "2a_3": "S", "3_2a_pos": "V", "4a_2": "I mean" }
    stress: {},      // { "2a_3_1": 1, "2a_3_2": 1 }
    open5d: Array.from({ length: 6 }, (_, i) => ({ q: i + 1, text: "" })),
    open4c: Array.from({ length: 8 }, () => ""),
    checked: {}      // { sectionId: true }
  };
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_KEY) || "dark";
  } catch (e) {
    return "dark";
  }
}

let state = { ...createEmptyProgress(), theme: loadTheme() };
let lastFocusedInput = null;
let currentView = "menu"; // "menu" or exerciseId
let menuSearch = "";
let menuFilter = "all"; // "all" | "todo" | "partial" | "done"
const openHints = new Set();
const expandedGroups = new Set(); // collapsed by default
let previousCategoryOpen = false; // "Teme precedente" separate category collapsed by default

function renderHintBtn(key) {
  if (!HINTS[key]) return "";
  const isOpen = openHints.has(key);
  return `<button type="button" class="hint-btn ${isOpen ? "active" : ""}" data-hint-toggle="${key}" title="Show/hide hint">💡 Hint</button>`;
}

function renderHintBox(key) {
  if (!HINTS[key]) return "";
  const isOpen = openHints.has(key);
  return `<div class="hint-box" id="hintbox-${key}" ${isOpen ? "" : "hidden"}>💡 ${HINTS[key]}</div>`;
}

// Supabase Auth & Cloud Sync state
let sbClient = null;
let currentUser = null;
let authMode = "signin";
let syncTimer = null;

function setSyncPill(mode, text) {
  const pill = document.getElementById("sync-status-pill");
  if (!pill) return;
  pill.className = `sync-pill ${mode}`;
  pill.textContent = text;
}

function updateAuthUI() {
  const openBtn = document.getElementById("open-auth-btn");
  const signOutBtn = document.getElementById("sign-out-btn");
  const guestBanner = document.getElementById("guest-banner");
  const footerText = document.getElementById("footer-status-text");

  if (currentUser) {
    const label =
      currentUser.user_metadata?.full_name ||
      (currentUser.email ? currentUser.email.split("@")[0] : "Student");
    setSyncPill("saved", `☁️ ${label}`);
    if (openBtn) openBtn.hidden = true;
    if (signOutBtn) signOutBtn.hidden = false;
    if (guestBanner) guestBanner.hidden = true;
    if (footerText) {
      footerText.textContent = `Signed in as ${currentUser.email} — all answers are saved automatically in the cloud.`;
    }
  } else {
    setSyncPill("guest", "👤 Guest (unsaved)");
    if (openBtn) openBtn.hidden = false;
    if (signOutBtn) signOutBtn.hidden = true;
    if (guestBanner) guestBanner.hidden = false;
    if (footerText) {
      footerText.textContent =
        "Guest mode: answers are not saved. Sign in to save your homework across devices.";
    }
  }
}

function saveTheme() {
  try {
    localStorage.setItem(THEME_KEY, state.theme || "dark");
  } catch (e) {
    // ignore
  }
}

function saveState() {
  // Guest mode: never persist answers (only in-memory during current session)
  if (!currentUser || !sbClient) return;

  setSyncPill("saving", "⏳ Saving...");
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    try {
      const payload = {
        inputs: state.inputs,
        order: state.order,
        meta: state.meta,
        choices: state.choices,
        stress: state.stress,
        open5d: state.open5d,
        open4c: state.open4c,
        checked: state.checked
      };
      const { error } = await sbClient.from("homework_progress").upsert(
        {
          user_id: currentUser.id,
          display_name: currentUser.user_metadata?.full_name || null,
          email: currentUser.email || null,
          progress: payload,
          updated_at: new Date().toISOString()
        },
        { onConflict: "user_id" }
      );
      if (error) throw error;
      const label =
        currentUser.user_metadata?.full_name ||
        (currentUser.email ? currentUser.email.split("@")[0] : "Student");
      setSyncPill("saved", `☁️ ${label} · Saved`);
    } catch (err) {
      console.error("Cloud save error:", err);
      setSyncPill("guest", "⚠️ Sync error");
    }
  }, 650);
}

async function loadCloudProgress(user) {
  if (!sbClient || !user) return;
  setSyncPill("saving", "⏳ Loading...");
  try {
    const { data, error } = await sbClient
      .from("homework_progress")
      .select("progress")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) throw error;

    const empty = createEmptyProgress();
    const saved = data && data.progress ? data.progress : {};
    state = {
      inputs: saved.inputs || empty.inputs,
      order: saved.order || empty.order,
      meta: saved.meta || empty.meta,
      choices: saved.choices || empty.choices,
      stress: saved.stress || empty.stress,
      open5d: Array.isArray(saved.open5d) && saved.open5d.length === 6 ? saved.open5d : empty.open5d,
      open4c: Array.isArray(saved.open4c) && saved.open4c.length === 8 ? saved.open4c : empty.open4c,
      checked: saved.checked || empty.checked,
      theme: state.theme
    };
    renderApp();
    updateAuthUI();
  } catch (err) {
    console.error("Cloud load error:", err);
    showToast("Could not load saved answers from database.");
    updateAuthUI();
  }
}

function openAuthModal(mode = "signin") {
  authMode = mode;
  const modal = document.getElementById("auth-modal");
  const nameField = document.getElementById("name-field");
  const submitBtn = document.getElementById("auth-submit-btn");
  const errEl = document.getElementById("auth-error");
  const infoEl = document.getElementById("auth-info");
  const pwInput = document.getElementById("auth-password");

  document.querySelectorAll(".auth-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.authMode === mode);
  });
  if (nameField) nameField.hidden = mode !== "signup";
  if (submitBtn) submitBtn.textContent = mode === "signup" ? "Create Account" : "Sign In";
  if (pwInput) pwInput.setAttribute("autocomplete", mode === "signup" ? "new-password" : "current-password");
  if (errEl) errEl.hidden = true;
  if (infoEl) infoEl.hidden = true;
  if (modal) modal.hidden = false;
}

function closeAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (modal) modal.hidden = true;
  try {
    sessionStorage.setItem(GUEST_DISMISSED_KEY, "1");
  } catch (e) {
    // ignore
  }
}

async function initSupabase() {
  let cfg = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url && window.SUPABASE_CONFIG.anonKey)
    ? window.SUPABASE_CONFIG
    : null;

  if (!cfg) {
    try {
      const res = await fetch("/api/config");
      if (res.ok) {
        const json = await res.json();
        if (json.url && json.anonKey) cfg = json;
      }
    } catch (e) {
      // local file preview without /api/config
    }
  }

  if (!cfg || !window.supabase) {
    updateAuthUI();
    return;
  }

  sbClient = window.supabase.createClient(cfg.url, cfg.anonKey);

  const { data: sessionData } = await sbClient.auth.getSession();
  if (sessionData?.session?.user) {
    currentUser = sessionData.session.user;
    updateAuthUI();
    await loadCloudProgress(currentUser);
  } else {
    currentUser = null;
    updateAuthUI();
    let seen = false;
    try {
      seen = sessionStorage.getItem(GUEST_DISMISSED_KEY) === "1";
    } catch (e) {
      // ignore
    }
    if (!seen) openAuthModal("signin");
  }

  sbClient.auth.onAuthStateChange(async (event, session) => {
    if (event === "SIGNED_IN" && session?.user) {
      const isNewUser = !currentUser || currentUser.id !== session.user.id;
      currentUser = session.user;
      closeAuthModal();
      updateAuthUI();
      if (isNewUser) {
        await loadCloudProgress(currentUser);
        showToast(`Signed in as ${currentUser.email}`);
      }
    } else if (event === "SIGNED_OUT") {
      currentUser = null;
      state = { ...createEmptyProgress(), theme: state.theme };
      renderApp();
      updateAuthUI();
      showToast("Signed out. Switched to Guest mode.");
    }
  });
}

function normalize(str) {
  return (str || "")
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function isMatch(userVal, acceptedList) {
  const n = normalize(userVal);
  if (!n) return false;
  return acceptedList.some((ans) => normalize(ans) === n);
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ============================================================
   Render Helpers
   ============================================================ */
function renderWordBank(bank, sectionId) {
  const chips = bank
    .map(
      (w) =>
        `<button type="button" class="word-chip ${w.example ? "used" : ""}" data-bank="${sectionId}" data-word="${escapeHtml(
          w.text
        )}" ${w.example ? "disabled" : ""}>${escapeHtml(w.text)}</button>`
    )
    .join("");
  return `<div class="word-bank" id="bank-${sectionId}">${chips}</div>`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCardHeader(sectionId, letter, title, subtitle, is3B = false) {
  return `
    <div class="exercise-header">
      <div>
        <div class="exercise-title">
          <span class="ex-letter">${letter}</span>
          <h3>${title}</h3>
        </div>
        <p class="exercise-subtitle">${subtitle}</p>
      </div>
      <div class="exercise-actions">
        <span class="ex-score" id="score-${sectionId}">0 / 0</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="check" data-section="${sectionId}">Check</button>
        <button type="button" class="btn btn-secondary btn-sm" id="reset-wrong-${sectionId}" data-action="reset-wrong" data-section="${sectionId}" hidden>Reset Wrong</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="show" data-section="${sectionId}">Show Answers</button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="reset" data-section="${sectionId}">Reset</button>
      </div>
    </div>
  `;
}

function renderInlineParts(parts, sectionId) {
  return parts
    .map((p) => {
      if (typeof p === "string") return p;
      if (p.ex) return `<span class="example-answer">${escapeHtml(p.ex)}</span>`;
      const val = escapeHtml(state.inputs[p.id] || "");
      return `<input type="text" class="blank-input ${p.size || "md"}" data-id="${p.id}" data-section="${sectionId}" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${p.id}" hidden></span>`;
    })
    .join("");
}

/* ============================================================
   Section Renderers
   ============================================================ */
function renderVocab3c() {
  const sec = DATA.vocab3c;
  const rows = sec.items
    .map((item) => {
      if (item.example) {
        return `
          <div class="item-row example-row">
            <span class="item-num">${item.num}</span>
            <div class="item-body">${item.before}<span class="example-answer">${item.exampleAns}</span>${item.after}</div>
          </div>`;
      }
      const id = `3c_${item.num}`;
      const val = escapeHtml(state.inputs[id] || "");
      return `
        <div class="item-row" id="row-${id}">
          <span class="item-num">${item.num}</span>
          <div class="item-body">
            ${item.before}<input type="text" class="blank-input sm" data-id="${id}" data-section="vocab3c" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${id}" hidden></span>${item.after}
            ${renderHintBox(id)}
          </div>
          ${renderHintBtn(id)}
        </div>`;
    })
    .join("");

  return `
    <section class="section-group" data-group="vocab-3c">
      <div class="unit-banner">
        <div>
          <h2>Unit 3A · A love-hate relationship — Vocabulary</h2>
          <p class="subtitle">Phrases with <em>get</em> (phrasal verbs &amp; particles)</p>
        </div>
        <span class="page-tag">WB p. 19</span>
      </div>
      <article class="exercise-card" id="card-vocab3c">
        ${renderCardHeader("vocab3c", "3c", sec.title, sec.subtitle)}
        <div class="items-list">${rows}</div>
      </article>
    </section>
  `;
}

function renderGrammar5() {
  // 5a
  const sec5a = DATA.grammar5a;
  const rows5a = sec5a.items
    .map((item) => {
      if (item.example) {
        return `
          <div class="item-row order-item example-row">
            <div class="order-top">
              <span class="item-num">${item.num}</span>
              <span class="prompt-cue">${item.words.join(" / ")}</span>
            </div>
            <div class="order-sentence-line">
              <span class="order-prefix">${item.prefix}</span>
              <span class="example-answer">${item.exampleAns}</span>
              <span class="order-suffix">${item.suffix}</span>
            </div>
          </div>`;
      }
      const key = `5a_${item.num}`;
      const chosenIndices = state.order[key] || [];
      const bankHtml = item.words
        .map((w, idx) => {
          const used = chosenIndices.includes(idx);
          return `<button type="button" class="tile" data-order-add="${key}" data-idx="${idx}" ${used ? "disabled" : ""}>${escapeHtml(w)}</button>`;
        })
        .join("");

      const placedHtml = chosenIndices.length
        ? chosenIndices
            .map(
              (idx, pos) =>
                `<button type="button" class="placed-tile" data-order-remove="${key}" data-pos="${pos}" title="Click to remove">${escapeHtml(
                  item.words[idx]
                )}</button>`
            )
            .join("")
        : `<span class="order-placeholder">Click the words above in order...</span>`;

      return `
        <div class="item-row order-item" id="row-${key}">
          <div class="order-top">
            <span class="item-num">${item.num}</span>
            <div class="scramble-bank" style="flex:1;">${bankHtml}</div>
            ${renderHintBtn(key)}
          </div>
          <div class="order-sentence-line">
            <span class="order-prefix">${item.prefix}</span>
            ${placedHtml}
            <span class="order-suffix">${item.suffix}</span>
            <button type="button" class="btn btn-ghost clear-order-btn" data-order-clear="${key}">Clear</button>
          </div>
          <span class="correction-hint" id="hint-${key}" hidden></span>
          ${renderHintBox(key)}
        </div>`;
    })
    .join("");

  // 5b
  const sec5b = DATA.grammar5b;
  const rows5b = sec5b.items
    .map((item) => {
      if (item.example) {
        return `
          <div class="item-row example-row">
            <span class="item-num">${item.num}</span>
            <div class="item-body dialogue">
              <div class="dialogue-line"><span class="speaker">A</span><span>${item.a}</span></div>
              <div class="dialogue-line"><span class="speaker b">B</span><span>${item.bBefore}<span class="example-answer">${item.exampleAns}</span>${item.bAfter} <span class="prompt-cue">${item.cue}</span></span></div>
            </div>
          </div>`;
      }
      const id = `5b_${item.num}`;
      const val = escapeHtml(state.inputs[id] || "");
      return `
        <div class="item-row" id="row-${id}">
          <span class="item-num">${item.num}</span>
          <div class="item-body dialogue">
            <div class="dialogue-line"><span class="speaker">A</span><span>${item.a}</span></div>
            <div class="dialogue-line">
              <span class="speaker b">B</span>
              <span>${item.bBefore}<input type="text" class="blank-input lg" data-id="${id}" data-section="grammar5b" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${id}" hidden></span>${item.bAfter} <span class="prompt-cue">${item.cue}</span></span>
            </div>
            ${renderHintBox(id)}
          </div>
          ${renderHintBtn(id)}
        </div>`;
    })
    .join("");

  // 5c
  const sec5c = DATA.grammar5c;
  const rows5c = sec5c.items
    .map((item) => {
      const cls = item.example ? "item-row example-row" : "item-row";
      const key = `5c_${item.num}`;
      return `
        <div class="${cls}" id="row-${key}">
          <span class="item-num">${item.num}</span>
          <div class="item-body">
            ${renderInlineParts(item.parts, "grammar5c")}
            ${item.example ? "" : renderHintBox(key)}
          </div>
          ${item.example ? "" : renderHintBtn(key)}
        </div>`;
    })
    .join("");

  // 5d
  const sec5d = DATA.grammar5d;
  const openCards = state.open5d
    .map((entry, idx) => {
      const options = sec5d.questionOptions
        .map((q, qIdx) => `<option value="${qIdx + 1}" ${Number(entry.q) === qIdx + 1 ? "selected" : ""}>${escapeHtml(q)}</option>`)
        .join("");
      return `
        <div class="open-card">
          <label style="font-size:0.78rem;font-weight:700;color:var(--accent-blue);">Answer ${idx + 1}</label>
          <select data-open-q="${idx}">${options}</select>
          <textarea data-open-text="${idx}" placeholder="Write your full sentence about you...">${escapeHtml(entry.text || "")}</textarea>
        </div>`;
    })
    .join("");

  return `
    <section class="section-group" data-group="grammar-5">
      <div class="unit-banner">
        <div>
          <h2>Unit 3A · Grammar — <em>get</em> (Exercise 5)</h2>
          <p class="subtitle">Word order, causative &amp; passive <em>get</em>, expressions, and personal questions</p>
        </div>
        <span class="page-tag">WB pp. 19–20</span>
      </div>

      <article class="exercise-card" id="card-grammar5a">
        ${renderCardHeader("grammar5a", "5a", sec5a.title, sec5a.subtitle)}
        <div class="items-list">${rows5a}</div>
      </article>

      <article class="exercise-card" id="card-grammar5b">
        ${renderCardHeader("grammar5b", "5b", sec5b.title, sec5b.subtitle)}
        <div class="items-list">${rows5b}</div>
      </article>

      <article class="exercise-card" id="card-grammar5c">
        ${renderCardHeader("grammar5c", "5c", sec5c.title, sec5c.subtitle)}
        ${renderWordBank(sec5c.wordBank, "grammar5c")}
        <div class="items-list">${rows5c}</div>
      </article>

      <article class="exercise-card" id="card-grammar5d">
        <div class="exercise-header">
          <div>
            <div class="exercise-title">
              <span class="ex-letter">5d</span>
              <h3>${sec5d.title}</h3>
            </div>
            <p class="exercise-subtitle">${sec5d.subtitle}</p>
          </div>
          <div class="exercise-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="copy-5d-btn">Copy My 6 Answers</button>
          </div>
        </div>
        <p class="exercise-subtitle" style="margin-bottom:14px;">Example: <span class="example-answer">${sec5d.example}</span></p>
        <div class="open-grid">${openCards}</div>
      </article>
    </section>
  `;
}

function renderVocab3B() {
  // 1a
  const sec1a = DATA.vocab1a;
  const rows1a = sec1a.items
    .map((item) => {
      if (item.example) {
        return `
          <div class="item-row example-row">
            <span class="item-num">${item.num}</span>
            <div class="item-body">${item.before}<span class="example-answer">${item.exampleAns}</span>${item.after}</div>
          </div>`;
      }
      const id = `1a_${item.num}`;
      const val = escapeHtml(state.inputs[id] || "");
      return `
        <div class="item-row" id="row-${id}">
          <span class="item-num">${item.num}</span>
          <div class="item-body">
            ${item.before}<input type="text" class="blank-input md" data-id="${id}" data-section="vocab1a" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${id}" hidden></span>${item.after}
            ${renderHintBox(id)}
          </div>
          ${renderHintBtn(id)}
        </div>`;
    })
    .join("");

  // 1b
  const sec1b = DATA.vocab1b;
  const rows1b = sec1b.items
    .map((item) => {
      if (item.example) {
        return `
          <div class="item-row example-row">
            <span class="item-num">${item.num}</span>
            <div class="item-body">${item.before}<span class="letter-pattern">${item.pattern}</span> <span class="example-answer">${item.exampleAns}</span>${item.after}</div>
          </div>`;
      }
      const id = `1b_${item.num}`;
      const val = escapeHtml(state.inputs[id] || "");
      return `
        <div class="item-row" id="row-${id}">
          <span class="item-num">${item.num}</span>
          <div class="item-body">
            ${item.before}<span class="letter-pattern">${item.pattern}</span><input type="text" class="blank-input md" data-id="${id}" data-section="vocab1b" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${id}" hidden></span>${item.after}
            ${renderHintBox(id)}
          </div>
          ${renderHintBtn(id)}
        </div>`;
    })
    .join("");

  // 1c
  const sec1c = DATA.vocab1c;
  const rows1c = sec1c.items
    .map((item) => {
      const key = `1c_${item.num}`;
      const picked = item.example ? item.metaAnswer : state.meta[key] || "";
      const aBtnCls = `meta-btn ${picked === "a" ? "selected" : ""}`;
      const bBtnCls = `meta-btn ${picked === "b" ? "selected" : ""}`;
      return `
        <div class="pair-card ${item.example ? "example-row" : ""}" id="row-${key}">
          <div class="pair-sub">
            <span class="item-num">${item.num}</span>
            <button type="button" class="${aBtnCls}" data-meta="${key}" data-choice="a" ${item.example ? "disabled" : ""} title="Click to circle as metaphorical">a</button>
            <div class="item-body">${renderInlineParts(item.a, "vocab1c")}</div>
            ${item.example ? "" : renderHintBtn(key)}
          </div>
          <div class="pair-sub">
            <span class="item-num"></span>
            <button type="button" class="${bBtnCls}" data-meta="${key}" data-choice="b" ${item.example ? "disabled" : ""} title="Click to circle as metaphorical">b</button>
            <div class="item-body">${renderInlineParts(item.b, "vocab1c")}</div>
          </div>
          <span class="correction-hint" id="hint-meta-${key}" hidden></span>
          ${item.example ? "" : renderHintBox(key)}
        </div>`;
    })
    .join("");

  return `
    <section class="section-group" data-group="vocab-3b">
      <div class="unit-banner unit-3b">
        <div>
          <h2>Unit 3B · Dramatic licence — Vocabulary</h2>
          <p class="subtitle">Conflict and warfare (nouns, verbs, literal vs. metaphorical uses)</p>
        </div>
        <span class="page-tag">WB p. 21</span>
      </div>

      <article class="exercise-card unit-3b-card" id="card-vocab1a">
        ${renderCardHeader("vocab1a", "1a", sec1a.title, sec1a.subtitle, true)}
        ${renderWordBank(sec1a.wordBank, "vocab1a")}
        <div class="items-list">${rows1a}</div>
      </article>

      <article class="exercise-card unit-3b-card" id="card-vocab1b">
        ${renderCardHeader("vocab1b", "1b", sec1b.title, sec1b.subtitle, true)}
        <div class="items-list">${rows1b}</div>
      </article>

      <article class="exercise-card unit-3b-card" id="card-vocab1c">
        ${renderCardHeader("vocab1c", "1c", sec1c.title, sec1c.subtitle, true)}
        ${renderWordBank(sec1c.wordBank, "vocab1c")}
        <div class="meta-legend">🟣 Click the <strong>a</strong> or <strong>b</strong> circle next to each pair to mark the <em>metaphorical</em> sentence.</div>
        <div class="items-list">${rows1c}</div>
      </article>
    </section>
  `;
}

function renderPron2a() {
  const sec = DATA.pron2a;
  const rows = sec.items
    .map((item) => {
      const key = `2a_${item.num}`;
      const renderWord = (syls, wordIdx, exStress) => {
        const sKey = `${key}_${wordIdx}`;
        const picked = item.example ? exStress : state.stress[sKey];
        const parts = syls
          .map((s, idx) => {
            const cls = picked === idx ? "syl-btn stressed" : "syl-btn";
            return `<button type="button" class="${cls}" data-stress-key="${sKey}" data-syl-idx="${idx}" ${item.example ? "disabled" : ""}>${escapeHtml(s)}</button>`;
          })
          .join(`<span class="syl-sep">|</span>`);
        return `<span class="word-syllables">${parts}</span>`;
      };

      const pickedSD = item.example ? item.sd : state.choices[key] || "";
      const sBtn = `<button type="button" class="choice-btn ${pickedSD === "S" ? "selected" : ""}" data-choice-key="${key}" data-choice-val="S" data-section="pron2a" ${item.example ? "disabled" : ""}>S</button>`;
      const dBtn = `<button type="button" class="choice-btn ${pickedSD === "D" ? "selected" : ""}" data-choice-key="${key}" data-choice-val="D" data-section="pron2a" ${item.example ? "disabled" : ""}>D</button>`;

      return `
        <div class="item-row ${item.example ? "example-row" : ""}" id="row-${key}">
          <span class="item-num">${item.num}</span>
          <div class="item-body">
            <div class="pron-row">
              ${renderWord(item.w1, 1, item.s1)}
              ${renderWord(item.w2, 2, item.s2)}
              <div class="sd-group">${sBtn}${dBtn}</div>
            </div>
            <span class="correction-hint" id="hint-${key}" hidden></span>
            ${item.example ? "" : renderHintBox(key)}
          </div>
          ${item.example ? "" : renderHintBtn(key)}
        </div>`;
    })
    .join("");

  return `
    <article class="exercise-card unit-3b-card" id="card-pron2a">
      ${renderCardHeader("pron2a", "2a", sec.title, sec.subtitle, true)}
      <div class="items-list">${rows}</div>
    </article>
  `;
}

function renderLic3() {
  const sec = DATA.lic3;
  const rows = sec.items
    .map((item) => {
      const key = `3_${item.num}`;
      const renderPosBtns = (subKey, examplePos) => {
        const picked = item.example ? examplePos : state.choices[subKey] || "";
        return `<span class="pos-group">${["N", "V", "A"]
          .map(
            (pos) =>
              `<button type="button" class="pos-btn ${picked === pos ? "selected" : ""}" data-choice-key="${subKey}" data-choice-val="${pos}" data-section="lic3" ${
                item.example ? "disabled" : ""
              }>${pos}</button>`
          )
          .join("")}</span><span class="correction-hint" id="hint-${subKey}" hidden></span>`;
      };

      return `
        <div class="pair-card ${item.example ? "example-row" : ""}" id="row-${key}">
          <div class="pair-sub">
            <span class="item-num">${item.num}a</span>
            <div class="item-body">${renderInlineParts(item.a, "lic3")} ${renderPosBtns(`${key}a_pos`, item.posA)}</div>
            ${item.example ? "" : renderHintBtn(key)}
          </div>
          <div class="pair-sub">
            <span class="item-num">${item.num}b</span>
            <div class="item-body">${renderInlineParts(item.b, "lic3")} ${renderPosBtns(`${key}b_pos`, item.posB)}</div>
          </div>
          ${item.example ? "" : renderHintBox(key)}
        </div>`;
    })
    .join("");

  return `
    <article class="exercise-card unit-3b-card" id="card-lic3">
      ${renderCardHeader("lic3", "3", sec.title, sec.subtitle, true)}
      ${renderWordBank(sec.wordBank, "lic3")}
      <div class="items-list">${rows}</div>
    </article>
  `;
}

function renderGrammar4a() {
  const sec = DATA.grammar4a;
  const rows = sec.items
    .map((item) => {
      const key = `4a_${item.num}`;
      const picked = item.example ? item.answer : state.choices[key] || "";
      const opts = item.options
        .map(
          (opt) =>
            `<button type="button" class="choice-btn ${picked === opt ? "selected" : ""}" data-choice-key="${key}" data-choice-val="${escapeHtml(
              opt
            )}" data-section="grammar4a" ${item.example ? "disabled" : ""}>${escapeHtml(opt)}</button>`
        )
        .join(" / ");

      return `
        <div class="item-row ${item.example ? "example-row" : ""}" id="row-${key}">
          <span class="item-num">${item.num}</span>
          <div class="item-body">
            ${item.before}${opts}${item.after}
            <span class="correction-hint" id="hint-${key}" hidden></span>
            ${item.example ? "" : renderHintBox(key)}
          </div>
          ${item.example ? "" : renderHintBtn(key)}
        </div>`;
    })
    .join("");

  return `
    <article class="exercise-card unit-3b-card" id="card-grammar4a">
      ${renderCardHeader("grammar4a", "4a", sec.title, sec.subtitle, true)}
      <div class="items-list">${rows}</div>
    </article>
  `;
}

function renderGrammar4b() {
  const sec = DATA.grammar4b;
  const rows = sec.items
    .map((item) => {
      if (item.example) {
        return `
          <div class="item-row example-row">
            <span class="item-num">${item.num}</span>
            <div class="item-body dialogue">
              <div class="dialogue-line"><span class="speaker">A</span><span>${item.a}</span></div>
              <div class="dialogue-line"><span class="speaker b">B</span><span>${item.bBefore}<span class="example-answer">${item.exampleAns}</span>${item.bAfter}</span></div>
            </div>
          </div>`;
      }
      const id = `4b_${item.num}`;
      const val = escapeHtml(state.inputs[id] || "");
      return `
        <div class="item-row" id="row-${id}">
          <span class="item-num">${item.num}</span>
          <div class="item-body dialogue">
            <div class="dialogue-line"><span class="speaker">A</span><span>${item.a}</span></div>
            <div class="dialogue-line">
              <span class="speaker b">B</span>
              <span>${item.bBefore}<span class="letter-pattern">${item.clue}</span><input type="text" class="blank-input md" data-id="${id}" data-section="grammar4b" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${id}" hidden></span>${item.bAfter}</span>
            </div>
            ${renderHintBox(id)}
          </div>
          ${renderHintBtn(id)}
        </div>`;
    })
    .join("");

  return `
    <article class="exercise-card unit-3b-card" id="card-grammar4b">
      ${renderCardHeader("grammar4b", "4b", sec.title, sec.subtitle, true)}
      <div class="items-list">${rows}</div>
    </article>
  `;
}

function renderGrammar4c() {
  const sec = DATA.grammar4c;
  const rows = sec.items
    .map((item, idx) => {
      const key = `4c_${item.num}`;
      const val = escapeHtml((state.open4c && state.open4c[idx]) || "");
      return `
        <div class="item-row" id="row-${key}">
          <span class="item-num">${item.num}</span>
          <div class="item-body open-4c-row">
            <div>${item.prompt}</div>
            <input type="text" class="open-4c-input" data-open-4c="${idx}" value="${val}" placeholder="Complete the sentence in your own words..." />
            ${renderHintBox(key)}
          </div>
          ${renderHintBtn(key)}
        </div>`;
    })
    .join("");

  return `
    <article class="exercise-card unit-3b-card" id="card-grammar4c">
      <div class="exercise-header">
        <div>
          <div class="exercise-title">
            <span class="ex-letter">4c</span>
            <h3>${sec.title}</h3>
          </div>
          <p class="exercise-subtitle">${sec.subtitle}</p>
        </div>
        <div class="exercise-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="copy-4c-btn">Copy My 8 Sentences</button>
        </div>
      </div>
      <div class="items-list">${rows}</div>
    </article>
  `;
}

/* ============================================================
   Checking & Scoring Logic
   ============================================================ */
function renderGenericExercise(exId) {
  const cfg = GENERIC_EXERCISES[exId];
  if (!cfg) return "";

  const passageHtml = cfg.passage
    ? `<div class="passage-box">${cfg.passageTitle ? `<h4>${cfg.passageTitle}</h4>` : ""}${cfg.passage}</div>`
    : "";
  const bankHtml = cfg.wordBank ? renderWordBank(cfg.wordBank, exId) : "";

  let bodyHtml = "";

  if (cfg.type === "blanks") {
    const rows = cfg.items
      .map((item) => {
        const id = `${exId}_${item.num}`;
        if (item.example) {
          if (item.a !== undefined) {
            return `
              <div class="item-row example-row">
                <span class="item-num">${item.num}</span>
                <div class="item-body dialogue">
                  <div class="dialogue-line"><span class="speaker">A</span><span>${item.a}</span></div>
                  <div class="dialogue-line"><span class="speaker b">B</span><span>${item.bBefore}<span class="example-answer">${item.exampleAns}</span>${item.bAfter || ""} ${item.cue ? `<span class="prompt-cue">${item.cue}</span>` : ""}</span></div>
                </div>
              </div>`;
          }
          return `
            <div class="item-row example-row">
              <span class="item-num">${item.num}</span>
              <div class="item-body">${item.before || ""}${item.clue ? `<span class="letter-pattern">${item.clue}</span>` : ""}<span class="example-answer">${item.exampleAns}</span>${item.after || ""} ${item.cue ? `<span class="prompt-cue">${item.cue}</span>` : ""}</div>
            </div>`;
        }
        const val = escapeHtml(state.inputs[id] || "");
        const sz = item.size || cfg.inputSize || "md";
        if (item.a !== undefined) {
          return `
            <div class="item-row" id="row-${id}">
              <span class="item-num">${item.num}</span>
              <div class="item-body dialogue">
                <div class="dialogue-line"><span class="speaker">A</span><span>${item.a}</span></div>
                <div class="dialogue-line">
                  <span class="speaker b">B</span>
                  <span>${item.bBefore || ""}${item.clue ? `<span class="letter-pattern">${item.clue}</span>` : ""}<input type="text" class="blank-input ${sz}" data-id="${id}" data-section="${exId}" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${id}" hidden></span>${item.bAfter || ""} ${item.cue ? `<span class="prompt-cue">${item.cue}</span>` : ""}</span>
                </div>
                ${renderHintBox(id)}
              </div>
              ${renderHintBtn(id)}
            </div>`;
        }
        return `
          <div class="item-row" id="row-${id}">
            <span class="item-num">${item.num}</span>
            <div class="item-body">
              ${item.before || ""}${item.clue ? `<span class="letter-pattern">${item.clue}</span>` : ""}<input type="text" class="blank-input ${sz}" data-id="${id}" data-section="${exId}" value="${val}" autocomplete="off" spellcheck="false" /><span class="correction-hint" id="hint-${id}" hidden></span>${item.after || ""} ${item.cue ? `<span class="prompt-cue">${item.cue}</span>` : ""}
              ${renderHintBox(id)}
            </div>
            ${renderHintBtn(id)}
          </div>`;
      })
      .join("");
    bodyHtml = `<div class="items-list">${rows}</div>`;
  } else if (cfg.type === "choice") {
    const rows = cfg.items
      .map((item) => {
        const key = `${exId}_${item.num}`;
        const picked = item.example ? item.answer : state.choices[key] || "";
        const opts = item.options
          .map(
            (opt) =>
              `<button type="button" class="choice-btn ${picked === opt ? "selected" : ""}" data-choice-key="${key}" data-choice-val="${escapeHtml(
                opt
              )}" data-section="${exId}" ${item.example ? "disabled" : ""}>${escapeHtml(opt)}</button>`
          )
          .join(" / ");
        return `
          <div class="item-row ${item.example ? "example-row" : ""}" id="row-${key}">
            <span class="item-num">${item.num}</span>
            <div class="item-body">
              ${item.before || ""}${opts}${item.after || ""}
              <span class="correction-hint" id="hint-${key}" hidden></span>
              ${item.example ? "" : renderHintBox(key)}
            </div>
            ${item.example ? "" : renderHintBtn(key)}
          </div>`;
      })
      .join("");
    bodyHtml = `<div class="items-list">${rows}</div>`;
  } else if (cfg.type === "match") {
    const usedLetters = new Set();
    cfg.items.forEach((it) => {
      if (it.example) usedLetters.add(it.answer);
      else if (state.choices[`${exId}_${it.num}`]) usedLetters.add(state.choices[`${exId}_${it.num}`]);
    });
    const optionsBox = `<div class="match-options-box">${cfg.matchOptions
      .map(
        (opt) =>
          `<div class="match-opt-item ${usedLetters.has(opt.letter) ? "used" : ""}"><strong>${opt.letter}</strong> ${opt.text}</div>`
      )
      .join("")}</div>`;

    const rows = cfg.items
      .map((item) => {
        const key = `${exId}_${item.num}`;
        if (item.example) {
          return `
            <div class="item-row example-row">
              <span class="item-num">${item.num}</span>
              <div class="item-body">${item.prompt} <span class="example-answer">${item.answer}</span></div>
            </div>`;
        }
        const picked = state.choices[key] || "";
        const optsHtml = `<option value="">—</option>${cfg.matchOptions
          .map((o) => `<option value="${o.letter}" ${picked === o.letter ? "selected" : ""}>${o.letter}</option>`)
          .join("")}`;
        return `
          <div class="item-row" id="row-${key}">
            <span class="item-num">${item.num}</span>
            <div class="item-body">
              ${item.prompt}
              <select class="match-select" data-match-key="${key}" data-section="${exId}">${optsHtml}</select>
              <span class="correction-hint" id="hint-${key}" hidden></span>
              ${renderHintBox(key)}
            </div>
            ${renderHintBtn(key)}
          </div>`;
      })
      .join("");
    bodyHtml = optionsBox + `<div class="items-list">${rows}</div>`;
  } else if (cfg.type === "rewrite") {
    const rows = cfg.items
      .map((item) => {
        const id = `${exId}_${item.num}`;
        if (item.example) {
          return `
            <div class="item-row example-row">
              <span class="item-num">${item.num}</span>
              <div class="item-body">
                <div class="rewrite-prompt">${item.prompt} ${item.cue ? `<span class="prompt-cue">${item.cue}</span>` : ""}</div>
                <div class="rewrite-line"><strong>${item.prefix || ""}</strong> <span class="example-answer">${item.exampleAns}</span>${item.suffix || "."}</div>
              </div>
            </div>`;
        }
        const val = escapeHtml(state.inputs[id] || "");
        return `
          <div class="item-row" id="row-${id}">
            <span class="item-num">${item.num}</span>
            <div class="item-body">
              <div class="rewrite-prompt">${item.prompt} ${item.cue ? `<span class="prompt-cue">${item.cue}</span>` : ""}</div>
              <div class="rewrite-line">
                <strong>${item.prefix || ""}</strong>
                <input type="text" class="blank-input lg" data-id="${id}" data-section="${exId}" value="${val}" autocomplete="off" spellcheck="false" />${item.suffix || "."}
              </div>
              <span class="correction-hint" id="hint-${id}" hidden></span>
              ${renderHintBox(id)}
            </div>
            ${renderHintBtn(id)}
          </div>`;
      })
      .join("");
    bodyHtml = `<div class="items-list">${rows}</div>`;
  } else if (cfg.type === "open") {
    const rows = cfg.items
      .map((item) => {
        const id = `${exId}_${item.num}`;
        if (item.example) {
          return `
            <div class="item-row example-row">
              <span class="item-num">${item.num}</span>
              <div class="item-body">${item.prompt} <span class="example-answer">${item.exampleAns}</span></div>
            </div>`;
        }
        const val = escapeHtml(state.inputs[id] || "");
        return `
          <div class="item-row" id="row-${id}">
            <span class="item-num">${item.num}</span>
            <div class="item-body open-4c-row">
              <div>${item.prompt}</div>
              <input type="text" class="open-4c-input blank-input" data-id="${id}" data-section="${exId}" value="${val}" placeholder="Write your answer..." />
              ${renderHintBox(id)}
            </div>
            ${renderHintBtn(id)}
          </div>`;
      })
      .join("");
    return `
      <article class="exercise-card" id="card-${exId}">
        <div class="exercise-header">
          <div>
            <div class="exercise-title">
              <span class="ex-letter">${cfg.letter}</span>
              <h3>${cfg.title}</h3>
            </div>
            <p class="exercise-subtitle">${cfg.subtitle}</p>
          </div>
          <div class="exercise-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-copy-open="${exId}">Copy My Answers</button>
          </div>
        </div>
        ${passageHtml}
        <div class="items-list">${rows}</div>
      </article>`;
  }

  return `
    <article class="exercise-card" id="card-${exId}">
      ${renderCardHeader(exId, cfg.letter, cfg.title, cfg.subtitle)}
      ${passageHtml}
      ${bankHtml}
      ${bodyHtml}
    </article>`;
}

function evaluateSection(sectionId, showVisual = true) {
  let correct = 0;
  let total = 0;
  let filled = 0;

  if (GENERIC_EXERCISES[sectionId]) {
    const cfg = GENERIC_EXERCISES[sectionId];
    if (cfg.type === "blanks" || cfg.type === "rewrite") {
      cfg.items.forEach((item) => {
        if (item.example) return;
        total++;
        const id = `${sectionId}_${item.num}`;
        const val = state.inputs[id] || "";
        if (val.trim()) filled++;
        const ok = isMatch(val, item.answers);
        if (ok) correct++;
        if (showVisual) {
          const input = document.querySelector(`input[data-id="${id}"]`);
          const row = document.getElementById(`row-${id}`);
          const hint = document.getElementById(`hint-${id}`);
          if (input && row && hint) {
            input.classList.remove("correct", "wrong");
            row.classList.remove("state-correct", "state-wrong");
            if (ok) {
              input.classList.add("correct");
              row.classList.add("state-correct");
              hint.hidden = true;
            } else {
              input.classList.add("wrong");
              row.classList.add("state-wrong");
              hint.textContent = `✓ ${item.answers[0]}`;
              hint.hidden = false;
            }
          }
        }
      });
    } else if (cfg.type === "choice") {
      cfg.items.forEach((item) => {
        if (item.example) return;
        total++;
        const key = `${sectionId}_${item.num}`;
        const picked = state.choices[key] || "";
        if (picked) filled++;
        const ok = picked === item.answer;
        if (ok) correct++;
        if (showVisual) {
          const row = document.getElementById(`row-${key}`);
          const hint = document.getElementById(`hint-${key}`);
          document.querySelectorAll(`button[data-choice-key="${key}"]`).forEach((b) => {
            b.classList.remove("correct", "wrong");
            if (b.dataset.choiceVal === picked) b.classList.add(ok ? "correct" : "wrong");
          });
          if (row && hint) {
            row.classList.remove("state-correct", "state-wrong");
            row.classList.add(ok ? "state-correct" : "state-wrong");
            if (ok) hint.hidden = true;
            else {
              hint.textContent = `✓ ${item.answer}`;
              hint.hidden = false;
            }
          }
        }
      });
    } else if (cfg.type === "match") {
      cfg.items.forEach((item) => {
        if (item.example) return;
        total++;
        const key = `${sectionId}_${item.num}`;
        const picked = state.choices[key] || "";
        if (picked) filled++;
        const ok = picked === item.answer;
        if (ok) correct++;
        if (showVisual) {
          const sel = document.querySelector(`select[data-match-key="${key}"]`);
          const row = document.getElementById(`row-${key}`);
          const hint = document.getElementById(`hint-${key}`);
          if (sel && row && hint) {
            sel.classList.remove("correct", "wrong");
            row.classList.remove("state-correct", "state-wrong");
            sel.classList.add(ok ? "correct" : "wrong");
            row.classList.add(ok ? "state-correct" : "state-wrong");
            if (ok) hint.hidden = true;
            else {
              hint.textContent = `✓ ${item.answer}`;
              hint.hidden = false;
            }
          }
        }
      });
    }

    const badge = document.getElementById(`score-${sectionId}`);
    if (badge) {
      badge.textContent = `${correct} / ${total}`;
      badge.classList.toggle("perfect", total > 0 && correct === total);
    }
    const resetWrongBtn = document.getElementById(`reset-wrong-${sectionId}`);
    if (resetWrongBtn) {
      resetWrongBtn.hidden = !(showVisual && correct < total);
    }
    return { filled, correct, total };
  }

  if (sectionId === "vocab3c" || sectionId === "grammar5b" || sectionId === "vocab1a" || sectionId === "vocab1b" || sectionId === "grammar4b") {
    const prefixMap = { vocab3c: "3c", grammar5b: "5b", vocab1a: "1a", vocab1b: "1b", grammar4b: "4b" };
    const pref = prefixMap[sectionId];
    DATA[sectionId].items.forEach((item) => {
      if (item.example) return;
      total++;
      const id = `${pref}_${item.num}`;
      const val = state.inputs[id] || "";
      if (val.trim()) filled++;
      const ok = isMatch(val, item.answers);
      if (ok) correct++;
      if (showVisual) {
        const input = document.querySelector(`input[data-id="${id}"]`);
        const row = document.getElementById(`row-${id}`);
        const hint = document.getElementById(`hint-${id}`);
        if (input && row && hint) {
          input.classList.remove("correct", "wrong");
          row.classList.remove("state-correct", "state-wrong");
          if (ok) {
            input.classList.add("correct");
            row.classList.add("state-correct");
            hint.hidden = true;
          } else {
            input.classList.add("wrong");
            row.classList.add("state-wrong");
            hint.textContent = `✓ ${item.answers[0]}`;
            hint.hidden = false;
          }
        }
      }
    });
  } else if (sectionId === "grammar5a") {
    DATA.grammar5a.items.forEach((item) => {
      if (item.example) return;
      total++;
      const key = `5a_${item.num}`;
      const indices = state.order[key] || [];
      if (indices.length > 0) filled++;
      const built = indices.map((i) => item.words[i]).join(" ");
      const ok = isMatch(built, item.answers);
      if (ok) correct++;
      if (showVisual) {
        const row = document.getElementById(`row-${key}`);
        const hint = document.getElementById(`hint-${key}`);
        if (row && hint) {
          row.classList.remove("state-correct", "state-wrong");
          if (ok) {
            row.classList.add("state-correct");
            hint.hidden = true;
          } else {
            row.classList.add("state-wrong");
            hint.textContent = `✓ ${item.prefix} ${item.answers[0]}${item.suffix}`;
            hint.hidden = false;
          }
        }
      }
    });
  } else if (sectionId === "grammar5c") {
    DATA.grammar5c.items.forEach((item) => {
      if (item.example) return;
      let itemAllOk = true;
      item.parts.forEach((p) => {
        if (typeof p === "object" && p.id) {
          total++;
          const val = state.inputs[p.id] || "";
          if (val.trim()) filled++;
          const ok = isMatch(val, p.answers);
          if (ok) correct++;
          else itemAllOk = false;
          if (showVisual) {
            const input = document.querySelector(`input[data-id="${p.id}"]`);
            const hint = document.getElementById(`hint-${p.id}`);
            if (input && hint) {
              input.classList.remove("correct", "wrong");
              if (ok) {
                input.classList.add("correct");
                hint.hidden = true;
              } else {
                input.classList.add("wrong");
                hint.textContent = `✓ ${p.answers[0]}`;
                hint.hidden = false;
              }
            }
          }
        }
      });
      if (showVisual) {
        const row = document.getElementById(`row-5c_${item.num}`);
        if (row) {
          row.classList.remove("state-correct", "state-wrong");
          row.classList.add(itemAllOk ? "state-correct" : "state-wrong");
        }
      }
    });
  } else if (sectionId === "vocab1c") {
    DATA.vocab1c.items.forEach((item) => {
      if (item.example) return;
      const key = `1c_${item.num}`;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id) {
          total++;
          const val = state.inputs[p.id] || "";
          if (val.trim()) filled++;
          const ok = isMatch(val, p.answers);
          if (ok) correct++;
          if (showVisual) {
            const input = document.querySelector(`input[data-id="${p.id}"]`);
            const hint = document.getElementById(`hint-${p.id}`);
            if (input && hint) {
              input.classList.remove("correct", "wrong");
              if (ok) {
                input.classList.add("correct");
                hint.hidden = true;
              } else {
                input.classList.add("wrong");
                hint.textContent = `✓ ${p.answers[0]}`;
                hint.hidden = false;
              }
            }
          }
        }
      });
      total++;
      const picked = state.meta[key] || "";
      if (picked) filled++;
      const metaOk = picked === item.metaAnswer;
      if (metaOk) correct++;
      if (showVisual) {
        const btns = document.querySelectorAll(`button[data-meta="${key}"]`);
        const hint = document.getElementById(`hint-meta-${key}`);
        btns.forEach((b) => {
          b.classList.remove("correct", "wrong");
          const ch = b.dataset.choice;
          if (ch === picked) {
            b.classList.add(metaOk ? "correct" : "wrong");
          }
        });
        if (hint) {
          if (metaOk) {
            hint.hidden = true;
          } else {
            hint.textContent = `Metaphorical sentence: (${item.metaAnswer})`;
            hint.hidden = false;
          }
        }
      }
    });
  } else if (sectionId === "pron2a") {
    DATA.pron2a.items.forEach((item) => {
      if (item.example) return;
      total++;
      const key = `2a_${item.num}`;
      const picked = state.choices[key] || "";
      if (picked || state.stress[`${key}_1`] !== undefined || state.stress[`${key}_2`] !== undefined) filled++;
      const ok = picked === item.sd;
      if (ok) correct++;
      if (showVisual) {
        const row = document.getElementById(`row-${key}`);
        const hint = document.getElementById(`hint-${key}`);
        const btns = document.querySelectorAll(`button[data-choice-key="${key}"]`);
        btns.forEach((b) => {
          b.classList.remove("correct", "wrong");
          if (b.dataset.choiceVal === picked) b.classList.add(ok ? "correct" : "wrong");
        });
        if (row && hint) {
          row.classList.remove("state-correct", "state-wrong");
          row.classList.add(ok ? "state-correct" : "state-wrong");
          if (ok) {
            hint.hidden = true;
          } else {
            hint.textContent = `✓ ${item.sd} (${item.w1[item.s1].toUpperCase()} / ${item.w2[item.s2].toUpperCase()})`;
            hint.hidden = false;
          }
        }
      }
    });
  } else if (sectionId === "lic3") {
    DATA.lic3.items.forEach((item) => {
      if (item.example) return;
      const key = `3_${item.num}`;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id) {
          total++;
          const val = state.inputs[p.id] || "";
          if (val.trim()) filled++;
          const ok = isMatch(val, p.answers);
          if (ok) correct++;
          if (showVisual) {
            const input = document.querySelector(`input[data-id="${p.id}"]`);
            const hint = document.getElementById(`hint-${p.id}`);
            if (input && hint) {
              input.classList.remove("correct", "wrong");
              if (ok) {
                input.classList.add("correct");
                hint.hidden = true;
              } else {
                input.classList.add("wrong");
                hint.textContent = `✓ ${p.answers[0]}`;
                hint.hidden = false;
              }
            }
          }
        }
      });
      [
        { subKey: `${key}a_pos`, ans: item.posA },
        { subKey: `${key}b_pos`, ans: item.posB }
      ].forEach(({ subKey, ans }) => {
        total++;
        const picked = state.choices[subKey] || "";
        if (picked) filled++;
        const ok = picked === ans;
        if (ok) correct++;
        if (showVisual) {
          const btns = document.querySelectorAll(`button[data-choice-key="${subKey}"]`);
          const hint = document.getElementById(`hint-${subKey}`);
          btns.forEach((b) => {
            b.classList.remove("correct", "wrong");
            if (b.dataset.choiceVal === picked) b.classList.add(ok ? "correct" : "wrong");
          });
          if (hint) {
            if (ok) hint.hidden = true;
            else {
              hint.textContent = `✓ ${ans}`;
              hint.hidden = false;
            }
          }
        }
      });
    });
  } else if (sectionId === "grammar4a") {
    DATA.grammar4a.items.forEach((item) => {
      if (item.example) return;
      total++;
      const key = `4a_${item.num}`;
      const picked = state.choices[key] || "";
      if (picked) filled++;
      const ok = picked === item.answer;
      if (ok) correct++;
      if (showVisual) {
        const row = document.getElementById(`row-${key}`);
        const hint = document.getElementById(`hint-${key}`);
        const btns = document.querySelectorAll(`button[data-choice-key="${key}"]`);
        btns.forEach((b) => {
          b.classList.remove("correct", "wrong");
          if (b.dataset.choiceVal === picked) b.classList.add(ok ? "correct" : "wrong");
        });
        if (row && hint) {
          row.classList.remove("state-correct", "state-wrong");
          row.classList.add(ok ? "state-correct" : "state-wrong");
          if (ok) hint.hidden = true;
          else {
            hint.textContent = `✓ ${item.answer}`;
            hint.hidden = false;
          }
        }
      }
    });
  }

  const badge = document.getElementById(`score-${sectionId}`);
  if (badge) {
    badge.textContent = `${correct} / ${total}`;
    badge.classList.toggle("perfect", total > 0 && correct === total);
  }
  const resetWrongBtn = document.getElementById(`reset-wrong-${sectionId}`);
  if (resetWrongBtn) {
    resetWrongBtn.hidden = !(showVisual && correct < total);
  }
  return { filled, correct, total };
}

function getExerciseProgress(exId) {
  if (GENERIC_EXERCISES[exId] && GENERIC_EXERCISES[exId].type === "open") {
    const items = GENERIC_EXERCISES[exId].items.filter((i) => !i.example);
    const filled = items.filter((i) => (state.inputs[`${exId}_${i.num}`] || "").trim().length > 0).length;
    const total = items.length;
    const status = filled === total ? "done" : filled > 0 ? "partial" : "todo";
    return { filled, correct: filled, total, status, isOpen: true };
  }
  if (exId === "grammar5d") {
    const filled = (state.open5d || []).filter((x) => (x.text || "").trim().length > 0).length;
    const total = 6;
    const status = filled === total ? "done" : filled > 0 ? "partial" : "todo";
    return { filled, correct: filled, total, status, isOpen: true };
  }
  if (exId === "grammar4c") {
    const filled = (state.open4c || []).filter((x) => (x || "").trim().length > 0).length;
    const total = 8;
    const status = filled === total ? "done" : filled > 0 ? "partial" : "todo";
    return { filled, correct: filled, total, status, isOpen: true };
  }
  const res = evaluateSection(exId, false);
  let status = "todo";
  if (res.total > 0 && res.correct === res.total) status = "done";
  else if (res.filled > 0) status = "partial";
  return { ...res, status, isOpen: false };
}

function showAnswersForSection(sectionId) {
  if (GENERIC_EXERCISES[sectionId]) {
    const cfg = GENERIC_EXERCISES[sectionId];
    cfg.items.forEach((item) => {
      if (item.example) return;
      const key = `${sectionId}_${item.num}`;
      if (cfg.type === "blanks" || cfg.type === "rewrite") state.inputs[key] = item.answers[0];
      else if (cfg.type === "choice" || cfg.type === "match") state.choices[key] = item.answer;
    });
    state.checked[sectionId] = true;
    saveState();
    renderApp();
    showToast("Answers revealed.");
    return;
  }
  if (sectionId === "vocab3c" || sectionId === "grammar5b" || sectionId === "vocab1a" || sectionId === "vocab1b" || sectionId === "grammar4b") {
    const prefixMap = { vocab3c: "3c", grammar5b: "5b", vocab1a: "1a", vocab1b: "1b", grammar4b: "4b" };
    const pref = prefixMap[sectionId];
    DATA[sectionId].items.forEach((item) => {
      if (item.example) return;
      state.inputs[`${pref}_${item.num}`] = item.answers[0];
    });
  } else if (sectionId === "grammar5a") {
    DATA.grammar5a.items.forEach((item) => {
      if (item.example) return;
      const targetWords = item.answers[0].split(" ");
      const used = new Set();
      const orderIdx = [];
      targetWords.forEach((tw) => {
        const idx = item.words.findIndex((w, i) => !used.has(i) && w.toLowerCase() === tw.toLowerCase());
        if (idx !== -1) {
          used.add(idx);
          orderIdx.push(idx);
        }
      });
      state.order[`5a_${item.num}`] = orderIdx;
    });
  } else if (sectionId === "grammar5c") {
    DATA.grammar5c.items.forEach((item) => {
      if (item.example) return;
      item.parts.forEach((p) => {
        if (typeof p === "object" && p.id) state.inputs[p.id] = p.answers[0];
      });
    });
  } else if (sectionId === "vocab1c") {
    DATA.vocab1c.items.forEach((item) => {
      if (item.example) return;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id) state.inputs[p.id] = p.answers[0];
      });
      state.meta[`1c_${item.num}`] = item.metaAnswer;
    });
  } else if (sectionId === "pron2a") {
    DATA.pron2a.items.forEach((item) => {
      if (item.example) return;
      const key = `2a_${item.num}`;
      state.stress[`${key}_1`] = item.s1;
      state.stress[`${key}_2`] = item.s2;
      state.choices[key] = item.sd;
    });
  } else if (sectionId === "lic3") {
    DATA.lic3.items.forEach((item) => {
      if (item.example) return;
      const key = `3_${item.num}`;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id) state.inputs[p.id] = p.answers[0];
      });
      state.choices[`${key}a_pos`] = item.posA;
      state.choices[`${key}b_pos`] = item.posB;
    });
  } else if (sectionId === "grammar4a") {
    DATA.grammar4a.items.forEach((item) => {
      if (item.example) return;
      state.choices[`4a_${item.num}`] = item.answer;
    });
  }
  state.checked[sectionId] = true;
  saveState();
  renderApp();
  showToast("Answers revealed.");
}

function resetSection(sectionId) {
  if (GENERIC_EXERCISES[sectionId]) {
    const cfg = GENERIC_EXERCISES[sectionId];
    cfg.items.forEach((item) => {
      if (item.example) return;
      const key = `${sectionId}_${item.num}`;
      delete state.inputs[key];
      delete state.choices[key];
    });
    delete state.checked[sectionId];
    saveState();
    renderApp();
    showToast("Section cleared.");
    return;
  }
  if (sectionId === "vocab3c" || sectionId === "grammar5b" || sectionId === "vocab1a" || sectionId === "vocab1b" || sectionId === "grammar4b") {
    const prefixMap = { vocab3c: "3c", grammar5b: "5b", vocab1a: "1a", vocab1b: "1b", grammar4b: "4b" };
    const pref = prefixMap[sectionId];
    DATA[sectionId].items.forEach((item) => {
      if (!item.example) delete state.inputs[`${pref}_${item.num}`];
    });
  } else if (sectionId === "grammar5a") {
    DATA.grammar5a.items.forEach((item) => {
      if (!item.example) delete state.order[`5a_${item.num}`];
    });
  } else if (sectionId === "grammar5c") {
    DATA.grammar5c.items.forEach((item) => {
      if (item.example) return;
      item.parts.forEach((p) => {
        if (typeof p === "object" && p.id) delete state.inputs[p.id];
      });
    });
  } else if (sectionId === "vocab1c") {
    DATA.vocab1c.items.forEach((item) => {
      if (item.example) return;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id) delete state.inputs[p.id];
      });
      delete state.meta[`1c_${item.num}`];
    });
  } else if (sectionId === "pron2a") {
    DATA.pron2a.items.forEach((item) => {
      if (item.example) return;
      const key = `2a_${item.num}`;
      delete state.stress[`${key}_1`];
      delete state.stress[`${key}_2`];
      delete state.choices[key];
    });
  } else if (sectionId === "lic3") {
    DATA.lic3.items.forEach((item) => {
      if (item.example) return;
      const key = `3_${item.num}`;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id) delete state.inputs[p.id];
      });
      delete state.choices[`${key}a_pos`];
      delete state.choices[`${key}b_pos`];
    });
  } else if (sectionId === "grammar4a") {
    DATA.grammar4a.items.forEach((item) => {
      if (!item.example) delete state.choices[`4a_${item.num}`];
    });
  }
  delete state.checked[sectionId];
  saveState();
  renderApp();
  showToast("Section cleared.");
}

function resetWrongForSection(sectionId) {
  let cleared = 0;

  if (GENERIC_EXERCISES[sectionId]) {
    const cfg = GENERIC_EXERCISES[sectionId];
    cfg.items.forEach((item) => {
      if (item.example) return;
      const key = `${sectionId}_${item.num}`;
      if (cfg.type === "blanks" || cfg.type === "rewrite") {
        if (!isMatch(state.inputs[key] || "", item.answers)) {
          if ((state.inputs[key] || "").trim()) cleared++;
          delete state.inputs[key];
        }
      } else if (cfg.type === "choice" || cfg.type === "match") {
        if ((state.choices[key] || "") !== item.answer) {
          if (state.choices[key]) cleared++;
          delete state.choices[key];
        }
      }
    });
    delete state.checked[sectionId];
    saveState();
    renderApp();
    showToast(cleared > 0 ? `Reset ${cleared} wrong answer(s) — try again!` : "No wrong answers to reset.");
    return;
  }

  if (sectionId === "vocab3c" || sectionId === "grammar5b" || sectionId === "vocab1a" || sectionId === "vocab1b" || sectionId === "grammar4b") {
    const prefixMap = { vocab3c: "3c", grammar5b: "5b", vocab1a: "1a", vocab1b: "1b", grammar4b: "4b" };
    const pref = prefixMap[sectionId];
    DATA[sectionId].items.forEach((item) => {
      if (item.example) return;
      const id = `${pref}_${item.num}`;
      if (!isMatch(state.inputs[id] || "", item.answers)) {
        if ((state.inputs[id] || "").trim()) cleared++;
        delete state.inputs[id];
      }
    });
  } else if (sectionId === "grammar5a") {
    DATA.grammar5a.items.forEach((item) => {
      if (item.example) return;
      const key = `5a_${item.num}`;
      const indices = state.order[key] || [];
      const built = indices.map((i) => item.words[i]).join(" ");
      if (!isMatch(built, item.answers)) {
        if (indices.length > 0) cleared++;
        delete state.order[key];
      }
    });
  } else if (sectionId === "grammar5c") {
    DATA.grammar5c.items.forEach((item) => {
      if (item.example) return;
      item.parts.forEach((p) => {
        if (typeof p === "object" && p.id && !isMatch(state.inputs[p.id] || "", p.answers)) {
          if ((state.inputs[p.id] || "").trim()) cleared++;
          delete state.inputs[p.id];
        }
      });
    });
  } else if (sectionId === "vocab1c") {
    DATA.vocab1c.items.forEach((item) => {
      if (item.example) return;
      const key = `1c_${item.num}`;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id && !isMatch(state.inputs[p.id] || "", p.answers)) {
          if ((state.inputs[p.id] || "").trim()) cleared++;
          delete state.inputs[p.id];
        }
      });
      if ((state.meta[key] || "") !== item.metaAnswer) {
        if (state.meta[key]) cleared++;
        delete state.meta[key];
      }
    });
  } else if (sectionId === "pron2a") {
    DATA.pron2a.items.forEach((item) => {
      if (item.example) return;
      const key = `2a_${item.num}`;
      if ((state.choices[key] || "") !== item.sd) {
        if (state.choices[key] || state.stress[`${key}_1`] !== undefined || state.stress[`${key}_2`] !== undefined) cleared++;
        delete state.choices[key];
        delete state.stress[`${key}_1`];
        delete state.stress[`${key}_2`];
      }
    });
  } else if (sectionId === "lic3") {
    DATA.lic3.items.forEach((item) => {
      if (item.example) return;
      const key = `3_${item.num}`;
      [...item.a, ...item.b].forEach((p) => {
        if (typeof p === "object" && p.id && !isMatch(state.inputs[p.id] || "", p.answers)) {
          if ((state.inputs[p.id] || "").trim()) cleared++;
          delete state.inputs[p.id];
        }
      });
      if ((state.choices[`${key}a_pos`] || "") !== item.posA) {
        if (state.choices[`${key}a_pos`]) cleared++;
        delete state.choices[`${key}a_pos`];
      }
      if ((state.choices[`${key}b_pos`] || "") !== item.posB) {
        if (state.choices[`${key}b_pos`]) cleared++;
        delete state.choices[`${key}b_pos`];
      }
    });
  } else if (sectionId === "grammar4a") {
    DATA.grammar4a.items.forEach((item) => {
      if (item.example) return;
      const key = `4a_${item.num}`;
      if ((state.choices[key] || "") !== item.answer) {
        if (state.choices[key]) cleared++;
        delete state.choices[key];
      }
    });
  }

  delete state.checked[sectionId];
  saveState();
  renderApp();
  showToast(cleared > 0 ? `Reset ${cleared} wrong answer(s) — try again!` : "No wrong answers to reset.");
}

function updateScoresAndBanks() {
  let totalCorrect = 0;
  let totalAll = 0;

  GRADED_SECTIONS.forEach((sec) => {
    const isVisible = currentView === sec;
    const res = evaluateSection(sec, isVisible && Boolean(state.checked[sec]));
    totalCorrect += res.correct;
    totalAll += res.total;
  });

  const scoreEl = document.getElementById("global-score-text");
  if (scoreEl) scoreEl.textContent = `${totalCorrect} / ${totalAll} correct`;
  const pct = totalAll ? Math.round((totalCorrect / totalAll) * 100) : 0;
  const barEl = document.getElementById("global-progress-fill");
  if (barEl) barEl.style.width = `${pct}%`;

  // Dim used word-bank chips dynamically
  ["grammar5c", "vocab1a", "vocab1c", "lic3", ...GENERIC_WORD_BANKS].forEach((secId) => {
    const allInputs = Array.from(document.querySelectorAll(`input[data-section="${secId}"]`))
      .map((el) => normalize(el.value))
      .join(" | ");
    document.querySelectorAll(`.word-chip[data-bank="${secId}"]`).forEach((chip) => {
      if (chip.disabled) return;
      const w = normalize(chip.dataset.word);
      const base = w.split(" ")[0];
      const isUsed = allInputs.includes(w) || (secId === "vocab1c" && base.length > 3 && allInputs.includes(base.slice(0, -1)));
      chip.classList.toggle("used", isUsed);
    });
  });
}

/* ============================================================
   Main Menu & Exercise View Renderers
   ============================================================ */
function renderSingleCard(exId) {
  if (GENERIC_EXERCISES[exId]) return renderGenericExercise(exId);
  if (exId === "pron2a") return renderPron2a();
  if (exId === "lic3") return renderLic3();
  if (exId === "grammar4a") return renderGrammar4a();
  if (exId === "grammar4b") return renderGrammar4b();
  if (exId === "grammar4c") return renderGrammar4c();

  const temp = document.createElement("div");
  if (exId === "vocab3c") temp.innerHTML = renderVocab3c();
  else if (exId.startsWith("grammar5")) temp.innerHTML = renderGrammar5();
  else temp.innerHTML = renderVocab3B();
  const card = temp.querySelector(`#card-${exId}`);
  return card ? card.outerHTML : "";
}

function renderMainMenu() {
  let allDone = 0;
  let allPartial = 0;
  const totalExCount = ALL_EXERCISES.length;

  const progressMap = {};
  ALL_EXERCISES.forEach((ex) => {
    const p = getExerciseProgress(ex.id);
    progressMap[ex.id] = p;
    if (p.status === "done") allDone++;
    else if (p.status === "partial") allPartial++;
  });

  const q = normalize(menuSearch);
  const isFiltering = Boolean(q) || menuFilter !== "all";

  const controlsHtml = `
    <div class="dashboard-controls">
      <div class="stats-strip">
        <div class="stat-tile">
          <span class="stat-value green">${allDone}</span>
          <span class="stat-label">✓ Rezolvate</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value yellow">${allPartial}</span>
          <span class="stat-label">◐ Parțial</span>
        </div>
        <div class="stat-tile">
          <span class="stat-value blue">${totalExCount}</span>
          <span class="stat-label">Total exerciții</span>
        </div>
      </div>

      <div class="search-filter-row">
        <div class="search-input-wrap">
          <span class="search-icon" aria-hidden="true">🔍</span>
          <input type="search" id="menu-search-input" class="search-input" value="${escapeHtml(menuSearch)}" placeholder="Caută unitate, pagină (ex: p. 44, inversion, 9B)..." autocomplete="off" />
        </div>
        <div class="filter-pills">
          <button type="button" class="filter-pill ${menuFilter === "all" ? "active" : ""}" data-menu-filter="all">Toate</button>
          <button type="button" class="filter-pill ${menuFilter === "todo" ? "active" : ""}" data-menu-filter="todo">Noi</button>
          <button type="button" class="filter-pill ${menuFilter === "partial" ? "active" : ""}" data-menu-filter="partial">Parțial</button>
          <button type="button" class="filter-pill ${menuFilter === "done" ? "active" : ""}" data-menu-filter="done">Gata</button>
        </div>
      </div>
    </div>
  `;

  const renderGroupSection = (group) => {
    let completedCount = 0;
    group.exercises.forEach((ex) => {
      if (progressMap[ex.id].status === "done") completedCount++;
    });

    const visibleExercises = group.exercises.filter((ex) => {
      const prog = progressMap[ex.id];
      if (menuFilter !== "all" && prog.status !== menuFilter) return false;
      if (!q) return true;
      const hay = normalize(`${group.title} ${group.subtitle} ${ex.unit} ${ex.code} ${ex.page} ${ex.title} ${ex.desc}`);
      return hay.includes(q);
    });

    if (isFiltering && visibleExercises.length === 0) return "";

    const cardsHtml = visibleExercises
      .map((ex) => {
        const prog = progressMap[ex.id];
        const statusMeta =
          prog.status === "done"
            ? { cls: "done", label: "✓ Rezolvat" }
            : prog.status === "partial"
            ? { cls: "partial", label: "◐ Parțial" }
            : { cls: "todo", label: "○ Neînceput" };

        const unitCls =
          ex.unit.includes("&") || ex.unit.includes("1–") || ex.unit.startsWith("CE") || ex.unit.startsWith("Rev")
            ? "badge-rev"
            : group.category === "previous"
            ? "badge-prev"
            : ex.unit.startsWith("4") || ex.unit.startsWith("7") || ex.unit.startsWith("9")
            ? "badge-u4"
            : ex.unit.endsWith("B")
            ? "badge-3b"
            : "badge-3a";
        const progressLabel = prog.isOpen
          ? `${prog.filled} / ${prog.total} scrise`
          : `${prog.correct} / ${prog.total} corecte`;

        return `
          <button type="button" class="menu-card status-${prog.status}" data-open-ex="${ex.id}">
            <div class="menu-card-top">
              <div class="menu-card-badges">
                <span class="badge ${unitCls}" style="padding:3px 7px;font-size:0.72rem;">${ex.unit} · ${ex.code}</span>
                <span class="menu-page-tag">${ex.page}</span>
              </div>
              <span class="status-badge ${statusMeta.cls}">${statusMeta.label}</span>
            </div>
            <div class="menu-card-title">${ex.title}</div>
            <div class="menu-card-desc">${ex.desc}</div>
            <div class="menu-card-footer">
              <span>${progressLabel}</span>
              <span>Deschide →</span>
            </div>
          </button>`;
      })
      .join("");

    const isOpen = isFiltering || expandedGroups.has(group.id);

    return `
      <section class="homework-group">
        <button type="button" class="group-header ${group.style} ${isOpen ? "expanded" : ""}" data-toggle-group="${group.id}" aria-expanded="${isOpen}">
          <div>
            <h2>${group.title}</h2>
            <p class="subtitle">${group.subtitle}</p>
          </div>
          <div class="group-meta">
            <span class="group-progress-badge">${completedCount} / ${group.exercises.length}</span>
            <span class="group-chevron" aria-hidden="true">▸</span>
          </div>
        </button>
        <div class="menu-grid" ${isOpen ? "" : "hidden"}>${cardsHtml}</div>
      </section>`;
  };

  const previousGroups = HOMEWORK_GROUPS.filter((g) => g.category === "previous");
  const mainGroups = HOMEWORK_GROUPS.filter((g) => g.category !== "previous");

  const prevGroupsHtml = previousGroups.map(renderGroupSection).filter(Boolean).join("");
  const mainGroupsHtml = mainGroups.map(renderGroupSection).filter(Boolean).join("");

  let prevCategoryHtml = "";
  if (previousGroups.length > 0 && (!isFiltering || prevGroupsHtml)) {
    let prevDone = 0;
    let prevTotal = 0;
    previousGroups.forEach((g) => {
      g.exercises.forEach((ex) => {
        prevTotal++;
        if (progressMap[ex.id].status === "done") prevDone++;
      });
    });
    const prevCatOpen = isFiltering || previousCategoryOpen;
    prevCategoryHtml = `
      <section class="category-panel category-previous">
        <button type="button" class="category-header ${prevCatOpen ? "expanded" : ""}" id="toggle-prev-category" aria-expanded="${prevCatOpen}">
          <div class="category-header-left">
            <span class="category-icon" aria-hidden="true">📚</span>
            <div>
              <span class="category-kicker">Categorie aparte</span>
              <h2>Teme precedente · Unitățile 1, 2, 3A &amp; 3B (Part 1)</h2>
              <p class="subtitle">Exercițiile anterioare &amp; Temele 21.12 / 23.12.2026 (Unit 1A–3B, WB pp. 4–22)</p>
            </div>
          </div>
          <div class="group-meta">
            <span class="group-progress-badge">${prevDone} / ${prevTotal}</span>
            <span class="group-chevron" aria-hidden="true">▸</span>
          </div>
        </button>
        <div class="category-body" ${prevCatOpen ? "" : "hidden"}>
          ${prevGroupsHtml}
        </div>
      </section>`;
  }

  const mainSectionHtml = mainGroupsHtml
    ? `<div class="category-divider"><span>Teme curente &amp; următoare (WB pp. 22–73)</span></div>${mainGroupsHtml}`
    : "";

  const combinedHtml = prevCategoryHtml + mainSectionHtml;

  return controlsHtml + (combinedHtml || `<div class="empty-search">Niciun exercițiu nu corespunde filtrului ales.</div>`);
}

function renderExerciseView(exId) {
  const idx = ALL_EXERCISES.findIndex((e) => e.id === exId);
  const ex = ALL_EXERCISES[idx];
  const prev = idx > 0 ? ALL_EXERCISES[idx - 1] : null;
  const next = idx < ALL_EXERCISES.length - 1 ? ALL_EXERCISES[idx + 1] : null;

  return `
    <div class="exercise-nav-bar">
      <button type="button" class="btn btn-secondary btn-sm" id="back-to-menu-btn">← Meniu principal</button>
      <div class="exercise-nav-breadcrumb">
        ${ex ? `${ex.groupTitle} · <strong>${ex.unit} ${ex.code}</strong> (${ex.page})` : ""}
      </div>
      <div class="exercise-nav-arrows">
        <button type="button" class="btn btn-secondary btn-sm" data-open-ex="${prev ? prev.id : ""}" ${prev ? "" : "disabled"}>← Anterior</button>
        <button type="button" class="btn btn-secondary btn-sm" data-open-ex="${next ? next.id : ""}" ${next ? "" : "disabled"}>Următorul →</button>
      </div>
    </div>
    ${renderSingleCard(exId)}
  `;
}

function renderApp() {
  const root = document.getElementById("app-root");
  if (currentView === "menu") {
    root.innerHTML = renderMainMenu();
  } else {
    root.innerHTML = renderExerciseView(currentView);
  }
  updateScoresAndBanks();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme || "dark");
  document.getElementById("theme-icon").textContent = state.theme === "light" ? "🌙" : "☀️";
}

function initEvents() {
  const root = document.getElementById("app-root");

  // Track focused input for word-bank click insertion
  root.addEventListener("focusin", (e) => {
    if (e.target.matches("input.blank-input")) {
      lastFocusedInput = e.target;
    }
  });

  // Save text inputs live
  root.addEventListener("input", (e) => {
    if (e.target.id === "menu-search-input") {
      menuSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderApp();
      const input = document.getElementById("menu-search-input");
      if (input) {
        input.focus();
        if (pos !== null) input.setSelectionRange(pos, pos);
      }
      return;
    }
    if (e.target.matches("input.blank-input")) {
      const id = e.target.dataset.id;
      const sec = e.target.dataset.section;
      state.inputs[id] = e.target.value;
      delete state.checked[sec];
      e.target.classList.remove("correct", "wrong");
      saveState();
      updateScoresAndBanks();
    } else if (e.target.matches("textarea[data-open-text]")) {
      const idx = Number(e.target.dataset.openText);
      state.open5d[idx].text = e.target.value;
      saveState();
    } else if (e.target.matches("input[data-open-4c]")) {
      const idx = Number(e.target.dataset.open4c);
      if (!Array.isArray(state.open4c)) state.open4c = Array.from({ length: 8 }, () => "");
      state.open4c[idx] = e.target.value;
      saveState();
    }
  });

  root.addEventListener("change", (e) => {
    if (e.target.matches("select[data-open-q]")) {
      const idx = Number(e.target.dataset.openQ);
      state.open5d[idx].q = Number(e.target.value);
      saveState();
    } else if (e.target.matches("select[data-match-key]")) {
      const key = e.target.dataset.matchKey;
      const sec = e.target.dataset.section;
      state.choices[key] = e.target.value;
      if (sec) delete state.checked[sec];
      saveState();
      renderApp();
    }
  });

  // Click delegation
  root.addEventListener("click", (e) => {
    const filterBtn = e.target.closest("button[data-menu-filter]");
    if (filterBtn) {
      menuFilter = filterBtn.dataset.menuFilter;
      renderApp();
      return;
    }

    if (e.target.closest("#toggle-prev-category")) {
      previousCategoryOpen = !previousCategoryOpen;
      renderApp();
      return;
    }

    const toggleGroupBtn = e.target.closest("button[data-toggle-group]");
    if (toggleGroupBtn) {
      const gid = toggleGroupBtn.dataset.toggleGroup;
      if (expandedGroups.has(gid)) expandedGroups.delete(gid);
      else expandedGroups.add(gid);
      renderApp();
      return;
    }

    const openExBtn = e.target.closest("button[data-open-ex]");
    if (openExBtn && openExBtn.dataset.openEx && !openExBtn.disabled) {
      currentView = openExBtn.dataset.openEx;
      lastFocusedInput = null;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (e.target.closest("#back-to-menu-btn")) {
      currentView = "menu";
      lastFocusedInput = null;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const stressBtn = e.target.closest("button[data-stress-key]");
    if (stressBtn && !stressBtn.disabled) {
      const sKey = stressBtn.dataset.stressKey;
      state.stress[sKey] = Number(stressBtn.dataset.sylIdx);
      delete state.checked.pron2a;
      saveState();
      renderApp();
      return;
    }

    const choiceBtn = e.target.closest("button[data-choice-key]");
    if (choiceBtn && !choiceBtn.disabled) {
      const cKey = choiceBtn.dataset.choiceKey;
      const sec = choiceBtn.dataset.section;
      state.choices[cKey] = choiceBtn.dataset.choiceVal;
      if (sec) delete state.checked[sec];
      saveState();
      renderApp();
      return;
    }

    const hintBtn = e.target.closest("button[data-hint-toggle]");
    if (hintBtn) {
      const key = hintBtn.dataset.hintToggle;
      const box = document.getElementById(`hintbox-${key}`);
      if (openHints.has(key)) {
        openHints.delete(key);
        hintBtn.classList.remove("active");
        if (box) box.hidden = true;
      } else {
        openHints.add(key);
        hintBtn.classList.add("active");
        if (box) box.hidden = false;
      }
      return;
    }

    const actionBtn = e.target.closest("button[data-action]");
    if (actionBtn) {
      const { action, section } = actionBtn.dataset;
      if (action === "check") {
        state.checked[section] = true;
        saveState();
        const res = evaluateSection(section, true);
        updateScoresAndBanks();
        showToast(`${res.correct} / ${res.total} correct!`);
      } else if (action === "reset-wrong") {
        resetWrongForSection(section);
      } else if (action === "show") {
        showAnswersForSection(section);
      } else if (action === "reset") {
        resetSection(section);
      }
      return;
    }

    // Word bank click -> insert into focused input (or first empty input in that section)
    const chip = e.target.closest(".word-chip");
    if (chip && !chip.disabled) {
      const secId = chip.dataset.bank;
      let target =
        lastFocusedInput && lastFocusedInput.dataset.section === secId
          ? lastFocusedInput
          : Array.from(document.querySelectorAll(`input[data-section="${secId}"]`)).find((i) => !i.value.trim());
      if (target) {
        target.value = target.value ? `${target.value.trim()} ${chip.dataset.word}` : chip.dataset.word;
        target.dispatchEvent(new Event("input", { bubbles: true }));
        target.focus();
      } else {
        showToast("Click a blank first to insert the word.");
      }
      return;
    }

    // 5a word order tiles
    const addTile = e.target.closest("button[data-order-add]");
    if (addTile && !addTile.disabled) {
      const key = addTile.dataset.orderAdd;
      const idx = Number(addTile.dataset.idx);
      state.order[key] = [...(state.order[key] || []), idx];
      delete state.checked.grammar5a;
      saveState();
      renderApp();
      return;
    }

    const remTile = e.target.closest("button[data-order-remove]");
    if (remTile) {
      const key = remTile.dataset.orderRemove;
      const pos = Number(remTile.dataset.pos);
      const arr = [...(state.order[key] || [])];
      arr.splice(pos, 1);
      state.order[key] = arr;
      delete state.checked.grammar5a;
      saveState();
      renderApp();
      return;
    }

    const clearOrder = e.target.closest("button[data-order-clear]");
    if (clearOrder) {
      const key = clearOrder.dataset.orderClear;
      state.order[key] = [];
      delete state.checked.grammar5a;
      saveState();
      renderApp();
      return;
    }

    // 1c metaphorical circle toggle
    const metaBtn = e.target.closest("button[data-meta]");
    if (metaBtn && !metaBtn.disabled) {
      const key = metaBtn.dataset.meta;
      state.meta[key] = metaBtn.dataset.choice;
      delete state.checked.vocab1c;
      saveState();
      renderApp();
      return;
    }

    // Copy 5d answers
    if (e.target.id === "copy-5d-btn") {
      const lines = state.open5d.map((item, i) => {
        const qLabel = DATA.grammar5d.questionOptions[Number(item.q) - 1] || `Q${item.q}`;
        return `${i + 1}. ${qLabel}\n   ${item.text.trim() || "(no answer yet)"}`;
      });
      navigator.clipboard?.writeText(lines.join("\n\n")).then(() => {
        showToast("Copied your 6 answers to clipboard!");
      });
      return;
    }

    // Copy generic open answers
    const copyOpenBtn = e.target.closest("button[data-copy-open]");
    if (copyOpenBtn) {
      const exId = copyOpenBtn.dataset.copyOpen;
      const cfg = GENERIC_EXERCISES[exId];
      if (cfg) {
        const lines = cfg.items
          .filter((i) => !i.example)
          .map((item) => {
            const ans = (state.inputs[`${exId}_${item.num}`] || "").trim() || "(no answer yet)";
            return `${item.num}. ${item.prompt} ${ans}`;
          });
        navigator.clipboard?.writeText(lines.join("\n")).then(() => {
          showToast("Copied your answers to clipboard!");
        });
      }
      return;
    }

    // Copy 4c answers
    if (e.target.id === "copy-4c-btn") {
      const lines = DATA.grammar4c.items.map((item, i) => {
        const ans = (state.open4c && state.open4c[i] ? state.open4c[i].trim() : "") || "(no answer yet)";
        return `${item.num}. ${item.prompt} ${ans}`;
      });
      navigator.clipboard?.writeText(lines.join("\n")).then(() => {
        showToast("Copied your 8 sentences to clipboard!");
      });
    }
  });

  // Brand click -> return to Main Menu
  const brandBtn = document.getElementById("brand-home-btn");
  if (brandBtn) {
    brandBtn.addEventListener("click", () => {
      currentView = "menu";
      lastFocusedInput = null;
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Theme toggle
  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveTheme();
    applyTheme();
  });

  // Auth modal & controls
  document.getElementById("open-auth-btn").addEventListener("click", () => openAuthModal("signin"));
  document.getElementById("banner-signin-btn").addEventListener("click", () => openAuthModal("signin"));
  document.getElementById("close-auth-btn").addEventListener("click", closeAuthModal);
  document.getElementById("continue-guest-btn").addEventListener("click", () => {
    closeAuthModal();
    showToast("Guest mode active — answers won't be saved.");
  });

  document.getElementById("auth-modal").addEventListener("click", (e) => {
    if (e.target.id === "auth-modal") closeAuthModal();
  });

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => openAuthModal(tab.dataset.authMode));
  });

  document.getElementById("sign-out-btn").addEventListener("click", async () => {
    if (!sbClient) return;
    await sbClient.auth.signOut();
  });

  document.getElementById("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("auth-error");
    const infoEl = document.getElementById("auth-info");
    const submitBtn = document.getElementById("auth-submit-btn");
    errEl.hidden = true;
    infoEl.hidden = true;

    if (!sbClient) {
      errEl.textContent = "Database not configured yet. Connect Supabase in Vercel Environment Variables first.";
      errEl.hidden = false;
      return;
    }

    const email = document.getElementById("auth-email").value.trim();
    const password = document.getElementById("auth-password").value;
    const fullName = document.getElementById("auth-name").value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = authMode === "signup" ? "Creating..." : "Signing in...";

    try {
      if (authMode === "signup") {
        const { data, error } = await sbClient.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin
          }
        });
        if (error) throw error;
        if (data?.session) {
          closeAuthModal();
          showToast("Account created & signed in!");
        } else {
          infoEl.textContent = "Account created! Please check your email to confirm, then sign in.";
          infoEl.hidden = false;
        }
      } else {
        const { error } = await sbClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      errEl.textContent = err.message || "Authentication failed.";
      errEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = authMode === "signup" ? "Create Account" : "Sign In";
    }
  });

  // Print
  document.getElementById("print-btn").addEventListener("click", () => window.print());

  // Footer global Check All / Reset All
  document.getElementById("check-all-btn").addEventListener("click", () => {
    GRADED_SECTIONS.forEach((s) => {
      state.checked[s] = true;
    });
    saveState();
    renderApp();
    showToast("All exercises checked!");
  });

  document.getElementById("reset-all-btn").addEventListener("click", () => {
    if (!confirm("Reset all your answers across every exercise?")) return;
    const theme = state.theme;
    state = { ...createEmptyProgress(), theme };
    saveState();
    renderApp();
    showToast("All progress reset.");
  });
}

applyTheme();
initEvents();
renderApp();
updateAuthUI();
initSupabase();
