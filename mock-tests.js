"use strict";

const mockTestBlueprints = [
  {
    match: ["1-LS-10", "8-LS-16", "5-WR-7", "7-LS-6", "9-WR-8"],
    family: [
      ["1-LS-4", "donor", "A single ___ gave enough money to buy all the books."],
      ["5-LS-4", "application", "Please send your job ___ by Friday."],
      ["3-WR-8", "accessibility", "The audit assessed the website’s ___ for people who use screen readers."],
      ["7-LS-9", "limitation", "A major ___ of the study is that it included only one school."],
      ["9-LS-17", "preservation", "The charity pays for the long-term ___ of historical buildings so they are not lost."],
    ],
    context: [
      ["2-LS-31", ["LS-32", "LS-29", "LS-30"], "A convincing argument needs _____, such as records or observations that can support its claims.", "The sentence calls for material that supports the claim. Statistics can be evidence, but the examples here are broader than numerical data."],
      ["5-WR-29", ["WR-27", "WR-28", "WR-32"], "Routine _____ kept the old playground equipment safe for years without replacing it.", "Maintenance means looking after equipment and keeping it in good condition."],
      ["8-LS-49", ["LS-10", "LS-15", "LS-16"], "The reader knows the door is unlocked, but the character does not. That gap in knowledge builds _____ as she walks towards it.", "Tension is the anticipation created here. Conflict is a struggle or clash, which the sentence does not describe."],
      ["4-LS-38", ["LS-37", "LS-39", "LS-36"], "The sink was extremely dirty and covered in old food. The cleaner described it as _____. Choose the strongest adjective for how dirty it was.", "Filthy means extremely dirty. Dirty has a weaker meaning, and dangerous describes a risk."],
      ["10-WR-30", ["WR-6", "WR-23", "WR-29"], "The estimate was repeatable, but the researchers wanted a more _____ measurement: one fine enough to distinguish between two almost identical readings.", "Precise refers to exactness or fine detail. Reliable concerns consistency, which the estimate already had."],
    ],
    rewrite: [
      ["1-WR-21", "The weekday service costs less. The weekend service is easier to reach.", "Join the two facts with WHEREAS. Begin “Whereas the weekday service costs less”.", "Whereas the weekday service costs less, the weekend service is easier to reach.|Whereas the weekday service costs less the weekend service is easier to reach.", "Whereas links two contrasting facts."],
      ["9-WR-165", "The crew removed the waste before the inspectors arrived. The report puts the waste first.", "Begin “By the time the inspectors arrived, the waste…” and use the past perfect passive of REMOVE. Omit the agent.", "By the time the inspectors arrived, the waste had been removed.", "Had been removed puts the earlier completed action in the past perfect passive and makes the waste the subject."],
    ],
  },
  {
    match: ["2-WR-3", "4-LS-12", "6-LS-6", "7-LS-31", "10-WR-20"],
    family: [
      ["2-WR-1", "farmer", "The ___ grew vegetables and sold them at the market."],
      ["6-WR-3", "comparison", "The report makes a ___ between two schools."],
      ["4-WR-2", "consumption", "Changing habits, rather than buying new equipment, reduced the household’s energy ___."],
      ["8-LS-7", "systematically", "To make the search repeatable, the team checked every shelf ___, following the same order in each room."],
      ["10-WR-6", "reliability", "Researchers took repeated measurements to check the ___ of the instrument."],
    ],
    context: [
      ["1-WR-27", ["WR-26", "WR-30", "WR-31"], "Cost was just one _____ in the decision; travel time and accessibility also influenced the choice.", "A factor is something that influences a result. Here cost is one influence on the decision."],
      ["6-WR-15", ["WR-14", "WR-2", "WR-7"], "The new job offered higher social _____, even though it brought her less personal satisfaction.", "Social status is someone’s level or position in society, distinct from how satisfied they feel."],
      ["9-WR-15", ["WR-4", "WR-2", "WR-18"], "The government set aside a protected _____ where visitors could walk on marked paths but could not hunt or remove plants.", "A nature reserve is an area protected for wildlife. An ecosystem is the network of living things and their surroundings."],
      ["3-WR-29", ["WR-26", "WR-27", "WR-7"], "The project’s first _____ is fixing the broken water supply. Work on the gardens can wait until that is done.", "A priority is something that needs attention before other tasks."],
      ["8-LS-9", ["LS-10", "LS-15", "LS-16"], "The argument between the sisters runs through the novel, but their confrontation at the station is its _____: the point of greatest tension before the story begins to resolve.", "Climax is the peak moment of tension. Conflict is the continuing struggle and plot is the sequence of events as a whole."],
    ],
    rewrite: [
      ["2-LS-39", "Riverside Market opens at six. We interviewed a chef there.", "Start with “Riverside Market” and add the interview as extra information using WHERE. End with “opens at six”.", "Riverside Market, where we interviewed a chef, opens at six.", "Where refers to the place. The commas set off the extra information about Riverside Market."],
      ["10-WR-183", "The researchers said, ‘We have checked our figures, but we will review them again.’", "Begin “The researchers said that…” and report both clauses. Backshift both verbs and adjust the pronouns.", "The researchers said that they had checked their figures but would review them again.|The researchers said that they had checked their figures, but would review them again.|The researchers said that they had checked their figures but they would review them again.|The researchers said that they had checked their figures, but they would review them again.", "Have checked becomes had checked and will becomes would. We and our become they and their to refer to the researchers."],
    ],
  },
  {
    match: ["1-WR-4", "2-WR-8", "5-WR-12", "8-WR-9", "9-LS-8"],
    family: [
      ["1-LS-6", "fortunately", "We missed the first bus, but ___ there was another one five minutes later."],
      ["7-WR-9", "calmly", "Even during the emergency, she spoke ___ and clearly."],
      ["2-LS-7", "agricultural", "The new policy supports ___ research into ways to grow more food on the same land."],
      ["5-WR-9", "demolition", "The council delayed the ___ of the old factory until it could relocate the businesses inside."],
      ["9-LS-8", "installation", "The quote covers delivery and ___, including the work needed to connect the new equipment."],
    ],
    context: [
      ["4-WR-24", ["WR-28", "WR-29", "WR-30"], "After several years of rising sales, the company recorded a steady _____, with fewer orders each quarter.", "A decline is a decrease. The repeated fall in orders shows a downward trend."],
      ["6-LS-14", ["LS-26", "LS-27", "LS-13"], "Before writing, Mina prepared an _____ that listed the main sections and arranged the ideas in order.", "An outline is a plan of the main points and order of a piece of work."],
      ["10-LS-17", ["LS-7", "LS-35", "LS-34"], "The main _____ of offering only online appointments is that patients without reliable internet may be unable to book.", "A drawback is a disadvantage of a plan or option."],
      ["7-LS-18", ["LS-19", "LS-16", "LS-48"], "The thick fog can _____ a driver’s vision. Choose the word that specifically means ‘make the driver’s vision worse’.", "Impair means make something such as vision work less well. Affect can describe a change in either direction."],
      ["3-WR-9", ["WR-28", "WR-18", "WR-17"], "To meet the needs of rural customers, the company had to _____ its existing service. It kept the service in place but changed the booking process, opening hours and pricing.", "Adapt means change something to suit new circumstances. Maintain means keep it working or preserve its existing state."],
    ],
    rewrite: [
      ["6-WR-111", "The college cannot hire another counsellor because its budget is too small.", "Imagine a larger budget. Begin “If the college had a larger budget” and use COULD before “hire another counsellor”.", "If the college had a larger budget, it could hire another counsellor.|If the college had a larger budget it could hire another counsellor.", "Had introduces the unreal condition, and could describes what would be possible."],
      ["8-WR-147", "The museum opened after the team restored the painting. The restoration was already complete at opening time.", "Begin “By the time the museum opened, the team…” and use the past perfect of RESTORE with ALREADY.", "By the time the museum opened, the team had already restored the painting.|By the time the museum opened the team had already restored the painting.", "Had already restored places the restoration before the simple past reference point, the museum’s opening."],
    ],
  },
  {
    match: ["6-LS-32", "3-LS-6", "4-WR-3", "7-WR-13", "10-LS-11"],
    family: [
      ["3-WR-7", "valuable", "She gave me some ___ advice that saved me a lot of time."],
      ["8-LS-1", "affordable", "We chose a more ___ hotel because our budget was limited."],
      ["4-LS-11", "regulatory", "The company delayed the launch while it waited for ___ approval from the aviation authority."],
      ["6-LS-11", "disappointment", "The candidate struggled to hide her ___ when the offer was withdrawn."],
      ["10-LS-5", "untreated", "The condition had gone ___ for years because it caused no obvious symptoms."],
    ],
    context: [
      ["2-WR-28", ["WR-27", "WR-31", "WR-32"], "The local growers made an important _____ to the project by giving both their time and food for the trial.", "A contribution is something given to help an activity or result."],
      ["5-WR-15", ["WR-21", "WR-24", "WR-31"], "The plan will _____ the empty station into a library with study rooms and a café.", "Transform means change something substantially. The station will have a completely different purpose."],
      ["7-WR-28", ["WR-30", "WR-26", "WR-31"], "The report separates _____ causes of stress, such as noise and heat, from reactions that happen within the body.", "External means coming from outside. Noise and heat are outside the body, unlike an internal reaction."],
      ["1-WR-24", ["WR-18", "WR-22", "WR-23"], "I agree with the proposal _____, but there are two points I would change. Choose the phrase that means ‘partly’.", "To some extent means partly. Completely would mean agreeing with the whole proposal."],
      ["9-WR-31", ["WR-29", "WR-20", "WR-19"], "The regulations govern the safe _____ of used batteries after collection, including how the processing plant may handle what cannot be recovered.", "Disposal is the process of getting rid of discarded material. The text concerns what happens to the waste after it has been collected."],
    ],
    rewrite: [
      ["4-LS-75", "The council repaired the street lights. Its aim was to make the road safer.", "Write one sentence beginning “The council repaired the street lights”. Use IN ORDER TO to introduce “make the road safer”.", "The council repaired the street lights in order to make the road safer.", "In order to introduces the purpose of repairing the lights."],
      ["10-LS-183", "You need to ask two things politely: ‘Is the clinic open on Sundays?’ and ‘When does it close?’", "Begin “Could you tell me whether…” and combine both questions with AND. Keep “the clinic is open on Sundays” and refer to the clinic as IT in the second part.", "Could you tell me whether the clinic is open on Sundays and when it closes?", "Whether introduces the embedded yes/no question. Both embedded clauses use statement word order, so when it closes has no does."],
    ],
  },
  {
    match: ["2-LS-12", "3-WR-11", "8-LS-28", "8-WR-3", "10-WR-5"],
    family: [
      ["5-WR-8", "successful", "The first trial was a failure, but the second one was ___."],
      ["9-WR-2", "coastal", "Our bus stopped in several ___ towns along the sea."],
      ["1-WR-3", "judgemental", "The interviewer sounded ___ when she criticised the applicant’s personal choices instead of discussing the job."],
      ["3-WR-9", "adaptability", "The interview tested the candidate’s ___ by changing the instructions halfway through the task."],
      ["10-WR-7", "severity", "The nurse recorded the ___ of the symptoms on a scale from one to ten."],
    ],
    context: [
      ["4-WR-28", ["WR-29", "WR-30", "WR-3"], "The first _____ of the project covers planning and consultation; construction follows in the next one.", "A phase is a stage in a sequence. Two stages of the project are described."],
      ["7-WR-27", ["WR-20", "WR-21", "WR-29"], "New students may _____ unfamiliar expressions in their first lecture, even when they know most of the vocabulary.", "Encounter means come across or meet something, often unexpectedly."],
      ["9-WR-29", ["WR-28", "WR-27", "WR-32"], "A likely _____ of closing the road is that traffic will move into nearby streets.", "A consequence is a result of a decision or action. The traffic moving is the result here."],
      ["2-LS-22", ["LS-21", "LS-34", "LS-33"], "The new system could lower costs. The team calls this a _____ benefit because it is possible but has not happened yet.", "Potential means possible. Temporary means something lasts for a limited time."],
      ["8-WR-27", ["WR-31", "WR-25", "WR-32"], "The revised _____ kept the same title and publisher, but replaced several maps and corrected earlier mistakes. Choose the term that identifies this particular version of the book.", "An edition is a particular version of a published work. Publication may refer to the act of publishing or the work, but does not specify the version."],
    ],
    rewrite: [
      ["1-WR-21", "Online groups get help quickly. They have less time to build trust.", "Start the first sentence with ON THE ONE HAND and the second with ON THE OTHER HAND. Keep the original two statements.", "On the one hand, online groups get help quickly. On the other hand, they have less time to build trust.", "The paired markers introduce two sides of the same issue."],
      ["9-WR-165", "The crew has already removed the damaged panels. It has not installed the replacements yet. The report must focus on the equipment rather than the crew.", "Begin “The damaged panels…” and use two present perfect passive clauses joined with BUT. Keep ALREADY and YET, and omit the agent.", "The damaged panels have already been removed, but the replacements have not been installed yet.|The damaged panels have already been removed but the replacements have not been installed yet.|The damaged panels have already been removed, but the replacements haven’t been installed yet.|The damaged panels have already been removed but the replacements haven’t been installed yet.|The damaged panels have been removed already, but the replacements have not been installed yet.|The damaged panels have been removed already, but the replacements haven’t been installed yet.", "Both clauses focus on the equipment receiving the action. Already shows the removal is complete, while yet marks the installation as pending."],
    ],
  },
];

