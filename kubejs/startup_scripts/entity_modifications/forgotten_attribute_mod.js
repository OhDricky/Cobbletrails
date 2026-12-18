EntityJSEvents.attributes(event => {
    event.modify('quark:forgotten', attribute => {
        attribute.add("minecraft:generic.max_health", 30)
        attribute.add("minecraft:generic.scale", 0.83)
    })
})