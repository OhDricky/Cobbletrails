const illagerNPCs = [
            "cobblemon:rancher_trainer_stone_level",
            "cobblemon:rancher_trainer_iron_level",
            "cobblemon:rancher_trainer_gold_level",
            "cobblemon:rancher_trainer_emerald_level",
            "cobblemon:rancher_trainer_diamond_level",
            "cobblemon:mystic_trainer_stone_level",
            "cobblemon:mystic_trainer_iron_level",
            "cobblemon:mystic_trainer_gold_level",
            "cobblemon:mystic_trainer_emerald_level",
            "cobblemon:mystic_trainer_diamond_level",
            "cobblemon:elder"
        ]
const mountainerNPCs = [
            "cobblemon:mountaineer_stone_level",
            "cobblemon:mountaineer_iron_level",
            "cobblemon:mountaineer_gold_level",
            "cobblemon:mountaineer_emerald_level",
            "cobblemon:mountaineer_diamond_level"
]

EntityEvents.beforeHurt(event => {
    if (event.entity.type !== 'cobblemon:npc') return

        let entity = event.entity
        let npcName = entity.nbt.getString("NPCClass")

        let currentHP = event.entity.getHealth()
        let incomingDamage = event.getDamage()
        const isFatal = incomingDamage >= currentHP
        const isIllager = illagerNPCs.includes(npcName)
        const isMountaineer = mountainerNPCs.includes(npcName)

        if (isIllager) {
            let sound = isFatal ? 'minecraft:entity.vindicator.death' : 'minecraft:entity.vindicator.hurt'
            entity.playSound(sound, 1.0, 1.2)
    }
        if (isMountaineer) {
            let sound = isFatal ? 'cobbletrails:mountaineer.death' : 'cobbletrails:mountaineer.hurt'
            entity.playSound(sound, 1.0, 1.0)
    }
})