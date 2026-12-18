BlockEvents.placed(event => {
    const {block, level} = event;

    if (block.id == 'kubejs:iron_core') {
        let corePos = block.pos;
        let isBuilt = false;

        let corePosBelow = level.getBlock(corePos.below(1));

        let corePosXLeft = level.getBlock(corePos.getX() - 1, corePos.getY(), corePos.getZ())
        let corePosXRight = level.getBlock(corePos.getX() + 1, corePos.getY(), corePos.getZ())
        
        let shapeX = [corePosBelow, corePosXLeft, corePosXRight];

        if (shapeX.every(b => b.id == 'minecraft:iron_block')) {
            shapeX.forEach(b => {level.destroyBlock(b, false)});
            level.destroyBlock(corePos, false);
            global.spawnPokemonOnBlock(event, 'registeel', 70);
            isBuilt = true;
        }

        let corePosZLeft = level.getBlock(corePos.getX(), corePos.getY(), corePos.getZ() - 1)
        let corePosZRight = level.getBlock(corePos.getX(), corePos.getY(), corePos.getZ() + 1)
        
        let shapeZ = [corePosBelow, corePosZLeft, corePosZRight];

        if (shapeZ.every(b => b.id == 'minecraft:iron_block') && isBuilt == false) {
            shapeZ.forEach(b => {level.destroyBlock(b, false)});
            level.destroyBlock(corePos, false);
            global.spawnPokemonOnBlock(event, 'registeel', 70);
            isBuilt = true;
        }
    }
})