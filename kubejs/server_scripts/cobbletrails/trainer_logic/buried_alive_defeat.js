CobblemonEvents.battleVictory(event => {

  let player = event.winnerPlayers[0]
  if (!player) return

  const server = event.winnerPlayers[0].server
  const npcUuid = event.loserTeam[0].ownerUuid
  let entity = server.getEntities().find(e => e.stringUuid == npcUuid)
  let npcName = entity.nbt.getString("NPCClass")
  let dim = player.level.dimension
  let loot_table = 'cobbletrails:buried_alive'

  const npcs = [
    'cobblemon:buried_alive'
    ]

  if (npcs.includes(npcName)) {
      server.runCommandSilent(`execute in ${dim} run loot spawn ${entity.x} ${entity.y} ${entity.z} loot ${loot_table}`)
      server.runCommandSilent(`execute in ${dim} run particle minecraft:soul ${entity.x} ${entity.y + 0.4} ${entity.z} 0.2 0.2 0.2 0.0002 5`)
      server.runCommandSilent(`teleport ${entity.uuid} 0 -1000 0`)
  }
})