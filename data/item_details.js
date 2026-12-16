/*
 * Combat details for Pictos and weapons.
 * Picto stats/effects: DwarfDog CO33-Picto-Tracker (MIT, see licenses/).
 * Weapon stats: GameFAQs and Game8; passive descriptions are Indonesian summaries.
 */
window.E33_ITEM_DETAILS = Object.assign(window.E33_ITEM_DETAILS || {}, {
  "meta": {
    "generatedAt": "2026-12-16",
    "pictos": {
      "count": 210,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "sourceVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "updatedAt": "2026-02-25",
      "translationNote": "Dataset mencatat 194 nama terjemahan terkonfirmasi dan 16 terjemahan turunan.",
      "statsBasis": "Dataset tidak menyertakan level pengukuran statistik untuk setiap Picto. Nilai ditampilkan persis sebagai nilai sumber.",
      "effectLanguage": "English"
    },
    "weapons": {
      "mappedCount": 116,
      "passiveLanguage": "Indonesian paraphrase",
      "maxPowerBasis": "GameFAQs 2026-12-01 dipakai sebagai nilai utama. Dari 114 senjata yang muncul pada GameFAQs dan Game8, 113 nilai cocok; Esquim berbeda (GameFAQs 3.916, Game8 3.616).",
      "maxScalingBasis": "Game8 max-level scaling table; treated as Level 33 scaling.",
      "sourceLevelBasis": "Level pada guide, yaitu level drop yang dicatat sumber; bukan level upgrade senjata saat ini.",
      "note": "Cannaro is not in the Game8 max-scaling table. Choralim uses the older GameFAQs passive guide plus Game8 power/scaling.",
      "guideUpdatedAt": "2026-12-01"
    }
  },
  "pictos": {
    "Dodger": {
      "name": "Dodger",
      "effect": "Gain 1 AP after Perfect Dodge. Once per turn.",
      "stats": [
        {
          "stat": "Speed",
          "value": 12,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 3.0,
          "unit": "%"
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CritChanceBurn": {
      "name": "Critical Burn",
      "effect": "25% increased Critical Chance on Burning Enemies",
      "stats": [
        {
          "stat": "Speed",
          "value": 8,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 6.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AugmentedAttack": {
      "name": "Augmented Attack",
      "effect": "50% increased Base Attack damage",
      "stats": [
        {
          "stat": "Defense",
          "value": 8,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 10,
          "unit": ""
        }
      ],
      "luminaCost": 7,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FreeAimBurnShot": {
      "name": "Burning Shots",
      "effect": "20% Chance to burn on free Aim Shot",
      "stats": [
        {
          "stat": "Speed",
          "value": 15,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 25.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BootyHunter": {
      "name": "Dead Energy II",
      "effect": "+3 AP on killing an enemy",
      "stats": [
        {
          "stat": "Speed",
          "value": 4,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 9.0,
          "unit": "%"
        }
      ],
      "luminaCost": 2,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CleansingTint": {
      "name": "Cleansing Tint",
      "effect": "Healing Tints also remove all Status Effects from the target",
      "stats": [
        {
          "stat": "Health",
          "value": 778,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 319,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerfulStrike": {
      "name": "Empowering Attack",
      "effect": "Gain Powerful for 1 turn on Base Attack",
      "stats": [
        {
          "stat": "Speed",
          "value": 12,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 3.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SosShell": {
      "name": "SOS Shell",
      "effect": "Apply Shell when falling below 50% Health",
      "stats": [
        {
          "stat": "Defense",
          "value": 13,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 14,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FreeAimMarkingShot": {
      "name": "Marking Shots",
      "effect": "20% Chance to apply Mark on Free Aim shot",
      "stats": [
        {
          "stat": "Speed",
          "value": 26,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 2.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DefenslessStrike": {
      "name": "Exposing Attack",
      "effect": "Base Attack applies Defenceless for 1 turn",
      "stats": [
        {
          "stat": "Speed",
          "value": 20,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 4.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SimpleBreaker": {
      "name": "Staggering Attack",
      "effect": "50% Increased Break Damage on Base Attack",
      "stats": [
        {
          "stat": "Speed",
          "value": 21,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 4.0,
          "unit": "%"
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "RewardingMark": {
      "name": "Rewarding Mark",
      "effect": "+2 AP on dealing damage to a Marked target. Once per turn.",
      "stats": [
        {
          "stat": "Defense",
          "value": 20,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 7,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CounterUpdragdeA": {
      "name": "Augmented Counter I",
      "effect": "25% increased Counterattack damage",
      "stats": [
        {
          "stat": "Health",
          "value": 563,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 7.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "EnergyBreak": {
      "name": "Energising Break",
      "effect": "+3 AP on Breaking a target.",
      "stats": [
        {
          "stat": "Speed",
          "value": 14,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 7.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Versatile": {
      "name": "Versatile",
      "effect": "After a Free Aim hit, base attack damage is increased by 50% for 1 turn.",
      "stats": [
        {
          "stat": "Speed",
          "value": 21,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 4.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "JumpRecovery": {
      "name": "Energising Jump",
      "effect": "+1 AP on Jump Counterattack",
      "stats": [
        {
          "stat": "Health",
          "value": 44,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 29,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BurningMark": {
      "name": "Burning Mark",
      "effect": "Apply Burn on hitting a Marked enemy",
      "stats": [
        {
          "stat": "Health",
          "value": 44,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 32,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "InitialAp+1B": {
      "name": "Energising Start II",
      "effect": "+1 AP on battle start",
      "stats": [
        {
          "stat": "Health",
          "value": 175,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AttackLifesteal": {
      "name": "Attack Lifesteal",
      "effect": "Recover 15% Health on base attack",
      "stats": [
        {
          "stat": "Health",
          "value": 88,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 8.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PiercingShot": {
      "name": "Piercing Shot",
      "effect": "25% increased Free Aim damage. Free Aim shots ignore Shields",
      "stats": [
        {
          "stat": "Health",
          "value": 546,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 15.0,
          "unit": "%"
        }
      ],
      "luminaCost": 2,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Breaker": {
      "name": "Breaker",
      "effect": "25% Increased Break Damage",
      "stats": [
        {
          "stat": "Speed",
          "value": 26,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 9.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "StunBoost": {
      "name": "Stun Boost",
      "effect": "30% increased damage on Stunned targets",
      "stats": [
        {
          "stat": "Speed",
          "value": 35,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 2.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CriticalMoment": {
      "name": "Critical Moment",
      "effect": "50% increased Critical Chance if Health is below 30%.",
      "stats": [
        {
          "stat": "Speed",
          "value": 26,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 9.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Roulette": {
      "name": "Roulette",
      "effect": "Every hit has a 50% chance to deal either 50% or 200% of its damage",
      "stats": [
        {
          "stat": "Defense",
          "value": 34,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 9.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingMark": {
      "name": "Healing Mark",
      "effect": "Recover 25% Health on hitting a Marked enemy. Once per turn.",
      "stats": [
        {
          "stat": "Defense",
          "value": 65,
          "unit": ""
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LastStandCritical": {
      "name": "Last Stand Critical",
      "effect": "100% Critical Chance while fighting alone.",
      "stats": [
        {
          "stat": "Health",
          "value": 168,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 50,
          "unit": ""
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LastStandSpeed": {
      "name": "Accelerating Last Stand",
      "effect": "Gain Rush if fighting alone.",
      "stats": [
        {
          "stat": "Health",
          "value": 168,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 34,
          "unit": ""
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LastStandShell": {
      "name": "Protecting Last Stand",
      "effect": "Gain Shell if fighting alone.",
      "stats": [
        {
          "stat": "Health",
          "value": 168,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 50,
          "unit": ""
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SoloFighter": {
      "name": "Solo Fighter",
      "effect": "Deal 50% more damage if fighting alone.",
      "stats": [
        {
          "stat": "Health",
          "value": 168,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 50,
          "unit": ""
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LastStandPowerful": {
      "name": "Empowering Last Stand",
      "effect": "Gain Powerful if fighting alone.",
      "stats": [
        {
          "stat": "Health",
          "value": 168,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AugmentedAim": {
      "name": "Augmented Aim",
      "effect": "50% increased Free Aim damage.",
      "stats": [
        {
          "stat": "Speed",
          "value": 39,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 5.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Augmented1stStrike": {
      "name": "Augmented First Strike",
      "effect": "50% Increased damage on the first hit. Once per battle",
      "stats": [
        {
          "stat": "Speed",
          "value": 51,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 5.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "InitialAp+1C": {
      "name": "Energising Start III",
      "effect": "+1 AP on battle start",
      "stats": [
        {
          "stat": "Health",
          "value": 320,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DefensiveMode": {
      "name": "Defensive Mode",
      "effect": "On receiving damage, consume 1 AP to take 30% less damage, if possible.",
      "stats": [
        {
          "stat": "Health",
          "value": 216,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 71,
          "unit": ""
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Confident": {
      "name": "Confident",
      "effect": "Take 50% less damage, but can't be healed",
      "stats": [
        {
          "stat": "Speed",
          "value": 75,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 13.0,
          "unit": "%"
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakingCounter": {
      "name": "Breaking Counter",
      "effect": "50% Increased Break damage on Counterattack",
      "stats": [
        {
          "stat": "Speed",
          "value": 43,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerOfPain": {
      "name": "Energising Pain",
      "effect": "No longer gain AP on Parry. +1 AP on getting hit",
      "stats": [
        {
          "stat": "Health",
          "value": 1166,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 160,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FirstStrike": {
      "name": "First Strike",
      "effect": "Play first",
      "stats": [
        {
          "stat": "Speed",
          "value": 41,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SosPower": {
      "name": "SOS Power",
      "effect": "Apply Powerful when falling below 50% health",
      "stats": [
        {
          "stat": "Speed",
          "value": 43,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakShot": {
      "name": "Breaking Shots",
      "effect": "50% increased Break damage with Free Aim shots",
      "stats": [
        {
          "stat": "Speed",
          "value": 43,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ManOfParry": {
      "name": "Perilous Parry",
      "effect": "+1 AP on Parry, but damage received is doubled.",
      "stats": [
        {
          "stat": "Speed",
          "value": 54,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AutoShell": {
      "name": "Auto Shell",
      "effect": "Apply Shell for 3 turns on battle start.",
      "stats": [
        {
          "stat": "Health",
          "value": 411,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingTintEnergy": {
      "name": "Healing Tint Energy",
      "effect": "Healing Tints also give 1 AP",
      "stats": [
        {
          "stat": "Health",
          "value": 216,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 71,
          "unit": ""
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "WeakeningMark": {
      "name": "Enfeebling Mark",
      "effect": "Marked Targets deal 30% less damage",
      "stats": [
        {
          "stat": "Defense",
          "value": 102,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 21,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LastStand": {
      "name": "At Death's Door",
      "effect": "Deal 50% more damage if health is below 10%",
      "stats": [
        {
          "stat": "Defense",
          "value": 96,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 11.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DeadEnergy": {
      "name": "Dead Energy I",
      "effect": "+3 AP on killing an enemy",
      "stats": [
        {
          "stat": "Speed",
          "value": 162,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 17.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingParry": {
      "name": "Healing Parry",
      "effect": "Recover 3% health on parry",
      "stats": [
        {
          "stat": "Health",
          "value": 127,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 34,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "InitialAp+1A": {
      "name": "Energising Start I",
      "effect": "+1 AP on battle start.",
      "stats": [
        {
          "stat": "Health",
          "value": 320,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ProtectingHeal": {
      "name": "Protecting Heal",
      "effect": "Healing an ally also applies Shell for a turn",
      "stats": [
        {
          "stat": "Health",
          "value": 395,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 78,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AcceleratorHeal": {
      "name": "Accelerating Heal",
      "effect": "Healing an ally also applies Rush for 1 turn",
      "stats": [
        {
          "stat": "Health",
          "value": 329,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 65,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SharedCare": {
      "name": "Shared Care",
      "effect": "When healing an ally, also Heal self for 50% of that value",
      "stats": [
        {
          "stat": "Health",
          "value": 206,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 68,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "EnergizingHeal": {
      "name": "Energising Heal",
      "effect": "On Healing an ally, also give 2 AP",
      "stats": [
        {
          "stat": "Health",
          "value": 206,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 41,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerDodgeCombo": {
      "name": "Empowering Dodge",
      "effect": "5% increased damage for each consecutive successful dodge. Can stack up to 10 times.",
      "stats": [
        {
          "stat": "Speed",
          "value": 162,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 17.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GreatFireBreak": {
      "name": "Fueling Break",
      "effect": "Breaking a target doubles its burn amount",
      "stats": [
        {
          "stat": "Speed",
          "value": 507,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 31.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientTint": {
      "name": "Charging Tint",
      "effect": "+5% of a Gradient Charge on using an item.",
      "stats": [
        {
          "stat": "Health",
          "value": 329,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 122,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BurningDeath": {
      "name": "Burning Death",
      "effect": "Apply 3 Burn to all enemies on Death",
      "stats": [
        {
          "stat": "Speed",
          "value": 65,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 12.0,
          "unit": "%"
        }
      ],
      "luminaCost": 2,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakDamageOnBurn": {
      "name": "Breaking Burn",
      "effect": "25% increased Break damage on Burning enemies",
      "stats": [
        {
          "stat": "Speed",
          "value": 243,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 9.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Cheater": {
      "name": "Cheater",
      "effect": "Always play twice in a row",
      "stats": [
        {
          "stat": "Health",
          "value": 1198,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 400,
          "unit": ""
        }
      ],
      "luminaCost": 40,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BurnDurationIncrease": {
      "name": "Longer Burn",
      "effect": "Burn duration is increased by 2",
      "stats": [
        {
          "stat": "Health",
          "value": 2392,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 1292,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakingDeath": {
      "name": "Breaking Death",
      "effect": "Fully charge enemy's Break Bar on death",
      "stats": [
        {
          "stat": "Speed",
          "value": 586,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 33.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakDamageOnSlow": {
      "name": "Breaking Slow",
      "effect": "25% increased Break damage against Slowed enemies.",
      "stats": [
        {
          "stat": "Speed",
          "value": 162,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 17.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "APOnShell": {
      "name": "Energising Shell",
      "effect": "Give 2 AP on applying Shell.",
      "stats": [
        {
          "stat": "Defense",
          "value": 319,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 154,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientEnergy": {
      "name": "Energising Gradient",
      "effect": "+1 AP per Gradient Charge consumed",
      "stats": [
        {
          "stat": "Speed",
          "value": 293,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Warming": {
      "name": "Warming Up",
      "effect": "5% increased damage per turn. Can stack up to 5 times.",
      "stats": [
        {
          "stat": "Health",
          "value": 1166,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 9.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DoubleAP": {
      "name": "Energy Master",
      "effect": "Every AP gain is increased by 1.",
      "stats": [
        {
          "stat": "Health",
          "value": 4970,
          "unit": ""
        }
      ],
      "luminaCost": 40,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LongerRush": {
      "name": "Longer Rush",
      "effect": "On applying Rush, its duration is increased by 2.",
      "stats": [
        {
          "stat": "Health",
          "value": 778,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 154,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AntiStun": {
      "name": "Anti-Stun",
      "effect": "Immune to Stun.",
      "stats": [
        {
          "stat": "Health",
          "value": 2757,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 1572,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LongerShell": {
      "name": "Longer Shell",
      "effect": "On applying Shell, its duration is increased by 2",
      "stats": [
        {
          "stat": "Health",
          "value": 1333,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 647,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SweetKill": {
      "name": "Sweet Kill",
      "effect": "Recover 50% health on killing an enemy",
      "stats": [
        {
          "stat": "Speed",
          "value": 54,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 11.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "InitialAp+1D": {
      "name": "Energising Start IV",
      "effect": "+1 AP on battle start.",
      "stats": [
        {
          "stat": "Health",
          "value": 513,
          "unit": ""
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "EnergyDeath": {
      "name": "Energising Death",
      "effect": "On death, +4 AP to allies",
      "stats": [
        {
          "stat": "Defense",
          "value": 96,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 54,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AP+1Parry": {
      "name": "Energising Parry",
      "effect": "+1 AP on successful parry",
      "stats": [
        {
          "stat": "Health",
          "value": 626,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerfulTint": {
      "name": "Empowering Tint",
      "effect": "Healing Tints also apply Powerful",
      "stats": [
        {
          "stat": "Health",
          "value": 2705,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 546,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "InvertedAffinity": {
      "name": "Inverted Affinity",
      "effect": "Apply Inverted on self for three turns at battle start. 50 % increased damage while inverted.",
      "stats": [
        {
          "stat": "Health",
          "value": 270,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 11.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ComboAttack1": {
      "name": "Combo Attack I",
      "effect": "Base attack has one extra hit",
      "stats": [
        {
          "stat": "Speed",
          "value": 93,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 6.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ReviveTintEnergy": {
      "name": "Revive Tint Energy",
      "effect": "Revive Tints also give 3 AP",
      "stats": [
        {
          "stat": "Health",
          "value": 257,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 92,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingCounter": {
      "name": "Healing Counter",
      "effect": "Recover 25% Health on Counterattack",
      "stats": [
        {
          "stat": "Health",
          "value": 751,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LongerPowerful": {
      "name": "Longer Powerful",
      "effect": "On applying Powerful, its duration is increased by 2",
      "stats": [
        {
          "stat": "Health",
          "value": 376,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 13.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "TimeTint": {
      "name": "Time Tint",
      "effect": "Energy Tints also apply Rush",
      "stats": [
        {
          "stat": "Health",
          "value": 1897,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 949,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AutoRush": {
      "name": "Auto Rush",
      "effect": "Apply Rush for three turns on battle start",
      "stats": [
        {
          "stat": "Speed",
          "value": 112,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 7.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingDeath": {
      "name": "Healing Death",
      "effect": "On death, the rest of the Expedition recovers all Health.",
      "stats": [
        {
          "stat": "Speed",
          "value": 78,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 13.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ReviveParadox": {
      "name": "Revive Paradox",
      "effect": "Play immediately when revived",
      "stats": [
        {
          "stat": "Speed",
          "value": 92,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 14.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingShare": {
      "name": "Healing Share",
      "effect": "Revive 15% of all Heals affecting other characters",
      "stats": [
        {
          "stat": "Health",
          "value": 467,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 14.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ConfidentFighter": {
      "name": "Confident Fighter",
      "effect": "30% increased damage, but can't be healed",
      "stats": [
        {
          "stat": "Health",
          "value": 222,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 20.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DoubleBurn": {
      "name": "Double Burn",
      "effect": "On applying a Burn stack, apply a second one",
      "stats": [
        {
          "stat": "Speed",
          "value": 132,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 7.0,
          "unit": "%"
        }
      ],
      "luminaCost": 30,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FullEnergyAttack": {
      "name": "Powered Attack",
      "effect": "On every damage dealt, try to consume 1 AP. If successful, increase damage by 20%",
      "stats": [
        {
          "stat": "Speed",
          "value": 132,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 7.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CounterUpdragdeB": {
      "name": "Augmented Counter II",
      "effect": "50% increased counterattack damage",
      "stats": [
        {
          "stat": "Defense",
          "value": 208,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 15.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GlassCanon": {
      "name": "Glass Cannon",
      "effect": "Deal 25% more damage, but take 25% more damage",
      "stats": [
        {
          "stat": "Speed",
          "value": 175,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Immaculate": {
      "name": "Immaculate",
      "effect": "30% increased damage until a hit is received",
      "stats": [
        {
          "stat": "Speed",
          "value": 103,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 15.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ShieldAffinity": {
      "name": "Shield Affinity",
      "effect": "30% increased damage while having Shields, but receiving any damage always removes all shields.",
      "stats": [
        {
          "stat": "Speed",
          "value": 118,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 16.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "EffectiveHeal": {
      "name": "Effective Heal",
      "effect": "Double all Heals received",
      "stats": [
        {
          "stat": "Health",
          "value": 284,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 341,
          "unit": ""
        }
      ],
      "luminaCost": 30,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GreaterShell": {
      "name": "Greater Shell",
      "effect": "+10% to Shell damage reduction",
      "stats": [
        {
          "stat": "Health",
          "value": 599,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 240,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerfulOnShell": {
      "name": "Powerful On Shell",
      "effect": "Apply Powerful on applying Shell",
      "stats": [
        {
          "stat": "Defense",
          "value": 874,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 25.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AutoRegen": {
      "name": "Auto Regen",
      "effect": "Apply Regen for three more turns on battle start",
      "stats": [
        {
          "stat": "Defense",
          "value": 479,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ProtectingDeath": {
      "name": "Protecting Death",
      "effect": "On Death, allies gain Shell",
      "stats": [
        {
          "stat": "Health",
          "value": 599,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 118,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AntiCharm": {
      "name": "Anti-Charm",
      "effect": "Immune to Charm",
      "stats": [
        {
          "stat": "Health",
          "value": 599,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 240,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingFire": {
      "name": "Healing Fire",
      "effect": "Recover 25% of health when attacking a Burning foe. Once a turn",
      "stats": [
        {
          "stat": "Defense",
          "value": 240,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 118,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DoubleMark": {
      "name": "Double Mark",
      "effect": "Mark requires 1 more hit to be removed",
      "stats": [
        {
          "stat": "Speed",
          "value": 236,
          "unit": ""
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Energy": {
      "name": "Energising Attack II",
      "effect": "+1 AP on base attack",
      "stats": [
        {
          "stat": "Defense",
          "value": 120,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 177,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GreaterPowerful": {
      "name": "Greater Powerful",
      "effect": "+15% to Powerful damage increase",
      "stats": [
        {
          "stat": "Speed",
          "value": 59,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 23.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AP+1TurnStart": {
      "name": "Energising Turn",
      "effect": "+1 AP on turn start",
      "stats": [
        {
          "stat": "Speed",
          "value": 270,
          "unit": ""
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AutoDispelEnergy": {
      "name": "Energising Cleanse",
      "effect": "Dispel the first negative Status Effect received and gain 2 AP.",
      "stats": [
        {
          "stat": "Health",
          "value": 1166,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 160,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "StayMarked": {
      "name": "Stay Marked",
      "effect": "50% chance to apply Mark when attacking a Marked enemy",
      "stats": [
        {
          "stat": "Speed",
          "value": 201,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 12.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "WeaknessGain": {
      "name": "Weakness Gain",
      "effect": "+1 AP on hitting an enemy's weakness once per turn",
      "stats": [
        {
          "stat": "Speed",
          "value": 162,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 17.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "RandomDefense": {
      "name": "Random Defense",
      "effect": "Damage taken is randomly multiplied by a value between 50% and 200%",
      "stats": [
        {
          "stat": "Critical Rate",
          "value": 34.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ReinforcementParade": {
      "name": "Empowering Parry",
      "effect": "Each successful parry increases damage by 5% until end of the following turn. Taking damage removes this buff.",
      "stats": [
        {
          "stat": "Speed",
          "value": 162,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 17.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GreaterDefenseless": {
      "name": "Greater Defenceless",
      "effect": "+15% to defenceless damage amplification",
      "stats": [
        {
          "stat": "Speed",
          "value": 293,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 23.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerlessStrike": {
      "name": "Enfeebling Attack",
      "effect": "Base Attack applies powerless for 1 turn",
      "stats": [
        {
          "stat": "Health",
          "value": 1789,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 3542,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakingAttack": {
      "name": "Breaking Attack",
      "effect": "Base attack can Break",
      "stats": [
        {
          "stat": "Speed",
          "value": 154,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 17.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SecondChance": {
      "name": "Second Chance",
      "effect": "Revive with 100% Health. Once per battle",
      "stats": [
        {
          "stat": "Health",
          "value": 1107,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 8.0,
          "unit": "%"
        }
      ],
      "luminaCost": 40,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ComboAttack2": {
      "name": "Combo Attack II",
      "effect": "Base attack has 1 extra hit",
      "stats": [
        {
          "stat": "Speed",
          "value": 1089,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 19.0,
          "unit": "%"
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "OverPowered": {
      "name": "Painted Power",
      "effect": "Damage can exceed 9,999",
      "stats": [
        {
          "stat": "Health",
          "value": 1844,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Shortcut": {
      "name": "Shortcut",
      "effect": "Immediately play when falling below 30% health. Once per battle",
      "stats": [
        {
          "stat": "Speed",
          "value": 182,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 18.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "APOnPowerful": {
      "name": "Energising Powerful",
      "effect": "Give 2 AP on applying Powerful",
      "stats": [
        {
          "stat": "Defense",
          "value": 373,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 173,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientOnStun": {
      "name": "Charging Stun",
      "effect": "+5% of a Gradient Charge on hitting a Stunned enemy",
      "stats": [
        {
          "stat": "Health",
          "value": 922,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 182,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CounterUpdragdeC": {
      "name": "Augmented Counter III",
      "effect": "75% Increased Counterattack Damage",
      "stats": [
        {
          "stat": "Defense",
          "value": 432,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 19.0,
          "unit": "%"
        }
      ],
      "luminaCost": 7,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealingStun": {
      "name": "Healing Stun",
      "effect": "Recover 5% Health on hitting a Stunned target",
      "stats": [
        {
          "stat": "Health",
          "value": 876,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 173,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Stand": {
      "name": "Full Strength",
      "effect": "25% increased damage on full Health",
      "stats": [
        {
          "stat": "Health",
          "value": 876,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 373,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientFighter": {
      "name": "Gradient Fighter",
      "effect": "25% Increased damage with Gradient Attacks",
      "stats": [
        {
          "stat": "Speed",
          "value": 182,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 18.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FasterThanStrong": {
      "name": "Faster Than Strong",
      "effect": "Always play twice in a row, but deal 50% less damage",
      "stats": [
        {
          "stat": "Health",
          "value": 876,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 373,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DispelOnAPConsume": {
      "name": "Draining Cleanse",
      "effect": "Consume 1 AP to prevent Status Effects application, if possible.",
      "stats": [
        {
          "stat": "Health",
          "value": 2000,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 324,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Sniper": {
      "name": "Sniper",
      "effect": "First Free Aim shot each turn deals 200% increased damage and can Break",
      "stats": [
        {
          "stat": "Speed",
          "value": 420,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 12.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientCounterCharge": {
      "name": "Charging Counter",
      "effect": "+10% of a Gradient Charge on Counterattack.",
      "stats": [
        {
          "stat": "Health",
          "value": 1333,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 647,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientStacker": {
      "name": "Charging Attack",
      "effect": "+15% of a Gradient Charge on Base Attack",
      "stats": [
        {
          "stat": "Speed",
          "value": 266,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 22.0,
          "unit": "%"
        }
      ],
      "luminaCost": 7,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ShellTint": {
      "name": "Protecting Tint",
      "effect": "Healing Tints also apply Shell",
      "stats": [
        {
          "stat": "Health",
          "value": 1403,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 681,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AntiBlight": {
      "name": "Anti-Blight",
      "effect": "Immune to Blight",
      "stats": [
        {
          "stat": "Health",
          "value": 1897,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 949,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DefenselessOnBreak": {
      "name": "Exposing Break",
      "effect": "Apply Defenceless on Break",
      "stats": [
        {
          "stat": "Defense",
          "value": 681,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 280,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientWeakness": {
      "name": "Charging Weakness",
      "effect": "15% of a Gradient Charge on hitting a Weakness. Once per turn.",
      "stats": [
        {
          "stat": "Speed",
          "value": 280,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 23.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Tainted": {
      "name": "Tainted",
      "effect": "15% Increased damage for each Status Effect on self",
      "stats": [
        {
          "stat": "Defense",
          "value": 1022,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 12.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "HealOnBuff": {
      "name": "Healing Boon",
      "effect": "Heal 15% HP on applying a buff",
      "stats": [
        {
          "stat": "Defense",
          "value": 647,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 266,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "APOnRush": {
      "name": "Energising Rush",
      "effect": "Give 2 AP on applying Rush",
      "stats": [
        {
          "stat": "Defense",
          "value": 801,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 321,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientOnCrit": {
      "name": "Charging Critical",
      "effect": "+20% Gradient Charge on Critical Hit. Once per turn",
      "stats": [
        {
          "stat": "Defense",
          "value": 1048,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 27.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CritCHanceOnWeak": {
      "name": "Critical Weakness",
      "effect": "25% increased Critical Chance on Weakness",
      "stats": [
        {
          "stat": "Speed",
          "value": 670,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 14.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "RushOnPowerful": {
      "name": "Rush On Powerful",
      "effect": "Apply Rush on applying Powerful",
      "stats": [
        {
          "stat": "Speed",
          "value": 557,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 32.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GreaterPowerless": {
      "name": "Greater Powerless",
      "effect": "+15% to Powerless damage reduction",
      "stats": [
        {
          "stat": "Defense",
          "value": 1727,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 597,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AntiBurn": {
      "name": "Anti-Burn",
      "effect": "Immune to Burn",
      "stats": [
        {
          "stat": "Health",
          "value": 2757,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 1572,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientOnBuff": {
      "name": "Charging Alteration",
      "effect": "+10% of a Gradient Charge on applying a buff. Once per turn.",
      "stats": [
        {
          "stat": "Defense",
          "value": 1501,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 546,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "VersatileHealer": {
      "name": "Energetic Healer",
      "effect": "+2 AP when healing an ally",
      "stats": [
        {
          "stat": "Defense",
          "value": 1426,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 519,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Painter": {
      "name": "Painter",
      "effect": "Convert all Physical damage to Void damage",
      "stats": [
        {
          "stat": "Speed",
          "value": 519,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 31.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ReviveWithPower": {
      "name": "Powerful Revive",
      "effect": "Apply Powerful for three turns when Revived",
      "stats": [
        {
          "stat": "Speed",
          "value": 546,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 32.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakingStrong": {
      "name": "Empowering Break",
      "effect": "Gain Powerful on Breaking a target",
      "stats": [
        {
          "stat": "Speed",
          "value": 546,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 32.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FreeAimSpeed": {
      "name": "Accelerating Shots",
      "effect": "20% chance to gain Rush on Free Aim shot",
      "stats": [
        {
          "stat": "Health",
          "value": 4869,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 301,
          "unit": ""
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientBreaker": {
      "name": "Gradient Breaker",
      "effect": "50% increased Break damage when using Gradient attacks",
      "stats": [
        {
          "stat": "Speed",
          "value": 546,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 32.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakSpecialist": {
      "name": "Break Specialist",
      "effect": "Break damage is increased by 50%, but base damage is reduced by 20%",
      "stats": [
        {
          "stat": "Health",
          "value": 2705,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 546,
          "unit": ""
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SlowOnBreak": {
      "name": "Slowing Break",
      "effect": "Apply Slow on Break",
      "stats": [
        {
          "stat": "Defense",
          "value": 1501,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 546,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FreeAimEnergy": {
      "name": "Energising Shots",
      "effect": "20% chance to gain 1 AP on Free Aim shot",
      "stats": [
        {
          "stat": "Speed",
          "value": 779,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 16.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CleasLife": {
      "name": "Clea's Life",
      "effect": "On turn start, if no damage taken since last turn, recover 100% health",
      "stats": [
        {
          "stat": "Health",
          "value": 5591,
          "unit": ""
        }
      ],
      "luminaCost": 30,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SosRush": {
      "name": "SOS Rush",
      "effect": "Apply Rush when falling below 50% Health.",
      "stats": [
        {
          "stat": "Defense",
          "value": 288,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 142,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BeneficialContamination": {
      "name": "Beneficial Contamination",
      "effect": "+2 AP on applying a Status Effect. Once per turn.",
      "stats": [
        {
          "stat": "Defense",
          "value": 274,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 135,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GreaterSlow": {
      "name": "Greater Slow",
      "effect": "+15% to Slow Speed reduction",
      "stats": [
        {
          "stat": "Defense",
          "value": 647,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 266,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "InMediasRes": {
      "name": "In Medias Res",
      "effect": "+3 Shields on Battle Start, but max health is halved",
      "stats": [
        {
          "stat": "Defense",
          "value": 1310,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 13.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ReviveCheer": {
      "name": "Energising Revive",
      "effect": "+3 AP to all Allies when revived",
      "stats": [
        {
          "stat": "Health",
          "value": 270,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 96,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ExhaustAffinity": {
      "name": "Exhausting Power",
      "effect": "50% increased damage if exhausted",
      "stats": [
        {
          "stat": "Health",
          "value": 270,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 96,
          "unit": ""
        }
      ],
      "luminaCost": 2,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Solidifying": {
      "name": "Solidifying",
      "effect": "+2 Shields when the character's Health falls below 50%. Once per battle.",
      "stats": [
        {
          "stat": "Defense",
          "value": 647,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 266,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CriticalBreak": {
      "name": "Critical Stun",
      "effect": "100% on Critical Chance on hitting a Stunned target",
      "stats": [],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FirstOffensive": {
      "name": "First Offensive",
      "effect": "First hit dealt and taken deals 50% more damage.",
      "stats": [
        {
          "stat": "Speed",
          "value": 75,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 13.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AP+1Attack": {
      "name": "Energising Attack I",
      "effect": "+1 AP on base attack",
      "stats": [
        {
          "stat": "Speed",
          "value": 895,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 17.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "TheOne": {
      "name": "The One",
      "effect": "Max Health is reduced to 1",
      "stats": [
        {
          "stat": "Critical Rate",
          "value": 108.0,
          "unit": "%"
        }
      ],
      "luminaCost": 1,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BaseShield": {
      "name": "Base Shield",
      "effect": "+1 Shield if not affected by any Shield on turn start",
      "stats": [
        {
          "stat": "Speed",
          "value": 378,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 11.0,
          "unit": "%"
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ProRetreat": {
      "name": "Pro Retreat",
      "effect": "Allows Flee to be instantaneous",
      "stats": [
        {
          "stat": "Health",
          "value": 2485,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 503,
          "unit": ""
        }
      ],
      "luminaCost": 40,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BurningBreak": {
      "name": "Burning Break",
      "effect": "Apply 3 burn stacks on Breaking a target",
      "stats": [
        {
          "stat": "Health",
          "value": 1541,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 24.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BurnAffinity": {
      "name": "Burn Affinity",
      "effect": "25% increased damage on Burning targets",
      "stats": [
        {
          "stat": "Speed",
          "value": 439,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 12.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DeathBombPhysical": {
      "name": "Death Bomb",
      "effect": "On Death, deal damage to all enemies.",
      "stats": [
        {
          "stat": "Speed",
          "value": 43,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 10.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AutoDeath": {
      "name": "Auto Death",
      "effect": "Kill self on battle start",
      "stats": [
        {
          "stat": "Critical Rate",
          "value": 26.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Teamwork": {
      "name": "Teamwork",
      "effect": "10% increased damage while all allies are alive",
      "stats": [
        {
          "stat": "Health",
          "value": 216,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 71,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakMomentum": {
      "name": "Quick Break",
      "effect": "Play again after Breaking a target",
      "stats": [
        {
          "stat": "Speed",
          "value": 672,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 36.0,
          "unit": "%"
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AegisRevival": {
      "name": "Aegis Revival",
      "effect": "+1 Shield after being revived",
      "stats": [
        {
          "stat": "Defense",
          "value": 1990,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 672,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientOnBurn": {
      "name": "Charging Burn",
      "effect": "+20% of a Gradient Charge on applying Burn. Once per turn.",
      "stats": [
        {
          "stat": "Health",
          "value": 3152,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 639,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Recovery": {
      "name": "Recovery",
      "effect": "Recovers 10% Health on turn start",
      "stats": [
        {
          "stat": "Health",
          "value": 2000,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 324,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ComboAttack3": {
      "name": "Combo Attack III",
      "effect": "Base Attack has 1 extra hit",
      "stats": [
        {
          "stat": "Speed",
          "value": 619,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 14.0,
          "unit": "%"
        }
      ],
      "luminaCost": 40,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AutoPowerful": {
      "name": "Auto Powerful",
      "effect": "Apply Powerful for 3 turns on battle start",
      "stats": [],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Survivor": {
      "name": "Survivor",
      "effect": "Survive fatal damage with 1 Health. Once per battle.",
      "stats": [
        {
          "stat": "Speed",
          "value": 439,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 12.0,
          "unit": "%"
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GreaterSpeed": {
      "name": "Greater Rush",
      "effect": "+25% Rush Speed increase BOM",
      "stats": [
        {
          "stat": "Speed",
          "value": 439,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 12.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ShieldingDeath": {
      "name": "Shielding Death",
      "effect": "On death, allies gain 3 Shield points.",
      "stats": [
        {
          "stat": "Defense",
          "value": 801,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 161,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerfulShield": {
      "name": "Powerful Shield",
      "effect": "10% Increased damage per Shield Point on self.",
      "stats": [
        {
          "stat": "Speed",
          "value": 651,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 14.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerfulHeal": {
      "name": "Powerful Heal",
      "effect": "Healing an ally also applies Powerful for 1 turn.",
      "stats": [
        {
          "stat": "Health",
          "value": 2162,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 434,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ShellStrike": {
      "name": "Protecting Attack",
      "effect": "Gain Shell for 1 turn on Base Attack",
      "stats": [
        {
          "stat": "Health",
          "value": 3081,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 524,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientMark": {
      "name": "Charging Mark",
      "effect": "+20% of a Gradient Charge on hitting a Marked target. Once per turn",
      "stats": [],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SpeedTint": {
      "name": "Accelerating Tint",
      "effect": "Healing Tints also apply Rush",
      "stats": [],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ShellOnRush": {
      "name": "Shell On Rush",
      "effect": "Apply Shell on applying Rush",
      "stats": [
        {
          "stat": "Defense",
          "value": 1048,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 413,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AntiFrozen": {
      "name": "Anti-Freeze",
      "effect": "Immune to Freeze",
      "stats": [
        {
          "stat": "Health",
          "value": 1464,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 733,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "BreakDamageOnCrit": {
      "name": "Critical Break",
      "effect": "25% increased Break damage on Critical Hits.",
      "stats": [
        {
          "stat": "Speed",
          "value": 203,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 8.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CritChanceOnDefenseless": {
      "name": "Critical Vulnerability",
      "effect": "25% increased Critical Chance on Defenceless enemies.",
      "stats": [
        {
          "stat": "Defense",
          "value": 116,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 62,
          "unit": ""
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "EffectivSupport": {
      "name": "Effective Support",
      "effect": "+2 AP on using an item.",
      "stats": [],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "APOnBurn": {
      "name": "Energising Burn",
      "effect": "+1 AP on applying Burn. Once per turn.",
      "stats": [
        {
          "stat": "Defense",
          "value": 401,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 321,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "StunEnergy": {
      "name": "Energising Stun",
      "effect": "+1 AP on hitting a Stunned target with a Skill.",
      "stats": [
        {
          "stat": "Speed",
          "value": 519,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 31.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "MarkOnBreak": {
      "name": "Marking Break",
      "effect": "Apply Mark on Break.",
      "stats": [
        {
          "stat": "Speed",
          "value": 434,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 28.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "PowerfulMark": {
      "name": "Powerful Mark",
      "effect": "Gain Powerful on hitting a Marked enemy.",
      "stats": [],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FreeAimPowerful": {
      "name": "Powerful Shots",
      "effect": "20% chance to gain Powerful on Free Aim shot.",
      "stats": [
        {
          "stat": "Health",
          "value": 983,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 44,
          "unit": ""
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ReviveWithRegen": {
      "name": "Rejuvenating Revive",
      "effect": "Apply Regen for 3 turns when revived.",
      "stats": [
        {
          "stat": "Health",
          "value": 546,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 218,
          "unit": ""
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ShieldingTint": {
      "name": "Shielding Tint",
      "effect": "Healing Tints also add 2 Shields.",
      "stats": [
        {
          "stat": "Health",
          "value": 313,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 116,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FreeAimShell": {
      "name": "Protecting Shots",
      "effect": "20% chance to gain Shell on Free Aim shot.",
      "stats": [
        {
          "stat": "Health",
          "value": 4869,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 301,
          "unit": ""
        }
      ],
      "luminaCost": 3,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientBreak": {
      "name": "Gradient Break",
      "effect": "+50% of a Gradient Charge on Breaking a target",
      "stats": [
        {
          "stat": "Speed",
          "value": 434,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 28.0,
          "unit": "%"
        }
      ],
      "luminaCost": 5,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "AlternatingCritical": {
      "name": "Alternating Critical",
      "effect": "On Critical hit, 100% increased damage of the next non-Critical hit",
      "stats": [
        {
          "stat": "Speed",
          "value": 293,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 50.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "ConsumingAttack": {
      "name": "Consuming Attack",
      "effect": "Base attack consumes up to 100 Burns to deal 10% more damage per Burn consumed",
      "stats": [
        {
          "stat": "Speed",
          "value": 836,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 16.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SlowingAttack": {
      "name": "Slowing Attack",
      "effect": "Base attack applies Slow for 1 turn",
      "stats": [
        {
          "stat": "Health",
          "value": 2757,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 557,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DoubleThird": {
      "name": "Double Third",
      "effect": "Every third hit of a Skill deals double damage",
      "stats": [
        {
          "stat": "Health",
          "value": 2757,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 279,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 16.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "TriggerHappy": {
      "name": "Trigger-happy",
      "effect": "After shooting 10 times in the same turn, gain +2 AP (once). And following Shots this turn deal 200% more damage",
      "stats": [
        {
          "stat": "Speed",
          "value": 1114,
          "unit": ""
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Feint": {
      "name": "Feint",
      "effect": "Start each turn with 4 Barbapapa stacks. Every 5th hit with a Skill deals 600% more damage",
      "stats": [
        {
          "stat": "Critical Rate",
          "value": 66.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "Frenzy": {
      "name": "Frenzy",
      "effect": "Each successive Skill hit deals 10% more damage",
      "stats": [
        {
          "stat": "Critical Rate",
          "value": 66.0,
          "unit": "%"
        }
      ],
      "luminaCost": 20,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "LongerBreak": {
      "name": "Longer Break",
      "effect": "Breaks last 1 more turn but the target can't be Broken twice",
      "stats": [
        {
          "stat": "Health",
          "value": 2757,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 786,
          "unit": ""
        },
        {
          "stat": "Speed",
          "value": 279,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "CleasDeath": {
      "name": "Clea's Death",
      "effect": "On death, allies gain 25% increased damage until they die",
      "stats": [
        {
          "stat": "Speed",
          "value": 726,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 37.0,
          "unit": "%"
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientParry": {
      "name": "Gradient Parry",
      "effect": "+5% of a gradient charge on Parry",
      "stats": [
        {
          "stat": "Speed",
          "value": 557,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 32.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "DamageShare": {
      "name": "Damage Share",
      "effect": "50% damage taken is redirected to other allies (if possible)",
      "stats": [
        {
          "stat": "Health",
          "value": 2612,
          "unit": ""
        },
        {
          "stat": "Defense",
          "value": 1489,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "FirstLife": {
      "name": "First Life",
      "effect": "25% increased damage until death. 20% decreased damage on death. (Once)",
      "stats": [
        {
          "stat": "Defense",
          "value": 4722,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "APDiscount": {
      "name": "AP Discount",
      "effect": "Skills cost 1 less AP",
      "stats": [
        {
          "stat": "Speed",
          "value": 1055,
          "unit": ""
        }
      ],
      "luminaCost": 30,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "SOSHealingTint": {
      "name": "SOS Healing Tint",
      "effect": "Consume a Healing Tint when falling below 50% Health",
      "stats": [
        {
          "stat": "Defense",
          "value": 1572,
          "unit": ""
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "EmpoweredHealer": {
      "name": "Empowered Healer",
      "effect": "Using a Healing Skill gives 50% more damage for 1 turn",
      "stats": [
        {
          "stat": "Health",
          "value": 2757,
          "unit": ""
        },
        {
          "stat": "Critical Rate",
          "value": 32.0,
          "unit": "%"
        }
      ],
      "luminaCost": 10,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "GradientOvercharge": {
      "name": "Gradient Overcharge",
      "effect": "On turn start, consume 3 Gradient Charges (if able) to deal 200% more damage this turn",
      "stats": [
        {
          "stat": "Health",
          "value": 5514,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    },
    "EmpoweringJumps": {
      "name": "Empowering Jumps",
      "effect": "Counters deal 100% more damage for each successful Jump Counter this turn",
      "stats": [
        {
          "stat": "Defense",
          "value": 1654,
          "unit": ""
        }
      ],
      "luminaCost": 15,
      "source": "https://github.com/DwarfDog/CO33-Picto-Tracker/blob/master/js/datas/skills-data.js",
      "dataVersion": "2026.02.25",
      "gameVersion": "1.5.0",
      "statsBasis": "Nilai statistik sebagaimana dicantumkan dataset sumber; level pengukuran tidak disertakan."
    }
  },
  "weapons": {
    "VD_Lune_1": {
      "name": "Bonbim",
      "sourceLevel": 29,
      "maxPower": 3810,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical Chance naik 5% per Burn pada target."
        },
        {
          "level": 10,
          "effect": "Critical hit menerapkan Burn."
        },
        {
          "level": 20,
          "effect": "Skill Lightning dapat mengonsumsi hingga 100 Burn untuk menambah damage 2% per Burn yang dikonsumsi."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Simonim": {
      "name": "Cleim",
      "sourceLevel": 33,
      "maxPower": 3551,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Damage tidak dapat dikurangi, diblokir, atau diserap oleh afinitas elemen musuh."
        },
        {
          "level": 10,
          "effect": "Damage skill juga menghasilkan damage Light."
        },
        {
          "level": 20,
          "effect": "Jika awal giliran memiliki masing-masing 1 Earth, Fire, Ice, dan Lightning Stain, damage giliran itu menjadi dua kali lipat."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Lune_2": {
      "name": "Esquim",
      "sourceLevel": 29,
      "maxPower": 3916,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Skill yang tidak mengonsumsi Stain mendapat damage +20%; bonus reset saat memakai skill yang mengonsumsi Stain."
        },
        {
          "level": 10,
          "effect": "Serangan dasar mengubah semua Stain menjadi Dark Stain."
        },
        {
          "level": 20,
          "effect": "Dengan 4 Dark Stain aktif, skill dapat mengonsumsi semuanya untuk damage +300%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "Perbedaan sumber: GameFAQs mencatat Max Power 3.916, sedangkan tabel Game8 mencatat 3.616. Nilai GameFAQs ditampilkan sebagai nilai utama; periksa di dalam game jika angka tepat diperlukan.",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Baguettaro": {
      "name": "Baguettaro",
      "sourceLevel": 29,
      "maxPower": 3745,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical hit menerapkan Burn."
        },
        {
          "level": 10,
          "effect": "Almighty Mask memberi damage +50% dan menggandakan Burn pada musuh."
        },
        {
          "level": 20,
          "effect": "Skill Almighty dapat mengonsumsi hingga 100 Burn untuk menambah damage 2% per Burn."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Monoco_2": {
      "name": "Esquiaro",
      "sourceLevel": 29,
      "maxPower": 3745,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Serangan dasar mengubah Bestial Wheel ke Heavy Mask."
        },
        {
          "level": 10,
          "effect": "Heavy Mask memberi 1 Shield kepada semua sekutu."
        },
        {
          "level": 20,
          "effect": "Damage yang diterima berkurang 50% saat Heavy Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Monoco_1": {
      "name": "Cannaro",
      "sourceLevel": 29,
      "maxPower": 3648,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": null,
      "passives": [
        {
          "level": 4,
          "effect": "Free Aim memajukan Bestial Wheel 1 langkah."
        },
        {
          "level": 10,
          "effect": "Damage naik 25% untuk setiap pergantian Mask pada giliran ini."
        },
        {
          "level": 20,
          "effect": "Free Aim memberi damage dua kali lipat saat Almighty Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "Scaling maksimum Level 33 belum tercantum pada tabel Game8 yang dipakai; scaling pada level sumber tersedia dari guide GameFAQs.",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Maelle_2": {
      "name": "Esqium",
      "sourceLevel": 29,
      "maxPower": 3680,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Awal giliran mengonsumsi setiap AP di atas 4 untuk menambah damage 50% per AP yang dipakai."
        },
        {
          "level": 10,
          "effect": "Semua hit dalam Virtuose Stance menerapkan Burn."
        },
        {
          "level": 20,
          "effect": "Skill dengan biaya di bawah 4 AP menerapkan Mark ke semua musuh."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Maelle_1": {
      "name": "Licorum",
      "sourceLevel": 29,
      "maxPower": 3551,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Setiap hit skill berikutnya memberi damage tambahan 10%."
        },
        {
          "level": 10,
          "effect": "Hit pertama skill menerapkan Mark."
        },
        {
          "level": 20,
          "effect": "Hit kedua dan seterusnya tidak menghapus Mark."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Duollison": {
      "name": "Duollison",
      "sourceLevel": 33,
      "maxPower": 3680,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Setiap hit serangan dasar berikutnya pada giliran yang sama memberi damage +100%."
        },
        {
          "level": 10,
          "effect": "Free Aim menerapkan 1 Foretell; serangan dasar mengonsumsi seluruh Foretell untuk damage +50% per tumpuk."
        },
        {
          "level": 20,
          "effect": "Dalam Twilight, Foretell yang dikonsumsi tidak dihapus."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Sciel_2": {
      "name": "Esquion",
      "sourceLevel": 29,
      "maxPower": 3842,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Tidak dapat memasuki Twilight. Jika Sun dan Moon Charge seimbang pada awal giliran, damage naik 100% dan Foretell menjadi dua kali lipat."
        },
        {
          "level": 10,
          "effect": "Awal giliran menghapus seluruh Sun dan Moon Charge, lalu memberi 1 Charge acak."
        },
        {
          "level": 20,
          "effect": "Serangan dasar memberi 1 Sun Charge; menggunakan Tint memberi 1 Moon Charge."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Sciel_1": {
      "name": "Sucetton",
      "sourceLevel": 29,
      "maxPower": 5948,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Setiap hit skill keempat menghasilkan 1 Sun Charge dan menerapkan 5 Foretell."
        },
        {
          "level": 10,
          "effect": "Damage naik 20% per Sun Charge."
        },
        {
          "level": 20,
          "effect": "Biaya AP Sun skill berkurang 1."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Verso_2": {
      "name": "Esquiso",
      "sourceLevel": 33,
      "maxPower": 3551,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Rank S memberi Aureole, tetapi langsung turun ke Rank D."
        },
        {
          "level": 10,
          "effect": "Damage naik 30% setelah dihidupkan kembali."
        },
        {
          "level": 20,
          "effect": "Damage Gradient Attack naik 100%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "VD_Verso_1": {
      "name": "Sucreso",
      "sourceLevel": 29,
      "maxPower": 3713,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai giliran pada Rank D."
        },
        {
          "level": 10,
          "effect": "Setiap Rank mengurangi damage yang diterima 20%, bukan meningkatkan damage serangan."
        },
        {
          "level": 20,
          "effect": "Naik Rank memberi damage +25%; bonus hilang saat terkena serangan."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Abysseram": {
      "name": "Abysseram",
      "sourceLevel": 3,
      "maxPower": 3228,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Defense",
          "rank": "D"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Pada Rank D, damage naik 50%; Rank lain tidak mendapat bonus."
        },
        {
          "level": 10,
          "effect": "Damage serangan dasar naik 50%."
        },
        {
          "level": 20,
          "effect": "Pada Rank D, serangan dasar memulihkan 20% HP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Blodam": {
      "name": "Blodam",
      "sourceLevel": 12,
      "maxPower": 3487,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Rank ditentukan oleh HP yang hilang; naik 1 Rank setiap 20% HP berkurang."
        },
        {
          "level": 10,
          "effect": "Damage skill Light naik 20%."
        },
        {
          "level": 20,
          "effect": "Kenaikan Rank memberi 1 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Chevalam": {
      "name": "Chevalam",
      "sourceLevel": 24,
      "maxPower": 3067,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Mulai pertempuran pada Rank S, tetapi tidak bisa dipulihkan atau menerima Shield."
        },
        {
          "level": 10,
          "effect": "Damage naik 20% setiap giliran berturut-turut tanpa terkena serangan, maksimal 5 tumpuk."
        },
        {
          "level": 20,
          "effect": "Rank S memberi Rush."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Confuso": {
      "name": "Confuso",
      "sourceLevel": 11,
      "maxPower": 3067,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Damage Light dapat memberi Burn saat critical hit."
        },
        {
          "level": 10,
          "effect": "Damage Light menerapkan 3 Burn, bukan Mark."
        },
        {
          "level": 20,
          "effect": "Damage Burn naik 50% per Rank, hingga 300% pada Rank S."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Moissoso": {
      "name": "Contorso",
      "sourceLevel": 11,
      "maxPower": 2841,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Break langsung menaikkan Rank ke S; serangan dasar juga dapat menyebabkan Break."
        },
        {
          "level": 10,
          "effect": "Critical Chance menjadi 100% pada Rank S."
        },
        {
          "level": 20,
          "effect": "Critical hit memicu sambaran petir."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Corpeso": {
      "name": "Corpeso",
      "sourceLevel": 23,
      "maxPower": 3648,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Serangan dasar memberi 2 tumpuk Burn per Rank."
        },
        {
          "level": 10,
          "effect": "Kenaikan Rank memberi 1 AP."
        },
        {
          "level": 20,
          "effect": "Damage Burn naik 50% per Rank, hingga 300% pada Rank S."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Cruleram": {
      "name": "Cruleram",
      "sourceLevel": 3,
      "maxPower": 3454,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "D"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Serangan musuh Powerless tidak menurunkan Rank."
        },
        {
          "level": 10,
          "effect": "Mengenai musuh Powerless memberi +1 Perfection."
        },
        {
          "level": 20,
          "effect": "Counterattack menerapkan Powerless."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Cultam": {
      "name": "Cultam",
      "sourceLevel": 21,
      "maxPower": 3132,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Serangan yang diterima tidak mengurangi Perfection; efek pemulihan HP yang menguranginya."
        },
        {
          "level": 10,
          "effect": "Counterattack memberi 2 AP."
        },
        {
          "level": 20,
          "effect": "Counterattack menaikkan Rank 1 tingkat."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Danseso": {
      "name": "Danseso",
      "sourceLevel": 10,
      "maxPower": 2970,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Serangan dasar memberi 1 Perfection untuk setiap Burn pada target."
        },
        {
          "level": 10,
          "effect": "Saat Powerful aktif, serangan memiliki peluang 20% memberi Burn."
        },
        {
          "level": 20,
          "effect": "Kenaikan Rank memberi 1 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Delaram": {
      "name": "Delaram",
      "sourceLevel": 7,
      "maxPower": 3390,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Mulai pertempuran pada Rank B dengan 50% HP."
        },
        {
          "level": 10,
          "effect": "Serangan dasar memulihkan 15% HP."
        },
        {
          "level": 20,
          "effect": "Rank B memberi Powerful."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Demonam": {
      "name": "Demonam",
      "sourceLevel": 5,
      "maxPower": 2809,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Skill Light menaikkan damage skill Physical berikutnya 50%, dan sebaliknya."
        },
        {
          "level": 10,
          "effect": "Damage skill Physical naik 20%."
        },
        {
          "level": 20,
          "effect": "Damage Light dari skill memulihkan 3% HP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sireso_2": {
      "name": "Dreameso",
      "sourceLevel": 15,
      "maxPower": 3067,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Counterattack menaikkan Rank 1 tingkat."
        },
        {
          "level": 10,
          "effect": "Damage counterattack naik 50%."
        },
        {
          "level": 20,
          "effect": "+2 AP saat melakukan counterattack."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Dualim": {
      "name": "Dualiso",
      "sourceLevel": 9,
      "maxPower": 1776,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Defense",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Setelah serangan dasar, langsung mendapat giliran lagi."
        },
        {
          "level": 10,
          "effect": "Damage serangan dasar naik 50%."
        },
        {
          "level": 20,
          "effect": "Serangan dasar memberi 4 Perfection."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Gaulteram": {
      "name": "Gaulteram",
      "sourceLevel": 7,
      "maxPower": 3261,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Saat terkena serangan, kehilangan 1 Perfection alih-alih 1 Rank."
        },
        {
          "level": 10,
          "effect": "Mencapai Rank S memberi Rush."
        },
        {
          "level": 20,
          "effect": "Awal giliran memberi 2 Perfection."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Gesam": {
      "name": "Gesam",
      "sourceLevel": 28,
      "maxPower": 3228,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Damage skill Light diubah menjadi Physical."
        },
        {
          "level": 10,
          "effect": "Damage skill Physical naik 20%."
        },
        {
          "level": 20,
          "effect": "Biaya AP skill Physical berkurang 1."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Glaceso": {
      "name": "Glaceso",
      "sourceLevel": 9,
      "maxPower": 2873,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical hit memberi 1 Perfection."
        },
        {
          "level": 10,
          "effect": "Critical hit memulihkan 2% HP."
        },
        {
          "level": 20,
          "effect": "Counterattack selalu menjadi critical hit."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Lanceram": {
      "name": "Lanceram",
      "sourceLevel": 1,
      "maxPower": 3713,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "D"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Rank tidak bisa turun di bawah C."
        },
        {
          "level": 10,
          "effect": "Serangan dasar memberi 4 Perfection."
        },
        {
          "level": 20,
          "effect": "Parry memberi 2 Perfection, bukan 1."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacheso_2": {
      "name": "Liteso",
      "sourceLevel": 16,
      "maxPower": 3551,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Serangan dasar menghabiskan semua Shield untuk menambah damage 100% per Shield."
        },
        {
          "level": 10,
          "effect": "Counterattack memberi 1 Shield."
        },
        {
          "level": 20,
          "effect": "Serangan dasar memberi 4 Perfection."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Noahram": {
      "name": "Noahram",
      "sourceLevel": 1,
      "maxPower": 2260,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        }
      ],
      "passives": [],
      "passiveNote": "Tidak ada pasif khusus yang dicantumkan untuk senjata awal ini pada sumber.",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Nosaram": {
      "name": "Nosaram",
      "sourceLevel": 31,
      "maxPower": 3551,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Free Aim memberi Perfection dua kali lipat."
        },
        {
          "level": 10,
          "effect": "Free Aim menghancurkan 2 Shield."
        },
        {
          "level": 20,
          "effect": "Damage Free Aim naik 50%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sakaram": {
      "name": "Sakaram",
      "sourceLevel": 4,
      "maxPower": 2938,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Perfection tidak berkurang, tetapi Rank tidak memberi bonus damage."
        },
        {
          "level": 10,
          "effect": "Damage serangan dasar naik 50%."
        },
        {
          "level": 20,
          "effect": "Serangan dasar memberi 4 Perfection."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Seeram": {
      "name": "Seeram",
      "sourceLevel": 12,
      "maxPower": 3713,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Perfection yang diperoleh bertambah 1, tetapi Rank S tidak bisa dicapai."
        },
        {
          "level": 10,
          "effect": "Serangan dasar memberi 4 Perfection."
        },
        {
          "level": 20,
          "effect": "Damage skill Light naik 20%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Simoso": {
      "name": "Simoso",
      "sourceLevel": 33,
      "maxPower": 3228,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Setiap damage dari skill juga menghasilkan damage Light."
        },
        {
          "level": 10,
          "effect": "Damage Light memiliki peluang 20% menerapkan Burn."
        },
        {
          "level": 20,
          "effect": "Tidak bisa mati selama berada pada Rank A atau lebih tinggi."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sireso_1": {
      "name": "Sireso",
      "sourceLevel": 14,
      "maxPower": 2583,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Bonus damage Perfection dibagikan ke sekutu sebesar setengah nilai; Verso tidak menerima bonus ini."
        },
        {
          "level": 10,
          "effect": "Saat Powerful aktif, Perfection yang diperoleh bertambah 1."
        },
        {
          "level": 20,
          "effect": "Biaya AP skill Support berkurang 1."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacheso_1": {
      "name": "Tireso",
      "sourceLevel": 20,
      "maxPower": 3713,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Menerapkan Mark menaikkan Rank 1 tingkat."
        },
        {
          "level": 10,
          "effect": "Serangan dasar menerapkan Mark."
        },
        {
          "level": 20,
          "effect": "Saat Mark diterapkan, target juga terkena Powerless."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Verleso": {
      "name": "Verleso",
      "sourceLevel": 10,
      "maxPower": 3454,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        }
      ],
      "passives": [],
      "passiveNote": "Tidak ada pasif khusus yang dicantumkan untuk senjata awal ini pada sumber.",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Angerim": {
      "name": "Angerim",
      "sourceLevel": 24,
      "maxPower": 3293,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Serangan dasar memberi 2 Burn per Fire Stain aktif."
        },
        {
          "level": 10,
          "effect": "Awal giliran menghasilkan 1 Fire Stain."
        },
        {
          "level": 20,
          "effect": "Damage Burn naik 30% per Fire Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Benisim": {
      "name": "Benisim",
      "sourceLevel": 8,
      "maxPower": 2744,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Defense",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Biaya AP skill pemulihan berkurang 1."
        },
        {
          "level": 10,
          "effect": "Awal giliran menghasilkan 1 Earth Stain."
        },
        {
          "level": 20,
          "effect": "Skill pemulihan yang mengonsumsi Stain langsung memberi giliran tambahan."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Betelim": {
      "name": "Betelim",
      "sourceLevel": 12,
      "maxPower": 3228,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Skill yang mengonsumsi Stain mendapat bonus damage 20% per tumpuk, maksimal 5; reset saat memakai skill tanpa konsumsi Stain."
        },
        {
          "level": 10,
          "effect": "Jika awal giliran tidak memiliki Stain, hasilkan 2 Stain acak."
        },
        {
          "level": 20,
          "effect": "Mengonsumsi Stain memberi 1 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Braselim": {
      "name": "Braselim",
      "sourceLevel": 15,
      "maxPower": 3390,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical Chance naik 30% per Ice Stain aktif."
        },
        {
          "level": 10,
          "effect": "Critical hit memberi 5% Gradient Charge."
        },
        {
          "level": 20,
          "effect": "Damage skill Fire naik 20%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Chapelim": {
      "name": "Chapelim",
      "sourceLevel": 11,
      "maxPower": 3164,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Damage Break naik 30% per Earth Stain."
        },
        {
          "level": 10,
          "effect": "Memecahkan musuh memberi 9 AP."
        },
        {
          "level": 20,
          "effect": "Awal giliran menghasilkan 1 Earth Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenim_1": {
      "name": "Choralim",
      "sourceLevel": null,
      "maxPower": 3551,
      "element": "Fire",
      "scalingAtSourceLevel": null,
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical Chance menjadi 100% saat 4 Stain aktif bersamaan."
        },
        {
          "level": 10,
          "effect": "Damage naik 20% setiap giliran berturut-turut tanpa terkena serangan, maksimal 5 tumpuk."
        },
        {
          "level": 20,
          "effect": "Critical hit menerapkan Burn."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/81883/weapons",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "Choralim tidak tercantum pada guide item GameFAQs versi 1.01 (2026-12-01). Pasif diambil dari guide GameFAQs 2026-01-21; power dan scaling maksimum dari Game8.",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenim_2": {
      "name": "Colim",
      "sourceLevel": 11,
      "maxPower": 2583,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Saat Stain dikonsumsi, ada peluang 50% menghasilkan Light Stain."
        },
        {
          "level": 10,
          "effect": "Mengonsumsi Light Stain memberi 1 AP."
        },
        {
          "level": 20,
          "effect": "Damage skill naik 20% per Light Stain aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Coralim": {
      "name": "Coralim",
      "sourceLevel": 7,
      "maxPower": 2744,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Defense",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Biaya AP skill Ice berkurang 1."
        },
        {
          "level": 10,
          "effect": "Damage skill Ice naik 20%."
        },
        {
          "level": 20,
          "effect": "Memulai pertempuran dengan 1 Earth Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Deminerim": {
      "name": "Deminerim",
      "sourceLevel": 3,
      "maxPower": 2744,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "D"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Biaya AP skill Lightning berkurang 1."
        },
        {
          "level": 10,
          "effect": "Damage skill Lightning naik 20%."
        },
        {
          "level": 20,
          "effect": "Memulai pertempuran dengan 1 Fire Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Elerim": {
      "name": "Elerim",
      "sourceLevel": 13,
      "maxPower": 3551,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Defense",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Mengonsumsi Earth Stain memberi 1 Shield kepada diri sendiri."
        },
        {
          "level": 10,
          "effect": "Damage skill Earth naik 20%."
        },
        {
          "level": 20,
          "effect": "Serangan dasar menghasilkan Earth Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacherim_1": {
      "name": "Kralim",
      "sourceLevel": 7,
      "maxPower": 3390,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Menggunakan skill meningkatkan damage skill elemen lain sebesar 20%."
        },
        {
          "level": 10,
          "effect": "Jika awal giliran tidak memiliki Stain, hasilkan 2 Stain acak."
        },
        {
          "level": 20,
          "effect": "Mengonsumsi Stain memberi 1 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Lighterim": {
      "name": "Lighterim",
      "sourceLevel": 1,
      "maxPower": 2744,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "D"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Biaya AP skill Fire berkurang 1."
        },
        {
          "level": 10,
          "effect": "Damage skill Fire naik 20%."
        },
        {
          "level": 20,
          "effect": "Memulai pertempuran dengan 1 Fire Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacherim_2": {
      "name": "Lithelim",
      "sourceLevel": 15,
      "maxPower": 3099,
      "element": "Void",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Saat Stain dikonsumsi, ada peluang 50% menghasilkan Light atau Dark Stain; damage skill naik 50% per Dark Stain aktif."
        },
        {
          "level": 10,
          "effect": "Mengonsumsi Light Stain memberi 1 AP."
        },
        {
          "level": 20,
          "effect": "Serangan dasar dapat mengonsumsi 1 Dark Stain untuk damage +200%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Lunerim": {
      "name": "Lunerim",
      "sourceLevel": 1,
      "maxPower": 2421,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "D"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [],
      "passiveNote": "Tidak ada pasif khusus yang dicantumkan untuk senjata awal ini pada sumber.",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Painerim": {
      "name": "Painerim",
      "sourceLevel": 31,
      "maxPower": 2744,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Biaya AP skill Earth berkurang 1."
        },
        {
          "level": 10,
          "effect": "Damage skill Earth naik 20%."
        },
        {
          "level": 20,
          "effect": "Memulai pertempuran dengan 1 Lightning Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Potierim": {
      "name": "Potierim",
      "sourceLevel": 7,
      "maxPower": 2906,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Skill pemulihan menghasilkan 1 Light Stain tambahan."
        },
        {
          "level": 10,
          "effect": "Mengonsumsi Light Stain menerapkan Slow pada musuh acak."
        },
        {
          "level": 20,
          "effect": "Serangan dasar menghasilkan Light Stain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Redalim": {
      "name": "Redalim",
      "sourceLevel": 10,
      "maxPower": 2583,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Skill pemulihan menghasilkan 1 Light Stain tambahan."
        },
        {
          "level": 10,
          "effect": "Awal giliran menghasilkan 1 Ice Stain."
        },
        {
          "level": 20,
          "effect": "Skill pemulihan yang mengonsumsi Stain langsung memberi giliran tambahan."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Saperim": {
      "name": "Saperim",
      "sourceLevel": 10,
      "maxPower": 3067,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Gradient Attack menghasilkan 1 Light Stain tambahan."
        },
        {
          "level": 10,
          "effect": "Sekali per giliran, menghasilkan Fire Stain juga menghasilkan Lightning Stain."
        },
        {
          "level": 20,
          "effect": "Damage Gradient Attack dan Gradient Counter naik 50%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Scaverim": {
      "name": "Scaverim",
      "sourceLevel": 14,
      "maxPower": 4197,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Saat Stain dikonsumsi, ada peluang 50% menghasilkan Dark Stain; damage skill naik 50% per Dark Stain aktif."
        },
        {
          "level": 10,
          "effect": "Serangan dasar dapat mengonsumsi 1 Dark Stain untuk damage +200%."
        },
        {
          "level": 20,
          "effect": "Dengan 4 Dark Stain aktif, skill dapat mengonsumsi semuanya untuk damage +300%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Snowim": {
      "name": "Snowim",
      "sourceLevel": 22,
      "maxPower": 3874,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Saat HP turun di bawah 30%, diri sendiri terkena Freeze dan menahan satu serangan berikutnya."
        },
        {
          "level": 10,
          "effect": "Awal giliran saat Frozen menghapus Freeze dan memulihkan 60% HP."
        },
        {
          "level": 20,
          "effect": "Saat Frozen, dapatkan 2 Ice Stain dan 3 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Trebuchim": {
      "name": "Trebuchim",
      "sourceLevel": 4,
      "maxPower": 3067,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Free Aim menghasilkan Stain acak."
        },
        {
          "level": 10,
          "effect": "Mengonsumsi Stain memberi 1 AP."
        },
        {
          "level": 20,
          "effect": "Serangan dasar menghasilkan 2 Stain acak."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Troubadum": {
      "name": "Troubadim",
      "sourceLevel": 4,
      "maxPower": 3067,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Defense",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Free Aim juga mengenai satu target acak tambahan."
        },
        {
          "level": 10,
          "effect": "Damage Free Aim naik 50%."
        },
        {
          "level": 20,
          "effect": "Free Aim menghasilkan Stain acak."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Chainebum": {
      "name": "Barrier Breaker",
      "sourceLevel": 15,
      "maxPower": 3616,
      "element": "Void",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Shield yang dihancurkan saat menyerang dicuri untuk diri sendiri."
        },
        {
          "level": 10,
          "effect": "Menghancurkan Shield apa pun langsung mengubah stance ke Virtuose."
        },
        {
          "level": 20,
          "effect": "Menyerang musuh yang terkena Mark menghancurkan seluruh Shield-nya."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Battlum": {
      "name": "Battlum",
      "sourceLevel": 10,
      "maxPower": 3067,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Gradient Charge yang diperoleh menjadi dua kali lipat dalam Defensive Stance."
        },
        {
          "level": 10,
          "effect": "Jika Stanceless, serangan dasar mengubah stance ke Defensive."
        },
        {
          "level": 20,
          "effect": "Parry memberi 5% Gradient Charge."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Brulerum": {
      "name": "Brulerum",
      "sourceLevel": 3,
      "maxPower": 2744,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "D"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical hit menerapkan Burn."
        },
        {
          "level": 10,
          "effect": "Serangan dasar menerapkan 2 Burn."
        },
        {
          "level": 20,
          "effect": "Critical Chance menjadi 100% saat Stanceless."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Chaliso": {
      "name": "Chalium",
      "sourceLevel": 13,
      "maxPower": 3422,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Dalam Defensive Stance, setiap Parry memberi 1 Shield; semua Shield hilang pada awal giliran."
        },
        {
          "level": 10,
          "effect": "Damage skill Light naik 20%."
        },
        {
          "level": 20,
          "effect": "Damage counterattack naik 50% per Shield."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenum_2": {
      "name": "Chantenum",
      "sourceLevel": 13,
      "maxPower": 2841,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Jika Stanceless pada awal giliran, otomatis pindah ke Offensive Stance."
        },
        {
          "level": 10,
          "effect": "Biaya AP skill Fire berkurang 1."
        },
        {
          "level": 20,
          "effect": "Pergantian ke Offensive Stance memberi 1 Shield."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Clierum": {
      "name": "Clierum",
      "sourceLevel": 11,
      "maxPower": 3196,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Sekali per giliran, critical hit dari skill memberi 2 AP."
        },
        {
          "level": 10,
          "effect": "Damage skill Lightning naik 20%."
        },
        {
          "level": 20,
          "effect": "Critical Chance naik 50% dalam Offensive Stance."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Coldum": {
      "name": "Coldum",
      "sourceLevel": 21,
      "maxPower": 2583,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical hit memulihkan 2% HP."
        },
        {
          "level": 10,
          "effect": "Critical Chance naik 50% dalam Defensive Stance."
        },
        {
          "level": 20,
          "effect": "Jika Stanceless, serangan dasar mengubah stance ke Defensive."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Duenum": {
      "name": "Duenum",
      "sourceLevel": 7,
      "maxPower": 2421,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Dalam Defensive Stance, setiap AP yang diperoleh juga memberi 1 AP kepada sekutu."
        },
        {
          "level": 10,
          "effect": "Jika Stanceless, serangan dasar mengubah stance ke Defensive."
        },
        {
          "level": 20,
          "effect": "Pergantian stance memberi 1 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Facesum": {
      "name": "Facesum",
      "sourceLevel": 22,
      "maxPower": 3519,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Dalam Offensive Stance, jumlah Burn yang diterapkan menjadi dua kali lipat."
        },
        {
          "level": 10,
          "effect": "Damage Burn naik 50%."
        },
        {
          "level": 20,
          "effect": "Serangan dasar menyebarkan Burn ke target."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Glaisum": {
      "name": "Glaisum",
      "sourceLevel": 14,
      "maxPower": 3713,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Sekutu memulihkan 20% HP saat berpindah ke Virtuose Stance."
        },
        {
          "level": 10,
          "effect": "Mendapat Shell saat keluar dari Virtuose Stance."
        },
        {
          "level": 20,
          "effect": "Status negatif diri sendiri dibersihkan saat masuk ke Virtuose Stance."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Jarum": {
      "name": "Jarum",
      "sourceLevel": 13,
      "maxPower": 2583,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Counterattack mengubah stance ke Virtuose."
        },
        {
          "level": 10,
          "effect": "Counterattack menerapkan 5 Burn."
        },
        {
          "level": 20,
          "effect": "Damage counterattack naik 50% per Shield."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reachum_1": {
      "name": "Lithum",
      "sourceLevel": 21,
      "maxPower": 3228,
      "element": "Void",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Dalam Virtuose Stance, menyerang target yang terkena Mark tidak menghapus Mark."
        },
        {
          "level": 10,
          "effect": "Counterattack mengubah stance ke Virtuose."
        },
        {
          "level": 20,
          "effect": "Mendapat Shell saat keluar dari Virtuose Stance."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Maellum": {
      "name": "Maellum",
      "sourceLevel": 2,
      "maxPower": 3228,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        }
      ],
      "passives": [],
      "passiveNote": "Tidak ada pasif khusus yang dicantumkan untuk senjata awal ini pada sumber.",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Medalum": {
      "name": "Medalum",
      "sourceLevel": 5,
      "maxPower": 2906,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai pertempuran dalam Virtuose Stance."
        },
        {
          "level": 10,
          "effect": "Dalam Virtuose Stance, setiap Burn yang diterapkan menjadi dua kali lipat."
        },
        {
          "level": 20,
          "effect": "Dalam Virtuose Stance, damage Burn menjadi dua kali lipat."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Melarum": {
      "name": "Melarum",
      "sourceLevel": 10,
      "maxPower": 3584,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Sekutu memulihkan 20% HP saat berpindah ke Virtuose Stance."
        },
        {
          "level": 10,
          "effect": "Saat HP di atas 80%, terapkan Shell."
        },
        {
          "level": 20,
          "effect": "Saat HP turun di bawah 50%, pindah ke Virtuose Stance."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reachum_2": {
      "name": "Plenum",
      "sourceLevel": 7,
      "maxPower": 3035,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Jika Stanceless pada awal giliran, otomatis pindah ke Defensive Stance."
        },
        {
          "level": 10,
          "effect": "Damage Break menjadi dua kali lipat dalam Defensive Stance."
        },
        {
          "level": 20,
          "effect": "Biaya AP skill Support berkurang 1."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Seashelum": {
      "name": "Seashelum",
      "sourceLevel": 28,
      "maxPower": 3003,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Pergantian ke Offensive Stance memberi 1 Shield."
        },
        {
          "level": 10,
          "effect": "Jika Stanceless, serangan dasar mengubah stance ke Offensive."
        },
        {
          "level": 20,
          "effect": "Critical Chance naik 50% dalam Offensive Stance."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sekarum": {
      "name": "Sekarum",
      "sourceLevel": 5,
      "maxPower": 3390,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Menghancurkan Shield apa pun langsung mengubah stance ke Virtuose."
        },
        {
          "level": 10,
          "effect": "Free Aim menghancurkan 2 Shield."
        },
        {
          "level": 20,
          "effect": "Dalam Virtuose Stance, semua damage menembus Shield."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Stalum": {
      "name": "Stalum",
      "sourceLevel": 11,
      "maxPower": 3228,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Awal giliran memberi Burn pada diri sendiri dan damage naik 10% per tumpuk Burn tersebut."
        },
        {
          "level": 10,
          "effect": "Serangan dasar menerapkan 2 Burn."
        },
        {
          "level": 20,
          "effect": "Dalam Defensive Stance, damage Burn yang diterima berubah menjadi pemulihan HP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenum_1": {
      "name": "Tissenum",
      "sourceLevel": 13,
      "maxPower": 3874,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Damage Break menjadi dua kali lipat dalam Defensive Stance."
        },
        {
          "level": 10,
          "effect": "Memecahkan musuh memberi 9 AP."
        },
        {
          "level": 20,
          "effect": "Break menghasilkan damage Earth yang besar."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Veremum": {
      "name": "Veremum",
      "sourceLevel": 15,
      "maxPower": 3293,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Jika Stanceless, serangan dasar mengubah stance ke Offensive."
        },
        {
          "level": 10,
          "effect": "Counterattack menerapkan Defenceless."
        },
        {
          "level": 20,
          "effect": "Critical Chance naik 50% dalam Offensive Stance."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Volesterum": {
      "name": "Volesterum",
      "sourceLevel": 16,
      "maxPower": 3293,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Pergantian stance memberi 1 AP."
        },
        {
          "level": 10,
          "effect": "Jika Stanceless, serangan dasar mengubah stance ke Defensive."
        },
        {
          "level": 20,
          "effect": "Pergantian stance memulihkan 5% HP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Yeverum": {
      "name": "Yeverum",
      "sourceLevel": 31,
      "maxPower": 3358,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Menerapkan Shell juga memberi 1 Shield."
        },
        {
          "level": 10,
          "effect": "Saat memberi Shield, dapatkan 1 AP."
        },
        {
          "level": 20,
          "effect": "Pergantian ke Virtuose Stance menggandakan semua Shield sekutu."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Algueron": {
      "name": "Algueron",
      "sourceLevel": 10,
      "maxPower": 3228,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Free Aim dapat mengonsumsi 1 Foretell untuk damage +100%."
        },
        {
          "level": 10,
          "effect": "Serangan dasar menerapkan 3 Foretell."
        },
        {
          "level": 20,
          "effect": "Dalam Twilight, damage Free Aim menjadi dua kali lipat."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Blizzon": {
      "name": "Blizzon",
      "sourceLevel": 14,
      "maxPower": 4197,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Selama memiliki Moon Charge, Moon skill selalu critical, tetapi damage yang diterima menjadi dua kali lipat."
        },
        {
          "level": 10,
          "effect": "Damage naik 25% per Moon Charge."
        },
        {
          "level": 20,
          "effect": "Serangan dasar memberi 1 Moon Charge."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Bourgelon": {
      "name": "Bourgelon",
      "sourceLevel": 12,
      "maxPower": 3099,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Mengonsumsi Foretell menerapkan 2 Burn pada target per Sun Charge."
        },
        {
          "level": 10,
          "effect": "Damage Burn naik 100% dalam Twilight."
        },
        {
          "level": 20,
          "effect": "Sun skill menghasilkan 1 Charge tambahan."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Charnon": {
      "name": "Charnon",
      "sourceLevel": 31,
      "maxPower": 2970,
      "element": "Void",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Critical Chance menjadi 100% selama Twilight."
        },
        {
          "level": 10,
          "effect": "Critical hit menerapkan 1 Foretell."
        },
        {
          "level": 20,
          "effect": "Damage naik 20% setiap giliran berturut-turut tanpa terkena serangan, maksimal 5 tumpuk."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Chation": {
      "name": "Chation",
      "sourceLevel": 7,
      "maxPower": 3551,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Sun skill selalu menerapkan 10 Foretell, tetapi damage yang diterima menjadi dua kali lipat."
        },
        {
          "level": 10,
          "effect": "Serangan dasar memberi Moon Charge dan mengonsumsi seluruh Foretell untuk menerapkan Burn."
        },
        {
          "level": 20,
          "effect": "Damage Burn naik 100% dalam Twilight."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Corderon": {
      "name": "Corderon",
      "sourceLevel": 13,
      "maxPower": 2744,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai pertempuran dengan Curse; damage naik 50% selama Curse aktif."
        },
        {
          "level": 10,
          "effect": "Memasuki Twilight mengatur ulang durasi Curse."
        },
        {
          "level": 20,
          "effect": "Memasuki Twilight memberi giliran tambahan."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Direton": {
      "name": "Direton",
      "sourceLevel": 14,
      "maxPower": 4035,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Awal giliran memberi 1 AP per Moon Charge."
        },
        {
          "level": 10,
          "effect": "Serangan dasar memberi 1 Moon Charge."
        },
        {
          "level": 20,
          "effect": "Dalam Twilight, serangan dasar menghabiskan semua AP, menerapkan 1 Foretell, dan mendapat damage +50% per AP yang dipakai."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Garganon": {
      "name": "Garganon",
      "sourceLevel": 15,
      "maxPower": 3132,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Defense",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Selama memiliki Sun Charge, setiap serangan yang diterima memberi Burn."
        },
        {
          "level": 10,
          "effect": "Counterattack menerapkan 1 Burn per Sun Charge."
        },
        {
          "level": 20,
          "effect": "Serangan dasar dapat mengonsumsi 1 Sun Charge untuk menerapkan 5 Foretell."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Gobluson": {
      "name": "Gobluson",
      "sourceLevel": 12,
      "maxPower": 3358,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Dalam Twilight, setiap Foretell yang diterapkan juga mengenai musuh acak lain."
        },
        {
          "level": 10,
          "effect": "Setiap 3 Foretell dari skill menerapkan 1 Burn."
        },
        {
          "level": 20,
          "effect": "Damage skill Fire naik 20%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacheron_1": {
      "name": "Guleson",
      "sourceLevel": 25,
      "maxPower": 3132,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Awal Twilight menerapkan Mark ke semua musuh."
        },
        {
          "level": 10,
          "effect": "Menyerang musuh yang terkena Mark saat Twilight tidak menghapus Mark."
        },
        {
          "level": 20,
          "effect": "Menerapkan Mark memberi 3 Foretell."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Hevason": {
      "name": "Hevason",
      "sourceLevel": 5,
      "maxPower": 3454,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Defense",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Free Aim dapat mengonsumsi Sun Charge untuk menerapkan 5 Foretell, atau Moon Charge untuk damage +400%."
        },
        {
          "level": 10,
          "effect": "Mengonsumsi Sun atau Moon Charge memberi 1 AP."
        },
        {
          "level": 20,
          "effect": "Serangan dasar memberi 1 Moon Charge."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacheron_2": {
      "name": "Litheson",
      "sourceLevel": 16,
      "maxPower": 2809,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Saat Moon, sekutu mendapat Greater Rush; saat Sun, musuh mendapat Greater Slow; saat Twilight, keduanya aktif."
        },
        {
          "level": 10,
          "effect": "Dalam Twilight, sekutu mendapat Greater Rush dan musuh Greater Slow."
        },
        {
          "level": 20,
          "effect": "Sekali per giliran, menerapkan Buff atau Debuff memberi 3 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Lusteson": {
      "name": "Lusteson",
      "sourceLevel": 9,
      "maxPower": 3422,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Membunuh musuh dengan Foretell menyebarkan seluruh Foretell target ke musuh acak lain."
        },
        {
          "level": 10,
          "effect": "Mengonsumsi Foretell menerapkan Mark."
        },
        {
          "level": 20,
          "effect": "Damage skill Dark naik 20%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenon_2": {
      "name": "Martenon",
      "sourceLevel": 28,
      "maxPower": 3874,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Awal Twilight memberi damage ke semua musuh berdasarkan jumlah Charge."
        },
        {
          "level": 10,
          "effect": "Awal Twilight menerapkan 2 Foretell per Charge ke semua musuh."
        },
        {
          "level": 20,
          "effect": "Generasi Sun dan Moon Charge menjadi dua kali lipat."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Minason": {
      "name": "Minason",
      "sourceLevel": 22,
      "maxPower": 2809,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Damage Sun skill meningkat sesuai jumlah Foretell pada target; Moon skill tidak menghasilkan Moon Charge."
        },
        {
          "level": 10,
          "effect": "Dengan minimal 1 Sun Charge, setiap Foretell yang dikonsumsi memberi 1 AP."
        },
        {
          "level": 20,
          "effect": "Serangan dasar dapat mengonsumsi 1 Sun Charge untuk menerapkan 5 Foretell."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Contorson": {
      "name": "Moisson",
      "sourceLevel": 17,
      "maxPower": 3325,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Dalam Twilight, semua damage diubah menjadi Dark damage."
        },
        {
          "level": 10,
          "effect": "Damage skill Dark naik 20%."
        },
        {
          "level": 20,
          "effect": "Mendapat Shell saat Moon, Powerful saat Sun, dan Rush saat Twilight."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Ramasson": {
      "name": "Ramasson",
      "sourceLevel": 8,
      "maxPower": 3519,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Awal giliran dapat mengonsumsi 1 Moon Charge untuk memulihkan 20% HP seluruh sekutu."
        },
        {
          "level": 10,
          "effect": "Serangan dasar memberi 1 Moon Charge."
        },
        {
          "level": 20,
          "effect": "Moon skill menghasilkan 1 Charge tambahan."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Rangeson": {
      "name": "Rangeson",
      "sourceLevel": 7,
      "maxPower": 3132,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulihkan 5% HP per Foretell yang diterapkan."
        },
        {
          "level": 10,
          "effect": "Biaya AP skill pemulihan berkurang 1."
        },
        {
          "level": 20,
          "effect": "Efektivitas pemulihan naik 20% per Moon Charge; serangan dasar memberi 1 Moon Charge."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sadon": {
      "name": "Sadon",
      "sourceLevel": 11,
      "maxPower": 2583,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Awal giliran memberi 1 Shield jika memiliki Sun Charge."
        },
        {
          "level": 10,
          "effect": "Musuh yang menghancurkan Shield terkena 5 Foretell."
        },
        {
          "level": 20,
          "effect": "Counterattack memberi 2 Sun Charge."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Scieleson": {
      "name": "Scieleson",
      "sourceLevel": 5,
      "maxPower": 3454,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [],
      "passiveNote": "Tidak ada pasif khusus yang dicantumkan untuk senjata awal ini pada sumber.",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenon_1": {
      "name": "Tisseron",
      "sourceLevel": 13,
      "maxPower": 3067,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Menggunakan Moon skill memperpanjang Twilight 1 giliran dan Sun skill menaikkan damage Twilight 50%."
        },
        {
          "level": 10,
          "effect": "Durasi Twilight bertambah 1 giliran."
        },
        {
          "level": 20,
          "effect": "Memasuki Twilight memberi giliran tambahan."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenaro_1": {
      "name": "Ballaro",
      "sourceLevel": 14,
      "maxPower": 3067,
      "element": "Light",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Urutan Bestial Wheel dibalik."
        },
        {
          "level": 10,
          "effect": "Skill yang di-upgrade memberi 1 AP kepada semua sekutu lain."
        },
        {
          "level": 20,
          "effect": "Almighty Mask memberi 2 AP kepada semua sekutu."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Boucharo": {
      "name": "Boucharo",
      "sourceLevel": 11,
      "maxPower": 3228,
      "element": "Fire",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai pertempuran dengan Agile Mask."
        },
        {
          "level": 10,
          "effect": "Agile Mask memberi Rush selama 3 giliran."
        },
        {
          "level": 20,
          "effect": "Critical Chance naik 50% saat Agile Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Brumaro": {
      "name": "Brumaro",
      "sourceLevel": 27,
      "maxPower": 3390,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Mendapat giliran tambahan saat Almighty Mask aktif."
        },
        {
          "level": 10,
          "effect": "Almighty Mask memberi 3 AP."
        },
        {
          "level": 20,
          "effect": "Sekali per pertempuran, bangkit dengan HP penuh jika KO saat Almighty Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Chromaro": {
      "name": "Chromaro",
      "sourceLevel": 31,
      "maxPower": 3390,
      "element": "Ice",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai pertempuran dengan Caster Mask."
        },
        {
          "level": 10,
          "effect": "Caster Mask memberi Regen selama 3 giliran."
        },
        {
          "level": 20,
          "effect": "Biaya AP skill berkurang 1 saat Caster Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacharo_2": {
      "name": "Fragaro",
      "sourceLevel": 15,
      "maxPower": 4197,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "C"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Defense",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Free Aim memutar Bestial Wheel ke nilai acak."
        },
        {
          "level": 10,
          "effect": "Free Aim memberi damage +100% pada semua Mask selain Almighty."
        },
        {
          "level": 20,
          "effect": "Critical Chance menjadi 100% saat Almighty Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Grandaro": {
      "name": "Grandaro",
      "sourceLevel": 21,
      "maxPower": 3551,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Defense",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai pertempuran dengan Heavy Mask."
        },
        {
          "level": 10,
          "effect": "Heavy Mask memberi Shell selama 3 giliran."
        },
        {
          "level": 20,
          "effect": "Setiap terkena hit memberi 1 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Joyaro": {
      "name": "Joyaro",
      "sourceLevel": 25,
      "maxPower": 3713,
      "element": "Lightning",
      "scalingAtSourceLevel": [
        {
          "stat": "Defense",
          "rank": "B"
        },
        {
          "stat": "Agility",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Defense",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai pertempuran dengan Almighty Mask."
        },
        {
          "level": 10,
          "effect": "Damage naik 20% setiap giliran berturut-turut tanpa terkena serangan, maksimal 5 tumpuk."
        },
        {
          "level": 20,
          "effect": "Damage Break menjadi dua kali lipat saat Almighty Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Monocaro": {
      "name": "Monocaro",
      "sourceLevel": 9,
      "maxPower": 2744,
      "element": "Physical",
      "scalingAtSourceLevel": [
        {
          "stat": "Agility",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "C"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Agility",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memulai pertempuran dengan Balanced Mask."
        },
        {
          "level": 10,
          "effect": "Balanced Mask memberi Powerful selama 3 giliran."
        },
        {
          "level": 20,
          "effect": "Critical hit memberi damage +30% saat Balanced Mask aktif."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Reacharo_1": {
      "name": "Nusaro",
      "sourceLevel": 10,
      "maxPower": 4197,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "C"
        },
        {
          "stat": "Agility",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Agility",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Parry menaikkan Bestial Wheel 1 langkah; terkena damage mengatur ulang Wheel."
        },
        {
          "level": 10,
          "effect": "Damage skill yang di-upgrade naik 30%."
        },
        {
          "level": 20,
          "effect": "Pergantian Mask memberi 1 AP."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sidaro": {
      "name": "Sidaro",
      "sourceLevel": 28,
      "maxPower": 3035,
      "element": "Dark",
      "scalingAtSourceLevel": [
        {
          "stat": "Might",
          "rank": "B"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Might",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "S"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Setiap skill yang di-upgrade memberi damage +30%; reset saat memakai skill yang tidak di-upgrade."
        },
        {
          "level": 10,
          "effect": "Serangan dasar memutar Bestial Wheel ke nilai acak."
        },
        {
          "level": 20,
          "effect": "Skill yang di-upgrade memberi 1 AP kepada semua sekutu lain."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    },
    "Sirenaro_2": {
      "name": "Urnaro",
      "sourceLevel": 20,
      "maxPower": 3422,
      "element": "Earth",
      "scalingAtSourceLevel": [
        {
          "stat": "Vitality",
          "rank": "A"
        },
        {
          "stat": "Luck",
          "rank": "B"
        }
      ],
      "scalingAtLevel33": [
        {
          "stat": "Vitality",
          "rank": "S"
        },
        {
          "stat": "Luck",
          "rank": "A"
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Memecahkan musuh mengubah Mask ke Almighty."
        },
        {
          "level": 10,
          "effect": "Almighty Mask memberi 2 AP kepada sekutu."
        },
        {
          "level": 20,
          "effect": "Damage Break naik 50%."
        }
      ],
      "passiveNote": "",
      "sources": [
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/515747"
      ],
      "dataNote": "",
      "passiveLanguage": "Ringkasan Bahasa Indonesia, bukan kutipan langsung."
    }
  },
  "specialWeapons": {
    "Baguette": {
      "name": "Baguette (New Game+)",
      "unresolvedId": true,
      "id": null,
      "element": "Void",
      "variants": [
        {
          "character": "Gustave",
          "maxPower": 6873,
          "element": "Void",
          "scalingAtLevel33": [
            {
              "stat": "Agility",
              "rank": "A"
            },
            {
              "stat": "Defense",
              "rank": "S"
            }
          ]
        },
        {
          "character": "Verso",
          "maxPower": 6873,
          "element": "Void",
          "scalingAtLevel33": null,
          "scalingNote": "Game8 menyatakan scaling Verso belum selesai dicatat. Guide GameFAQs menggabungkan Gustave/Verso dengan Defense S dan Agility A."
        },
        {
          "character": "Lune",
          "maxPower": 6873,
          "element": "Void",
          "scalingAtLevel33": [
            {
              "stat": "Vitality",
              "rank": "A"
            },
            {
              "stat": "Defense",
              "rank": "S"
            }
          ]
        },
        {
          "character": "Maelle",
          "maxPower": 6873,
          "element": "Void",
          "scalingAtLevel33": [
            {
              "stat": "Defense",
              "rank": "A"
            },
            {
              "stat": "Luck",
              "rank": "S"
            }
          ]
        },
        {
          "character": "Sciel",
          "maxPower": 8039,
          "element": "Void",
          "scalingAtLevel33": [
            {
              "stat": "Agility",
              "rank": "A"
            },
            {
              "stat": "Luck",
              "rank": "S"
            }
          ]
        },
        {
          "character": "Monoco",
          "maxPower": 8039,
          "element": "Void",
          "scalingAtLevel33": [
            {
              "stat": "Vitality",
              "rank": "A"
            },
            {
              "stat": "Agility",
              "rank": "S"
            }
          ]
        }
      ],
      "passives": [
        {
          "level": 4,
          "effect": "Karakter langsung KO saat pertempuran dimulai."
        },
        {
          "level": 10,
          "effect": "Bangkit kembali dengan 100% HP. Sekali per pertempuran."
        },
        {
          "level": 20,
          "effect": "Mendapat giliran pertama."
        }
      ],
      "acquisitionNote": "Simpan minimal satu Festival Token dari Expedition Festival pada Prologue run pertama. Selesaikan permainan, mulai New Game+, temui Sophie di Lumiere, lalu tukarkan token di keranjang roti dekat Boulangerie. Karakter yang sedang dikendalikan menerima versi Baguette-nya.",
      "powerDiscrepancy": "Game8 mencatat Max Power 6.873 untuk Gustave, Lune, dan Maelle, serta 8.039 untuk Sciel dan Monoco. Guide GameFAQs versi 1.01 yang diperbarui 2026-12-01 mencatat 3.228 untuk semua varian. Nilai Game8 dipakai sebagai nilai utama; perbedaan sumber ditampilkan agar dapat diperiksa di dalam game.",
      "sources": [
        "https://game8.co/games/Clair-Obscur-Expedition-33/archives/520971",
        "https://gamefaqs.gamespot.com/ps5/469495-clair-obscur-expedition-33/faqs/82352/items",
        "https://www.ign.com/wikis/clair-obscur-expedition-33/New_Game%2B"
      ],
      "countedInInventory": false
    }
  }
});
