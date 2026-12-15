# Sid’s Eco Configs

A collection of 19 YAML configurations for Minecraft Java 1.21.x servers using Actions, EcoMobs, and EcoPets.

**[Browse the live catalog](https://sidhu316.github.io/eco-configs/)** · **[Download the server pack](https://sidhu316.github.io/eco-configs/downloads/Sid-Eco.zip)**

## Configuration catalog

### Actions

| Configuration | What it does |
| --- | --- |
| [Apollo](Actions/Ancient-Blessings/apollo.yml) | Defeat undead mobs for a chance to restore three hearts. |
| [Gaia](Actions/Ancient-Blessings/gaia.yml) | Harvest mature crops for bonus produce and $5–$25. Requires a Vault economy. |
| [Hades](Actions/Ancient-Blessings/hades.yml) | Recover up to two hearts when you defeat a mob. |
| [Hermes](Actions/Ancient-Blessings/hermes.yml) | Avoid fall damage and gain Speed II for five seconds. |
| [Midas](Actions/Ancient-Blessings/midas.yml) | Mine natural ores for a chance to earn $10–$50. Requires a Vault economy. |
| [Nyx](Actions/Ancient-Blessings/nyx.yml) | Gain ten seconds of invisibility from a nighttime mob kill. |
| [Phoenix](Actions/Ancient-Blessings/phoenix.yml) | At two hearts or less, a hit can trigger healing and fire resistance. |
| [Poseidon](Actions/Ancient-Blessings/poseidon.yml) | Reel in bonus treasure, from a nautilus shell to a Heart of the Sea. |
| [Thor](Actions/Ancient-Blessings/thor.yml) | Call down lightning and add six damage to a melee hit against a mob. |
| [Bloodlust](Actions/Combat-Mechanics/bloodlust.yml) | Chain mob kills within 15 seconds for up to 30% extra damage. |
| [Combo](Actions/Combat-Mechanics/combo.yml) | Land consecutive melee hits for up to 25% extra damage. |
| [Execution](Actions/Combat-Mechanics/execution.yml) | Deal 50% extra damage to mobs below 15% health. |
| [Last Stand](Actions/Combat-Mechanics/last_stand.yml) | Gain resistance and regeneration below 20% health. |
| [Perfect Dodge](Actions/Combat-Mechanics/perfect_dodge.yml) | Start sneaking just before impact for a chance to avoid a hit. |

### EcoMobs

| Configuration | What it does |
| --- | --- |
| [Blood Zombie](EcoMobs/blood_zombie.yml) | A 40 HP zombie that heals when it hits a player. Manual spawn only. |
| [Dune Warden](EcoMobs/dune_warden.yml) | A 48 HP husk that slows players for three seconds on hit. Manual spawn only. |
| [Runebound Ravager](EcoMobs/runebound_ravager.yml) | A manual-spawn 160 HP arena boss. Its hits apply Weakness for four seconds, and it takes 35% less projectile damage. |

### EcoPets

| Configuration | What it does |
| --- | --- |
| [Copperback](pets/copperback.yml) | Levels up from mining natural copper ore and can reward bonus copper ingots. |
| [Moonmoth](pets/moonmoth.yml) | Levels up from bow hits on specific mobs at night and boosts arrow damage. |

## Install
Back up existing files. Extract downloads/Sid-Eco.zip at the server root or copy individual YAML files into `plugins/Actions/actions/`, `plugins/EcoMobs/mobs/`, or `plugins/EcoPets/pets/`. Use compatible Minecraft Java 1.21.x builds of eco, libreforge and the corresponding plugins. Midas and Gaia also need Vault and an economy provider.

Run /actions reload and /ecomobs reload for the plugins you use. Test Blood Zombie with /ecomobs spawn blood_zombie or test Dune Warden with /ecomobs spawn dune_warden. Test the Runebound Ravager boss in an arena with /ecomobs spawn runebound_ravager. For chance-based actions, temporarily set chance to 100 on a test server, reload, trigger the event and restore the original value. Combat bonuses can stack and action bars can overwrite one another. Test balance before deploying.

## Maintain
Edit the source YAML files, then run py build.py from this folder on Windows (Python 3.9+). This refreshes catalog.js and the downloadable server ZIP. Keep credentials and global server files outside the project.

## Report an issue

Include the configuration name, Minecraft and plugin versions, and steps to reproduce the behavior. [Open an issue](https://github.com/sidhu316/eco-configs/issues).
