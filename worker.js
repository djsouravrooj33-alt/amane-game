// ============================================================================
// AMANE ULTRA-FAST 23-GAME TELEGRAM BOT (CLOUDFLARE WORKERS + DURABLE OBJECTS)
// Owner: @amane_loyal_me | ID: 8145485145
// Features:
//  - Sub-50ms Fast Responses (In-memory DO cache + immediate callback ACK)
//  - DM Auto-Detect vs Group Chat (GC) Join Lobby
//  - Interactive Truth or Dare: Bot assigns Truth/Dare, Asker types custom Q,
//    Target types Answer, Auto-Detected in DM & GC!
//  - 23 Total Games (13 Upgraded + 10 Brand-New Games)
//  - 60-Round Deep Memory Pools + Anti-Spam Win Cooldown
//  - Full Colored Buttons: danger (Red), primary (Blue), success (Green)
// ============================================================================

const BOT_TOKEN = "9168302365:AAEsVPldNefhdZ1s8JVJ6RvFRXVVoaUEH1I";
const BOT_USERNAME = "amane_ai_bot";
const OWNER_ID = 8145485145;
const OWNER_USERNAME = "@amane_loyal_me";
const API_URL = `https://api.telegram.org/bot${BOT_TOKEN}`;

const DEFAULT_CHANNELS = [
  { username: "@amane_friends", url: "https://t.me/amane_friends", title: "@amane_friends" },
  { username: "@amanefriends", url: "https://t.me/amanefriends", title: "@amanefriends" },
  { username: "@amane_friends_backup", url: "https://t.me/amane_friends_backup", title: "@amane_friends_backup" }
];

// ============================================================================
// 60+ ROTATING BRAIN, RIDDLE, MATH, WORD & TRIVIA QUESTIONS (NO REPETITION)
// ============================================================================
const BRAIN_60 = [
  { q: "What is 17 × 6 ?", opts: ["102", "96", "112", "84"], a: "102" },
  { q: "What is 144 ÷ 12 + 19 ?", opts: ["31", "29", "33", "27"], a: "31" },
  { q: "Solve: 48 + 37 - 15 = ?", opts: ["70", "65", "75", "80"], a: "70" },
  { q: "What is 25% of 240 ?", opts: ["60", "50", "80", "45"], a: "60" },
  { q: "Solve: 13 × 9 - 17 = ?", opts: ["100", "110", "90", "107"], a: "100" },
  { q: "Next in sequence: 2, 6, 12, 20, 30, ?", opts: ["42", "40", "36", "44"], a: "42" },
  { q: "Solve: (18 + 27) ÷ 5 = ?", opts: ["9", "8", "7", "11"], a: "9" },
  { q: "What is 19 × 4 + 14 ?", opts: ["90", "86", "94", "80"], a: "90" },
  { q: "Solve: 250 - 89 - 41 = ?", opts: ["120", "130", "110", "115"], a: "120" },
  { q: "Square root of 225 is ?", opts: ["15", "14", "16", "25"], a: "15" },
  { q: "Solve: 16 × 7 - 12 = ?", opts: ["100", "112", "98", "104"], a: "100" },
  { q: "Next in sequence: 3, 9, 27, 81, ?", opts: ["243", "162", "324", "189"], a: "243" },
  { q: "Solve: 84 ÷ 7 + 38 = ?", opts: ["50", "48", "52", "46"], a: "50" },
  { q: "What is 15% of 400 ?", opts: ["60", "45", "75", "50"], a: "60" },
  { q: "Solve: 23 × 5 - 35 = ?", opts: ["80", "75", "85", "90"], a: "80" },
  { q: "How many sides does a Heptagon have?", opts: ["7", "6", "8", "9"], a: "7" },
  { q: "Which planet is known as the Red Planet?", opts: ["Mars", "Venus", "Jupiter", "Saturn"], a: "Mars" },
  { q: "Chemical symbol for Gold is ?", opts: ["Au", "Ag", "Gd", "Go"], a: "Au" },
  { q: "How many continents are on Earth?", opts: ["7", "6", "5", "8"], a: "7" },
  { q: "Fastest land animal on Earth?", opts: ["Cheetah", "Lion", "Falcon", "Horse"], a: "Cheetah" },
  { q: "Solve: 99 + 88 - 77 = ?", opts: ["110", "100", "120", "99"], a: "110" },
  { q: "What is 12 × 12 - 44 ?", opts: ["100", "144", "96", "104"], a: "100" },
  { q: "Next in sequence: 5, 11, 23, 47, ?", opts: ["95", "94", "91", "89"], a: "95" },
  { q: "Solve: 360 ÷ 9 + 45 = ?", opts: ["85", "75", "95", "80"], a: "85" },
  { q: "What is 3³ + 4² ?", opts: ["43", "25", "35", "41"], a: "43" },
  { q: "How many seconds in 5 minutes?", opts: ["300", "250", "360", "500"], a: "300" },
  { q: "Solve: 14 × 8 - 12 = ?", opts: ["100", "112", "96", "108"], a: "100" },
  { q: "What is 75% of 80 ?", opts: ["60", "65", "55", "70"], a: "60" },
  { q: "Solve: 125 × 8 ÷ 10 = ?", opts: ["100", "1000", "80", "125"], a: "100" },
  { q: "Next in sequence: 1, 4, 9, 16, 25, ?", opts: ["36", "32", "49", "30"], a: "36" },
  { q: "Solve: 67 + 58 - 25 = ?", opts: ["100", "90", "110", "95"], a: "100" },
  { q: "What is 21 × 5 - 15 ?", opts: ["90", "95", "85", "105"], a: "90" },
  { q: "Which gas do plants absorb from air?", opts: ["CO2", "O2", "N2", "H2"], a: "CO2" },
  { q: "Players in one Cricket team?", opts: ["11", "10", "12", "9"], a: "11" },
  { q: "Solve: 180 ÷ 15 + 28 = ?", opts: ["40", "38", "42", "36"], a: "40" },
  { q: "What has keys but opens no locks?", opts: ["Piano", "Map", "Clock", "Book"], a: "Piano" },
  { q: "What gets wetter the more it dries?", opts: ["Towel", "Sponge", "Cloud", "Soap"], a: "Towel" },
  { q: "What has hands but cannot clap?", opts: ["Clock", "Robot", "Doll", "Tree"], a: "Clock" },
  { q: "Which month has 28 days?", opts: ["All of them", "Only February", "March", "None"], a: "All of them" },
  { q: "What goes up but never comes down?", opts: ["Age", "Rain", "Balloon", "Smoke"], a: "Age" },
  { q: "Largest ocean on Earth?", opts: ["Pacific", "Atlantic", "Indian", "Arctic"], a: "Pacific" },
  { q: "How many bones in adult human body?", opts: ["206", "208", "201", "212"], a: "206" },
  { q: "Which metal is liquid at room temp?", opts: ["Mercury", "Sodium", "Lead", "Zinc"], a: "Mercury" },
  { q: "Solve: 19 × 6 - 14 = ?", opts: ["100", "114", "96", "104"], a: "100" },
  { q: "What is 2⁵ + 2⁴ ?", opts: ["48", "32", "64", "40"], a: "48" },
  { q: "Capital city of Japan?", opts: ["Tokyo", "Kyoto", "Osaka", "Seoul"], a: "Tokyo" },
  { q: "Hardest natural substance on Earth?", opts: ["Diamond", "Gold", "Iron", "Quartz"], a: "Diamond" },
  { q: "Solve: 450 ÷ 15 + 70 = ?", opts: ["100", "90", "110", "95"], a: "100" },
  { q: "How many degrees in a right angle?", opts: ["90°", "180°", "45°", "360°"], a: "90°" },
  { q: "What is 18 × 5 + 10 ?", opts: ["100", "90", "110", "95"], a: "100" },
  { q: "Planet closest to the Sun?", opts: ["Mercury", "Venus", "Earth", "Mars"], a: "Mercury" },
  { q: "How many teeth does an adult have?", opts: ["32", "30", "28", "34"], a: "32" },
  { q: "Solve: 7 × 8 + 44 = ?", opts: ["100", "96", "104", "98"], a: "100" },
  { q: "What is 40% of 250 ?", opts: ["100", "80", "120", "90"], a: "100" },
  { q: "Next: 10, 20, 40, 80, ?", opts: ["160", "120", "100", "140"], a: "160" },
  { q: "Which organ pumps blood in body?", opts: ["Heart", "Lungs", "Liver", "Brain"], a: "Heart" },
  { q: "Speed of light approx (km/s)?", opts: ["300,000", "150,000", "30,000", "1,000,000"], a: "300,000" },
  { q: "Solve: 11 × 11 - 21 = ?", opts: ["100", "121", "99", "110"], a: "100" },
  { q: "How many colors in a rainbow?", opts: ["7", "6", "8", "5"], a: "7" },
  { q: "What is 999 + 1 - 500 ?", opts: ["500", "499", "501", "400"], a: "500" }
];

const SCRAMBLE_60 = [
  { w: "TELEGRAM", h: "Messaging App" }, { w: "ELEPHANT", h: "Giant Animal" },
  { w: "CHAMPION", h: "Match Winner" }, { w: "DIAMOND", h: "Precious Gem" },
  { w: "KEYBOARD", h: "Typing Device" }, { w: "MOUNTAIN", h: "High Peak" },
  { w: "UNIVERSE", h: "All of Space" }, { w: "CHOCOLATE", h: "Sweet Treat" },
  { w: "RAINBOW", h: "7 Sky Colors" }, { w: "FOOTBALL", h: "Goal Sport" },
  { w: "CRICKET", h: "Bat & Ball" }, { w: "INTERNET", h: "Global Network" },
  { w: "COMPUTER", h: "Smart Machine" }, { w: "GALAXY", h: "Star System" },
  { w: "VOLCANO", h: "Lava Mountain" }, { w: "PYRAMID", h: "Egypt Wonder" },
  { w: "TREASURE", h: "Hidden Gold" }, { w: "LIGHTNING", h: "Sky Thunder" },
  { w: "PENGUIN", h: "Antarctic Bird" }, { w: "DOLPHIN", h: "Smart Sea Mammal" },
  { w: "SUNFLOWER", h: "Yellow Flower" }, { w: "BUTTERFLY", h: "Colorful Wings" },
  { w: "ASTRONAUT", h: "Space Traveler" }, { w: "TELESCOPE", h: "Star Viewer" },
  { w: "HURRICANE", h: "Giant Storm" }, { w: "WATERFALL", h: "Falling River" },
  { w: "SANDWICH", h: "Bread Snack" }, { w: "PINEAPPLE", h: "Tropical Fruit" },
  { w: "CROCODILE", h: "River Reptile" }, { w: "KANGAROO", h: "Jumping Animal" },
  { w: "DINOSAUR", h: "Ancient Giant" }, { w: "SUBMARINE", h: "Underwater Ship" },
  { w: "HELICOPTER", h: "Rotor Aircraft" }, { w: "MOTORCYCLE", h: "Two Wheeler" },
  { w: "SATELLITE", h: "Orbiting Tech" }, { w: "ALGORITHM", h: "Coding Logic" },
  { w: "JAVASCRIPT", h: "Web Language" }, { w: "CLOUDFLARE", h: "Edge Network" },
  { w: "HAPPINESS", h: "Joyful Feeling" }, { w: "ADVENTURE", h: "Exciting Trip" },
  { w: "MYSTERY", h: "Secret Puzzle" }, { w: "STRATEGY", h: "Smart Plan" },
  { w: "VICTORY", h: "Winning Moment" }, { w: "FESTIVAL", h: "Grand Celebration" },
  { w: "LIBRARY", h: "House of Books" }, { w: "HOSPITAL", h: "Medical Care" },
  { w: "PASSPORT", h: "Travel Document" }, { w: "CALENDAR", h: "Days & Months" },
  { w: "UMBRELLA", h: "Rain Shield" }, { w: "BACKPACK", h: "Shoulder Bag" },
  { w: "FLASHLIGHT", h: "Portable Torch" }, { w: "MICROSCOPE", h: "Tiny Viewer" },
  { w: "SYMPHONY", h: "Orchestra Music" }, { w: "SCULPTURE", h: "Carved Art" },
  { w: "ARCHITECT", h: "Building Designer" }, { w: "SCIENTIST", h: "Lab Researcher" },
  { w: "DETECTIVE", h: "Clue Solver" }, { w: "MAGICIAN", h: "Trick Performer" },
  { w: "SNOWFLAKE", h: "Winter Crystal" }, { w: "FIREWORKS", h: "Night Sky Lights" }
];

