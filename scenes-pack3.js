/* scenes-pack3.js — group scenes and follow-on stories for AF.
 * Same row format as dare-engine.js:
 * [id, title, text, roles, intensity, clothing, tags, props, extra]
 * extra: { contacts: [[a, b, tags, rel]], rel, places, secs, steps }
 * steps: follow-on parts of the same dare. The game shows the first text, then each step
 * with "Keep going". A story's level is its hottest step; its tags cover every step.
 * Load after dare-engine.js.
 */
(function () {
  'use strict';
  const E = (typeof window !== 'undefined' && window.DareEngine) || require('./dare-engine.js');
  const C = (a, b, tags, rel) => [a, b, tags, rel];
  const ANY2 = { A: 'any', B: 'any' }, MF = { A: 'M', B: 'F' }, XF = { A: 'any', B: 'F' }, XM = { A: 'any', B: 'M' }, FF = { A: 'F', B: 'F' };
  const MMF = { A: 'M', B: 'F', C: 'M' }, FFM = { A: 'F', B: 'M', C: 'F' }, MFMF = { A: 'M', B: 'F', C: 'M', D: 'F' };

  const PACK = [
    // ===================== MMF: both men with her, never with each other =====================
    ['g3m-twokisses', 'Whose Kiss?', '{B} closes her eyes. {A} and {C} take turns kissing her, ten seconds each, and she has to say whose kiss it was before she opens them.', MMF, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('C', 'B', ['kissing'])] }],
    ['g3m-dance', 'Sandwich Dance', 'Slow song: {B} dances between {A} and {C}, pressed close front and back. Hands can wander anywhere over clothes.', MMF, 2, 1, ['hands', 'kissing'], [], { contacts: [C('A', 'B', ['hands', 'kissing']), C('C', 'B', ['hands', 'kissing'])], secs: 210 }],
    ['g3m-throne', 'Her Throne', '{B} sits in the armchair in her underwear. {A} kneels and kisses his way up her legs while {C} stands behind her, kissing her neck and sliding her straps down.', MMF, 2, 2, ['kissing', 'hands'], [], { contacts: [C('A', 'B', ['kissing']), C('C', 'B', ['kissing', 'hands'])] }],
    ['g3m-frontback', 'Front and Back', "{A} oils {B}'s front while {C} oils her back. They both have to finish at exactly the same moment, on her count.", MMF, 2, 2, ['hands'], ['oil'], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['hands'])] }],
    ['g3m-teaseteam', 'Tease Team', '{A} kisses {B} while {C} slides a hand into her underwear. Every time she kisses {A} harder, {C} has to go slower.', MMF, 3, 2, ['hands', 'kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('C', 'B', ['hands'])] }],
    ['g3m-twohands', 'Who Does It Better?', '{B} lies back. {A} fingers her slowly while {C} holds the vibrator on her clit, and she tells them, out loud, which of them is doing better.', MMF, 3, 3, ['hands'], ['vibrator'], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['hands'])] }],
    ['g3m-directs', 'She Directs', '{B} stands between {A} and {C} and tells each of them exactly where to put their hands, one instruction at a time, for two minutes.', MMF, 3, 3, ['hands'], [], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['hands'])], secs: 120 }],
    ['g3m-onthecount', 'On Her Count', '{B} goes down on {A} while {C} goes down on her. Every time she counts to ten, the men swap places.', MMF, 4, 3, ['oral'], [], { contacts: [C('B', 'A', ['oral']), C('C', 'B', ['oral']), C('B', 'C', ['oral']), C('A', 'B', ['oral'])] }],
    ['g3m-kneeling', 'Kneeling', '{B} kneels in front of {A} and {C} and takes them in her mouth one after the other, while they stroke her hair and wait their turn.', MMF, 4, 3, ['oral'], [], { contacts: [C('B', 'A', ['oral']), C('B', 'C', ['oral'])] }],
    ['g3m-lieback', 'Lie Back', '{B} lies back. {A} goes down on her while she strokes {C}, and {C} plays with her nipples.', MMF, 4, 3, ['oral', 'hands'], [], { contacts: [C('A', 'B', ['oral']), C('B', 'C', ['hands'])] }],
    ['g3m-ridetaste', 'Ride and Taste', '{B} rides {A}, leaning forward to take {C} in her mouth, and sets the pace for both of them.', MMF, 5, 3, ['penetration', 'oral'], [], { contacts: [C('A', 'B', ['penetration']), C('B', 'C', ['oral'])] }],
    ['g3m-fiveeach', 'Five Each', '{A} and {C} take turns with {B}, five slow strokes each, back and forth, for three minutes. Then everyone stops.', MMF, 5, 3, ['penetration'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['penetration'])] }],
    ['g3m-watchme', 'Watch Me', '{A} fucks {B} slowly while {C} lies beside her, kissing her and stroking her clit.', MMF, 5, 3, ['penetration', 'kissing', 'hands'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['kissing', 'hands'])] }],
    ['g3m-spoonkiss', 'Spoon and Kiss', '{B} lies on her side. {A} takes her from behind while {C} lies facing her, kissing her and playing with her breasts.', MMF, 5, 3, ['penetration', 'kissing', 'hands'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['kissing', 'hands'])] }],

    // ===================== FFM: both women with him, and with each other =====================
    ['g3f-relay', 'Kiss Relay', '{A} kisses {B}, passes the same kiss to {C}, and {C} brings it back to {B}. Slower every round.', FFM, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('A', 'C', ['kissing']), C('C', 'B', ['kissing'])] }],
    ['g3f-whisper', 'Whisper Both', '{B} sits between {A} and {C}. They take turns whispering one thing they want to do to him tonight, and kiss each other after each one.', FFM, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('C', 'B', ['kissing']), C('A', 'C', ['kissing'])] }],
    ['g3f-dance', 'Between Us', '{A} and {C} slow-dance with {B} between them, kissing his neck from both sides and kissing each other over his shoulder.', FFM, 2, 1, ['kissing', 'hands'], [], { contacts: [C('A', 'B', ['kissing', 'hands']), C('C', 'B', ['kissing', 'hands']), C('A', 'C', ['kissing'])] }],
    ['g3f-show', 'No Touching', '{B} sits with his hands behind his back while {A} and {C} undress each other down to their underwear right in front of him, close enough to touch. He can\'t.', FFM, 2, 1, ['hands', 'kissing'], [], { contacts: [C('A', 'C', ['hands', 'kissing'])] }],
    ['g3f-oil', 'Four Hands', '{B} lies face down. {A} and {C} oil his back and legs together, and every time their hands meet, they kiss.', FFM, 2, 2, ['hands', 'kissing'], ['oil'], { contacts: [C('A', 'B', ['hands']), C('C', 'B', ['hands']), C('A', 'C', ['kissing'])] }],
    ['g3f-bothhands', 'Both Hands', '{B} fingers {A} and {C} at the same time, one hand each, while they kiss each other.', FFM, 3, 3, ['hands', 'kissing'], [], { contacts: [C('B', 'A', ['hands']), C('B', 'C', ['hands']), C('A', 'C', ['kissing'])] }],
    ['g3f-passbuzz', 'Pass the Buzz', '{A} uses the vibrator on {C} while {B} watches up close. Then {C} takes it and uses it on {A}. He can only touch when they both say so.', FFM, 3, 3, ['hands'], ['vibrator'], { contacts: [C('A', 'C', ['hands']), C('B', 'A', ['hands']), C('B', 'C', ['hands'])] }],
    ['g3f-guided', 'Guided', "{A} takes {B}'s hand and guides it between {C}'s legs, showing him exactly how {C} likes it, while kissing {C}.", FFM, 3, 3, ['hands', 'kissing'], [], { contacts: [C('A', 'B', ['hands']), C('B', 'C', ['hands']), C('A', 'C', ['kissing'])] }],
    ['g3f-twoseats', 'Two Seats', "{A} sits on {B}'s face while {C} rides his hand, and the two women kiss.", FFM, 4, 3, ['oral', 'hands', 'kissing'], [], { contacts: [C('A', 'B', ['oral']), C('B', 'C', ['hands']), C('A', 'C', ['kissing'])] }],
    ['g3f-herthenhim', 'Her, Then Him', "{A} goes down on {C} while {B} kisses {C}'s breasts. Halfway through, {A} and {B} swap.", FFM, 4, 3, ['oral', 'kissing'], [], { contacts: [C('A', 'C', ['oral', 'kissing']), C('B', 'C', ['oral', 'kissing'])] }],
    ['g3f-turns', 'Take Turns', '{B} lies back while {A} and {C} take turns going down on him. Whoever is waiting kisses him, and every handover is a kiss between the women.', FFM, 4, 3, ['oral', 'kissing'], [], { contacts: [C('A', 'B', ['oral', 'kissing']), C('C', 'B', ['oral', 'kissing']), C('A', 'C', ['kissing'])] }],
    ['g3f-handover', 'Handover', '{A} rides {B} while {C} kneels beside them, kissing {A} and touching her. After two minutes, {A} hands {B} over to {C} for two more.', FFM, 5, 3, ['penetration', 'kissing', 'hands'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'B', ['penetration']), C('A', 'C', ['kissing', 'hands'])] }],
    ['g3f-lapride', 'Lap Ride', '{B} sits on the sofa. {A} rides him facing away while {C} kneels in front of her, kissing and licking her.', FFM, 5, 3, ['penetration', 'oral'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'A', ['oral', 'kissing'])] }],
    ['g3f-switch', 'Switch', '{B} fucks {C} while {A} lies beside her, kissing her and playing with her breasts, for two minutes, then it\'s {A}\'s turn for two more.', FFM, 5, 3, ['penetration', 'kissing', 'hands'], [], { contacts: [C('B', 'C', ['penetration']), C('B', 'A', ['penetration']), C('A', 'C', ['kissing', 'hands'])] }],

    // ===================== All four (the men never touch each other) =====================
    ['g4-circle', 'Kiss Circle', 'Sit in a circle: {A}, {B}, {C}, {D}. Pass one long kiss all the way round, twice, slower the second time.', MFMF, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing']), C('B', 'C', ['kissing']), C('C', 'D', ['kissing']), C('D', 'A', ['kissing'])] }],
    ['g4-whispers', 'Later Tonight', "Each woman whispers to the other woman's husband what she wants from him later: {B} to {A}, {D} to {C}. Then a kiss to seal it.", MFMF, 1, 1, ['kissing'], [], { contacts: [C('A', 'B', ['kissing'], 'swap'), C('C', 'D', ['kissing'], 'swap')] }],
    ['g4-copystrip', 'Copy Strip', 'Side by side: {A} undresses {B} while {C} undresses {D}, down to underwear, copying each other move for move.', MFMF, 2, 1, ['hands', 'kissing'], [], { contacts: [C('A', 'B', ['hands', 'kissing']), C('C', 'D', ['hands', 'kissing'])] }],
    ['g4-massageline', 'Massage Line', 'The women lie side by side, face down in underwear. {A} massages {B} and {C} massages {D}. Halfway through, the men swap.', MFMF, 2, 2, ['hands'], [], { contacts: [C('A', 'B', ['hands']), C('C', 'D', ['hands']), C('A', 'D', ['hands']), C('C', 'B', ['hands'])] }],
    ['g4-insync', 'In Sync', 'Side by side: {A} fingers {B} while {C} fingers {D}. The women have to moan in sync; the first one out of rhythm calls "swap".', MFMF, 3, 3, ['hands'], [], { contacts: [C('A', 'B', ['hands']), C('C', 'D', ['hands']), C('A', 'D', ['hands']), C('C', 'B', ['hands'])] }],
    ['g4-acrossthem', 'Across Them', 'The men lie side by side. {B} strokes {A} while {D} strokes {C}, and the women lean across and kiss each other.', MFMF, 3, 3, ['hands', 'kissing'], [], { contacts: [C('B', 'A', ['hands']), C('D', 'C', ['hands']), C('B', 'D', ['kissing'])] }],
    ['g4-blindpick', 'Blind Pick', "Blindfold the men. {B} and {D} take turns touching them, and each man has to guess whose hand it is. Every wrong guess earns ten more seconds.", MFMF, 3, 3, ['hands'], ['blindfold'], { contacts: [C('B', 'A', ['hands']), C('B', 'C', ['hands']), C('D', 'A', ['hands']), C('D', 'C', ['hands'])] }],
    ['g4-handsacross', 'Hands Across', 'Side by side: {A} goes down on {B} while {C} goes down on {D}, and the women hold hands across the gap.', MFMF, 4, 3, ['oral'], [], { contacts: [C('A', 'B', ['oral']), C('C', 'D', ['oral']), C('B', 'D', ['hands'])] }],
    ['g4-switchoral', 'Switch!', 'The women sit on the edge of the sofa. {A} goes down on {B} and {C} on {D}. Whenever either woman says "switch", the men swap.', MFMF, 4, 3, ['oral'], [], { contacts: [C('A', 'B', ['oral']), C('C', 'D', ['oral']), C('A', 'D', ['oral']), C('C', 'B', ['oral'])] }],
    ['g4-watchus', 'Watch Us', '{B} and {D} kiss and touch each other while {A} goes down on {B} and {C} goes down on {D}.', MFMF, 4, 3, ['oral', 'kissing', 'hands'], [], { contacts: [C('A', 'B', ['oral']), C('C', 'D', ['oral']), C('B', 'D', ['kissing', 'hands'])] }],
    ['g4-halfway', 'Halfway Swap', 'Side by side for four minutes: {A} with {B} and {C} with {D}. At two minutes, swap partners. Stop when the timer goes.', MFMF, 5, 3, ['penetration'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'D', ['penetration']), C('A', 'D', ['penetration']), C('C', 'B', ['penetration'])] }],
    ['g4-kissacross', 'Kiss Across', '{A} takes {B} from behind while {C} takes {D} from behind, and the two women kiss each other the whole time.', MFMF, 5, 3, ['penetration', 'kissing'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'D', ['penetration']), C('B', 'D', ['kissing'])] }],
    ['g4-ridetogether', 'Ride Together', 'The men lie side by side. {B} rides {A} and {D} rides {C}, holding hands and keeping exactly the same pace.', MFMF, 5, 3, ['penetration'], [], { contacts: [C('A', 'B', ['penetration']), C('C', 'D', ['penetration']), C('B', 'D', ['hands'])] }],

    // ===================== Follow-on stories (one dare in steps) =====================
    ['arc-unwrap', 'Unwrapped', "{A} kisses {B} slowly and takes off one piece of {B}'s clothing.", ANY2, 3, 2, ['kissing', 'hands'], [], {
      steps: ["Keep going: {A} takes off everything else, kissing every bit of skin {A:they} uncovers.", "Keep going: {A} uses {A:their} hand on {B} for one minute."] }],
    ['arc-massage', 'The Massage', "{B} lies face down. {A} massages {B}'s shoulders and back, slowly and firmly.", ANY2, 4, 3, ['hands', 'oral'], [], {
      steps: ["Keep going: {A} works down to {B}'s thighs, then between them.", "Keep going: {B} turns over, and {A} goes down on {B}."] }],
    ['arc-blind', 'In the Dark', 'Blindfold {B}. {A} kisses {B} everywhere except the lips.', ANY2, 4, 3, ['kissing', 'hands', 'oral'], ['blindfold'], {
      steps: ['Keep going: hands now, slow and everywhere.', "Keep going: {A} goes down on {B}, and {B} isn't allowed to touch."] }],
    ['arc-ice', 'Ice, Then Fire', "{A} trails an ice cube from {B}'s neck down {B:their} body.", ANY2, 4, 3, ['sensation', 'hands', 'oral'], ['ice'], {
      steps: ['Keep going: {A} follows the same path with warm hands.', 'Keep going: and then with {A:their} mouth, all the way down.'] }],
    ['arc-stroke', 'Slowly Undone', "{A} strokes {B} through his underwear.", XM, 4, 2, ['hands', 'oral'], [], {
      steps: ['Keep going: underwear off. Long, slow strokes.', "Keep going: {A} switches to {A:their} mouth for one minute, then stops."] }],
    ['arc-fingers', 'Slowly Opened', '{A} touches {B} over her underwear, slow circles.', XF, 4, 2, ['hands', 'oral'], [], {
      steps: ['Keep going: underwear off, fingers inside.', "Keep going: {A} adds {A:their} tongue."] }],
    ['arc-tease', 'The Tease', '{A} goes down on {B} for one minute.', MF, 5, 3, ['oral', 'hands', 'penetration'], [], {
      steps: ['Keep going: he stops, and teases her with the tip of his cock.', 'Keep going: he slides inside and takes her slowly, for two minutes.'] }],
    ['arc-ride', 'Her Pace', '{B} straddles {A} and kisses him, grinding slowly.', MF, 5, 3, ['kissing', 'hands', 'penetration'], [], {
      steps: ['Keep going: she reaches down and strokes him against her.', 'Keep going: she takes him inside and rides him at her own pace.'] }],
    ['arc-s-nod', 'With a Nod', "{A} kisses {B}'s neck while {B.spouse} watches.", ANY2, 4, 3, ['kissing', 'hands', 'oral'], [], {
      rel: 'swap', steps: ["Keep going: {B.spouse} nods, and {A}'s hands may wander.", "Keep going: {B.spouse} says 'go on', and {A} goes down on {B}."] }],
    ['arc-s-handover', 'Handed Over', '{B.spouse} kisses {B} slowly and runs his hands all over her.', MF, 5, 3, ['penetration', 'hands'], [], {
      rel: 'swap', steps: ['Keep going: {B.spouse} hands {B} to {A}, who picks up exactly where {B.spouse} left off.', "Keep going: {A} takes {B} slowly while {B.spouse} holds her hand."] }],
    ['arc-girls', 'Just Us Girls', '{A} and {B} kiss, slowly, while the men watch.', FF, 4, 2, ['kissing', 'hands', 'oral'], [], {
      steps: ["Keep going: they undress each other, hands everywhere.", 'Keep going: {A} goes down on {B}.'] }],
    ['arc-mmf', 'Both of Them', '{A} kisses {B} while {C} kisses her neck from behind.', MMF, 4, 2, ['kissing', 'hands', 'oral'], [], {
      contacts: [C('A', 'B', ['kissing', 'hands', 'oral']), C('C', 'B', ['kissing', 'hands'])],
      steps: ['Keep going: their hands go everywhere, {A} in front and {C} behind.', 'Keep going: {A} goes down on her while she kisses {C}.'] }],
    ['arc-mmf5', 'All of Her', '{B} strokes {A} and {C} at the same time.', MMF, 5, 3, ['hands', 'oral', 'penetration'], [], {
      contacts: [C('B', 'A', ['hands', 'oral']), C('C', 'B', ['hands', 'penetration'])],
      steps: ['Keep going: she goes down on {A} while {C} touches her.', "Keep going: {C} takes her from behind while she keeps going on {A}."] }],
    ['arc-ffm', 'Shared', '{A} and {C} kiss each other in front of {B}.', FFM, 4, 2, ['kissing', 'hands', 'oral'], [], {
      contacts: [C('A', 'C', ['kissing', 'hands']), C('A', 'B', ['hands', 'oral']), C('C', 'B', ['hands', 'oral'])],
      steps: ['Keep going: they undress him together.', 'Keep going: they share him with their mouths.'] }],
    ['arc-ffm5', 'Taking Turns', '{A} and {C} kiss and touch each other while {B} watches.', FFM, 5, 3, ['kissing', 'hands', 'penetration'], [], {
      contacts: [C('A', 'C', ['kissing', 'hands']), C('A', 'B', ['penetration']), C('C', 'B', ['penetration'])],
      steps: ['Keep going: {A} rides {B} while {C} kisses her.', 'Keep going: they swap, and {C} rides him while {A} kisses her.'] }],
    ['arc-four', 'Side by Side', 'Side by side: {A} kisses {B} while {C} kisses {D}.', MFMF, 4, 2, ['kissing', 'hands', 'oral'], [], {
      contacts: [C('A', 'B', ['kissing', 'hands', 'oral']), C('C', 'D', ['kissing', 'hands', 'oral'])],
      steps: ['Keep going: hands everywhere, both pairs.', 'Keep going: the men go down on the women, side by side.'] }],
    ['arc-four5', 'All Together', 'The women push the men down onto the bed side by side and straddle them: {B} on {A}, {D} on {C}.', MFMF, 5, 3, ['hands', 'penetration', 'kissing'], [], {
      contacts: [C('B', 'A', ['hands', 'penetration']), C('D', 'C', ['hands', 'penetration']), C('B', 'D', ['kissing'])],
      steps: ['Keep going: they stroke the men against them, slowly, without letting them in yet.', 'Keep going: the women ride them side by side, kissing each other.'] }],
  ];

  E.addScenes(PACK);
  if (typeof module !== 'undefined' && module.exports) module.exports = PACK;
})();
