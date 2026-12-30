/* Practice: each category holds three levels of exercises.
   Exercise: [name, seconds, instruction, reference]. Reference: pose | head | eye | nose | fig:NAME | obj | none. mem = seconds before it hides. */
const PRACTICE = [
{ id: "sketch", t: "Five-minute sketches", sk: "Line", fig: "teapot", b: "Short, complete drawings that train you to choose what matters.", x: [
  [["One object, big shapes", 300, "Draw the reference with no more than six shapes, then one contour.", "fig:mug"], ["Two objects together", 300, "Overlap both objects and check the gap between them.", "fig:measure"], ["Something on your desk", 300, "Choose the nearest object. Spend the first minute only on big shapes.", "none"]],
  [["Object with two values", 300, "Use line for one minute, then add a single shadow shape.", "fig:camera"], ["A figure in five minutes", 300, "One minute of gesture, two of form and two of contour.", "pose"], ["Portrait in planes", 300, "Block the head with straight lines only.", "head"]],
  [["Finished thumbnail", 300, "Compose a small scene in three values with one focal point.", "fig:scene"], ["Portrait, light only", 300, "No lines. Draw only the shapes of shadow.", "head"], ["Pose and place", 300, "Draw the figure and invent a setting around it.", "pose"]]] },
{ id: "gesture", t: "Gesture drawing", sk: "Anatomy", fig: "gesture", b: "Fast figures that capture energy before detail.", x: [
  [["Line of action", 30, "One curve from head to foot. Add only shoulders and hips.", "pose", 0, 8], ["Relaxed gestures", 60, "Action line, head, ribs and pelvis, then limbs.", "pose", 0, 5]],
  [["Classic 30s", 30, "Get the whole body in every time, even if it is messy.", "pose", 0, 10], ["Weight and balance", 60, "Mark the supporting foot first.", "pose", 0, 6]],
  [["Fast 20s", 20, "Three to six lines for each pose.", "pose", 0, 12], ["Push the pose", 45, "Exaggerate the action line by a third.", "pose", 0, 8]]] },
{ id: "anatomy", t: "Anatomy practice", sk: "Anatomy", fig: "torso", b: "Study one part of the body at a time.", x: [
  [["Head count", 240, "Draw the standing figure and mark seven and a half heads.", "fig:stand"], ["Hand as a mitten", 180, "Palm, thumb, then the fingers as one shape.", "fig:hand"]],
  [["Tilted masses", 240, "Draw ribs and pelvis for this pose, with squash and stretch.", "pose"], ["Knuckle arcs", 240, "Build the hand on its arcs, then add cylinders.", "fig:hand"]],
  [["Torso in layers", 420, "Bone, then muscle, then a soft contour.", "fig:torso"], ["Muscles on a moving figure", 420, "Add main muscle groups to the pose. Mark which are stretched.", "pose"]]] },
{ id: "faces", t: "Facial features", sk: "Faces", fig: "eye", b: "Eyes, noses, mouths and whole heads.", x: [
  [["Face guides", 180, "Ball, centre line, brow line and thirds. No features yet.", "fig:loomis"], ["Simple eye", 180, "Draw the ball first, then wrap the lids around it.", "eye"]],
  [["Eye with depth", 300, "Include the lid thickness and the shadow on the eyeball.", "eye"], ["Nose and mouth in shadow", 300, "Draw only the shadow shapes.", "nose"], ["Read the expression", 240, "Draw the head and exaggerate the emotion slightly.", "head"]],
  [["Stylize this head", 480, "Draw it once as seen and once in your own style.", "head"], ["Feature relighting", 420, "Draw the same features with the light on the opposite side.", "nose"]]] },
{ id: "perspective", t: "Perspective", sk: "Perspective", fig: "persp1", b: "Boxes, rooms and streets that sit in real space.", x: [
  [["Five boxes", 300, "One horizon, two vanishing points, five boxes at different heights.", "fig:persp1"], ["Cylinder ladder", 240, "Stack ellipses that get rounder below eye level.", "fig:forms"]],
  [["Object in a box", 420, "Construct the object from a two-point box.", "fig:camera"], ["Room corner", 420, "Draw a corner with a door, a rug and a table.", "none"]],
  [["Looking down", 480, "Three towers in three-point perspective.", "fig:persp3"], ["Figures on a grid", 480, "Place four people of equal height at different distances.", "fig:persp3"]]] },
{ id: "shading", t: "Shading practice", sk: "Light", fig: "sphere", b: "Value, edges and form.", x: [
  [["Five-step scale", 180, "Make a scale from paper white to your darkest dark.", "fig:hatch"], ["One sphere", 300, "Terminator, shadow, halftone, cast shadow. In that order.", "fig:sphere"]],
  [["Fold study", 420, "Shade each fold as a half cylinder.", "fig:folds"], ["Texture ball", 420, "Choose one material and match its highlight.", "fig:texture"]],
  [["Head in two values", 420, "One shadow shape and no outlines.", "head"], ["Edge map", 480, "Use at least two hard, two soft and two lost edges.", "head"]]] },
{ id: "reference", t: "Drawing from reference", sk: "Proportion", fig: "refer", b: "Train accuracy and observation.", x: [
  [["Envelope", 180, "Surround the subject with six straight lines, then stop.", "head"], ["Upside down", 300, "Turn the reference in your mind and copy shapes, not things.", "fig:mug"]],
  [["Landmarks", 300, "Envelope, then eight landmarks, then contour.", "head"], ["Gaps first", 300, "Draw the empty shapes around the figure.", "pose"]],
  [["Full study", 900, "Take the reference to a finished tonal drawing.", "head"], ["Change one thing", 600, "Copy the pose and invent a new light.", "pose"]]] },
{ id: "memory", t: "Memory drawing", sk: "Proportion", fig: "forms", b: "Look, hide, draw, compare. The quickest way to build a mental library.", x: [
  [["Remember the object", 180, "Study it for 30 seconds. It will hide, then you draw.", "fig:mug", 30], ["Remember the pose", 120, "Memorise the action line and the two tilts.", "pose", 20]],
  [["Pose in 15 seconds", 150, "Look for angles, not details.", "pose", 15], ["Face from memory", 240, "Remember the head shape, hair shape and mood.", "head", 25]],
  [["Pose in 8 seconds", 150, "One look, then draw the whole figure.", "pose", 8], ["Relight from memory", 360, "Remember the head, then draw it lit from the other side.", "head", 20]]] },
{ id: "timed", t: "Timed challenges", sk: "Composition", fig: "compose", b: "A little pressure helps you decide faster.", x: [
  [["Ten objects in five minutes", 300, "Thirty seconds each. Shapes only.", "obj"], ["One-minute faces", 60, "A face on every round. Placement before detail.", "head", 0, 5]],
  [["Six thumbnails", 360, "One minute for each. Move only the subject.", "none"], ["Two-minute heads", 120, "Structure, then one shadow shape.", "head", 0, 4]],
  [["Character in ten", 600, "Silhouette, line, colour and light in ten minutes.", "obj"], ["Scene in fifteen", 900, "Three planes, one figure, one light.", "fig:scene"]]] }
];
const DAILY = [
  { t: "Thirty confident lines", m: 5, sk: "Line", h: "Ghost each stroke, then draw it once.", drill: "line", fig: "lines" }, { t: "A page of ellipses", m: 5, sk: "Form", h: "Turn twice in the air, then touch down.", drill: "ellipse", fig: "forms" }, { t: "Eight quick gestures", m: 5, sk: "Anatomy", h: "Thirty seconds each. Find the action line.", cat: "gesture", fig: "gesture" }, { t: "One lit sphere", m: 8, sk: "Light", h: "Name each part of the shadow as you place it.", cat: "shading", fig: "sphere" },
  { t: "An eye from its ball", m: 8, sk: "Faces", h: "Wrap the lids and add the shadow they cast.", cat: "faces", fig: "eye" }, { t: "Boxes on one horizon", m: 8, sk: "Perspective", h: "Two above, two below, one across.", cat: "perspective", fig: "persp1" }, { t: "Look, hide, draw", m: 5, sk: "Proportion", h: "Thirty seconds of looking, then draw from memory.", cat: "memory", fig: "contra" }, { t: "Even hatching", m: 5, sk: "Light", h: "Keep the gaps equal and your grip relaxed.", drill: "hatch", fig: "hatch" }, { t: "Your free hand", m: 8, sk: "Anatomy", h: "Palm first, then thumb, then the fingers as a group.", cat: "anatomy", fig: "hand" }
];
const THEMES = [
  { t: "Night market", b: "Lanterns, steam and one person who does not want to be seen.", ms: ["Four value thumbnails", "Design the stall and its owner", "Finish with one warm light"], a: { sky: ["#3f3a5e", "#1d1d38"], sun: "#ffcf8a", far: "#4a3f63", mid: "#352f50", near: "#24203a", gr: "#14121f" } },
  { t: "The keeper of small things", b: "Design someone who repairs, collects or protects tiny objects.", ms: ["Write what they protect", "Three silhouettes", "Portrait with one object"], a: { hair: "bun", hc: "silver", skin: "olive", glasses: 1, bg: "#7a8f83", top: "#8b4a3b", smile: .6 } },
  { t: "First day of winter", b: "Cool air outside and warm light within. Show both in one picture.", ms: ["Two small colour studies", "Block warm and cool shapes", "Finish with lost edges"], a: { sky: ["#e6eef2", "#a7bfce"], sun: "#fff6e0", far: "#b9cad4", mid: "#8ba3b2", near: "#5d7789", gr: "#2f4152" } },
  { t: "Family resemblance", b: "Draw three relatives who share one feature.", ms: ["Choose the shared feature", "Three head shapes", "Finish as a group"], a: { hair: "curly", hc: "copper", skin: "brown", bg: "#c98d6b", top: "#2f4a5c", smile: .9 } },
  { t: "Tiny traveller", b: "A very small character crosses a very ordinary place.", ms: ["Pick the everyday location", "Test the scale with thumbnails", "Add atmosphere"], a: { sky: ["#f6e3b8", "#9fc0b0"], far: "#a9bfa9", mid: "#76967f", near: "#4b6b5a", gr: "#27403a" } },
  { t: "The rival", b: "Create an opponent who is more interesting than the hero.", ms: ["Write their good reason", "Shape language test", "Portrait with dramatic light"], a: { hair: "long", hc: "black", skin: "porcelain", bg: "#5a2f3a", top: "#1c1a24", anger: .5, smile: .2, warm: "#ff9d7a" } },
  { t: "After the storm", b: "Wet ground, broken cloud and something left behind.", ms: ["Value plan", "Design the object", "Paint reflections"], a: { sky: ["#f3d9a6", "#6b7f95"], far: "#7f8d9c", mid: "#5a6a7c", near: "#3d4b5d", gr: "#222c3a" } },
  { t: "Someone is laughing", b: "Capture real laughter: eyes, cheeks, shoulders and all.", ms: ["Five expression sketches", "Choose the best tilt", "Finish in colour"], a: { hair: "short", hc: "blonde", skin: "peach", bg: "#e0a24e", top: "#2f5d73", smile: 1.2, open: .9, lid: .35, freckles: 1 } }
];
const GEN = {
  who: ["a retired deep-sea diver", "a nervous apprentice baker", "a night-train conductor", "a lighthouse librarian", "a street magician", "a mountain postal worker", "a clockmaker's twin", "a royal beekeeper", "a rooftop gardener", "a lost astronaut", "a ferry captain", "a museum guard", "a travelling dentist", "a storm photographer", "a puppet surgeon", "a champion yo-yo player"],
  mood: ["quietly furious", "far too cheerful", "homesick", "secretly proud", "suspicious of everyone", "in love with the weather", "exhausted but kind", "waiting for bad news", "sure they are being followed", "about to laugh"],
  prop: ["a cracked teapot", "an enormous key", "a jar of fireflies", "a folded map", "a one-eyed cat", "a broken umbrella", "a brass telescope", "a very small suitcase", "a letter that is still sealed", "a glowing shell"],
  twist: ["Their clothes are two sizes too large.", "They cast the wrong shadow.", "Build the whole design from triangles.", "They are standing in the rain.", "Show them from above.", "Use only two colours and a neutral.", "Hide one of their hands.", "They have not slept for three days."],
  place: ["on a rope bridge", "in an empty swimming pool", "at a bus stop at 3 a.m.", "inside a giant greenhouse", "on a frozen lake", "in a lift that has stopped", "behind a waterfall", "in a shop that sells doors"],
  obj: ["rusty padlock", "half-eaten pear", "old boot", "desk lamp", "paper crane", "kettle", "pair of scissors", "cactus in a cup", "folded umbrella", "toy robot", "sleeping cat", "bunch of keys", "fried egg", "seashell", "typewriter", "alarm clock", "watering can", "stack of books", "baseball glove", "candle in a bottle"],
  subj: ["Your own face", "A fox", "A cup of coffee", "An old car", "Your street", "A dancer", "A bowl of fruit", "A grandmother", "A chess piece", "A haunted house"],
  imagine: ["Draw the inside of a cloud.", "Draw the sound of a door closing.", "Combine a bird and a musical instrument.", "Draw a house for someone who is afraid of corners.", "What does Monday look like as a person?", "Draw a machine that makes shadows.", "Draw a tree that grows furniture.", "Show an argument between two shapes.", "Design a vehicle powered by kindness.", "Draw the view from a pocket."],
  design: [["The opposite villain", "Design a villain using only circles and soft colours."], ["Three jobs, one person", "Draw the same face as a chef, a pilot and a thief."], ["Age jump", "Draw one character at 8, 38 and 78."], ["Object to person", "Turn the nearest object into a character. Keep its material."], ["No face", "Make someone recognisable from the back."], ["Uniform", "Design a team of three who share a uniform but not a personality."], ["Animal logic", "Give a person the posture and habits of an animal."], ["One line", "Design a character without lifting your pen."]]
};
/* Finish-the-sketch starters: strokes on a 400 x 300 field */
const STARTS = [
  { t: "Two eyes and a curve", d: "M150 120a14 14 0 1 0 28 0a14 14 0 1 0-28 0M236 112a14 14 0 1 0 28 0a14 14 0 1 0-28 0M120 210Q200 170 296 220" }, { t: "The open door", d: "M160 60V250M160 60L230 84V232L160 250M260 60V250M160 60H260M60 250H350" }, { t: "Something is under there", d: "M40 210Q90 200 120 160T210 120T300 190T370 214" },
  { t: "Falling", d: "M200 20C180 60 220 90 196 130M176 40C160 74 190 96 170 128M226 40C250 80 214 100 236 134" }, { t: "A single boot", d: "M150 80V190C150 206 170 210 190 212C230 214 270 214 276 238H140V200M150 80H200V176C214 188 240 190 262 206" }, { t: "The long table", d: "M60 200L180 150H330L360 200ZM80 200V270M340 200V270" }, { t: "Half a face", d: "M200 40C130 40 110 100 116 160C120 210 160 250 200 256M140 140Q158 126 178 140Q158 154 140 140M176 206Q190 214 200 212" }, { t: "Loops", d: "M60 160C100 60 160 60 150 130S80 210 160 220S260 80 300 110S250 230 340 190" }
];
const PALS = [
  { t: "Skin, light to deep", c: ["#fff1e6", "#f6d2bb", "#efbd98", "#d9a878", "#c98a5c", "#a0643f", "#6f412d", "#432420"] }, { t: "Skin shadows", c: ["#ec8f86", "#d59a88", "#c5806a", "#a66c51", "#8f543e", "#8c5058", "#66372c", "#361a1f"] }, { t: "Graphite", c: ["#ffffff", "#d3cdc3", "#a39d93", "#736d65", "#46423d", "#26231f", "#2f7fc9", "#c93a32"] },
  { t: "Dusk", c: ["#fff3d6", "#ffe0a8", "#f7d9b0", "#e9a58a", "#b79aa6", "#7f6f8f", "#4c4a66", "#2c2d42"] }, { t: "Garden", c: ["#f3f1d8", "#d6d98a", "#9bb45c", "#5f8d5a", "#35664f", "#1f4038", "#d86f5a", "#f0b34f"] }, { t: "Harbour", c: ["#f4efe4", "#cfe0e4", "#8fb7c4", "#4f8299", "#2b5470", "#16304a", "#d4623d", "#f2c46b"] }
];
