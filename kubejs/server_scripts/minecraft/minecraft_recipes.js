ServerEvents.recipes(event => {
    event.replaceInput(
        {output: [
            'minecraft:crossbow'
        ]},
        'minecraft:iron_ingot',
        'galosphere:palladium_ingot'
    )
    event.replaceInput(
        {output: [
            'minecraft:spyglass'
        ]},
        'minecraft:amethyst_shard',
        'galosphere:allurite_shard'
    )
    event.replaceInput(
        {output: [
            'minecraft:packed_mud'
        ]},
        'minecraft:wheat',
        '#minecraft:cow_food'
    )
    event.remove(
        {
            output: [
                'minecraft:mushroom_stew', 
                'minecraft:rabbit_stew',
                'minecraft:pumpkin_pie',
                'minecraft:beetroot_soup'
            ],
            type: 'minecraft:crafting_shapeless'
        }
    )
    event.remove(
        {
            input: 'friendsandfoes:barnacle_tooth',
            output: 'minecraft:trident'
        }
    )
    event.remove(
        {
            output: [
                'minecraft:cake'
            ],
            type: 'minecraft:crafting_shaped'
        }
    )
    event.shapeless(
  Item.of('minecraft:rabbit_hide', 4),
  [
    'minecraft:leather'
  ]
)
event.shapeless(
  Item.of('minecraft:bone_meal', 2),
  [
    'ecologics:seashell'
  ]
),
event.shapeless(
  Item.of('minecraft:bundle'),
  [
    '#minecraft:bundles',
    'supplementaries:soap'
  ]
),
event.smoking('minecraft:leather', 'galosphere:salted_jerky').xp(0.35)
event.smelting('minecraft:leather', 'galosphere:salted_jerky').xp(0.35)

event.remove({
    output: [
        'minecraft:copper_nugget',
        'minecraft:iron_nugget',
        'minecraft:gold_nugget'
    ],
    type: 'minecraft:smelting'
})
event.remove({
    output: [
        'minecraft:copper_nugget',
        'minecraft:iron_nugget',
        'minecraft:gold_nugget'
    ],
    type: 'minecraft:blasting'
})

event.smelting('minecraft:copper_ingot', [
    'minecraft:copper_shovel',
    'minecraft:copper_axe',
    'minecraft:copper_pickaxe',
    'minecraft:copper_axe',
    'minecraft:copper_hoe',
    'minecraft:copper_sword',
    'minecraft:copper_helmet',
    'minecraft:copper_chestplate',
    'minecraft:copper_leggings',
    'minecraft:copper_boots',
    'minecraft:copper_horse_armor'
], 0.5, 200)
event.blasting('minecraft:copper_ingot', [
    'minecraft:copper_shovel',
    'minecraft:copper_axe',
    'minecraft:copper_pickaxe',
    'minecraft:copper_axe',
    'minecraft:copper_hoe',
    'minecraft:copper_sword',
    'minecraft:copper_helmet',
    'minecraft:copper_chestplate',
    'minecraft:copper_leggings',
    'minecraft:copper_boots',
    'minecraft:copper_horse_armor'
], 0.5, 200)

event.smelting('minecraft:iron_ingot', [
    'minecraft:iron_shovel',
    'minecraft:iron_axe',
    'minecraft:iron_pickaxe',
    'minecraft:iron_axe',
    'minecraft:iron_hoe',
    'minecraft:iron_sword',
    'minecraft:iron_helmet',
    'minecraft:iron_chestplate',
    'minecraft:iron_leggings',
    'minecraft:iron_boots',
    'minecraft:iron_horse_armor',
    'minecraft:chainmail_helmet',
    'minecraft:chainmail_leggings',
    'minecraft:chainmail_chestplate',
    'minecraft:chainmail_boots'
], 0.5, 200)
event.blasting('minecraft:iron_ingot', [
    'minecraft:iron_shovel',
    'minecraft:iron_axe',
    'minecraft:iron_pickaxe',
    'minecraft:iron_axe',
    'minecraft:iron_hoe',
    'minecraft:iron_sword',
    'minecraft:iron_helmet',
    'minecraft:iron_chestplate',
    'minecraft:iron_leggings',
    'minecraft:iron_boots',
    'minecraft:iron_horse_armor',
    'minecraft:chainmail_helmet',
    'minecraft:chainmail_leggings',
    'minecraft:chainmail_chestplate',
    'minecraft:chainmail_boots'
], 0.5, 200)

event.smelting('minecraft:gold_ingot', [
    'minecraft:golden_shovel',
    'minecraft:golden_axe',
    'minecraft:golden_pickaxe',
    'minecraft:golden_axe',
    'minecraft:golden_hoe',
    'minecraft:golden_sword',
    'minecraft:golden_helmet',
    'minecraft:golden_chestplate',
    'minecraft:golden_leggings',
    'minecraft:golden_boots',
    'minecraft:golden_horse_armor'
], 0.5, 200)
event.blasting('minecraft:gold_ingot', [
    'minecraft:golden_shovel',
    'minecraft:golden_axe',
    'minecraft:golden_pickaxe',
    'minecraft:golden_axe',
    'minecraft:golden_hoe',
    'minecraft:golden_sword',
    'minecraft:golden_helmet',
    'minecraft:golden_chestplate',
    'minecraft:golden_leggings',
    'minecraft:golden_boots',
    'minecraft:golden_horse_armor'
], 0.5, 200)

event.remove(
        {
            id: 'minecraft:shulker_box'
        }
    )
    event.shaped('minecraft:shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'supplementaries:sack'
})
event.shaped('minecraft:white_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_white'
})
event.shaped('minecraft:light_gray_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_light_gray'
})
event.shaped('minecraft:gray_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_gray'
})
event.shaped('minecraft:black_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_black'
})
event.shaped('minecraft:brown_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_brown'
})
event.shaped('minecraft:red_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_red'
})
event.shaped('minecraft:orange_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_orange'
})
event.shaped('minecraft:yellow_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_yellow'
})
event.shaped('minecraft:lime_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_lime'
})
event.shaped('minecraft:green_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_green'
})
event.shaped('minecraft:cyan_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_cyan'
})
event.shaped('minecraft:light_blue_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_light_blue'
})
event.shaped('minecraft:blue_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_blue'
})
event.shaped('minecraft:purple_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_purple'
})
event.shaped('minecraft:magenta_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_magenta'
})
event.shaped('minecraft:pink_shulker_box', [
  ' S ',
  ' B ',
  ' S '
], {
  S: 'minecraft:shulker_shell',
  B: 'suppsquared:sack_pink'
})
event.shaped('minecraft:elytra', [
  ' T ',
  'PHP',
  'P P'
], {
  T: 'kubejs:wanderer_tear',
  H: 'kubejs:haltere',
  P: 'minecraft:phantom_membrane'
})
})



