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
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['supplementaries:sack'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['supplementaries:sack'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
      
    },
    result: {
      id: 'minecraft:shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
     B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_white'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_white'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:white_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_light_gray'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_light_gray'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:light_gray_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_gray'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_gray'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:gray_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_black'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_black'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:black_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_brown'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_brown'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:brown_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_red'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_red'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:red_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_orange'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_orange'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:orange_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_yellow'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_yellow'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:yellow_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_lime'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_lime'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:lime_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_green'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_green'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:green_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_cyan'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_cyan'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:cyan_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_blue'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_blue'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:blue_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_light_blue'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_light_blue'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:light_blue_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_purple'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_purple'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:purple_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_magenta'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_magenta'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:magenta_shulker_box',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' S ',
      ' B ',
      ' S '
    ],
    key: {
      S: { item: 'minecraft:shulker_shell' },
      B: [
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_pink'],
        components: {},
        strict: true
      },
      {
        type: 'neoforge:components',
        items: ['suppsquared:sack_pink'],
        components: {
          'minecraft:container': []
        },
        strict: true
      }
    ]
    },
    result: {
      id: 'minecraft:pink_shulker_box',
      count: 1
    }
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



