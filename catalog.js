const configs = [
  {
    "id": "apollo",
    "name": "Apollo",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/apollo.yml",
    "target": "plugins/Actions/actions/",
    "info": "Defeat an undead mob for a 5% chance to recover three hearts. The heal has a 20-second cooldown.",
    "code": "# Ancient Blessings | Apollo\nenabled: true\n\neffects:\n  - triggers:\n      - kill\n    filters:\n      entities:\n        - zombie\n        - zombie_villager\n        - husk\n        - drowned\n        - zombified_piglin\n        - zoglin\n        - skeleton\n        - stray\n        - bogged\n        - wither_skeleton\n        - phantom\n        - wither\n        - skeleton_horse\n        - zombie_horse\n    args:\n      chance: 5\n      cooldown: 20\n      send_cooldown_message: false\n    effects:\n      - id: give_health\n        args:\n          amount: 6\n      - id: spawn_particle\n        args:\n          particle: wax_on\n          amount: 24\n      - id: play_sound\n        args:\n          sound: BLOCK_AMETHYST_BLOCK_CHIME\n          pitch: 1.4\n          volume: 0.9\n      - id: send_message\n        args:\n          message: \"&6&l☀ APOLLO &8» &eSunlight restores your health!\"\n          action_bar: true\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "gaia",
    "name": "Gaia",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/gaia.yml",
    "target": "plugins/Actions/actions/",
    "info": "Harvest a mature crop for a 5% chance to earn bonus produce and $5–$25. Requires Vault and an economy provider.",
    "code": "# Actions Premium | Blessing of Gaia\nenabled: true\n\neffects:\n  - triggers:\n      - mine_block\n    filters:\n      fully_grown: true\n      blocks:\n        - wheat\n        - carrots\n        - potatoes\n        - beetroots\n        - nether_wart\n        - cocoa\n    args:\n      chance: 5\n      cooldown: 20\n      send_cooldown_message: false\n    effects:\n      - id: give_money\n        args:\n          amount: \"5 + floor(rand(21))\"\n      - id: drop_item\n        filters:\n          blocks:\n            - wheat\n        args:\n          item: wheat\n      - id: drop_item\n        filters:\n          blocks:\n            - carrots\n        args:\n          item: carrot\n      - id: drop_item\n        filters:\n          blocks:\n            - potatoes\n        args:\n          item: potato\n      - id: drop_item\n        filters:\n          blocks:\n            - beetroots\n        args:\n          item: beetroot\n      - id: drop_item\n        filters:\n          blocks:\n            - nether_wart\n        args:\n          item: nether_wart\n      - id: drop_item\n        filters:\n          blocks:\n            - cocoa\n        args:\n          item: cocoa_beans\n      - id: send_message\n        args:\n          message: \"&a&l✦ GAIA &8» &fExtra harvest &a+ &6coin bonus!\"\n          action_bar: true\n      - id: spawn_particle\n        args:\n          particle: happy_villager\n          amount: 18\n      - id: play_sound\n        args:\n          sound: ITEM_BONE_MEAL_USE\n          pitch: 1.25\n          volume: 0.8\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "hades",
    "name": "Hades",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/hades.yml",
    "target": "plugins/Actions/actions/",
    "info": "Defeat a mob for a 4% chance to recover two hearts. The heal has a 15-second cooldown.",
    "code": "# Ancient Blessings | Hades\nenabled: true\n\neffects:\n  - triggers:\n      - kill\n    filters:\n      not_entities:\n        - player\n        - armor_stand\n    args:\n      chance: 4\n      cooldown: 15\n      send_cooldown_message: false\n    effects:\n      - id: give_health\n        args:\n          amount: 4\n      - id: spawn_particle\n        args:\n          particle: soul\n          amount: 12\n      - id: play_sound\n        args:\n          sound: BLOCK_SOUL_SAND_BREAK\n          pitch: 0.8\n          volume: 0.9\n      - id: send_message\n        args:\n          message: \"&5&l☠ HADES &8» &dYou absorbed a soul!\"\n          action_bar: true\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "hermes",
    "name": "Hermes",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/hermes.yml",
    "target": "plugins/Actions/actions/",
    "info": "Taking fall damage has a 10% chance to cancel the damage and grant Speed II for five seconds. The effect has a 30-second cooldown.",
    "code": "# Ancient Blessings | Hermes\nenabled: true\n\neffects:\n  - triggers:\n      - fall_damage\n    args:\n      chance: 10\n      cooldown: 30\n      send_cooldown_message: false\n    effects:\n      - id: cancel_event\n      - id: potion_effect\n        args:\n          effect: speed\n          level: 2\n          duration: 100\n          apply_to_player: true\n      - id: spawn_particle\n        args:\n          particle: cloud\n          amount: 12\n      - id: play_sound\n        args:\n          sound: ENTITY_BAT_TAKEOFF\n          pitch: 1.4\n          volume: 0.7\n      - id: send_message\n        args:\n          message: \"&b&l✦ HERMES &8» &fA gust breaks your fall! &bSpeed II &7(5s)\"\n          action_bar: true\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "midas",
    "name": "Midas",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/midas.yml",
    "target": "plugins/Actions/actions/",
    "info": "Mine natural ore for a 3% chance to earn $10–$50. Payouts have a 30-second cooldown and require Vault and an economy provider.",
    "code": "# Actions Premium | Blessing of Midas\nenabled: true\n\neffects:\n  - triggers:\n      - mine_block\n    filters:\n      player_placed: false\n      blocks:\n        - coal_ore\n        - deepslate_coal_ore\n        - iron_ore\n        - deepslate_iron_ore\n        - copper_ore\n        - deepslate_copper_ore\n        - gold_ore\n        - deepslate_gold_ore\n        - redstone_ore\n        - deepslate_redstone_ore\n        - lapis_ore\n        - deepslate_lapis_ore\n        - diamond_ore\n        - deepslate_diamond_ore\n        - emerald_ore\n        - deepslate_emerald_ore\n        - nether_gold_ore\n        - nether_quartz_ore\n        - ancient_debris\n    args:\n      chance: 3\n      cooldown: 30\n      send_cooldown_message: false\n    effects:\n      - id: give_money\n        args:\n          amount: \"10 + floor(rand(41))\"\n      - id: send_message\n        args:\n          message: \"&6&l✦ MIDAS &8» &eYou found a gold bonus!\"\n          action_bar: true\n      - id: spawn_particle\n        args:\n          particle: wax_on\n          amount: 18\n      - id: play_sound\n        args:\n          sound: ENTITY_EXPERIENCE_ORB_PICKUP\n          pitch: 1.25\n          volume: 0.8\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "nyx",
    "name": "Nyx",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/nyx.yml",
    "target": "plugins/Actions/actions/",
    "info": "Defeat a mob at night for a 3% chance to become invisible for ten seconds. The effect has a 30-second cooldown.",
    "code": "# Ancient Blessings | Nyx\nenabled: true\n\neffects:\n  - triggers:\n      - kill\n    filters:\n      not_entities:\n        - player\n        - armor_stand\n    args:\n      chance: 3\n      cooldown: 30\n      send_cooldown_message: false\n    effects:\n      - id: potion_effect\n        args:\n          effect: invisibility\n          level: 1\n          duration: 200\n          apply_to_player: true\n          particles: false\n          icon: true\n      - id: spawn_particle\n        args:\n          particle: portal\n          amount: 24\n      - id: play_sound\n        args:\n          sound: ENTITY_ENDERMAN_TELEPORT\n          pitch: 0.8\n          volume: 0.5\n      - id: send_message\n        args:\n          message: \"&5&l☽ NYX &8» &dYou fade into the night for 10 seconds.\"\n          action_bar: true\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n  - id: is_night\n"
  },
  {
    "id": "phoenix",
    "name": "Phoenix",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/phoenix.yml",
    "target": "plugins/Actions/actions/",
    "info": "Taking a hit at two hearts or less has a 5% chance to heal you and grant fire resistance. The rescue has a five-minute cooldown.",
    "code": "# Ancient Blessings | Phoenix\n# Checks health BEFORE the hit. 4 health points = 2 hearts.\nenabled: true\n\neffects:\n  - triggers:\n      - take_damage\n      - take_entity_damage\n    conditions:\n      - id: below_health\n        args:\n          health: 4\n    args:\n      chance: 5\n      cooldown: 300\n      send_cooldown_message: false\n    effects:\n      - id: cancel_event\n      - id: give_health\n        args:\n          amount: 8\n      - id: potion_effect\n        args:\n          effect: regeneration\n          level: 2\n          duration: 100\n          apply_to_player: true\n      - id: potion_effect\n        args:\n          effect: fire_resistance\n          level: 1\n          duration: 300\n          apply_to_player: true\n      - id: play_sound\n        args:\n          sound: ITEM_TOTEM_USE\n          pitch: 1.2\n          volume: 0.8\n      - id: send_message\n        args:\n          message: \"&6&l✦ PHOENIX &8» &eYou rise from the ashes!\"\n          action_bar: true\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "poseidon",
    "name": "Poseidon",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/poseidon.yml",
    "target": "plugins/Actions/actions/",
    "info": "Catch a fish for a 1% chance to reel in bonus treasure, including a nautilus shell or Heart of the Sea. The effect has a 30-second cooldown.",
    "code": "# Ancient Blessings | Poseidon\n# The treasure weights apply only after the 1% roll succeeds.\nenabled: true\n\neffects:\n  - triggers:\n      - catch_fish\n    args:\n      chance: 1\n      cooldown: 30\n      send_cooldown_message: false\n    effects:\n      - id: give_weighted_random_item\n        args:\n          items:\n            - weight: 55\n              items: [nautilus_shell]\n            - weight: 30\n              items: [emerald]\n            - weight: 12\n              items: [diamond]\n            - weight: 3\n              items: [heart_of_the_sea]\n      - id: send_message\n        args:\n          message: \"&b&l✦ POSEIDON &8» &fYou reeled in extra treasure!\"\n          action_bar: true\n      - id: spawn_particle\n        args:\n          particle: splash\n          amount: 24\n      - id: play_sound\n        args:\n          sound: BLOCK_CONDUIT_ACTIVATE\n          pitch: 1.3\n          volume: 0.75\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "thor",
    "name": "Thor",
    "group": "Ancient Blessings",
    "path": "Actions/Ancient-Blessings/thor.yml",
    "target": "plugins/Actions/actions/",
    "info": "Melee hits against mobs have a 2% chance to call down lightning and add six damage. The effect has a 15-second cooldown.",
    "code": "# Ancient Blessings | Thor\nenabled: true\n\neffects:\n  - triggers:\n      - melee_attack\n    filters:\n      not_entities:\n        - player\n        - armor_stand\n    args:\n      chance: 2\n      cooldown: 15\n      send_cooldown_message: false\n    effects:\n      # Visual lightning only. Add damage to the original hit.\n      - id: smite\n        args:\n          damage: 0\n      - id: add_damage\n        args:\n          damage: 6\n      - id: spawn_particle\n        args:\n          particle: electric_spark\n          amount: 25\n      - id: send_message\n        args:\n          message: \"&e&l⚡ THOR &8» &bThunder surges through your strike!\"\n          action_bar: true\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "bloodlust",
    "name": "Bloodlust",
    "group": "Combat Mechanics",
    "path": "Actions/Combat-Mechanics/bloodlust.yml",
    "target": "plugins/Actions/actions/",
    "info": "Defeat mobs within 15 seconds of each other to build a kill streak. Each stack adds 5% damage, up to 30%.",
    "code": "# Bloodlust | Actions Premium\n# Private per-player counters. One timer, refreshed even at maximum streak.\nenabled: true\neffects:\n  - triggers:\n      - kill\n    conditions:\n      - id: in_gamemode\n        args:\n          gamemode: SURVIVAL\n    filters:\n      not_entities: [player, armor_stand]\n    effects:\n      - id: set_points\n        args:\n          type: bl_streak\n          amount: \"min(6, %libreforge_points_bl_streak% + 1)\"\n      - id: set_points\n        args:\n          type: bl_bonus\n          amount: \"5 * %libreforge_points_bl_streak%\"\n      - id: set_points\n        args:\n          type: bl_time\n          amount: 15\n      - id: spawn_particle\n        args:\n          particle: \"dust:cc1122:2\"\n          amount: 20\n      - id: play_sound\n        args:\n          sound: ENTITY_PLAYER_ATTACK_STRONG\n          volume: 0.7\n          pitch: \"0.7 + 0.15 * %libreforge_points_bl_streak%\"\n      - id: send_message\n        args:\n          action_bar: true\n          message: \"&4&lBLOODLUST &8┃ &fStreak %libreforge_points_bl_streak% &8┃ &c+%libreforge_points_bl_bonus%% Damage &8┃ &e15s\"\n\n  - id: damage_multiplier\n    triggers: [melee_attack, bow_attack, trident_attack]\n    conditions:\n      - id: in_gamemode\n        args:\n          gamemode: SURVIVAL\n      - id: above_points\n        args:\n          type: bl_time\n          amount: 1\n    filters:\n      not_entities: [player, armor_stand]\n    args:\n      multiplier: \"1 + %libreforge_points_bl_bonus% / 100\"\n\n  # The timer keeps running even if the player switches game modes.\n  - triggers: [static_20]\n    conditions:\n      - id: above_points\n        args:\n          type: bl_time\n          amount: 1\n    effects:\n      - id: set_points\n        args:\n          type: bl_time\n          amount: \"max(0, %libreforge_points_bl_time% - 1)\"\n      - id: send_message\n        conditions:\n          - id: above_points\n            args:\n              type: bl_time\n              amount: 1\n          - id: in_gamemode\n            args:\n              gamemode: SURVIVAL\n        args:\n          action_bar: true\n          message: \"&4&lBLOODLUST &8┃ &fStreak %libreforge_points_bl_streak% &8┃ &c+%libreforge_points_bl_bonus%% Damage &8┃ &e%libreforge_points_bl_time%s\"\n      - id: set_points\n        conditions:\n          - id: points_equal\n            args:\n              type: bl_time\n              amount: 0\n        args:\n          type: bl_streak\n          amount: 0\n      - id: set_points\n        conditions:\n          - id: points_equal\n            args:\n              type: bl_time\n              amount: 0\n        args:\n          type: bl_bonus\n          amount: 0\n\n  # Clear saved counters on reconnect and death.\n  - triggers: [death, join]\n    effects:\n      - id: set_points\n        args:\n          type: bl_time\n          amount: 0\n      - id: set_points\n        args:\n          type: bl_streak\n          amount: 0\n      - id: set_points\n        args:\n          type: bl_bonus\n          amount: 0\nconditions: []\n"
  },
  {
    "id": "combo",
    "name": "Combo",
    "group": "Combat Mechanics",
    "path": "Actions/Combat-Mechanics/combo.yml",
    "target": "plugins/Actions/actions/",
    "info": "Land consecutive melee hits to build a combo. Each hit after the first adds 5% damage, up to 25%.",
    "code": "# Combo | The first hit starts the chain. Each follow-up adds 5%.\nenabled: true\neffects:\n  - triggers: [melee_attack]\n    filters:\n      not_entities: [player, armor_stand]\n    conditions:\n      - id: in_gamemode\n        args:\n          gamemode: SURVIVAL\n    effects:\n      - id: set_points\n        args:\n          type: combo_hits\n          amount: \"min(6, %libreforge_points_combo_hits% + 1)\"\n      - id: set_points\n        args:\n          type: combo_window\n          amount: 15\n      - id: set_points\n        args:\n          type: combo_bonus\n          amount: \"5 * (%libreforge_points_combo_hits% - 1)\"\n      - id: damage_multiplier\n        args:\n          multiplier: \"1 + %libreforge_points_combo_bonus% / 100\"\n      - id: send_message\n        args:\n          action_bar: true\n          message: \"&6&lCOMBO &8┃ &f%libreforge_points_combo_hits%/6 &8┃ &e+%libreforge_points_combo_bonus%% damage\"\n      - id: play_sound\n        args:\n          sound: BLOCK_NOTE_BLOCK_PLING\n          volume: 0.35\n          pitch: \"0.6 + 0.2 * %libreforge_points_combo_hits%\"\n      - id: spawn_particle\n        args:\n          particle: crit\n          amount: 8\n\n  # 15 intervals of 4 ticks each, approximately 3 seconds.\n  - triggers: [static_4]\n    conditions:\n      - id: above_points\n        args:\n          type: combo_window\n          amount: 1\n    effects:\n      - id: set_points\n        conditions:\n          - id: points_equal\n            args:\n              type: combo_window\n              amount: 1\n        args:\n          type: combo_hits\n          amount: 0\n      - id: set_points\n        conditions:\n          - id: points_equal\n            args:\n              type: combo_window\n              amount: 1\n        args:\n          type: combo_bonus\n          amount: 0\n      - id: set_points\n        args:\n          type: combo_window\n          amount: \"%libreforge_points_combo_window% - 1\"\n\n  - triggers: [death, join]\n    effects:\n      - id: set_points\n        args:\n          type: combo_hits\n          amount: 0\n      - id: set_points\n        args:\n          type: combo_bonus\n          amount: 0\n      - id: set_points\n        args:\n          type: combo_window\n          amount: 0\nconditions: []\n"
  },
  {
    "id": "execution",
    "name": "Execution",
    "group": "Combat Mechanics",
    "path": "Actions/Combat-Mechanics/execution.yml",
    "target": "plugins/Actions/actions/",
    "info": "Melee, bow, and trident attacks deal 50% more damage when the target mob is below 15% health.",
    "code": "# Execution | Actions Premium\nenabled: true\n\neffects:\n  - triggers: [melee_attack, bow_attack, trident_attack]\n    filters:\n      not_entities: [player, armor_stand]\n      # Invert >= 15% to require strictly less than 15% before impact.\n      not_above_health_percent: 15\n    effects:\n      - id: damage_multiplier\n        args:\n          multiplier: 1.5\n      - id: spawn_particle\n        args:\n          particle: \"dust:b81022:2\"\n          amount: 16\n      - id: play_sound\n        args:\n          sound: ENTITY_PLAYER_ATTACK_CRIT\n          volume: 0.8\n          pitch: 0.8\n      - id: send_message\n        args:\n          action_bar: true\n          message: \"&4&lEXECUTION &8┃ &c+50% damage\"\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "last_stand",
    "name": "Last Stand",
    "group": "Combat Mechanics",
    "path": "Actions/Combat-Mechanics/last_stand.yml",
    "target": "plugins/Actions/actions/",
    "info": "Taking a hit below 20% health grants brief Resistance and Regeneration. The ability has a 90-second cooldown.",
    "code": "# Last Stand | Survival | Check every 5 ticks\nenabled: true\n\neffects:\n  - triggers: [static_5]\n    conditions:\n      - id: is_alive\n      - id: below_health_percent\n        args:\n          # The comparison is inclusive. Keep the threshold below 20%.\n          percent: 19.9999\n    args:\n      cooldown: 90\n      send_cooldown_message: false\n    effects:\n      - id: potion_effect\n        args:\n          effect: resistance\n          level: 2\n          duration: 120\n          apply_to_player: true\n      - id: potion_effect\n        args:\n          effect: regeneration\n          level: 2\n          duration: 100\n          apply_to_player: true\n      - id: spawn_particle\n        args:\n          particle: \"dust:ff3030:2\"\n          amount: 18\n      - id: play_sound\n        args:\n          sound: ITEM_SHIELD_BLOCK\n          pitch: 0.9\n          volume: 0.8\n      - id: send_message\n        args:\n          action_bar: true\n          message: \"&c&lLAST STAND &8┃ &fResistance II &7+ &aRegeneration II\"\n\nconditions:\n  - id: in_gamemode\n    args:\n      gamemode: SURVIVAL\n"
  },
  {
    "id": "perfect_dodge",
    "name": "Perfect Dodge",
    "group": "Combat Mechanics",
    "path": "Actions/Combat-Mechanics/perfect_dodge.yml",
    "target": "plugins/Actions/actions/",
    "info": "Start sneaking just before impact for a 40% chance to avoid a hit. A successful dodge has an eight-second cooldown.",
    "code": "# Perfect Dodge | Actions Premium\nenabled: true\n\neffects:\n  # A toggle fires on press and release. Only a crouching player can dodge.\n  - id: set_points\n    triggers: [toggle_sneak]\n    args:\n      type: pd_ticks\n      amount: 10\n\n  # One countdown per player, so rapid taps cannot leave old timers behind.\n  - id: set_points\n    triggers: [static_1]\n    conditions:\n      - id: above_points\n        args:\n          type: pd_ticks\n          amount: 1\n    args:\n      type: pd_ticks\n      amount: \"max(0, %libreforge_points_pd_ticks% - 1)\"\n\n  - triggers: [take_entity_damage]\n    conditions:\n      - id: in_gamemode\n        args:\n          gamemode: SURVIVAL\n      - id: is_sneaking\n      - id: above_points\n        args:\n          type: pd_ticks\n          amount: 1\n    args:\n      chance: 40\n      cooldown: 8\n      send_cooldown_message: false\n    effects:\n      - id: cancel_event\n      - id: set_points\n        args:\n          type: pd_ticks\n          amount: 0\n      - id: play_sound\n        args:\n          sound: ENTITY_BAT_TAKEOFF\n          volume: 0.8\n          pitch: 1.6\n      - id: send_message\n        args:\n          action_bar: true\n          message: \"&b&lPERFECT DODGE &8┃ &fHit avoided!\"\n\n  - id: set_points\n    triggers: [death, join]\n    args:\n      type: pd_ticks\n      amount: 0\n\nconditions: []\n"
  },
  {
    "id": "blood_zombie",
    "name": "Blood Zombie",
    "group": "EcoMobs",
    "path": "EcoMobs/blood_zombie.yml",
    "target": "plugins/EcoMobs/mobs/",
    "info": "A manual-spawn zombie with 40 HP and a red boss bar. It heals itself on hits and can drop redstone.",
    "code": "\nmob: \"zombie health:40 attack-damage:5 follow-range:24\"\ndisplay-name: \"&4&lBlood Zombie &8| &c%health%/%max_health% ♥\"\nlifespan: 300 # Seconds\n\nequipment:\n  head: leather_helmet\n  chest: leather_chestplate\n\ncustom-ai:\n  clear: false\n  target-goals: []\n  entity-goals: []\n\neffects:\n  damage-player:\n    - id: potion_effect\n      args:\n        effect: instant_damage\n        level: 1\n        duration: 1 # One tick\n        apply_to_player: false\n        particles: false\n        icon: false\n\n    - id: spawn_particle\n      args:\n        particle: \"dust:bc102a:2\"\n        amount: 14\n\n    - id: play_sound\n      args:\n        sound: ENTITY_PHANTOM_BITE\n        volume: 0.65\n        pitch: 0.85\n\ndefence:\n  can-mount: false\n\ndrops:\n  experience: 12\n  items:\n    - chance: 100\n      items:\n        - rotten_flesh\n    - chance: 15\n      items:\n        - redstone\n\nboss-bar:\n  enabled: true\n  color: red\n  style: progress\n  radius: 24\n\nspawn:\n  totem:\n    enabled: false\n  egg:\n    enabled: false\n  scheduled:\n    enabled: false\n\nconditions: []\n"
  },
  {
    "id": "dune_warden",
    "name": "Dune Warden",
    "group": "EcoMobs",
    "path": "EcoMobs/dune_warden.yml",
    "target": "plugins/EcoMobs/mobs/",
    "info": "A manual-spawn husk with 48 HP and a yellow boss bar. Its hits slow players for three seconds.",
    "code": "mob: \"husk health:48 attack-damage:6 follow-range:24\"\ndisplay-name: \"&6&lDune Warden &8| &e%health%/%max_health% ♥\"\nlifespan: 300\n\nequipment:\n  chest: chainmail_chestplate\n\neffects:\n  damage-player:\n    - id: potion_effect\n      args:\n        effect: slowness\n        level: 1\n        duration: 60 # Three seconds\n        apply_to_player: true\n        particles: true\n        icon: true\n\ndefence:\n  can-mount: false\n\ndrops:\n  experience: 16\n  items:\n    - chance: 100\n      items:\n        - sandstone\n    - chance: 15\n      items:\n        - gold_ingot\n\nboss-bar:\n  enabled: true\n  color: yellow\n  style: progress\n  radius: 24\n\nspawn:\n  totem:\n    enabled: false\n  egg:\n    enabled: false\n  scheduled:\n    enabled: false\n\nconditions: []\n"
  },
  {
    "id": "runebound_ravager",
    "name": "Runebound Ravager",
    "group": "EcoMobs",
    "path": "EcoMobs/runebound_ravager.yml",
    "target": "plugins/EcoMobs/mobs/",
    "info": "A manual-spawn arena boss with 160 HP and a purple boss bar. It applies Weakness for four seconds, takes 35% less projectile damage, and can drop a diamond.",
    "code": "mob: \"ravager health:160 attack-damage:12 follow-range:32\"\ndisplay-name: \"&5&lRunebound Ravager &8| &d%health%/%max_health% ♥\"\nlifespan: 600\n\neffects:\n  damage-player:\n    - id: potion_effect\n      args:\n        effect: weakness\n        level: 1\n        duration: 80 # Four seconds\n        apply_to_player: true\n        particles: true\n        icon: true\n\n    - id: spawn_particle\n      args:\n        particle: \"dust:8b54db:2\"\n        amount: 16\n\ndefence:\n  can-mount: false\n  damage-modifiers:\n    projectile: 0.65\n\ndrops:\n  experience: 40\n  items:\n    - chance: 100\n      items:\n        - amethyst_shard\n    - chance: 20\n      items:\n        - diamond\n\nboss-bar:\n  enabled: true\n  color: purple\n  style: notched_10\n  radius: 32\n\nspawn:\n  totem:\n    enabled: false\n  egg:\n    enabled: false\n  scheduled:\n    enabled: false\n\nconditions: []\n"
  },
  {
    "id": "copperback",
    "name": "Copperback",
    "group": "EcoPets",
    "path": "pets/copperback.yml",
    "target": "plugins/EcoPets/pets/",
    "info": "This craftable mining pet levels up from natural copper ore. Its bonus ingot chance rises with level, and level 20 awards four copper blocks.",
    "code": "spawn-egg:\n  item: blaze_spawn_egg unbreaking:1 hide_enchants\n  lore:\n  - ''\n  - '&8&oPlace on the ground to'\n  - '&8&ounlock the &r&6Copperback&8&o pet!'\n  recipe:\n  - copper_ingot\n  - copper_ingot\n  - copper_ingot\n  - copper_ingot\n  - compass\n  - copper_ingot\n  - copper_ingot\n  - copper_ingot\n  - copper_ingot\n  recipe-permission: ecopets.craft.copperback\n  craftable: true\n  enabled: true\n  name: '&6Copperback&f Pet Spawn Egg'\nxp-gain-methods:\n- value: 2\n  id: mine_block\n  conditions: []\n  filters:\n    blocks:\n    - copper_ore\n    - deepslate_copper_ore\n    player_placed: false\nicon: player_head texture:eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvZmIyYzk2YjY5NjFmZjViNTMwNzUxMTZhYTk0MzMxYzQ3MTg1MWRlNTAwOGJhMDU5NGMzODdiNDZhNDI5ZWJjNCJ9fX0=\ndescription: '&8&oLevel up by mining natural copper ore'\neffects-description:\n  '1':\n  - '&8» &8Gives a &a%salvage_chance%% &8chance to find'\n  - '   &8a bonus ingot when mining natural copper ore.'\nlevel-commands: []\nlevel-up-messages:\n  '1':\n  - '&8» &8Gives a &a%salvage_chance%% &8chance to find'\n  - '   &8a bonus ingot when mining natural copper ore.'\n  '20':\n  - '&8» &8Pocket Foundry has reached &a24%&8.'\n  - '&8» &8Master Prospector reward: &e4 copper blocks&8.'\nlevel-placeholders:\n- id: salvage_chance\n  value: '4 + %level%'\nlevel-xp-requirements:\n- 28\n- 36\n- 44\n- 52\n- 60\n- 68\n- 76\n- 84\n- 92\n- 100\n- 108\n- 116\n- 124\n- 132\n- 140\n- 148\n- 156\n- 164\n- 172\nrewards-description:\n  '1':\n  - '&8» &8Gives a &a%salvage_chance%% &8chance to find'\n  - '   &8a bonus ingot when mining natural copper ore.'\n  '20':\n  - '&8» &8Master Prospector reward: &e4 copper blocks&8.'\nlevel-up-effects:\n- args:\n    items:\n    - copper_block 4\n    require: '%level% = 20'\n  id: give_item\neffects:\n- args:\n    chance: '4 + %level%'\n    items:\n    - copper_ingot\n  id: give_item\n  triggers:\n  - mine_block\n  filters:\n    blocks:\n    - copper_ore\n    - deepslate_copper_ore\n    player_placed: false\nname: '&6Copperback'\nconditions: []\n# Head texture: https://minecraft-heads.com/custom-heads/head/48057-copper-golem\nentity-texture: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvZmIyYzk2YjY5NjFmZjViNTMwNzUxMTZhYTk0MzMxYzQ3MTg1MWRlNTAwOGJhMDU5NGMzODdiNDZhNDI5ZWJjNCJ9fX0=\n"
  },
  {
    "id": "moonmoth",
    "name": "Moonmoth",
    "group": "EcoPets",
    "path": "pets/moonmoth.yml",
    "target": "plugins/EcoPets/pets/",
    "info": "This craftable archery pet levels up from bow hits on phantoms, skeletons, strays, and bogged at night. It increases arrow damage against those mobs by 1% per level.",
    "code": "spawn-egg:\n  item: phantom_spawn_egg unbreaking:1 hide_enchants\n  lore:\n  - ''\n  - '&8&oPlace on the ground to'\n  - '&8&ounlock the &r&bMoonmoth&8&o pet!'\n  recipe:\n  - string\n  - amethyst_shard\n  - string\n  - glow_ink_sac\n  - phantom_membrane\n  - glow_ink_sac\n  - string\n  - amethyst_shard\n  - string\n  recipe-permission: ecopets.craft.moonmoth\n  craftable: true\n  enabled: true\n  name: '&bMoonmoth&f Pet Spawn Egg'\nxp-gain-methods:\n- id: bow_attack\n  value: 2\n  conditions:\n  - id: is_night\n  filters:\n    entities:\n    - phantom\n    - skeleton\n    - stray\n    - bogged\nicon: player_head texture:eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMmM0Njc1ZWE2MzdlMjUzNjY3NDNhNTNkMTkxYjAwNTA1MWI1MTcxM2MzZTBlZTdlNTM3YjljYjUyZTFiOWRkIn19fQ==\ndescription: '&8&oLevel up by landing arrows on night-hunting mobs after dark.'\neffects-description:\n  '1':\n  - '&8» &bMoonshot &7grants &a+%moonshot_bonus%% &7arrow damage'\n  - '&7   against phantoms, skeletons, strays, and bogged at night.'\nlevel-commands: []\nlevel-up-messages:\n  '1':\n  - '&8» &bMoonshot &7grants &a+%moonshot_bonus%% &7arrow damage'\n  - '&7   against phantoms, skeletons, strays, and bogged at night.'\nlevel-placeholders:\n- id: moonshot_bonus\n  value: '%level%'\nlevel-xp-requirements:\n- 20\n- 26\n- 32\n- 38\n- 44\n- 50\n- 56\n- 62\n- 68\n- 74\n- 80\n- 86\n- 92\n- 98\n- 104\n- 110\n- 116\n- 122\n- 128\nrewards-description:\n  '1':\n  - '&8» &bMoonshot &7grants &a+%moonshot_bonus%% &7arrow damage'\n  - '&7   against phantoms, skeletons, strays, and bogged at night.'\neffects:\n- args:\n    multiplier: '1 + %level% * 0.01'\n  id: damage_multiplier\n  triggers:\n  - bow_attack\n  conditions:\n  - id: is_night\n  filters:\n    entities:\n    - phantom\n    - skeleton\n    - stray\n    - bogged\nname: '&bMoonmoth'\nconditions: []\n# Head texture: https://minecraft-heads.com/custom-heads/head/116621-moth\nentity-texture: eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMmM0Njc1ZWE2MzdlMjUzNjY3NDNhNTNkMTkxYjAwNTA1MWI1MTcxM2MzZTBlZTdlNTM3YjljYjUyZTFiOWRkIn19fQ==\n"
  }
];
