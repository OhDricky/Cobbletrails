ItemEvents.foodEaten('kubejs:shaderoot_carrot', event => {
    const {item, player, level, server} = event

    player.potionEffects.add('minecraft:darkness', 400, 0, false, false)
    player.potionEffects.add('minecraft:wither', 400, 0, false, false)


    server.scheduleInTicks(400, callback => {
        if (player.isAlive) {
        level.spawnParticles('minecraft:smoke', true, player.x, player.y+1, player.z, 1.5, 1.5, 1.5, 30, 0.05)
        level[playSound](null, player.position(), 'minecraft:entity.vex.ambient', 'players', 1, 0.5)
        level[playSound](null, player.position(), 'minecraft:entity.horse.ambient', 'players', 1, 0.5)
        global.spawnPokemonOnPlayer(event, 'spectrier', 70)
        }
    })
})