global.spawnPokemonOnBlock = (event, species, pokemonLevel) => {
        let blockPos = event.block.pos;
        let shiny = Math.random() <= 0.003 ? "shiny=yes" : "";
        let blockPosX = blockPos.getX();
        let blockPosY = blockPos.getY() + 1;
        let blockPosZ = blockPos.getZ();
        let dim = event.level.dimension;

        event.server.runCommandSilent(`execute in ${dim} run pokespawnat ${blockPosX} ${blockPosY} ${blockPosZ} ${species} level=${pokemonLevel} ${shiny}`);
    }