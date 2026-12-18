ServerEvents.recipes(event => {

event.shaped('kubejs:eye_of_transposition', [
  'IPI',
  'PCP',
  'IPI'
    ], {
  I: 'minecraft:popped_chorus_fruit',
  P: 'waystones:warp_dust',
  C: 'minecraft:ender_eye',
})

event.shaped('kubejs:nether_peat_block', [
  'CCC',
  'CPC',
  '   '
    ], {
  P: 'cobblemon:peat_block',
  C: 'minecraft:nether_wart_block',
})

event.shaped('kubejs:ice_core', [
  'IPI',
  'PCP',
  'IPI'
    ], {
  I: 'cobblemon:ice_gem',
  P: 'minecraft:packed_ice',
  C: 'minecraft:heavy_core',
})
event.shaped('kubejs:iron_core', [
  'IPI',
  'PCP',
  'IPI'
    ], {
  I: 'cobblemon:steel_gem',
  P: 'minecraft:iron_block',
  C: 'minecraft:heavy_core',
})
event.shaped('kubejs:rock_core', [
  'IPI',
  'PCP',
  'IPI'
    ], {
  I: 'cobblemon:rock_gem',
  P: 'minecraft:granite',
  C: 'minecraft:heavy_core',
})
event.shaped('kubejs:dragon_core', [
  'IPI',
  'PCP',
  'IPI'
    ], {
  I: 'cobblemon:dragon_gem',
  P: 'minecraft:redstone_block',
  C: 'minecraft:heavy_core',
})
event.shaped('kubejs:thunder_core', [
  'IPI',
  'PCP',
  'IPI'
    ], {
  I: 'cobblemon:electric_gem',
  P: 'cobblemon:thunder_stone_block',
  C: 'minecraft:heavy_core',
})
event.shaped(
  Item.of('kubejs:gold_chest_upgrade_smithing_template', 2), [
  'GTG',
  'GCG',
  'GGG'
    ], {
  G: 'minecraft:gold_ingot',
  C: 'minecraft:cobblestone',
  T: 'kubejs:gold_chest_upgrade_smithing_template',
})
event.shaped(
  Item.of('kubejs:diamond_chest_upgrade_smithing_template', 2), [
  'GTG',
  'GCG',
  'GGG'
    ], {
  G: 'minecraft:diamond',
  C: 'minecraft:purpur_block',
  T: 'kubejs:diamond_chest_upgrade_smithing_template',
})
event.shaped(
  Item.of('kubejs:abundance_effigy'), [
  'GRG',
  'CTC',
  'FOF'
    ], {
  G: 'cobblemon:grass_gem',
  C: 'minecraft:cobblestone',
  T: 'minecraft:totem_of_undying',
  F: 'cobblemon:fairy_gem',
  O: 'galosphere:opal_block',
  R: 'minecraft:red_glazed_terracotta'
})
event.shaped(
  Item.of('kubejs:conflict_effigy'), [
  'GRG',
  'CTC',
  'FOF'
    ], {
  G: 'cobblemon:electric_gem',
  C: 'minecraft:cobblestone',
  T: 'minecraft:totem_of_undying',
  F: 'cobblemon:fairy_gem',
  O: 'galosphere:opal_block',
  R: 'minecraft:orange_glazed_terracotta'
})
event.shaped(
  Item.of('kubejs:hope_effigy'), [
  'GRG',
  'CTC',
  'FOF'
    ], {
  G: 'cobblemon:water_gem',
  C: 'minecraft:cobblestone',
  T: 'minecraft:totem_of_undying',
  F: 'cobblemon:fairy_gem',
  O: 'galosphere:opal_block',
  R: 'minecraft:purple_glazed_terracotta'
})
event.shaped(
  Item.of('kubejs:life_effigy'), [
  'GRG',
  'CTC',
  'FOF'
    ], {
  G: 'cobblemon:psychic_gem',
  C: 'minecraft:cobblestone',
  T: 'minecraft:totem_of_undying',
  F: 'cobblemon:fairy_gem',
  O: 'galosphere:opal_block',
  R: 'minecraft:white_glazed_terracotta'
})
event.smithing(
  'ironchest:gold_chest',
  'kubejs:gold_chest_upgrade_smithing_template',
  'minecraft:chest',
  'minecraft:gold_ingot'
)
event.smithing(
  'ironchest:trapped_gold_chest',
  'kubejs:gold_chest_upgrade_smithing_template',
  'minecraft:trapped_chest',
  'minecraft:gold_ingot'
)
event.smithing(
  'ironchest:diamond_chest',
  'kubejs:diamond_chest_upgrade_smithing_template',
  'ironchest:gold_chest',
  'minecraft:diamond'
)
event.smithing(
  'ironchest:trapped_diamond_chest',
  'kubejs:diamond_chest_upgrade_smithing_template',
  'ironchest:trapped_gold_chest',
  'minecraft:diamond'
)
}
)
