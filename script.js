// ============================================
// CRICKET MATCH DATA STRUCTURE
// ============================================
let cricketMatchData = {
    matchId: 1,
    team1Id: 1,
    team2Id: 2,
    currentInnings: 1,
    totalOvers: 20,
    // Team 1 Batting (Titans)
    team1: {
        name: "The Titans",
        batting: {
            totalRuns: 0,
            wickets: 0,
            overs: 0,
            balls: 0,
            extras: {
                wide: 0,
                noBall: 0,
                legBye: 0,
                bye: 0
            },
            batsmen: [],
            fallOfWickets: [],
            last6Balls: []
        },
        bowling: {
            bowlers: []
        }
    },
    // Team 2 Bowling (Warriors)
   // Team 2 Bowling (Warriors)
    team2: {
        name: "The Warriors",
        batting: {
            totalRuns: 0,
            wickets: 0,
            overs: 0,
            balls: 0,
            extras: {
                wide: 0,
                noBall: 0,
                legBye: 0,
                bye: 0
            },
            batsmen: [],
            fallOfWickets: [],
            last6Balls: []
        },
        bowling: {
            bowlers: []
        }
    },
    currentBowler: null,
    currentBatsmen: [],
    commentary: [],
    partnership: {
        runs: 0,
        balls: 0
    },
    matchStatus: "Team 1 Batting",
    target: null
};

// ============================================
// GAME DATA - EDIT THIS DATA
// ============================================
let gamesData = [
    {
        id: 1,
        gameName: "Cricket Tournament",
        gameIcon: "🏏",
        teams: [
            { id: 1, teamName: "The Titans", captain: "Nitesh", members: ["Rahul", "Rohit", "Virat", "Dhoni", "Pandya", "Amit", "Suresh", "Ramesh", "Mahesh", "Sanjay"], score: 120 },
            { id: 2, teamName: "The Warriors", captain: "Vikki", members: ["Amit", "Suresh", "Ramesh", "Mahesh", "Sanjay", "Rahul", "Rohit", "Virat", "Dhoni", "Pandya"], score: 115 }
        ]
    },
    {
        id: 2,
        gameName: "Basketball Finals",
        gameIcon: "🏀",
        teams: [
            { id: 3, teamName: "Dunk Masters", captain: "Sakshi Singh", members: ["Sakshi", "Priya", "Neha", "Anjali"], score: 45 },
            { id: 4, teamName: "Net Blazers", captain: "Kiran Desai", members: ["Kiran", "Lara", "Mona", "Tina"], score: 48 }
        ]
    },
    {
        id: 3,
        gameName: "Volleyball Match",
        gameIcon: "🏐",
        teams: [
            { id: 5, teamName: "Spike Kings", captain: "Arjun Reddy", members: ["Arjun", "Karthik", "Naveen", "Prashanth", "Siddhu"], score: 25 },
            { id: 6, teamName: "Block Busters", captain: "Sneha Kumari", members: ["Sneha", "Riya", "Ananya", "Divya", "Meera"], score: 22 }
        ]
    },
    {
        id: 4,
        gameName: "Football Championship",
        gameIcon: "⚽",
        teams: [
            { id: 7, teamName: "Goal Getters", captain: "Vikram Singh", members: ["Vikram", "Rohan", "Arjun", "Sameer", "Kabir", "Nikhil"], score: 3 },
            { id: 8, teamName: "Strikers United", captain: "Hrithik Sharma", members: ["Hrithik", "Aryan", "Dev", "Karan", "Ishaan", "Parth"], score: 2 }
        ]
    },
    {
        id: 5,
        gameName: "Chess Tournament",
        gameIcon: "♟️",
        teams: [
            { id: 9, teamName: "Checkmate Kings", captain: "Priya Gupta", members: ["Priya", "Ananya", "Shreya", "Kavya"], score: 7 },
            { id: 10, teamName: "Knight Riders", captain: "Deepika Patel", members: ["Deepika", "Radhika", "Madhuri", "Sonia"], score: 5 }
        ]
    },
    {
        id: 6,
        gameName: "Table Tennis",
        gameIcon: "🏓",
        teams: [
            { id: 11, teamName: "Smash Stars", captain: "Rohan Mehta", members: ["Rohan", "Raj", "Amit", "Sanjay"], score: 11 },
            { id: 12, teamName: "Spin Masters", captain: "Nikhil Kumar", members: ["Nikhil", "Vikram", "Rahul", "Ajay"], score: 9 }
        ]
    },
    {
        id: 7,
        gameName: "Badminton Singles",
        gameIcon: "🏸",
        teams: [
            { id: 13, teamName: "Smash Kings", captain: "Suresh Raina", members: ["Suresh"], score: 21 },
            { id: 14, teamName: "Drop Shot Divas", captain: "Saina Nehwal", members: ["Saina"], score: 19 }
        ]
    },
    {
        id: 8,
        gameName: "Kabbadi League",
        gameIcon: "🏉",
        teams: [
            { id: 15, teamName: "Raiders United", captain: "Rohit Kumar", members: ["Rohit", "Mohit", "Rahul", "Amit", "Sanjay", "Vikram"], score: 28 },
            { id: 16, teamName: "Defenders Club", captain: "Dhanraj Pillay", members: ["Dhanraj", "Sandeep", "Gurpreet", "Ranjit", "Navpreet", "Sarabjit"], score: 25 }
        ]
    }
];

// ============================================
// INITIALIZE CRICKET MATCH
// ============================================
function initializeCricketMatch() {
    // Initialize Team 1 Batsmen
    cricketMatchData.team1.batting.batsmen = [
        {
            id: 1,
            name: "Rahul",
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            strikeRate: 0,
            status: "not out",
            dismissal: null
        },
        {
            id: 2,
            name: "Rohit",
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            strikeRate: 0,
            status: "not out",
            dismissal: null
        }
    ];
    
    // Initialize Team 2 Bowler
    cricketMatchData.team2.bowling.bowlers = [
        {
            id: 1,
            name: "Vikki",
            overs: 0,
            maidens: 0,
            runs: 0,
            wickets: 0,
            economy: 0
        }
    ];
    
    cricketMatchData.currentBowler = cricketMatchData.team2.bowling.bowlers[0];
    cricketMatchData.currentBatsmen = cricketMatchData.team1.batting.batsmen;
    
    addCommentary("🏏 Match Started! The Titans are batting first.");
    addCommentary("🎯 Target: " + (cricketMatchData.totalOvers * 8) + " runs in " + cricketMatchData.totalOvers + " overs");
}

