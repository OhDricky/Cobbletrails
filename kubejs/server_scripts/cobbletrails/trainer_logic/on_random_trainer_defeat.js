CobblemonEvents.battleVictory(event => {

  let player = event.winnerPlayers[0]
  if (!player) return

  const server = event.winnerPlayers[0].server
  const npcUuid = event.loserTeam[0].ownerUuid
  let entity = server.getEntities().find(e => e.stringUuid == npcUuid)
  let npcName = entity.nbt.getString("NPCClass")

  function rt(loot_table) { 
    global.defeatedRandomTrainerProtocol(server, player, entity, loot_table)
  }

  const npcs = [
    'cobblemon:rancher_trainer_stone_level',
    'cobblemon:rancher_trainer_iron_level',
    'cobblemon:rancher_trainer_gold_level',
    'cobblemon:rancher_trainer_emerald_level',
    'cobblemon:rancher_trainer_diamond_level',
    'cobblemon:mystic_trainer_stone_level',
    'cobblemon:mystic_trainer_iron_level',
    'cobblemon:mystic_trainer_gold_level',
    'cobblemon:mystic_trainer_emerald_level',
    'cobblemon:mystic_trainer_diamond_level',
    'cobblemon:mountaineer_stone_level',
    'cobblemon:mountaineer_iron_level',
    'cobblemon:mountaineer_gold_level',
    'cobblemon:mountaineer_emerald_level',
    'cobblemon:mountaineer_diamond_level',
    'cobblemon:elder'
    ]

  if (npcs.includes(npcName)) {
    let lt = npcName.replace('cobblemon', 'cobbletrails')
    rt(lt)
  }
})