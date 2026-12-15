# Sid’s Eco Configs

A collection of 15 YAML configurations for Minecraft Java 1.21.x servers using Actions Premium and EcoMobs Premium.

**[Browse the live catalog](https://sidhu316.github.io/eco-configs/)** · **[Download the server pack](https://sidhu316.github.io/eco-configs/downloads/Sid-Eco.zip)**

| Collection | Includes |
| --- | --- |
| [Ancient Blessings](Actions/Ancient-Blessings/) | Nine blessings for gathering, combat, and movement |
| [Combat Mechanics](Actions/Combat-Mechanics/) | Bloodlust, Combo, Execution, Last Stand, and Perfect Dodge |
| [EcoMobs](EcoMobs/) | Blood Zombie, a manually spawned 40 HP zombie that heals when it hits a player |

## Install
Back up existing files. Extract downloads/Sid-Eco.zip at the server root or copy individual YAML files into plugins/Actions/actions/ or plugins/EcoMobs/mobs/. Use compatible Minecraft Java 1.21.x builds of eco, libreforge and the corresponding premium plugins. Midas and Gaia also need Vault and an economy provider.

Run /actions reload and /ecomobs reload for the plugins you use. Test Blood Zombie with /ecomobs spawn blood_zombie in a clear area. For chance-based actions, temporarily set chance to 100 on a test server, reload, trigger the event and restore the original value. Combat bonuses can stack and action bars can overwrite one another. Test balance before deploying.

## Maintain
Edit the source YAML files, then run py build.py from this folder on Windows (Python 3.9+). This refreshes catalog.js and the downloadable server ZIP. Keep credentials and global server files outside the project.

## Report an issue

Include the configuration name, Minecraft and plugin versions, and steps to reproduce the behavior. [Open an issue](https://github.com/sidhu316/eco-configs/issues).
