# Sid’s Eco Configs

A collection of 21 YAML configurations for Minecraft Java 1.21.x servers using Actions, EcoMobs, and EcoPets.

**[Browse the live catalog](https://sidhu316.github.io/eco-configs/)** · **[Download the server pack](https://sidhu316.github.io/eco-configs/downloads/Sid-Eco.zip)**

| Collection | Includes |
| --- | --- |
| [Actions](Actions/) | 14 YAML configurations for gathering, combat, and movement |
| [EcoMobs](EcoMobs/) | Blood Zombie, Dune Warden, Runebound Ravager, Shadow Enderman, and Thunder Creeper |
| [EcoPets](pets/) | Copperback, a mining pet, and Moonmoth, a nighttime archery pet |

## Install
Back up existing files. Extract downloads/Sid-Eco.zip at the server root or copy individual YAML files into `plugins/Actions/actions/`, `plugins/EcoMobs/mobs/`, or `plugins/EcoPets/pets/`. Use compatible Minecraft Java 1.21.x builds of eco, libreforge and the corresponding plugins. Midas and Gaia also need Vault and an economy provider.

Run /actions reload and /ecomobs reload for the plugins you use. Test Blood Zombie with /ecomobs spawn blood_zombie or test Dune Warden with /ecomobs spawn dune_warden. Test the Runebound Ravager boss in an arena with /ecomobs spawn runebound_ravager. Test Thunder Creeper with /ecomobs spawn thunder_creeper or Shadow Enderman with /ecomobs spawn shadow_enderman. For chance-based actions, temporarily set chance to 100 on a test server, reload, trigger the event and restore the original value. Combat bonuses can stack and action bars can overwrite one another. Test balance before deploying.

## Maintain
Edit the source YAML files, then run py build.py from this folder on Windows (Python 3.9+). This refreshes catalog.js and the downloadable server ZIP. Keep credentials and global server files outside the project.

## Report an issue

Include the configuration name, Minecraft and plugin versions, and steps to reproduce the behavior. [Open an issue](https://github.com/sidhu316/eco-configs/issues).
