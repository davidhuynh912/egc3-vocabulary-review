"use strict";

const grammarTenseForms = {
  simplePast: {
    title: "Simple Past",
    patterns: [
      "Subject + past form",
      "Subject + did not + base verb",
      "Did + subject + base verb?",
      "Wh-word + did + subject + base verb?",
    ],
    note: "With be, use was/were in statements, wasn’t/weren’t in negatives, and put was/were before the subject in questions. For example: The road was open. The road wasn’t open. Was the road open? When was the road open?",
    subjectQuestion: "Who opened the bridge?",
  },
  presentPerfect: {
    title: "Present Perfect Simple",
    subjectQuestion: "Who has chosen a topic?",
    patterns: [
      "Subject + have/has + past participle",
      "Subject + have/has + not + past participle",
      "Have/Has + subject + past participle?",
      "Wh-word + have/has + subject + past participle?",
    ],
  },
  pastProgressive: {
    title: "Past Progressive",
    subjectQuestion: "Who was waiting for the guide?",
    patterns: [
      "Subject + was/were + verb-ing",
      "Subject + was/were + not + verb-ing",
      "Was/Were + subject + verb-ing?",
      "Wh-word + was/were + subject + verb-ing?",
    ],
  },
  pastPerfect: {
    title: "Past Perfect",
    subjectQuestion: "Who had restored the painting?",
    patterns: [
      "Subject + had + past participle",
      "Subject + had + not + past participle",
      "Had + subject + past participle?",
      "Wh-word + had + subject + past participle?",
    ],
  },
  presentPerfectPassive: {
    title: "Present Perfect Passive",
    subjectQuestion: "Which parks have been opened?",
    patterns: [
      "Subject + have/has + been + past participle",
      "Subject + have/has + not + been + past participle",
      "Have/Has + subject + been + past participle?",
      "Wh-word + have/has + subject + been + past participle?",
    ],
  },
  pastPerfectPassive: {
    title: "Past Perfect Passive",
    subjectQuestion: "What had been removed by noon?",
    patterns: [
      "Subject + had + been + past participle",
      "Subject + had + not + been + past participle",
      "Had + subject + been + past participle?",
      "Wh-word + had + subject + been + past participle?",
    ],
  },
};

