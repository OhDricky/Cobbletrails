ServerEvents.tags('block', event => {

  event.remove('cobblemon:natural', [
    '#minecraft:crystal_sound_blocks',
  ])

  event.remove('cobblemon:gemstones', [
    '#minecraft:crystal_sound_blocks'
  ])


    event.add('cobblemon:natural', [
    'minecraft:amethyst_block',
    'minecraft:budding_amethyst',
    'galosphere:lumiere_block',
    'galosphere:allurite_block',
    '#galosphere:pink_salt_blocks',
    'wetland_whimsy:lemonstone',
    '#minecraft:crystal_sound_blocks'
  ])

  event.add('cobblemon:gemstones', [
    'minecraft:amethyst_block',
    'galosphere:lumiere_block',
    'galosphere:allurite_block'
  ])
  event.add('minecraft:replaceable', [
    'wetland_whimsy:cordgrass',
    'wetland_whimsy:pennywort'
  ])
  event.add('lootr:convert/blocks', [
    'minecraft:oxidized_copper_chest',
    'minecraft:copper_chest',
    'minecraft:weathered_copper_chest',
    'minecraft:exposed_copper_chest',
    'minecraft:waxed_copper_chest',
    'minecraft:waxed_weathered_copper_chest',
    'minecraft:waxed_exposed_copper_chest',
    'minecraft:waxed_oxidized_copper_chest'
  ])
  event.add('lootr:convert/chests', [
    'minecraft:oxidized_copper_chest',
    'minecraft:copper_chest',
    'minecraft:weathered_copper_chest',
    'minecraft:exposed_copper_chest',
    'minecraft:waxed_copper_chest',
    'minecraft:waxed_weathered_copper_chest',
    'minecraft:waxed_exposed_copper_chest',
    'minecraft:waxed_oxidized_copper_chest'
  ])
  event.add('lootr:convert/custom_eligible', [
    'minecraft:oxidized_copper_chest',
    'minecraft:copper_chest',
    'minecraft:weathered_copper_chest',
    'minecraft:exposed_copper_chest',
    'minecraft:waxed_copper_chest',
    'minecraft:waxed_weathered_copper_chest',
    'minecraft:waxed_exposed_copper_chest',
    'minecraft:waxed_oxidized_copper_chest'
  ]),
  event.add('cobblemon:redstone_blocks', [
    'supplementaries:sconce_lever',
    'supplementaries:cog_block',
    'supplementaries:grouper',
    'supplementaries:relayer',
    'supplementaries:turn_table',
    'supplemetaries:spring_launcher',
    'quark:redstone_randomizer',
    'supplementaries:redstone_illuminator',
    'minecraft:crafter'
  ]),
  event.add('cobblemon:jungle_pyramid_blocks', [
    'minecraft:cobblestone',
    'minecraft:cracked_stone_brick',
    'minecraft:mossy_stone_brick',
    'minecraft:stone_brick',
    'minecraft:cobblestone_stairs'
  ])
})
