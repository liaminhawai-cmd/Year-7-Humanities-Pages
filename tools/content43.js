/* Ancient China 4.3, Qin Shi Huang: the content shared by the printed booklet (private repository,
   lesson-4-3-build), the bump it up wall (history/qin/) and the online version (history/qin/accessible.html).
   Edit here and rebuild those three; do not edit their outputs by hand.

   The class reads the textbook (Oxford Big Ideas 7, pages 396 to 397). Its text is not copied anywhere here:
   the questions point at its sections, and READING is a plain retelling for students who need it read aloud,
   written from English Wikipedia "Qin Shi Huang" (revision 1387053521) and "Burning of books and burying of
   scholars" (revision 1383287853), saved in the private repository's lesson-4-3-build/texts.

   Sources: two public-domain album paintings on Wikimedia Commons, both credited there to Jane Portal (ed.),
   The First Emperor: China's Terracotta Army (Harvard University Press, 2007):
   A "QinShiHuang19century.jpg" (19th-century portrait with Korean colophons, a copy of a 1609 Chinese portrait),
   B "Burning of books and burying of scholars.jpg" (18th-century album painting).
   The translation of Source A's inscription is ours and needs a check by a reader of Chinese.

   House voice for the examples: literacy climbs through vocabulary and the precision of the judgement, not
   through sentence length; one main idea per sentence, at most one joining clause; people and things are the
   subjects; no LLM tells. No em dashes anywhere. */
