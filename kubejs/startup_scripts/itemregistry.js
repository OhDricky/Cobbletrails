StartupEvents.registry('item', event => {
Platform.mods.kubejs.name = 'CobbleTrails'

event.create('eye_of_transposition').glow(true)
event.create('nether_peat_block')
event.create('abundance_effigy').rarity('uncommon').maxStackSize(1)
event.create('conflict_effigy').rarity('uncommon').maxStackSize(1)
event.create('hope_effigy').rarity('uncommon').maxStackSize(1)
event.create('life_effigy').rarity('uncommon').maxStackSize(1)
event.create('gold_chest_upgrade_smithing_template').displayName('Smithing Template')
event.create('diamond_chest_upgrade_smithing_template').displayName('Smithing Template')
event.create('haltere').rarity('uncommon').maxStackSize(1)
event.create('wanderer_tear').rarity('uncommon')
event.create('forgotten_soul')

event.create('iceroot_carrot').rarity('uncommon').food(food => {
    food.nutrition(2).saturation(2).alwaysEdible    
})
event.create('shaderoot_carrot').rarity('uncommon').food(food => {
    food.nutrition(2).saturation(2).alwaysEdible
})
})
