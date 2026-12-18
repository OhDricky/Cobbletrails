const playSound = 'playSound(net.minecraft.world.entity.Entity,net.minecraft.core.BlockPos,net.minecraft.sounds.SoundEvent,net.minecraft.sounds.SoundSource,float,float)'

BlockEvents.rightClicked('kubejs:idol_of_abundance', event => {
    const {player: p, item: i, hand: h, block: b, level: l, server: s} = event;

    if (h !== 'MAIN_HAND') return;

    if (i.id == 'kubejs:abundance_effigy' && b.properties.lit === true) {
        if (!p.isCreative()) {
            i.shrink(1)
        }
        p.swing()

        let itemEntity = l.createEntity('minecraft:item')
        itemEntity.item = 'kubejs:abundance_effigy'
        itemEntity.setPos(b.x+0.5, b.y+1, b.z+0.5)
        itemEntity.setNoGravity(true);
        itemEntity.mergeNbt({PickupDelay: 5000})
        itemEntity.setMotionY(0.03)
     itemEntity.spawn()

        b.set('kubejs:idol_of_abundance', {lit:'false'})
        l[playSound](null, b.getPos(), 'minecraft:block.beacon.activate', 'players', 1, 1.5)

        s.scheduleInTicks(40, callback => {
        itemEntity.setMotionY(0)
      })

        s.scheduleInTicks(80, callback => {
         global.spawnPokemonOnEntity(event, itemEntity, 'tapubulu', 70)
            l.spawnParticles('minecraft:happy_villager', true, itemEntity.x, itemEntity.y+0.3, itemEntity.z, 1.5, 1.5, 1.5, 30, 0.05)
            l.spawnParticles('minecraft:end_rod', true, itemEntity.x, itemEntity.y+0.3, itemEntity.z, 1.5, 1.5, 1.5, 30, 0.05)
            l.playSound(null, itemEntity.position(), 'minecraft:block.stone.break', 'players')
            l[playSound](null, itemEntity.position(), 'minecraft:entity.allay.item_taken', 'players', 1, 0.5)
         itemEntity.discard()
     })

        let tickCount = 0
     s.scheduleInTicks(1, callback => {
          if (tickCount <= 80) {
            tickCount++
            callback.repeating=true
            callback.reschedule(1)
        }
        if (tickCount % 5 === 0) {
            l.spawnParticles('minecraft:ash', true, itemEntity.x, itemEntity.y+0.3, itemEntity.z, 0.2, 0.1, 0.1, 1, 0.05)
        }
    })
        s.scheduleInTicks(100, callback => {
            l[playSound](null, b.getPos(), 'minecraft:block.beacon.deactivate', 'players', 1, 1.5)
            b.set('kubejs:idol_of_abundance', {lit:'true'})
     })
}
})