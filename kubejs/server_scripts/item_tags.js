ServerEvents.tags('item', event => {
    event.add('cobbletrails:bowl', ['minecraft:bowl', 'ecologics:coconut_husk'])+

    event.add('cobblemon:recipe_filters/nutrition_seasoning', [
        'galosphere:lichen_cordyceps',
        'galosphere:golden_lichen_cordyceps',
        'minecraft:brown_egg',
        'minecraft:blue_egg',
        'ecologics:prickly_pear',
        'goated:chevon',
        'ecologics:walnut',
        'wetland_whimsy:crawfish'
        ]
    )
    event.add('supplementaries:throwable_bricks', [
        'minecraft:resin_brick'
        ]
    )
    event.add('cobblemon:recipe_filters/bait_seasoning', [
        'galosphere:golden_lichen_cordyceps'
        ]
    )
    event.add('cobblemon:recipe_filters/effect_seasoning', [
        'ecologics:azalea_flower'
        ]
    )

    event.add('galosphere:preservable_items', [
        'minecraft:elytra',
        '#supplementaries:sacks',
        '#minecraft:bundles',
        'waystones:warp_stone',
        'quark:forgotten_hat'
        ]
    )
    event.add('minecraft:enchantable/weapon', [
        'wetland_whimsy:dagger'
        ]
    )
    event.add('minecraft:enchantable/sharp_weapon', [
        'wetland_whimsy:dagger'
        ]
    )
    event.add('minecraft:enchantable/durability', [
        'quark:trowel'
        ]
    
    )

        event.remove('minecraft:trimmable_armor', [
        'minecraft:elytra',
        'customizableelytra:elytra_wing'
        ]
    )

    event.remove('c:eggs', [
        /^cobbreeding:.*/
        ]
    )
    event.remove('c:feathers', [
        'ecologics:penguin_feather',
        'friendsandfoes:penguin_feather'
    ])
const itemsNoTags = [
    'galosphere:burrow_anchor',
    'galosphere:light_stand',
    'galosphere:soul_chandalier',
    'galosphere:soul_light_stand',
    'galosphere:weapon_rack',
    'galosphere:palladium_dust',
    'galosphere:combustion_table',
    'galosphere:palladium_bomb',
    'galosphere:chandelier',
    'supplementaries:timber_frame',
    'supplementaries:timber_brace',
    'supplementaries:timber_cross_brace',
    'suppsquared:metal_frame',
    'suppsquared:metal_brace',
    'suppsquared:metal_cross_brace',
    'quark:pickarang',
    'quark:flamarang',
    /^everycomp:q.*/
]

itemsNoTags.forEach(id => {
    event.removeAllTagsFrom(id)
})

const nukeTag = [
    'quark:vertical_slab',
    'quark:vertical_slabs',
    'quark:wooden_vertical_slabs'
]

nukeTag.forEach(id => {
    event.removeAll(id)
})

})
