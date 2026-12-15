/* scenes-pack5.js — dares built around the dildo and the wand.
 * Wand over underwear at level 2, bare at level 3; the dildo outside at 3, inside at 4;
 * both alongside intercourse at 5. Every dare runs on a fixed clock and stops.
 * Same row format as dare-engine.js. Load after dare-engine.js.
 */
(function () {
  'use strict';
  const E = (typeof window !== 'undefined' && window.DareEngine) || require('./dare-engine.js');
  const C = (a, b, tags, rel) => [a, b, tags, rel];
  const ANY2 = { A: 'any', B: 'any' }, MF = { A: 'M', B: 'F' }, XF = { A: 'any', B: 'F' }, XM = { A: 'any', B: 'M' }, FF = { A: 'F', B: 'F' };
  const MMF = { A: 'M', B: 'F', C: 'M' }, FFM = { A: 'F', B: 'M', C: 'F' }, MFMF = { A: 'M', B: 'F', C: 'M', D: 'F' };

  const PACK = [
    // ===== Level 2 · wand over underwear =====
    ['t2-wandwarm', 'Wand Warm-Up', "{A} holds the wand over {B}'s underwear on the lowest setting for one minute, then turns it up one notch for one more.", ANY2, 2, 2, ['hands'], ['wand'], { secs: 120 }],
    ['t2-passwand', 'Pass the Wand', "{A} and {B} take turns holding the wand against each other's underwear, thirty seconds each way, for two minutes.", FF, 2, 2, ['hands'], ['wand']],
    ['t2-frontback', 'Front and Back', "{B} stands between {A} and {C} in her underwear. {A} holds the wand against her from the front while {C} kisses her neck from behind, for two minutes.", MMF, 2, 2, ['hands', 'kissing'], ['wand'], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['kissing'])] }],

    // ===== Level 3 · wand bare, dildo outside only =====
    ['t3-wandbare', 'Wand, Bare', "{A} holds the wand on {B}'s bare clit for two minutes, in slow circles, and only turns it up when {B} asks.", XF, 3, 3, ['hands'], ['wand']],
    ['t3-outside', 'Outside Only', "{A} runs the dildo slowly up and down {B} for two minutes, outside only. No further, however nicely she asks.", XF, 3, 3, ['hands'], ['dildo']],
    ['t3-histurn', 'His Turn', "{A} holds the wand against the underside of {B}'s cock for one minute, then strokes him slowly by hand for one more.", XM, 3, 3, ['hands'], ['wand'], { secs: 120 }],
    ['t3-spousewand', 'Spouse on the Wand', "{A} kisses {B} deeply for two minutes while {B.spouse} sits beside them holding the wand on {B}.", ANY2, 3, 3, ['kissing'], ['wand'], { rel: 'swap' }],
    ['t3-wandrelay', 'Wand Relay', "{A} holds the wand on {C} while {B} kisses {C}. Every thirty seconds {A} and {B} swap jobs. Two minutes.", FFM, 3, 3, ['hands', 'kissing'], ['wand'], { contacts: [C('A', 'C', ['hands', 'kissing']), C('B', 'C', ['hands', 'kissing'])] }],
    ['t3-wandline', 'Wand Line', "The women lie side by side. {A} uses the wand on {B} while {C} kisses {D}; after one minute the men swap. Two minutes.", MFMF, 3, 3, ['hands', 'kissing'], ['wand'], { contacts: [C('A', 'B', ['hands', 'kissing']), C('C', 'D', ['hands', 'kissing']), C('C', 'B', ['hands', 'kissing']), C('A', 'D', ['hands', 'kissing'])] }],

    // ===== Level 4 · dildo inside, wand with oral =====
    ['t4-slowlyin', 'Slowly In', "{A} slides the dildo into {B} a little at a time, then works it gently for two minutes.", XF, 4, 3, ['penetration'], ['dildo']],
    ['t4-buzzlick', 'Buzz and Lick', "{A} goes down on {B} for two minutes while holding the wand just above her clit.", XF, 4, 3, ['oral', 'hands'], ['wand']],
    ['t4-watchfirst', 'Watch First', "{B} uses the dildo on herself for one minute while {A} watches from right beside her without touching. Then {A} takes over for two minutes.", MF, 4, 3, ['penetration'], ['dildo'], { secs: 180 }],
    ['t4-bjbuzz', 'Buzz Below', "{A} gives {B} a blowjob for two minutes while holding the wand against his balls.", XM, 4, 3, ['oral', 'hands'], ['wand']],
    ['t4-spousedirects', 'Spouse Directs', "{A} uses the dildo on {B} for two minutes while {B.spouse} sits beside {B} and calls how deep and how fast.", XF, 4, 3, ['penetration'], ['dildo'], { rel: 'swap' }],
    ['t4-girlsdildo', 'Her Hands', "{A} slides the dildo into {B} slowly while kissing her, for two minutes, as the men watch.", FF, 4, 3, ['penetration', 'kissing'], ['dildo']],
    ['t4-toytongue', 'Toy and Tongue Team', "{A} works the dildo in {B} slowly while {C} goes down on her, for two minutes.", MMF, 4, 3, ['penetration', 'oral'], ['dildo'], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['oral'])] }],
    ['t4-swaptoys', 'Swap Toys', "The women lie side by side. {A} uses the dildo on {B} while {C} uses the wand on {D}. After one minute the men swap toys. Two minutes.", MFMF, 4, 3, ['penetration', 'hands'], ['dildo', 'wand'], { contacts: [C('A', 'B', ['penetration', 'hands']), C('C', 'D', ['penetration', 'hands'])] }],

    // ===== Level 5 · toys alongside intercourse =====
    ['t5-pluswand', 'Plus the Wand', "{A} fucks {B} for three minutes while she holds the wand on her clit. When the timer goes, both stop.", MF, 5, 3, ['penetration'], ['wand']],
    ['t5-wandhelper', 'Helping Hand', "{A} fucks {B} for three minutes while {C} holds the wand on her clit and kisses her.", MMF, 5, 3, ['penetration', 'hands', 'kissing'], ['wand'], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['hands', 'kissing'])] }],
    ['t5-rideandbuzz', 'Ride and Buzz', "{A} rides {B} for two minutes while {C} holds the wand on {A}'s clit. Then they swap places for two more.", FFM, 5, 3, ['penetration', 'hands'], ['wand'], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['penetration']), C('C', 'A', ['hands']), C('A', 'C', ['hands'])], secs: 240 }],
  ];

  E.addScenes(PACK);
  if (typeof module !== 'undefined' && module.exports) module.exports = PACK;
})();