// ============================================
// BALL-BY-BALL SCORING FUNCTIONS
// ============================================
function addRuns(runs) {
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    const currentBowling = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team2.bowling : cricketMatchData.team1.bowling;
    
    // Update team total
    currentBatting.totalRuns += runs;
    
    // Update current batsman
    const striker = cricketMatchData.currentBatsmen[0];
    striker.runs += runs;
    striker.balls += 1;
    
    if (runs === 4) striker.fours += 1;
    if (runs === 6) striker.sixes += 1;
    
    // Update strike rate
    striker.strikeRate = ((striker.runs / striker.balls) * 100).toFixed(2);
    
    // Update bowler stats
    cricketMatchData.currentBowler.runs += runs;
    cricketMatchData.currentBowler.overs = calculateOvers(cricketMatchData.currentBowler);
    cricketMatchData.currentBowler.economy = (cricketMatchData.currentBowler.runs / 
        (cricketMatchData.currentBowler.overs + (cricketMatchData.currentBowler.overs % 1 * 0.6))).toFixed(2);
    
    // Update partnership
    cricketMatchData.partnership.runs += runs;
    cricketMatchData.partnership.balls += 1;
    
    // Update ball count
    currentBatting.balls += 1;
    currentBatting.overs = calculateOversFromBalls(currentBatting.balls);
    
    // Add to last 6 balls
    currentBatting.last6Balls.push({
        runs: runs,
        type: 'runs',
        description: runs + " runs"
    });
    
    // Keep only last 6 balls
    if (currentBatting.last6Balls.length > 6) {
        currentBatting.last6Balls.shift();
    }
    
    // Add commentary
    let commentaryText = "";
    if (runs === 4) {
        commentaryText = "💥 FOUR! " + striker.name + " hits it through the boundary!";
    } else if (runs === 6) {
        commentaryText = "🚀 SIX! " + striker.name + " sends it into the stands!";
    } else {
        commentaryText = "🏃 " + striker.name + " takes " + runs + " run(s)";
    }
    
    addCommentary(commentaryText);
    
    // Check for over completion
    if (currentBatting.balls % 6 === 0) {
        addCommentary("🔄 Over Complete! Score: " + currentBatting.totalRuns + "/" + currentBatting.wickets);
        changeStrike();
    }
    
    updateScoreboard();
    showCricketSuccess();
}

function addWide() {
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    
    // Update team total
    currentBatting.totalRuns += 1;
    currentBatting.extras.wide += 1;
    
    // Update bowler stats
    cricketMatchData.currentBowler.runs += 1;
    
    // Update partnership
    cricketMatchData.partnership.runs += 1;
    
    // Add to last 6 balls
    currentBatting.last6Balls.push({
        runs: 1,
        type: 'wide',
        description: "Wide"
    });
    
    // Keep only last 6 balls (but don't count wide in ball count)
    if (currentBatting.last6Balls.length > 6) {
        currentBatting.last6Balls.shift();
    }
    
    addCommentary("↔️ WIDE! Extra run awarded. Total: " + currentBatting.totalRuns);
    
    updateScoreboard();
    showCricketSuccess();
}

function addNoBall() {
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    
    // Update team total
    currentBatting.totalRuns += 1;
    currentBatting.extras.noBall += 1;
    
    // Update bowler stats
    cricketMatchData.currentBowler.runs += 1;
    cricketMatchData.currentBowler.overs = calculateOvers(cricketMatchData.currentBowler);
    
    // Update partnership
    cricketMatchData.partnership.runs += 1;
    
    // Add to last 6 balls
    currentBatting.last6Balls.push({
        runs: 1,
        type: 'noball',
        description: "No Ball"
    });
    
    // Keep only last 6 balls (but don't count no ball in ball count)
    if (currentBatting.last6Balls.length > 6) {
        currentBatting.last6Balls.shift();
    }
    
    addCommentary("🚫 NO BALL! Free hit coming up. Extra run awarded.");
    
    updateScoreboard();
    showCricketSuccess();
}

// ============================================
// WICKET FUNCTIONS
// ============================================
let selectedWicketType = null;

function openWicketModal() {
    const modal = document.getElementById('wicket-modal');
    modal.style.display = 'flex';
    
    // Populate bowler dropdown
    const bowlerSelect = document.getElementById('wicket-bowler');
    bowlerSelect.innerHTML = '<option value="">Select Bowler</option>';
    
    const currentBowling = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team2.bowling : cricketMatchData.team1.bowling;
    
    currentBowling.bowlers.forEach(bowler => {
        const option = document.createElement('option');
        option.value = bowler.id;
        option.textContent = bowler.name;
        bowlerSelect.appendChild(option);
    });
}

