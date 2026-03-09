class Match {
    constructor(homeTeam, awayTeam) {
        this.homeTeam = homeTeam
        this.awayTeam = awayTeam
        this.homeScore = 0
        this.awayScore = 0
        this.startTime = Date.now()
    }

    updateScore(homeScore, awayScore) {
        if (homeScore < 0 || awayScore < 0) {
            throw new Error("Score cannot be negative")
        }

        this.homeScore = homeScore
        this.awayScore = awayScore
    }

    getTotalScore() {
        return this.homeScore + this.awayScore
    }
}

module.exports = Match