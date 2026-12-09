"use strict";

// B2 patterns pair two contexts with an answer set, three distractors and a teaching cue.
const grammarB2Patterns = {
  "1-LS-21": [
    ["The policy lowers costs. ___, it makes the application easier to complete.", "The new schedule cuts waiting times. ___, it gives staff more time to answer questions.", "Moreover|Furthermore|In addition|Additionally", "Instead|Nevertheless|Consequently", "Add a separate benefit, without suggesting either benefit causes the other."],
    ["The proposal has one clear advantage. ___ is that it can be introduced without delay.", "The shorter course costs less. ___ is that it suits staff who can only attend in the evenings.", "Another reason|Another advantage|Another benefit", "Another reason that|The additional moreover|In addition", "Use a noun phrase to introduce the next supporting point."],
    ["The first option suits most learners. ___, it provides materials that students can use at home.", "The first measure is inexpensive. ___, it will reach people in remote areas.", "Moreover|Furthermore|In addition|Additionally", "On the other hand|Otherwise|Even though", "Use a formal additive connector to introduce a further advantage."],
    ["I would stick with the evening class. It fits my timetable. ___, two friends are already taking it.", "I would take the train. It is cheaper. ___, there is no need to find parking.", "Besides|Plus|What’s more|Also", "By contrast|Consequently|Otherwise", "Add an independent reason in informal speech."],
  ],
  "1-WR-21": [
    ["The cost of both plans is almost identical. ___, only the second provides access at weekends.", "The two services charge the same fee. ___, one includes training and the other doesn’t.", "However|Nevertheless|Nonetheless|By contrast|In contrast", "Likewise|Moreover|As a result", "Use a connector to signal a difference despite the similarity already mentioned."],
    ["___ the surveys used the same questions, the findings were strikingly different.", "___ the two routes are the same length, the northern route takes much longer.", "Although|Even though|Though|While", "Despite|However|Similarly", "Introduce the fact that makes the result surprising. The opening clause has a subject and verb."],
    ["The email is concise. ___, the text message presents the key information without unnecessary detail.", "The earlier study reported lower costs. ___, the later study found that expenses had fallen.", "Likewise|Similarly|Equally|In the same way", "Nevertheless|Otherwise|Instead", "Link the second point to a comparable finding."],
    ["On the one hand, the new platform is easier to update. ___, it is harder for some learners to use.", "On the one hand, the lower price helps families. ___, the shorter opening hours make visits difficult.", "On the other hand", "As a result|Likewise|For example", "Use the second half of the paired connector for two sides of a point."],
  ],
  "2-LS-39": [
    ["The supplier ___ samples arrived late had to send another batch.", "The grower ___ beans won a prize was invited back the next year.", "whose", "which|who|where", "Show that the samples or beans belong to the person or company."],
    ["The guide took us to the café ___ the final interviews took place.", "They reopened the hall ___ the team first tested the equipment.", "where|in which|at which", "which|whose|when", "Link a place to what happened there. The clause already has a subject."],
    ["The day ___ the new shop opened was also the busiest day of the year.", "She remembers the afternoon ___ the power failed during the launch.", "when|on which~when|on which|during which", "where|who|whose", "Use a relative expression to locate the event in time."],
    ["Lena, ___ we interviewed after the demonstration, runs a training kitchen.", "Asha, ___ the judges invited back, has opened another shop.", "whom|who", "that|which|whose", "Refer to the person as the object of a non-defining clause."],
  ],
  "2-WR-39": [
    ["Meadow Farm, ___ supplied our ingredients last year, is now part of a cooperative.", "The new warehouse, ___ opened in April, can hold twice as much food.", "which", "that|where|whose", "Add extra information about an already identified thing."],
    ["The farms ___ the inspectors rated highest all publish their water use.", "The samples ___ the researchers rejected contained too much salt.", "which|that", "where|who|whose", "Use a relative pronoun as the object of the verb in the defining clause."],
    ["The supplier ___ storage area was damaged offered to replace the order.", "We spoke to the farmer ___ family owns the mill.", "whose", "who|which|where", "Show ownership in the relative clause."],
    ["The site ___ the market began is now a housing development.", "The village ___ both growers have their shops is only a mile away.", "where|in which|at which", "which|whose|whom", "Use a place expression to connect the location to an event."],
  ],
  "2-WR-41": [
    ["The equipment was tested twice, ___ the results still varied between trials.", "The meeting was open to everyone, ___ only a handful of residents attended.", "but|yet", "so|because of|in order to", "Link two independent clauses with a coordinating contrast conjunction."],
    ["The samples were damaged in transit, ___ the researchers repeated the test.", "The store could not accept deliveries on Monday, ___ we moved the order to Tuesday.", "so", "yet|despite|in order to", "Use a coordinating conjunction to connect the cause to its result."],
    ["___ the supplier had not confirmed the price, the committee delayed its decision.", "___ the freezer stopped working overnight, staff moved the food before opening.", "Since|Because|As", "Despite|Therefore|Because of", "Put the reason in a subordinate clause before the main clause."],
    ["___ the first kitchen can prepare larger orders, the second uses less power.", "___ the first sample was cheaper, the second lasted much longer.", "While|Although|Though|Whereas", "Nevertheless|Despite|However", "Contrast the two clauses by subordinating the first one."],
  ],
  "3-LS-57": [
    ["The offer may change. You ___ want to ask whether the current price can be guaranteed.", "The figures are provisional. You ___ want to check them before sending the report.", "might|may", "must to|might to|may be", "Use a modal before want to to soften the suggestion."],
    ["The deadline is flexible. If that is an issue, you ___ request an extension or share the work with another team.", "If transport is difficult, you ___ arrange delivery or collect the order after work.", "could|might|may", "could to|could requesting|might requested", "Present these as options available to the listener."],
    ["Given how much the two offers differ, you ___ check what is included before signing.", "Before committing to the project, you ___ verify that the funding has been approved.", "should", "should to|should checking|should checked", "Give a clear recommendation with SHOULD."],
    ["You might want ___ the suppliers separately so they can explain their offers.", "You might want ___ the applicants before making the shortlist.", "to contact", "contacting|contact|to contacting", "Complete the softened suggestion using CONTACT after want."],
  ],
  "3-WR-57": [
    ["Visitors ___ enter the loading area. The safety notice prohibits entry even when it looks empty.", "Staff ___ forward these messages. The confidentiality policy prohibits sharing them.", "mustn’t|must not", "needn’t|don’t have to|must not to", "Use MUST to express a prohibition."],
    ["Staff ___ attend in person. They can complete the session online.", "Applicants ___ pay to register. Registration is free.", "don’t have to|do not have to|don’t need to|do not need to|needn’t|need not", "mustn’t|must not|don't have", "Say that the action is optional or unnecessary."],
    ["A contractor ___ provide proof of insurance before starting work. Use HAVE TO.", "A new employee ___ complete the safety module before entering the lab. Use HAVE TO.", "has to", "have to|has|has to providing", "Use the correct form for a singular subject."],
    ["The reports need ___ checked before they can be circulated.", "These forms need ___ approved before payment is released.", "to be", "being to|to have|been", "Use need followed by a passive infinitive."],
  ],
  "4-LS-75": [
    ["The team tested the drainage ___ work on the pavement began so it could fix any leaks first.", "The organiser confirmed the seating plan ___ tickets went on sale so buyers could see their seats.", "before", "after|once|because of", "The first action needed to happen earlier than the second."],
    ["The programme restarted ___ the technicians restored power.", "The council reopened the park ___ the engineers finished the safety checks.", "after|once|when", "before|in order to|because of", "Place the restart or reopening after the work was completed."],
    ["The team published maps ___ residents could find the temporary stops.", "The organisers put up signs ___ people could find the hall without asking for help.", "so that|so", "because of|in order to|despite", "The reason for the action was its intended effect. Use a connector before a full clause."],
    ["The library closed early ___ a pipe had burst on the ground floor.", "They delayed the launch ___ the equipment had failed its safety check.", "because|since|as", "because of|in order to|so that", "Introduce the explanation with a connector followed by a full clause."],
  ],
  "4-WR-75": [
    ["Revenue ___ from £8,000 to £12,000 after the firm launched the website.", "The number of visitors ___ by a third after the museum reduced the ticket price.", "rose", "rise|rised|risen", "Use RISE in the completed past period."],
    ["Unit sales ___ despite a rise in the advertising budget.", "The average journey time ___ after the second bridge opened.", "fell", "fallen|fall|falled", "Use the irregular past form of FALL."],
    ["The cost of repairs didn’t ___ at the start of the second quarter.", "Staff turnover didn’t ___ immediately after the company changed its policy.", "fall", "fell|fallen|falling", "Use FALL after didn’t."],
    ["The cost per visit changed ___ the first and final months of the trial.", "The pattern was broadly similar ___ 2019 and 2022.", "between", "from|through to|until", "Use the preposition that pairs with AND to link two endpoints."],
  ],
  "5-LS-93": [
    ["The change was under one percentage point, so the revised figure is only ___ higher.", "The difference was so small that the new estimate is only ___ lower than the original.", "slightly|marginally|a little|fractionally", "considerably|substantially|far", "Modify a comparative to show a very small difference."],
    ["The journey took almost twice as long, so it was ___ longer than expected.", "The second cohort scored forty points more, so its average was ___ higher.", "considerably|significantly|substantially|much|far|a lot", "slightly|marginally|a little", "Modify the comparative to reflect a large difference."],
    ["Only ___ of the applicants had experience in both fields. We counted three.", "Just ___ of the respondents selected the final option, a total of four people.", "a few|a small number|several", "a little|much|an amount", "Show that a small number within a specific countable group is meant."],
    ["The pilot needs ___ time for extra testing. Two or three days should be enough.", "The team requested ___ funding, just enough for one more set of tests.", "a little|some|a small amount of", "a few|several|a small number of", "Use a quantifier for a small non-count quantity."],
  ],
  "5-WR-93": [
    ["The plant was using ___ water for a town already coping with shortages.", "The project was taking ___ time for the team to complete its other tasks.", "too much", "too many|a few|too few", "Show an excessive quantity with a non-count noun."],
    ["The room had ___ desks for the available floor space, which blocked the aisle.", "The schedule put ___ appointments in the same hour, so the clinic could not see everyone.", "too many", "too much|much|a little", "Show an excessive number with a plural count noun."],
    ["There is ___ room left in the budget, so even a small extra charge is a problem.", "There was ___ traffic on the route after midnight. We went several minutes without seeing another car.", "hardly any|very little|almost no|little", "very few|many|few", "Use a determiner that shows an amount close to zero."],
    ["There were ___ available seats when we called. Every seat had been booked.", "There was ___ information at the desk. Staff had not received any updates.", "no|not any", "none|nothing|neither", "Use a zero-quantity expression directly before a noun."],
  ],
  "6-LS-111": [
    ["If the workload becomes difficult to manage, you ___ want to ask your tutor about an extension.", "If your manager is unavailable, you ___ want to ask another team member for feedback.", "might|may", "might to|may be|might have", "Use a modal to make the advice tentative."],
    ["If I ___ in your position, I would contact the tutor before making a decision.", "If I ___ you, I would ask who can help before the deadline.", "were", "would be|will be|am", "Use the conventional past form in this imagined advice."],
    ["If you ___ the instructions, you could ask for a short example.", "If you ___ the feedback, you should ask which part of your answer needs work.", "don’t understand|do not understand", "won’t understand|wouldn’t understand|doesn’t understand", "Use present simple in a real if-clause."],
    ["If I were in your position, I ___ discuss the change with the rest of the team first.", "If I were you, I ___ make the easier changes first and then request another review.", "would|could|might", "would to|will to|would discussing", "Complete advice about what someone would do in an imagined situation."],
  ],
  "6-WR-111": [
    ["If the council ___ the current proposal, the work will begin in September.", "If the school ___ the change, teachers will be able to apply for training.", "approves", "will approve|would approve|approve", "Use APPROVE in a real if-clause with a singular subject."],
    ["If the council ___ a larger budget, it could improve both facilities this year.", "If the company ___ more staff, its existing team could take on the extra work.", "had", "would have|will have|having", "Use HAVE in an imagined present situation."],
    ["What ___ happen to waiting times if the centre shortened each appointment?", "How ___ the timetable change if lessons started an hour later?", "would|could|might", "would to|will to|would happened", "Form a question about a hypothetical result."],
    ["If the job finished earlier each day, he ___ spend more time with his family.", "If the room were larger, we ___ run both workshops at once.", "could|would be able to", "could to|will be able to|would able to", "Use a modal expression for ability in an imagined situation."],
  ],
  "7-LS-129": [
    ["The editor ___ hasn’t approved the draft, despite two reminders.", "The team ___ hasn’t received the results, even though the deadline passed yesterday.", "still", "yet|already to|never have", "Stress that the expected action remains unfinished."],
    ["There is no need to call again. Staff have ___ booked the next appointment.", "We can take these boxes to reception. I have ___ printed the labels.", "already", "yet to|still have|ever to", "Use the adverb that shows the task is done before now."],
    ["Have the organisers announced the final dates ___? We need them before we can book tickets.", "Have the researchers sent their comments ___? We cannot complete the report without them.", "yet", "ever to|still have|already to", "Ask whether an expected event has happened."],
    ["Have you ___ given evidence at a formal meeting?", "Has this team ___ run the event without external support?", "ever", "ever to|yet to|never have", "Ask whether the experience has happened at any time."],
  ],
  "7-WR-129": [
    ["The researchers have followed this group ___ the study began in 2022.", "The centre has offered reduced fees ___ the scheme was introduced.", "since", "for|during|ago", "Use the connector followed by the clause that gives the starting event."],
    ["The scheme has been in operation ___ just over eighteen months.", "The service has accepted online bookings ___ more than four years.", "for", "since|ago|at", "Use the preposition that introduces a duration."],
    ["The committee ___ three appeals so far, and the fourth is still under review.", "The committee ___ six cases so far, and the remaining two are scheduled for tomorrow.", "has heard|have heard", "has hear|had hear|have hearing", "Use the present perfect of HEAR with an unfinished period."],
    ["The researchers have recently ___ a link that could explain the unexpected results.", "The team has recently ___ a way to measure smaller changes.", "found", "find|founding|finds", "Use the past participle of FIND in a present perfect statement."],
  ],
  "8-LS-147": [
    ["The microphone failed while the delegates ___ possible changes to the timetable.", "At the moment the alarm rang, the two managers ___ the final details.", "were discussing", "was discussing|were discuss|are discussing", "Use the past progressive of DISCUSS for the activity already in progress."],
    ["While the team was carrying bags out of the building, the first bus ___ into the car park.", "While residents were talking outside, the second delivery van ___ up beside them.", "drove", "was drive|were driving|drives", "Use the simple past of DRIVE for the separate event."],
    ["The figures were uploading ___ the internet connection stopped working and the upload froze.", "She was opening the window ___ the handle suddenly broke.", "when|as", "due to|despite|in order to", "Introduce the shorter event that interrupts the action."],
    ["What ___ you doing when the warning appeared?", "Where ___ they going when the road was closed?", "were", "was|did|do", "Put the past form of BE before the subject in the progressive question."],
  ],
  "8-WR-147": [
    ["By the time admissions opened, the staff ___ the forms they needed.", "Before the manager arrived, the team ___ a briefing for everyone.", "had prepared", "had prepare|have prepared|had preparing", "Use the past perfect of PREPARE to place the action before the later event."],
    ["The visitors ___ shortly after the team had put away the equipment.", "The committee ___ several hours after the inspectors had finished their work.", "arrived", "arrive|had arrive|have arrived", "Use the simple past of ARRIVE for the later event."],
    ["She asked for another copy because she ___ the original notes at home.", "He couldn't open the office because he ___ the key in another building.", "had left", "had leave|had leaving|has leave", "Use LEAVE in the past perfect to show an earlier cause."],
    ["The firm didn’t ___ the report until the accountants had checked every figure.", "The researchers didn’t ___ the study until the review had been completed.", "publish", "published|publishing|publishes", "Use the base form of PUBLISH after didn’t."],
  ],
  "9-LS-165": [
    ["The samples may ___ before delivery if the temperature in the van is too high.", "The records may ___ if the new server is installed without a backup.", "be damaged", "been damaged|be damage|damage", "Use DAMAGE to show what might happen to the samples or records."],
    ["The faulty sensors should ___ before the equipment is used again.", "The worn cables should ___ before students return to the lab.", "be replaced", "been replaced|be replacing|be replace", "Use REPLACE to recommend an action with the object as the subject."],
    ["The draft must not ___ outside the team until it has been approved.", "These results must not ___ outside the lab until staff have checked them.", "be shared|be circulated|be distributed", "been shared|be share|sharing", "Use a modal passive to describe what is prohibited."],
    ["The panels can ___ without removing the whole roof.", "The new sensors can ___ while the building is still in use.", "be installed|be fitted", "been installed|be install|install", "Use the modal passive of INSTALL or FIT to focus on the equipment."],
  ],
  "9-WR-165": [
    ["Several cycle routes ___ this year, and commuters are already using them.", "Three testing centres ___ this month, and all can accept appointments.", "have been opened|have been established", "has been opened|have being opened|have been open by", "Use the present perfect passive with a plural subject."],
    ["By the time the inspectors arrived, the faulty parts ___ from the machine.", "By the time the lab reopened, all the damaged equipment ___ from the site.", "had been removed", "had been remove|has been remove|had being removed", "Use REMOVE to show the passive action that came before the past reference point."],
    ["The report has not ___, so staff cannot cite its findings in their presentations.", "The figures have not ___, so the public cannot read them yet.", "been published|been released|been made public", "being published|be published|been publish", "Keep the focus on the report or figures and use a negative present perfect passive."],
    ["The data had not ___ by the time the committee met.", "The wiring had not ___ before the electrician arrived.", "been checked|been verified|been inspected", "be checked|being checked|been check", "Use a negative past perfect passive."],
  ],
  "10-LS-183": [
    ["Could you tell me why the clinic ___ yesterday?", "Do you know why the supplier ___ last Friday?", "closed~cancelled|canceled", "did it close|did closed|closes~did it cancel|did cancelled|cancels", "Put the subject before the simple past verb in the indirect question."],
    ["Could you tell me what time the appointment ___?", "Do you know what time the information session ___?", "starts|begins", "does it start|does start it|start does", "Use statement order and preserve the present simple."],
    ["Do you know ___ the clinic accepts bookings on weekends?", "Could you tell me ___ the new machine needs a separate power supply?", "if|whether", "what|who|how many", "Use a connector for an embedded yes/no question."],
    ["Can you tell me how long the team ___ to finish the review last year?", "Do you know how long the surgery ___ to process these forms last week?", "took", "did it take|did took|takes did", "Embed the question with TAKE in the simple past."],
  ],
  "10-WR-183": [
    ["The nurses said, ‘We have checked the records.’ They said they ___ the records.", "The technicians said, ‘We have checked the equipment.’ They said they ___ the equipment.", "had checked", "had check|have check|had checking", "Backshift the present perfect in the reported statement."],
    ["The staff said, ‘We will contact everyone on Friday.’ The staff said they ___ contact everyone on Friday.", "The researchers said, ‘We will publish the results next month.’ They said they ___ publish the results the following month.", "would", "would to|would contacting|will to", "Backshift WILL and preserve the base verb in the report."],
    ["‘We can finish the review today,’ the researchers said on Monday. They said they could finish the review ___.", "‘We can issue the replacement today,’ the staff said on Friday. They said they could issue it ___.", "that day|on that day", "that today|on today|the next day", "Adjust TODAY to refer to the original day of speaking."],
    ["‘Our study is almost complete,’ the researchers said. They said ___ study was almost complete.", "‘Our deliveries will be late,’ the suppliers said. They said ___ deliveries would be late.", "their", "them|they|theirs", "Change the possessive adjective OUR to match the person being reported."],
  ],
};

