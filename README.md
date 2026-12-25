# Maths Quest 1.6.0

This package updates the existing buildless 11plus-maths-challenge PWA. Its base is commit 4f27fe095dc8bc499ce676413524139fcbe0c64e. The seven runtime files belong together at the same path on the existing origin. The web app manifest, icon and storage key remain compatible with version 1.3.0.

Daily Quest starts with 18 Year 5–6 questions and 12 estimated 11+ questions, interleaved. A set contains 12 five-option questions and 18 typed answers. Allow around 30 minutes. The timer measures active time and can be hidden. No timeout discards work.

## Progress

Use the same device, browser profile and installed app to access earlier progress. Daily, Practice and Review have separate saved sessions. The Progress screen can resume unfinished daily sets from another day. New settings do not replace a set already started. Use Export progress to download a JSON backup. It stays on the device unless shared.

First-try accuracy counts full marks only. A correct retry earns one mark and enters the review queue. Skips and two unsuccessful attempts earn zero. A first-try success in Review clears the corresponding skill. Old review records that only have a topic are matched by topic and level. Old reports cannot show input values that were never saved.

Adaptive mode prioritises up to four recent weak skills from seven completed daily sets. The difficulty mix remains fixed. The change column compares recent and earlier sets with at least three questions in each group. Difficulty labels are teaching estimates. The practice questions are original variants and are not official entrance papers.

## Adding questions

Parent settings provides a preview by topic, a 20–60% level selector and a text template builder with five answer rules. Templates are local to this browser. Disable a type to exclude it from future sets.

For a new programmatic type, call register(topicIndex, stableId, label, is11Plus, builder, optionalTag) in questions.js. The builder returns item(prompt, answer, hint, working, unit, diagram, distractors). Use a fresh ID for a new skill. Geometry needs a diagram generated from the same variables as the answer. Reuse the area or volume tag for core coverage. Only use trusted diagram code. Text entered in Parent settings is escaped.

## Validation

Run the following from this folder with Node.js 22 or newer.

    node tests/sets.cjs
    node tests/papers.cjs
    node tests/progress.cjs
    node tests/targeted.cjs
    node tests/variation.cjs

The tests cover the template bank and five level mixes, independent calculations for eight multi-step types, and simulated saved progress and scoring. They do not certify examination equivalence or verify an individual device.

## Revision

Select Revision → Start weak spots. Each block of five includes four paper-style variants and one fresh question from a previously missed Daily Quest skill. With no available corrections the full set uses paper skills. Scores and queues use local records on this origin. There is no image upload service. Extend the bank with drill(topicIndex, stableSlug, label, light => item(...)) and add a first step in starters. Keep personal photos out of the repository.

The default set alternates guided Lighter and independent Harder paper questions. Choose a single difficulty or a single skill for focused practice. Daily corrections retain their original difficulty. Settings apply to new sets. A first-try answer over 60 seconds keeps both marks. A slow or unsuccessful paper skill can return after at least two intervening questions, with new values. Successful quick answers reduce its future priority. The progress filters separate guided and independent performance. Review mistakes only opens the previous general review queue including Practice mistakes.

## Worked solutions

Show solution closes an unmarked question immediately for 0/2, including during a retry. It is recorded as Solution viewed and counts towards weak skills. View solution after marking leaves points unchanged. The end screen lists every worked solution. Progress → Full set uses stored daily questions and saves worked examples for other sets completed from 1.5.1 onwards. If local storage fills, older non-daily solution copies may expire to preserve scores and current work.

## Changing the question

For 38 skills, vary() binds a generator to an existing skill ID. A cycle combines three settings with three unknowns. Each group of three changes both setting and question, then a classic example follows. The saved rotation advances only for questions chosen for a set. Parent previews use a separate rotation. Daily Quest, Practice, Review and Revision share the learner’s rotation and retain the original scoring and skill history.

On the first launch after upgrading, today’s untouched daily set and untouched Practice and Revision sets regenerate on opening. Sets with a draft, working, an attempt, a result or saved progress keep their questions. New sets have a generator marker so reopening does not generate another set.
