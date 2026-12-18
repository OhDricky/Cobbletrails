EntityJSEvents.attributes(event => {
    event.modify('galosphere:preserved', attribute => {
        attribute.add("minecraft:generic.max_health", 24)
        attribute.add("minecraft:generic.attack_damage", 6)
        attribute.add("minecraft:generic.armor", 4)
    })
})