const mockFinalMeanings = {
  "8-LS-16": "the location and period a story takes place in",
  "7-LS-31": "having a worth beyond any price you could put on it",
  "9-LS-8": "to fit a device where it belongs and prepare it for operation",
  "6-LS-32": "precise about one particular detail",
  "8-LS-28": "exceptionally big in size or scale",
};

// Controlled variants of the four Final grammar tasks. The two time-clause
// variants practise the same model answer with different cues.
const mockFinalGrammar = [
  {
    lesson: "7-WR-129", type: "fill", level: "B2",
    prompt: "My English lessons began three years ago, and I still take them. I ___.",
    cue: "Use STUDY in the present perfect and FOR to show the duration.",
    answers: ["have studied English for three years"],
    explanation: "I have studied English for three years. The present perfect links the earlier start to now, and for introduces a duration.",
  },
  {
    lesson: "8-WR-147", type: "choice", level: "B1",
    prompt: "The schoolwork was already complete when I left to meet my friends. Which sentence puts the earlier action in the past perfect?",
    cue: "",
    answers: ["After I had finished my homework, I went out with my friends."],
    distractors: [
      "After I have finished my homework, I went out with my friends.",
      "After I finish my homework, I went out with my friends.",
      "After I had finished my homework, I go out with my friends.",
    ],
    explanation: "Had finished marks the earlier completed action. Went is the simple past for the later action.",
  },
  {
    lesson: "9-LS-165", type: "choice", level: "B1",
    prompt: "You find that someone took your bicycle overnight. Which sentence reports the theft in the simple past passive?",
    cue: "",
    answers: ["My bike was stolen last night."],
    distractors: [
      "My bike was stole last night.",
      "My bike has stolen last night.",
      "My bike has been stolen last night.",
    ],
    explanation: "Was stolen focuses on the bike. Last night is a finished past time, so the simple past passive fits.",
  },
  {
    lesson: "10-WR-183", type: "fill", level: "B2",
    prompt: "When Tom spoke, he was in the middle of preparing for his own test. Report ‘I’m studying for my test at the moment.’ Tom said ___.",
    cue: "Backshift the verb. Use the one-word time reference meaning ‘at that time’.",
    answers: ["that he was studying for his test then", "he was studying for his test then"],
    explanation: "Tom said (that) he was studying for his test then. The verb backshifts to was studying, and then refers to the original moment.",
  },
  {
    lesson: "8-WR-147", type: "fill", level: "B2",
    prompt: "I stayed in until all the work my teacher had set was done. Then I left to spend time with my friends. After I ___, I went out with my friends.",
    cue: "Use FINISH and ‘my homework’ to express what was already complete.",
    answers: ["had finished my homework"],
    explanation: "After I had finished my homework, I went out with my friends. Had finished locates the earlier action before the outing.",
  },
];

