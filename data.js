const ALL = [
  // ── ARABIAN ──────────────────────────────────────────────────────────────
  { breed:"Arabian", coat:"Rose Grey Bay", type:"Superior", tier:"S", hp:7, sta:7, spd:6, acc:6, cost:1250, handling:"Elite", combat:"High", temperament:"Skittish despite stats — bonds into calm", img:"Arabian_Rose_Grey_Bay" },
  { breed:"Arabian", coat:"Black",         type:"Superior", tier:"S", hp:6, sta:6, spd:6, acc:6, cost:1050, handling:"Elite", combat:"High", temperament:"Skittish despite stats — bonds into calm", img:"Arabian_Black" },
  { breed:"Arabian", coat:"White",         type:"Superior", tier:"S", hp:5, sta:5, spd:6, acc:6, cost:1200, handling:"Elite", combat:"High", temperament:"Skittish despite stats — bonds into calm", img:"Arabian_White" },
  { breed:"Arabian", coat:"Dark Brown",    type:"Superior", tier:"S", hp:3, sta:5, spd:6, acc:4, cost:450, handling:"Elite", combat:"High", temperament:"Skittish despite stats — bonds into calm", img:"Arabian_Brindle" },
  { breed:"Arabian", coat:"Red Chestnut",  type:"Superior", tier:"S", hp:3, sta:4, spd:5, acc:4, cost:250, handling:"Elite", combat:"High", temperament:"Skittish despite stats — bonds into calm", img:"Arabian_Red" },

  // ── MISSOURI FOX TROTTER ─────────────────────────────────────────────────
  { breed:"Missouri Fox Trotter", coat:"Amber Champagne",    type:"Work/Race", tier:"A", hp:5, sta:6, spd:7, acc:5, cost:950, handling:"Standard", combat:"Medium", temperament:"Calm and steady under pressure", img:"Missouri_Fox_Trotter_Amber_Champagne" },
  { breed:"Missouri Fox Trotter", coat:"Silver Dapple Pinto",type:"Work/Race", tier:"A", hp:5, sta:6, spd:7, acc:5, cost:950, handling:"Standard", combat:"Medium", temperament:"Calm and steady under pressure", img:"Missouri_Fox_Trotter_Silver_Dapple_Pinto" },

  // ── TURKOMAN ─────────────────────────────────────────────────────────────
  { breed:"Turkoman", coat:"Gold",       type:"War", tier:"A", hp:6, sta:5, spd:6, acc:5, cost:925, handling:"Standard", combat:"High", temperament:"Brave in combat, rarely spooks", img:"Turkoman_Gold" },
  { breed:"Turkoman", coat:"Dark Bay",   type:"War", tier:"A", hp:5, sta:5, spd:5, acc:5, cost:925, handling:"Standard", combat:"High", temperament:"Brave in combat, rarely spooks", img:"Turkoman_Dark_Bay" },
  { breed:"Turkoman", coat:"Silver Grey",type:"War", tier:"A", hp:5, sta:5, spd:5, acc:4, cost:950, handling:"Standard", combat:"High", temperament:"Brave in combat, rarely spooks", img:"Turkoman_Silver_Grey" },

  // ── ARDENNES ─────────────────────────────────────────────────────────────
  { breed:"Ardennes", coat:"Strawberry Roan",type:"War", tier:"A", hp:7, sta:5, spd:3, acc:3, cost:450, handling:"Standard", combat:"High", temperament:"Extremely calm — top war horse temperament", img:"Ardennes_Strawberry_Roan" },
  { breed:"Ardennes", coat:"Bay Roan",       type:"War", tier:"A", hp:5, sta:4, spd:3, acc:3, cost:140, handling:"Standard", combat:"High", temperament:"Extremely calm — top war horse temperament", img:"Ardennes_Bay_Roan" },
  { breed:"Ardennes", coat:"Iron Grey",      type:"War", tier:"A", hp:7, sta:5, spd:3, acc:3, cost:0,   handling:"Standard", combat:"High", temperament:"Extremely calm — top war horse temperament", img:"Ardennes_Iron_Grey" },

  // ── ANDALUSIAN ───────────────────────────────────────────────────────────
  { breed:"Andalusian", coat:"Rose Grey",type:"War", tier:"A", hp:7, sta:5, spd:3, acc:3, cost:440, handling:"Standard", combat:"High", temperament:"Extremely calm — top war horse temperament", img:"Andalusian_Rose_Grey" },
  { breed:"Andalusian", coat:"Dark Bay", type:"War", tier:"A", hp:5, sta:4, spd:3, acc:3, cost:140, handling:"Standard", combat:"High", temperament:"Extremely calm — top war horse temperament", img:"Andalusian_Dark_Bay" },
  { breed:"Andalusian", coat:"Perlino",  type:"War", tier:"A", hp:7, sta:5, spd:3, acc:3, cost:475, handling:"Standard", combat:"High", temperament:"Extremely calm — top war horse temperament", img:"Andalusian_Perlino" },

  // ── HUNGARIAN HALFBRED ───────────────────────────────────────────────────
  { breed:"Hungarian Halfbred", coat:"Dapple Dark Grey", type:"War", tier:"B", hp:5, sta:4, spd:3, acc:3, cost:150, handling:"Standard", combat:"High", temperament:"Calm under fire — won't buck in firefights", img:"Hungarian_Halfbred_Dapple_Dark_Grey" },
  { breed:"Hungarian Halfbred", coat:"Flaxen Chestnut",  type:"War", tier:"B", hp:4, sta:3, spd:3, acc:3, cost:130, handling:"Standard", combat:"High", temperament:"Calm under fire — won't buck in firefights", img:"Hungarian_Halfbred_Flaxen_Chestnut" },
  { breed:"Hungarian Halfbred", coat:"Piebald Tobiano",  type:"War", tier:"B", hp:4, sta:3, spd:3, acc:3, cost:130, handling:"Standard", combat:"High", temperament:"Calm under fire — won't buck in firefights", img:"Hungarian_Halfbred_Piebald_Tobiano" },

  // ── DUTCH WARMBLOOD ──────────────────────────────────────────────────────
  { breed:"Dutch Warmblood", coat:"Cremello Gold",type:"Work", tier:"B", hp:6, sta:6, spd:5, acc:5, cost:0,   handling:"Standard", combat:"Medium", temperament:"Moderate — calm for work, manageable in combat", img:"Dutch_Warmblood_Cremello" },
  { breed:"Dutch Warmblood", coat:"Chocolate Roan",type:"Work", tier:"B", hp:5, sta:6, spd:4, acc:3, cost:450, handling:"Standard", combat:"Medium", temperament:"Moderate — calm for work, manageable in combat", img:"Dutch_Warmblood_Chocolate_Roan" },
  { breed:"Dutch Warmblood", coat:"Sooty Buckskin",type:"Work", tier:"B", hp:4, sta:5, spd:3, acc:3, cost:150, handling:"Standard", combat:"Medium", temperament:"Moderate — calm for work, manageable in combat", img:"Dutch_Warmblood_Sooty_Buckskin" },
  { breed:"Dutch Warmblood", coat:"Seal Brown",    type:"Work", tier:"B", hp:4, sta:5, spd:3, acc:3, cost:150, handling:"Standard", combat:"Medium", temperament:"Moderate — calm for work, manageable in combat", img:"Dutch_Warmblood_Seal_Brown" },

  // ── AMERICAN PAINT ───────────────────────────────────────────────────────
  { breed:"American Paint", coat:"Grey Overo",    type:"Work", tier:"B", hp:5, sta:5, spd:4, acc:4, cost:425, handling:"Standard", combat:"Medium", temperament:"Steady and manageable in most situations", img:"American_Paint_Grey_Overo" },
  { breed:"American Paint", coat:"Overo",         type:"Work", tier:"B", hp:3, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Steady and manageable in most situations", img:"American_Paint_Overo" },
  { breed:"American Paint", coat:"Splashed White",type:"Work", tier:"B", hp:3, sta:5, spd:3, acc:3, cost:140, handling:"Standard", combat:"Medium", temperament:"Steady and manageable in most situations", img:"American_Paint_Splashed_White" },
  { breed:"American Paint", coat:"Tobiano",       type:"Work", tier:"B", hp:3, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Steady and manageable in most situations", img:"American_Paint_Tobiano" },

  // ── MUSTANG ──────────────────────────────────────────────────────────────
  { breed:"Mustang", coat:"Tiger Striped Bay",type:"War/Work", tier:"B", hp:5, sta:5, spd:4, acc:3, cost:450, handling:"Standard", combat:"High",   temperament:"Tough and resilient — good in skirmishes", img:"Mustang_Tiger_Striped_Bay" },
  { breed:"Mustang", coat:"Grullo Dun",       type:"War/Work", tier:"B", hp:4, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"High",   temperament:"Tough and resilient — good in skirmishes", img:"Mustang_Grullo_Dun" },
  { breed:"Mustang", coat:"Wild Bay",         type:"War/Work", tier:"B", hp:4, sta:4, spd:3, acc:2, cost:130, handling:"Standard", combat:"High",   temperament:"Tough and resilient — good in skirmishes", img:"Mustang_Wild_Bay" },

  // ── NOKOTA ───────────────────────────────────────────────────────────────
  { breed:"Nokota", coat:"Reverse Dapple Roan",type:"Race", tier:"C", hp:3, sta:3, spd:7, acc:5, cost:450, handling:"Race", combat:"Low", temperament:"Reactive — spooks from gunfire and predators", img:"Nokota_Reverse_Dapple_Roan" },
  { breed:"Nokota", coat:"Blue Roan",          type:"Race", tier:"C", hp:3, sta:3, spd:4, acc:3, cost:130, handling:"Race", combat:"Low", temperament:"Reactive — spooks from gunfire and predators", img:"Nokota_Blue_Roan" },
  { breed:"Nokota", coat:"White Roan",         type:"Race", tier:"C", hp:3, sta:3, spd:4, acc:3, cost:130, handling:"Race", combat:"Low", temperament:"Reactive — spooks from gunfire and predators", img:"Nokota_White_Roan" },

  // ── AMERICAN STANDARDBRED ────────────────────────────────────────────────
  { breed:"Am. Standardbred", coat:"Silver Tail Buckskin",type:"Race", tier:"C", hp:4, sta:4, spd:5, acc:4, cost:400, handling:"Standard", combat:"Low", temperament:"Reactive — best bonded before combat", img:"American_Standardbred_Silver_Tail_Buckskin" },
  { breed:"Am. Standardbred", coat:"Palomino Dapple",     type:"Race", tier:"C", hp:3, sta:3, spd:5, acc:4, cost:150, handling:"Race",     combat:"Low", temperament:"Reactive — best bonded before combat", img:"American_Standardbred_Palomino_Dapple" },
  { breed:"Am. Standardbred", coat:"Black",               type:"Race", tier:"C", hp:3, sta:3, spd:4, acc:3, cost:130, handling:"Race",     combat:"Low", temperament:"Reactive — best bonded before combat", img:"American_Standardbred_Black" },
  { breed:"Am. Standardbred", coat:"Buckskin",            type:"Race", tier:"C", hp:3, sta:3, spd:4, acc:3, cost:130, handling:"Race",     combat:"Low", temperament:"Reactive — best bonded before combat", img:"American_Standardbred_Buckskin" },

  // ── THOROUGHBRED ─────────────────────────────────────────────────────────
  { breed:"Thoroughbred", coat:"Brindle",              type:"Race", tier:"C", hp:3, sta:4, spd:6, acc:5, cost:450, handling:"Race", combat:"Low", temperament:"Skittish — bonds into more reliable behavior", img:"Thoroughbred_Brindle" },
  { breed:"Thoroughbred", coat:"Blood Bay",            type:"Race", tier:"C", hp:3, sta:3, spd:5, acc:4, cost:130, handling:"Race", combat:"Low", temperament:"Skittish — bonds into more reliable behavior", img:"Thoroughbred_Blood_Bay" },
  { breed:"Thoroughbred", coat:"Dapple Grey",          type:"Race", tier:"C", hp:3, sta:3, spd:5, acc:4, cost:130, handling:"Race", combat:"Low", temperament:"Skittish — bonds into more reliable behavior", img:"Thoroughbred_Dapple_Grey" },
  { breed:"Thoroughbred", coat:"Seal Brown (Rachel)",  type:"Race", tier:"C", hp:3, sta:4, spd:6, acc:5, cost:0,   handling:"Race", combat:"Low", temperament:"Skittish — bonds into more reliable behavior", img:"Thoroughbred_Seal_Brown" },
  { breed:"Thoroughbred", coat:"Reverse Dapple Black", type:"Race", tier:"C", hp:3, sta:3, spd:7, acc:5, cost:0,   handling:"Race", combat:"Low", temperament:"Skittish — bonds into more reliable behavior", img:"Thoroughbred_Dapple_Black" },

  // ── APPALOOSA ────────────────────────────────────────────────────────────
  { breed:"Appaloosa", coat:"Leopard",        type:"Work", tier:"D", hp:5, sta:6, spd:4, acc:3, cost:430, handling:"Standard", combat:"Medium", temperament:"Steady workhorse — manageable in most situations", img:"Appaloosa_Leopard" },
  { breed:"Appaloosa", coat:"Brown Leopard",  type:"Work", tier:"D", hp:5, sta:6, spd:4, acc:3, cost:450, handling:"Standard", combat:"Medium", temperament:"Steady workhorse — manageable in most situations", img:"Appaloosa_Brown_Leopard" },
  { breed:"Appaloosa", coat:"Blanket",        type:"Work", tier:"D", hp:3, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Steady workhorse — manageable in most situations", img:"Appaloosa_Blanket" },
  { breed:"Appaloosa", coat:"Leopard Blanket",type:"Work", tier:"D", hp:3, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Steady workhorse — manageable in most situations", img:"Appaloosa_Leopard_Blanket" },
  { breed:"Appaloosa", coat:"Few Spots",      type:"Work", tier:"D", hp:3, sta:5, spd:3, acc:3, cost:140, handling:"Standard", combat:"Medium", temperament:"Steady workhorse — manageable in most situations", img:"Appaloosa_Few_Spots" },

  // ── TENNESSEE WALKER ─────────────────────────────────────────────────────
  { breed:"Tennessee Walker", coat:"Flaxen Roan",     type:"Work", tier:"D", hp:4, sta:5, spd:4, acc:3, cost:450, handling:"Standard", combat:"Medium", temperament:"Gentle and steady — low-drama in the field", img:"Tennessee_Walker_Flaxen_Roan" },
  { breed:"Tennessee Walker", coat:"Red Roan",        type:"Work", tier:"D", hp:3, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Gentle and steady — low-drama in the field", img:"Tennessee_Walker_Red_Roan" },
  { breed:"Tennessee Walker", coat:"Black Rabicano",  type:"Work", tier:"D", hp:3, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Gentle and steady — low-drama in the field", img:"Tennessee_Walker_Black_Rabicano" },
  { breed:"Tennessee Walker", coat:"Chestnut",        type:"Work", tier:"D", hp:3, sta:4, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Gentle and steady — low-drama in the field", img:"Tennessee_Walker_Chestnut" },
  { breed:"Tennessee Walker", coat:"Dapple Bay",      type:"Work", tier:"D", hp:3, sta:3, spd:3, acc:3, cost:130, handling:"Standard", combat:"Medium", temperament:"Gentle and steady — low-drama in the field", img:"Tennessee_Walker_Dapple_Bay" },
  { breed:"Tennessee Walker", coat:"Gold Palomino",   type:"Work", tier:"D", hp:3, sta:4, spd:3, acc:2, cost:60,  handling:"Standard", combat:"Medium", temperament:"Gentle and steady — low-drama in the field", img:"Tennessee_Gold_Palomino" },
  { breed:"Tennessee Walker", coat:"Mahogany Bay",    type:"Work", tier:"D", hp:3, sta:4, spd:2, acc:2, cost:0,   handling:"Standard", combat:"Medium", temperament:"Gentle and steady — low-drama in the field", img:"Tennessee_Mahogany_Bay" },

  // ── SHIRE ────────────────────────────────────────────────────────────────
  { breed:"Shire", coat:"Raven Black",type:"Draft", tier:"D", hp:4, sta:4, spd:3, acc:2, cost:130, handling:"Heavy", combat:"Medium", temperament:"Unfazed by noise — sluggish but steady", img:"Shire_Raven_Black" },
  { breed:"Shire", coat:"Dark Bay",   type:"Draft", tier:"D", hp:4, sta:3, spd:3, acc:2, cost:120, handling:"Heavy", combat:"Medium", temperament:"Unfazed by noise — sluggish but steady", img:"Shire_Dark_Bay" },
  { breed:"Shire", coat:"Light Grey", type:"Draft", tier:"D", hp:4, sta:3, spd:3, acc:2, cost:120, handling:"Heavy", combat:"Medium", temperament:"Unfazed by noise — sluggish but steady", img:"Shire_Light_Grey" },

  // ── SUFFOLK PUNCH ────────────────────────────────────────────────────────
  { breed:"Suffolk Punch", coat:"Red Chestnut",type:"Draft", tier:"D", hp:3, sta:3, spd:3, acc:2, cost:130, handling:"Heavy", combat:"Medium", temperament:"Calm but very slow to respond", img:"Suffolk_Punch_Red_Chestnut" },
  { breed:"Suffolk Punch", coat:"Sorrel",      type:"Draft", tier:"D", hp:3, sta:3, spd:3, acc:2, cost:120, handling:"Heavy", combat:"Medium", temperament:"Calm but very slow to respond", img:"Suffolk_Punch_Sorrel" },

  // ── BELGIAN ──────────────────────────────────────────────────────────────
  { breed:"Belgian", coat:"Blond Chestnut", type:"Draft", tier:"D", hp:3, sta:3, spd:3, acc:3, cost:120, handling:"Heavy", combat:"Medium", temperament:"Calm but very slow to respond", img:"Belgian_Blond_Chestnut" },
  { breed:"Belgian", coat:"Mealy Chestnut", type:"Draft", tier:"D", hp:3, sta:3, spd:3, acc:3, cost:120, handling:"Heavy", combat:"Medium", temperament:"Calm but very slow to respond", img:"Belgian_Mealy_Chestnut" },

  // ── MORGAN ───────────────────────────────────────────────────────────────
  { breed:"Morgan", coat:"Liver Chestnut", type:"Riding", tier:"E", hp:2, sta:3, spd:3, acc:2, cost:55,  handling:"Standard", combat:"Low", temperament:"Spooks easily — starter horse only", img:"Morgan_Liver_Chestnut" },
  { breed:"Morgan", coat:"Bay Roan",       type:"Riding", tier:"E", hp:2, sta:3, spd:3, acc:2, cost:55,  handling:"Standard", combat:"Low", temperament:"Spooks easily — starter horse only", img:"Morgan_Bay_Roan" },
  { breed:"Morgan", coat:"Bay",            type:"Riding", tier:"E", hp:2, sta:3, spd:3, acc:2, cost:55,  handling:"Standard", combat:"Low", temperament:"Spooks easily — starter horse only", img:"Morgan_Bay" },
  { breed:"Morgan", coat:"Palomino",       type:"Riding", tier:"E", hp:2, sta:3, spd:3, acc:2, cost:15,  handling:"Standard", combat:"Low", temperament:"Spooks easily — starter horse only", img:"Morgan_Palomino" },
  { breed:"Morgan", coat:"Flaxen Chestnut",type:"Riding", tier:"E", hp:2, sta:3, spd:3, acc:2, cost:55,  handling:"Standard", combat:"Low", temperament:"Spooks easily — starter horse only", img:"Morgan_Flaxen_Chestnut" },

  // ── KENTUCKY SADDLER ─────────────────────────────────────────────────────
  { breed:"Kentucky Saddler", coat:"Grey",                type:"Riding", tier:"E", hp:3, sta:2, spd:3, acc:2, cost:50, handling:"Standard", combat:"Low", temperament:"Nervous — poor choice for combat or chases", img:"Kentucky_Saddler_Grey" },
  { breed:"Kentucky Saddler", coat:"Black",               type:"Riding", tier:"E", hp:3, sta:2, spd:3, acc:2, cost:50, handling:"Standard", combat:"Low", temperament:"Nervous — poor choice for combat or chases", img:"Kentucky_Saddler_Black" },
  { breed:"Kentucky Saddler", coat:"Chestnut Pinto",      type:"Riding", tier:"E", hp:3, sta:2, spd:3, acc:2, cost:50, handling:"Standard", combat:"Low", temperament:"Nervous — poor choice for combat or chases", img:"Kentucky_Saddler_Chestnut_Pinto" },
  { breed:"Kentucky Saddler", coat:"Silver Bay",          type:"Riding", tier:"E", hp:3, sta:2, spd:3, acc:2, cost:50, handling:"Standard", combat:"Low", temperament:"Nervous — poor choice for combat or chases", img:"Kentucky_Saddler_Silver_Bay" },
  { breed:"Kentucky Saddler", coat:"Buttermilk Buckskin", type:"Riding", tier:"E", hp:3, sta:3, spd:4, acc:2, cost:50, handling:"Standard", combat:"Low", temperament:"Nervous — poor choice for combat or chases", img:"Kentucky_Saddler_Bucksin" },
];

// Image loads from local folder
function getImgUrl(imgKey) {
  return `images/${imgKey}.jpg`;
}