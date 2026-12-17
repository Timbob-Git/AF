/* scenes-pack6.js — level 2 (flirty) for a group that's already naked.
 * Used when a game starts with everyone undressed. Kissing and hands over bare skin, nothing
 * between the legs yet, and every one on the clock. Same row format as the other packs:
 * [id, title, text, roles, intensity, clothing, tags, props, extra]
 * Load after dare-engine.js.
 */
(function () {
  'use strict';
  const E = (typeof window !== 'undefined' && window.DareEngine) || require('./dare-engine.js');
  const ANY2 = { A: 'any', B: 'any' };

  const PACK = [
    ['n2-skinmap', 'Skin Map', "{A} traces the curves of {B}'s bare back with one fingertip for two minutes. Every time {B} says \"there\", {A} kisses that exact spot.", ANY2, 2, 3, ['hands', 'kissing'], []],
    ['n2-press', 'Skin to Skin', '{A} and {B} hold each other close, bare skin against bare skin, and kiss slowly for ninety seconds without letting any space open up between you.', ANY2, 2, 3, ['kissing', 'hands'], [], { secs: 90 }],
    ['n2-spoon', 'Spooned', "{A} lies behind {B}, skin against skin, and kisses the back of {B}'s neck and shoulders for two minutes. Hands stay above the waist.", ANY2, 2, 3, ['kissing', 'hands'], []],
    ['n2-warmhands', 'Warm Hands', "{A} rubs {A:their} hands together to warm them, then lays them flat on {B}'s stomach and slowly moves them over {B}'s body for ninety seconds. Kisses allowed; nothing between the legs yet.", ANY2, 2, 3, ['hands', 'kissing'], [], { secs: 90 }],
    ['n2-lap', 'Bare Lap', "{B} sits sideways across {A}'s bare lap. {A} kisses {B}'s shoulder and neck for one minute, then {B} turns and kisses {A} properly for one more.", ANY2, 2, 3, ['kissing'], [], { secs: 120 }],
    ['n2-goosebumps', 'Goosebumps', "{A} breathes slowly along {B}'s bare skin from hip to shoulder without touching, then kisses the same line all the way back down. Two minutes.", ANY2, 2, 3, ['kissing', 'sensation'], []],
    ['n2-fulllength', 'Full Length', "{B} lies face down. {A} lies along {B}'s back, full length, and kisses {B}'s neck and ears for ninety seconds, keeping the rest perfectly still.", ANY2, 2, 3, ['kissing'], [], { secs: 90 }],
    ['n2-breathe', 'Just Breathe', '{A} and {B} stand in a close, bare hug for one minute without kissing, just breathing together. Then one long, slow kiss to finish.', ANY2, 2, 3, ['kissing', 'hands'], [], { secs: 90 }],
    ['n2-elsewhere', 'Everywhere Else', "For two minutes {A} kisses {B} everywhere except the lips and anywhere a swimsuit would cover. {B} can ask for the lips; {A} decides when.", ANY2, 2, 3, ['kissing'], []],
    ['n2-spelled', 'Spelled Out', "{A} writes a word on {B}'s bare back with a fingertip, slowly. If {B} guesses it, {A} kisses wherever {B} chooses above the waist. Three words, two minutes in all.", ANY2, 2, 3, ['hands', 'kissing'], []],
    ['n2-spine', 'Up the Spine', "{B} lies face down. {A} kisses slowly up {B}'s spine, one kiss for each bone, from the small of the back to the nape of the neck. Ninety seconds.", ANY2, 2, 3, ['kissing'], [], { secs: 90 }],
    ['n2-heartbeat', 'Heartbeat', "{A} rests {A:their} head on {B}'s bare chest and listens for one minute while {B} strokes {A:their} hair and back. Then thirty seconds of kissing.", ANY2, 2, 3, ['kissing', 'hands'], [], { secs: 90 }],
    ['n2-mirror', 'In the Mirror', "In front of the mirror, {A} stands behind {B} and kisses {B}'s neck and shoulders for ninety seconds, hands on {B}'s hips, while {B} watches the two of you.", ANY2, 2, 3, ['kissing', 'hands'], [], { secs: 90 }],
    ['n2-palms', 'Palm to Palm', "{A} and {B} kneel facing each other, bare, palms pressed together. Kiss for one minute; whoever lets go of the other's hands first owes a kiss wherever the other chooses, above the waist.", ANY2, 2, 3, ['kissing', 'hands'], [], { secs: 60 }],
  ];

  E.addScenes(PACK);
})();
