# Jil Bole — Unity Single-Player Game Specification

**Document status:** Implementation blueprint, version 1.0  
**Platform:** Android first; iOS-ready architecture  
**Orientation:** Portrait  
**Mode:** One human player versus a local computer opponent; offline, no account or network required  
**Visual target:** Photorealistic first-person marble play in Sri Lankan and South Indian outdoor spaces  
**Source concepts:** [Original courtyard gameplay](https://chatgpt.com/library?file_id=libfile_207df79d85c881919efe86612074f4e3&account_id=personal), [menus and collection](https://chatgpt.com/library?file_id=libfile_4a51d9d5a9b48191a304b178409cc98b&account_id=personal), [match flow](https://chatgpt.com/library?file_id=libfile_3d09acce32308191a76d43015b34d633&account_id=personal), and [tutorial and supporting screens](https://chatgpt.com/library?file_id=libfile_d4fdd418af8c81918f0e9ae4884d8ae9&account_id=personal).

## 1. Product definition and rules to confirm

The player flicks a larger glass striker marble, the **kayyan**, toward smaller marbles on a marked dirt court. A smaller marble counts when the player's shot sends it fully beyond the far boundary. The player alternates turns with a computer rival. Winning matches grants **in-game coins** used to unlock cosmetic kayyan designs and new outdoor venues. Coins have no real-money value. All game logic runs locally.

The sketch defines the far line and the pull-back shot, but leaves several traditional rule details open. The following **prototype rules** make the game executable. Keep them in a `RuleSet` asset so later corrections do not require rewriting physics or UI:

| Rule | Prototype value | Implementation detail |
| --- | --- | --- |
| Court | Flat 3.6 m wide × 5.4 m deep | World X is width; Z points from shooter to far line. Outer side lines are visual and physical bounds. |
| Far scoring line | Z = 4.6 m | A target scores only when its entire sphere clears the line, i.e. center Z > line Z + radius + 0.01 m. |
| Shooter zone | Z = 0.45–1.05 m | Striker starts at a fixed shot origin; camera and hand may sway without moving the authoritative origin. |
| Target marbles | Five per round, 26–32 mm diameter | Positions are seeded and legal, with at least 2 diameters of separation. |
| Kayyan | 38–42 mm diameter | Decorative skins must share the same mass, collider, friction and allowed impulse in competitive play. |
| Turns | Player then AI, alternating | A legal shot ends when all moving balls settle or a safety timeout occurs. No extra turn on score in v1. |
| Round | Ends when all targets score or both sides have shot 5 times | Targets removed after they cross; each player gets at most five shots. |
| Match | Best of three rounds | Round winner has more scored targets; tied round is replayed with a fresh target layout. First to win two rounds wins match. |
| Player shot | Drag backward to set power; horizontal drag steers | Release commits shot. Cancel by returning inside dead zone before release. No mid-flight control. |
| AI shot | Same legal striker origin, impulse limits and physics | AI chooses aim/power and simulates using the same rigidbody rules. |
| Out of bounds | Striker resets next turn; target crossing side lines does not score | Targets that leave side bounds are reset to their last legal position at rest, with a no-score indicator. |
| Reward | Win +150 coins; loss +40; draw impossible under replay rule | Award once after final match result, never per UI animation or app resume. Practice earns 0. |
| Unlocks | Red 500; emerald 750; amber 1,000; silver 1,250; obsidian achievement-locked | Blue starter is owned. Venue unlocks: courtyard free, banyan square 500, coastal lane 1,000. |

**Important design decision:** The earlier concept art shows “Power” and “Control” bars on the shop detail. In v1 these describe *feel and visual identity only* and must not change competitive shot physics. If mechanical variants are desired later, they require explicit balance rules and AI parity. The “Local Duel” label in the image suggests another person; for this offline release rename it **Computer Duel** throughout. “Quick Match” chooses an unlocked venue and AI difficulty automatically. “Practice” has no opponent.

## 2. Complete screen inventory and navigation

Use responsive Unity UI with a portrait safe-area root. Artboards depict intent, not final pixel positions. Maintain the pictured charcoal translucent panels, warm gold outlines, green primary buttons, earthy courtyard palette, rounded ornaments, and photographic marble rendering. Do not copy baked text from the concept images into the Unity scene: recreate all UI as live text and controls.

| ID | Screen/state | Required content and actions | Destination |
| --- | --- | --- | --- |
| S00 | First-run loading | Brand mark, background load progress, save migration check, audio initialization | S01 tutorial on first launch; S02 home thereafter |
| S01 | How to Play | Three steps: Aim, Pull Back, Release; playable gesture sample; scoring line explanation; Got It | S02 home or direct practice if launched from match |
| S02 | Home | JIL BOLE brand, hero blue kayyan, player badge, coin balance, Play, Shop, Collection, Settings | S03, S05, S06, S13 |
| S03 | Play Modes | Quick Match, Computer Duel, Practice cards; explain AI and reward eligibility | S04 for duel or practice; quick match may proceed to S07 after auto venue selection |
| S04 | Playgrounds | Courtyard, Banyan Square, Coastal Lane image cards; ownership, lock and price, selected state | S07 on owned venue; S05 on locked venue purchase sheet |
| S05 | Shop | Category tabs Kayyan / Playgrounds; wallet, item preview, price, Unlock, owned/equipped states, insufficient coins feedback | S06 or S04 on successful unlock; previous page on Back |
| S06 | Kayyan Collection | Six collectible marbles, selected check, prices or lock reasons, preview, Equip | Previous page; selected skin shown in S07 |
| S07 | Match pre-round | Venue establishing view, rival name and difficulty, round number, score, brief “Your turn” prompt | S08 |
| S08 | Aim / power | First-person hand and kayyan, target marbles, far scoring line, aim guide, pull-back power meter, current round and score, pause | S09 on valid release; S12 on pause |
| S09 | Shot in motion | Hand retracts, striker and targets move, collision effects, line crossing and +1 feedback, UI controls disabled | S10 if AI turn; S08 if player turn; S11 if match ends |
| S10 | Opponent turn | Camera behind the computer rival's hand in the **same shooter zone**, “Ravi is aiming,” shared physics and score feedback | S08 or S11 after shot settles |
| S11 | Match result | Win or loss, final round score, coins earned, Next Match/Play Again, Home, Collection | S14 reward detail or S02/S07 |
| S12 | Pause | Dimmed live match, Resume, Restart, Sound, Music, Quit Match | S08/S10, restarted S07, or S02 |
| S13 | Settings | Music/sound sliders, vibration toggle, graphics preset, tutorial replay, reset progress confirmation, credits | S02 |
| S14 | Reward / progression | Match completed, earned coins, new wallet total, next affordable kayyan or venue, Collection, Play Again | S06, S04 or S07 |
| S15 | Purchase confirmation | Item, price, wallet before/after, Confirm/Cancel; insufficient funds panel | Returns to S05/S06/S04 |

S00, S13, and S15 are necessary functional screens beyond the 12 illustrated concepts. Add a loss variant of S11 and a tied-round banner within S07; these reuse the same layouts. The first-run tutorial must explain that the **target**, not the striker alone, must completely cross the far line.

### Navigation rules

- Back on the home screen invokes a leave-game confirmation on Android; iOS simply remains at home.
- Back in a match opens Pause; the paused screen does not let gameplay advance.
- Restart abandons that match with no coin award, reseeds target positions, and shows a confirmation.
- Quit abandons the match with no coin award. Results already committed remain committed.
- Shop, collection, and venue screens retain the origin route so Back returns to the correct page.
- A purchase updates the wallet, item ownership and UI atomically, then saves before showing success. The wallet `+` icon opens an **Earn Coins** explanation of duel rewards, not a cash purchase screen.
- The reward panel is informational; closing it must never award coins a second time.

## 3. Exact match state machine

`Boot → Tutorial/Home → Mode/Venue → MatchSetup → RoundIntro → PlayerAiming → ShotResolving → AIThinking → AIShotResolving → RoundResult → [next RoundIntro | MatchResult] → RewardCommit → Results/Rewards → Home/NextMatch`.

Practice uses `MatchSetup → PlayerAiming → ShotResolving → PlayerAiming` with Reset, Undo last placement only before shot release, and Home. It cannot enter reward commit. Every transition is triggered by a single game event. Button taps and physics callbacks request transitions through `MatchController`; they do not mutate score or coins directly.

At the start of a round, spawn five targets in deterministic legal positions from a stored random seed. Persist the seed, current round and state at safe boundaries. A shot is considered settled when all active rigidbodies remain below 0.025 m/s linear and 0.15 rad/s angular speed for 0.45 s; force settlement after 8 s as a recovery path. Freeze input and score each target at most once. Animate scored targets fading out only after the scoring event is recorded. If target crosses the line briefly and rolls back, score on **complete crossing**, because the v1 rule treats the crossing as an immediate successful knock-out. Display a small line-cross effect and play a distinct glass chime.

Round score is target marbles knocked out by each side, not cumulative shot count. A target belongs to the side whose active shot caused its first legal crossing. Targets that another ball subsequently hits still belong to the active shooter. The match HUD shows rounds won prominently and current round target score in a secondary line; avoid ambiguous “2–1” labels.

## 4. Touch aiming and shot physics

### Gesture mapping

1. Touch down within the lower play area or on the kayyan gesture zone. Capture pointer ID; ignore extra touches except Pause.
2. While dragging, compute `drag = initialScreenPoint - currentScreenPoint` in screen pixels, normalized by the shorter safe-area dimension. Downward pull increases power; horizontal movement changes yaw. Clamp aim yaw to ±35° and power to 0–1. Apply a 0.035 normalized dead zone.
3. Render a projected low-cost ballistic/rolling guide on ground using the **same impulse mapping** as actual release. Show up to the first predicted contact, then a short translucent continuation; do not imply an exact post-collision path.
4. On release, require minimum power 0.08, else cancel. Play the finger flick and hand retreat animation. Apply one horizontal impulse to the striker rigidbody at the shot origin. Lock the gesture until next turn.
5. Screen-to-world direction derives from camera heading plus yaw. Use a camera anchor so the same drag means the same intended direction on all aspect ratios. Expose sensitivity and direction inversion as tunable settings if testing indicates a need.

Initial tuning: kayyan mass 0.05 kg; target mass 0.025 kg; impulse 0.10–0.55 N·s; Rigidbody continuous collision detection for moving marbles; fixed timestep 0.02 s; sphere colliders with measured radii; physically based material for glass and a separately tuned physics material for dirt contact. These are **starting values**, not guaranteed real-world constants. Tune on actual phones until a mid-power direct hit reliably moves one target across a plausible distance. Apply a small velocity cap, 6 m/s, to avoid tunneling. Zero scripted forces after release. Prefer friction and damping from physics settings over hand-authored position lerps. Never set a moving rigidbody's transform each frame.

### Collision and scoring geometry

Use invisible line plane / trigger for candidate detection, then the full-sphere crossing test in authoritative world coordinates. Side edges have colliders and reset logic as specified. The far side should remain visible and unblocked so scored targets can roll across before they fade. Use per-shot target IDs in a `HashSet` to suppress repeat triggers. Handle simultaneous crossings in deterministic sorted order. Do not reward a target already scored in an earlier shot. Collision sound intensity depends on relative speed with a cooldown to avoid rapid audio spam.

### Camera and hand

The camera is low and slightly behind the striker, showing the lower portion of the right hand, the marble cluster, and the far line in the same frame. Use an animated skinned hand or a well-rigged first-person mesh; the hand is **presentation only** and never blocks marble physics. Support skin tone variants in settings if desired. During opponent turns, cut to a safe cinematic view that still explains whose shot is occurring, then return to the fixed player aim anchor. Keep camera transitions short and prevent any aim input while moving.

## 5. Computer opponent

The AI is local and deterministic per match seed. Both competitors shoot toward the **same far boundary from the same near shooter zone** on alternating turns; the computer's hand and camera appear in that zone for its turn. It may inspect target positions and collision geometry but must obey the same available impulse range, starting location, turn count and settlement rules as the player. No hidden score manipulation.

1. Evaluate available target marbles; prioritize a near-line target, then clusters where a single collision may move multiple targets.
2. Generate candidate yaw/power pairs around a direct target aim, including a few bank or glancing hits. Perform inexpensive prediction in an isolated `PhysicsScene` or use a bounded analytic estimate for v1. Never disturb the live scene during evaluation.
3. Score candidates by expected legal crossings, target distance moved toward the far line, and excessive side-line risk. Choose among top candidates with a seeded difficulty-dependent error.
4. Wait 0.5–1.5 s with visible aim feedback, then animate the opponent and submit the chosen shot through the same `ShotService` as the player.
5. Easy: larger angular/power noise, fewer candidates. Normal: moderate noise/candidates. Hard: lower noise/more candidates. Keep an exposed, capped probability of imperfect play so it feels human. Default Quick Match is Normal.

On an impossible or timed-out search, take a legal fallback direct shot. Record candidate choice and random seed in development logs. The AI must still work when only one target remains or a target is near a side edge.

## 6. Coins, unlocks, and save data

Coins are earned only from completed duels. Default wallet starts at 0; the starter blue kayyan and Village Courtyard are free. A player with no coins can always enter a free match. Purchased items remain owned across restarts. Shop prices and reward values are data assets, not hard-coded UI strings. The store is **virtual-currency only** in v1; no ads, payments, login, cloud save, or multiplayer are required.

Save schema `SaveDataV1`: `schemaVersion`, `wallet`, `ownedKayyanIds`, `equippedKayyanId`, `ownedVenueIds`, `selectedVenueId`, `tutorialComplete`, `settings`, `completedMatchIds`, `stats` (wins, losses, shots, scored targets), and `pendingMatchCheckpoint`. Generate a unique local match ID at setup. On match result, record ID and reward in one transaction-like save operation; if the ID is already completed, never grant again. Write to a temporary file and atomically replace the prior save; maintain one backup and validate loaded values and catalog IDs. Add a versioned migration path. A corrupt save should restore backup or start a fresh profile after informing the player; never silently invent coins.

If the app closes during a match, resume at the start of the current turn with recorded scores and target positions when a valid checkpoint exists. If this proves too fragile for v1, explicitly abandon the interrupted match with no reward and return Home; choose one policy before implementation. Recommended policy is **turn-start checkpoint resume**, with physics velocities zeroed and no in-flight recovery. Save only at turn boundaries and purchase/result commits, not every frame.

## 7. Art and audiovisual specification

### Visual style and assets

- **Village Courtyard:** packed reddish dirt, faded chalk lines, veranda with clay-tile roof, boundary wall, bicycle, potted flowers, coconut palms; warm late afternoon.
- **Banyan Square:** large shade tree, stone edging, lively but distant local architecture and foliage; readable court under dappled light.
- **Coastal Lane:** sandier compacted earth, modest house, palms and sea in the distance; keep court friction identical to preserve balance unless RuleSet explicitly differs.
- **Marbles:** physically modeled spheres with believable transparent glass, colored internal swirls, reflection probes/environment maps, contact shadows, and material variants. Six kayyan appearances plus distinct small target colors. No emissive glow that makes them look like magical balls; shop highlights may add restrained accent light.
- **UI:** custom logo; charcoal brown translucent plates, thin gold trim, green primary action, red destructive action, white/gold high-contrast type; consistent icon family. Use live TextMeshPro labels, localized-ready string IDs, and 9-sliced UI panels.
- **Opponent:** one grounded local character for v1, represented by portrait and a short in-world crouch/hand shot animation. His name can be Ravi; no claim of online human play.
- **Effects:** tiny collision sparkle, dust puff, chalk crossing cue, subtle score pop, light result confetti. Turn off expensive particles on low quality setting.

### Audio and haptics

Separate mixer groups for Music, Ambience, SFX and UI. Record or source several crisp glass contacts with slight pitch/volume variation, dirt roll, flick, crossing chime, coin award, button taps, match win/loss, birds and distant local ambience. Music should be light and unobtrusive. Persist sound/music settings. Use short haptic feedback for touch start, release, scored target and win, respecting device and user settings. Keep all assets licensed for distribution and track credits in an asset register.

### Performance and accessibility

Target stable 60 fps on a representative mid-range Android device; offer 30 fps battery preset. Render resolution scale and shadows are adjustable via Low/Medium/High presets. Keep marble details while reducing background foliage, shadow distance and post-processing on Low. Aim for portrait 20:9 and 16:9 phones, account for display cutouts, and verify minimum 44×44 pt-equivalent controls. Keep crucial target/line cues visible without relying on marble color alone. Offer high contrast aim guide, text scale where layout permits, reduced motion, and independent music/SFX controls. Allow pause and resume with Android lifecycle events.

## 8. Unity implementation structure

Use a supported Unity LTS editor installed on the development machine, Universal Render Pipeline, Input System touch actions, TextMeshPro, Addressables only if asset count warrants it. Avoid pinning package versions until the project editor is selected. Keep gameplay logic independent of UI and art. A suggested structure:

```text
Assets/_JilBole/
  Art/{Characters,Environment,Marbles,UI,VFX}
  Audio/{Music,SFX,Ambience,Mixers}
  Materials/{Glass,Dirt,Physics}
  Prefabs/{Gameplay,UI,Venues}
  Scenes/{Boot,FrontEnd,Match}
  ScriptableObjects/{Catalog,Rules,AI,Venues}
  Scripts/
    Core/{GameBootstrap,StateMachine,EventBus}
    Gameplay/{MatchController,RoundController,TurnController,ShotService,ScoringService,MarbleActor,AimController}
    AI/{ComputerOpponent,CandidateEvaluator}
    Economy/{WalletService,UnlockService,CatalogService}
    Persistence/{SaveService,SaveData,Migrations}
    UI/{ScreenRouter,HUD,Shop,Collection,Tutorial,Settings}
    Presentation/{CameraDirector,HandAnimator,AudioDirector,VfxDirector}
  Tests/{EditMode,PlayMode}
```

`RuleSet`, `KayyanDefinition`, `VenueDefinition`, and `AIDifficultyDefinition` are ScriptableObjects with stable string IDs. `MatchController` owns the state machine; `ShotService` validates and applies an impulse once; `ScoringService` owns boundary results; `WalletService` owns coin balance; `SaveService` is the only disk writer. UI subscribes to read-only state and dispatches commands. Use object pooling for marbles, score pops and dust. Mark physics layers for Court, Marble, HandVisual, Trigger, and Environment; the hand visual cannot collide with marbles. Separate near-field hand and world rendering only if one-camera clipping cannot be solved cleanly.

### Scene boundaries

- **Boot:** service initialization, save validation/migration, quality selection, loading and first-run route.
- **FrontEnd:** menu backgrounds, screen canvases, collection previews and settings.
- **Match:** chosen venue, court, real physics actors, AI presentation, camera, HUD and pause/result overlays.

Use additive loading or a single Match scene with venue prefabs. The environment may change, but court scale, line and gameplay coordinates remain standard. All gameplay must work with placeholder art before final visuals are imported.

## 9. Build sequence and deliverables

| Phase | Implementation | Exit demonstration |
| --- | --- | --- |
| 1. Rules prototype | Court, real rigidbody marbles, pull-back input, line scoring, player turn | One target crosses and scores exactly once on an Android touch device |
| 2. Complete duel | AI shots, alternating turns, round/match logic, pause and restart | Three-round match can be won or lost without softlock |
| 3. Economy and persistence | Rewards, wallet, collection, shop, purchase guard, save/resume | Win, unlock, equip, restart app and retain correct state |
| 4. Full screen flow | All S00–S15 screens, tutorial, venue selection, loss/result variants | Every button leads somewhere valid; back paths and overlays behave correctly |
| 5. Visual and audio pass | Three venue scenes, materials, hand/opponent, UI polish, sound, VFX | Playable build resembles concept sheets in motion |
| 6. Device release candidate | Profiling, accessibility, lifecycle, save corruption and build validation | Signed Android test build and project source with setup instructions |

Deliver Unity source project, all editable UI prefabs and source art, asset/license register, Android test build, setup/build README, rule and economy tuning table, and a short gameplay recording. iOS build is a later deliverable when signing and device testing are available. Do not present generated concept sheets as literal in-game captures; build the scenes and UI as real assets.

## 10. Acceptance checklist

### Gameplay

- [ ] The player sees the hand, kayyan, all active targets and far boundary in one coherent first-person view.
- [ ] Pull-back drag previews direction/power; release makes one real physics shot; canceled drag makes none.
- [ ] A target counts exactly once when fully across the far line. Side exits and striker-only crossings do not score.
- [ ] Player and AI alternate legal shots; easy/normal/hard vary quality without different physics limits.
- [ ] All-five-cleared, shot-limit, tied-round replay, win and loss paths end cleanly.
- [ ] Pause freezes simulation, inputs and timers; resume restores the exact turn.

### UI and economy

- [ ] All S00–S15 screens and required variants are navigable at common portrait aspect ratios.
- [ ] HUD clearly distinguishes current target score from rounds won and identifies the active shooter.
- [ ] Home, modes, venue, tutorial, shop, collection, settings, result, and reward screens match the shared visual language.
- [ ] Win grants 150 coins once; loss grants 40 once; practice/restart/quit grant zero.
- [ ] A purchase cannot make the balance negative; unlock and equip persist after force-close and relaunch.
- [ ] Locked venue/item, insufficient balance and duplicate match completion show correct feedback.

### Quality

- [ ] No missing materials, placeholder text, unlicensed assets, clipping hand, unreadable HUD or invisible marbles.
- [ ] Mid-range Android target maintains stable performance in all three venues with chosen preset.
- [ ] Android back, app suspend/resume, incoming call, screen cutouts and low-memory restart have defined behavior.
- [ ] SFX/music/haptics controls persist; aim and scoring cues are understandable without audio.
- [ ] Test a direct hit, near-line hit, glancing hit, multi-target collision, side exit, very weak drag, maximal drag, simultaneous crossing, interrupted shot and save recovery.

## 11. Scope boundaries and open decisions

The first release is **offline player versus computer**. It has no matchmaking, online account, leaderboard, chat, real cash rewards, paid coins or advertising. The coin icon and wallet refer solely to in-game currency. More venues, character choices, ranked progression and online play can be planned after the core loop is fun and stable.

Before final balancing, validate these choices with players familiar with the local game: exact traditional scoring when a marble crosses the line; whether side exits reset or become forfeits; number and arrangement of targets; whether a successful shot grants another turn; the length of a match; and the correct local spelling/pronunciation of “Jil Bole” and “Kayyan.” These items are configurable in `RuleSet` and text resources. The build can proceed using the explicit prototype rules above while this feedback is gathered.

