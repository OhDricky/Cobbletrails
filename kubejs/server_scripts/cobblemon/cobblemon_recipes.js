ServerEvents.recipes(event => {
    event.replaceInput(
        {output: [
            'cobblemon:restoration_tank', 
            'cobblemon:fossil_analyzer', 
            'cobblemon:heavy_ball',
            'cobblemon:lure_ball', 
            'cobblemon:dive_ball', 
            'cobblemon:net_ball',
            'cobblemon:fast_ball',
            'cobblemon:level_ball',
            'cobblemon:friend_ball',
            'cobblemon:moon_ball',
            'cobblemon:sport_ball',
            'cobblemon:park_ball',
            'cobblemon:nest_ball',
            'cobblemon:ability_shield',
            'cobblemon:eject_button',
            'cobblemon:exp_share',
            'cobblemon:room_service',
            'cobblemon:scope_lens',
            'cobblemon:shell_bell'
        ]},
        'minecraft:iron_ingot',
        'galosphere:palladium_ingot'
    ),
    event.replaceInput(
        {output: 'cobblemon:binding_band'},
        'minecraft:string',
        'supplementaries:rope'
    ),
    event.replaceInput(
        {output: 'cobblemon:sachet'},
        'minecraft:rabbit_hide',
        'supplementaries:flax'
    ),
    event.replaceInput(
        {output: 'cobblemon:light_clay'},
        'minecraft:ender_pearl',
        'galosphere:allurite_shard'
    ),
    event.replaceInput(
        {output: 'cobblemon:metronome'},
        'minecraft:note_block',
        'supplementaries:clock_block'
    ),
    event.replaceInput(
        {output: ['cobblemon:wide_lens', 'cobblemon:zoom_lens']},
        'minecraft:amethyst_shard',
        'galosphere:allurite_shard'
    ),
    event.replaceInput(
        {output: 'cobblemon:silver_powder'},
        'minecraft:iron_nugget',
        'galosphere:palladium_nugget'
    ),
    event.replaceInput(
        {output: 'cobblemon:choice_specs'},
        'minecraft:redstone',
        'galosphere:lumiere_shard'
    )
    event.replaceInput(
        {output: 'cobblemon:fossil_analyzer'},
        'minecraft:amethyst_shard',
        'galosphere:lumiere_shard'
    )
    event.replaceInput(
        {output: 'cobblemon:pasture'},
        'minecraft:wheat',
        '#minecraft:cow_food'
    )
        event.remove(
        {
            output: 'cobblemon:leek_and_potato_stew',
            type: 'minecraft:crafting_shapeless'
        }
    ),
    event.remove(
        {
            input: 'cobblenav:pokenav_item_old'
        }
    ),
    event.remove(
        {
        output: 'minecraft:suspicious_stew',
        type: 'cobblemon:cooking_pot_shapeless'
        }
    )
    event.remove(
        {
            id: 'cobblenav:pokenav_item_mirrored'
        }
    )
    event.remove(
        {
            id: 'cobblenav:fishingnav_item_mirrored'
        }
    )
})
