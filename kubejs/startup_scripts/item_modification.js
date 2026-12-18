ItemEvents.modification(event => {
  event.modify('waystones:warp_stone', item => {
    item.rarity = 'UNCOMMON'
  })
  event.modify('cobblemon_battle_tower:holo_battle_tower', item => {
    item.rarity = 'UNCOMMON'
  })
  event.modify('minecraft:elytra', item => {
    item.rarity = 'RARE'
  })
}
)