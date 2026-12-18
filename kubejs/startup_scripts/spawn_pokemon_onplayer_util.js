global.spawnPokemonOnPlayer = (event, species, level) => {
        let player = event.player.name.string;
        let shiny = Math.random() <= 0.003 ? "shiny=yes" : "";

        event.server.runCommandSilent(`execute at ${player} run pokespawnat ~ ~1 ~ ${species} level=${level} ${shiny}`);
    }