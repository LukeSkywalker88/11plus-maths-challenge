# Maths Quest 1.8.2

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
    node tests/speed.cjs

The tests cover the template bank and five level mixes, independent calculations for eight multi-step types, and simulated saved progress and scoring. They do not certify examination equivalence or verify an individual device.

## Revision

Select Revision → Start weak spots. Each block of five includes four paper-style variants and one fresh question from a previously missed Daily Quest skill. With no available corrections the full set uses paper skills. Scores and queues use local records on this origin. There is no image upload service. Extend the bank with drill(topicIndex, stableSlug, label, light => item(...)) and add a first step in starters. Keep personal photos out of the repository.

The default set alternates guided Lighter and independent Harder paper questions. Choose a single difficulty or a single skill for focused practice. Daily corrections retain their original difficulty. Settings apply to new sets. A first-try answer over 60 seconds keeps both marks. A slow or unsuccessful paper skill can return after at least two intervening questions, with new values. Successful quick answers reduce its future priority. The progress filters separate guided and independent performance. Review mistakes only opens the previous general review queue including Practice mistakes.

## Worked solutions

Show solution closes an unmarked question immediately for 0/2, including during a retry. It is recorded as Solution viewed and counts towards weak skills. View solution after marking leaves points unchanged. The end screen lists every worked solution. Progress → Full set uses stored daily questions and saves worked examples for other sets completed from 1.5.1 onwards. Completed sets are archived in batches of 30 in IndexedDB on the same device. Current work stays in localStorage. Clearing site data removes both. Use the progress export for a backup.

## Changing the question

For 38 skills, vary() binds a generator to an existing skill ID. A cycle combines three settings with three unknowns. Each group of three changes both setting and question, then a classic example follows. The saved rotation advances only for questions chosen for a set. Parent previews use a separate rotation. Daily Quest, Practice, Review and Revision share the learner’s rotation and retain the original scoring and skill history.

On the first launch after upgrading, today’s untouched daily set and untouched Practice and Revision sets regenerate on opening. Sets with a draft, working, an attempt, a result or saved progress keep their questions. New sets have a generator marker so reopening does not generate another set.

## Speed & graphs

Open Revision → Speed & graphs. Each block of five practises a formula, a rate, two distance–time graphs and a journey problem. The group uses 12 new skills plus the existing catching-up skill and Paper 38. Missed or slower skills can return with fresh numbers. A new mixed Weak spots set also includes a graph. Daily Quest keeps its existing blueprint.

Graph coordinates and axis scales are stored with the question. Orange guides appear in worked solutions. Distance from a fixed point can decrease, whereas total distance travelled cannot. Individual speed skills appear in the results breakdown. No photos or handwriting are included.

## Paper 36–40

Open Revision → Paper 36–40 for digit arrangements, digit frequency, journey times, matching prices and shared work. The first mixed set starts with the sample values. Later sets vary the problems.

## Long-run checks

Run node tests/stress.cjs 1607 and repeat with a different numeric seed. Run node tests/storage.cjs for a simulated year of daily and revision records, archive recovery and missing batches. Run node tests/speed.cjs to verify graph answers and units.

## Paper 10–13

Revision → Paper 10–13 always has seven questions. The first set uses the worksheet values. Subsequent sets vary the numbers and include inverse problems. Each comparison requires both largest and smallest selections for credit. Partial selections survive reopening. All seven skills can also appear in Weak spots, and the proportional journey problem can appear in Speed & graphs. Run node tests/p5.cjs and node tests/progress.cjs for answer checks and session behaviour.

## Solve equations

Open Revision → Solve equations. Each level supports sets of 5, 10, 15 or 20. Choose Lighter for a first step, Harder for independent work or the mixed setting for both. Level 1 covers one unknown, Level 2 requires both values in simultaneous equations, and Level 3 turns everyday situations into equations. Enter whole numbers in paired fields and use pence where indicated. Both values must be correct in one attempt. The first mixed set at each level uses a worksheet example as question two. Each block of five rotates through five problem structures. The three levels also feed into Weak spots. Daily Quest keeps its existing topic mix.

Run node tests/equations.cjs for substitution, uniqueness, word problem and variation checks. Run node tests/progress.cjs for partial drafts, scoring, history and reloads.

## Q22 · Monsters and aliens

In Revision → Solve equations, open Q22 for a dedicated set. The fourth question of each new five-question block in Level 3 also uses this skill. The first encounter in either group uses 68 eyes unless already in recent practice. Later versions vary the setting, counts and direction of the comparison. There is at least one of each kind. The total alone permits multiple positive whole-number pairs and the comparison selects exactly one. Run node tests/equations.cjs to check every combination.

## Q23 · Use a known product

Open Revision → Q23 · Use a known product. Each five-question block starts with four calculations based on a single multiplication fact. Compare scaling both factors, reversing multiplication, scaling both numbers in a division and scaling only the dividend. The fifth question asks for a missing factor using a different example. New sets use new numbers. Worked solutions use the supplied fact. Existing Scaling known facts sessions remain separate. Run node tests/facts23.cjs and node tests/progress.cjs for the calculation and session checks.
