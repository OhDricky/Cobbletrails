global.spawnPokemonOnEntity = (event, entity, species, level) => {
        let dim = entity.level.dimension;
        let shiny = Math.random() <= 0.003 ? "shiny=yes" : "";

        event.server.runCommandSilent(`execute in ${dim} run pokespawnat ${entity.x} ${entity.y} ${entity.z} ${species} level=${level} ${shiny}`);
    }