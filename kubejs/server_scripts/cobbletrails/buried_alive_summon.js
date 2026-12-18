BlockEvents.rightClicked('minecraft:skeleton_skull', event => {
    const {player: p, item: i, hand: h, block: b, level: l, server: s} = event;
    const blockbelow = b.down.id
    if (blockbelow !== 'minecraft:gravel') return;

    if (h !== 'MAIN_HAND') return;

    if (i.id == 'minecraft:totem_of_undying') {
        if (!p.isCreative()) {
            i.shrink(1)
        }
        let dim = p.level.dimension
        p.swing()
        s.runCommandSilent(`execute in ${dim} run particle minecraft:totem_of_undying ${b.x} ${b.y} ${b.z} 1 1 1 0.1 20 normal`)
        s.runCommandSilent(`execute in ${dim} run playsound minecraft:item.totem.use master @p ${b.x} ${b.y} ${b.z}`)
        b.set('minecraft:air')

        s.scheduleInTicks(80, callback => {
            s.runCommandSilent(`execute in ${dim} run npcspawnat ${b.x} ${b.y} ${b.z} buried_alive`)
     })
    let tickCount = 0
     s.scheduleInTicks(1, callback => {
          if (tickCount <= 80) {
            tickCount++
            callback.repeating=true
            callback.reschedule(1)
        }
        if (tickCount % 5 === 0) {
            s.runCommandSilent(`execute in ${dim} run particle minecraft:block{block_state:{Name:"minecraft:gravel"}} ${b.x} ${b.y} ${b.z} 0.2 0.2 0.2 0.1 20 normal`)
        }
    })
}
})