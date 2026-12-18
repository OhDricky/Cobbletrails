EntityJSEvents.attributes(event => {
    event.modify('galosphere:berserker', attribute => {
        attribute.add("minecraft:generic.max_health", 200)
        attribute.add("minecraft:generic.scale", 1.3)
        attribute.add("minecraft:generic.attack_damage", 25)
    })
})