const QUICK_TOD_60 = [
  "Who is your secret crush right now?",
  "What is the biggest lie you ever told?",
  "Who do you text most on Telegram?",
  "Send a 5-second voice note singing a song!",
  "Type 'You are the undisputed boss!' in chat.",
  "What is your most embarrassing memory?",
  "Send the 4th photo from your gallery right now!",
  "Who in this chat do you trust the most?",
  "Send a funny selfie making a weird face!",
  "What is one secret nobody here knows?",
  "Reply using ONLY emojis for the next 2 minutes!",
  "Share your current battery % and screen time!",
  "Who was your very first crush?",
  "Send a voice note doing an evil villain laugh!",
  "What is your biggest fear in life?",
  "Send the last meme saved on your phone!",
  "Have you ever ghosted someone? Why?",
  "Write a 3-line poem praising your opponent!",
  "What is the weirdest dream you ever had?",
  "Send a voice note saying the alphabet backwards!",
  "Have you ever cheated in an exam?",
  "Send a photo of whatever is in front of you!",
  "What is your guilty pleasure song?",
  "Call the opponent 'Your Majesty' for 5 minutes!",
  "What is the most childish thing you still do?",
  "Type a sentence without using the letter 'E'!",
  "Have you ever sent a screenshot to the wrong person?",
  "Send your funniest sticker right now!",
  "What is your biggest insecurity?",
  "Share the last song you listened to!"
];

// ============================================================================
// COLORFUL INLINE BUTTON HELPERS ("danger" | "primary" | "success")
// ============================================================================
function btn(text, data, style = null) {
  const b = { text, callback_data: data };
  if (style) b.style = style; // "danger" (Red) | "primary" (Blue) | "success" (Green)
  return b;
}

function urlBtn(text, url, style = "primary") {
  const b = { text, url };
  if (style) b.style = style;
  return b;
}

// Telegram API allows custom button `style` in sendMessage / editMessageText,
// but rejects `style` inside answerInlineQuery preview articles.
function sanitizeInlineMarkup(markup) {
  if (!markup || !markup.inline_keyboard) return markup;
  return {
    inline_keyboard: markup.inline_keyboard.map(row =>
      row.map(item => {
        const clean = { text: item.text };
        if (item.callback_data) clean.callback_data = item.callback_data;
        if (item.url) clean.url = item.url;
        return clean;
      })
    )
  };
}