const mockTypeDetails = {
  context: ["Vocabulary", "Vocabulary in context", "Choose the word or phrase that best completes the context."],
  match: ["Vocabulary", "Match words to meanings", "Choose one meaning for each word. Use each meaning once."],
  family: ["Vocabulary", "Word family", "Complete the sentence with a form of the word in brackets."],
  choice: ["Grammar", "Multiple choice", "Choose the best answer."],
  fill: ["Grammar", "Fill in the blank", "Write the words or punctuation that belong in the blank."],
  correction: ["Grammar", "Correct an error", "Read the sentence with the error and choose the corrected version."],
  apply: ["Grammar", "Rewrite the sentence", "Write the full sentence or sentences as instructed."],
};

// Each set has three written gaps, two error corrections and one controlled rewrite.
const mockGrammarB2 = [
  [
    ["7-LS-129", "The editor ___ hasn’t approved the revised draft, despite two reminders.", "Use an adverb that stresses the continuing delay.", "still", "Still goes before the negative auxiliary when an expected action remains unfinished."],
    ["7-WR-129", "The committee ___ three appeals so far, and the fourth is still under review.", "Use the present perfect of HEAR.", "has heard|have heard", "So far keeps the time period open. In British English, a collective noun can take singular or plural agreement according to how the group is understood."],
    ["8-LS-147", "At the exact moment the power failed, the engineers ___ the results to the website.", "Use UPLOAD for the action that was already in progress.", "were uploading", "The past progressive describes what was in progress when the separate event happened."],
    ["9-LS-165", "The faulty sensors should replace before the equipment is used again.", "Keep the focus on the sensors and maintain the recommendation.", "The faulty sensors should be replaced before the equipment is used again.", "The faulty sensors should have replaced before the equipment is used again.|The faulty sensors should be replacing before the equipment is used again.|The faulty sensors should been replaced before the equipment is used again.", "The sensors receive the action. A modal passive uses should be followed by the past participle."],
    ["10-LS-183", "Do you know why did the clinic postpone the appointment?", "Keep the question indirect and preserve the past tense.", "Do you know why the clinic postponed the appointment?", "Do you know why the clinic did postponed the appointment?|Do you know why postponed the clinic the appointment?|Do you know why the clinic postpones the appointment?", "The embedded clause uses statement order and the past tense falls on postponed."],
    ["10-WR-183", "The assistant said, ‘I lost the file and I can’t send the final figures.’", "Begin “The assistant said that they…” and report both clauses with backshift. Connect them with AND.", "The assistant said that they had lost the file and couldn’t send the final figures.|The assistant said that they had lost the file and could not send the final figures.|The assistant said that they had lost the file and they couldn’t send the final figures.|The assistant said that they had lost the file and they could not send the final figures.", "Lost backshifts to had lost, and can’t backshifts to couldn’t."],
  ],
  [
    ["5-LS-93", "The difference is 0.2 percentage points. The new rate is only ___ higher.", "Use one word meaning ‘by a very small amount’.", "slightly|marginally|fractionally", "Slightly or marginally modifies a comparative to show a very small difference."],
    ["5-WR-93", "The plant was using ___ water for a town already coping with shortages.", "Use an expression that means the amount exceeded an acceptable level.", "too much", "Too much expresses an excessive amount with the non-count noun water."],
    ["6-LS-111", "If the pressure becomes difficult to manage, you ___ want to speak to the course tutor.", "Offer a tentative suggestion with a modal.", "might|may", "Might want to and may want to soften the advice and keep it tentative."],
    ["7-LS-129", "The team hasn’t received yet the decision it needs to make an announcement.", "Keep YET and keep the original meaning.", "The team hasn’t received the decision it needs to make an announcement yet.", "The team hasn’t yet receive the decision it needs to make an announcement.|The team didn’t received the decision it needs to make an announcement yet.|The team has received the decision it needs to make an announcement yet.", "In this negative present perfect sentence, yet can come at the end. Received is the past participle."],
    ["7-WR-129", "Researchers have followed the same group for the study began in 2022.", "Keep the starting event in the sentence.", "Researchers have followed the same group since the study began in 2022.", "Researchers have followed the same group since four years.|Researchers followed the same group for the study began in 2022.|Researchers have followed the same group during the study began in 2022.", "Since can introduce a clause that gives the starting point of an ongoing activity."],
    ["8-LS-147", "The delegates were in the middle of discussing the proposal. The fire alarm went off.", "Combine the ideas into one sentence beginning “While the delegates…”. Use DISCUSS in the past progressive.", "While the delegates were discussing the proposal, the fire alarm went off.|While the delegates were discussing the proposal the fire alarm went off.", "The past progressive sets the background, and the simple past describes the event that interrupted it."],
  ],
  [
    ["2-WR-39", "The first delivery, ___ contained only a fraction of the order, arrived two days late.", "Use a relative pronoun for the extra information between commas.", "which", "Which introduces a non-defining clause about a thing. That is not used in this kind of clause."],
    ["3-LS-57", "The supplier might not reply today. You ___ want to identify a backup, just in case.", "Use a single modal to make a tentative suggestion.", "might|may", "Might or may before want to frames the idea as a suggestion."],
    ["3-WR-57", "Staff ___ to attend in person, since they can complete the session online.", "Use HAVE with a negative auxiliary to say that attendance is optional.", "don’t have|do not have", "Don’t have to means there is no obligation. It can be followed by the base verb attend."],
    ["4-WR-75", "After the redesign, foot traffic rised gradually, but online orders did not rose at all.", "Correct both forms of RISE.", "After the redesign, foot traffic rose gradually, but online orders did not rise at all.", "After the redesign, foot traffic rose gradually, but online orders did not rose at all.|After the redesign, foot traffic rised gradually, but online orders did not rise at all.|After the redesign, foot traffic risen gradually, but online orders did not rise at all.", "The positive past form is rose. After did not, use the base form rise."],
    ["5-LS-93", "Every one of the 500 respondents answered, but a little of them chose the final option.", "Keep the meaning ‘a small number of the people in this group’.", "Every one of the 500 respondents answered, but a few of them chose the final option.", "Every one of the 500 respondents answered, but a little few of them chose the final option.|Every one of the 500 respondents answered, but a few of it chose the final option.|Every one of the 500 respondents answered, but much of them chose the final option.", "A few of can refer to a small number within a specific group of countable people."],
    ["5-WR-93", "There are more applicants than this workshop can accommodate, and there is more noise than the tutors can tolerate.", "Begin “There are too…” and replace both comparisons with TOO and a quantity determiner. Keep “for the workshop” and “for the tutors”.", "There are too many applicants for the workshop, and there is too much noise for the tutors.|There are too many applicants for the workshop and there is too much noise for the tutors.", "Applicants is a plural count noun and takes too many. Noise is non-count here and takes too much."],
  ],
  [
    ["1-LS-21", "The cheaper plan needs fewer repairs. ___, staff can learn the new system in one afternoon.", "Add a second supporting point with a formal connector.", "furthermore|moreover|in addition|additionally", "The second point is an additional advantage, so a formal additive connector fits."],
    ["1-WR-21", "The two pilots cost almost the same. ___, the first reached far more students than the second.", "Use a connector showing contrast between the two facts.", "however|nevertheless|nonetheless|on the other hand|by contrast|in contrast|yet", "The second sentence contrasts similar costs with unequal reach."],
    ["10-WR-183", "‘We started the trial in May,’ the researchers said. They said that they ___ the trial in May.", "Use the past perfect of START to backshift the reported past event.", "had started", "Had started explicitly backshifts the original simple past after a past reporting verb."],
    ["2-WR-39", "The farm, that supplies both schools, tracks the origin of every ingredient.", "Keep the farm’s role as extra information between commas.", "The farm, which supplies both schools, tracks the origin of every ingredient.", "The farm, who supplies both schools, tracks the origin of every ingredient.|The farm, whose supplies both schools, tracks the origin of every ingredient.|The farm, where supplies both schools, tracks the origin of every ingredient.", "Which refers to the farm in a non-defining relative clause. That cannot introduce that clause."],
    ["3-LS-57", "If the initial offer is unclear, you might want asking for a written estimate.", "Preserve the tentative suggestion with MIGHT WANT TO.", "If the initial offer is unclear, you might want to ask for a written estimate.", "If the initial offer is unclear, you might want ask for a written estimate.|If the initial offer is unclear, you might to want asking for a written estimate.|If the initial offer is unclear, you might wanting to ask for a written estimate.", "Might is followed by want, and want is followed by to plus the base verb ask."],
    ["3-WR-57", "Only one representative is required to attend. Joining is optional for the other team members.", "Use HAS TO in the first sentence and DON’T HAVE TO in the second. Begin “Only one representative…” and “The other team members…”. Use ATTEND in both sentences.", "Only one representative has to attend. The other team members don’t have to attend.", "Use has to with a singular subject to express obligation, and don’t have to with a plural subject to express lack of obligation."],
  ],
  [
    ["8-LS-147", "I ___ the opening speaker’s remarks when the microphone suddenly stopped working.", "Use RECORD in the tense that shows the recording was already in progress.", "was recording", "The recording was in progress when the microphone stopped, so use was recording."],
    ["8-WR-147", "When the museum finally opened, the volunteers ___ every item in the collection.", "Use CATALOGUE to show the work was completed before the opening.", "had catalogued|had cataloged", "Had catalogued places the completed work before the past event opened."],
    ["9-LS-165", "The contents are still under review. No copies ___ outside the team until the report is final.", "Use SHOULD and the passive of CIRCULATE to express the recommendation.", "should be circulated", "With no copies as the subject, the affirmative modal passive expresses that circulation should be zero."],
    ["1-LS-21", "The plan gives staff shorter journeys. Although, it reduces the company’s travel costs.", "Make the second sentence an additional supporting point with a formal connector.", "The plan gives staff shorter journeys. Furthermore, it reduces the company’s travel costs.", "The plan gives staff shorter journeys. However, it reduces the company’s travel costs.|The plan gives staff shorter journeys. Unless, it reduces the company’s travel costs.|The plan gives staff shorter journeys. Instead, it reduces the company’s travel costs.", "Furthermore adds another advantage. However signals contrast and instead signals replacement."],
    ["10-WR-183", "‘We can issue the replacement today,’ the staff said on Monday. The staff said they could issued the replacement that day.", "Correct the reported sentence. Keep the adjusted time phrase that day.", "‘We can issue the replacement today,’ the staff said on Monday. The staff said they could issue the replacement that day.", "‘We can issue the replacement today,’ the staff said on Monday. The staff said they could to issue the replacement that day.|‘We can issue the replacement today,’ the staff said on Monday. The staff said they could issues the replacement that day.|‘We can issue the replacement today,’ the staff said on Monday. The staff said they could issuing the replacement that day.", "The modal could backshifts can and must be followed by the base verb issue."],
    ["2-LS-39", "We interviewed a chef. The chef’s family runs the market café.", "Use WHOSE to combine the two sentences. Begin “We interviewed a chef…” and keep “runs the market café”.", "We interviewed a chef whose family runs the market café.", "Whose links the chef to the chef’s family and introduces a defining relative clause."],
  ],
];

