/* scenes-living.js — living versions of the scenes you see most often.
 * Each keeps its hook, but has slots that are filled freshly every time it's dealt:
 * [[time]] how long (also sets the timer) · [[spot:B]] where on {B} · [[path:B]] from where to where
 * [[pace]] how · [[kiss]] what kind of kisses · [[hand]] touching with what · [[rule]] a rule for {B}
 * [[finish]] how it ends. The options are in dare-engine.js (SLOTS); each one only appears at the
 * levels and clothing stages it suits, so a living scene never goes beyond its level or its clothing.
 * Load after dare-engine.js and the scene packs.
 */
(function () {
  'use strict';
  const E = (typeof window !== 'undefined' && window.DareEngine) || require('./dare-engine.js');

  E.liven({
    // ================= LEVEL 1 · Icebreaker =================
    hotcold: "{B} closes {B:their} eyes. {A} hovers {A:their} lips a breath away from {B}'s skin and drifts slowly around; {B} can only say \"warmer\" or \"colder\" until {A} finds the one spot {B} wants kissed. Then {A} kisses it properly with [[kiss]] and [[finish]].",
    statue: "{B} has to stay perfectly still for [[time]] while {A} kisses {B}'s [[spot:B]], ears and lips, [[pace]]. If {B} moves or makes a sound, the clock starts again.",
    'p2-behind': "{A} wraps {A:their} arms around {B} from behind and sways slowly with {B} for [[time]], kissing {B}'s [[spot:B]] [[pace]], and whispering what comes later.",
    noblink: "{A} and {B} kiss for [[time]] with their eyes open, holding eye contact the whole time, with [[kiss]]. Whoever looks away first owes the other a favour of their choosing later tonight.",
    undressme: "Between [[kiss]] along a path from [[path:B]], {A} whispers exactly how {A:they} would undress {B}, piece by piece. No touching the clothes yet.",
    pulse: "{A} traces a slow trail across {B} from [[path:B]] using [[touch]], [[pace]], and [[finish]].",
    's-eyes': "{A} kisses {B}'s [[spot:B]] [[pace]], for [[time]], while {B} keeps eye contact with {B.spouse} the whole time.",
    'p2-neckline': "{A} pulls {B}'s neckline aside just enough to kiss along the edge of it with [[kiss]], all the way from one shoulder to the other, while {B} has to [[rule]].",
    'p2-tenseconds': "{A} kisses {B} with [[kiss]] for exactly ten seconds while {B} counts out loud. Then twenty. Then thirty. {B} can stop counting whenever {B:they} likes, and then nobody's counting any more.",
    pinned: "{A} holds {B}'s wrists against the wall above {B:their} head and kisses {B}'s [[spot:B]], then {B:their} lips, with [[kiss]], for [[time]].",

    // ================= LEVEL 2 · Flirty =================
    slowsong: "{A} and {B} slow-dance to one whole song, pressed close together. {A}'s hands may wander anywhere over {B}'s clothes, but never under them, and {A} kisses {B}'s [[spot:B]] [[pace]].",
    'sw2-pressed': "{A} backs {B} up against the nearest wall or door and kisses {B:them} hard for [[time]], hips pressed together, and [[finish]].",
    navel: "{B} lies back. {A} pours a little drink into {B}'s navel, drinks it, then kisses {B:their} stomach and keeps kissing [[pace]], all the way up to {B}'s mouth, while {B} has to [[rule]].",
    'p2-threeitems': "{B} chooses three pieces of {B:their} own clothing. {A} takes them off in that order, as slowly as possible, kissing every bit of skin, [[pace]], while {B} has to [[rule]].",
    bodymap: "{B} lies back in underwear. {A} kisses a slow path from [[path:B]] with [[kiss]], stopping wherever the underwear begins, then does it all again, even slower. {B} has to [[rule]].",
    'p2-nohands': "{B} sits facing {A} on {A:their} lap in underwear and grinds [[pace]], for [[time]]. {A} isn't allowed to touch, only kiss wherever {B} brings close.",
    'p2-wall': "{A} presses {B} against the wall with a thigh between {B}'s legs and kisses {B:them} with [[kiss]] for [[time]], while {B:they} rocks against {A:their} leg.",
    throughlace: "{A} strokes {B} through {B:their} underwear using [[hand]] for [[time]], so slowly that {B:they} has to ask for more pressure, and {A} only gives a little more each time {B:they} says please.",
    'p2-freeze': "{A} touches {B} over the underwear using [[hand]] for [[time]]. Every time {B} says 'freeze', {A} has to hold perfectly still, right there, for ten seconds.",
    'p2-notcovered': "{A} kisses {B} everywhere the underwear doesn't cover with [[kiss]], starting at {B:their} [[spot:B]]. Anything it does cover is off limits, for now.",
    'p2-handsclasped': "{B} keeps {B:their} hands clasped behind {B:their} back while {A} kisses {B}'s [[spot:B]] and touches {B} anywhere over clothes for [[time]]. If {B} breaks first, they swap places.",
    'sw2-pockets': "{A} and {B} slow-dance for [[time]] with {A}'s hands on {B}'s hips or in {B:their} back pockets, kissing {B}'s [[spot:B]] whenever {B} leans in.",

    // ================= LEVEL 3 · Foreplay =================
    'p3-inrhythm': "{A} and {B} touch each other at the same time for [[time]], [[pace]], and have to match each other's speed exactly. Whoever breaks the rhythm first has to stop and just receive.",
    handinside: "{A} slides one hand inside {B}'s underwear and teases [[pace]], while kissing {B}'s [[spot:B]], for [[time]]. The underwear stays on the whole time.",
    hotbreath: "{A} kisses and breathes hot air over {B}'s underwear [[pace]], for [[time]], but never pulls it aside, and {B} has to [[rule]].",
    'sw3-mirror': "In front of the mirror, {A} slides a hand into {B}'s underwear from behind and touches {B:them} [[pace]], for [[time]], while {B} watches.",
    showme: "{B} takes {A}'s hand and shows {A} exactly how {B:they} likes to be touched. Then {B:they} lets go, and {A} has to copy it perfectly for [[time]], while {B} has to [[rule]].",
    'sw3-onehand': "{B} straddles {A} in underwear. For [[time]], each of them may have one hand inside the other's underwear, and no more.",

    // ================= LEVEL 4 · Intimate =================
    kneel: "{B} stands against the wall while {A} kneels and goes down on {B:them} [[pace]], for [[time]], hands on {B:their} hips, eyes up the whole time.",
    nohandsoral: "{A} goes down on {B} for [[time]] with {A:their} hands clasped behind {A:their} back, while {B} sets the pace with a hand in {A}'s hair.",
    notyet4: "{A} goes down on {B} [[pace]], for [[time]], then stops completely. The rest is saved for later.",
    'p4-holdon': "{B} grips the back of the sofa and isn't allowed to let go while {A} goes down on {B} [[pace]], for [[time]]. Every time {B} lets go, {A} stops for ten seconds.",
  });
})();
