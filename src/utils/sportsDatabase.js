// Generate a large dataset of sports matches
export const generateSportsData = () => {
    const tournaments = [
        { name: "International • FIFA Club World Cup", category: "soccer" },
        { name: "International • Champions League", category: "soccer" },
        { name: "International • Europa League", category: "soccer" },
        { name: "International • U21 European Championship", category: "soccer" },
        { name: "England • Premier League", category: "soccer" },
        { name: "Spain • La Liga", category: "soccer" },
        { name: "Italy • Serie A", category: "soccer" },
        { name: "Germany • Bundesliga", category: "soccer" },
        { name: "France • Ligue 1", category: "soccer" },
        { name: "USA • NBA", category: "basketball" },
        { name: "USA • NCAA", category: "basketball" },
        { name: "Europe • Euroleague", category: "basketball" },
        { name: "WTA • WTA Berlin, Germany", category: "tennis" },
        { name: "ATP • Wimbledon", category: "tennis" },
        { name: "ATP • US Open", category: "tennis" },
        { name: "International • T20 World Cup", category: "cricket" },
        { name: "India • IPL", category: "cricket" },
        { name: "USA • NFL", category: "american-football" },
        { name: "USA • NHL", category: "ice-hockey" },
        { name: "USA • MLB", category: "baseball" },
        { name: "International • Handball World Cup", category: "handball" },
        { name: "Formula 1 • Monaco Grand Prix", category: "racing" },
    ]

    const teams = {
        soccer: [
            { name: "Chelsea FC", logo: "/placeholder.svg?height=40&width=40&text=CHE" },
            { name: "Los Angeles FC", logo: "/placeholder.svg?height=40&width=40&text=LAFC" },
            { name: "Boca Juniors", logo: "/placeholder.svg?height=40&width=40&text=BJ" },
            { name: "SL Benfica", logo: "/placeholder.svg?height=40&width=40&text=SLB" },
            { name: "CR Flamengo RJ", logo: "/placeholder.svg?height=40&width=40&text=FLA" },
            { name: "Esperance Sportive de Tunis", logo: "/placeholder.svg?height=40&width=40&text=EST" },
            { name: "Fluminense FC RJ", logo: "/placeholder.svg?height=40&width=40&text=FLU" },
            { name: "Al-Ahly", logo: "/placeholder.svg?height=40&width=40&text=AHL" },
            { name: "Real Madrid", logo: "/placeholder.svg?height=40&width=40&text=RM" },
            { name: "Manchester City", logo: "/placeholder.svg?height=40&width=40&text=MCI" },
            { name: "Liverpool FC", logo: "/placeholder.svg?height=40&width=40&text=LIV" },
            { name: "Arsenal FC", logo: "/placeholder.svg?height=40&width=40&text=ARS" },
            { name: "Barcelona", logo: "/placeholder.svg?height=40&width=40&text=BAR" },
            { name: "Bayern Munich", logo: "/placeholder.svg?height=40&width=40&text=BAY" },
            { name: "PSG", logo: "/placeholder.svg?height=40&width=40&text=PSG" },
            { name: "Juventus", logo: "/placeholder.svg?height=40&width=40&text=JUV" },
            { name: "AC Milan", logo: "/placeholder.svg?height=40&width=40&text=MIL" },
            { name: "Inter Milan", logo: "/placeholder.svg?height=40&width=40&text=INT" },
            { name: "Napoli", logo: "/placeholder.svg?height=40&width=40&text=NAP" },
            { name: "Atletico Madrid", logo: "/placeholder.svg?height=40&width=40&text=ATM" },
        ],
        basketball: [
            { name: "Oklahoma City Thunder", logo: "/placeholder.svg?height=40&width=40&text=OKC" },
            { name: "Indiana Pacers", logo: "/placeholder.svg?height=40&width=40&text=IND" },
            { name: "Los Angeles Lakers", logo: "/placeholder.svg?height=40&width=40&text=LAL" },
            { name: "Boston Celtics", logo: "/placeholder.svg?height=40&width=40&text=BOS" },
            { name: "Golden State Warriors", logo: "/placeholder.svg?height=40&width=40&text=GSW" },
            { name: "Miami Heat", logo: "/placeholder.svg?height=40&width=40&text=MIA" },
            { name: "Chicago Bulls", logo: "/placeholder.svg?height=40&width=40&text=CHI" },
            { name: "Brooklyn Nets", logo: "/placeholder.svg?height=40&width=40&text=BKN" },
            { name: "Dallas Mavericks", logo: "/placeholder.svg?height=40&width=40&text=DAL" },
            { name: "Denver Nuggets", logo: "/placeholder.svg?height=40&width=40&text=DEN" },
        ],
        tennis: [
            { name: "Novak Djokovic", logo: "/placeholder.svg?height=40&width=40&text=ND" },
            { name: "Carlos Alcaraz", logo: "/placeholder.svg?height=40&width=40&text=CA" },
            { name: "Rafael Nadal", logo: "/placeholder.svg?height=40&width=40&text=RN" },
            { name: "Daniil Medvedev", logo: "/placeholder.svg?height=40&width=40&text=DM" },
            { name: "Alexander Zverev", logo: "/placeholder.svg?height=40&width=40&text=AZ" },
            { name: "Rybakina, Elena", logo: "/placeholder.svg?height=40&width=40&text=RE" },
            { name: "Zheng, Qinwen", logo: "/placeholder.svg?height=40&width=40&text=ZQ" },
            { name: "Iga Swiatek", logo: "/placeholder.svg?height=40&width=40&text=IS" },
            { name: "Aryna Sabalenka", logo: "/placeholder.svg?height=40&width=40&text=AS" },
            { name: "Coco Gauff", logo: "/placeholder.svg?height=40&width=40&text=CG" },
        ],
        cricket: [
            { name: "India", logo: "/placeholder.svg?height=40&width=40&text=IND" },
            { name: "Australia", logo: "/placeholder.svg?height=40&width=40&text=AUS" },
            { name: "England", logo: "/placeholder.svg?height=40&width=40&text=ENG" },
            { name: "Pakistan", logo: "/placeholder.svg?height=40&width=40&text=PAK" },
            { name: "New Zealand", logo: "/placeholder.svg?height=40&width=40&text=NZ" },
            { name: "Mumbai Indians", logo: "/placeholder.svg?height=40&width=40&text=MI" },
            { name: "Chennai Super Kings", logo: "/placeholder.svg?height=40&width=40&text=CSK" },
            { name: "Royal Challengers Bangalore", logo: "/placeholder.svg?height=40&width=40&text=RCB" },
            { name: "Kolkata Knight Riders", logo: "/placeholder.svg?height=40&width=40&text=KKR" },
            { name: "Delhi Capitals", logo: "/placeholder.svg?height=40&width=40&text=DC" },
        ],
        "american-football": [
            { name: "Kansas City Chiefs", logo: "/placeholder.svg?height=40&width=40&text=KCC" },
            { name: "San Francisco 49ers", logo: "/placeholder.svg?height=40&width=40&text=SF" },
            { name: "Dallas Cowboys", logo: "/placeholder.svg?height=40&width=40&text=DAL" },
            { name: "Green Bay Packers", logo: "/placeholder.svg?height=40&width=40&text=GB" },
            { name: "New England Patriots", logo: "/placeholder.svg?height=40&width=40&text=NE" },
        ],
        "ice-hockey": [
            { name: "Boston Bruins", logo: "/placeholder.svg?height=40&width=40&text=BB" },
            { name: "Toronto Maple Leafs", logo: "/placeholder.svg?height=40&width=40&text=TML" },
            { name: "Montreal Canadiens", logo: "/placeholder.svg?height=40&width=40&text=MC" },
            { name: "New York Rangers", logo: "/placeholder.svg?height=40&width=40&text=NYR" },
            { name: "Chicago Blackhawks", logo: "/placeholder.svg?height=40&width=40&text=CB" },
        ],
        baseball: [
            { name: "New York Yankees", logo: "/placeholder.svg?height=40&width=40&text=NYY" },
            { name: "Boston Red Sox", logo: "/placeholder.svg?height=40&width=40&text=BRS" },
            { name: "Los Angeles Dodgers", logo: "/placeholder.svg?height=40&width=40&text=LAD" },
            { name: "Chicago Cubs", logo: "/placeholder.svg?height=40&width=40&text=CHC" },
            { name: "Houston Astros", logo: "/placeholder.svg?height=40&width=40&text=HOU" },
        ],
        handball: [
            { name: "Barcelona", logo: "/placeholder.svg?height=40&width=40&text=BAR" },
            { name: "PSG Handball", logo: "/placeholder.svg?height=40&width=40&text=PSG" },
            { name: "THW Kiel", logo: "/placeholder.svg?height=40&width=40&text=THW" },
            { name: "Veszprém", logo: "/placeholder.svg?height=40&width=40&text=VES" },
            { name: "Aalborg Håndbold", logo: "/placeholder.svg?height=40&width=40&text=AAL" },
        ],
        racing: [
            { name: "Red Bull Racing", logo: "/placeholder.svg?height=40&width=40&text=RBR" },
            { name: "Mercedes-AMG", logo: "/placeholder.svg?height=40&width=40&text=MER" },
            { name: "Ferrari", logo: "/placeholder.svg?height=40&width=40&text=FER" },
            { name: "McLaren", logo: "/placeholder.svg?height=40&width=40&text=MCL" },
            { name: "Aston Martin", logo: "/placeholder.svg?height=40&width=40&text=AST" },
        ],
    }

    const times = [
        "Today, 15:00",
        "Today, 18:30",
        "Today, 21:00",
        "Tomorrow, 00:00",
        "Tomorrow, 03:00",
        "Tomorrow, 06:00",
        "Tomorrow, 12:00",
        "Tomorrow, 15:30",
        "Tomorrow, 18:00",
        "Tomorrow, 21:00",
        "In 2 days, 15:00",
        "In 2 days, 18:30",
        "In 2 days, 21:00",
        "In 3 days, 15:00",
    ]

    const matches = []
    let id = 1

    // Generate 120 matches
    for (let i = 0; i < 120; i++) {
        const tournamentIndex = Math.floor(Math.random() * tournaments.length)
        const tournament = tournaments[tournamentIndex]
        const category = tournament.category
        const teamsForCategory = teams[category] || teams.soccer

        // Get two different teams
        const team1Index = Math.floor(Math.random() * teamsForCategory.length)
        let team2Index
        do {
            team2Index = Math.floor(Math.random() * teamsForCategory.length)
        } while (team1Index === team2Index)

        const team1 = teamsForCategory[team1Index]
        const team2 = teamsForCategory[team2Index]

        // Generate odds
        const isFootball = category === "soccer"
        const odds = {}

        if (isFootball) {
            // Football has 1X2 (home, draw, away)
            const homeOdds = (Math.random() * 5 + 1).toFixed(2)
            const drawOdds = (Math.random() * 5 + 1).toFixed(2)
            const awayOdds = (Math.random() * 5 + 1).toFixed(2)
            odds.win = Number.parseFloat(homeOdds)
            odds.draw = Number.parseFloat(drawOdds)
            odds.lose = Number.parseFloat(awayOdds)
        } else {
            // Other sports have just win/lose
            const homeOdds = (Math.random() * 3 + 1).toFixed(2)
            const awayOdds = (Math.random() * 3 + 1).toFixed(2)
            odds.win = Number.parseFloat(homeOdds)
            odds.lose = Number.parseFloat(awayOdds)
        }

        // Determine if match is live
        const isLive = Math.random() < 0.2 // 20% chance of being live
        const status = isLive ? "live" : "upcoming"

        // Generate score for live matches
        let score, minute
        if (isLive) {
            if (isFootball) {
                const homeGoals = Math.floor(Math.random() * 4)
                const awayGoals = Math.floor(Math.random() * 4)
                score = `${homeGoals}-${awayGoals}`
                minute = `${Math.floor(Math.random() * 90 + 1)}'`
            } else if (category === "basketball") {
                const homePoints = Math.floor(Math.random() * 50 + 50)
                const awayPoints = Math.floor(Math.random() * 50 + 50)
                score = `${homePoints}-${awayPoints}`
                minute = `Q${Math.floor(Math.random() * 4 + 1)}`
            } else if (category === "tennis") {
                const sets = Math.floor(Math.random() * 3 + 1)
                const homeWins = Math.floor(Math.random() * sets)
                const awayWins = sets - homeWins
                score = `${homeWins}-${awayWins}`
                minute = `Set ${Math.floor(Math.random() * 3 + 1)}`
            } else {
                score = "In Progress"
                minute = "Live"
            }
        }

        // Create match object
        const match = {
            id: id++,
            tournament: tournament.name,
            time: times[Math.floor(Math.random() * times.length)],
            team1: { ...team1 },
            team2: { ...team2 },
            category: category,
            odds: odds,
            status: status,
            featured: i < 3, // First 3 matches are featured
        }

        // Add score and minute for live matches
        if (isLive) {
            match.score = score
            match.minute = minute
        }

        matches.push(match)
    }

    return matches
}

// Get matches by category
export const getMatchesByCategory = (category, matches) => {
    if (!category || category === "sports") {
        return matches
    }
    return matches.filter((match) => match.category === category)
}

// Get featured matches
export const getFeaturedMatches = (matches) => {
    return matches.filter((match) => match.featured).slice(0, 3)
}

// Get live matches
export const getLiveMatches = (matches) => {
    return matches.filter((match) => match.status === "live")
}

// Search matches
export const searchMatches = (matches, query) => {
    if (!query.trim()) return matches

    return matches.filter(
        (match) =>
            match.team1.name.toLowerCase().includes(query.toLowerCase()) ||
            match.team2.name.toLowerCase().includes(query.toLowerCase()) ||
            match.tournament.toLowerCase().includes(query.toLowerCase()),
    )
}
