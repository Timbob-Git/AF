/* scenes-pack2.js — 80 more hand-written scenes for AF.
 * Same row format and rules as the scenes in dare-engine.js:
 * [id, title, text, roles, intensity, clothing, tags, props, extra]
 * extra: { contacts: [[a, b, tags, rel]], rel: 'swap'|'spouse', places: [...], secs }
 * {A} {B} {C} {D} names · {B.spouse} their spouse · {A:they}/{A:them}/{A:their} pronouns
 * Load after dare-engine.js.
 */
(function () {
  'use strict';
  const E = (typeof window !== 'undefined' && window.DareEngine) || require('./dare-engine.js');
  const C = (a, b, tags, rel) => [a, b, tags, rel];
  const ANY2 = { A: 'any', B: 'any' }, MF = { A: 'M', B: 'F' }, FM = { A: 'F', B: 'M' }, XF = { A: 'any', B: 'F' }, XM = { A: 'any', B: 'M' }, FF = { A: 'F', B: 'F' };
  const MMF = { A: 'M', B: 'F', C: 'M' }, FFM = { A: 'F', B: 'M', C: 'F' }, MFMF = { A: 'M', B: 'F', C: 'M', D: 'F' };

  const PACK = [
    // ================= LEVEL 1 · Icebreaker =================
    ['p2-tenseconds', 'Ten, Twenty, Thirty', "{A} kisses {B} for exactly ten seconds while {B} counts out loud. Then twenty. Then thirty. {B} can stop counting whenever {B:they} likes, and then nobody's counting any more.", ANY2, 1, 1, ['kissing'], []],
    ['p2-copyme', 'Copy Me', '{A} kisses {B} somewhere: a cheek, a wrist, the neck. {B} has to copy it exactly on {A}, and then {A} goes one step further. Five rounds.', ANY2, 1, 1, ['kissing'], []],
    ['p2-lipsonly', 'Lips Only', 'No hands at all: {A} and {B} kiss for one full minute touching nothing but lips. Whoever uses their hands first owes the other a kiss wherever they choose.', ANY2, 1, 1, ['kissing'], [], { secs: 60 }],
    ['p2-trace', 'Trace Me', "Blindfold {B}. {A} traces the outline of {B}'s lips with one fingertip, then with {A:their} lips, then with the tip of {A:their} tongue. {B} picks the best, and gets more of it.", ANY2, 1, 1, ['kissing'], ['blindfold']],
    ['p2-neckline', 'Neckline', "{A} pulls {B}'s neckline aside just enough to kiss along the edge of it, slowly, all the way from one shoulder to the other.", ANY2, 1, 1, ['kissing'], []],
    ['p2-behind', 'From Behind', "{A} wraps {A:their} arms around {B} from behind and sways slowly with {B}, kissing the back of {B}'s neck and whispering what comes later.", ANY2, 1, 1, ['kissing', 'hands'], []],
    ['p2-coldspots', 'Cold Spots', "{B} picks three spots. {A} holds an ice cube on each one for a slow count of five, then kisses it warm again.", ANY2, 1, 1, ['kissing', 'sensation'], ['ice']],
    ['p2s-proxy', 'Like This', "{B.spouse} kisses {B} exactly the way {B} likes best. Then {A} has to kiss {B} the same way, and {B.spouse} scores how close it was out of ten.", ANY2, 1, 1, ['kissing'], [], { rel: 'swap' }],
    ['p2s-yesno', 'Yes or No', "{A} asks {B.spouse} three questions, out loud: may I kiss {B}'s neck? {B}'s ear? {B}'s lips? {A} gets exactly what {B.spouse} says yes to.", ANY2, 1, 1, ['kissing'], [], { rel: 'swap' }],
    ['p2g-lipmark', 'Pass It On', "{A} puts on lipstick and kisses {B} slowly. {B} then has to deliver that lipstick mark to her own husband's neck.", FF, 1, 1, ['kissing'], []],
    ['p2g-wish', 'Her Wish', '{A} whispers to {B} what she most wants to see the men do tonight, and seals it with a long, slow kiss.', FF, 1, 1, ['kissing'], []],
    ['p2m-scorecard', 'Scorecard', '{A} kisses {B} as well as he can. Then {C} has to beat it. {B} scores each kiss out of ten, out loud, and the loser kisses her neck by way of apology.', MMF, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('C', 'B', ['kissing'])] }],
    ['p2f-bothears', 'Both Ears', "{A} and {C} each whisper something filthy into one of {B}'s ears at the same time, then kiss down either side of his neck.", FFM, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('C', 'B', ['kissing'])] }],
    ['p2a-musical', 'Musical Laps', 'Play a song and let everyone wander. When the music stops, the men sit, {B} takes {A}\'s lap and {D} takes {C}\'s, for a twenty-second kiss.', MFMF, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('C', 'D', ['kissing'])] }],

    // ================= LEVEL 2 · Flirty =================
    ['p2-rehearsal', 'Dress Rehearsal', '{B} describes exactly how {B:they} wants to be undressed later. {A} acts it out now, slowly, and stops at the underwear.', ANY2, 2, 1, ['kissing', 'hands'], []],
    ['p2-handsclasped', 'Hands Clasped', "{B} keeps {B:their} hands clasped behind {B:their} back while {A} kisses and touches {B} anywhere over clothes for one minute. If {B} breaks first, they swap places.", ANY2, 2, 1, ['hands', 'kissing'], [], { secs: 60 }],
    ['p2-wall', 'Against the Wall', "{A} presses {B} against the wall with a thigh between {B}'s legs and kisses {B:them} slowly, while {B:they} rocks against {A:their} leg.", ANY2, 2, 1, ['hands', 'kissing'], [], { places: ['wall'] }],
    ['p2-threeitems', 'Three Items', "{B} chooses three pieces of {B:their} own clothing. {A} takes them off in that order, as slowly as possible, kissing every bit of skin.", ANY2, 2, 1, ['kissing'], []],
    ['p2-notcovered', 'Not Covered', "{A} kisses {B} everywhere the underwear doesn't cover. Anything it does cover is off limits, for now.", ANY2, 2, 2, ['kissing'], []],
    ['p2-warmhands', 'Warm Hands', "{A} oils up and massages {B}'s chest and stomach in slow circles, drifting a little closer to the waistband every lap.", ANY2, 2, 2, ['hands'], ['oil']],
    ['p2-pickanumber', 'Pick a Number', '{B} picks a number from one to ten. {A} gives that many spanks over the underwear, each one followed by a kiss on the same spot.', ANY2, 2, 2, ['spanking', 'kissing'], []],
    ['p2-whichone', 'Which One?', "Blindfold {B}. {A} touches {B} over the underwear with a hand, then lips, then an ice cube. {B} guesses each; a wrong guess means {A} picks somewhere new.", ANY2, 2, 2, ['hands', 'kissing', 'sensation'], ['blindfold', 'ice']],
    ['p2-nohands', 'Look, No Hands', "{B} sits facing {A} on {A:their} lap in underwear and grinds slowly. {A} isn't allowed to touch, only kiss wherever {B} brings close.", ANY2, 2, 2, ['hands', 'kissing'], []],
    ['p2-freeze', 'Freeze', "{A} touches {B} over the underwear. Every time {B} says 'freeze', {A} has to hold perfectly still, right there, for ten seconds.", ANY2, 2, 2, ['hands'], []],
    ['p2s-demo', 'Demonstration', "{B.spouse} shows {A} one move {B} loves, on {B}. Then {A} has to do it to {B} for a minute while {B.spouse} watches and corrects.", ANY2, 2, 2, ['hands', 'kissing'], [], { rel: 'swap', secs: 90 }],
    ['p2s-handover', 'Handed Over', "{B.spouse} undresses {B} down to underwear and hands {B} over to {A} with one instruction: what {A} may do next.", ANY2, 2, 1, ['hands', 'kissing'], [], { rel: 'swap' }],
    ['p2g-match', 'Piece for Piece', '{A} and {B} undress each other down to underwear at the same time, matching piece for piece, while their husbands watch.', FF, 2, 1, ['hands'], []],
    ['p2m-unwrap', 'Unwrap Her', '{A} and {C} undress {B} down to her underwear together, {A} from the front and {C} from behind, kissing everything they uncover.', MMF, 2, 1, ['kissing', 'hands'], [], { contacts: [C('A', 'B', ['kissing', 'hands']), C('C', 'B', ['kissing', 'hands'])] }],
    ['p2f-chair', 'Chair Show', "{B} sits with his hands behind the chair. {A} and {C} give him a lap dance together in their underwear, and kiss each other over his lap.", FFM, 2, 2, ['hands', 'kissing'], [], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['hands']), C('A', 'C', ['kissing'])] }],
    ['p2a-blindswap', 'Blind Swap', 'Blindfold both women. {A} kisses {B} while {C} kisses {D}, then the men quietly swap. Each woman has to guess when it changed.', MFMF, 2, 2, ['kissing'], ['blindfold'], { contacts: [C('A', 'B', ['kissing']), C('C', 'D', ['kissing']), C('A', 'D', ['kissing']), C('C', 'B', ['kissing'])] }],

    // ================= LEVEL 3 · Foreplay =================
    ['p3-teeth', 'Last Piece', "{A} takes off {B}'s underwear with {A:their} teeth, then strokes {B} slowly with one hand while kissing {B}'s mouth.", ANY2, 3, 2, ['hands', 'kissing'], []],
    ['p3-hundred', 'Count to Zero', "{A} strokes {B} while counting down from 100 out loud. {B} isn't allowed to come before {A} gets to zero, however slowly {A} counts.", ANY2, 3, 3, ['hands'], []],
    ['p3-orders', 'To the Letter', "{B} gives {A} exact instructions: where, how fast, how hard. {A} touches {B} following them to the letter and can't do anything {B} hasn't asked for.", ANY2, 3, 3, ['hands'], []],
    ['p3-inrhythm', 'In Rhythm', "{A} and {B} touch each other at the same time and have to match each other's speed exactly. Whoever breaks the rhythm first has to stop and just receive.", ANY2, 3, 3, ['hands'], []],
    ['p3-circles', 'Almost', "{A} circles {B}'s clit with one finger, closer and closer, but never quite touches it until {B} has said please three times.", XF, 3, 3, ['hands'], []],
    ['p3-onefinger', 'One Finger', "{A} strokes {B}'s cock with one oiled finger only, base to tip, for a full minute. Then a whole hand.", XM, 3, 3, ['hands'], ['oil'], { secs: 90 }],
    ['p3-pullaway', 'Pull Away', '{A} holds the vibrator on {B} and pulls it away every time {B} starts to moan. After five times, {B} chooses: keep going or stop there.', XF, 3, 3, ['hands'], ['vibrator']],
    ['p3-everywhere', 'Everywhere Else', "Blindfold {B}. For one minute {A} uses hands and breath everywhere except between {B}'s legs. For the next minute, only there.", ANY2, 3, 3, ['hands', 'sensation'], ['blindfold'], { secs: 120 }],
    ['p3-overlap', 'Over My Lap', "{B} lies across {A}'s lap. {A} alternates three spanks with slow strokes between {B}'s legs until {B} begs for one or the other.", ANY2, 3, 3, ['spanking', 'hands'], []],
    ['p3-closer', 'Closer', "{B} touches {B:them}self across the room while {A} watches. {A} can only come one step closer each time {B} says 'closer', and can't touch until {B} says 'now'.", ANY2, 3, 3, ['hands'], []],
    ['p3s-holdclose', 'Held Close', "{B.spouse} sits behind {B}, holding {B} close, while {A} fingers {B} slowly. {B.spouse} decides when it's enough.", MF, 3, 3, ['hands'], [], { rel: 'swap' }],
    ['p3s-commentary', 'Commentary', "{A} strokes {B} slowly while {B.spouse} whispers in {B}'s ear exactly what it looks like from there.", ANY2, 3, 3, ['hands'], [], { rel: 'swap' }],
    ['p3g-oiled', 'All Over', '{A} oils up and massages {B} all over, ending between her legs, while the men watch and aren\'t allowed to move.', FF, 3, 3, ['hands'], ['oil']],
    ['p3g-guide', 'Like This', "{A} takes {B}'s hand and uses it to touch herself, showing {B} exactly how she likes it, then lets go and lets {B} take over.", FF, 3, 3, ['hands'], []],
    ['p3m-swapsides', 'Swap Sides', '{B} lies between {A} and {C}. {A} plays with her breasts while {C} touches her between the legs; on her word, they swap.', MMF, 3, 3, ['hands'], [], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['hands'])] }],
    ['p3m-louder', 'Louder', "{A} and {C} take turns touching {B} for 30 seconds each. She doesn't say who's better; she just moans louder for the winner.", MMF, 3, 3, ['hands'], [], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['hands'])] }],
    ['p3f-pressed', 'Pressed Between', "{B} stands between {A} and {C}, pressed against them front and back. They stroke him together, and he can only use his mouth on them.", FFM, 3, 3, ['hands', 'kissing'], [], { contacts: [C('A', 'B', ['hands', 'kissing']), C('C', 'B', ['hands', 'kissing'])] }],
    ['p3a-relay', 'Hand Relay', 'Side by side: {A} touches {B} while {C} touches {D}. Every 30 seconds the women call "swap" and the men switch. Four times.', MFMF, 3, 3, ['hands'], [], { contacts: [C('A', 'B', ['hands']), C('C', 'D', ['hands']), C('A', 'D', ['hands']), C('C', 'B', ['hands'])] }],

    // ================= LEVEL 4 · Intimate =================
    ['p4-onelick', 'One Lick', '{A} gives {B} one slow lick, then waits ten seconds. Then two licks. Then three. It keeps going until {B} can\'t stand the waiting any more.', ANY2, 4, 3, ['oral'], []],
    ['p4-hum', 'Name That Tune', '{A} goes down on {B} and hums a song while doing it. {B} has to name the song before {A} is allowed to stop.', ANY2, 4, 3, ['oral'], []],
    ['p4-holdon', 'Hold On', "{B} grips the back of the sofa and isn't allowed to let go while {A} goes down on {B}. Every time {B} lets go, {A} stops for ten seconds.", ANY2, 4, 3, ['oral'], []],
    ['p4-coldwarm', 'Cold and Warm', '{A} takes a sip of something ice-cold, goes down on {B}, then switches to a warm mouth. Back and forth until the drink is gone.', ANY2, 4, 3, ['oral'], ['drink']],
    ['p4-turns69', 'Taking Turns', 'A slow 69 where only one of {A} and {B} may move at a time. They swap every 20 seconds, and whoever is resting can only receive.', ANY2, 4, 3, ['oral'], []],
    ['p4-buzzbase', 'Buzz Base', "{A} goes down on {B} while holding the vibrator against the base of his cock.", XM, 4, 3, ['oral'], ['vibrator']],
    ['p4-deeper', 'A Little Deeper', "{A} takes {B}'s cock a little deeper every ten seconds, looking up at {B} the whole time, and stops at {A:their} own limit.", XM, 4, 3, ['oral'], []],
    ['p4-headboard', 'Headboard', "{B} kneels over {A}'s face, holding the headboard, and grinds on {A}'s tongue at her own pace.", XF, 4, 3, ['oral'], [], { places: ['bed'] }],
    ['p4-toytongue', 'Toy & Tongue', '{A} slides the vibrator slowly in and out of {B} while licking her clit, keeping both in the same rhythm.', XF, 4, 3, ['oral', 'penetration'], ['vibrator']],
    ['p4-yourchoice', 'Mouth or Hand?', "{A} rubs the head of his cock against {B}'s clit until she's soaking, then pulls back and lets her choose how he finishes the dare: his mouth or his hand.", MF, 4, 3, ['hands', 'oral'], []],
    ['p4s-frontrow', 'Close Up', "{A} goes down on {B} while {B.spouse} lies right beside {B}, kissing {B} and stroking {B}'s hair.", ANY2, 4, 3, ['oral'], [], { rel: 'swap' }],
    ['p4s-pace', 'Hand in Her Hair', "{A} gives {B} a blowjob while {B.spouse} holds {A}'s hair and sets the pace.", FM, 4, 3, ['oral'], [], { rel: 'swap' }],
    ['p4g-describe', 'Play by Play', "{A} goes down on {B} slowly while {B} describes, out loud and in detail, exactly what {A} is doing to her.", FF, 4, 3, ['oral'], []],
    ['p4g-strap', 'Her Turn', '{A} uses the strap-on on {B}, slowly, kissing her the whole time, while the men watch.', FF, 4, 3, ['penetration', 'kissing'], ['strap-on']],
    ['p4m-tradeplaces', 'Trade Places', "{A} goes down on {B} while {C} kisses her and sucks her nipples. Every minute the men trade places.", MMF, 4, 3, ['oral', 'kissing'], [], { contacts: [C('A', 'B', ['oral', 'kissing']), C('C', 'B', ['oral', 'kissing'])] }],
    ['p4m-herchoice', 'Hers to Choose', "{B} kneels and takes {A} in her mouth while stroking {C}, switching whenever she likes. The men aren't allowed to move.", MMF, 4, 3, ['oral', 'hands'], [], { contacts: [C('B', 'A', ['oral', 'hands']), C('B', 'C', ['oral', 'hands'])] }],
    ['p4f-twotongues', 'Two Tongues', "{A} and {C} lick {B}'s cock from either side at the same time, meeting at the tip for a kiss.", FFM, 4, 3, ['oral', 'kissing'], [], { contacts: [C('A', 'B', ['oral']), C('C', 'B', ['oral']), C('A', 'C', ['kissing'])] }],
    ['p4a-squeeze', 'Squeeze', "The women lie side by side holding hands. {A} goes down on {B} while {C} goes down on {D}. The first woman to squeeze the other's hand hard picks the next position.", MFMF, 4, 3, ['oral'], [], { contacts: [C('A', 'B', ['oral']), C('C', 'D', ['oral']), C('B', 'D', ['hands'])] }],

    // ================= LEVEL 5 · Full on =================
    ['p5-inch', 'Inch by Inch', '{A} slides into {B} one inch at a time, stopping to kiss her at every inch, and only goes deeper when she pulls him in.', MF, 5, 3, ['penetration', 'kissing'], []],
    ['p5-dontmove', 'Hold Still', "{A} is inside {B} and neither may move for 30 seconds, only kiss. Then {B} gets a minute to move however she likes, then {A} gets one.", MF, 5, 3, ['penetration', 'kissing'], [], { secs: 180 }],
    ['p5-callit', 'Call It', '{A} and {B}, any position. Whoever is about to come has to say so, and both stop for ten seconds. After three stops, there are no more rules.', MF, 5, 3, ['penetration'], []],
    ['p5-shoulders', 'On His Shoulders', "{B} lies at the edge of the bed with her legs over {A}'s shoulders, and {A} takes her slowly, watching her face the whole time.", MF, 5, 3, ['penetration'], [], { places: ['bed'] }],
    ['p5-spoon', 'Lazy Spoon', "{A} and {B} lie on their sides, {A} behind, and have sex slowly while {A} plays with her clit. No speeding up allowed.", MF, 5, 3, ['penetration', 'hands'], []],
    ['p5-chairride', 'Chair Ride', "{A} sits on a chair and {B} rides him facing away from him. He holds her hips and sets how deep; she sets how fast.", MF, 5, 3, ['penetration'], []],
    ['p5-commands', 'Commands', "{B} gives {A} one order every 30 seconds (faster, slower, deeper, kiss me, harder) while he fucks her. He has to obey every one.", MF, 5, 3, ['penetration'], []],
    ['p5-pinnedwall', 'Pinned', "{A} takes {B} standing against the wall with her wrists held above her head, until she says 'bed'.", MF, 5, 3, ['penetration', 'restraint'], [], { places: ['wall'] }],
    ['p5s-holdhands', 'Hold My Hands', "{B.spouse} holds {B}'s hands and kisses {B} while {A} fucks {B} slowly. {B.spouse} decides when {A} may go faster.", MF, 5, 3, ['penetration'], [], { rel: 'swap' }],
    ['p5s-handback', 'Handed Back', "{A} fucks {B} until she's close, then stops and hands her back: {B.spouse} gets to finish what {A} started.", MF, 5, 3, ['penetration'], [], { rel: 'swap' }],
    ['p5m-swapends', 'Swap Ends', '{A} takes {B} from behind while she goes down on {C}. Every two minutes the men swap ends.', MMF, 5, 3, ['penetration', 'oral'], [], { contacts: [C('A', 'B', ['penetration', 'oral']), C('C', 'B', ['penetration', 'oral'])] }],
    ['p5m-hershow', 'Her Show', "{B} rides {A} while {C} kneels behind her, kissing her neck and playing with her breasts.", MMF, 5, 3, ['penetration', 'kissing', 'hands'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['kissing', 'hands'])] }],
    ['p5f-kissrider', 'Kiss the Rider', "{A} rides {B} while {C} straddles his chest facing her, and the two women kiss and touch each other the whole time.", FFM, 5, 3, ['penetration', 'kissing', 'hands'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['hands']), C('A', 'C', ['kissing', 'hands'])] }],
    ['p5a-thepace', 'The Women Set the Pace', 'Side by side on the bed: {A} with {B} and {C} with {D}. The women call out the pace together, and both men have to follow it.', MFMF, 5, 3, ['penetration'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'D', ['penetration'])] }],
  ];

  E.addScenes(PACK);
  if (typeof module !== 'undefined' && module.exports) module.exports = PACK;
})();
