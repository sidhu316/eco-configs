from pathlib import Path
import json, zipfile
base=Path(__file__).resolve().parent
notes={
'midas':'Mine natural ores for a chance to earn $10–$50. Requires a Vault economy.',
'gaia':'Harvest mature crops for bonus produce and $5–$25. Requires a Vault economy.',
'poseidon':'Reel in bonus treasure, from a nautilus shell to a Heart of the Sea.',
'phoenix':'At two hearts or less, a hit can trigger healing and fire resistance.',
'thor':'Call down lightning and add six damage to a melee hit against a mob.',
'hades':'Recover up to two hearts when you defeat a mob.',
'nyx':'Gain ten seconds of invisibility from a nighttime mob kill.',
'apollo':'Defeat undead mobs for a chance to restore three hearts.',
'hermes':'Avoid fall damage and gain Speed II for five seconds.',
'bloodlust':'Chain mob kills within 15 seconds for up to 30% extra damage.',
'combo':'Land consecutive melee hits for up to 25% extra damage.',
'execution':'Deal 50% extra damage to mobs below 15% health.',
'last_stand':'Gain resistance and regeneration below 20% health.',
'perfect_dodge':'Start sneaking just before impact for a chance to avoid a hit.',
'blood_zombie':'A 40 HP zombie that heals when it hits a player. Manual spawn only.',
'dune_warden':'A 48 HP husk that slows players for three seconds on hit. Manual spawn only.',
'runebound_ravager':'A 160 HP arena boss with heavy melee hits, Weakness on hit, and 35% projectile damage reduction.',
'copperback':'Levels up from mining natural copper ore and can reward bonus copper ingots.',
'moonmoth':'Levels up from bow hits on specific mobs at night and boosts arrow damage.'}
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
