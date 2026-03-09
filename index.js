const Scoreboard = require("./src/Scoreboard")

const scoreboard = new Scoreboard()

scoreboard.startMatch("Mexico", "Canada")
scoreboard.startMatch("Spain", "Brazil")
scoreboard.startMatch("Germany", "France")
scoreboard.startMatch("Uruguay", "Italy")
scoreboard.startMatch("Argentina", "Australia")

scoreboard.updateScore("Mexico", "Canada", 0, 5)
scoreboard.updateScore("Spain", "Brazil", 10, 2)
scoreboard.updateScore("Germany", "France", 2, 2)
scoreboard.updateScore("Uruguay", "Italy", 6, 6)
scoreboard.updateScore("Argentina", "Australia", 3, 1)

const summary = scoreboard.getSummary()

summary.forEach((match) => {
    console.log(
        `${match.homeTeam} ${match.homeScore} - ${match.awayScore} ${match.awayTeam}`
    )
})