const grammarLessons = [
  {
    unit: 1, section: "LS", page: 21, title: "Discourse markers for adding reasons or details",
    form: ["Also / In addition / Additionally / Furthermore / What’s more / Besides + a new point. Add a comma after the marker at the start of a sentence.", "Another reason is + that-clause. Plus + a new point is common in informal speech."],
    meaning: "These expressions tell listeners that another reason or piece of supporting information is coming.",
    use: "Use them to build an argument or explain a choice. In addition and furthermore suit formal presentations. Plus suits a relaxed discussion.",
    examples: ["The library needs more study space. In addition, it needs more charging points.", "Another reason is that many students study on campus after class."],
  },
  {
    unit: 1, section: "WR", page: 21, title: "Discourse markers of contrast and comparison",
    form: ["For contrast, use although / while / though + clause, then a main clause. Use whereas to contrast two clauses, or start a new sentence with however followed by a comma.", "For similarity, start a new point with equally followed by a comma. Use like + noun phrase or both + two items.", "Use on the one hand and on the other hand as a pair to show two sides."],
    meaning: "Contrast highlights a difference or an unexpected result. Comparison here highlights a similarity.",
    use: "Use these markers when presenting a balanced opinion or comparing how different groups behave.",
    examples: ["Whereas Maya prefers meeting in person, Dan prefers a video call.", "Both video calls and face-to-face meetings give people a chance to ask questions."],
  },
  {
    unit: 2, section: "LS", page: 39, title: "Relative clauses",
    form: ["Noun + defining relative clause (no commas). Use who for people, which for things, that for people or things, whose for possession, when for time, and where for places.", "Omit who, which or that when it is the object in a defining clause. Use commas around a non-defining clause and keep its relative word."],
    meaning: "A defining clause identifies the person or thing. A non-defining clause adds information about someone or something already identified.",
    use: "Use relative clauses to describe people, places and things without starting a new sentence. Choose the relative word according to its job in the clause.",
    examples: ["The stall (that) we visited sells soup. The market where we had lunch closes at six.", "Our tutor, whose family runs a café, gave us tips on reducing waste."],
  },
  {
    unit: 2, section: "WR", page: 39, title: "Relative clauses",
    form: ["Use who for people, that or which for things, and where for places. Attach the clause to the noun it describes.", "Defining clauses take no commas. Non-defining clauses take commas, and do not use that."],
    meaning: "The clause can identify which person, thing or place you mean, or add extra information to a name or noun already identified.",
    use: "Use defining clauses when readers need to know which one. Use non-defining clauses when adding a helpful detail to something they can already identify.",
    examples: ["The farms that grow rice depend on regular rainfall.", "The Green Market, which opens on Saturdays, sells local produce."],
  },
  {
    unit: 2, section: "WR", page: 41, supplement: true, title: "Compound sentences",
    form: ["Independent clause + and / but / so + independent clause. A comma before the conjunction can help readers see the two parts.", "A clause introduced by while or since is subordinate. It needs a main clause to complete the sentence."],
    meaning: "And adds information, but shows contrast, and so introduces a result.",
    use: "Use a compound sentence when two complete ideas are closely related. Use a subordinate clause with while or since when one idea sets up the contrast or reason for the other.",
    examples: ["The farm grows plenty of rice, but the village still imports fruit.", "Since the roads were flooded, the delivery arrived late."],
  },
  {
    unit: 3, section: "LS", page: 57, title: "Modal verbs for advice",
    form: ["Subject + should / shouldn’t / could / might / may + base verb. Use may want to or might want to for a softer suggestion."],
    meaning: "Should recommends an action. Shouldn’t advises against it. Could presents a possible option. May or might can make a suggestion less direct.",
    use: "Use should when you have a clear recommendation and could when you want the listener to consider an option.",
    examples: ["You should check the budget before you order.", "You could share the cost with another team."],
  },
  {
    unit: 3, section: "WR", page: 57, title: "Modals of obligation and necessity",
    form: ["Subject + must / mustn’t + base verb. Subject + need(s) to / have (has) to + base verb.", "Subject + don’t (doesn’t) have to / don’t (doesn’t) need to + base verb."],
    meaning: "Must, need to and have to express a requirement. Mustn’t means something is prohibited. Don’t have to and don’t need to mean it is optional or unnecessary.",
    use: "Use these patterns for rules, duties and business requirements. Check whether you mean ‘forbidden’ or ‘optional’ before choosing the negative form.",
    examples: ["Staff mustn’t share customer passwords.", "Customers don’t have to print the receipt."],
  },
  {
    unit: 4, section: "LS", page: 75, title: "Simple past: ordering past events",
    formTables: {
      simplePast: ["The council opened a new bridge.", "The council didn’t open a new bridge.", "Did the council open a new bridge?", "When did the council open the new bridge?"],
    },
    form: ["Use simple past in both clauses with before, after or once to order completed events.", "Use because, since or as + clause for a reason. Use so that + clause or in order to + base verb for a purpose."],
    meaning: "Time clauses show when events happened. Reason clauses say why an event happened. Purpose clauses say what someone wanted to achieve.",
    use: "Use these patterns to report a timeline and explain the reasons or intentions behind changes.",
    examples: ["The bus route changed after the council opened a new bridge.", "The council installed better lighting in order to improve safety."],
  },
  {
    unit: 4, section: "WR", page: 75, title: "Simple past: irregular verbs",
    formTables: {
      simplePast: ["Online sales rose in May.", "Online sales didn’t rise in May.", "Did online sales rise in May?", "When did online sales rise?"],
    },
    form: ["Common irregular past forms include sold, rose and fell. After did or didn’t, use the base form: sell, rise or fall.", "Use from X to Y for the start and end values, or between X and Y for two time points."],
    meaning: "The simple past presents a completed action, a past habit or a change in a finished period.",
    use: "Use past forms to describe past trends. Keep the base verb after didn’t, even when the affirmative past form is irregular.",
    examples: ["Online sales rose from 200 to 350 orders between March and May.", "In-store sales didn’t rise over the same period."],
  },
  {
    unit: 5, section: "LS", page: 93, title: "Quantifiers",
    form: ["Use a few + plural count noun, a little + uncountable noun, and a lot of + either type. Use a few of + the, these or a possessive + plural noun for part of a specific group.", "Use slightly / considerably / significantly + a comparative such as more or higher to show the size of a difference."],
    meaning: "Quantifiers express how many or how much. Degree adverbs show whether a difference is small or large.",
    use: "Use quantities and degree adverbs when summarising surveys or comparing results without giving an exact figure for every point.",
    examples: ["A few students chose evening classes.", "Considerably more students chose morning classes this year."],
  },
  {
    unit: 5, section: "WR", page: 93, title: "Determiners of quantity",
    quantityTable: [
      ["Plural count nouns", "many, a few, very few, too many", "a few trees, too many cars"],
      ["Non-count nouns", "much, a little, too much", "a little space, too much traffic"],
      ["Both", "a lot of, hardly any, no", "a lot of trees, a lot of traffic"],
    ],
    form: ["Much is common in questions and negatives. A lot of is common in affirmative sentences.", "No can also go before a singular count noun: no bus."],
    meaning: "These determiners describe quantity, from none or very little to a large amount. Too marks a quantity that is higher than wanted.",
    use: "Use them to describe changes and conditions. Identify whether the noun is countable before choosing the determiner.",
    examples: ["There weren’t many trees in the old plan.", "There was too much traffic near the school."],
  },
  {
    unit: 6, section: "LS", page: 111, title: "Giving advice using modals in conditional sentences",
    form: ["For a real condition, use if + present simple, then subject + should / could / might + base verb.", "For imagined advice, use If I were you, I would + base verb. Usually use a comma when the if-clause comes first."],
    meaning: "The if-clause sets the situation. The main clause suggests what to do in that situation.",
    use: "Use a real condition for a problem that may happen. Use If I were you to give advice by imagining yourself in the other person’s situation.",
    examples: ["If you feel nervous before the test, you could take a short walk.", "If I were you, I would plan the study sessions before the weekend."],
  },
  {
    unit: 6, section: "WR", page: 111, title: "Present conditionals",
    form: ["For a real condition, use if + present simple, then subject + will or another suitable modal + base verb.", "For an unreal condition, use if + past simple, then subject + would / might / could + base verb."],
    meaning: "The real conditional presents a possible situation and its result. The unreal conditional imagines a different or unlikely situation in the present or future.",
    use: "Choose the form based on how you see the situation. In the unreal pattern, the past form marks distance from reality.",
    examples: ["If the school adds a study room, students will have a quieter place to work.", "If the school had a larger budget, it could hire another counsellor."],
  },
  {
    unit: 7, section: "LS", page: 129, title: "The present perfect tense with adverbs",
    formTables: {
      presentPerfect: ["She has already chosen a topic.", "She hasn’t chosen a topic yet.", "Has she chosen a topic yet?", "Which topic has she chosen?"],
    },
    form: ["Put already, ever and never before the participle. Use ever mainly in questions.", "Put yet at the end of a question or negative clause. In a negative statement, put still before haven’t or hasn’t."],
    meaning: "The present perfect talks about experiences or past events when the exact time is not important. The adverbs show whether something has happened or is still expected.",
    use: "Use it to ask about experiences, talk about what is done and check what remains to do.",
    examples: ["Have you ever given a speech to a large audience?", "I still haven’t finished my notes, but I’ve already chosen my topic."],
  },
  {
    unit: 7, section: "WR", page: 129, title: "Present perfect simple",
    formTables: {
      presentPerfect: ["They have lived here for five years.", "They haven’t lived here for long.", "Have they lived here for five years?", "How long have they lived here?"],
    },
    form: ["Use for + a length of time and since + a starting point.", "Use recently or always to add time information when appropriate."],
    meaning: "The present perfect connects a past event, experience or state to the present without placing it at a finished past time.",
    use: "Use it to describe an ongoing state, a recent development or findings relevant to a current discussion.",
    examples: ["She has been afraid of heights since she was six.", "Researchers have recently examined how sleep affects stress."],
  },
  {
    unit: 8, section: "LS", page: 147, title: "The past progressive",
    formTables: {
      pastProgressive: ["They were waiting for the guide.", "They weren’t waiting for the guide.", "Were they waiting for the guide?", "Who were they waiting for?"],
    },
    form: ["Combine the past progressive with the simple past using when or while to describe two events in a story."],
    meaning: "The past progressive shows an action already in progress. The simple past can show the shorter event that happened during or interrupted it.",
    use: "Use the past progressive to set the scene, then the simple past to tell what happened next.",
    examples: ["I was crossing the road when the lights went out.", "While we were waiting for the guide, we heard someone calling for help."],
  },
  {
    unit: 8, section: "WR", page: 147, title: "Past perfect and simple past",
    formTables: {
      pastPerfect: ["The team had restored the painting before the museum opened.", "The team hadn’t restored the painting before the museum opened.", "Had the team restored the painting before the museum opened?", "What had the team restored before the museum opened?"],
      simplePast: ["The museum opened at ten.", "The museum didn’t open at ten.", "Did the museum open at ten?", "When did the museum open?"],
    },
    form: ["Use the past perfect for an event before a past reference point. Use the simple past for the later event on the narrative timeline."],
    meaning: "The past perfect points back to an event completed before another point in the past. The simple past places a finished event on the main timeline.",
    use: "Use the past perfect to make the order clear when a story mentions an earlier event after introducing a later one.",
    examples: ["By the time the museum opened, the team had restored the painting.", "The curator showed visitors a room they hadn’t seen before."],
  },
  {
    unit: 9, section: "LS", page: 165, title: "Modal passives",
    form: ["Subject + modal + be + past participle. For a negative, put not after the modal, as in should not be removed."],
    meaning: "The modal adds possibility, advice or another attitude. The passive puts the focus on what receives the action.",
    use: "Use a modal passive in instructions and descriptions of processes when the person doing the action is unknown or unimportant.",
    examples: ["The batteries can be charged during the day.", "Old batteries should not be put in household bins."],
  },
  {
    unit: 9, section: "WR", page: 165, title: "The passive: present and past perfect",
    formTables: {
      presentPerfectPassive: ["Three parks have been opened this year.", "The new parks haven’t been opened yet.", "Have the new parks been opened yet?", "How many parks have been opened this year?"],
      pastPerfectPassive: ["The waste had been removed by noon.", "The waste hadn’t been removed by noon.", "Had the waste been removed by noon?", "When had the waste been removed?"],
    },
    form: ["Use by + the person or organisation when the agent matters."],
    meaning: "The present perfect passive connects a completed action to now. The past perfect passive places it before another past point. Both focus on what received the action.",
    use: "Use these forms for reports and conclusions when the result or object matters more than the person who did the work.",
    examples: ["Three new protected areas have been created this year.", "By the time the inspection began, the waste had already been removed."],
  },
  {
    unit: 10, section: "LS", page: 183, title: "Indirect questions",
    form: ["Opening phrase + question word + subject + verb. For a yes/no question, use if + subject + verb.", "Use statement word order in the embedded question. Drop question-only do, does or did and put the tense on the main verb."],
    meaning: "An indirect question places a question inside a phrase such as Can you tell me or Do you know to make the request less direct.",
    use: "Use it to ask politely for information, for example when speaking to clinic staff or asking a speaker to clarify a point.",
    examples: ["Can you tell me where the clinic is?", "Do you know if the pharmacy opens on Sundays?"],
  },
  {
    unit: 10, section: "WR", page: 183, title: "Reported speech",
    form: ["Subject + reporting verb + (that) + clause. Adjust the pronouns to match the speaker and listener.", "With a past reporting verb, common backshifts are present simple → past simple, present perfect or past simple → past perfect, and will → would."],
    meaning: "Reported speech tells the reader what someone said, claimed or found using the writer’s own sentence.",
    use: "Use it to summarise an interview or cite research in an essay. Choose a reporting verb such as reported, argued or suggested according to what the speaker did.",
    examples: ["‘We have tested the new system,’ the doctors said.", "The doctors said that they had tested the new system."],
  },
];
