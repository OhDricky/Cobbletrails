ServerEvents.recipes(event => {
    event.replaceInput(
        {output: [
            'minecraft:lead'
        ]},
        'minecraft:string',
        'supplementaries:rope'
    )
    event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:white_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_white',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:light_gray_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_light_gray',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:gray_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_gray',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:black_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_black',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:brown_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_brown',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:red_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_red',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:orange_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_orange',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:yellow_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_yellow',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:lime_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_lime',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:green_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_green',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:cyan_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_cyan',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:light_blue_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_light_blue',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:blue_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_blue',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:purple_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_purple',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:magenta_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_magenta',
      count: 1
    }
  })
event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'FFF',
      'FBF',
      'FFF'
    ],
    key: {
      F: { item: 'supplementaries:flax' },
      B: {
        type: 'neoforge:components',
        items: ['minecraft:pink_bundle'],
        components: {
          'minecraft:bundle_contents': []
        },
        strict: true
      }
    },
    result: {
      id: 'suppsquared:sack_pink',
      count: 1
    }
  })
})
