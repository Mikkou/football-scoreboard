const Scoreboard = require("../src/Scoreboard")

describe("Scoreboard", () => {
    let scoreboard

    beforeEach(() => {
        scoreboard = new Scoreboard()
    })

    test("should start a match with score 0-0", () => {
        const match = scoreboard.startMatch("Mexico", "Canada")

        expect(match.homeScore).toBe(0)
        expect(match.awayScore).toBe(0)
    })

    test("should update match score", () => {
        scoreboard.startMatch("Mexico", "Canada")

        scoreboard.updateScore("Mexico", "Canada", 1, 2)

        const summary = scoreboard.getSummary()

        expect(summary[0].homeScore).toBe(1)
        expect(summary[0].awayScore).toBe(2)
    })

    test("should finish match", () => {
        scoreboard.startMatch("Mexico", "Canada")

        scoreboard.finishMatch("Mexico", "Canada")

        expect(scoreboard.getSummary().length).toBe(0)
    })

    test("should sort matches by total score", () => {
        scoreboard.startMatch("Mexico", "Canada")
        scoreboard.startMatch("Spain", "Brazil")

        scoreboard.updateScore("Mexico", "Canada", 0, 5)
        scoreboard.updateScore("Spain", "Brazil", 10, 2)

        const summary = scoreboard.getSummary()

        expect(summary[0].homeTeam).toBe("Spain")
    })
})