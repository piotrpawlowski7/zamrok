// node mkjobsF.mjs: jobs for ZAMROK 2: 4×4 sheets of battle effects, interface icons, map emblems and Forge upgrades, plus the two end-screen emblems
import { writeFileSync } from 'node:fs';
const DIR = 'assets-src/twierdza-hd/', refs = [DIR + 'probe-cannon-head.png', DIR + 'spell-meteor.png'];
const sheet = (what, look, items) => `Use the attached images only as STYLE references (hand-painted stylized fantasy game art, rich materials, crisp outline). Paint a sprite sheet of exactly 16 separate ${what} in a strict 4 by 4 grid of equal square cells. Each item is centered in its own cell, fills about 72% of the cell and never touches or crosses into another cell. ${look} Fully transparent background, no grid lines, no frames around the cells, no text, no numbers, no cast shadow. Reading order, left to right, top to bottom:\n${items.map((t, i) => `${i + 1}. ${t}`).join('\n')}`;
const ICON = 'They are icons for the interface of a premium tower defense game: one bold simple object each, chunky shapes, thick dark outline, bright saturated colors with golden highlights, instantly readable at 24 pixels.';
const jobs = [
  { name: 'sheet-fx', prompt: sheet('battle effect sprites', 'Seen from directly above. Objects that fly point to the RIGHT.', [
    'a round fiery explosion burst, white-hot center, orange and red flame tongues in all directions', 'a second different explosion burst, more ragged, with dark smoke at the rim', 'a soft round puff of light grey smoke', 'a soft round puff of dark brown smoke and dust',
    'a muzzle flash: a cone of yellow-white fire shooting to the right', 'a single sharp ice shard, pale blue', 'a star-shaped burst of frost crystals, pale blue and white', 'a round splash of glowing green poison with droplets',
    'a round scorch mark on the ground: charred black and brown, ragged edge', 'a shiny gold coin with an embossed castle tower', 'a wooden arrow with a steel tip and white feathers, pointing right', 'a black iron cannonball with a highlight',
    'a red and steel rocket with fins, pointing right, without flame', 'a round glass flask of glowing green poison with a cork', 'a burning meteor rock with lava cracks', 'a bright four-pointed spark of golden light']) },
  { name: 'sheet-ui', prompt: sheet('icons', ICON, [
    'a red heart', 'a gold coin with an embossed castle tower', 'two crossed steel swords with golden hilts', 'a golden royal crown with red gems',
    'an open old book with a red ribbon', 'a brass war horn with sound waves', 'a pair of ivory dice with golden dots', 'a golden five-pointed star',
    'a green sprout with two leaves', 'an orange flame', 'a white skull with glowing red eyes', 'an iron padlock with a golden keyhole',
    'a blacksmith anvil with a hammer and orange sparks', 'a blue and silver shield', 'a yellow lightning swirl of dizzy stars', 'a green healing potion with a white cross']) },
  { name: 'sheet-ui2', prompt: sheet('icons', ICON, [
    'a charging black bull head with orange speed lines', 'a dark round burrow hole in the ground with dust', 'one red slime blob splitting into two', 'a brass speaker horn with golden sound waves',
    'the same brass speaker horn crossed out with a red bar', 'a golden infinity symbol', 'a parchment calendar page with a red wax seal', 'a fan of three ornate playing cards',
    'a red and white archery target with an arrow in its center', 'two golden chain links', 'a golden arrow pointing up', 'a golden trophy cup',
    'a green triangular play button made of emerald with a golden rim', 'a red gemstone cross mark', 'a round globe with meridians, blue and gold', 'a golden musical note']) },
  { name: 'sheet-maps', prompt: sheet('round map emblems', ICON + ' Each one is a small scene or symbol of a different land.', [
    'a green leaf with a small meadow flower', 'a desert canyon rock with a cactus and sun', 'a big ice-blue snowflake', 'a green swamp frog on a lily pad', 'an erupting volcano', 'a pirate ship with black sails', 'a mossy tombstone with a green ghost flame', 'a cluster of violet and blue crystals',
    'a storm cloud with a yellow lightning bolt', 'a dark spiked fortress tower with purple windows', 'a broken ancient column with a teal wave', 'a floating grassy island with white wings', 'a swirling purple abyss with an orange eye', 'a brass clockwork gear', 'a swirl lollipop, pink and white', 'a white and red space rocket over a small moon']) },
  { name: 'sheet-forge', prompt: sheet('upgrade icons', ICON, [
    'a glowing red-hot sword blade', 'a brass spyglass', 'a stone tower with a green plus-shaped banner', 'a winged golden arrow', 'a golden crown over a cannon barrel', 'a small leather purse of gold coins', 'an open treasure chest full of gold', 'a pair of golden merchant scales',
    'a hammer resting on a stack of gold coins', 'a skull with a gold coin in its teeth', 'a blue hourglass with glowing sand', 'a red heart with a stone castle wall around it', 'a magic orb with expanding golden rings', 'an icy snowflake inside a frozen clock', 'a golden phoenix feather shield', 'a golden five-pointed star with a blacksmith hammer']) },
  { name: 'emblem-win', prompt: 'Use the attached images only as STYLE references. An ornate emblem of victory seen straight from the front: a proud stone castle on a golden shield, golden laurel branches at both sides, two crossed swords behind it, waving crimson banners, warm golden glow.' },
  { name: 'emblem-lose', prompt: 'Use the attached images only as STYLE references. An emblem of defeat seen straight from the front: a cracked dark shield with a ruined burning castle, broken swords behind it, torn dark crimson banners, embers and purple smoke.' },
].map((j) => ({ ...j, refs, style: false, size: j.name.startsWith('sheet') ? '2K' : '1K', prompt: j.name.startsWith('sheet') ? j.prompt : j.prompt + ' Hand-painted stylized fantasy game art, crisp silhouette. Single object centered, fully transparent background, no text, no letters.' }));
writeFileSync('jobsF.json', JSON.stringify(jobs, null, 1));
console.log(jobs.length, 'jobs');
