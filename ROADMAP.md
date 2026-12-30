# MH3U Database — roadmap

App = port of MHTri-database (Gathering Hall Studios look) with data read from the MH3U USA cartridge
(`code.bin` + romfs ARCs). Build: `python3 tools/weapons.py && python3 tools/equip.py && python3 tools/build.py`,
then open `app/index.html`. `tools/check_kiranico.py` compares the weapons with Kiranico (validation only).

## Done
- Weapons, 12 classes (1395): attack (class multiplier table), affinity, defense, slots, rarity, price, element /
  second element / status with hidden flag, sharpness bars (profile table, level, Sharpness +1 from the UI code),
  GL shelling, SwAxe phial, bow arc shot / charges / coatings, bowgun reload / recoil / deviation / ammo, create and
  upgrade materials, upgrade tree.
- Armor (1605) and sets (337): defense, slots, rarity, resistances, skills, class, gender, price, create materials.
- Skill trees, activations (28-byte table), decorations (196) with recipes, items (names, descriptions, rarity,
  carry, prices) in five languages; game terms from the Menu and Bowgun_mes GMD files.

- Monsters (75, 51 large): base HP and hitzones from em_status (the game's parser run in Unicorn finds the
  hitzone block), carves (body/tail with number of carves), shiny drops, capture, part breaks and the monster's
  quest-reward list for low, high and G rank. Part/break names from Kiranico/Tri where the values are identical.