module.exports = {
  id: "4.3", title: "Qin Shi Huang: two views", password: "legalism",
  question: "How do Sources A and B show Qin Shi Huang differently, and how far can we trust each one?",
  textbook: "Oxford Big Ideas 7 (Geography | History), pages 396 to 397, and Oxford Big Ideas Humanities 7 (Victorian Curriculum), page 424",

  /* The China vocab hub's 4.3 words, word for word (history/daily-life/vocab-data.js). */
  words: [
    ["Standardisation", "Making things the same everywhere by setting one standard, such as one system of measures, money or writing."],
    ["Forced labour", "Work that people are made to do with no choice, often with no pay and in harsh conditions."],
    ["Censorship", "Controlling what people may read, say or write, by banning ideas that the ruler or government dislikes."],
    ["Tyrant", "A ruler who holds total power and uses it in a cruel or unfair way."],
    ["Legalism", "A belief that people are best controlled by strict laws, with rewards for those who obey and harsh punishments for those who do not."],
    ["Reform", "A change made to improve how something is run."],
    ["Universal", "Used or shared by everyone, in every place."]],

  /* Part 1: the reading. Each section names the textbook heading and page; "read" is the plain retelling. */
  reading: [
    { n: 1, title: "Early life", page: 396, heading: "Early life",
      read: ["Qin Shi Huang was born in 259 BCE. His name was Ying Zheng.",
             "He became king of the state of Qin when he was 13, so at first other people helped him rule.",
             "When he was older he went to war against the other six kingdoms. By 221 BCE he ruled them all.",
             "He gave himself a new title, Qin Shi Huang: the first emperor of China."],
      qs: [
        { id: "1a", kind: "fact", m: 1, min: 2, q: "How old was Ying Zheng when he became king of Qin?", stems: ["He was "], a: "13 (1). [Early life]" },
        { id: "1b", kind: "link", m: 2, min: 8, q: "How did he become the first emperor of China?", stems: ["He defeated ", "By 221 BCE ", "Then he called himself "],
          a: "1 mark: he conquered the other six kingdoms, uniting China by 221 BCE.\n2 marks: links it to his new title: he then called himself Qin Shi Huang, the first emperor. [Early life]" }] },
    { n: 2, title: "The new government", page: 396, heading: "The empire's new government",
      read: ["To control his huge empire, he split it into 36 areas. A governor ran each area and answered to him.",
             "He made the powerful nobles live in his capital, Xianyang, where he could watch them.",
             "He set one code of laws for all of China.",
             "He made money, weights and measures, and writing the same everywhere. Carts had to have the same axle width, so they could use the same roads.",
             "He built roads and canals, and joined walls to begin the Great Wall."],
      qs: [
        { id: "2a", kind: "link", m: 2, min: 8, q: "How did Qin Shi Huang keep control of the nobles?", stems: ["He made the nobles ", "This meant he could "],
          a: "1 mark: he made them live near him, at the capital, Xianyang.\n2 marks: links it: so he could watch over and control them, and they could not plot against him at home. [The empire's new government]" },
        { id: "2b", kind: "fact", m: 2, min: 4, q: "Name two things he made the same across all of China.", stems: ["One thing was ", "Another was "],
          a: "Any two: money (currency); weights and measures; writing; laws; the width of cart axles (1 each). [Source 9.15, and the empire's new government]" }] },
    { n: 3, title: "Iron rule", page: 397, heading: "Qin Shi Huang's iron rule",
      read: ["Qin Shi Huang ruled with strict laws and harsh punishments. This way of ruling is called Legalism.",
             "He banned the teachings of Confucius. He ordered that books which did not support his ideas be burned.",
             "Later writers say about 460 scholars were buried alive. Modern historians doubt the details of that story.",
             "He taxed people heavily and forced them to work on his building projects.",
             "Near the end of his life he was afraid he would be killed, and he searched for a way to live forever. One idea is that a medicine containing mercury poisoned him.",
             "He died in 210 BCE and was buried with an army of clay soldiers."],
      qs: [
        { id: "3a", kind: "link", m: 2, min: 8, q: "Why did Qin Shi Huang ban Confucius's teachings and burn books?", stems: ["He believed that ", "He wanted to "],
          a: "1 mark: he believed knowledge of the past and free thinking were dangerous.\n2 marks: links it: he wanted to stop people questioning him or rebelling, by controlling what they could read and think. [Qin Shi Huang's iron rule]" },
        { id: "3b", kind: "link", m: 2, min: 8, q: "Why did he become afraid near the end of his life?", stems: ["People ", "So he ", "He also "],
          a: "1 mark: his harsh rule, heavy taxes and forced labour angered people.\n2 marks: links it: he feared he would be killed, so he became isolated and searched for a way to live forever. [Qin Shi Huang's iron rule]" }] },
    { n: 4, title: "Why the Qin mattered", page: 424, heading: "The Qin Dynasty (221–206 BCE)",
      ref: "Humanities 7 (Victorian Curriculum), page 424: \"The Qin Dynasty\" and \"The Han Dynasty\"",
      read: ["The Qin Dynasty only lasted from 221 to 206 BCE, about 15 years.",
             "It set up a strong central government, and one system of weights, measures, money and writing. It built roads and canals that helped trade between the provinces.",
             "Your textbook says these reforms lasted long after the Qin fell.",
             "In 202 BCE Liu Bang, a rebel leader, became the first emperor of the Han dynasty.",
             "Your textbook says his fairness and his reforms eased much of the suffering and fear the Qin had caused. He also gave jobs to people for their talent and skill, not for who their parents were."],
      qs: [
        { id: "4a", kind: "link", m: 2, min: 8, q: "The Qin Dynasty lasted only about 15 years. Why is it still significant?", stems: ["Its reforms ", "These lasted ", "This means "],
          a: "1 mark: names a lasting reform: strong central government; one system of weights and measures, money and writing; roads and canals.\n2 marks: links it to long-term significance: these changes lasted long after the Qin fell, so the Qin shaped China for a long time. [The Qin Dynasty, page 424]" },
        { id: "4b", kind: "link", m: 2, min: 8, q: "How did the first Han emperor treat people differently from the Qin?", stems: ["The first Han emperor ", "The Qin had ", "This was different because "],
          a: "1 mark: his fairness and reforms eased the suffering and fear the Qin had caused.\n2 marks: sets it against the Qin: he gave jobs for talent and skill (merit), while the Qin ruled by fear, harsh laws and forced labour. [The Han Dynasty, page 424]" }] }],
  /* Going further: the bridge to the sources' accuracy. */
  further: { id: "f", kind: "weigh", m: 3, min: 12, bonus: true,   /* optional extension: bonus marks, never counted against a student */
    q: "The textbook says about 460 scholars were buried alive. The story was first written down more than 100 years later by Sima Qian, a historian of the Han dynasty, which replaced the Qin. Why might a Han historian tell the worst version of Qin Shi Huang?",
    stems: ["The Han dynasty ", "So a Han historian might ", "This means we should "],
    a: "1 mark: says the Han replaced the Qin.\n2 marks: links it: Han writers had a reason to make the Qin look bad, to show the Han deserved to rule.\n3 marks: draws the lesson for historians: the story may be exaggerated, so we treat it carefully and check it against other evidence. (Modern historians doubt the details; many think he did have scholars killed, but not buried alive.)" },

  /* Part 2: the two sources. Hotspots are percentages of the 1280-wide files. */
  sources: [
    { id: "portrait", tab: "Source A", file: "qin-portrait.jpg", w: 1280, h: 1722,
      alt: "A painted portrait of a stern man with a long dark beard, wearing a flat black crown with strings of beads and a pale yellow robe with cloud patterns. Chinese writing runs down the right side and Korean writing is at the top left.",
      cite: "Source A: portrait of Qin Shi Huang from a 19th-century album of famous historical figures, a copy of a Chinese portrait made in 1609. Public domain, via Wikimedia Commons.",
      whole: "A portrait painted in the 1800s, about 2,000 years after Qin Shi Huang died, copying a Chinese portrait from 1609.",
      hotspots: [
        { x: 25, y: 19, w: 54, h: 15, label: "The crown", text: "A flat-topped crown with strings of beads hanging down: the crown of an emperor." },
        { x: 41, y: 34, w: 24, h: 18, label: "The face", text: "A frowning, serious face. The painter never saw him: this copies a portrait made more than 1,800 years after his death." },
        { x: 36, y: 53, w: 38, h: 17, label: "The beard", text: "A long, thick beard. Like the face, it shows how later artists imagined him." },
        { x: 8, y: 72, w: 80, h: 26, label: "The robe", text: "A rich robe decorated with cloud patterns." },
        { x: 80, y: 17, w: 13, h: 42, label: "The Chinese writing", text: "It names him (family name Ying, personal name Zheng), says he became king, united all the lands and called himself emperor. It says he ruled 37 years, 25 as king and 12 as emperor, and lived to 50." },
        { x: 2, y: 0, w: 14, h: 21, label: "The Korean writing", text: "His name, Qin Shi Huang, written in Korean. This copy of the portrait has Korean writing on it." }] },
    { id: "burning", tab: "Source B", file: "book-burning.jpg", w: 1280, h: 1672,
      alt: "A painting of a palace courtyard. An emperor sits on a throne, pointing. An official kneels on the steps holding a document. Soldiers with swords drag men in long robes towards a pit, where some men lie. In the bottom left corner a pile of books is burning.",
      cite: "Source B: \"Burning of books and burying of scholars\", a painting from an 18th-century album. Public domain, via Wikimedia Commons.",
      whole: "A painting from the 1700s, almost 2,000 years after the events it shows.",
      hotspots: [
        { x: 72, y: 22, w: 14, h: 15, label: "The emperor", text: "Qin Shi Huang on his throne in his palace, pointing as if giving an order." },
        { x: 64, y: 41, w: 10, h: 11, label: "The kneeling official", text: "An official kneels on the steps and holds up a written document." },
        { x: 44, y: 33, w: 13, h: 15, label: "The guards", text: "Soldiers with swords guard the steps." },
        { x: 33, y: 66, w: 40, h: 19, label: "The scholars", text: "Soldiers push and drag scholars in long robes towards a pit." },
        { x: 66, y: 74, w: 32, h: 17, label: "The pit", text: "Scholars thrown into a pit: the story that about 460 scholars were buried alive. Modern historians doubt the details of this story." },
        { x: 2, y: 84, w: 36, h: 14, label: "The burning books", text: "A pile of books in flames." }] }],

  /* Facts the wall shows beside the sources. Every one is in the saved Wikipedia texts or the Commons record. */
  facts: [
    ["Source A", "A portrait in an album of famous historical figures, painted in the 1800s. It copies a Chinese portrait from 1609."],
    ["Source B", "A painting from an album made in the 1700s, showing the \"burning of books and burying of scholars\"."],
    ["Qin Shi Huang", "Born 259 BCE. King of Qin at 13. By 221 BCE he had conquered the other states and become China's first emperor. He died in 210 BCE."],
    ["What he changed", "One system of weights and measures, one coin, one way of writing, one set of laws, and one width for cart axles."],
    ["Books and scholars", "From 213 BCE many books were burned. Sima Qian, a Han historian writing more than 100 years later, says 460 scholars were buried alive. Modern historians doubt the details."],
    ["Who wrote his story", "The Han dynasty replaced the Qin. Later Confucian historians condemned him for burning their books and burying scholars."],
    ["Other views", "In 1941 the historian Ma Feibai called him \"one of the great heroes of Chinese history\"."]],

  /* The rubric rows practised: source (row 1), perspective (row 3), judge (row 5), as on the 3.1 wall. */
  rows: ["source", "perspective", "judge"],
  stems: {
    source: ["Source A is ", "Source B is ", "Both were painted ", "A feature I notice is "],
    perspective: ["Source A shows him as ", "Source B shows him as ", "The painter of Source B wanted ", "Both leave out "],
    judge: ["Source A is useful for ", "Source B is useful for ", "But neither can tell us ", "Source B is less accurate because "]
  },
  answerStems: ["Overall, I trust ", "more, because "],

  /* Worked examples, marked {row|phrase}. Foundation to Level 6 open; Levels 7 to 10 behind the password. */
  examples: {
    "Foundation to Level 2": "{source|Source A is a picture of Qin Shi Huang}. {source|Source B is a picture of soldiers and burning books}. {perspective|Source A makes him look like a strong king}. {perspective|Source B makes him look cruel}. {judge|Both pictures were painted a long time after he died}.",
    "Levels 3 and 4": "{source|Source A is a painting of Qin Shi Huang wearing a crown}. {source|Source B is a painting of soldiers pushing people into a pit while books burn}. {perspective|Source A shows him as a powerful emperor}. {perspective|Source B shows him as a cruel ruler who hurt people}. {judge|Both were painted long after he died, so the painters never saw him}.",
    "Level 5": "{source|Source A is a portrait of Qin Shi Huang}. A feature I notice is {source|his frowning face under a crown with hanging beads}. {source|Source B shows scholars being thrown into a pit}. {perspective|Source A shows him as a stern, powerful emperor}. {perspective|Source B shows him as a cruel ruler}. {judge|Both sources tell us how later people saw him}, {judge|but they cannot tell us what he really looked like}.",
    "Level 6": "{source|Sources A and B are both paintings, made long after Qin Shi Huang died in 210 BCE}. {source|Source A is a portrait from the 1800s, and Source B is from the 1700s}. {perspective|Source A shows the painter's view of him as a powerful emperor}. {perspective|Source B shows the view that he was a cruel tyrant who burned books and killed scholars}. {judge|Both are more useful for learning how people remembered him than for learning what really happened}.",
    "Level 7": "{source|Source A is a portrait of Qin Shi Huang from an album of famous historical figures, painted in the 1800s}. {source|It copies a portrait from 1609, and its Chinese writing gives his name and how long he ruled}. {source|Source B is an album painting from the 1700s}. {source|It shows soldiers dragging scholars into a pit and a pile of books burning, while the emperor points from his throne}. {perspective|Source A shows him as a serious, powerful ruler who deserves a place among famous people}. {perspective|Source B shows him as a tyrant who destroyed books and killed scholars to control what people thought}. {judge|Source B is useful for showing the story later Chinese people told about him}. {judge|However, neither painter saw him, so neither painting can show what he looked like or what really happened}.",
    "Level 8": "{source|Both sources were painted almost 2,000 years after Qin Shi Huang died}. {source|Source A copies a 1609 portrait and sits in an album of famous historical figures}. {source|Source B shows the burning of books and burying of scholars, events said to have happened in 213 and 212 BCE}. {perspective|The two painters show very different views of him}. {perspective|Source A shows the emperor who united China and changed its history}. {perspective|Source B shows the Confucian view, which condemned him as a cruel tyrant}. {judge|Source B raises a question about accuracy}. {judge|The story of 460 scholars buried alive was first written down more than 100 years later, by Sima Qian, a Han dynasty historian}. {judge|Modern historians doubt the details, although many think he did have scholars killed}. {judge|So Source B is strong evidence of how later Chinese people judged him, but weak evidence of exactly what happened}.",
    "Level 9": "{source|Neither source comes from Qin Shi Huang's own time}. {source|Source A is a 19th-century copy of a 1609 portrait, so it shows how people imagined his face}. {source|Source B was painted in the 1700s to illustrate a famous story}. {perspective|Each painting takes a side}. {perspective|Source A places him in an album of famous rulers and shows him calm and powerful}. {perspective|Source B shows the view of Confucian historians, who condemned him for burning their classics and burying scholars}. {perspective|Both leave someone out: neither shows the farmers and workers who paid his taxes and built his projects}. {judge|For accuracy, Source B is the weaker of the two}. {judge|It shows the burial story as fact, but historians think Han writers made the Qin look as bad as possible, because the Han had replaced the Qin}. {judge|Source A is more reliable about the basic facts in its writing, such as how long he ruled, but it cannot show his character}.",
    "Level 10": "{source|The explicit meaning of Source A is a portrait of an emperor}. {source|Its implicit meaning comes from where it sits: in an album of famous historical figures, it treats him as someone worth remembering}. {source|The explicit meaning of Source B is a scene of cruelty}. {source|Its implicit meaning is a warning about rulers who attack learning}. {perspective|The two paintings show the two sides of an old debate}. {perspective|Traditional Chinese histories almost always called him a cruel tyrant, while the historian Ma Feibai called him \"one of the great heroes of Chinese history\"}. {judge|Neither source is reliable evidence of what Qin Shi Huang looked like or exactly what he did}. {judge|Both are reliable evidence of how he was remembered}. {judge|To weigh his significance, a historian has to test each picture against other evidence, such as the standard weights, coins and writing he introduced}."
  },
  why: {
    "Foundation to Level 2": { source: "Says what each source is.", perspective: "Says how each source makes him look.", judge: "Says when they were painted." },
    "Levels 3 and 4": { source: "Describes both sources.", perspective: "Says how each source shows him.", judge: "Says why the painters could not know." },
    "Level 5": { source: "Names a source and a feature.", perspective: "Gives each source's view of him.", judge: "Says one thing they can tell us and one they cannot." },
    "Level 6": { source: "Identifies the type of source and when each was made.", perspective: "Identifies each painter's point of view.", judge: "Recognises what both sources are more useful for." },
    "Level 7": { source: "Identifies origin, features and purpose for both sources.", perspective: "Describes the two views.", judge: "Draws a conclusion about usefulness, then names a limit." },
    "Level 8": { source: "Describes both origins with dates and detail.", perspective: "Explains each view, naming whose view Source B shows.", judge: "Asks a question about accuracy and weighs strong and weak evidence." },
    "Level 9": { source: "Explains what each origin means for the evidence.", perspective: "Compares the views, and names who both leave out.", judge: "Identifies which source is less accurate, and why." },
    "Level 10": { source: "Analyses explicit and implicit meaning of both.", perspective: "Places the two views in the long debate about him.", judge: "Analyses what each source is and is not reliable for." }
  },
  bump: {
    "Foundation to Level 2": ["Say what each picture is and how it makes him look.", "Qin Shi Huang was the first emperor of China."],
    "Levels 3 and 4": ["Describe both pictures. Say how each shows him.", "He died in 210 BCE. Both pictures were painted much later."],
    "Level 5": ["Name a source and a feature. Give each source's view. Say what they can and cannot tell us.", "Source A is a portrait. Source B shows scholars and burning books."],
    "Level 6": ["Say what kind of sources they are and when they were made. Give each painter's view.", "Source A was painted in the 1800s and Source B in the 1700s."],
    "Level 7": ["Say where each source came from, what is in it and why it was made. Describe both views. Name a limit.", "Source A is in an album of famous historical figures and copies a 1609 portrait."],
    "Level 8": ["Back up both origins with detail. Explain whose view Source B shows. Ask a question about accuracy.", "Sima Qian, a Han historian writing more than 100 years later, first told the story of 460 scholars buried alive. Modern historians doubt the details."],
    "Level 9": ["Explain what each origin means. Compare the views and say who they leave out. Say which is less accurate.", "The Han dynasty replaced the Qin. Later Confucian historians condemned him."],
    "Level 10": ["Explain what each source says and hints at. Place both in the long debate about him. Judge what each is reliable for.", "Traditional Chinese histories almost always called him a tyrant. In 1941 Ma Feibai called him one of the great heroes of Chinese history."]
  },
  kid: {
    "Foundation to Level 2": ["I can say what a source is.", "I can say how a picture makes someone look.", "I can say when a source was made."],
    "Levels 3 and 4": ["I can describe a source.", "I can say how a source shows a person.", "I can say why a painter might not know."],
    "Level 5": ["I can name a source and a feature I notice.", "I can say how two sources show someone differently.", "I can say one thing a source can and cannot tell us."],
    "Level 10": ["I can explain what a source says, what it hints at, and why it was made.", "I can place different views in a long debate.", "I can judge what each source is and is not reliable for."]
  },
  /* Check it: things a student can point at in their own answer, Levels 5 to 9, one or more per row. */
  levels: {
    5: [
      { id: "q5a", k: "source", t: "I named a source and one feature I notice.", adv: "Say what one source is and one thing you can see in it, such as the crown or the burning books." },
      { id: "q5b", k: "perspective", t: "I said how Source A and Source B show him differently.", adv: "One shows him as a powerful emperor. The other shows him as cruel." },
      { id: "q5c", k: "judge", t: "I said one thing the sources can tell us and one thing they cannot.", adv: "They show how later people saw him. They cannot show what he really looked like." }],
    6: [
      { id: "q6a", k: "source", t: "I said both sources are paintings made long after he died.", adv: "He died in 210 BCE. Both paintings are from the 1700s and 1800s." },
      { id: "q6b", k: "source", t: "I said when each one was made.", adv: "Source A is from the 1800s. Source B is from the 1700s." },
      { id: "q6c", k: "perspective", t: "I named each painter's point of view.", adv: "Source A: a powerful emperor. Source B: a cruel tyrant who burned books and killed scholars." },
      { id: "q6d", k: "judge", t: "I said they are more useful for how he was remembered than for what really happened.", adv: "Say what both sources are more useful for, and less useful for." }],
    7: [
      { id: "q7a", k: "source", t: "I said where Source A comes from: an album of famous historical figures, copying a 1609 portrait.", adv: "Origin is who made a source, when and where. Use the caption and the facts." },
      { id: "q7b", k: "source", t: "I described features of both sources.", adv: "For example: the crown and the frowning face in A; the pit and the burning books in B." },
      { id: "q7c", k: "source", t: "I said what each painting was for.", adv: "A shows a famous ruler worth remembering. B illustrates a famous story about him." },
      { id: "q7d", k: "perspective", t: "I described the view Source A shows.", adv: "Source A shows a serious, powerful ruler with a place among famous people." },
      { id: "q7e", k: "perspective", t: "I described the view Source B shows.", adv: "Source B shows a tyrant who destroyed books and killed scholars." },
      { id: "q7f", k: "judge", t: "I said what a source is useful for, then named a limit.", adv: "Neither painter saw him, so neither can show what really happened." }],
    8: [
      { id: "q8a", k: "source", t: "I backed up the origins with dates or detail.", adv: "Almost 2,000 years after he died; a copy of a 1609 portrait; events said to be in 213 and 212 BCE." },
      { id: "q8b", k: "perspective", t: "I explained whose view Source B shows.", adv: "Later Confucian historians condemned him for burning their books and burying scholars." },
      { id: "q8c", k: "judge", t: "I asked a question about accuracy and weighed strong and weak evidence.", adv: "Sima Qian told the burial story more than 100 years later, and modern historians doubt the details." }],
    9: [
      { id: "q9a", k: "source", t: "I explained what each origin means for what the source can show.", adv: "A copy of a later portrait cannot show his real face. A painting of a story shows the story." },
      { id: "q9b", k: "perspective", t: "I compared the two views and said who both leave out.", adv: "Neither shows the farmers and workers who paid his taxes and built his projects." },
      { id: "q9c", k: "judge", t: "I said which source is less accurate, and why.", adv: "Han writers had a reason to make the Qin look bad, because the Han replaced the Qin." }]
  }
};
