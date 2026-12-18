EntityJSEvents.attributes(event => {
    event.modify('friendsandfoes:wildfire', attribute => {
        attribute.add("minecraft:generic.max_health", 80)
        attribute.add("minecraft:generic.scale", 0.9)
    })
})