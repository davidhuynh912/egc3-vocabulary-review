"use strict";

// Six challenge items per unit, three per source skill. The last item is C1.
const vocabularyChallenges = {
  1: [
    ["LS-8", "LS-36|LS-41|LS-42", "Before choosing a placement, Leo asked his tutor for a _____ based on what previous students had found useful."],
    ["LS-16", "LS-3|LS-4|LS-13", "The new centre will _____ equipment for learners who cannot afford to buy their own."],
    ["LS-38", "LS-6|LS-35|LS-36", "The instructor turned an _____ idea into something students could see by illustrating it with objects from the classroom."],
    ["WR-26", "WR-13|WR-27|WR-30", "During the semester, her _____ towards group work changed from suspicion to enthusiasm."],
    ["WR-27", "WR-26|WR-29|WR-31", "Travel time was one _____ in the decision. Cost and access also influenced it."],
    ["WR-24", "WR-18|WR-22|WR-23", "The reviewer accepted part of the argument while rejecting its broad conclusion: ‘I agree _____ that the sample was small. That alone doesn’t make the evidence worthless.’", "To some extent limits the degree of agreement. Completely removes that qualification."],
  ],
  2: [
    ["WR-28", "WR-11|WR-30|WR-32", "The growers made an important _____ to the project by donating produce and sharing their expertise."],
    ["WR-29", "WR-9|WR-14|WR-31", "To limit its dependence on imports, the company decided to buy from _____ suppliers within the country."],
    ["WR-25", "WR-5|WR-11|WR-30", "Rather than charging customers more, the shop tried a different _____ to reducing its costs."],
    ["LS-29", "LS-19|LS-31|LS-32", "The school adopted a long-term _____ to reduce waste rather than making changes whenever a new problem appeared."],
    ["LS-31", "LS-13|LS-29|LS-30", "Before altering the menu, the researchers asked for _____ that the new food actually helped students concentrate."],
    ["LS-22", "LS-21|LS-33|LS-34", "The grant panel distinguished established benefits from _____ ones. Better crop yields were plausible, but the trial had yet to demonstrate them.", "Potential means possible without being established. Temporary describes duration and says nothing about whether a result has been demonstrated."],
  ],
  3: [
    ["LS-25", "LS-8|LS-22|LS-29", "The supervisor asked for one more _____ of the proposal to address the budget figures that had changed."],
    ["LS-28", "LS-11|LS-14|LS-32", "The figures _____ a slowdown, although they do not tell us exactly how long it will last."],
    ["LS-29", "LS-15|LS-20|LS-22", "The company adopted a new _____ requiring all suppliers to explain where their materials come from."],
    ["WR-26", "WR-12|WR-24|WR-25", "The _____ estimate was lower because it did not yet include the cost of transporting the equipment."],
    ["WR-28", "WR-9|WR-15|WR-18", "The team hired an engineer to _____ the equipment so it would continue to operate throughout the winter."],
    ["WR-29", "WR-7|WR-23|WR-27", "The board treated reliability as an operational _____, moving it ahead of expansion even though the expansion plan would bring a larger immediate return.", "A priority is given precedence over competing goals. An investment describes a use of resources without saying it ranks first."],
  ],
  4: [
    ["WR-24", "WR-28|WR-29|WR-30", "The report records a steady _____ in shop visits. The figures are lower every month."],
    ["WR-25", "WR-30|WR-31|LS-52", "The writers used the traffic records to _____ that fewer people drove into town after the changes."],
    ["WR-29", "WR-15|WR-24|WR-28", "A large _____ of the budget went to transport, but some funds remained for training."],
    ["LS-47", "LS-19|LS-21|LS-52", "The team spent three years testing the device and _____ received permission to sell it."],
    ["LS-51", "LS-2|LS-8|LS-52", "Local businesses took several years to _____ from the sharp fall in demand."],
    ["LS-38", "LS-37|LS-39|LS-36", "The inspector deliberately rejected the mild description ‘needs cleaning’. With grease and weeks of waste everywhere, she called the kitchen downright _____.", "Filthy is more emphatic than dirty. It fits the inspector’s deliberate escalation and the intensifier downright."],
  ],
  5: [
    ["LS-21", "LS-23|LS-24|LS-26", "Because the instructions changed from one manager to another, staff found them _____ and asked for a single version."],
    ["LS-32", "LS-17|LS-24|LS-26", "The training was _____ for the basic tasks, although it did not cover every situation workers might face."],
    ["LS-33", "LS-30|LS-34|LS-35", "The tutor chose one applicant’s experience to _____ how a small change can improve an interview."],
    ["WR-15", "WR-21|WR-24|WR-31", "The plan will _____ the unused station into a library with workspaces and a café."],
    ["WR-29", "WR-28|WR-30|WR-32", "Routine _____ kept the lift in working order over the years without replacing it."],
    ["WR-25", "WR-19|WR-23|WR-24", "The architects were permitted to _____ parts of the building by adjusting their layout. The contract ruled out reconstruction and required the original materials to stay in place.", "Alter means change part of something. Rebuild suggests constructing it again, while reuse does not in itself suggest modifying it."],
  ],
  6: [
    ["WR-8", "WR-5|WR-14|WR-15", "Flexible hours improved her _____ by giving her enough time to look after family as well as meet her responsibilities at work."],
    ["WR-15", "WR-2|WR-7|WR-14", "The promotion raised his social _____ even though he found the work less satisfying."],
    ["WR-33", "WR-7|WR-31|WR-34", "The survey showed a _____ from office work to flexible working across several industries."],
    ["LS-14", "LS-13|LS-26|LS-27", "The team prepared an _____ of the presentation showing its main sections and the order of the ideas."],
    ["LS-22", "LS-17|LS-20|LS-24", "The committee agreed to _____ the candidate publicly so that voters would know she had its support."],
    ["LS-26", "LS-13|LS-14|LS-27", "Long working hours were a contributing _____ in the rise in stress, even after the analysts took commuting time into account.", "A factor contributes to a result. An instance would be one example of it, and an expectation would be a belief about what might happen."],
  ],
  7: [
    ["LS-8", "LS-7|LS-10|LS-21", "The director wanted to _____ local volunteers in the planning rather than make all the decisions alone."],
    ["LS-19", "LS-16|LS-18|LS-21", "With gradual practice, she managed to _____ her fear enough to speak in front of an audience."],
    ["LS-31", "LS-30|LS-41|LS-43", "The advice proved _____ to the project. It saved months of work and could not have been bought."],
    ["WR-26", "WR-18|WR-28|WR-30", "At first the manager was unaware of the pressure. Reading the feedback made her _____ of the problem."],
    ["WR-27", "WR-20|WR-21|WR-29", "New students may _____ unfamiliar expressions even when they understand most of a lecture."],
    ["WR-28", "WR-26|WR-30|WR-32", "The study separated _____ triggers such as noise and crowding from the bodily processes through which participants experienced fear.", "External refers to triggers outside the body. Internal describes the bodily processes in the contrasting clause."],
  ],
  8: [
    ["WR-22", "WR-19|WR-23|WR-24", "The system was _____ used only for books. It has now been extended to magazines and maps."],
    ["WR-28", "WR-11|WR-15|WR-26", "The new software will _____ users to search the collection from home."],
    ["WR-31", "WR-25|WR-27|WR-32", "The editor postponed _____ of the report until the figures had been checked and the report was ready to release."],
    ["LS-9", "LS-10|LS-15|LS-16", "The moment when the lost child finally reaches the bridge is the _____ of the story. Everything that follows resolves the crisis."],
    ["LS-43", "LS-45|LS-47|LS-48", "The class wrote an _____ explaining how the author created suspense with shifts in point of view."],
    ["LS-49", "LS-9|LS-10|LS-15", "There is no open clash between the characters in this scene. Instead, the reader senses growing _____ because both characters avoid mentioning the missing key.", "Tension is the sense of unease that builds here. Conflict is a struggle or clash, and climax is the point when the tension peaks."],
  ],
  9: [
    ["LS-26", "LS-24|LS-29|LS-39", "The reserve asks visitors to _____ water by limiting how much they use during the dry season."],
    ["LS-42", "LS-44|LS-46|LS-47", "Demand exceeded the station’s _____, so it could not supply enough electricity for every household."],
    ["LS-43", "LS-12|LS-29|LS-39", "The new panels _____ sunlight into electricity that the building can use."],
    ["WR-15", "WR-4|WR-14|WR-18", "The government created a _____ with protected land where hunting is forbidden."],
    ["WR-29", "WR-26|WR-27|WR-28", "A likely _____ of removing the trees is that the slope will lose soil during periods of heavy rain."],
    ["WR-31", "WR-20|WR-24|WR-29", "The report follows used batteries after collection and evaluates the safe _____ of the fraction that cannot be recovered or recycled.", "Disposal describes getting rid of the unusable remainder. A consequence would be an effect of that process."],
  ],
  10: [
    ["WR-13", "WR-6|WR-12|WR-24", "A shorter meeting can be more _____ if everyone has time to prepare and decisions are made promptly."],
    ["WR-25", "WR-26|WR-28|WR-31", "It was hard to _____ on the lecture after several nights without enough sleep."],
    ["WR-32", "WR-11|WR-16|WR-27", "Physiotherapy supported a gradual _____ after the injury, although she could not exercise at full intensity straight away."],
    ["LS-17", "LS-7|LS-34|LS-35", "One _____ of moving all appointments online is that patients without reliable internet may not be able to book."],
    ["LS-18", "LS-11|LS-19|LS-30", "The doctor scheduled a _____ for two weeks later to see whether the symptoms had improved."],
    ["LS-9", "LS-10|LS-12|LS-13", "The estimate does not need to be exact for this comparison. What will _____ is whether both groups were measured in the same way.", "Matter means be important to the result. The clause identifies the decisive criterion without making a claim about persuasion or dependence."],
  ],
};

function buildVocabularyPractice(source) {
  return Object.entries(vocabularyChallenges).flatMap(([unit, rows]) => {
    const challenges = rows.map(([answer, distractors, prompt, explanation], index) => ({
      answer: `${unit}-${answer}`,
      choices: [answer, ...distractors.split("|")].map(id => `${unit}-${id}`),
      prompt, explanation, level: index === rows.length - 1 ? "C1" : "B2",
    }));
    return ["LS", "WR"].flatMap(section => {
      const advanced = challenges.filter(question => question.answer.startsWith(`${unit}-${section}-`));
      const basic = source.filter(question => question.answer.startsWith(`${unit}-${section}-`)
        && !advanced.some(item => item.answer === question.answer)).slice(0, 7);
      return [...basic.map(question => ({ ...question, level: "B1" })), ...advanced];
    });
  });
}