const grammarC1Rewrites = {
  "1-LS-21": [
    ["The shorter course costs less. It can also reach people who work at weekends. Neither advantage is presented as a consequence of the other.", "Start ‘The shorter course costs less.’ Add the second point with FURTHERMORE and ‘it can reach people who work at weekends’.", "The shorter course costs less. Furthermore, it can reach people who work at weekends.", "Furthermore adds an independent supporting reason and does not imply causation."],
  ],
  "1-WR-21": [
    ["Both schemes can reduce costs, but only the second protects jobs. The writer wants to acknowledge the shared benefit before introducing the limitation.", "Start ‘Although both schemes can reduce costs’ and end ‘only the second protects jobs’. Write one sentence.", "Although both schemes can reduce costs, only the second protects jobs.|Although both schemes can reduce costs only the second protects jobs.", "Although subordinates the shared benefit and leaves the distinctive benefit in the main clause."],
    ["On-site sessions make it easier to ask questions. Remote sessions give people with travel difficulties better access. Present the contrast without making either advantage sound like a result.", "Use WHEREAS. Begin ‘Whereas on-site sessions make it easier to ask questions’ and keep ‘remote sessions give people with travel difficulties better access’.", "Whereas on-site sessions make it easier to ask questions, remote sessions give people with travel difficulties better access.", "Whereas contrasts two advantages without implying that one causes the other."],
  ],
  "2-LS-39": [
    ["Our local café is closing. We held the first consultation at that café. Listeners already know which café we mean.", "Keep ‘Our local café’ as the subject. Use AT WHICH for the extra detail and end ‘is closing’.", "Our local café, at which we held the first consultation, is closing.", "At which refers to a place in formal English. The commas mark the consultation as extra information."],
  ],
  "2-WR-39": [
    ["Two farms supplied the survey. One farm’s water bill doubled. Only that farm asked for more time to respond.", "Begin ‘The farm whose…’ and use ‘water bill doubled’ to identify which farm ‘asked for more time to respond’.", "The farm whose water bill doubled asked for more time to respond.", "The defining clause identifies one farm out of two, so it takes no commas."],
    ["Cedar Farm uses less water than its neighbours. It supplied both schools during the trial. The farm’s name already identifies it.", "Begin ‘Cedar Farm’ with a non-defining WHICH clause containing ‘supplied both schools during the trial’. End ‘uses less water than its neighbours’.", "Cedar Farm, which supplied both schools during the trial, uses less water than its neighbours.", "Which introduces extra information about the named farm. The main comparison stays outside the commas."],
  ],
  "2-WR-41": [
    ["The supplier could replace the damaged boxes. The replacement would not arrive before the event. The committee cancelled the order for this reason.", "Begin ‘The supplier could replace the damaged boxes’. Use BUT for contrast and SINCE to introduce ‘the replacement would not arrive before the event’. Finish ‘the committee cancelled the order’.", "The supplier could replace the damaged boxes, but since the replacement would not arrive before the event, the committee cancelled the order.", "But contrasts the offer with the decision. Since introduces the reason inside the second part of the sentence."],
  ],
  "3-LS-57": [
    ["The price is provisional. Your colleague is considering the question ‘Can the seller confirm the final price in writing?’", "Advise your colleague to ask that question. Begin with YOU and use MIGHT WANT TO and WHETHER. Keep the details of the question.", "You might want to ask whether the seller can confirm the final price in writing.", "Might want to softens the suggestion. The embedded question keeps statement order after whether."],
    ["Unless the original quote remains valid, the firm may exceed its budget. Advise a colleague to check before agreeing, while making it clear the decision is theirs.", "Use SHOULD and start ‘You should check whether the original quote is still valid’. Add ‘before agreeing to the order’.", "You should check whether the original quote is still valid before agreeing to the order.", "Should gives advice rather than imposing a requirement. Whether retains the uncertainty about the quote."],
  ],
  "3-WR-57": [
    ["Applicants can choose whether to attend the briefing. They are prohibited from sharing training materials outside the course.", "Begin ‘Applicants don’t have to attend the briefing’. Join the clauses with BUT and use MUST NOT before ‘share training materials outside the course’.", "Applicants don’t have to attend the briefing, but they must not share training materials outside the course.|Applicants don’t have to attend the briefing but they must not share training materials outside the course.|Applicants don’t have to attend the briefing, but must not share training materials outside the course.", "Don’t have to shows that attendance is optional. Must not states the separate prohibition."],
  ],
  "4-LS-75": [
    ["Residents reported repeated accidents. The council changed the route afterwards. Its aim was to keep school buses away from the junction, but success has not yet been measured.", "Begin ‘After residents reported repeated accidents’ and connect ‘the council changed the route’ to its purpose using IN ORDER TO. End ‘keep school buses away from the junction’.", "After residents reported repeated accidents, the council changed the route in order to keep school buses away from the junction.|After residents reported repeated accidents the council changed the route in order to keep school buses away from the junction.", "After orders the events, while in order to states an intended outcome without claiming it was achieved."],
  ],
  "4-WR-75": [
    ["In March the shop sold 120 items online. In June it sold 160. In-store sales were unchanged between those months.", "Start ‘Online sales rose from 120 to 160 items between March and June’. Join the clauses with BUT. Use ‘in-store sales’ plus negative past RISE and ‘over the same period’.", "Online sales rose from 120 to 160 items between March and June, but in-store sales didn’t rise over the same period.|Online sales rose from 120 to 160 items between March and June, but in-store sales did not rise over the same period.|Online sales rose from 120 to 160 items between March and June but in-store sales didn’t rise over the same period.|Online sales rose from 120 to 160 items between March and June but in-store sales did not rise over the same period.", "Rose is the irregular affirmative form. After did not, use rise. From and to mark the values, and between and and mark the dates."],
    ["In April, shops sold 140 units. By July, shops sold 95. Meanwhile, online sales were unchanged.", "Begin ‘In-store sales’. Give the two values using the past form of FALL and FROM … TO …, then use BETWEEN … AND … for the months. Write a second sentence starting ‘Online sales’ with the negative past of FALL and ‘over the same period’.", "In-store sales fell from 140 to 95 units between April and July. Online sales did not fall over the same period.|In-store sales fell from 140 to 95 units between April and July. Online sales didn’t fall over the same period.|In-store sales fell from 140 units to 95 between April and July. Online sales didn’t fall over the same period.|In-store sales fell from 140 units to 95 between April and July. Online sales did not fall over the same period.", "Fell is the irregular affirmative. Didn’t fall uses the base form. The first pair of prepositions reports values and the second reports time."],
  ],
  "5-LS-93": [
    ["In the first class, 11 out of 50 students chose the online option. In the second, 12 out of 50 did. The speaker wants to report the difference without making it sound large.", "Begin ‘Slightly more students’ and finish with ‘chose the online option in the second class than in the first’.", "Slightly more students chose the online option in the second class than in the first.", "Slightly modifies more to communicate the small difference without claiming precise equality."],
    ["Only three of the applicants had previous experience. Most of the applicants had plenty of time to prepare. Keep the reference to the same group.", "Write ‘Only a few of the applicants’ followed by ‘had previous experience’. Use ALTHOUGH to introduce ‘most of them had a lot of time to prepare’.", "Only a few of the applicants had previous experience, although most of them had a lot of time to prepare.|Only a few of the applicants had previous experience although most of them had a lot of time to prepare.", "A few of refers to a small part of a specified group. A lot of can quantify the non-count noun time."],
  ],
  "5-WR-93": [
    ["The clinic scheduled more appointments than it could handle. However, the waiting room had almost no space for visitors.", "Begin ‘The clinic scheduled’ and use TOO MANY before ‘appointments’. Use BUT to introduce ‘there was hardly any space for visitors in the waiting room’.", "The clinic scheduled too many appointments, but there was hardly any space for visitors in the waiting room.|The clinic scheduled too many appointments but there was hardly any space for visitors in the waiting room.", "Too many describes excess with a plural count noun. Hardly any shows a near-zero quantity with space."],
  ],
  "6-LS-111": [
    ["You would ask for clearer instructions before accepting the role if you were in your colleague’s position. Give the advice directly without sounding like an order.", "Start ‘If I were you’ and use WOULD with ‘ask for clearer instructions before accepting the role’.", "If I were you, I would ask for clearer instructions before accepting the role.|If I were you I would ask for clearer instructions before accepting the role.|If I were you, I’d ask for clearer instructions before accepting the role.", "If I were you frames the recommendation as imagined advice rather than an instruction."],
  ],
  "6-WR-111": [
    ["The workshop cannot accept more learners under its current staffing limits. Two additional tutors would increase capacity without reducing individual support.", "Begin ‘If the workshop had two additional tutors’. Use COULD and end ‘accept more learners without reducing individual support’.", "If the workshop had two additional tutors, it could accept more learners without reducing individual support.|If the workshop had two additional tutors it could accept more learners without reducing individual support.", "Had signals the hypothetical staffing situation. Could describes the resulting possibility without making a promise."],
    ["Approval is still possible this week, so the team has a real plan to start on Monday. The team can only avoid a long delay with extra funding, which it does not currently have.", "Write two sentences with IF. For real approval, begin ‘If approval comes this week’ and use WILL with ‘the team … start on Monday’. For the imagined funding, begin ‘If the team had extra funding’ and use COULD with ‘it … avoid a long delay’.", "If approval comes this week, the team will start on Monday. If the team had extra funding, it could avoid a long delay.|If approval comes this week the team will start on Monday. If the team had extra funding it could avoid a long delay.", "The present simple with will describes a real possibility and its planned result. Had with could signals an imagined condition and its possible result."],
  ],
  "7-LS-129": [
    ["The panel has approved the timetable. Its feedback has not arrived even though the deadline has passed.", "Start ‘The panel has already approved the timetable’. Join with BUT. Use STILL before the negative auxiliary in ‘it … hasn’t sent its feedback’.", "The panel has already approved the timetable, but it still hasn’t sent its feedback.|The panel has already approved the timetable but it still hasn’t sent its feedback.|The panel has already approved the timetable, but it still has not sent its feedback.", "Already marks a completed action. Still before hasn’t stresses how long the other action remains unfinished."],
    ["You want to ask two separate things: whether a speaker has given evidence at any time in their life and whether they have sent an expected written statement.", "Write two questions beginning ‘Have you…’. Use EVER with ‘given evidence’ and YET with ‘sent your written statement’.", "Have you ever given evidence? Have you sent your written statement yet?", "Ever asks about experience at any time. Yet asks whether a specific expected action has happened."],
  ],
  "7-WR-129": [
    ["The team began tracking the same students in 2022 and continues to do so. The analysis began during that period, but the report must describe the ongoing tracking.", "Begin ‘The team has tracked’ and keep ‘the same students since 2022’.", "The team has tracked the same students since 2022.", "The present perfect connects the ongoing tracking to the present. Since introduces its starting point."],
  ],
  "8-LS-147": [
    ["The delegates had started discussing the proposal and were still in the middle of it when the fire alarm sounded.", "Begin ‘While the delegates’ with DISCUSS in the past progressive. End ‘the fire alarm sounded’. Use ‘the proposal’ after DISCUSS.", "While the delegates were discussing the proposal, the fire alarm sounded.|While the delegates were discussing the proposal the fire alarm sounded.", "The past progressive establishes what was in progress. The past simple places the alarm on the timeline as the interrupting event."],
  ],
  "8-WR-147": [
    ["When the inspectors arrived, both the removal of the old equipment and the preparation of the final report were already complete.", "Begin ‘By the time the inspectors arrived, the team’. Use past perfect for both actions and include ‘removed the old equipment and prepared the final report’.", "By the time the inspectors arrived, the team had removed the old equipment and prepared the final report.|By the time the inspectors arrived, the team had removed the old equipment and had prepared the final report.|By the time the inspectors arrived the team had removed the old equipment and prepared the final report.", "Had can be shared by both participles or repeated. Both actions precede the inspectors’ arrival."],
    ["The director noticed the missing pages in the morning. Earlier, a member of staff had printed the file and had not checked the last page before sending it.", "Start ‘The director noticed the missing pages in the morning’. Use BECAUSE to explain that ‘a member of staff’ printed the file and failed to check the last page. Use past perfect for both earlier actions. End ‘before sending it’.", "The director noticed the missing pages in the morning because a member of staff had printed the file and had not checked the last page before sending it.|The director noticed the missing pages in the morning because a member of staff had printed the file and hadn’t checked the last page before sending it.", "Noticed gives the later event. Had printed and had not checked mark the two earlier events, with a different polarity for each."],
  ],
  "9-LS-165": [
    ["Safety guidance permits staff to replace the sensors while the machine is off. It prohibits replacement while it is running.", "Start ‘The sensors’ and combine both rules with BUT. Use CAN for permission and MUST NOT for prohibition. Keep ‘while the machine is off’ and ‘while it is running’.", "The sensors can be replaced while the machine is off, but they must not be replaced while it is running.|The sensors can be replaced while the machine is off but they must not be replaced while it is running.|The sensors can be replaced while the machine is off, but must not be replaced while it is running.|The sensors can be replaced while the machine is off but must not be replaced while it is running.", "Can be replaced expresses permission, while must not be replaced expresses a prohibition. Both keep the focus on the sensors."],
    ["The draft is confidential, but the final report may be shared after approval. The policy should focus on the documents rather than the staff.", "Use two sentences. Begin ‘The draft must not…’ and ‘The final report may…’. Use SHARE in the passive and end the second sentence with ‘after approval’.", "The draft must not be shared. The final report may be shared after approval.", "The passive keeps the documents as subjects. Must not and may distinguish prohibition from permission."],
  ],
  "9-WR-165": [
    ["The crew has removed the damaged panels. Before the supervisor arrived yesterday, the crew had also installed the replacements. The report should focus on the equipment.", "Write two sentences beginning ‘The damaged panels’ and ‘By the time the supervisor arrived yesterday, the replacements’. Use present perfect passive and past perfect passive respectively. Omit the crew.", "The damaged panels have been removed. By the time the supervisor arrived yesterday, the replacements had been installed.|The damaged panels have been removed. By the time the supervisor arrived yesterday the replacements had been installed.", "Have been removed connects the removal to now. Had been installed places installation before the supervisor’s arrival."],
  ],
  "10-LS-183": [
    ["You need to know whether the clinic takes new patients and when the pharmacist returns. You want to ask both politely in one sentence.", "Start ‘Could you tell me whether’ and join ‘the clinic takes new patients’ to ‘when the pharmacist returns’ using AND.", "Could you tell me whether the clinic takes new patients and when the pharmacist returns?", "Whether introduces the embedded yes/no question. The embedded Wh- clause also follows statement order."],
    ["A colleague may know why the supplier left early and whether anyone else can sign the forms. Ask politely without assuming the second answer.", "Begin ‘Do you know why’ and join ‘the supplier left early’ and ‘whether anyone else can sign the forms’ with AND.", "Do you know why the supplier left early and whether anyone else can sign the forms?", "Past tense stays on left in the embedded Wh- clause. Whether leaves the yes/no issue open."],
  ],
  "10-WR-183": [
    ["On Monday the clinicians said, ‘We have checked the results, but we will discuss them again tomorrow.’ You are reporting the statement later.", "Begin ‘The clinicians said that’. Backshift both verbs and adjust the day reference. Use ‘they’, ‘the results’ and ‘them again the following day’.", "The clinicians said that they had checked the results but would discuss them again the following day.|The clinicians said that they had checked the results, but would discuss them again the following day.|The clinicians said that they had checked the results but they would discuss them again the following day.|The clinicians said that they had checked the results, but they would discuss them again the following day.", "Have checked becomes had checked, will becomes would, and tomorrow becomes the following day when reported from a later point."],
  ],
};

