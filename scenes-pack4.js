/* scenes-pack4.js — dares for the thin stages of a night: level 2 still clothed, and level 3
 * in underwear (clothes coming off, nobody naked yet). Plain two-person dares, so they work as
 * swaps, as spouse dares, and two at once in a streak. Every one runs on a fixed clock.
 * Same row format as dare-engine.js. Load after dare-engine.js.
 */
(function () {
  'use strict';
  const E = (typeof window !== 'undefined' && window.DareEngine) || require('./dare-engine.js');
  const ANY2 = { A: 'any', B: 'any' };

  const PACK = [
    // ===== Level 2, still fully clothed =====
    ['sw2-pockets', 'Back Pockets', "{A} and {B} slow-dance for two minutes with {A}'s hands on {B}'s hips or in {B:their} back pockets, kissing whenever {B} leans in.", ANY2, 2, 1, ['hands', 'kissing'], []],
    ['sw2-explore', 'Over the Clothes', "For two minutes, {A} explores {B} with both hands over {B:their} clothes, slow and firm, everywhere except between the legs.", ANY2, 2, 1, ['hands'], []],
    ['sw2-pressed', 'Pressed', "{A} backs {B} up against the nearest wall or door and kisses {B:them} hard for one minute, hips pressed together.", ANY2, 2, 1, ['kissing', 'hands'], []],
    ['sw2-buttons', 'Three Buttons', "{A} undoes one button or zip of {B}'s, slips a hand just inside for ten seconds, then does it back up. Three times, one minute in all.", ANY2, 2, 1, ['hands'], []],
    ['sw2-astride', 'Astride', "{B} straddles {A}'s lap, fully clothed, and they kiss for two minutes. {B} sets the pace.", ANY2, 2, 1, ['kissing', 'hands'], []],
    ['sw2-hipsfirst', 'Hips First', "For one minute {A} may only touch {B}'s hips and waist. For the next minute, anywhere above the waist, over clothes.", ANY2, 2, 1, ['hands'], [], { secs: 120 }],

    // ===== Level 3, in underwear: underwear stays on =====
    ['sw3-waistband', 'Waistband', "For one minute {A} runs a finger slowly along the inside of {B}'s waistband, then slips a hand inside for one more minute. The underwear stays on.", ANY2, 3, 2, ['hands'], [], { secs: 120 }],
    ['sw3-flatpalm', 'Flat Palm', "{A} presses a flat palm over {B}'s underwear and holds it perfectly still for thirty seconds, then makes slow circles until two minutes are up.", ANY2, 3, 2, ['hands'], []],
    ['sw3-buzzbehind', 'Buzz From Behind', "{A} stands behind {B}, one arm around {B:them}, holding the vibrator against {B:their} underwear for two minutes.", ANY2, 3, 2, ['hands'], ['vibrator']],
    ['sw3-mirror', 'Watch Me Touch You', "In front of the mirror, {A} slides a hand into {B}'s underwear from behind and touches {B:them} slowly for two minutes while {B} watches.", ANY2, 3, 2, ['hands'], [], { places: ['mirror'] }],
    ['sw3-squeeze', 'Squeeze', "{A} slips both hands inside the back of {B}'s underwear, squeezes, and gives one light spank. Then {A} kisses {B} for a minute without letting go.", ANY2, 3, 2, ['hands', 'spanking', 'kissing'], []],
    ['sw3-lapfacing', 'Facing Away', "{B} sits on {A}'s lap in underwear, facing away. For two minutes {A} kisses {B}'s neck and keeps one hand inside {B}'s underwear.", ANY2, 3, 2, ['hands', 'kissing'], []],
    ['sw3-guesswhere', 'Describe It', "Blindfold {B}. For two minutes {A} touches {B} inside {B:their} underwear in a new way every twenty seconds, and {B} has to describe each one out loud.", ANY2, 3, 2, ['hands'], ['blindfold']],
    ['sw3-coldline', 'Cold Line', "{A} runs an ice cube along the top of {B}'s underwear, then warms the same line with {A:their} fingers, slipping just inside. Two minutes.", ANY2, 3, 2, ['hands', 'sensation'], ['ice']],
    ['sw3-onehand', 'One Hand Each', "{B} straddles {A} in underwear. For two minutes, each of them may have one hand inside the other's underwear, and no more.", ANY2, 3, 2, ['hands'], []],
  ];

  E.addScenes(PACK);
  if (typeof module !== 'undefined' && module.exports) module.exports = PACK;
})();
