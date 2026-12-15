from pathlib import Path
import json, zipfile
base=Path(__file__).resolve().parent
notes={
'midas':"Mine natural ore for a 3% chance to earn $10–$50. Payouts have a 30-second cooldown and require Vault and an economy provider.",
'gaia':"Harvest a mature crop for a 5% chance to earn bonus produce and $5–$25. Requires Vault and an economy provider.",
'poseidon':"Catch a fish for a 1% chance to reel in bonus treasure, including a nautilus shell or Heart of the Sea. The effect has a 30-second cooldown.",
'phoenix':"Taking a hit at two hearts or less has a 5% chance to heal you and grant fire resistance. The rescue has a five-minute cooldown.",
'thor':"Melee hits against mobs have a 2% chance to call down lightning and add six damage. The effect has a 15-second cooldown.",
'hades':"Defeat a mob for a 4% chance to recover two hearts. The heal has a 15-second cooldown.",
'nyx':"Defeat a mob at night for a 3% chance to become invisible for ten seconds. The effect has a 30-second cooldown.",
'apollo':"Defeat an undead mob for a 5% chance to recover three hearts. The heal has a 20-second cooldown.",
'hermes':"Taking fall damage has a 10% chance to cancel the damage and grant Speed II for five seconds. The effect has a 30-second cooldown.",
'bloodlust':"Defeat mobs within 15 seconds of each other to build a kill streak. Each stack adds 5% damage, up to 30%.",
'combo':"Land consecutive melee hits to build a combo. Each hit after the first adds 5% damage, up to 25%.",
'execution':"Melee, bow, and trident attacks deal 50% more damage when the target mob is below 15% health.",
'last_stand':"Below 20% health, periodic checks can grant Resistance II for six seconds and Regeneration II for five seconds. The ability has a 90-second cooldown.",
'perfect_dodge':"Start sneaking just before impact for a 40% chance to avoid a hit. A successful dodge has an eight-second cooldown.",
'blood_zombie':"A manual-spawn zombie with 40 HP and a red boss bar. It heals itself on hits and can drop redstone.",
'dune_warden':"A manual-spawn husk with 48 HP and a yellow boss bar. Its hits slow players for three seconds.",
'runebound_ravager':"A manual-spawn arena boss with 160 HP and a purple boss bar. It applies Weakness for four seconds, takes 35% less projectile damage, and can drop a diamond.",
'shadow_enderman':'Break the shadow veil to trigger a blackout. The Enderman glows as its second phase begins, giving you a brief outline to track while your vision is limited.',
'thunder_creeper':'Land three hits to shatter the storm shell. Sparks and a crack reveal the core, which takes 50% extra projectile damage. Destroy it before the blast to salvage a lightning rod.',
'copperback':"This craftable mining pet levels up from natural copper ore. Its bonus ingot chance rises with level, and level 20 awards four copper blocks.",
'moonmoth':"This craftable archery pet levels up from bow hits on phantoms, skeletons, strays, and bogged at night. It increases arrow damage against those mobs by 1% per level."}
rows=[]
(base/'downloads').mkdir(exist_ok=True)
with zipfile.ZipFile(base/'downloads/Sid-Eco.zip','w',zipfile.ZIP_DEFLATED) as z:
 for folder,group in [('Actions/Ancient-Blessings','Ancient Blessings'),('Actions/Combat-Mechanics','Combat Mechanics'),('EcoMobs','EcoMobs'),('pets','EcoPets')]:
  target={'EcoMobs':'EcoMobs/mobs/','EcoPets':'EcoPets/pets/'}.get(group,'Actions/actions/')
  paths=[base/folder/name for name in ('copperback.yml','moonmoth.yml')] if group=='EcoPets' else sorted((base/folder).glob('*.yml'))
  for f in paths:
   z.write(f,'plugins/'+target+f.name)
   rows.append(dict(id=f.stem,name=f.stem.replace('_',' ').title(),group=group,path=f.relative_to(base).as_posix(),target='plugins/'+target,info=notes.get(f.stem,''),code=f.read_text(encoding='utf8')))
(base/'catalog.js').write_text('const configs = '+json.dumps(rows,indent=2)+';\n',encoding='utf8')