function grammarPracticeExercises(lesson) {
  const key = grammarLessonKey(lesson);
  const patterns = grammarB2Patterns[key];
  const rewrites = grammarC1Rewrites[key];
  const basic = grammarExercises(lesson);
  const b2Slots = {
    choice: [[0, 0], [1, 0]],
    fill: [[2, 0], [3, 0]],
    correction: [[0, 1], [1, 1]],
    apply: [[2, 1], [3, 1]].slice(0, 3 - rewrites.length),
  };
  return Object.entries(grammarExerciseTypes).flatMap(([type, { count }]) => {
    const expanded = b2Slots[type].map(([row, variant]) => {
      const [first, second, accepted, distractors, cue] = patterns[row];
      const alternatives = value => {
        const [initial, alternate = initial] = value.split("~");
        return (variant ? alternate : initial).split("|");
      };
      const template = variant ? second : first;
      const gaps = alternatives(accepted);
      const wrong = alternatives(distractors);
      const sentence = gap => template.replace("___", () => gap);
      const complete = type === "correction" || type === "apply";
      const answers = complete ? gaps.map(sentence) : gaps;
      const options = type === "choice" ? [answers[0], ...wrong] :
        type === "correction" ? [answers[0], ...wrong.map(sentence)] : [];
      const prompt = type === "correction" ? sentence(wrong[0]) :
        type === "apply" ? sentence(`[${wrong[0]}]`) : template;
      return { id: `${key}-B2-${type}-${row}`, type, level: "B2", prompt, cue, answers, options,
        explanation: `Model answer: ${sentence(gaps[0])} ${cue}` };
    });
    if (type === "apply") {
      expanded.push(...rewrites.map(([prompt, cue, accepted, explanation], index) => ({
        id: `${key}-C1-${index}`, type, level: "C1", prompt, cue, answers: accepted.split("|"), options: [], explanation,
      })));
    }
    return [...basic.filter(question => question.type === type).slice(0, count - expanded.length)
      .map(question => ({ ...question, level: "B1" })), ...expanded];
  });
}