- Quests (365): village, Port Tanzia, arena; title, goal, failure, client, description, stars, map, time, fee,
  reward, HRP, objectives, monsters (base size), main rewards A and B, supply box (quest/support/*.supp, XFS).

- Icons (tools/tex3ds.py decodes TEX 0xA5 ETC1/ETC1A4): item atlas td_icon_ID (22 px cells, item icon byte),
  equipment cells by kind (0xb9154f), monster icons td_icon_m_ID (54 px, cell = u16 0xb91572[em]). The item colour
  palette of 3U is not located: Tri palette for 0-10, 11-13 picked by eye.
- Talismans: the game's charm routine (0x897d40) ported to app/charms3u.js (identical to mhtri-to-3u's Python on
  test values), run on the chosen charm table (17 ring cycles) or all 12 full tables; My talismans lists the tables
  that can give every owned talisman.
- Quest monster HP: level table 0xc384a0 (128 rows of 8 f32, column 0 = HP), row = quest monster record byte 4.
- Shops: village and Port Tanzia lists (0xba22b8), condition = story phase, mapped to the key quests with
  mhtri-to-3u story tables; shown on item pages too. Monster ecology from the Hunter's Notes (HNote 0-72).
- Ailments (poison, sleep, paralysis, stun, exhaust) and pitfall/shock trap times from em_status (same records
  as Tri, values identical for Lagiacrus).
- Armor maximum defense and level: the game's formula (0x8943fc, level table 0xc40748, bands in record 2),
  1568 of 1599 equal to Kiranico, the others 1 point apart.
- Item pages list quest rewards (A/B with chance) and supply boxes; the set search has a G rank option.
- Combining (176): index 0xb91ce2 + 8-byte recipes 0xb91762 (lookup 0x57af8c), rates 0xb9170e, quantities
  0xb91720/0xb9174c, menu order 0xb91e2e; quantities all equal to Kiranico, 6 rates differ.
- Gathering (Locations, item pages): pop files by rank (variant = 2 x quest rank class, sPop 0x5462b0) and
  sPop list table 1; maps 1-5.
- Farm (4 sections, goods, prices, boost items) and fleet voyages with their hauls (0xb9a974, 0x60b424).
- Awards (44): names/descriptions from CardView, conditions from the award check / card refresh (converter's
  decoding). Village buyer: Resources per item (0xb01ef6, as Tri's item_price_get).
- Argosy: 3 lands x Trade / Rare Trade (0xb9b44c), payment goods 0xb9ae58 / 0xb9aed6, rates and stay 0xb9b43a,
  unlock names (Facility 297-346, order 0xc072f0).
- Fishing spots per rank (0x1e2230, tables 0xc4bfdc..) and special baits (switch 0x1dff9c), shown as gathering points.
- Moga Woods hunt pay (slain / captured / per kill), descriptions and availability (0xb02046, 0xb0209a, 0xb0217a, 0xb021ce).

## Next
1. Monster: (2026-12-26, sandbox: obj+0xB8 per rank: first byte = limp / weak HP % (0x82c4c8, 0x845b54, 0x852450),
   second byte = capture HP % (0x845d9c, Capture Guru's sign 0x34b740), the 150 is copied to em+0xA0C and only tested > 0: it is the tranquilizer limit, as in MH3 Tri, where the same block (EnemyExtraData +0x48: 150, 0, 360, 360, 750) gates em_motion_window_ck = capture and Capture Guru, and the class byte emXXX_data +0x0D gives the shares 30/40, 20/25, 18/23, 15/20 % (MHTri-database c256d1a); the 360/360/750 have no reader there either;
   both on the monster pages; obj+0x148 (600 / 600 / 900) had no read in 60 s of the quest and no static reader; departing a village quest in the
   sandbox = exit point 1 at (-2460, 179, -770) on the boat pier, table 0xcbf7d0, state 08) status blocks obj+0xb8 (u16 150, then a byte pair per rank LR/HR/G falling with rank: Rathalos 18-23,
   16-21, 12-15, Great Jaggi 30-40, Deviljho 12-15 / 8-11: looks like the capture / limp HP %, code not found) and
   obj+0x148 (3 frame counts normal / enraged / tired like the traps, 600/600/900: flash?) are not identified (2026-12-25: no reader found; the +0x54 object read with +0xB4/+0xB8/+0xBC/+0xC4 in 0x17f9ac is a
   different resource with 32-byte records. Sandbox 2026-12-26: in Moga Woods no large monster's em_status is in memory;
   writing another quest id (1206) over the accepted one (0x821e894, list entry 0x822a4fe) before leaving still loads the
   accepted quest's monsters, so a real Great Jaggi quest has to be accepted at the counter (Lv 2, "Who's the Boss?")); trap
   times after the first capture. Done 2026-12-25: zone names (Kiranico type A and B, closest match, Tri names),
   second hitzone table obj+0x7C, anger table obj+0x94, KO > 100, small monster carves, pictures + part maps
   (tools/monrender.py, em_body). Open: Dire Miralis part names (not on Kiranico), names of the second table for
   monsters not in Tri ("State 2").
2. (solved 2026-12-25, sandbox) Quest field h5c = quest conditions. [0] = the "Conditions" text of the quest screen,
   Quest GMD row 42 + v (0x626a28, shown on the quest pages); the list builder rebuildObjects (0x637274) copies the three
   values to the list entry +0xDE/+0xE0/+0xE2. [1] / [2] = rows of a check table read when a quest is accepted or
   joined (0x636288, 6-byte records {kind, -, u16, u16}: kind 1 value range, 2 byte equal, 3 no armor / talisman);
   its pointer sQuest+8 ([0xc409d0]+8) is null offline, so the record values are not on the cartridge. Pattern:
   [1] = HR + 14, [2] 13 / 14 with max 1 / 2 hunters. Open: where sQuest+8 is filled (online / DLC?).
3. Moga Woods fishing entry 1 (byte +0xED of 0xc42554 == 15: meaning unknown); kinds of the special stages' points.
   2026-12-26: +0xED is the stage number (quest maps 1-14 by table 0xb0856c, village 0x1A; stages < 0x1C pass the
   runtime remap 0xc42588 in 0xa347bc). Moga Woods mode = [0xc3b978]+0x191 == 1 (also makes monster markers follow live,
   0x2fabfc); the sandbox Moga Woods trip reads stage 1. aFreeQuest_vf6 copies the stage from [0xc3b978]+0x161
   (0x13d55c), filled at 0x58e174 from +0x389; which trip gets 15 is still open.
4. (solved 2026-12-25) award 33: the game's list 0xc06cd0 has Thick Skull three times (23 entries, 21 items), shown as 21 items.
6. (solved 2026-12-25) Shops: 0x4D is not a stage but the kind of the NPC talked to (0x5e3e98 reads [obj+0x4C]+0xD5C byte
   +2, the row of GMD lobby/NpcName): 5 Gal with the Goods, 0x32 / 0x59 Guild Store Clerk, 0x4D Granny Go-to (Port
   Tanzia), whose stock rotates; the tab is named after her. Counter +0x6EE2 (block 0x6ECA): written only at
   character creation (initBuffer 0x999478, value from the clock 0x5ab7bc, like the RNG words at 0x56C8); a static scan
   found no other writer and a sandbox write watch at quest start saw none. Open: whether something else rewrites it.
7. (solved 2026-12-26) Hunting Horn note colours: code.bin 0xba5454, 50 rows of 3 colour ids in note order X, A, X+A
   (1 white 2 purple 3 blue 4 red 5 yellow 6 orange 7 green 8 sky); Kiranico no longer used. The song table follows
   at 0xba54ea: 75 songs (tools/hhsongs.py: notes, effect 0xba5616, texts 0xba5804 -> Quest GMD, durations 0xba5662),
   listed on each horn page; heal songs roll the larger heal 1 in 4 (1 in 3 with Horn Maestro, 0x8fd4d0), shown with
   the next text row (the r7 == 1 variant of 0x8e0a30). DLC weapons are not on the cartridge.
8. Canteen: the u16 at meal record +6 (0xE / 0xF / 0xC) has no reader through the known lookups (perhaps a chef animation id). Plain Voucher: makes every ingredient fresh too (0x60e04c), solved 2026-12-25.
9. Skill effects (T.skEff): 2026-12-25 34 Tri values checked at their 3U check sites (constants equal) and the
   elemental resistances / Shakalaka Rally added; then Honed Blade, Stamina Recovery Up/Down, Heat/Cold Cancel, Iron
   Skin, Antiseptic, Tremor Res, Normal/Pierce/Pellet Up, Silver Bullet, Bombardier, Honey Hunter, Charm Chaser, Guts,
   Partbreaker (x1.3), Meat Lover (60 s), Wellness, Dive Enhancer (one check only), Artillery Novice / Expert, Steadiness -2,
   Rock Steady, Bio Master, Dung Bomb Expert, Flame Aura, Horn Maestro (song durations 0xba5662; a songs page could list them).
   Short Breath shown as a likely Oxygen period (103 vs 128 frames).
   Outdoorsman decoded 2026-12-26 (= Fishing Expert + Farsight: 3 catches per spot 0x1d4448, bite wait 0x1e14ac,
   map marker 0x2fac10); Farsight (135) / Nearsight (136) checked at 0x2fac24 / 0x2fac38 (marker follows live; the opposite skips the
   Psychoserum timer 0x3F2). Autotracker (152) found 2026-12-29: 0x34a7d0 asks the tree lookup 0x8fa04c for tree 99 (Psychic); activation 0x98 gives the map flag 4 that a Shakalaka with the Fluffy Mask (mask 5, timer pD5C+0x534 > 0, 0x656ae8) also gives; any other Psychic activation (Detect) gives flag 2, Detect with the timer pD5C+0x14AC > 0 flag 1. BBQ Expert (183) settled 2026-12-29: no effect in MH3U (no armor / decoration / talisman has BBQ points; the spit code 0x92c428 checks only Outdoorsman 0xdb: well-done window -5 / +10 frames; windows 0xc8a478 by spit, shown on the steak pages). Earlier note: 183 BBQ Expert (Double Paralysis found 2026-12-26 at 0x924184, its r1 is set 6 instructions before the call). Also not through the
   tree lookup 0x8fa04c (player, tree) -> activation, whose callers ask only for trees 27, 28, 51, 82, 90, 99, 119 (not Map 124 / BBQ 126). Still only the game's text: the coatings / ammo use skills. Combination rate decoded 2026-12-25 (0x57b23c: Combination +45/+20/-10/-20,
   Felyne Combiner +20/+10, Books of Combos +5..+50, 100 % recipe flags; Combination Pro = highest quantity; +25 / -10 (159)
   unused). Felyne skills (checked by 0xa39cc8, symbol 'isValidJointNo'): 57 effects shown (FS_EFF: Defender, Combiner,
   Heroics, Deflector, Riser Lo, Temper, Kickboxer, Fighter, Blaster, Bombardier, Dungmaster, Hurler, Pyro, Specialist,
   Slugger, Moxie, the five resistances, Lucky Cats, Medic, Black Belt, Supercat, Swimmer, Insomniac, Hornblower,
   Bulldozer, Groomer, Trainer, Escape Artist, Courage, Cool Cat, Foodie,
   Firewalker, Balancer, Carver Hi / Lo, Gatherer, Woodsman, Riser Hi,
   Booster, Acrobat, Strongcat, Supercarver, Lander, Climber, Charisma); Exchanger, Crazy Lucky Cat, Slider, Supplier, Oracle 30 s, Booster 10 min (rate value
   0xca87d8+0x2C = 60, read in the running game in the sandbox 2026-12-25).
   Weakener / Explorer / Gamechanger / Unlucky Cat solved 2026-12-25 with the sandbox (meal = [0xc406c0]+0x7D92, game-level
   check 0x2e827c: Weakener 0x5c1030 level roll, Gamechanger 0x627fd0, Explorer inline 0x63120c, Unlucky 0x9190a4).
   Quest monster level roll (record +7) now applied to the HP ranges, Fisher (0x1e14c4: random bite wait, the default not read)
   (check sites listed by scratch fsites.py: one bl 0xa39cc8 with r1 = skill id); 5 activations still carry the MH3 Tri value (marked in the text); about 85 MH3U-only activations (coatings/ammo use, Antiseptic, Bio Master, Horn Maestro, Outdoorsman, Meat Lover, Dive Enhancer, Honey Hunter, Wellness, Guts, Partbreaker, Shakalaka, Charm Chaser...) show only the game's text. Skill check = 0x8b075c(player, Skill GMD row).

## Best weapons (tools/motions.py)
Done 2026-12-25: MH3U hit tables (32-byte records, Tri's record numbers for GS/SnS/Hammer/Lance/LS/SwAxe; DB, HH,
GL by record), rates, sharpness, Pl_attack_set_sub 0x9009ec constants, anger damage rate. Sandbox run 2026-12-25 (Azahar copy, keyboard-only mapping, gdb breakpoint on 0x9009ec logging record + action
pd5c+0x3E/+0x40, weapon swapped by writing the worn copy at sUserData+0x28 before entering Moga Woods; states in the
sandbox: 01 woods, 02 village, 03 woods exit): DB / HH / GL records labelled by button chain (LABELS in motions.py;
underwater copies get the land label by their identical values). Great Sword (2026-12-26): the charged releases are actions 0x1C, 0x1D, 0x1E, 0x21, 0x23, 0x24, 0x3C, 0x3F (0x919408); land charges 0x1C (X), 0x1D / 0x1E (after other moves, 0x8b5178..0x8b5208, charge level written at 0x8b5128); the element x1.5 is only for 0x21 / 0x23 / 0x24 / 0x3F, requested elsewhere (0x8c0f74, 0x8b6788; probably underwater). Earlier note: the land charges seen are actions 0x1C
(X) and 0x1D (after A), not the x1.5 ones (0x21, 0x23, 0x24, 0x3F, 0x919348) - those were not reached (second presses in
chains did not register; perhaps underwater). Demon Dance (Demon mode X+A) logged too. Open: the other DB/HH/GL records; the Gunlance stayed empty (R+A did not reload), so no shell was logged;
DB demon mode (0x919d74: motion x1.15) and second element (2026-12-29 static: the weapon's two element slots are record +0x0E/+0x0F and +0x10/+0x11, read by uPlayer_getUserParamValue 0x917298 with a blade argument 0 / 1 / -1 = both; Pl_attack_set_sub asks every element field with -1, so a two-element hit gets both element bits (+0x50: fire 0x10, water 0x20, thunder 0x40, ice 0x80, dragon 0x200) but one value +0x54, the later element in that order; the per-blade calls 0x8ec840 / 0x8ec88c only fill the status screen. SOLVED in the sandbox 2026-12-29 with Dichotomy: 0x919d74 (DB) multiplies the element x0.7, then for a dual-element weapon (record +0x15 == 1) keeps ONE element by the blade: attack collider list [hit+8] first u16 == 12 (record +0x15 = 1) -> first slot, else second; mask replaced, value = the later element's (both blades), calcAlpha again, x0.7 again; attack flag 0x200 adds x0.7 before and after (not counted). In Best weapons, motions.py stores the blade); whether the quest defense rate applies to Gunlance shells
(shells done 2026-12-25: 0xc9ea38 / 0xc9ea56, charged, Full Burst, Artillery; 2026-12-26: x0.75 at red / orange sharpness except Wyvern's Fire, 0x9ea5b0, pd5c+0xAF3 = current sharpness level). True attack from the MH3U code
(0x907b24: cap 750, + 0.9, Demondrug +5 / Mega +7, Challenger when enraged, Fortify / Adrenaline / Worrywart read).

## Cha-Cha & Kayamba (tools/chacha.py, tools/maskicons.py)
Solved 2026-12-25: wearer restrictions (0x60d100), Mystery Pot Mask (Head Farmer talk row after "Field of Dreams"),
Unfortunate -> Ultimate (talk at village phase 36 / 38 / 44: 0x5e6750, 0x5e7124), Woo-Hoo (when Kayamba joins,
0x5e252c), element sigils known from the start (new-game block 0x3C), Thief cut, request prerequisites (NPC talk
condition rows 0xb9eacc field 0 and quest-clear events in updateKey).
Solved 2026-12-25 too: Chum-Chum points / levels / effects (0x5dc1d4, 0x5b9714, +40 Attack and Defense at level 4,
Dance join 30/50/70 %), every Ability in numbers (check 0x656b30, stats 0x65cb50, attack 0x66d1c0, hit 0x66afb4),
Mask specials by Mastery (signal jump 0x65e6d4, tables 0xc454fe-0xc45576, Mystery Pot lists 0xb913a0).
+50 Chum-Chum = state 6, a Moga Woods trip carrying a quest id (0x62c434, solved 2026-12-25). Open: Chum-Chum 0xb09bb4 = quarrel chance (shown);
0xb09b9c (50/35/20 %, gathering choice 0x648e68 / 0x6495c0) effect not identified;
Ultimate Mask x2.5 Attack while enraged (solved 2026-12-26: +0x324 = rage, set by 0x651b78 when the anger gauge
+0x314 reaches the mask's size 150 / 75 / 45 (0x66add4), 60 s, 120 s with the Ultimate Mask; sizes on the mask pages); Artillery Mask (0x66d480; mask id 0x11 is checked only in the AI state code 0x66e68c / 0x670508, no number found for
the Health it drains from the partner used as ammo; 2026-12-26: its state byte pd5c+0x561 (reset only for mask 0x11 in uAinpc_resetAiState) is armed at 0x665860
with a delay +0x564 of 300 frames, 600 when the partner is 1000 units away or more, then set to 2 by the special-move code
0x65e734, which starts the launch 0x66ddbc).
