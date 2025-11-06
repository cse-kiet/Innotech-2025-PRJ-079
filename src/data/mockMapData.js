

const LEVEL_DATA = [
    // --- ROOKIE TIER (Levels 1-8) ---
    { id: 1, name: "Intro Phishing", difficulty: 'rookie', top: 150, left: 350, connects_to: [2] }, 
    { id: 2, name: "Email Spoofing", difficulty: 'rookie', top: 300, left: 550, connects_to: [3] },
    { id: 3, name: "Weak Passwords", difficulty: 'rookie', top: 450, left: 200, connects_to: [4] },
    { id: 4, name: "Basic Firewall", difficulty: 'rookie', top: 550, left: 500, connects_to: [5] },
    { id: 5, name: "Malware ID", difficulty: 'rookie', top: 700, left: 700, connects_to: [6] },
    { id: 6, name: "Social Eng. 1", difficulty: 'rookie', top: 850, left: 350, connects_to: [7] },
    { id: 7, name: "Vishing Attacks", difficulty: 'rookie', top: 1000, left: 150, connects_to: [8] },
    { id: 8, name: "Intro Phishing", difficulty: 'rookie', top: 1050, left: 350, connects_to: [] }, 

    // elite
    { id: 9, name: "Email Spoofing", difficulty: 'elite', top: 150, left: 350, connects_to: [10] },
    { id: 10, name: "Weak Passwords", difficulty: 'elite', top: 300, left: 550, connects_to: [11] },
    { id: 11, name: "Basic Firewall", difficulty: 'elite', top: 450, left: 200, connects_to: [12] },
    { id: 12, name: "Malware ID", difficulty: 'elite', top: 550, left: 500, connects_to: [13] },
    { id: 13, name: "Social Eng. 1", difficulty: 'elite', top: 700, left: 700, connects_to: [14] },
    { id: 14, name: "Vishing Attacks", difficulty: 'elite', top: 850, left: 350, connects_to: [15] },
    { id: 15, name: "Vishing Attacks", difficulty: 'elite', top: 1000, left: 150, connects_to: [16] },
    { id: 16, name: "Vishing Attacks", difficulty: 'elite', top: 1050, left: 350, connects_to: [] },

//legendary
    { id: 17, name: "Vishing Attacks", difficulty: 'legendary', top: 150, left: 350, connects_to: [18] },
    { id: 18, name: "Vishing Attacks", difficulty: 'legendary', top: 300, left: 550, connects_to: [19] },
    { id: 19, name: "Vishing Attacks", difficulty: 'legendary', top: 450, left: 200, connects_to: [20] },
    { id: 20, name: "Vishing Attacks", difficulty: 'legendary', top: 550, left: 500, connects_to: [21] },
    { id: 21, name: "Vishing Attacks", difficulty: 'legendary', top: 700, left: 700, connects_to: [22] },
    { id: 22, name: "Vishing Attacks", difficulty: 'legendary', top: 850, left: 350, connects_to: [23] },
    { id: 23, name: "Vishing Attacks", difficulty: 'legendary', top: 1000, left: 150, connects_to: [24] },
    { id: 24, name: "Vishing Attacks", difficulty: 'legendary', top: 1050, left: 350, connects_to: [] },
];

const USER_PROGRESS = {
    // Current user highest level (Example: completed all Rookie levels)
    highest_level_id: 8, 
    completed_levels: [1, 2, 3, 4, 5, 6, 7, 8],
    level_data: [
        { level_id: 1, stars: 3 }, { level_id: 2, stars: 2 }, { level_id: 3, stars: 3 },
        { level_id: 4, stars: 3 }, { level_id: 5, stars: 3 }, { level_id: 6, stars: 3 },
        { level_id: 7, stars: 3 }, { level_id: 8, stars: 2 },
    ]
};

const MOCK_MAP_DATA = {
    levels: LEVEL_DATA,
    user_progress: USER_PROGRESS
};

export default MOCK_MAP_DATA;