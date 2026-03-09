const Scoreboard = require("./src/Scoreboard")

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
    const scoreboard = new Scoreboard()

    scoreboard.startMatch("Mexico", "Canada")
    await sleep(2000)
    scoreboard.startMatch("Spain", "Brazil")
    await sleep(2000)
    scoreboard.startMatch("Germany", "France")
    await sleep(2000)
    scoreboard.startMatch("Uruguay", "Italy")
    await sleep(2000)
    scoreboard.startMatch("Argentina", "Australia")

    scoreboard.updateScore("Mexico", "Canada", 0, 5)
    scoreboard.updateScore("Spain", "Brazil", 10, 2)
    scoreboard.updateScore("Germany", "France", 2, 2)
    scoreboard.updateScore("Uruguay", "Italy", 6, 6)
    scoreboard.updateScore("Argentina", "Australia", 3, 1)

    const summary = scoreboard.getSummary()

    summary.forEach((match) => {
        console.log(
            `${match.homeTeam} ${match.homeScore} - ${match.awayScore} ${match.awayTeam} (startedAt - ${new Date(match.startTime).toISOString()})`
        )
    })
})()



