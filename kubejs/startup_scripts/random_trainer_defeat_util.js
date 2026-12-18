global.defeatedRandomTrainerProtocol = (server, player, entity, loot_table) => {
    let dim = player.level.dimension
    server.runCommandSilent(`execute in ${dim} run loot spawn ${entity.x} ${entity.y} ${entity.z} loot ${loot_table}`)
    server.runCommandSilent(`execute in ${dim} run particle minecraft:poof ${entity.x} ${entity.y + 0.4} ${entity.z} 0.2 0.2 0.2 0.0002 10`)
    server.runCommandSilent(`teleport ${entity.uuid} 0 -1000 0`)

}