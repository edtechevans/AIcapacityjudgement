# Educator learning pathway · 2 January 2027

[Open the educator course](https://edtechevans.github.io/AIcapacityjudgement/#/educators). The course retains four AI Capacity modules and four AI Judgement modules. Educators can complete them in any order.

## What changes in each module

| Module | Classroom decision | Evidence to look for |
| --- | --- | --- |
| C1 · AI capability | Which claims belong on the garden club’s graph? | Distinguish a count of seeds that sprouted from a measurement of height. |
| C2 · Personalisation | How can a multilingual learner explain a food web? | Change the way the learner responds while leaving the choice of evidence to them. |
| C3 · Creativity and authenticity | Will a change in the canteen work at lunchtime? | Use feedback from staff and compare waste across similar lunch services. |
| C4 · Collaboration | What information does a teaching team need to plan tomorrow’s lesson? | Practise with invented examples and keep responsibility for decisions with the team. |
| J1 · Agency and intellectual ownership | Who chose which historical account to trust? | Give the learner access to both accounts and ask how they weighed them. |
| J2 · Support and belonging | What can a missed response tell us? | Change access, listen to the learner and look for patterns before deciding on further support. |
| J3 · Assessment and feedback | Can the learner explain a graph they created with a tool? | Probe their understanding of scale on an unfamiliar graph. |
| J4 · Taking action | Whose observations shaped the pick-up proposal? | Trace a contribution to a change in the group’s decision. |

AISG’s Engagement for All framework informs the decisions. Cases use fictional records. Keep real student information out of practice exercises. A course example does not establish approval for a particular tool or use of school data.

## Planning a session

| Stage | Checks | Planned minutes | Activity |
| --- | ---: | ---: | --- |
| Predict | 1 | 2 | Anticipate a classroom outcome. |
| Explore | 1 | 3 | Compare responses to a case and inspect feedback. |
| Apply | 1 | 3 | Classify examples or choose appropriate actions. |
| Challenge | 1 | 4 | Plan or revise a decision for the chosen division. |
| Reflect | 1 | 3 | Respond to new evidence and revisit the prediction. |

Choose Elementary or Secondary for the same eight modules. The two divisions share completion credit. Each module has a 15-minute budget including thinking and discussion. Four modules per strand give 60 minutes for Capacity and 60 minutes for Judgement. Reading speed and retries vary. There is no timer.

For a pilot, invite ten educators across divisions, roles and language backgrounds. Include people who use the reading tools. Separate active individual time from discussion and interruptions. Ask where they lost the thread, whether they could guess from wording and what they would change in a lesson. Compare median times and ranges by module before advertising a measured duration. Collect only voluntary, non-identifying feedback.

## Progress and certificates

The browser keeps the V4.1 key `aicj-educator-progress-v41`. The five retained decisions keep their previous identifiers. A completed module keeps its original date. Partial records resume at the first outstanding decision. Changing division changes the classroom examples and preserves the same record. Earlier unrelated pilots use separate keys.

New attempts require all five decisions and an explicit **Complete module**. After all eight modules, **Get certificate** appears on the educator landing page. The PDF records completion of practice. It confers no professional accreditation. Dates use Guangzhou time. When earlier completions have no recorded dates, the certificate shows its issue date. Reviewing a module keeps the original credit and date.

Names are entered only for PDF export. The public site has no staff sign-in, server backup or school reporting. Use the same browser profile and device to resume. Clearing site data can remove progress. On a shared profile, someone else can see or change that progress.

## Verification

Run `npm run test:unit`, `node scripts/simulate-educators.mjs` and `node scripts/simulate-learners.mjs`. The educator simulation uses the production renderer and handlers with isolated storage, scripted inputs, varied module orders, incorrect answers and reloads. It checks all 256 combinations of completion and 64 previous progress states. It uses the answer key and cannot measure professional judgement or comprehension.

The browser suite in `tests/e2e/educators.spec.mjs` includes keyboard controls, reading aids, completion, PDF export and automated accessibility checks. Manual testing with educators and their assistive technologies is still needed.