function closeWicketModal() {
    const modal = document.getElementById('wicket-modal');
    modal.style.display = 'none';
    selectedWicketType = null;
    
    // Reset all buttons
    document.querySelectorAll('.wicket-type-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}

function selectWicketType(type, btn) {
    selectedWicketType = type;
    
    // Remove selected class from all buttons
    document.querySelectorAll('.wicket-type-btn').forEach(b => {
        b.classList.remove('selected');
    });
    
    // Add selected class to clicked button
    btn.classList.add('selected');
}

function submitWicket() {
    if (!selectedWicketType) {
        alert('Please select how the batsman got out!');
        return;
    }
    
    const bowlerId = document.getElementById('wicket-bowler').value;
    const fielder = document.getElementById('wicket-fielder').value;
    
    if (!bowlerId) {
        alert('Please select the bowler!');
        return;
    }
    
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    const currentBowling = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team2.bowling : cricketMatchData.team1.bowling;
    
    // Get the dismissed batsman
    const dismissedBatsman = cricketMatchData.currentBatsmen[0];
    dismissedBatsman.status = "out";
    
    // Create dismissal info
    let dismissalText = selectedWicketType;
    if (fielder) {
        dismissalText += " b " + cricketMatchData.currentBowler.name + " c " + fielder;
    } else {
        dismissalText += " b " + cricketMatchData.currentBowler.name;
    }
    
    dismissedBatsman.dismissal = dismissalText;
    
    // Add to fall of wickets
    currentBatting.fallOfWickets.push({
        wicket: currentBatting.wickets + 1,
        score: currentBatting.totalRuns,
        batsman: dismissedBatsman.name
    });
    
    // Update team stats
    currentBatting.wickets += 1;
    currentBatting.balls += 1;
    currentBatting.overs = calculateOversFromBalls(currentBatting.balls);
    
    // Update bowler stats
    cricketMatchData.currentBowler.wickets += 1;
    cricketMatchData.currentBowler.overs = calculateOvers(cricketMatchData.currentBowler);
    
    // Update partnership
    cricketMatchData.partnership.balls += 1;
    
    // Add to last 6 balls
    currentBatting.last6Balls.push({
        runs: 0,
        type: 'wicket',
        description: "WICKET!"
    });
    
    // Keep only last 6 balls
    if (currentBatting.last6Balls.length > 6) {
        currentBatting.last6Balls.shift();
    }
    
    // Add commentary
    let commentaryText = "🎯 WICKET! " + dismissedBatsman.name + " is out " + dismissalText;
    addCommentary(commentaryText);
    
    // Reset partnership
    cricketMatchData.partnership.runs = 0;
    cricketMatchData.partnership.balls = 0;
    
    // Check if all out or innings complete
    if (currentBatting.wickets >= 10 || currentBatting.balls >= cricketMatchData.totalOvers * 6) {
        endInnings();
    } else {
        // Open new batsman modal
        openNewBatsmanModal();
    }
    
    updateScoreboard();
    closeWicketModal();
}

// ============================================
// NEW BATSMAN FUNCTIONS
// ============================================
function openNewBatsmanModal() {
    const modal = document.getElementById('new-batsman-modal');
    modal.style.display = 'flex';
    
    const playerList = document.getElementById('available-batsmen-list');
    playerList.innerHTML = '';
    
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    
    const team = cricketMatchData.currentInnings === 1 ? 
        gamesData[0].teams[0] : gamesData[0].teams[1];
    
    // Get players who are not out and not currently batting
    const availablePlayers = team.members.filter(member => {
        return !currentBatting.batsmen.some(batsman => 
            batsman.name === member && batsman.status !== "out"
        );
    });
    
    if (availablePlayers.length === 0) {
        playerList.innerHTML = '<p style="padding: 15px; color: #64748b;">No more players available!</p>';
    } else {
        availablePlayers.forEach(player => {
            const div = document.createElement('div');
            div.className = 'player-option';
            div.innerHTML = '<strong>' + player + '</strong>';
            div.onclick = () => selectNewBatsman(player);
            playerList.appendChild(div);
        });
    }
}

function closeNewBatsmanModal() {
    const modal = document.getElementById('new-batsman-modal');
    modal.style.display = 'none';
}

function selectNewBatsman(playerName) {
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    
    // Create new batsman
    const newBatsman = {
        id: currentBatting.batsmen.length + 1,
        name: playerName,
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        strikeRate: 0,
        status: "not out",
        dismissal: null
    };
    
    // Add to batsmen list
    currentBatting.batsmen.push(newBatsman);
    
    // Update current batsmen (non-striker becomes striker)
    cricketMatchData.currentBatsmen = [
        newBatsman,
        cricketMatchData.currentBatsmen[1]
    ];
    
    addCommentary("👤 New batsman " + playerName + " comes to the crease.");
    
    closeNewBatsmanModal();
    updateScoreboard();
}

// ============================================
// HELPER FUNCTIONS
// ============================================
function calculateOvers(bowler) {
    const overs = Math.floor(bowler.overs) + (bowler.overs % 1);
    return overs;
}

function calculateOversFromBalls(balls) {
    const overs = Math.floor(balls / 6) + (balls % 6) / 10;
    return overs;
}

function changeStrike() {
    // Swap current batsmen
    const temp = cricketMatchData.currentBatsmen[0];
    cricketMatchData.currentBatsmen[0] = cricketMatchData.currentBatsmen[1];
    cricketMatchData.currentBatsmen[1] = temp;
    
    addCommentary("🔄 Strike rotated!");
}

function addCommentary(text) {
    const ballNumber = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting.balls + 1 : 
        cricketMatchData.team2.batting.balls + 1;
    
    cricketMatchData.commentary.unshift({
        ball: ballNumber,
        text: text,
        timestamp: new Date().toLocaleTimeString()
    });
    
    // Keep only last 50 commentary items
    if (cricketMatchData.commentary.length > 50) {
        cricketMatchData.commentary.pop();
    }
}

// ============================================
// END INNINGS FUNCTION
// ============================================
function endInnings() {
    if (cricketMatchData.currentInnings === 1) {
        addCommentary("🏁 Innings Break! The Titans have scored " + 
            cricketMatchData.team1.batting.totalRuns + "/" + cricketMatchData.team1.batting.wickets + 
            " in " + cricketMatchData.team1.batting.overs + " overs");
        
        // Set target for team 2
        cricketMatchData.target = cricketMatchData.team1.batting.totalRuns + 1;
        cricketMatchData.matchStatus = "Team 2 Batting - Target: " + cricketMatchData.target;
        
        // Switch innings
        cricketMatchData.currentInnings = 2;
        
        // Initialize Team 2 batting
        cricketMatchData.team2.batting.batsmen = [
            {
                id: 1,
                name: "Amit",
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                strikeRate: 0,
                status: "not out",
                dismissal: null
            },
            {
                id: 2,
                name: "Suresh",
                runs: 0,
                balls: 0,
                fours: 0,
                sixes: 0,
                strikeRate: 0,
                status: "not out",
                dismissal: null
            }
        ];
        
        // Initialize Team 1 bowling
        cricketMatchData.team1.bowling.bowlers = [
            {
                id: 1,
                name: "Nitesh",
                overs: 0,
                maidens: 0,
                runs: 0,
                wickets: 0,
                economy: 0
            }
        ];
        
        cricketMatchData.currentBowler = cricketMatchData.team1.bowling.bowlers[0];
        cricketMatchData.currentBatsmen = cricketMatchData.team2.batting.batsmen;
        cricketMatchData.partnership.runs = 0;
        cricketMatchData.partnership.balls = 0;
        
        addCommentary("🎯 Target: " + cricketMatchData.target + " runs in " + cricketMatchData.totalOvers + " overs");
    } else {
        // Match ended
        const winner = cricketMatchData.team2.batting.totalRuns >= cricketMatchData.target ? 
            "The Warriors" : "The Titans";
        
        addCommentary("🏁 MATCH ENDED! " + winner + " wins!");
        addCommentary("Final Score: Titans " + cricketMatchData.team1.batting.totalRuns + 
            " - Warriors " + cricketMatchData.team2.batting.totalRuns);
        
        cricketMatchData.matchStatus = "Match Ended - " + winner + " Wins!";
    }
}

// ============================================
// UPDATE CRICKET SCOREBOARD
// ============================================
function updateScoreboard() {
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    
    // Update score display if exists
    const scoreDisplay = document.getElementById('cricket-live-score');
    if (scoreDisplay) {
        scoreDisplay.innerHTML = `
            <div class="live-scoreboard">
                <div class="match-info">
                    <div class="team-name">${cricketMatchData.currentInnings === 1 ? 'The Titans' : 'The Warriors'}</div>
                    <div class="vs">vs</div>
                    <div class="team-name">${cricketMatchData.currentInnings === 1 ? 'The Warriors' : 'The Titans'}</div>
                </div>
                <div class="main-score">
                    <div class="score-value">${currentBatting.totalRuns}</div>
                    <div class="wickets-loss">/${currentBatting.wickets}</div>
                </div>
                <div class="current-overs">
                    ${currentBatting.overs.toFixed(1)} overs | Target: ${cricketMatchData.target || 'Yet to set'}
                </div>
            </div>
        `;
    }
    
    // Update current batsmen display
    const batsmenDisplay = document.getElementById('current-batsmen-display');
    if (batsmenDisplay) {
        batsmenDisplay.innerHTML = '';
        cricketMatchData.currentBatsmen.forEach((batsman, index) => {
            const isStriker = index === 0;
            batsmenDisplay.innerHTML += `
                <div class="batsman-card" style="${isStriker ? 'border-left: 4px solid #10b981;' : ''}">
                    <div class="batsman-info">
                        <h5>${batsman.name} ${isStriker ? '🎯' : ''}</h5>
                        <span>${batsman.status === 'out' ? 'Out' : 'Not Out'}</span>
                    </div>
                    <div class="batsman-runs">
                        <div class="runs">${batsman.runs}</div>
                        <div class="balls">${batsman.balls} balls | SR: ${batsman.strikeRate}</div>
                    </div>
                </div>
            `;
        });
    }
    
    // Update bowler display
    const bowlerDisplay = document.getElementById('current-bowler-display');
    if (bowlerDisplay) {
        bowlerDisplay.innerHTML = `
            <div class="bowler-card">
                <div class="bowler-info">
                    <h5>${cricketMatchData.currentBowler.name} 🎳</h5>
                    <span>Current Bowler</span>
                </div>
                <div class="bowler-stats">
                    <div class="overs">${cricketMatchData.currentBowler.overs.toFixed(1)} overs</div>
                    <div class="figures">${cricketMatchData.currentBowler.wickets}/${cricketMatchData.currentBowler.runs} | Econ: ${cricketMatchData.currentBowler.economy}</div>
                </div>
            </div>
        `;
    }
    
    // Update partnership display
    const partnershipDisplay = document.getElementById('partnership-display');
    if (partnershipDisplay) {
        partnershipDisplay.innerHTML = `
            <div class="partnership-display">
                <div>
                    <div class="partnership-runs">${cricketMatchData.partnership.runs} runs</div>
                    <div class="partnership-balls">Partnership</div>
                </div>
                <div>
                    <div class="partnership-runs">${cricketMatchData.partnership.balls} balls</div>
                    <div class="partnership-balls">Duration</div>
                </div>
            </div>
        `;
    }
    
    // Update last 6 balls
    const lastBallsDisplay = document.getElementById('last-balls-display');
    if (lastBallsDisplay) {
        lastBallsDisplay.innerHTML = '<div class="balls-display">';
        currentBatting.last6Balls.forEach(ball => {
            let ballClass = 'ball-' + ball.runs;
            if (ball.type === 'wicket') ballClass = 'ball-wicket';
            if (ball.type === 'wide') ballClass = 'ball-nb';
            if (ball.type === 'noball') ballClass = 'ball-wd';
            
            lastBallsDisplay.innerHTML += `<div class="ball-item ${ballClass}">${ball.runs}</div>`;
        });
        lastBallsDisplay.innerHTML += '</div>';
    }
    
    // Update fall of wickets
    const fallWicketsDisplay = document.getElementById('fall-wickets-display');
    if (fallWicketsDisplay) {
        fallWicketsDisplay.innerHTML = '<div class="wicket-fall-list">';
        currentBatting.fallOfWickets.forEach(wicket => {
            fallWicketsDisplay.innerHTML += `
                <div class="wicket-fall-item">
                    <span class="score">${wicket.score}-${wicket.wicket}</span>
                    <span class="player">(${wicket.batsman})</span>
                </div>
            `;
        });
        fallWicketsDisplay.innerHTML += '</div>';
    }
    
    // Update extras
    const extrasDisplay = document.getElementById('extras-display');
    if (extrasDisplay) {
        extrasDisplay.innerHTML = `
            <div class="extras-values">
                <div class="extra-item">
                    <span class="label">Wides:</span>
                    <span class="value">${currentBatting.extras.wide}</span>
                </div>
                <div class="extra-item">
                    <span class="label">No Balls:</span>
                    <span class="value">${currentBatting.extras.noBall}</span>
                </div>
                <div class="extra-item">
                    <span class="label">Leg Byes:</span>
                    <span class="value">${currentBatting.extras.legBye}</span>
                </div>
                <div class="extra-item">
                    <span class="label">Byes:</span>
                    <span class="value">${currentBatting.extras.bye}</span>
                </div>
            </div>
        `;
    }
    
    // Update commentary
    const commentaryDisplay = document.getElementById('commentary-display');
    if (commentaryDisplay) {
        commentaryDisplay.innerHTML = '';
        cricketMatchData.commentary.forEach(comment => {
            commentaryDisplay.innerHTML += `
                <div class="commentary-item">
                    <div class="ball-number">${comment.ball}</div>
                    <div class="commentary-text">${comment.text}</div>
                </div>
            `;
        });
    }
    
    // Update match status
    const statusDisplay = document.getElementById('match-status-display');
    if (statusDisplay) {
        statusDisplay.innerHTML = `
            <div class="match-status">
                <div class="status-icon">📊</div>
                <div class="status-text">${cricketMatchData.matchStatus}</div>
            </div>
        `;
    }
}

// ============================================
// SHOW SUCCESS MESSAGE
// ============================================
function showCricketSuccess() {
    const successDiv = document.getElementById('cricket-success');
    if (successDiv) {
        successDiv.style.display = 'block';
        successDiv.innerHTML = '✅ Score Updated Successfully!';
        
        setTimeout(() => {
            successDiv.style.display = 'none';
        }, 3000);
    }
}

// ============================================
// PAGE NAVIGATION
// ============================================
function showPage(page) {
    document.getElementById('scoreboard-page').style.display = 'none';
    document.getElementById('admin-page').style.display = 'none';
    
    document.getElementById('btn-scoreboard').style.background = 'white';
    document.getElementById('btn-scoreboard').style.color = '#1e293b';
    document.getElementById('btn-scoreboard').style.border = '2px solid #e2e8f0';
    document.getElementById('btn-admin').style.background = 'white';
    document.getElementById('btn-admin').style.color = '#1e293b';
    document.getElementById('btn-admin').style.border = '2px solid #e2e8f0';
    
    if (page === 'scoreboard') {
        document.getElementById('scoreboard-page').style.display = 'block';
        document.getElementById('btn-scoreboard').style.background = 'linear-gradient(135deg, #6366f1, #4f46e5)';
        document.getElementById('btn-scoreboard').style.color = 'white';
        document.getElementById('btn-scoreboard').style.border = 'none';
        loadScoreboard();
    } else {
        document.getElementById('admin-page').style.display = 'block';
        document.getElementById('btn-admin').style.background = 'linear-gradient(135deg, #6366f1, #4f46e5)';
        document.getElementById('btn-admin').style.color = 'white';
        document.getElementById('btn-admin').style.border = 'none';
        loadAdminPanel();
    }
}

// ============================================
// LOAD SCOREBOARD
// ============================================
function loadScoreboard() {
    const content = document.getElementById('scoreboard-content');
    
    let html = '';
    
    // Add Cricket Match Live Scoreboard
    html += '<div style="background: white; border-radius: 20px; padding: 30px; margin-bottom: 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.15);">';
    html += '<div style="display: flex; align-items: center; gap: 20px; margin-bottom: 25px; padding-bottom: 20px; border-bottom: 2px solid #f1f5f9;">';
    html += '<div style="width: 60px; height: 60px; background: linear-gradient(135deg, #ef4444, #dc2626); border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 28px;">🏏</div>';
    html += '<div>';
    html += '<h3 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #1e293b;">Live Cricket Match</h3>';
    html += '<span style="font-size: 0.9rem; color: #64748b;">T20 League Final 2024</span>';
    html += '</div>';
    html += '</div>';
    
    // Match Status
    html += '<div id="match-status-display">';
    html += '<div class="match-status">';
    html += '<div class="status-icon">📊</div>';
    html += '<div class="status-text">' + cricketMatchData.matchStatus + '</div>';
    html += '</div>';
    html += '</div>';
    
    // Live Score Display
    html += '<div id="cricket-live-score">';
    const currentBatting = cricketMatchData.currentInnings === 1 ? 
        cricketMatchData.team1.batting : cricketMatchData.team2.batting;
    
    html += '<div class="live-scoreboard">';
    html += '<div class="match-info">';
    html += '<div class="team-name">The Titans</div>';
    html += '<div class="vs">vs</div>';
    html += '<div class="team-name">The Warriors</div>';
    html += '</div>';
    html += '<div class="main-score">';
    html += '<div class="score-value">' + currentBatting.totalRuns + '</div>';
    html += '<div class="wickets-loss">/' + currentBatting.wickets + '</div>';
    html += '</div>';
    html += '<div class="current-overs">';
        html += currentBatting.overs.toFixed(1) + ' overs | Target: ' + (cricketMatchData.target || 'Yet to set');
    html += '</div>';
    html += '</div>';
    html += '</div>';
    
    // Current Batsmen
    html += '<div class="current-batsmen">';
    html += '<h4><i class="fas fa-users"></i> Current Batsmen</h4>';
    html += '<div id="current-batsmen-display">';
    
    cricketMatchData.currentBatsmen.forEach((batsman, index) => {
        const isStriker = index === 0;
        html += '<div class="batsman-card" style="' + (isStriker ? 'border-left: 4px solid #10b981;' : '') + '">';
        html += '<div class="batsman-info">';
        html += '<h5>' + batsman.name + ' ' + (isStriker ? '🎯' : '') + '</h5>';
        html += '<span>' + (batsman.status === 'out' ? 'Out' : 'Not Out') + '</span>';
        html += '</div>';
        html += '<div class="batsman-runs">';
        html += '<div class="runs">' + batsman.runs + '</div>';
        html += '<div class="balls">' + batsman.balls + ' balls | SR: ' + batsman.strikeRate + '</div>';
        html += '</div>';
        html += '</div>';
    });
    
    html += '</div>';
    html += '</div>';
    
    // Current Bowler
    html += '<div style="background: linear-gradient(135deg, #fef3c7, #fde68a); border-radius: 12px; padding: 20px; margin-bottom: 20px; border: 2px solid #f59e0b;">';
    html += '<h4 style="margin: 0 0 15px 0; color: #92400e; display: flex; align-items: center; gap: 8px;"><i class="fas fa-bowling-ball"></i> Current Bowler</h4>';
    html += '<div id="current-bowler-display">';
    html += '<div class="bowler-card">';
    html += '<div class="bowler-info">';
    html += '<h5>' + cricketMatchData.currentBowler.name + ' 🎳</h5>';
    html += '<span>Current Bowler</span>';
    html += '</div>';
    html += '<div class="bowler-stats">';
    html += '<div class="overs">' + cricketMatchData.currentBowler.overs.toFixed(1) + ' overs</div>';
    html += '<div class="figures">' + cricketMatchData.currentBowler.wickets + '/' + cricketMatchData.currentBowler.runs + ' | Econ: ' + cricketMatchData.currentBowler.economy + '</div>';
    html += '</div>';
    html += '</div>';
    html += '</div>';
    html += '</div>';
    
    // Partnership Display
    html += '<div id="partnership-display">';
    html += '<div class="partnership-display">';
    html += '<div>';
    html += '<div class="partnership-runs">' + cricketMatchData.partnership.runs + ' runs</div>';
    html += '<div class="partnership-balls">Partnership</div>';
    html += '</div>';
    html += '<div>';
    html += '<div class="partnership-runs">' + cricketMatchData.partnership.balls + ' balls</div>';
    html += '<div class="partnership-balls">Duration</div>';
    html += '</div>';
    html += '</div>';
    html += '</div>';
    
    // Last 6 Balls
    html += '<div class="last-balls">';
    html += '<h4><i class="fas fa-history"></i> Last 6 Balls</h4>';
    html += '<div id="last-balls-display">';
    html += '<div class="balls-display">';
    currentBatting.last6Balls.forEach(ball => {
        let ballClass = 'ball-' + ball.runs;
        if (ball.type === 'wicket') ballClass = 'ball-wicket';
        if (ball.type === 'wide') ballClass = 'ball-nb';
        if (ball.type === 'noball') ballClass = 'ball-wd';
        
        html += '<div class="ball-item ' + ballClass + '">' + ball.runs + '</div>';
    });
    html += '</div>';
    html += '</div>';
    html += '</div>';
    
    // Fall of Wickets
    html += '<div class="fall-of-wickets">';
    html += '<h4><i class="fas fa-trash"></i> Fall of Wickets</h4>';
    html += '<div id="fall-wickets-display">';
    html += '<div class="wicket-fall-list">';
    currentBatting.fallOfWickets.forEach(wicket => {
        html += '<div class="wicket-fall-item">';
        html += '<span class="score">' + wicket.score + '-' + wicket.wicket + '</span>';
        html += '<span class="player"> (' + wicket.batsman + ')</span>';
        html += '</div>';
    });
    html += '</div>';
    html += '</div>';
    html += '</div>';
    
    // Extras
    html += '<div class="extras-display">';
    html += '<h4><i class="fas fa-plus-circle"></i> Extras</h4>';
    html += '<div id="extras-display">';
    html += '<div class="extras-values">';
    html += '<div class="extra-item">';
    html += '<span class="label">Wides:</span>';
    html += '<span class="value">' + currentBatting.extras.wide + '</span>';
    html += '</div>';
    html += '<div class="extra-item">';
    html += '<span class="label">No Balls:</span>';
    html += '<span class="value">' + currentBatting.extras.noBall + '</span>';
    html += '</div>';
    html += '<div class="extra-item">';
    html += '<span class="label">Leg Byes:</span>';
    html += '<span class="value">' + currentBatting.extras.legBye + '</span>';
    html += '</div>';
    html += '<div class="extra-item">';
    html += '<span class="label">Byes:</span>';
    html += '<span class="value">' + currentBatting.extras.bye + '</span>';
    html += '</div>';
    html += '</div>';
    html += '</div>';
    html += '</div>';
    
    // Commentary
    html += '<div class="commentary-section">';
    html += '<div class="commentary-header">';
    html += '<i class="fas fa-microphone-alt"></i>';
    html += '<span>Live Commentary</span>';
    html += '</div>';
    html += '<div class="commentary-list" id="commentary-display">';
    
    cricketMatchData.commentary.forEach(comment => {
        html += '<div class="commentary-item">';
        html += '<div class="ball-number">' + comment.ball + '</div>';
        html += '<div class="commentary-text">' + comment.text + '</div>';
        html += '</div>';
    });
    
    html += '</div>';
    html += '</div>';
    
    html += '</div>';
    
    // Other Games Scoreboard
    gamesData.forEach(game => {
        if (game.gameName !== "Cricket Tournament") {
            // Sort teams by score
            const sortedTeams = [...game.teams].sort((a, b) => b.score - a.score);
            
            html += '<div style="background: white; border-radius: 20px; padding: 30px; margin-bottom: 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.15);">';
            html += '<div style="display: flex; align-items: center; gap: 20px; margin-bottom: 25px; padding-bottom: 20px; border-bottom: 2px solid #f1f5f9;">';
            html += '<div style="width: 60px; height: 60px; background: linear-gradient(135deg, #6366f1, #ec4899); border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 28px;">' + game.gameIcon + '</div>';
            html += '<div>';
            html += '<h3 style="margin: 0; font-size: 1.5rem; font-weight: 700; color: #1e293b;">' + game.gameName + '</h3>';
            html += '<span style="font-size: 0.9rem; color: #64748b;">' + sortedTeams.length + ' Teams Competing</span>';
            html += '</div>';
            html += '</div>';
            
            html += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 25px;">';
            
            sortedTeams.forEach((team, index) => {
                const medal = index === 0 ? '🥇' : (index === 1 ? '🥈' : (index === 2 ? '🥉' : ''));
                const cardStyle = index === 0 ? 'border: 2px solid #fbbf24; background: linear-gradient(145deg, #fffbeb, #fef3c7);' : '';
                
                html += '<div style="background: #f8fafc; border-radius: 16px; padding: 25px; position: relative; ' + cardStyle + '">';
                if (index === 0) {
                    html += '<div style="position: absolute; top: -10px; right: 15px; background: linear-gradient(135deg, #fbbf24, #f59e0b); color: white; padding: 5px 15px; border-radius: 20px; font-size: 0.85rem; font-weight: 700;">🏆 WINNER</div>';
                }
                html += '<div style="display: flex; align-items: center; gap: 12px; margin-bottom: 18px;">';
                html += '<div style="width: 48px; height: 48px; background: linear-gradient(135deg, #6366f1, #ec4899); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px;">' + medal + '</div>';
                html += '<h4 style="margin: 0; font-size: 1.2rem; font-weight: 700; color: #1e293b;">' + team.teamName + '</h4>';
                html += '</div>';
                
                html += '<div style="background: white; border-radius: 14px; padding: 25px; text-align: center; margin: 18px 0; box-shadow: 0 4px 15px rgba(0,0,0,0.08);">';
                html += '<p style="margin: 0 0 8px 0; font-size: 0.8rem; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 2px;">SCORE</p>';
                html += '<p style="margin: 0; font-size: 3.5rem; font-weight: 800; background: linear-gradient(135deg, #ef4444, #f97316); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">' + team.score + '</p>';
                html += '</div>';
                
                html += '<div style="background: white; border-radius: 12px; padding: 20px;">';
                html += '<div style="display: flex; align-items: flex-start; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f1f5f9;">';
                html += '<div style="width: 36px; height: 36px; background: linear-gradient(135deg, #6366f1, #4f46e5); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 14px;">👑</div>';
                html += '<div style="flex: 1;">';
                html += '<p style="margin: 0 0 4px 0; font-size: 0.75rem; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 1px;">Captain</p>';
                html += '<p style="margin: 0; font-size: 0.95rem; font-weight: 500; color: #1e293b;">' + team.captain + '</p>';
                html += '</div>';
                html += '</div>';
                html += '<div style="display: flex; align-items: flex-start; gap: 12px; padding: 12px 0;">';
                html += '<div style="width: 36px; height: 36px; background: linear-gradient(135deg, #10b981, #059669); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 14px;">👥</div>';
                html += '<div style="flex: 1;">';
                html += '<p style="margin: 0 0 4px 0; font-size: 0.75rem; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 1px;">Team Members</p>';
                html += '<p style="margin: 0; font-size: 0.95rem; font-weight: 500; color: #1e293b;">' + team.members.join(', ') + '</p>';
                html += '</div>';
                html += '</div>';
                html += '</div>';
                
                html += '</div>';
            });
            
            html += '</div></div>';
        }
    });
    
    content.innerHTML = html;
}

// ============================================
// LOAD ADMIN PANEL
// ============================================
function loadAdminPanel() {
    const content = document.getElementById('admin-content');
    
    let html = '';
    
    gamesData.forEach(game => {
        html += '<div style="background: white; border-radius: 20px; padding: 30px; margin-bottom: 30px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); border-left: 5px solid #6366f1;">';
        html += '<div style="display: flex; align-items: center; gap: 15px; margin-bottom: 25px;">';
        html += '<div style="width: 55px; height: 55px; background: linear-gradient(135deg, #6366f1, #ec4899); border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 26px;">' + game.gameIcon + '</div>';
        html += '<h3 style="margin: 0; font-size: 1.4rem; font-weight: 700; color: #1e293b;">' + game.gameName + '</h3>';
        html += '</div>';
        
        game.teams.forEach(team => {
            html += '<div style="background: #f8fafc; border-radius: 14px; padding: 25px; margin-bottom: 18px; border: 1px solid #e2e8f0;">';
            html += '<div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 20px;">';
            
            html += '<div style="flex: 1; min-width: 250px;">';
            html += '<h4 style="margin: 0 0 10px 0; font-size: 1.2rem; font-weight: 700; color: #1e293b;">' + team.teamName + '</h4>';
            html += '<p style="margin: 6px 0; font-size: 0.9rem; color: #64748b;"><strong style="color: #1e293b;">Captain:</strong> ' + team.captain + '</p>';
            html += '<p style="margin: 6px 0; font-size: 0.9rem; color: #64748b;"><strong style="color: #1e293b;">Members:</strong> ' + team.members.join(', ') + '</p>';
            html += '</div>';
            
            html += '<div style="text-align: center;">';
            html += '<label style="display: block; font-size: 0.8rem; font-weight: 600; color: #64748b; margin-bottom: 8px; text-transform: uppercase;">Score</label>';
            html += '<input type="number" id="score-' + game.id + '-' + team.id + '" value="' + team.score + '" style="width: 110px; padding: 14px; font-size: 1.4rem; font-weight: 700; border: 2px solid #6366f1; border-radius: 12px; text-align: center; color: #1e293b;">';
            html += '</div>';
            
                        html += '<button onclick="updateScore(' + game.id + ', ' + team.id + ')" style="padding: 14px 28px; background: linear-gradient(135deg, #10b981, #059669); color: white; border: none; border-radius: 12px; cursor: pointer; font-size: 0.95rem; font-weight: 600; margin-top: 20px;">💾 Save</button>';
            
            html += '</div>';
            
            // ============================================
            // CRICKET SPECIFIC CONTROLS
            // ============================================
            if (game.gameName === "Cricket Tournament") {
                html += '<div class="cricket-admin-box">';
                html += '<h4 class="cricket-header"><i class="fas fa-cricket"></i> 🏏 Cricket Match Controls</h4>';
                
                // Score Buttons
                html += '<div class="score-btn-group">';
                html += '<button class="score-btn btn-0" onclick="addRuns(0)">🅾️ Dot Ball</button>';
                html += '<button class="score-btn btn-1" onclick="addRuns(1)">➕ 1 Run</button>';
                html += '<button class="score-btn btn-2" onclick="addRuns(2)">➕ 2 Runs</button>';
                html += '<button class="score-btn btn-3" onclick="addRuns(3)">➕ 3 Runs</button>';
                html += '<button class="score-btn btn-4" onclick="addRuns(4)">💥 4 Runs</button>';
                html += '<button class="score-btn btn-6" onclick="addRuns(6)">🚀 6 Runs</button>';
                html += '</div>';
                
                html += '<div class="score-btn-group">';
                html += '<button class="score-btn btn-nb wide-btn" onclick="addWide()">↔️ Wide</button>';
                html += '<button class="score-btn btn-wd wide-btn" onclick="addNoBall()">🚫 No Ball</button>';
                html += '<button class="score-btn btn-wicket wide-btn" onclick="openWicketModal()">🎯 WICKET!</button>';
                html += '</div>';
                
                // Success Message
                html += '<div id="cricket-success" class="success-message">✅ Action Completed Successfully!</div>';
                
                // Add Member Section
                html += '<div style="margin-top: 20px;">';
                html += '<h5 style="margin: 0 0 10px 0; color: #065f46;">👥 Add Team Member</h5>';
                html += '<div class="member-input-group">';
                html += '<input type="text" id="new-member-name" placeholder="Enter member name..." style="flex: 1; padding: 12px; border: 2px solid #10b981; border-radius: 8px;">';
                html += '<button class="btn-add-member" onclick="addTeamMember()">➕ Add Member</button>';
                html += '</div>';
                
                // Show Current Members
                html += '<div class="member-list">';
                html += '<strong>Current Team Members:</strong><br><br>';
                team.members.forEach((member, index) => {
                    html += '<span class="member-tag">' + member + ' <button class="btn-delete-member" onclick="deleteTeamMember(' + index + ')">×</button></span>';
                });
                html += '</div>';
                html += '</div>';
                
                // Reset Match Button
                html += '<button class="btn-reset-match" onclick="resetCricketMatch()" style="margin-top: 20px;">🔄 Reset Match</button>';
                
                html += '</div>';
            }
            
            html += '</div>';
        });
        
        html += '</div>';
    });
    
    content.innerHTML = html;
}

// ============================================
// UPDATE SCORE
// ============================================
function updateScore(gameId, teamId) {
    const scoreInput = document.getElementById('score-' + gameId + '-' + teamId);
    const newScore = scoreInput.value;
    
    // Find and update the score
    gamesData.forEach(game => {
        if (game.id === gameId) {
            game.teams.forEach(team => {
                if (team.id === teamId) {
                    team.score = parseInt(newScore);
                }
            });
        }
    });
    
    // Refresh scoreboard if visible
    if (document.getElementById('scoreboard-page').style.display !== 'none') {
        loadScoreboard();
    }
    
    // Show success message
    alert('Score updated successfully!');
}

// ============================================
// CRICKET: ADD TEAM MEMBER
// ============================================
function addTeamMember() {
    const input = document.getElementById('new-member-name');
    const newMemberName = input.value.trim();
    
    if (newMemberName === '') {
        alert('Please enter a member name!');
        return;
    }
    
    // Add to both teams
    gamesData[0].teams[0].members.push(newMemberName);
    gamesData[0].teams[1].members.push(newMemberName);
    
    // Clear input
    input.value = '';
    
    // Refresh admin panel
    loadAdminPanel();
    
    alert('Member added successfully!');
}

// ============================================
// CRICKET: DELETE TEAM MEMBER
// ============================================
function deleteTeamMember(index) {
    if (!confirm('Are you sure you want to remove this member?')) {
        return;
    }
    
    // Remove from both teams
    gamesData[0].teams[0].members.splice(index, 1);
    gamesData[0].teams[1].members.splice(index, 1);
    
    // Refresh admin panel
    loadAdminPanel();
}

// ============================================
// RESET CRICKET MATCH
// ============================================
function resetCricketMatch() {
    if (!confirm('Are you sure you want to reset the entire cricket match? This will clear all scores and commentary.')) {
        return;
    }
    
    // Reset cricket match data
    cricketMatchData = {
        matchId: 1,
        team1Id: 1,
        team2Id: 2,
        currentInnings: 1,
        totalOvers: 20,
        team1: {
            name: "The Titans",
            batting: {
                totalRuns: 0,
                wickets: 0,
                overs: 0,
                balls: 0,
                extras: { wide: 0, noBall: 0, legBye: 0, bye: 0 },
                batsmen: [],
                fallOfWickets: [],
                last6Balls: []
            },
            bowling: { bowlers: [] }
        },
        team2: {
            name: "The Warriors",
            batting: {
                totalRuns: 0,
                wickets: 0,
                overs: 0,
                balls: 0,
                extras: { wide: 0, noBall: 0, legBye: 0, bye: 0 },
                batsmen: [],
                fallOfWickets: [],
                last6Balls: []
            },
            bowling: { bowlers: [] }
        },
        currentBowler: null,
        currentBatsmen: [],
        commentary: [],
        partnership: { runs: 0, balls: 0 },
        matchStatus: "Team 1 Batting",
        target: null
    };
    
    // Re-initialize match
    initializeCricketMatch();
    
    // Refresh scoreboard
    loadScoreboard();
    
    alert('Match has been reset successfully!');
}

// ============================================
// INITIAL LOAD
// ============================================
// Initialize cricket match when page loads
initializeCricketMatch();

// Load initial scoreboard
loadScoreboard();

// Auto-refresh scoreboard every 10 seconds
setInterval(() => {
    if (document.getElementById('scoreboard-page').style.display !== 'none') {
        loadScoreboard();
    }
}, 10000);

// Close modals when clicking outside
window.onclick = function(event) {
    const wicketModal = document.getElementById('wicket-modal');
    const newBatsmanModal = document.getElementById('new-batsman-modal');
    
    if (event.target === wicketModal) {
        closeWicketModal();
    }
    if (event.target === newBatsmanModal) {
        closeNewBatsmanModal();
    }
}