function buildMockTest(testIndex) {
  const blueprint = mockTestBlueprints[testIndex];
  const extendedUnits = new Set(blueprint.context.map(([answer]) => entries.get(answer).unit));
  const familiar = units.filter(unit => !extendedUnits.has(Number(unit))).map(unit => {
    const unitQuestions = questions.filter(question => String(entries.get(question.answer).unit) === unit);
    const question = unitQuestions[(testIndex * 3 + Number(unit)) % unitQuestions.length];
    return mockVocabularyQuestion(question.answer, question.prompt, question.choices, "B1");
  });
  const extended = blueprint.context.map(([answer, distractors, prompt, explanation], index) => {
    const unit = entries.get(answer).unit;
    return mockVocabularyQuestion(answer, prompt, [answer, ...distractors.map(id => `${unit}-${id}`)], index === blueprint.context.length - 1 ? "C1" : "B2", explanation);
  });
  const meanings = shuffle(blueprint.match);
  const matching = blueprint.match.map(id => mockVocabularyQuestion(id, entries.get(id).word, meanings, "B1", "", "match"));
  const wordFamilies = blueprint.family.map(([source, answer, prompt], index) => {
    const entry = entries.get(source);
    const form = entry.family.split("\n").find(item => item.startsWith(`${answer} (`));
    return { type: "family", level: index < 2 ? "B1" : "B2", unit: entry.unit, section: entry.section,
      prompt, cue: `Use a form of ${entry.word.toUpperCase()}.`, options: [], answers: [answer],
      explanation: `${form} belongs to the same word family as ${entry.word}. Choose the form whose part of speech and meaning fit the blank.` };
  });
  const rewrites = blueprint.rewrite.map(([lessonKey, prompt, cue, accepted, explanation], index) => {
    const lesson = grammarLessons.find(item => grammarLessonKey(item) === lessonKey);
    return { type: "apply", level: index === blueprint.rewrite.length - 1 ? "C1" : "B2", unit: lesson.unit, section: lesson.section,
      prompt, cue, options: [], answers: accepted.split("|"), explanation };
  });
  const grammarB2 = mockGrammarB2[testIndex];
  const allocatedLessons = new Set([...blueprint.rewrite, ...grammarB2].map(([key]) => key));
  const availableLessons = grammarLessons.filter(lesson => !lesson.supplement && !allocatedLessons.has(grammarLessonKey(lesson)));
  const slots = [...Array(8).fill("choice"), ...Array(3).fill("fill"), "correction"];
  const forms = availableLessons.map((lesson, index) => {
    const type = slots[(index + testIndex * 4) % slots.length];
    const pool = grammarExercises(lesson).filter(question => question.type === type);
    const question = pool[testIndex % pool.length];
    const options = shuffle(question.options).map(value => ({ value, label: value }));
    return { ...question, unit: lesson.unit, section: lesson.section, level: "B1", options };
  });
  const appliedForms = grammarB2.map(([key, prompt, cue, accepted, noteOrDistractors, note], index) => {
    const lesson = grammarLessons.find(item => grammarLessonKey(item) === key);
    const type = index < 3 ? "fill" : index < 5 ? "correction" : "apply";
    const answers = accepted.split("|");
    const options = index === 3 || index === 4 ? shuffle([answers[0], ...noteOrDistractors.split("|")])
      .map(value => ({ value, label: value })) : [];
    return { type, level: "B2", unit: lesson.unit, section: lesson.section,
      prompt, cue, options, answers, explanation: note ?? noteOrDistractors };
  });
  const adapted = mockFinalGrammar[testIndex];
  const [unit, section] = adapted.lesson.split("-");
  const grammar = Object.keys(grammarExerciseTypes).flatMap(type => [...forms, ...appliedForms, ...rewrites].filter(question => question.type === type));
  const index = grammar.findIndex(question => question.unit === Number(unit) && question.section === section
    && question.type === adapted.type && question.level === adapted.level);
  if (index === -1) throw new Error(`No matching grammar slot for mock test ${testIndex + 1}`);
  const options = adapted.distractors ? shuffle([...adapted.answers, ...adapted.distractors])
    .map(value => ({ value, label: value })) : [];
  grammar[index] = { ...grammar[index], ...adapted, options };
  return [...familiar, ...extended, ...matching, ...wordFamilies, ...grammar];
}

function mockVocabularyQuestion(id, prompt, choices, level, explanation, type = "context") {
  const entry = entries.get(id);
  const meaning = id => mockFinalMeanings[id] ?? entries.get(id).en;
  return { type, level, unit: entry.unit, section: entry.section, prompt, cue: "",
    options: (type === "match" ? choices : shuffle(choices)).map(id => ({
      value: id, label: type === "match" ? meaning(id) : britishSpellings[id] ?? entries.get(id).word,
    })),
    answers: [id], explanation: explanation || `${britishSpellings[id] ?? entry.word} means ${type === "match" ? meaning(id) : entry.en}.` };
}

function mockCorrect(question, response) {
  const wholeSentence = question.type === "apply" || question.type === "correction";
  const normalize = value => normalizeGrammarAnswer(value, wholeSentence);
  return question.answers.some(answer => normalize(answer) === normalize(response ?? ""));
}

function mockAnswerLabel(question, value) {
  const option = question.options.find(option => option.value === value);
  return option?.label ?? value;
}
