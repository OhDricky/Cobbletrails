CobblemonEvents.battleDefeat(event => {
    const player = event.defeatedPlayers[0]
    if (!player) return

    const level = event.defeatedPlayers[0].level
    const server = event.defeatedPlayers[0].level
    const npcUuid = event.winnerTeam[0].ownerUuid
    let entity = server.getEntities().find(e => e.stringUuid == npcUuid)
    let npcName = entity.nbt.getString("NPCClass")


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
        level[playSound](null, entity.position(), 'minecraft:entity.vindicator.celebrate', 'players', 1, 1.2)
        entity.setMotionY(0.3)
    }
})