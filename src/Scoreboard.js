const Match = require("./Match")

class Scoreboard {
    constructor() {
        this.matches = []
    }

    startMatch(homeTeam, awayTeam) {
        const exists = this.matches.find(
            (m) => m.homeTeam === homeTeam && m.awayTeam === awayTeam
        )

        if (exists) {
            throw new Error("Match already started")
        }

        const match = new Match(homeTeam, awayTeam)

        this.matches.push(match)

        return match
    }

    updateScore(homeTeam, awayTeam, homeScore, awayScore) {
        const match = this.matches.find(
            (m) => m.homeTeam === homeTeam && m.awayTeam === awayTeam
        )

        if (!match) {
            throw new Error("Match not found")
        }

        match.updateScore(homeScore, awayScore)
    }

    finishMatch(homeTeam, awayTeam) {
        const index = this.matches.findIndex(
            (m) => m.homeTeam === homeTeam && m.awayTeam === awayTeam
        )

        if (index === -1) {
            throw new Error("Match not found")
        }

        this.matches.splice(index, 1)
    }

    getSummary() {
        return [...this.matches].sort((a, b) => {
            const scoreDiff = b.getTotalScore() - a.getTotalScore()

            if (scoreDiff !== 0) {
                return scoreDiff
            }

            return b.startTime - a.startTime
        })
    }
}

module.exports = Scoreboard