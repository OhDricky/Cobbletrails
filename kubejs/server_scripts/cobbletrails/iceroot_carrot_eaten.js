ItemEvents.foodEaten('kubejs:iceroot_carrot', event => {
    const {item, player, level, server} = event

    player.potionEffects.add('minecraft:mining_fatigue', 400, 0, false, false)
    player.setTicksFrozen(700)


    server.scheduleInTicks(400, callback => {
        if (player.isAlive) {
        level.spawnParticles('minecraft:end_rod', true, player.x, player.y+1, player.z, 1.5, 1.5, 1.5, 30, 0.05)
        level[playSound](null, player.position(), 'minecraft:entity.allay.item_taken', 'players', 1, 0.5)
        level[playSound](null, player.position(), 'minecraft:entity.horse.ambient', 'players', 1, 0.5)
        global.spawnPokemonOnPlayer(event, 'glastrier', 70)
        }
    })
})