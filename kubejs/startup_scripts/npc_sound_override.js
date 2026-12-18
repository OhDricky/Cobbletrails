EntityJSEvents.modifyEntity(event => {
    event.modify("cobblemon:npc", modifyBuilder => {
        modifyBuilder
        .setHurtSound(context => {
            return "minecraft:intentionally_empty"
        }   
        )
        .setDeathSound("minecraft:intentionally_empty")
        .setAmbientSound("minecraft:intentionally_empty")
    })
})