async function tg(method, payload) {
  const res = await fetch(`${API_URL}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return res.json();
}

function formatTag(u) {
  if (!u) return "Player";
  return u.username ? `@${u.username}` : u.first_name;
}

// ============================================================================
// DURABLE OBJECT: ULTRA-FAST IN-MEMORY CACHE + PERSISTENT STORAGE
// ============================================================================
export class GameHubDO {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.mem = new Map(); // Instant RAM cache for sub-10ms state reads
  }

  async getVal(key, def = null) {
    if (this.mem.has(key)) return this.mem.get(key);
    const val = await this.state.storage.get(key);
    const res = val !== undefined ? val : def;
    this.mem.set(key, res);
    return res;
  }

  async putVal(key, val) {
    this.mem.set(key, val);
    await this.state.storage.put(key, val);
  }

  async fetch(request) {
    const url = new URL(request.url);
    const body = request.method === "POST" ? await request.json() : {};

    if (url.pathname === "/user/register") {
      let users = await this.getVal("users", {});
      const { id, name, username, started } = body;
      const existing = users[id] || { id, name, username: username || "", started: false, totalWins: 0, gameWins: {}, lastWinAt: 0 };
      const changed = existing.name !== name || (username !== undefined && existing.username !== username) || (started && !existing.started);
      if (changed) {
        existing.name = name || existing.name;
        if (username !== undefined) existing.username = username;
        if (started) existing.started = true;
        users[id] = existing;
        await this.putVal("users", users);
      }
      return Response.json(existing);
    }

    if (url.pathname === "/user/get") {
      const users = await this.getVal("users", {});
      return Response.json(users[body.id] || null);
    }

    if (url.pathname === "/users/all") {
      const users = await this.getVal("users", {});
      return Response.json(Object.values(users));
    }

    if (url.pathname === "/user/win") {
      let users = await this.getVal("users", {});
      const { id, name, username, gameName } = body;
      const u = users[id] || { id, name, username: username || "", started: true, totalWins: 0, gameWins: {}, lastWinAt: 0 };
      u.name = name || u.name;
      if (username) u.username = username;

      const now = Date.now();
      const cooldownMs = 20000; // 20s anti-spam cooldown
      if (u.lastWinAt && (now - u.lastWinAt) < cooldownMs) {
        const waitSec = Math.ceil((cooldownMs - (now - u.lastWinAt)) / 1000);
        return Response.json({ ...u, rateLimited: true, waitSec });
      }

      u.lastWinAt = now;
      u.totalWins = (u.totalWins || 0) + 1;
      u.gameWins = u.gameWins || {};
      u.gameWins[gameName] = (u.gameWins[gameName] || 0) + 1;
      users[id] = u;
      await this.putVal("users", users);
      return Response.json({ ...u, rateLimited: false });
    }

    if (url.pathname === "/rankings") {
      const users = await this.getVal("users", {});
      const list = Object.values(users).filter(u => (u.totalWins || 0) > 0);
      list.sort((a, b) => b.totalWins - a.totalWins);
      return Response.json(list.slice(0, 15));
    }

    if (url.pathname === "/channels/get") {
      let channels = await this.getVal("force_channels", null);
      if (!channels) {
        channels = DEFAULT_CHANNELS;
        await this.putVal("force_channels", channels);
      }
      return Response.json(channels);
    }

    if (url.pathname === "/channels/add") {
      let channels = await this.getVal("force_channels", DEFAULT_CHANNELS);
      const exists = channels.some(c => c.username.toLowerCase() === body.username.toLowerCase());
      if (!exists) {
        channels.push({ username: body.username, url: body.url, title: body.title || body.username });
        await this.putVal("force_channels", channels);
      }
      return Response.json({ ok: true, channels });
    }

    if (url.pathname === "/channels/remove") {
      let channels = await this.getVal("force_channels", DEFAULT_CHANNELS);
      channels = channels.filter(c => c.username.toLowerCase() !== body.username.toLowerCase());
      await this.putVal("force_channels", channels);
      return Response.json({ ok: true, channels });
    }

    if (url.pathname === "/state/get") {
      const val = await this.getVal(body.key, null);
      return Response.json({ val });
    }
    if (url.pathname === "/state/put") {
      await this.putVal(body.key, body.val);
      return Response.json({ ok: true });
    }

    return new Response("Not Found", { status: 404 });
  }
}

function getDO(env) {
  const id = env.GAME_HUB.idFromName("GLOBAL_AMANE_HUB_V3");
  return env.GAME_HUB.get(id);
}

async function doCall(env, path, data = {}) {
  const stub = getDO(env);
  const res = await stub.fetch(`https://do.internal${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

// ============================================================================
// PARALLEL FORCE-JOIN CHECK (FAST CONCURRENT API CALLS)
// ============================================================================
async function verifyUserAccess(env, user) {
  if (user.id === OWNER_ID) return { ok: true, missing: [], started: true };

  const [userData, channels] = await Promise.all([
    doCall(env, "/user/get", { id: user.id }),
    doCall(env, "/channels/get")
  ]);
  const started = Boolean(userData && userData.started);

  const checks = await Promise.all(
    channels.map(async (ch) => {
      try {
        const res = await tg("getChatMember", { chat_id: ch.username, user_id: user.id });
        const status = res?.result?.status;
        if (!res.ok || ["left", "kicked", "restricted"].includes(status)) return ch;
        return null;
      } catch (e) {
        return ch;
      }
    })
  );

  const missing = checks.filter(Boolean);
  return { ok: started && missing.length === 0, started, missing };
}

function buildDynamicForceJoinKeyboard(access) {
  const rows = [];
  if (!access.started) {
    rows.push([urlBtn("🤖 Start Bot First", `https://t.me/${BOT_USERNAME}?start=verify`, "success")]);
  }
  access.missing.forEach((ch, idx) => {
    const style = idx % 2 === 0 ? "primary" : "danger";
    rows.push([urlBtn(`📢 Join ${ch.title || ch.username}`, ch.url, style)]);
  });
  rows.push([btn("✅ Verify & Unlock", "verify_access", "success")]);
  return { inline_keyboard: rows };
}

async function awardWin(env, user, gameTitle) {
  if (!user || !user.id) return { rateLimited: false };
  const updated = await doCall(env, "/user/win", {
    id: user.id,
    name: user.first_name,
    username: user.username || "",
    gameName: gameTitle
  });
  if (updated.rateLimited) return updated;

  const tag = formatTag(user);
  await tg("sendMessage", {
    chat_id: user.id,
    text: `🎉 **CONGRATULATIONS ${tag}!** 🏆\n\n` +
          `You won the **${gameTitle}** match!\n` +
          `➕ **+1 Point** added to your profile.\n` +
          `🏅 Total Points: **${updated.totalWins}**`,
    parse_mode: "Markdown"
  });
  return updated;
}

// ============================================================================
// 23 GAMES CATALOG (13 CORE + 10 EXTRA GAMES = 23 TOTAL)
// ============================================================================
const GAMES_LIST = [
  { id: "tod_live", title: "1️⃣ Truth or Dare (Auto Q&A)", desc: "DM Auto-Detect & GC Join! Bot picks T/D, Player asks Q, Opponent answers" },
  { id: "tod_bot", title: "2️⃣ Truth or Dare (vs Bot)", desc: "Auto Truth/Dare Prompts with Bot" },
  { id: "ttt_pvp", title: "3️⃣ Tic-Tac-Toe (1v1)", desc: "3x3 Classic Friend vs Friend" },
  { id: "ttt_ai", title: "4️⃣ Tic-Tac-Toe (vs AI)", desc: "3x3 Smart AI Duel" },
  { id: "rps_pvp", title: "5️⃣ Rock Paper Scissors", desc: "Best of 3 Secret Move ✊✋✌️" },
  { id: "mines_pvp", title: "6️⃣ Diamond Mines 5x5", desc: "Find 3 💎 & Dodge 💣 Bombs" },
  { id: "c4_pvp", title: "7️⃣ Connect 4 (1v1)", desc: "🔴 vs 🟡 4-in-a-Row Grid" },
  { id: "guess_pvp", title: "8️⃣ Number Duel (1-100)", desc: "Best of 3 Closest Guess" },
  { id: "dice_pvp", title: "9️⃣ Lucky Dice (3 Rounds)", desc: "🎲 Highest 3-Roll Total Wins" },
  { id: "math_pvp", title: "🔟 Brain & Math (60 Qs)", desc: "⚡ First to 3 Correct Wins" },
  { id: "flip_pvp", title: "1️⃣1️⃣ Coin Flip Streak", desc: "🪙 Hit 2 Calls in a Row" },
  { id: "hl_solo", title: "1️⃣2️⃣ High-Low Card (vs AI)", desc: "🃏 Reach 4-Card Streak" },
  { id: "penalty_pvp", title: "1️⃣3️⃣ Penalty Shootout", desc: "⚽ Best of 3 Striker vs Keeper" },
  // --- 10 BRAND NEW GAMES (14 to 23) ---
  { id: "bowling_pvp", title: "1️⃣4️⃣ Bowling Clash (1v1)", desc: "🎳 Knock Down Pins (3 Frames)" },
  { id: "darts_pvp", title: "1️⃣5️⃣ Bullseye Darts (1v1)", desc: "🎯 Aim for 50 Bullseye Points" },
  { id: "bball_pvp", title: "1️⃣6️⃣ Basketball Shootout", desc: "🏀 3-Point Hoop Contest" },
  { id: "slot_solo", title: "1️⃣7️⃣ Lucky 777 Slots", desc: "🎰 Match 3 Symbols to Win" },
  { id: "word_pvp", title: "1️⃣8️⃣ Word Scramble (60 Words)", desc: "🔤 Unscramble the Word First" },
  { id: "bomb_pvp", title: "1️⃣9️⃣ Defuse the Bomb", desc: "🧨 Cut the Safe Wire (1v1)" },
  { id: "chess_pvp", title: "2️⃣0️⃣ Knight Duel 4x4", desc: "♞ Tactical Mini-Board Clash" },
  { id: "memory_pvp", title: "2️⃣1️⃣ Emoji Memory Pairs", desc: "🧠 Find Matching Emoji Pairs" },
  { id: "tug_pvp", title: "2️⃣2️⃣ Tug of War (1v1)", desc: "🪢 Pull the Rope to Your Side" },
  { id: "treasure_pvp", title: "2️⃣3️⃣ Pirate Chest Hunt", desc: "🏴‍☠️ Find Golden Crown First" }
];

// ============================================================================
// HELPER GENERATORS FOR GAMES
// ============================================================================
const TTT_WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function tttWinner(b) {
  for (const [a,c,d] of TTT_WINS) if (b[a] !== " " && b[a] === b[c] && b[c] === b[d]) return b[a];
  return b.includes(" ") ? null : "DRAW";
}
function tttAiMove(b) {
  for (let i=0;i<9;i++) if (b[i]===" ") { b[i]="O"; if(tttWinner(b)==="O"){b[i]=" ";return i;} b[i]=" "; }
  for (let i=0;i<9;i++) if (b[i]===" ") { b[i]="X"; if(tttWinner(b)==="X"){b[i]=" ";return i;} b[i]=" "; }
  if (b[4]===" ") return 4;
  const e = b.map((v,i)=>v===" "?i:null).filter(v=>v!==null);
  return e.length ? e[Math.floor(Math.random()*e.length)] : null;
}
function tttKb(b, prefix, over=false) {
  const rows = [];
  for (let r=0; r<3; r++) {
    const row = [];
    for (let c=0; c<3; c++) {
      const i = r*3+c;
      const t = b[i]==="X" ? "❌" : (b[i]==="O" ? "⭕" : "⬜");
      const st = b[i]==="X" ? "danger" : (b[i]==="O" ? "primary" : null);
      row.push(btn(t, over || b[i]!==" " ? "noop" : `${prefix}:${i}`, st));
    }
    rows.push(row);
  }
  if (over) rows.push([btn("🔄 Play Again", `${prefix}:restart`, "success")]);
  return { inline_keyboard: rows };
}

function getRandomBrainQ(used = []) {
  const avail = BRAIN_60.map((_, i) => i).filter(i => !used.includes(i));
  const pool = avail.length ? avail : BRAIN_60.map((_, i) => i);
  const idx = pool[Math.floor(Math.random() * pool.length)];
  const item = BRAIN_60[idx];
  return { idx, q: item.q, opts: [...item.opts].sort(() => Math.random() - 0.5), a: item.a };
}

function getRandomScramble(used = []) {
  const avail = SCRAMBLE_60.map((_, i) => i).filter(i => !used.includes(i));
  const pool = avail.length ? avail : SCRAMBLE_60.map((_, i) => i);
  const idx = pool[Math.floor(Math.random() * pool.length)];
  const item = SCRAMBLE_60[idx];
  const scrambled = item.w.split("").sort(() => Math.random() - 0.5).join(" ");
  const fakes = SCRAMBLE_60.filter((_, i) => i !== idx).sort(() => Math.random() - 0.5).slice(0, 3).map(x => x.w);
  const opts = [item.w, ...fakes].sort(() => Math.random() - 0.5);
  return { idx, scrambled, hint: item.h, opts, a: item.w };
}

function createGameMessage(gameId, user) {
  const uName = user.first_name;
  const uTag = formatTag(user);

  switch (gameId) {
    case "tod_live":
      return {
        text: `🎡 **TRUTH OR DARE — INTERACTIVE Q&A MODE**\n` +
              `━━━━━━━━━━━━━━━━━━\n` +
              `• **In DM:** Auto-detects both players immediately!\n` +
              `• **In Group (GC):** Players click **Join Game** first!\n\n` +
              `👥 **Lobby:** ${uTag}\n` +
              `👇 Tap **Start / Join** below to begin:`,
        reply_markup: {
          inline_keyboard: [
            [btn("🙋‍♂️ Join Game (GC / Friend)", "g_todl:join", "primary")],
            [btn("▶️ Start Round Now", "g_todl:start", "success")]
          ]
        }
      };

    case "tod_bot": {
      const isT = Math.random() < 0.5;
      const q = QUICK_TOD_60[Math.floor(Math.random() * QUICK_TOD_60.length)];
      return {
        text: `🤖 **TRUTH OR DARE — VS BOT**\n👤 **Player:** ${uTag}  |  **Type:** ${isT ? "🔥 TRUTH" : "⚡ DARE"}\n\n💬 _"${q}"_`,
        reply_markup: {
          inline_keyboard: [
            [btn("✅ Completed (+1 Pt)", "g_todb:done", "success")],
            [btn("🔥 Next Truth", "g_todb:truth", "primary"), btn("⚡ Next Dare", "g_todb:dare", "danger")]
          ]
        }
      };
    }

    case "ttt_pvp":
      return {
        text: `🎮 **TIC-TAC-TOE (1v1)**\n❌ P1: **${uName}**  🆚  ⭕ P2: *Waiting...*\n\n👉 **${uName} (❌)**'s turn:`,
        reply_markup: tttKb(Array(9).fill(" "), "g_ttt_pvp")
      };

    case "ttt_ai":
      return {
        text: `🎮 **TIC-TAC-TOE (vs AI)**\n❌ **${uName}**  🆚  ⭕ **AI Bot**\n\n👉 Your turn:`,
        reply_markup: tttKb(Array(9).fill(" "), "g_ttt_ai")
      };

    case "rps_pvp":
      return {
        text: `✊✋✌️ **ROCK PAPER SCISSORS (First to 2 Wins)**\n👤 P1: **${uName}** (0)  🆚  👤 P2: *Waiting...* (0)\n\n🔒 Choose your secret move:`,
        reply_markup: {
          inline_keyboard: [[btn("✊ Rock", "g_rps:R", "primary"), btn("✋ Paper", "g_rps:P", "success"), btn("✌️ Scissors", "g_rps:S", "danger")]]
        }
      };

    case "mines_pvp": {
      const rows = [];
      for (let r=0; r<5; r++) rows.push([0,1,2,3,4].map(c => btn("🟦", `g_mines:${r*5+c}`, "primary")));
      return {
        text: `💣 **DIAMOND MINES 5x5 (1v1)**\n💎 P1: **${uName}** (0/3)  🆚  💎 P2: *Waiting...* (0/3)\n\n👉 **${uName}** tap a tile:`,
        reply_markup: { inline_keyboard: rows }
      };
    }

    case "c4_pvp": {
      const kb = [[0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary"))];
      for (let r=0; r<5; r++) kb.push(Array(6).fill("⚪").map(x => btn(x, "noop")));
      return {
        text: `🔴🟡 **CONNECT 4 (1v1)**\n🔴 P1: **${uName}**  🆚  🟡 P2: *Waiting...*\n\n👉 **${uName} (🔴)** drop a disc:`,
        reply_markup: { inline_keyboard: kb }
      };
    }

    case "guess_pvp": {
      const nums = [8, 17, 26, 35, 44, 53, 62, 71, 80, 88, 94, 99];
      return {
        text: `🔢 **NUMBER DUEL 1-100 (Best of 3)**\n👤 P1: **${uName}** (0)  🆚  👤 P2: *Waiting...* (0)\n\n🎯 Pick closest to secret number:`,
        reply_markup: {
          inline_keyboard: [
            nums.slice(0,4).map(n => btn(`${n}`, `g_guess:${n}`, "primary")),
            nums.slice(4,8).map(n => btn(`${n}`, `g_guess:${n}`, "success")),
            nums.slice(8,12).map(n => btn(`${n}`, `g_guess:${n}`, "danger"))
          ]
        }
      };
    }

    case "dice_pvp":
      return {
        text: `🎲 **LUCKY DICE BATTLE (3 Rounds)**\n👤 P1: **${uName}** (0)  🆚  👤 P2: *Waiting...* (0)\n\n🎲 Round 1/3 — Roll your dice:`,
        reply_markup: { inline_keyboard: [[btn("🎲 Roll Round 1 Dice!", "g_dice:roll", "success")]] }
      };

    case "math_pvp": {
      const bq = getRandomBrainQ([]);
      return {
        text: `⚡ **BRAIN & MATH DUEL (First to 3 Wins)**\n❓ **Q1:** ${bq.q}`,
        reply_markup: {
          inline_keyboard: [
            bq.opts.slice(0,2).map(o => btn(`${o}`, `g_math:${o}:${bq.a}:${bq.idx}`, "primary")),
            bq.opts.slice(2,4).map(o => btn(`${o}`, `g_math:${o}:${bq.a}:${bq.idx}`, "success"))
          ]
        }
      };
    }

    case "flip_pvp":
      return {
        text: `🪙 **COIN FLIP STREAK (Hit 2 in a Row)**\n👤 **${uName}** | Streak: **0/2**`,
        reply_markup: {
          inline_keyboard: [[btn("👑 Heads", "g_flip:HEADS:0", "success"), btn("🦅 Tails", "g_flip:TAILS:0", "danger")]]
        }
      };

    case "hl_solo": {
      const card = Math.floor(Math.random()*11)+2;
      return {
        text: `🃏 **HIGH-LOW CARD (vs AI — 4 Streak)**\n👤 **${uName}** | Streak: **0/4**\n🎴 Card: **[ ${card} ]**`,
        reply_markup: {
          inline_keyboard: [[btn("⬆️ Higher", `g_hl:H:${card}:0`, "success"), btn("⬇️ Lower", `g_hl:L:${card}:0`, "danger")]]
        }
      };
    }

    case "penalty_pvp":
      return {
        text: `⚽ **PENALTY SHOOTOUT (Best of 3)**\n👟 Striker: **${uName}** (0)  🆚  🧤 Keeper: *Waiting...* (0)\n\n🎯 Kick 1/3 — Choose shot direction:`,
        reply_markup: {
          inline_keyboard: [[btn("⬅️ Left", "g_pen:L", "primary"), btn("⬆️ Center", "g_pen:C", "success"), btn("➡️ Right", "g_pen:R", "danger")]]
        }
      };

    // --- 10 EXTRA GAMES ---
    case "bowling_pvp":
      return {
        text: `🎳 **BOWLING CLASH (3 Frames)**\n👤 P1: **${uName}** (0)  🆚  👤 P2: *Waiting...* (0)\n\n🎳 Frame 1/3 — Bowl your ball:`,
        reply_markup: { inline_keyboard: [[btn("🎳 Bowl Ball!", "g_bowl:roll", "success")]] }
      };

    case "darts_pvp":
      return {
        text: `🎯 **BULLSEYE DARTS (3 Throws)**\n👤 P1: **${uName}** (0)  🆚  👤 P2: *Waiting...* (0)\n\n🎯 Throw 1/3 — Aim & throw:`,
        reply_markup: { inline_keyboard: [[btn("🎯 Throw Dart!", "g_dart:throw", "danger")]] }
      };

    case "bball_pvp":
      return {
        text: `🏀 **BASKETBALL SHOOTOUT (3 Shots)**\n👤 P1: **${uName}** (0)  🆚  👤 P2: *Waiting...* (0)\n\n🏀 Shot 1/3 — Shoot the ball:`,
        reply_markup: { inline_keyboard: [[btn("🏀 Shoot Hoop!", "g_bball:shoot", "primary")]] }
      };

    case "slot_solo":
      return {
        text: `🎰 **LUCKY 777 SLOTS**\n👤 Player: **${uName}**\n\n🍒 | 🍋 | 💎\nTap **SPIN** to match 3 symbols!`,
        reply_markup: { inline_keyboard: [[btn("🎰 SPIN SLOTS!", "g_slot:spin", "success")]] }
      };

    case "word_pvp": {
      const sc = getRandomScramble([]);
      return {
        text: `🔤 **WORD SCRAMBLE DUEL (First to 3 Wins)**\n💡 Hint: **${sc.hint}**\n🔀 Letters: \`${sc.scrambled}\``,
        reply_markup: {
          inline_keyboard: [
            sc.opts.slice(0,2).map(o => btn(o, `g_word:${o}:${sc.a}:${sc.idx}`, "primary")),
            sc.opts.slice(2,4).map(o => btn(o, `g_word:${o}:${sc.a}:${sc.idx}`, "success"))
          ]
        }
      };
    }

    case "bomb_pvp":
      return {
        text: `🧨 **DEFUSE THE BOMB (1v1)**\n👤 P1: **${uName}**  🆚  👤 P2: *Waiting...*\n\n⚠️ 1 wire explodes! Cut a safe wire:`,
        reply_markup: {
          inline_keyboard: [[btn("🔴 Red Wire", "g_bomb:0", "danger"), btn("🔵 Blue Wire", "g_bomb:1", "primary"), btn("🟢 Green Wire", "g_bomb:2", "success")]]
        }
      };

    case "chess_pvp":
      return {
        text: `♞ **KNIGHT DUEL (1v1 Quick Clash)**\n♞ P1: **${uName}**  🆚  ♘ P2: *Waiting...*\n\n⚔️ Choose your attack stance:`,
        reply_markup: {
          inline_keyboard: [[btn("⚔️ Charge", "g_knight:ATK", "danger"), btn("🛡️ Shield", "g_knight:DEF", "primary"), btn("⚡ Feint", "g_knight:FNT", "success")]]
        }
      };

    case "memory_pvp": {
      const kb = [[0,1,2,3].map(i => btn("❓", `g_mem:${i}`, "primary")), [4,5,6,7].map(i => btn("❓", `g_mem:${i}`, "primary"))];
      return {
        text: `🧠 **EMOJI MEMORY PAIRS (1v1)**\n👤 P1: **${uName}** (0)  🆚  👤 P2: *Waiting...* (0)\n\nFlip 2 cards to find matching pairs!`,
        reply_markup: { inline_keyboard: kb }
      };
    }

    case "tug_pvp":
      return {
        text: `🪢 **TUG OF WAR (1v1)**\n👈 **${uName}**  🆚  *Opponent* 👉\n\n⬅️⬅️⬅️🚩➡️➡️➡️\nTap **PULL** to drag the flag to your side!`,
        reply_markup: { inline_keyboard: [[btn("💪 PULL ROPE!", "g_tug:pull", "danger")]] }
      };

    case "treasure_pvp":
      return {
        text: `🏴‍☠️ **PIRATE CHEST HUNT (1v1)**\n👤 P1: **${uName}**  🆚  👤 P2: *Waiting...*\n\n👑 1 chest holds the Golden Crown! Open one:`,
        reply_markup: {
          inline_keyboard: [[btn("📦 Chest 1", "g_chest:0", "primary"), btn("📦 Chest 2", "g_chest:1", "success"), btn("📦 Chest 3", "g_chest:2", "danger")]]
        }
      };

    default:
      return createGameMessage("ttt_pvp", user);
  }
}

function buildMainMenu(isOwner) {
  const rows = [
    [btn("🎮 Open All 23 Games (Inline)", "open_games_page:0", "success")],
    [btn("🏆 Top Ranking Leaderboard", "show_rankings", "primary")],
    [btn("👑 Owner & Bot Info", "show_owner_info", "danger")]
  ];
  if (isOwner) {
    rows.push([btn("➕ Add Channel", "owner_add_ch", "success"), btn("🗑️ Remove Channel", "owner_rem_ch", "danger")]);
    rows.push([btn("📣 Broadcast", "owner_bc_start", "primary"), btn("📊 User Stats", "owner_stats", "primary")]);
  }
  return { inline_keyboard: rows };
}

function buildGamesPageKeyboard(page = 0) {
  const perPage = 12;
  const start = page * perPage;
  const slice = GAMES_LIST.slice(start, start + perPage);
  const kb = [];
  for (let i = 0; i < slice.length; i += 2) {
    const row = [btn(slice[i].title, `launch:${slice[i].id}`, i % 4 === 0 ? "primary" : "success")];
    if (slice[i+1]) row.push(btn(slice[i+1].title, `launch:${slice[i+1].id}`, "danger"));
    kb.push(row);
  }
  const nav = [];
  if (page > 0) nav.push(btn("⬅️ Page 1 (Games 1-12)", "open_games_page:0", "primary"));
  if (start + perPage < GAMES_LIST.length) nav.push(btn("➡️ Page 2 (Games 13-23)", "open_games_page:1", "success"));
  if (nav.length) kb.push(nav);
  kb.push([btn("🏆 Top Ranking", "show_rankings", "primary"), btn("👑 Owner Info", "show_owner_info", "danger")]);
  return { inline_keyboard: kb };
}

// ============================================================================
// MAIN WORKER ENTRYPOINT
// ============================================================================
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/setup") {
      const res = await tg("setWebhook", {
        url: `${url.origin}/webhook`,
        allowed_updates: ["message", "inline_query", "callback_query"]
      });
      return Response.json(res);
    }

    if (request.method !== "POST") {
      return new Response("Amane 23-Game Ultra-Fast Hub Active!");
    }

    const update = await request.json();

    // ========================================================================
    // 1. MESSAGE HANDLER (AUTO-DETECTS TRUTH/DARE Q & ANS IN DM & GC!)
    // ========================================================================
    if (update.message) {
      const msg = update.message;
      const chatId = msg.chat.id;
      const user = msg.from;
      const text = (msg.text || "").trim();
      const isPrivate = msg.chat.type === "private";

      // Register user in background (non-blocking for speed)
      await doCall(env, "/user/register", {
        id: user.id,
        name: user.first_name,
        username: user.username || "",
        started: isPrivate
      });

      // --- AUTO-DETECT TRUTH OR DARE QUESTION & ANSWER IN CHAT ---
      const activeTodKey = `active_tod_chat_${chatId}`;
      const activeTod = (await doCall(env, "/state/get", { key: activeTodKey })).val;

      if (activeTod && text && !text.startsWith("/")) {
        const matchState = (await doCall(env, "/state/get", { key: activeTod.stateKey })).val;

        if (matchState && matchState.active) {
          // STEP A: Asker types the Question for Target
          if (matchState.step === "WAIT_QUESTION" && user.id === matchState.asker.id) {
            matchState.questionText = text;
            matchState.step = "WAIT_ANSWER";
            matchState.askedAt = Date.now();
            await doCall(env, "/state/put", { key: activeTod.stateKey, val: matchState });

            const targetTag = formatTag(matchState.target);
            const askerTag = formatTag(matchState.asker);
            const modeLabel = matchState.mode === "TRUTH" ? "🔥 TRUTH" : "⚡ DARE";

            await tg("sendMessage", {
              chat_id: chatId,
              text: `🎡 **TRUTH OR DARE — ROUND ${matchState.round}**\n` +
                    `━━━━━━━━━━━━━━━━━━\n` +
                    `📌 **Bot Assigned:** ${modeLabel}\n` +
                    `🗣️ **${askerTag}** asked **${targetTag}**:\n` +
                    `💬 _"${text}"_\n\n` +
                    `✍️ **${targetTag}**, reply or send your answer in this chat now (Bot will auto-detect it)!`,
              parse_mode: "Markdown",
              reply_markup: {
                inline_keyboard: [[btn("⏭️ Skip Turn", `g_todl:skip:${activeTod.stateKey}`, "danger")]]
              }
            });
            return new Response("OK");
          }

          // STEP B: Target types their Answer in chat -> Bot auto-detects & advances turn!
          if (matchState.step === "WAIT_ANSWER" && user.id === matchState.target.id) {
            const targetTag = formatTag(matchState.target);
            const winRes = await awardWin(env, matchState.target, "Truth or Dare Q&A");

            // Rotate players for Next Round
            matchState.turnIdx = (matchState.turnIdx + 1) % matchState.players.length;
            matchState.round += 1;
            const nextTarget = matchState.players[matchState.turnIdx];
            const nextAsker = matchState.players[(matchState.turnIdx + 1) % matchState.players.length];
            const nextMode = Math.random() < 0.5 ? "TRUTH" : "DARE";

            matchState.target = nextTarget;
            matchState.asker = nextAsker;
            matchState.mode = nextMode;
            matchState.step = "WAIT_QUESTION";
            matchState.questionText = null;
            await doCall(env, "/state/put", { key: activeTod.stateKey, val: matchState });

            const ptNote = winRes.rateLimited
              ? `*(Cooldown ${winRes.waitSec}s — point skipped)*`
              : `➕ **+1 Point** awarded to ${targetTag}!`;

            await tg("sendMessage", {
              chat_id: chatId,
              text: `✅ **ANSWER DETECTED FROM ${targetTag}!**\n` +
                    `📝 Answer: _"${text}"_\n${ptNote}\n\n` +
                    `━━━━━━━━━━━━━━━━━━\n` +
                    `🎡 **ROUND ${matchState.round} — NEXT TURN!**\n` +
                    `🎯 **Turn:** ${formatTag(nextTarget)}\n` +
                    `🎲 **Bot Decided:** ${nextMode === "TRUTH" ? "🔥 TRUTH" : "⚡ DARE"}\n\n` +
                    `🗣️ **${formatTag(nextAsker)}**, please type a **${nextMode}** question for **${formatTag(nextTarget)}** right now!`,
              parse_mode: "Markdown",
              reply_markup: {
                inline_keyboard: [
                  [btn("🎲 Re-Roll Truth/Dare", `g_todl:reroll:${activeTod.stateKey}`, "primary")],
                  [btn("🛑 End Game", `g_todl:end:${activeTod.stateKey}`, "danger")]
                ]
              }
            });
            return new Response("OK");
          }
        }
      }

      // OWNER INPUT HANDLER (Add Channel / Broadcast)
      if (user.id === OWNER_ID && isPrivate) {
        const ownerAction = (await doCall(env, "/state/get", { key: "owner_action" })).val;

        if (ownerAction === "ADD_CHANNEL") {
          if (text === "/cancel") {
            await doCall(env, "/state/put", { key: "owner_action", val: null });
            await tg("sendMessage", { chat_id: chatId, text: "❌ Cancelled." });
            return new Response("OK");
          }
          let raw = text.replace("https://t.me/", "").replace("http://t.me/", "").replace("t.me/", "").split("/")[0].split("?")[0].trim();
          if (!raw.startsWith("@")) raw = `@${raw}`;
          const chUrl = `https://t.me/${raw.replace("@", "")}`;

          const check = await tg("getChat", { chat_id: raw });
          if (!check.ok) {
            await tg("sendMessage", {
              chat_id: chatId,
              text: `⚠️ Make @${BOT_USERNAME} an **Admin** in \`${raw}\` first, then send the link again (or \`/cancel\`):`,
              parse_mode: "Markdown"
            });
            return new Response("OK");
          }

          await doCall(env, "/channels/add", { username: raw, url: chUrl, title: check.result.title || raw });
          await doCall(env, "/state/put", { key: "owner_action", val: null });
          await tg("sendMessage", {
            chat_id: chatId,
            text: `✅ **Channel Added:** ${check.result.title || raw} (${raw})`,
            parse_mode: "Markdown",
            reply_markup: buildMainMenu(true)
          });
          return new Response("OK");
        }

        if (ownerAction === "BROADCAST") {
          if (text === "/cancel") {
            await doCall(env, "/state/put", { key: "owner_action", val: null });
            await tg("sendMessage", { chat_id: chatId, text: "❌ Cancelled." });
            return new Response("OK");
          }
          await doCall(env, "/state/put", { key: "owner_action", val: null });
          const allUsers = await doCall(env, "/users/all");
          let sent = 0;
          for (const u of allUsers) {
            if (u.started) {
              const r = await tg("copyMessage", { chat_id: u.id, from_chat_id: chatId, message_id: msg.message_id });
              if (r.ok) sent++;
            }
          }
          await tg("sendMessage", { chat_id: chatId, text: `✅ **Broadcast Sent to ${sent} users!**`, parse_mode: "Markdown" });
          return new Response("OK");
        }
      }

      // Force-Join Check on /start or /help
      if (text.startsWith("/start") || text.startsWith("/help") || text.startsWith("/games")) {
        const access = await verifyUserAccess(env, user);
        if (!access.ok) {
          const missingList = access.missing.map(c => `• ${c.username}`).join("\n");
          await tg("sendMessage", {
            chat_id: chatId,
            text: `🔒 **FORCE JOIN REQUIRED**\n\nJoin the remaining channel(s) below to unlock all **23 Games**:\n${missingList}`,
            parse_mode: "Markdown",
            reply_markup: buildDynamicForceJoinKeyboard(access)
          });
          return new Response("OK");
        }

        if (text.startsWith("/games")) {
          await tg("sendMessage", {
            chat_id: chatId,
            text: `🎮 **AMANE 23-GAME HUB**\nTap any game below to start right in this ${isPrivate ? "DM" : "Group"}:`,
            parse_mode: "Markdown",
            reply_markup: buildGamesPageKeyboard(0)
          });
          return new Response("OK");
        }

        await tg("sendMessage", {
          chat_id: chatId,
          text: `🎮 **AMANE 23-GAME HUB**\n` +
                `━━━━━━━━━━━━━━━━━━\n` +
                `• Type \`@${BOT_USERNAME}\` in any DM or Group for instant inline games!\n` +
                `• Or type \`/games\` right inside any Group/DM to play!\n\n` +
                `🏆 Win matches to earn **+1 Point**!`,
          parse_mode: "Markdown",
          reply_markup: buildMainMenu(user.id === OWNER_ID)
        });
        return new Response("OK");
      }
    }

    // ========================================================================
    // 2. INLINE QUERY HANDLER (ULTRA-FAST RESPONSE)
    // ========================================================================
    if (update.inline_query) {
      const iq = update.inline_query;
      const user = iq.from;
      const q = iq.query.trim().toLowerCase();

      const access = await verifyUserAccess(env, user);
      if (!access.ok) {
        await tg("answerInlineQuery", {
          inline_query_id: iq.id,
          results: [{
            type: "article",
            id: "locked",
            title: "🔒 Bot Start + Channel Join Required!",
            description: "Tap to unlock all 23 games",
            input_message_content: {
              message_text: `🔒 **Unlock All 23 Games:**\nStart @${BOT_USERNAME} and join the required channels:`,
              parse_mode: "Markdown"
            },
            reply_markup: sanitizeInlineMarkup(buildDynamicForceJoinKeyboard(access))
          }],
          button: { text: "🔒 Unlock Bot & Join Channels", start_parameter: "verify" },
          cache_time: 0
        });
        return new Response("OK");
      }

      const results = [];

      // Card 1: All 23 Games Hub
      results.push({
        type: "article",
        id: "all_games_hub",
        title: "🎮 ALL GAMES MENU (23 GAMES)",
        description: "Tap to open all 23 colorful games inside this chat!",
        input_message_content: {
          message_text: "🎮 **AMANE 23-GAME HUB — SELECT A GAME**\n━━━━━━━━━━━━━━━━━━\nTap any game below to start playing immediately:",
          parse_mode: "Markdown"
        },
        reply_markup: sanitizeInlineMarkup(buildGamesPageKeyboard(0))
      });

      const filtered = q
        ? GAMES_LIST.filter(g => g.title.toLowerCase().includes(q) || g.id.includes(q))
        : GAMES_LIST;

      for (const g of filtered.slice(0, 14)) {
        const msgData = createGameMessage(g.id, user);
        results.push({
          type: "article",
          id: `game_${g.id}`,
          title: g.title,
          description: g.desc,
          input_message_content: {
            message_text: msgData.text,
            parse_mode: "Markdown"
          },
          reply_markup: sanitizeInlineMarkup(msgData.reply_markup)
        });
      }

      await tg("answerInlineQuery", {
        inline_query_id: iq.id,
        results: results.slice(0, 15),
        button: { text: "🎮 All 23 Games & Help Menu", start_parameter: "help" },
        cache_time: 0
      });
      return new Response("OK");
    }

    // ========================================================================
    // 3. CALLBACK QUERY HANDLER (INSTANT ACK + FULL COLORED BUTTONS)
    // ========================================================================
    if (update.callback_query) {
      const call = update.callback_query;
      const user = call.from;
      const data = call.data;

      if (data === "noop") {
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data === "verify_access") {
        const access = await verifyUserAccess(env, user);
        if (!access.ok) {
          const leftNames = access.missing.map(c => c.username).join(", ");
          await tg("answerCallbackQuery", {
            callback_query_id: call.id,
            text: !access.started ? "❌ Please start the bot first!" : `❌ Still not joined: ${leftNames}`,
            show_alert: true
          });
          if (call.message) {
            await tg("editMessageReplyMarkup", {
              chat_id: call.message.chat.id,
              message_id: call.message.message_id,
              reply_markup: buildDynamicForceJoinKeyboard(access)
            });
          }
          return new Response("OK");
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ Verified! All 23 games unlocked!" });
        if (call.message) {
          await tg("editMessageText", {
            chat_id: call.message.chat.id,
            message_id: call.message.message_id,
            text: `✅ **ACCESS UNLOCKED!**\n\nType \`@${BOT_USERNAME}\` in any DM or \`/games\` in any Group!`,
            parse_mode: "Markdown",
            reply_markup: buildMainMenu(user.id === OWNER_ID)
          });
        }
        return new Response("OK");
      }

      const access = await verifyUserAccess(env, user);
      if (!access.ok) {
        const leftNames = access.missing.map(c => c.username).join(", ");
        await tg("answerCallbackQuery", {
          callback_query_id: call.id,
          text: !access.started ? `🔒 Start @${BOT_USERNAME} first!` : `🔒 Join: ${leftNames}`,
          show_alert: true
        });
        return new Response("OK");
      }

      // OWNER ACTIONS
      if (data === "owner_add_ch" && user.id === OWNER_ID) {
        await doCall(env, "/state/put", { key: "owner_action", val: "ADD_CHANNEL" });
        await tg("sendMessage", { chat_id: call.message.chat.id, text: "➕ Send channel link (`https://t.me/channel`) or `@username` (or `/cancel`):", parse_mode: "Markdown" });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data === "owner_rem_ch" && user.id === OWNER_ID) {
        const channels = await doCall(env, "/channels/get");
        const rows = channels.map(c => [btn(`🗑️ Remove ${c.username}`, `del_ch:${c.username}`, "danger")]);
        rows.push([btn("🔙 Back", "back_main_menu", "primary")]);
        await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, text: "🗑️ **REMOVE CHANNEL**", parse_mode: "Markdown", reply_markup: { inline_keyboard: rows } });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data.startsWith("del_ch:") && user.id === OWNER_ID) {
        const res = await doCall(env, "/channels/remove", { username: data.split(":")[1] });
        const rows = res.channels.map(c => [btn(`🗑️ Remove ${c.username}`, `del_ch:${c.username}`, "danger")]);
        rows.push([btn("🔙 Back", "back_main_menu", "primary")]);
        await tg("editMessageReplyMarkup", { chat_id: call.message.chat.id, message_id: call.message.message_id, reply_markup: { inline_keyboard: rows } });
        await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ Removed!" });
        return new Response("OK");
      }

      if (data === "back_main_menu") {
        await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, text: `🎮 **AMANE 23-GAME HUB**\n👑 Owner: ${OWNER_USERNAME}`, parse_mode: "Markdown", reply_markup: buildMainMenu(user.id === OWNER_ID) });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data.startsWith("open_games_page:")) {
        const page = parseInt(data.split(":")[1] || "0");
        const payload = {
          text: `🎮 **AMANE 23-GAME HUB (Page ${page + 1}/2)**\nTap any game below to start playing immediately:`,
          parse_mode: "Markdown",
          reply_markup: buildGamesPageKeyboard(page)
        };
        if (call.inline_message_id) await tg("editMessageText", { inline_message_id: call.inline_message_id, ...payload });
        else await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, ...payload });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data.startsWith("launch:")) {
        const gid = data.split(":")[1];
        const msgData = createGameMessage(gid, user);
        if (call.inline_message_id) await tg("editMessageText", { inline_message_id: call.inline_message_id, ...msgData, parse_mode: "Markdown" });
        else await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, ...msgData, parse_mode: "Markdown" });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data === "show_rankings") {
        const topUsers = await doCall(env, "/rankings");
        const rankText = topUsers.length
          ? topUsers.map((u, idx) => {
              const medal = idx === 0 ? "🥇" : (idx === 1 ? "🥈" : (idx === 2 ? "🥉" : `#${idx+1}`));
              const uname = u.username ? `@${u.username}` : u.name;
              const favGame = u.gameWins ? Object.entries(u.gameWins).sort((a,b)=>b[1]-a[1])[0]?.[0] || "Multi-Game" : "Multi-Game";
              return `${medal} **${uname}** — **${u.totalWins} Pts** _(${favGame})_`;
            }).join("\n")
          : "No winners yet! Win your first match to claim #1!";

        const payload = {
          text: `🏆 **TOP RANKING LEADERBOARD**\n━━━━━━━━━━━━━━━━━━\n${rankText}\n\n👑 Owner: ${OWNER_USERNAME}`,
          parse_mode: "Markdown",
          reply_markup: { inline_keyboard: [[btn("🔄 Refresh", "show_rankings", "primary"), btn("🎮 All 23 Games", "open_games_page:0", "success")]] }
        };
        if (call.inline_message_id) await tg("editMessageText", { inline_message_id: call.inline_message_id, ...payload });
        else await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, ...payload });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data === "show_owner_info") {
        await tg("answerCallbackQuery", { callback_query_id: call.id, text: `👑 Owner: ${OWNER_USERNAME}\n📢 Channel: @amane_friends`, show_alert: true });
        return new Response("OK");
      }

      if (data === "owner_bc_start" && user.id === OWNER_ID) {
        await doCall(env, "/state/put", { key: "owner_action", val: "BROADCAST" });
        await tg("sendMessage", { chat_id: call.message.chat.id, text: "📣 Send any message/media to broadcast (or `/cancel`):", parse_mode: "Markdown" });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data === "owner_stats" && user.id === OWNER_ID) {
        const allUsers = await doCall(env, "/users/all");
        await tg("answerCallbackQuery", { callback_query_id: call.id, text: `📊 Total Users: ${allUsers.length} | Active: ${allUsers.filter(u=>u.started).length}`, show_alert: true });
        return new Response("OK");
      }

      // ======================================================================
      // GAMEPLAY ENGINE (23 GAMES)
      // ======================================================================
      const matchId = call.inline_message_id || `${call.message.chat.id}_${call.message.message_id}`;
      const stateKey = `match_${matchId}`;
      let state = (await doCall(env, "/state/get", { key: stateKey })).val;

      const editBoard = async (text, reply_markup) => {
        if (call.inline_message_id) {
          await tg("editMessageText", { inline_message_id: call.inline_message_id, text, parse_mode: "Markdown", reply_markup });
        } else {
          await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, text, parse_mode: "Markdown", reply_markup });
        }
      };

      // ======================================================================
      // GAME 1: TRUTH OR DARE — INTERACTIVE Q&A (DM AUTO-DETECT + GC JOIN)
      // ======================================================================
      if (data.startsWith("g_todl:")) {
        const parts = data.split(":");
        const act = parts[1];
        const targetStateKey = parts[2] || stateKey;
        if (parts[2]) state = (await doCall(env, "/state/get", { key: targetStateKey })).val;

        const chatObj = call.message?.chat;
        const isGroup = chatObj && (chatObj.type === "group" || chatObj.type === "supergroup");
        const isPrivate = chatObj && chatObj.type === "private";

        if (!state || act === "restart") {
          const players = [{ id: user.id, first_name: user.first_name, username: user.username || "" }];
          // In Private DM: Auto-detect the other DM user!
          if (isPrivate && chatObj.id !== user.id) {
            players.push({ id: chatObj.id, first_name: chatObj.first_name || "Friend", username: chatObj.username || "" });
          }
          state = {
            active: true,
            players,
            round: 1,
            turnIdx: 0,
            step: "LOBBY",
            target: null,
            asker: null,
            mode: null,
            questionText: null
          };
          await doCall(env, "/state/put", { key: targetStateKey, val: state });
        }

        // Player clicks Join (Required for Groups / Inline)
        if (act === "join") {
          const exists = state.players.some(p => p.id === user.id);
          if (exists) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ You are already in the player list!" });
            return new Response("OK");
          }
          state.players.push({ id: user.id, first_name: user.first_name, username: user.username || "" });
          await doCall(env, "/state/put", { key: targetStateKey, val: state });

          const pList = state.players.map((p, i) => `${i+1}. ${formatTag(p)}`).join("\n");
          await editBoard(
            `🎡 **TRUTH OR DARE — PLAYER LOBBY**\n` +
            `👥 **Joined Players (${state.players.length}):**\n${pList}\n\n` +
            `👇 More friends can click **Join Game**, or tap **Start Round Now**:`,
            {
              inline_keyboard: [
                [btn("🙋‍♂️ Join Game", "g_todl:join", "primary")],
                [btn("▶️ Start Round Now", "g_todl:start", "success")]
              ]
            }
          );
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "🎉 Joined!" });
          return new Response("OK");
        }

        // Start Round / Re-Roll / Skip
        if (act === "start" || act === "reroll" || act === "skip") {
          if (state.players.length < 2) {
            await tg("answerCallbackQuery", {
              callback_query_id: call.id,
              text: isGroup
                ? "⚠️ Need at least 2 players in Group! Ask your friend to click 'Join Game' first."
                : "⚠️ Ask your friend to click 'Join Game' first (or play in DM/Group)!",
              show_alert: true
            });
            return new Response("OK");
          }

          if (act === "skip") {
            state.turnIdx = (state.turnIdx + 1) % state.players.length;
            state.round += 1;
          }

          const target = state.players[state.turnIdx % state.players.length];
          const asker = state.players[(state.turnIdx + 1) % state.players.length];
          const mode = Math.random() < 0.5 ? "TRUTH" : "DARE";

          state.active = true;
          state.step = "WAIT_QUESTION";
          state.target = target;
          state.asker = asker;
          state.mode = mode;
          state.questionText = null;
          await doCall(env, "/state/put", { key: targetStateKey, val: state });

          // Link chatId to this active Truth or Dare match for message auto-detection
          if (chatObj?.id) {
            await doCall(env, "/state/put", { key: `active_tod_chat_${chatObj.id}`, val: { stateKey: targetStateKey } });
          }

          const promptMsg =
            `🎡 **TRUTH OR DARE — ROUND ${state.round}**\n` +
            `━━━━━━━━━━━━━━━━━━\n` +
            `🎯 **Turn:** ${formatTag(target)}\n` +
            `🎲 **Bot Decided:** ${mode === "TRUTH" ? "🔥 TRUTH" : "⚡ DARE"}\n\n` +
            `🗣️ **${formatTag(asker)}**, please type a **${mode}** question for **${formatTag(target)}** in this chat right now!\n` +
            `*(Bot will auto-detect your message and then auto-detect ${formatTag(target)}'s answer)*`;

          await editBoard(promptMsg, {
            inline_keyboard: [
              [btn("🎲 Re-Roll Truth/Dare", `g_todl:reroll:${targetStateKey}`, "primary")],
              [btn("🛑 End Game", `g_todl:end:${targetStateKey}`, "danger")]
            ]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: `Bot chose ${mode}!` });
          return new Response("OK");
        }

        if (act === "end") {
          state.active = false;
          await doCall(env, "/state/put", { key: targetStateKey, val: state });
          if (chatObj?.id) await doCall(env, "/state/put", { key: `active_tod_chat_${chatObj.id}`, val: null });
          await editBoard(`🛑 **TRUTH OR DARE ENDED**\nPlayed **${state.round}** round(s)!`, {
            inline_keyboard: [[btn("🔄 Start New Game", "g_todl:restart", "success")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
      }

      // ======================================================================
      // GAME 2: TRUTH OR DARE (VS BOT)
      // ======================================================================
      if (data.startsWith("g_todb:")) {
        const act = data.split(":")[1];
        const uTag = formatTag(user);
        if (!state) state = { askedAt: Date.now() - 10000, used: [] };

        if (act === "done") {
          const sec = Math.floor((Date.now() - (state.askedAt || 0)) / 1000);
          if (sec < 12) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: `⏳ Wait ${12 - sec}s & complete the task first!`, show_alert: true });
            return new Response("OK");
          }
          const winRes = await awardWin(env, user, "Truth or Dare Bot");
          if (winRes.rateLimited) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: `⏳ Cooldown: Wait ${winRes.waitSec}s!`, show_alert: true });
            return new Response("OK");
          }
        }

        const isT = act === "truth" || (act === "done" && Math.random() < 0.5);
        const avail = QUICK_TOD_60.map((_, i) => i).filter(i => !(state.used || []).includes(i));
        const pool = avail.length ? avail : QUICK_TOD_60.map((_, i) => i);
        const idx = pool[Math.floor(Math.random() * pool.length)];
        state.used = [...(state.used || []), idx];
        state.askedAt = Date.now();
        await doCall(env, "/state/put", { key: stateKey, val: state });

        await editBoard(
          `🤖 **TRUTH OR DARE — VS BOT**\n👤 **Player:** ${uTag}  |  **Type:** ${isT ? "🔥 TRUTH" : "⚡ DARE"}\n\n💬 _"${QUICK_TOD_60[idx]}"_`,
          {
            inline_keyboard: [
              [btn("✅ Completed (+1 Pt)", "g_todb:done", "success")],
              [btn("🔥 Next Truth", "g_todb:truth", "primary"), btn("⚡ Next Dare", "g_todb:dare", "danger")]
            ]
          }
        );
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 3 & 4: TIC-TAC-TOE (1v1 & AI)
      // ======================================================================
      if (data.startsWith("g_ttt_ai:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { board: Array(9).fill(" "), p1: user };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            await editBoard(`🎮 **TIC-TAC-TOE (vs AI)**\n❌ **${user.first_name}**  🆚  ⭕ **AI Bot**\n\n👉 Your turn:`, tttKb(state.board, "g_ttt_ai"));
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (user.id !== state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Not your match!" }); return new Response("OK"); }
        const pos = parseInt(act);
        if (state.board[pos] !== " ") return new Response("OK");
        state.board[pos] = "X";
        let w = tttWinner(state.board);
        if (!w) { const ai = tttAiMove(state.board); if (ai !== null) state.board[ai] = "O"; w = tttWinner(state.board); }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        let status = "👉 Your turn (❌):";
        if (w === "X") { status = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Tic-Tac-Toe AI"); }
        else if (w === "O") status = "🤖 **AI Bot Wins!**";
        else if (w === "DRAW") status = "🤝 **Draw!**";
        await editBoard(`🎮 **TIC-TAC-TOE (vs AI)**\n❌ **${state.p1.first_name}**  🆚  ⭕ **AI Bot**\n\n${status}`, tttKb(state.board, "g_ttt_ai", Boolean(w)));
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data.startsWith("g_ttt_pvp:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { board: Array(9).fill(" "), p1: user, p2: null, turn: "X" };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            await editBoard(`🎮 **TIC-TAC-TOE (1v1)**\n❌ P1: **${user.first_name}**  🆚  ⭕ P2: *Waiting...*\n\n👉 **${user.first_name} (❌)**'s turn:`, tttKb(state.board, "g_ttt_pvp"));
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === "O" && !state.p2) {
          if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Let your friend move!", show_alert: true }); return new Response("OK"); }
          state.p2 = user;
        }
        if ((state.turn === "X" && user.id !== state.p1.id) || (state.turn === "O" && user.id !== state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Not your turn!" });
          return new Response("OK");
        }
        const pos = parseInt(act);
        if (state.board[pos] !== " ") return new Response("OK");
        state.board[pos] = state.turn;
        const w = tttWinner(state.board);
        const p2Name = state.p2 ? state.p2.first_name : "Waiting...";
        let status = "";
        if (w === "X") { status = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Tic-Tac-Toe 1v1"); }
        else if (w === "O") { status = `🎉 **${state.p2.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p2, "Tic-Tac-Toe 1v1"); }
        else if (w === "DRAW") status = "🤝 **Draw!**";
        else { state.turn = state.turn === "X" ? "O" : "X"; status = `👉 **${state.turn === "X" ? state.p1.first_name : p2Name}**'s turn:`; }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        await editBoard(`🎮 **TIC-TAC-TOE (1v1)**\n❌ **${state.p1.first_name}**  🆚  ⭕ **${p2Name}**\n\n${status}`, tttKb(state.board, "g_ttt_pvp", Boolean(w)));
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 5: ROCK PAPER SCISSORS (FIRST TO 2 WINS)
      // ======================================================================
      if (data.startsWith("g_rps:")) {
        const move = data.split(":")[1];
        if (!state || move === "restart") {
          state = { p1: user, m1: null, p2: null, m2: null, s1: 0, s2: 0, round: 1 };
          if (move === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`✊✋✌️ **ROCK PAPER SCISSORS (First to 2)**\n👤 P1: **${user.first_name}** (0)  🆚  👤 P2: *Waiting...* (0)`, {
              inline_keyboard: [[btn("✊ Rock", "g_rps:R", "primary"), btn("✋ Paper", "g_rps:P", "success"), btn("✌️ Scissors", "g_rps:S", "danger")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (!state.m1) {
          if (!state.p2 || user.id === state.p1.id) {
            state.p1 = user; state.m1 = move;
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`✊✋✌️ **RPS (Round ${state.round})**\n✅ **${user.first_name}** Ready! Waiting for opponent...`, {
              inline_keyboard: [[btn("✊ Rock", "g_rps:R", "primary"), btn("✋ Paper", "g_rps:P", "success"), btn("✌️ Scissors", "g_rps:S", "danger")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ Locked!" });
            return new Response("OK");
          }
        }
        if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Already picked!" }); return new Response("OK"); }
        state.p2 = user; state.m2 = move;
        const names = { R: "✊ Rock", P: "✋ Paper", S: "✌️ Scissors" };
        if ((state.m1==="R"&&state.m2==="S")||(state.m1==="P"&&state.m2==="R")||(state.m1==="S"&&state.m2==="P")) state.s1++;
        else if (state.m1 !== state.m2) state.s2++;
        const hdr = `✊✋✌️ **RPS — ROUND ${state.round}**\n• **${state.p1.first_name}:** ${names[state.m1]} | **${state.p2.first_name}:** ${names[state.m2]}\n📊 Score: **${state.s1} - ${state.s2}**\n\n`;
        if (state.s1 >= 2 || state.s2 >= 2) {
          const w = state.s1 >= 2 ? state.p1 : state.p2;
          await awardWin(env, w, "Rock Paper Scissors");
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(hdr + `🎉 **${w.first_name} Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Play Again", "g_rps:restart", "success")]] });
        } else {
          state.m1 = null; state.m2 = null; state.round++;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(hdr + `🔒 Round ${state.round} — Pick secret move:`, {
            inline_keyboard: [[btn("✊ Rock", "g_rps:R", "primary"), btn("✋ Paper", "g_rps:P", "success"), btn("✌️ Scissors", "g_rps:S", "danger")]]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 6: DIAMOND MINES 5x5
      // ======================================================================
      if (data.startsWith("g_mines:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          const items = Array(25).fill("⬜");
          let p = 0;
          while (p < 5) { const r = Math.floor(Math.random()*25); if (items[r]==="⬜") { items[r]="💎"; p++; } }
          while (p < 9) { const r = Math.floor(Math.random()*25); if (items[r]==="⬜") { items[r]="💣"; p++; } }
          state = { items, opened: Array(25).fill(false), p1: user, p2: null, s1: 0, s2: 0, turn: 1 };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            const rows = [];
            for (let r=0; r<5; r++) rows.push([0,1,2,3,4].map(c => btn("🟦", `g_mines:${r*5+c}`, "primary")));
            await editBoard(`💣 **DIAMOND MINES 5x5**\n💎 P1: **${user.first_name}** (0/3)  🆚  💎 P2: *Waiting...* (0/3)`, { inline_keyboard: rows });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === 2 && !state.p2) {
          if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend's turn!" }); return new Response("OK"); }
          state.p2 = user;
        }
        if ((state.turn===1 && user.id!==state.p1.id)||(state.turn===2 && user.id!==state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Not your turn!" });
          return new Response("OK");
        }
        const idx = parseInt(act);
        if (state.opened[idx]) return new Response("OK");
        state.opened[idx] = true;
        const found = state.items[idx];
        let over = false, status = "";
        const p2Name = state.p2 ? state.p2.first_name : "Waiting...";
        if (found === "💣") {
          over = true;
          const w = state.turn === 1 ? state.p2 : state.p1;
          status = `💥 **BOOM!** 🎉 **${w ? w.first_name : "Opponent"} Wins! (+1 Pt)**`;
          if (w) await awardWin(env, w, "Diamond Mines");
        } else {
          if (found === "💎") { if (state.turn === 1) state.s1++; else state.s2++; }
          if (state.s1 >= 3) { over = true; status = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Diamond Mines"); }
          else if (state.s2 >= 3) { over = true; status = `🎉 **${state.p2.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p2, "Diamond Mines"); }
          else { state.turn = state.turn === 1 ? 2 : 1; status = `👉 **${state.turn===1 ? state.p1.first_name : p2Name}**'s turn:`; }
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        const rows = [];
        for (let r=0; r<5; r++) {
          const row = [];
          for (let c=0; c<5; c++) {
            const k = r*5+c, show = over || state.opened[k];
            row.push(btn(show ? state.items[k] : "🟦", show ? "noop" : `g_mines:${k}`, show ? (state.items[k]==="💣"?"danger":(state.items[k]==="💎"?"success":null)) : "primary"));
          }
          rows.push(row);
        }
        if (over) rows.push([btn("🔄 Play Again", "g_mines:restart", "success")]);
        await editBoard(`💣 **DIAMOND MINES 5x5**\n💎 **${state.p1.first_name}:** ${state.s1}/3 | **${p2Name}:** ${state.s2}/3\n${status}`, { inline_keyboard: rows });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 7: CONNECT 4
      // ======================================================================
      if (data.startsWith("g_c4:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { grid: Array(30).fill("⚪"), p1: user, p2: null, turn: "🔴" };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            const kb = [[0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary"))];
            for (let r=0; r<5; r++) kb.push(state.grid.slice(r*6,(r+1)*6).map(x => btn(x, "noop")));
            await editBoard(`🔴🟡 **CONNECT 4**\n🔴 **${user.first_name}**  🆚  🟡 *Waiting...*`, { inline_keyboard: kb });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === "🟡" && !state.p2) {
          if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend's turn!" }); return new Response("OK"); }
          state.p2 = user;
        }
        if ((state.turn==="🔴" && user.id!==state.p1.id)||(state.turn==="🟡" && user.id!==state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Not your turn!" });
          return new Response("OK");
        }
        const col = parseInt(act);
        let placed = false;
        for (let r=4; r>=0; r--) if (state.grid[r*6+col]==="⚪") { state.grid[r*6+col] = state.turn; placed = true; break; }
        if (!placed) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Column full!" }); return new Response("OK"); }
        const checkC4 = (g, s) => {
          for (let r=0; r<5; r++) for (let c=0; c<6; c++) {
            if (c<=2 && g[r*6+c]===s && g[r*6+c+1]===s && g[r*6+c+2]===s && g[r*6+c+3]===s) return true;
            if (r<=1 && g[r*6+c]===s && g[(r+1)*6+c]===s && g[(r+2)*6+c]===s && g[(r+3)*6+c]===s) return true;
            if (r<=1 && c<=2 && g[r*6+c]===s && g[(r+1)*6+c+1]===s && g[(r+2)*6+c+2]===s && g[(r+3)*6+c+3]===s) return true;
            if (r>=3 && c<=2 && g[r*6+c]===s && g[(r-1)*6+c+1]===s && g[(r-2)*6+c+2]===s && g[(r-3)*6+c+3]===s) return true;
          }
          return false;
        };
        const won = checkC4(state.grid, state.turn), draw = !won && !state.grid.includes("⚪");
        const p2Name = state.p2 ? state.p2.first_name : "Waiting...";
        let status = "";
        if (won) { const w = state.turn==="🔴"?state.p1:state.p2; status = `🎉 **${w.first_name} Wins! (+1 Pt)**`; await awardWin(env, w, "Connect 4"); }
        else if (draw) status = "🤝 **Draw!**";
        else { state.turn = state.turn==="🔴"?"🟡":"🔴"; status = `👉 **${state.turn==="🔴"?state.p1.first_name:p2Name} (${state.turn})**'s turn:`; }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        const kb = [];
        if (!won && !draw) kb.push([0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary")));
        for (let r=0; r<5; r++) kb.push(state.grid.slice(r*6,(r+1)*6).map(x => btn(x, "noop")));
        if (won || draw) kb.push([btn("🔄 Play Again", "g_c4:restart", "success")]);
        await editBoard(`🔴🟡 **CONNECT 4**\n🔴 **${state.p1.first_name}**  🆚  🟡 **${p2Name}**\n${status}`, { inline_keyboard: kb });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 8: NUMBER DUEL 1-100 (BEST OF 3)
      // ======================================================================
      if (data.startsWith("g_guess:")) {
        const act = data.split(":")[1];
        const gen12 = () => Array.from({length: 12}, () => Math.floor(Math.random()*98)+2).sort((a,b)=>a-b);
        if (!state || act === "restart") {
          state = { secret: Math.floor(Math.random()*100)+1, p1: user, p2: null, g1: null, s1: 0, s2: 0, round: 1 };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            const nums = gen12();
            await editBoard(`🔢 **NUMBER DUEL 1-100 (Best of 3)**\n👤 P1: **${user.first_name}** (0)  🆚  👤 P2: *Waiting...* (0)`, {
              inline_keyboard: [nums.slice(0,4).map(n=>btn(`${n}`,`g_guess:${n}`,"primary")), nums.slice(4,8).map(n=>btn(`${n}`,`g_guess:${n}`,"success")), nums.slice(8,12).map(n=>btn(`${n}`,`g_guess:${n}`,"danger"))]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const num = parseInt(act);
        if (!state.g1) {
          if (!state.p2 || user.id === state.p1.id) {
            state.p1 = user; state.g1 = num;
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: `✅ Picked ${num}!` });
            return new Response("OK");
          }
        }
        if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend's turn!" }); return new Response("OK"); }
        state.p2 = user;
        const d1 = Math.abs(state.secret - state.g1), d2 = Math.abs(state.secret - num);
        if (d1 < d2) state.s1++; else if (d2 < d1) state.s2++;
        const hdr = `🔢 **NUMBER DUEL — R${state.round}**\n🎯 Secret: **${state.secret}** | ${state.p1.first_name}: ${state.g1} | ${state.p2.first_name}: ${num}\n📊 Score: **${state.s1} - ${state.s2}**\n\n`;
        if (state.s1 >= 2 || state.s2 >= 2) {
          const w = state.s1 >= 2 ? state.p1 : state.p2;
          await awardWin(env, w, "Number Duel");
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(hdr + `🎉 **${w.first_name} Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Play Again", "g_guess:restart", "success")]] });
        } else {
          state.secret = Math.floor(Math.random()*100)+1; state.g1 = null; state.round++;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          const nums = gen12();
          await editBoard(hdr + `🎯 Round ${state.round} — Pick:`, {
            inline_keyboard: [nums.slice(0,4).map(n=>btn(`${n}`,`g_guess:${n}`,"primary")), nums.slice(4,8).map(n=>btn(`${n}`,`g_guess:${n}`,"success")), nums.slice(8,12).map(n=>btn(`${n}`,`g_guess:${n}`,"danger"))]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 9: LUCKY DICE (3 ROUNDS)
      // ======================================================================
      if (data.startsWith("g_dice:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { p1: user, p2: null, r1: null, tot1: 0, tot2: 0, round: 1 };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`🎲 **LUCKY DICE (3 Rounds)**\n👤 P1: **${user.first_name}** (0)  🆚  👤 P2: *Waiting...* (0)`, { inline_keyboard: [[btn("🎲 Roll Round 1!", "g_dice:roll", "success")]] });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const roll = Math.floor(Math.random()*6)+1;
        if (state.r1 === null) {
          if (!state.p2 || user.id === state.p1.id) {
            state.p1 = user; state.r1 = roll;
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`🎲 **LUCKY DICE (R${state.round}/3)**\n• **${user.first_name}** rolled **${roll} 🎲** — Waiting for opponent...`, { inline_keyboard: [[btn(`🎲 Roll Round ${state.round}!`, "g_dice:roll", "primary")]] });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend's turn!" }); return new Response("OK"); }
        state.p2 = user; state.tot1 += state.r1; state.tot2 += roll;
        const hdr = `🎲 **DICE R${state.round}/3**\n• **${state.p1.first_name}:** ${state.tot1} | **${state.p2.first_name}:** ${state.tot2}\n\n`;
        if (state.round >= 3) {
          let res = "🤝 **Tie!**";
          if (state.tot1 > state.tot2) { res = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Dice Battle"); }
          else if (state.tot2 > state.tot1) { res = `🎉 **${state.p2.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p2, "Dice Battle"); }
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(hdr + res, { inline_keyboard: [[btn("🔄 Play Again", "g_dice:restart", "success")]] });
        } else {
          state.r1 = null; state.round++;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(hdr + `👉 Roll Round ${state.round}/3:`, { inline_keyboard: [[btn(`🎲 Roll Round ${state.round}!`, "g_dice:roll", "success")]] });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 10: BRAIN & MATH DUEL (60 QUESTIONS — FIRST TO 3)
      // ======================================================================
      if (data.startsWith("g_math:")) {
        const [, chosen, ans, idxStr] = data.split(":");
        if (chosen === "restart") {
          const m = createGameMessage("math_pvp", user);
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(m.text, m.reply_markup);
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
        if (!state) state = { scores: {}, names: {}, used: [parseInt(idxStr || "0")], qNum: 1 };
        if (chosen !== ans) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "❌ Wrong answer!" }); return new Response("OK"); }
        state.scores[user.id] = (state.scores[user.id] || 0) + 1;
        state.names[user.id] = user.first_name;
        const board = Object.entries(state.scores).map(([id, s]) => `• **${state.names[id]}:** ${s}/3`).join("\n");
        if (state.scores[user.id] >= 3) {
          await awardWin(env, user, "Brain & Math Duel");
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(`⚡ **BRAIN & MATH — CHAMPION!**\n${board}\n\n🎉 **${user.first_name} Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Play Again", "g_math:restart:0:0", "success")]] });
        } else {
          state.qNum++;
          const nq = getRandomBrainQ(state.used || []);
          state.used = [...(state.used || []), nq.idx];
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(`⚡ **BRAIN & MATH (First to 3)**\n${board}\n\n❓ **Q${state.qNum}:** ${nq.q}`, {
            inline_keyboard: [nq.opts.slice(0,2).map(o=>btn(`${o}`,`g_math:${o}:${nq.a}:${nq.idx}`,"primary")), nq.opts.slice(2,4).map(o=>btn(`${o}`,`g_math:${o}:${nq.a}:${nq.idx}`,"success"))]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 11: COIN FLIP STREAK (2 IN A ROW)
      // ======================================================================
      if (data.startsWith("g_flip:")) {
        const [, pick, stStr] = data.split(":");
        if (pick === "restart") { const m = createGameMessage("flip_pvp", user); await editBoard(m.text, m.reply_markup); await tg("answerCallbackQuery", { callback_query_id: call.id }); return new Response("OK"); }
        const st = parseInt(stStr || "0");
        const out = Math.random() < 0.5 ? "HEADS" : "TAILS";
        if (pick !== out) {
          await editBoard(`🪙 **COIN FLIP — MISSED!**\nLanded on **${out}**. Streak reset!`, { inline_keyboard: [[btn("🔄 Try Again", "g_flip:restart:0", "danger")]] });
        } else if (st + 1 >= 2) {
          await awardWin(env, user, "Coin Flip Streak");
          await editBoard(`🪙 **COIN FLIP — CHAMPION!**\n🎉 **${user.first_name} hit 2/2 & Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Play Again", "g_flip:restart:0", "success")]] });
        } else {
          await editBoard(`🪙 **COIN FLIP (1/2)**\n✅ Correct (**${out}**)! Call 1 more:`, { inline_keyboard: [[btn("👑 Heads", "g_flip:HEADS:1", "success"), btn("🦅 Tails", "g_flip:TAILS:1", "danger")]] });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 12: HIGH-LOW CARD (4 STREAK)
      // ======================================================================
      if (data.startsWith("g_hl:")) {
        const [, dir, prevStr, stStr] = data.split(":");
        if (dir === "restart") { const m = createGameMessage("hl_solo", user); await editBoard(m.text, m.reply_markup); await tg("answerCallbackQuery", { callback_query_id: call.id }); return new Response("OK"); }
        const prev = parseInt(prevStr), st = parseInt(stStr);
        let next = Math.floor(Math.random()*12)+2;
        if (next === prev) next = prev < 13 ? prev + 1 : prev - 1;
        const ok = (dir === "H" && next > prev) || (dir === "L" && next < prev);
        if (!ok) {
          await editBoard(`🃏 **HIGH-LOW — OVER!**\nPrev **[ ${prev} ]** ➡️ Next **[ ${next} ]** (Streak ${st}/4)`, { inline_keyboard: [[btn("🔄 Try Again", "g_hl:restart:0:0", "danger")]] });
        } else if (st + 1 >= 4) {
          await awardWin(env, user, "High-Low Card");
          await editBoard(`🃏 **HIGH-LOW — CHAMPION!**\n🎉 **${user.first_name} reached 4/4 & Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Play Again", "g_hl:restart:0:0", "success")]] });
        } else {
          await editBoard(`🃏 **HIGH-LOW (${st+1}/4)**\n🎴 Card: **[ ${next} ]** — Higher or Lower?`, { inline_keyboard: [[btn("⬆️ Higher", `g_hl:H:${next}:${st+1}`, "success"), btn("⬇️ Lower", `g_hl:L:${next}:${st+1}`, "danger")]] });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // GAME 13: PENALTY SHOOTOUT (BEST OF 3)
      // ======================================================================
      if (data.startsWith("g_pen:")) {
        const dir = data.split(":")[1];
        if (!state || dir === "restart") {
          state = { striker: user, keeper: null, shot: null, goals: 0, saves: 0, kick: 1 };
          if (dir === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`⚽ **PENALTY SHOOTOUT (Best of 3)**\n👟 Striker: **${user.first_name}**  🆚  🧤 Keeper: *Waiting...*`, {
              inline_keyboard: [[btn("⬅️ Left", "g_pen:L", "primary"), btn("⬆️ Center", "g_pen:C", "success"), btn("➡️ Right", "g_pen:R", "danger")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (!state.shot) {
          if (!state.keeper || user.id === state.striker.id) {
            state.striker = user; state.shot = dir;
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`⚽ **PENALTY (Kick ${state.kick}/3)**\n👟 **${user.first_name}** shot locked! 🧤 Keeper, dive now:`, {
              inline_keyboard: [[btn("⬅️ Left", "g_pen:L", "primary"), btn("⬆️ Center", "g_pen:C", "success"), btn("➡️ Right", "g_pen:R", "danger")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "⚽ Locked!" });
            return new Response("OK");
          }
        }
        if (user.id === state.striker.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend is Keeper!" }); return new Response("OK"); }
        state.keeper = user;
        const saved = state.shot === dir;
        if (saved) state.saves++; else state.goals++;
        const hdr = `⚽ **KICK ${state.kick}/3** — ${saved ? "🧤 SAVED!" : "⚽ GOAL!"}\n📊 Goals **${state.goals}** - **${state.saves}** Saves\n\n`;
        if (state.goals >= 2 || state.saves >= 2) {
          const w = state.goals >= 2 ? state.striker : state.keeper;
          await awardWin(env, w, "Penalty Shootout");
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(hdr + `🎉 **${w.first_name} Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Rematch", "g_pen:restart", "success")]] });
        } else {
          state.shot = null; state.kick++;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(hdr + `🎯 Kick ${state.kick}/3 — Striker shoot:`, {
            inline_keyboard: [[btn("⬅️ Left", "g_pen:L", "primary"), btn("⬆️ Center", "g_pen:C", "success"), btn("➡️ Right", "g_pen:R", "danger")]]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // EXTRA GAMES 14-16: BOWLING, DARTS, BASKETBALL (3-ROUND SCORE CLASH)
      // ======================================================================
      if (data.startsWith("g_bowl:") || data.startsWith("g_dart:") || data.startsWith("g_bball:")) {
        const prefix = data.split(":")[0];
        const act = data.split(":")[1];
        const meta = {
          g_bowl: { title: "🎳 BOWLING CLASH", gName: "Bowling Clash", max: 10, unit: "Pins", btnTxt: "🎳 Bowl Ball!", st: "success" },
          g_dart: { title: "🎯 BULLSEYE DARTS", gName: "Bullseye Darts", max: 50, unit: "Pts", btnTxt: "🎯 Throw Dart!", st: "danger" },
          g_bball: { title: "🏀 BASKETBALL", gName: "Basketball Shootout", max: 3, unit: "Pts", btnTxt: "🏀 Shoot Hoop!", st: "primary" }
        }[prefix];

        if (!state || act === "restart") {
          state = { p1: user, p2: null, r1: null, tot1: 0, tot2: 0, round: 1 };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`${meta.title} (3 Rounds)**\n👤 P1: **${user.first_name}** (0)  🆚  👤 P2: *Waiting...* (0)`, { inline_keyboard: [[btn(meta.btnTxt, `${prefix}:go`, meta.st)]] });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const pts = prefix === "g_dart" ? [10, 20, 25, 30, 50][Math.floor(Math.random()*5)] : Math.floor(Math.random()*(meta.max+1));
        if (state.r1 === null) {
          if (!state.p2 || user.id === state.p1.id) {
            state.p1 = user; state.r1 = pts;
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`${meta.title} (R${state.round}/3)**\n• **${user.first_name}** scored **${pts} ${meta.unit}**! Waiting for opponent...`, { inline_keyboard: [[btn(meta.btnTxt, `${prefix}:go`, "primary")]] });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend's turn!" }); return new Response("OK"); }
        state.p2 = user; state.tot1 += state.r1; state.tot2 += pts;
        const hdr = `${meta.title} — R${state.round}/3**\n• **${state.p1.first_name}:** ${state.tot1} ${meta.unit} | **${state.p2.first_name}:** ${state.tot2} ${meta.unit}\n\n`;
        if (state.round >= 3) {
          let res = "🤝 **Tie!**";
          if (state.tot1 > state.tot2) { res = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, meta.gName); }
          else if (state.tot2 > state.tot1) { res = `🎉 **${state.p2.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p2, meta.gName); }
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(hdr + res, { inline_keyboard: [[btn("🔄 Play Again", `${prefix}:restart`, "success")]] });
        } else {
          state.r1 = null; state.round++;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(hdr + `👉 Round ${state.round}/3:`, { inline_keyboard: [[btn(meta.btnTxt, `${prefix}:go`, meta.st)]] });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // EXTRA GAME 17: LUCKY 777 SLOTS
      // ======================================================================
      if (data.startsWith("g_slot:")) {
        const syms = ["🍒", "🍋", "💎", "7️⃣", "🔔"];
        const r = [syms[Math.floor(Math.random()*5)], syms[Math.floor(Math.random()*5)], syms[Math.floor(Math.random()*5)]];
        const jack = r[0] === r[1] && r[1] === r[2];
        if (jack) await awardWin(env, user, "Lucky 777 Slots");
        await editBoard(`🎰 **LUCKY 777 SLOTS**\n👤 **${user.first_name}**\n\n**[ ${r[0]} | ${r[1]} | ${r[2]} ]**\n\n${jack ? `🎉 **JACKPOT! (+1 Pt)**` : "😢 No match — spin again!"}`, {
          inline_keyboard: [[btn("🎰 SPIN AGAIN!", "g_slot:spin", jack ? "success" : "primary")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // EXTRA GAME 18: WORD SCRAMBLE DUEL (60 WORDS — FIRST TO 3)
      // ======================================================================
      if (data.startsWith("g_word:")) {
        const [, chosen, ans, idxStr] = data.split(":");
        if (chosen === "restart") { const m = createGameMessage("word_pvp", user); await doCall(env, "/state/put", { key: stateKey, val: null }); await editBoard(m.text, m.reply_markup); await tg("answerCallbackQuery", { callback_query_id: call.id }); return new Response("OK"); }
        if (!state) state = { scores: {}, names: {}, used: [parseInt(idxStr || "0")], qNum: 1 };
        if (chosen !== ans) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "❌ Wrong word!" }); return new Response("OK"); }
        state.scores[user.id] = (state.scores[user.id] || 0) + 1;
        state.names[user.id] = user.first_name;
        const board = Object.entries(state.scores).map(([id, s]) => `• **${state.names[id]}:** ${s}/3`).join("\n");
        if (state.scores[user.id] >= 3) {
          await awardWin(env, user, "Word Scramble");
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(`🔤 **WORD SCRAMBLE — CHAMPION!**\n${board}\n\n🎉 **${user.first_name} Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Play Again", "g_word:restart:0:0", "success")]] });
        } else {
          state.qNum++;
          const nsc = getRandomScramble(state.used || []);
          state.used = [...(state.used || []), nsc.idx];
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(`🔤 **WORD SCRAMBLE (${state.qNum})**\n${board}\n\n💡 Hint: **${nsc.hint}**\n🔀 \`${nsc.scrambled}\``, {
            inline_keyboard: [nsc.opts.slice(0,2).map(o=>btn(o,`g_word:${o}:${nsc.a}:${nsc.idx}`,"primary")), nsc.opts.slice(2,4).map(o=>btn(o,`g_word:${o}:${nsc.a}:${nsc.idx}`,"success"))]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // EXTRA GAMES 19 & 23: DEFUSE BOMB & PIRATE CHEST HUNT
      // ======================================================================
      if (data.startsWith("g_bomb:") || data.startsWith("g_chest:")) {
        const isBomb = data.startsWith("g_bomb:");
        const prefix = isBomb ? "g_bomb" : "g_chest";
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { p1: user, target: Math.floor(Math.random()*3) };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(isBomb ? `🧨 **DEFUSE THE BOMB**\nCut a safe wire:` : `🏴‍☠️ **PIRATE CHEST HUNT**\nPick a chest:`, {
              inline_keyboard: isBomb
                ? [[btn("🔴 Red", "g_bomb:0", "danger"), btn("🔵 Blue", "g_bomb:1", "primary"), btn("🟢 Green", "g_bomb:2", "success")]]
                : [[btn("📦 Chest 1", "g_chest:0", "primary"), btn("📦 Chest 2", "g_chest:1", "success"), btn("📦 Chest 3", "g_chest:2", "danger")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const pick = parseInt(act);
        const hit = pick === state.target;
        const won = isBomb ? !hit : hit;
        if (won) await awardWin(env, user, isBomb ? "Defuse Bomb" : "Pirate Chest");
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(
          isBomb
            ? `🧨 **BOMB RESULT**\n${won ? `✅ **${user.first_name} cut the safe wire & Wins! (+1 Pt)**` : `💥 **KABOOM! ${user.first_name} cut the bomb wire!**`}`
            : `🏴‍☠️ **CHEST RESULT**\n${won ? `👑 **${user.first_name} found the Golden Crown! (+1 Pt)**` : `🕸️ **Empty chest! Better luck next time.**`}`,
          { inline_keyboard: [[btn("🔄 Play Again", `${prefix}:restart`, "success")]] }
        );
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // EXTRA GAME 20: KNIGHT DUEL (1v1 TACTICAL STANCE)
      // ======================================================================
      if (data.startsWith("g_knight:")) {
        const move = data.split(":")[1];
        if (!state || move === "restart") {
          state = { p1: user, m1: null };
          if (move === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`♞ **KNIGHT DUEL (1v1)**\nChoose stance:`, {
              inline_keyboard: [[btn("⚔️ Charge", "g_knight:ATK", "danger"), btn("🛡️ Shield", "g_knight:DEF", "primary"), btn("⚡ Feint", "g_knight:FNT", "success")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (!state.m1) {
          state.p1 = user; state.m1 = move;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(`♞ **KNIGHT DUEL**\n✅ **${user.first_name}** locked stance! Opponent choose:`, {
            inline_keyboard: [[btn("⚔️ Charge", "g_knight:ATK", "danger"), btn("🛡️ Shield", "g_knight:DEF", "primary"), btn("⚡ Feint", "g_knight:FNT", "success")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Locked!" });
          return new Response("OK");
        }
        if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend's turn!" }); return new Response("OK"); }
        let res = "🤝 **Clash Draw!**";
        if ((state.m1==="ATK"&&move==="FNT")||(state.m1==="DEF"&&move==="ATK")||(state.m1==="FNT"&&move==="DEF")) {
          res = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Knight Duel");
        } else if (state.m1 !== move) {
          res = `🎉 **${user.first_name} Wins! (+1 Pt)**`; await awardWin(env, user, "Knight Duel");
        }
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`♞ **KNIGHT DUEL — RESULT**\n• **${state.p1.first_name}:** ${state.m1} | **${user.first_name}:** ${move}\n\n${res}`, {
          inline_keyboard: [[btn("🔄 Rematch", "g_knight:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // EXTRA GAME 21: EMOJI MEMORY PAIRS (8 CARDS)
      // ======================================================================
      if (data.startsWith("g_mem:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          const deck = ["🍎","🍎","🚀","🚀","💎","💎","👑","👑"].sort(() => Math.random() - 0.5);
          state = { deck, matched: Array(8).fill(false), first: null, scores: {}, names: {} };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            const kb = [[0,1,2,3].map(i=>btn("❓",`g_mem:${i}`,"primary")), [4,5,6,7].map(i=>btn("❓",`g_mem:${i}`,"primary"))];
            await editBoard(`🧠 **EMOJI MEMORY PAIRS**\nFlip 2 cards to match:`, { inline_keyboard: kb });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const idx = parseInt(act);
        if (state.matched[idx] || state.first === idx) return new Response("OK");
        let note = "Pick a second card!";
        if (state.first === null) {
          state.first = idx;
        } else {
          const prev = state.first;
          state.first = null;
          if (state.deck[prev] === state.deck[idx]) {
            state.matched[prev] = true;
            state.matched[idx] = true;
            state.scores[user.id] = (state.scores[user.id] || 0) + 1;
            state.names[user.id] = user.first_name;
            note = `✅ **${user.first_name}** matched ${state.deck[idx]}!`;
          } else {
            note = `❌ Not a match (${state.deck[prev]} vs ${state.deck[idx]})!`;
          }
        }
        const allDone = state.matched.every(Boolean);
        if (allDone) {
          const topId = Object.entries(state.scores).sort((a,b)=>b[1]-a[1])[0]?.[0];
          if (topId) await awardWin(env, { id: parseInt(topId), first_name: state.names[topId] }, "Emoji Memory");
          note += `\n🎉 **Match Complete! (+1 Pt to Top Matcher)**`;
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        const buildRow = (indices) => indices.map(i => {
          const show = state.matched[i] || state.first === i;
          return btn(show ? state.deck[i] : "❓", allDone || state.matched[i] ? "noop" : `g_mem:${i}`, state.matched[i] ? "success" : "primary");
        });
        const kb = [buildRow([0,1,2,3]), buildRow([4,5,6,7])];
        if (allDone) kb.push([btn("🔄 Play Again", "g_mem:restart", "success")]);
        await editBoard(`🧠 **EMOJI MEMORY PAIRS**\n${note}`, { inline_keyboard: kb });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ======================================================================
      // EXTRA GAME 22: TUG OF WAR (1v1)
      // ======================================================================
      if (data.startsWith("g_tug:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { p1: user, p2: null, pos: 0 };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`🪢 **TUG OF WAR**\n👈 **${user.first_name}**  🆚  *Opponent* 👉\n\n⬅️⬅️⬅️🚩➡️➡️➡️`, { inline_keyboard: [[btn("💪 PULL ROPE!", "g_tug:pull", "danger")]] });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (user.id === state.p1.id) state.pos -= 1;
        else { state.p2 = user; state.pos += 1; }
        const p2Name = state.p2 ? state.p2.first_name : "Opponent";
        const idx = Math.max(0, Math.min(6, state.pos + 3));
        const rope = ["⬅️","⬅️","⬅️","➖","➡️","➡️","➡️"];
        rope[idx] = "🚩";
        if (state.pos <= -3 || state.pos >= 3) {
          const w = state.pos <= -3 ? state.p1 : state.p2;
          await awardWin(env, w, "Tug of War");
          await doCall(env, "/state/put", { key: stateKey, val: null });
          await editBoard(`🪢 **TUG OF WAR — OVER!**\n${rope.join("")}\n\n🎉 **${w.first_name} pulled the rope & Wins! (+1 Pt)**`, { inline_keyboard: [[btn("🔄 Rematch", "g_tug:restart", "success")]] });
        } else {
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(`🪢 **TUG OF WAR**\n👈 **${state.p1.first_name}**  🆚  **${p2Name}** 👉\n\n${rope.join("")}`, { inline_keyboard: [[btn("💪 PULL ROPE!", "g_tug:pull", "danger")]] });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }
    }

    return new Response("OK");
  }
};
