export class lobby {
    static maxPlayers = 12;

    constructor(lobbyCode) {
        this.lobbyCode = lobbyCode;
        this.players = new Map(); // socket id -> player object
        this.host = null
        this.gameState = "waiting"; // waiting, in-progress, finished
    }

    addPlayer(socket, name) {
        // check if the lobby is full
        if (this.players.size >= lobby.maxPlayers) {
            throw new Error("Lobby is full");
        }

        // check if game already in progress
        if (this.gameState !== "waiting") {
            throw new Error("Game already in progress");
        }

        // create new player object
        const player = new Player(socket, name);

        // check if the lobby is empty, if so make the player the host
        if (this.players.size === 0) {
            player.isHost = true;
            this.host = player.socket.id;
        }

        this.players.set(player.socket.id, player);
    }

    removePlayer(socketId) {
        const player = this.players.get(socketId);
        if (!player) return false;

        if (this.players.size === 1) {
            //close lobby
        } else if (player.isHost && this.players.size > 1) {
            //assign new host
            
        }
    }
}

export class Player {
    constructor(socket, name) {
        this.socket = socket;
        this.name = name;
        this.isReady = false;
        this.score = 0;
        this.isHost = false;
    }
}