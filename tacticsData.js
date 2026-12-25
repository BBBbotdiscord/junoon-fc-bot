module.exports = {
  rcb_lcb: {
    code: 'rcb_lcb',
    label: 'RCB / LCB — Wide Centre-Backs',
    shortLabel: 'RCB / LCB',
    emoji: '🛡️',
    fc27Role: 'Ball-Playing Defender (Defend) / Defender (Defend)',
    playstyles: 'Intercept+, Anticipate+, Jockey, Pinged Pass',
    lane: 'Right & Left Half-Spaces',
    zone: 'Defensive Third (Box Edge to Halfway Line)',
    pitchFile: 'rcb_lcb.png',
    inPossession: [
      'Split wide toward the touchline when the GK or CCB has possession to open clean passing triangles.',
      'Look for crisp driven ground passes (R1+X / RB+A) into your wide mid (RM/LM) or ball-side CDM.',
      'Step into the half-space to create a numerical overload only when the nearest CDM drops to cover.',
      'Avoid blind cross-field lofted passes under high press; recycle back through CCB or GK.'
    ],
    outOfPossession: [
      'Protect the half-space channel behind RM/LM whenever the opponent counters down the wings.',
      'Jockey and delay wide attackers toward the touchline rather than diving into tackles early.',
      'Tuck inside to narrow gaps whenever the ball moves to the opposite flank.',
      'Track third-man runners cutting diagonally from wide areas into the penalty box.'
    ],
    planB: [
      '5-3-2 Hold Lead (75+ min): Stay strictly behind the halfway line; zero overlapping runs.',
      'Clear danger into wide channels early rather than playing out under late-game team press.'
    ]
  },

  ccb: {
    code: 'ccb',
    label: 'CCB — Central Centre-Back (Anchor)',
    shortLabel: 'CCB',
    emoji: '🧱',
    fc27Role: 'Defender (Defend) — Defensive Line Anchor',
    playstyles: 'Aerial+, Anticipate+, Bruiser, Block',
    lane: 'Central Lane',
    zone: 'Defensive Third (Penalty Box to 10 Yards Inside Own Half)',
    pitchFile: 'ccb.png',
    inPossession: [
      'Act as the central pivot between RCB and LCB to switch the point of attack smoothly.',
      'Keep touches minimal (1–2 touches max) and feed whichever CDM shows an open angle.',
      'Never dribble into midfield; your primary job is maintaining rest-defence security.'
    ],
    outOfPossession: [
      'Control the defensive line depth and call offside traps when the opponent turns backward.',
      'Stay glued to the central striker; let RCB/LCB step out to wide threats while you guard the penalty spot.',
      'Dominate central aerial duels on crosses and long goal kicks.'
    ],
    planB: [
      '5-3-2 Hold Lead (75+ min): Drop 5 yards deeper to eliminate space in behind for pacey subs.',
      'Prioritize clearing near-post crosses and blocking central edge-of-box finesse shots.'
    ]
  },

  rdm_ldm: {
    code: 'rdm_ldm',
    label: 'RCDM / LCDM — Double Pivot',
    shortLabel: 'RCDM / LCDM',
    emoji: '⚙️',
    fc27Role: 'Holding (Defend) + Deep-Lying Playmaker (Build-Up)',
    playstyles: 'Intercept+, Incisive Pass+, Press Proven, Relentless',
    lane: 'Central Lane + Both Half-Spaces',
    zone: 'Middle Third (Centre Circle to Own Box Edge)',
    pitchFile: 'rdm_ldm.png',
    inPossession: [
      'Operate on staggered heights: one CDM drops near CCB to build up while the other links with CAM.',
      'Keep the tempo fast with one-touch triangles to bypass the opponent’s front press.',
      'Switch play from a congested flank to the weak-side RM/LM as soon as full-backs tuck in.'
    ],
    outOfPossession: [
      'Screen central passing lanes into the opponent’s CAM and strikers before pressing the ball carrier.',
      'When RM or LM is caught high upfield, the ball-side CDM shifts wide to slow the counter until RCB/LCB recovers.',
      'Never both press the same ball carrier—one presses, one covers the cutback zone (Zone 14).'
    ],
    planB: [
      '5-3-2 Hold Lead (75+ min): Both CDMs hold position in front of the back five; lock the central corridor.',
      '3-4-1-2 Chase Game: Deep-Lying Playmaker pushes to the edge of the box for recycled long shots.'
    ]
  },

  cam: {
    code: 'cam',
    label: 'CAM — Attacking Midfielder',
    shortLabel: 'CAM',
    emoji: '🎯',
    fc27Role: 'Playmaker (Balanced) / Shadow Striker (Attack)',
    playstyles: 'Incisive Pass+, Technical+, First Touch, Tiki Taka',
    lane: 'Central Lane + Both Half-Spaces (Zone 14)',
    zone: 'Attacking Midfield Pocket (Between Opponent Midfield & Backline)',
    pitchFile: 'cam.png',
    inPossession: [
      'Find pockets of space behind the opponent’s CDMs instead of dropping too deep onto our own pivot.',
      'Combine with RS and LS for quick 1-2 wall passes and slip angled through balls behind centre-backs.',
      'Drift into the half-space to overload the flank alongside RM/LM when the middle is congested.'
    ],
    outOfPossession: [
      'Lead the second line of press—shadow-block passes back to the opponent’s holding midfielder.',
      'Force opposition centre-backs toward one side of the pitch so our wide mid and CDM can trap them.',
      'Stay available as the central outlet ball as soon as our defenders win possession.'
    ],
    planB: [
      '5-3-2 Hold Lead (75+ min): Drop into a flat midfield three alongside the two CDMs to shut down central lanes.',
      '3-4-1-2 Chase Game: Crash the penalty box late for low driven cutbacks from the wings.'
    ]
  },

  rm_lm: {
    code: 'rm_lm',
    label: 'RM / LM — Wide Midfielders',
    shortLabel: 'RM / LM',
    emoji: '⚡',
    fc27Role: 'Winger (Balanced) / Wide Midfielder (Balanced)',
    playstyles: 'Whipped Pass+, Relentless+, Rapid, Quick Step',
    lane: 'Right & Left Wing (Touchline Corridors)',
    zone: 'Full-Flank Corridor (Own Byline to Opponent Byline)',
    pitchFile: 'rm_lm.png',
    inPossession: [
      'Hug the touchline during build-up to stretch the opponent’s back four horizontally.',
      'Attack the space behind overlapping full-backs on transitions; deliver whipped crosses or low cutbacks.',
      'When the ball is on the opposite wing, attack the back post as a third forward.'
    ],
    outOfPossession: [
      'Track back immediately on turnovers to form a compact flat back five alongside RCB, CCB, and LCB.',
      'Prevent opposition wingers from cutting inside onto their strong foot; show them down the line.',
      'Manage stamina carefully in the first 60 minutes so you can sprint both ways late in matches.'
    ],
    planB: [
      '5-3-2 Hold Lead (75+ min): Operate as pure wing-backs; do not cross the halfway line unless on a 3v2 counter.',
      '3-4-1-2 Chase Game: Stay high and wide on the shoulder of the opponent’s full-backs.'
    ]
  },

  rs_ls: {
    code: 'rs_ls',
    label: 'RS / LS — Strike Partnership',
    shortLabel: 'RS / LS',
    emoji: '🔥',
    fc27Role: 'Advanced Forward (Attack) + False 9 / Poacher',
    playstyles: 'Finesse Shot+, Low Driven Shot+, Quick Step, First Touch',
    lane: 'Central Lane + Inner Half-Spaces',
    zone: 'Final Third & Opposition Penalty Box',
    pitchFile: 'rs_ls.png',
    inPossession: [
      'Move on opposite wavelengths: when one striker drops short toward CAM to link, the other darts in behind.',
      'Make diagonal runs across the centre-backs’ blindside rather than standing static offside.',
      'Attack near-post and penalty-spot lanes aggressively when RM or LM reaches the byline.'
    ],
    outOfPossession: [
      'Press the opponent’s centre-backs at a curved angle to cut off the pass to their GK or second CB.',
      'Do not chase the GK blindly; funnel play toward our strong-side touchline trap.',
      'Stay split in the half-spaces on defensive corners to launch rapid two-man counter-attacks.'
    ],
    planB: [
      '5-3-2 Hold Lead (75+ min): Hold the ball up near the corner flag or draw fouls to relieve pressure.',
      '3-4-1-2 Chase Game: Pin both centre-backs centrally and attack every early cross into the box.'
    ]
  }
};

