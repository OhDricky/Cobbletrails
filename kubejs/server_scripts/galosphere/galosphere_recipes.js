ServerEvents.recipes(event => {
     event.replaceInput(
        {output: 'galosphere:rope_dart'},
        'minecraft:string',
        'supplementaries:rope'
   )
   event.shaped(
  Item.of('galosphere:faith_armor_trim_smithing_template', 2),
  [
    'DTD',
    'DMD', 
    'DDD'
  ],
  {
    M: 'minecraft:granite',
    D: 'minecraft:diamond',  
    T: 'galosphere:faith_armor_trim_smithing_template'
  }
)
event.shaped(
  Item.of('galosphere:preserved_template', 2),
  [
    'PDP',
    'PTP', 
    'PDP'
  ],
  {
    P: 'galosphere:pink_salt_shard',
    D: 'minecraft:diamond_block',  
    T: 'galosphere:preserved_template'
  }
)
event.remove({ output: 'galosphere:burrow_anchor' })
event.remove({ output: 'galosphere:light_stand' })
event.remove({ output: 'galosphere:soul_chandelier' })
event.remove({ output: 'galosphere:soul_light_stand' })
event.remove({ output: 'galosphere:weapon_rack' })
event.remove({ output: 'galosphere:palladium_dust' })
event.remove({ output: 'galosphere:combustion_table' })
event.remove({ output: 'galosphere:palladium_bomb' })
event.remove({ output: 'galosphere:chandelier' })
}
)
