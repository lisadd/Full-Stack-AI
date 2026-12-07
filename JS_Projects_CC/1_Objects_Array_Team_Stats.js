const team = {
  // Create _players array:
  _players: [
    {
      firstName: 'John',
      lastName: 'Stevens',
      age: 21,
    }, 
    {
      firstName: 'Sarah',
      lastName: 'Paul',
      age: 24,
    },
    {
      firstName: 'Jane',
      lastName: 'Good',
      age: 25,
    }],
  _games: [
    {
      opponent: 'Thunder', 
      teamPoints: 101,
      opponentPoints: 120,
    },
    {
      opponent: 'Dreams', 
      teamPoints: 98,
      opponentPoints: 99,
    },
    {
      opponent: 'Spurs', 
      teamPoints: 128,
      opponentPoints: 78,
    }],
  // Create Getter for player:
  get players() {
    return this._players
  },
  // Create Getter for games:
  get games() {
    return this._games
  },
  // Create Object:
  addPlayer(newFirstName, newLastName,newAge) {
    player = {
      firstName: newFirstName,
      lastName: newLastName,
      age: newAge
    };
    this._players.push(player);
  },
  addGame(newOpponent, newTeamPoints, newOppenentPoints) {
    game = {
      opponent: newOpponent, 
      teamPoints: newTeamPoints,
      opponentPoints: newOppenentPoints,
    }
    this._games.push(game)
  },
}


team.addPlayer('Bugs', 'Bunny', 76)
console.log(team._players)
team.addGame('Titans', 100, 98)
console.log(team._games)
