# Sid’s Eco Configs

Open index.html in your browser. The site works offline and uses relative links on GitHub Pages.

## Install
Back up existing files. Extract downloads/Sid-Eco.zip at the server root or copy individual YAML files into plugins/Actions/actions/ or plugins/EcoMobs/mobs/. Use compatible Minecraft Java 1.21.x builds of eco, libreforge and the corresponding premium plugins. Midas and Gaia also need Vault and an economy provider.

Run /actions reload and /ecomobs reload for the plugins you use. Test Blood Zombie with /ecomobs spawn blood_zombie in a clear area. For chance-based actions, temporarily set chance to 100 on a test server, reload, trigger the event and restore the original value. Combat bonuses can stack and action bars can overwrite one another. Test balance before deploying.

## Maintain
Edit the source YAML files, then run py build.py from this folder on Windows (Python 3.9+). This refreshes catalog.js and the downloadable server ZIP. Keep credentials and global server files outside the project.

## Publish
Create a GitHub repository, upload the contents of Eco at its root, including downloads and catalog.js. In Settings → Pages choose Deploy from a branch, main, / (root), then save. Check the URL GitHub supplies. No account data or API key is needed by this website.
