// ============================================================================
// AMANE ULTIMATE 13-GAME TELEGRAM INLINE & DM BOT (CLOUDFLARE WORKERS + DO)
// Owner: @amane_loyal_me | ID: 8145485145
// Full English UI, Dynamic Force-Join Channels, 2-Mode Truth or Dare (100+ Qs)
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
// 110+ TRUTH & DARE QUESTIONS BANK (ENGLISH)
// ============================================================================
const TRUTHS = [
  "Who is your current crush?",
  "What is the biggest lie you have ever told?",
  "Who do you text the most on Telegram?",
  "What is your most embarrassing childhood memory?",
  "Have you ever ghosted someone? Why?",
  "What is one secret you have never told your best friend?",
  "Who in this chat/group do you trust the most?",
  "What is the weirdest dream you have ever had?",
  "Have you ever stalked someone's profile for hours?",
  "What is your biggest fear in life?",
  "Have you ever cheated in an exam?",
  "What is the most childish thing you still do?",
  "Who was your very first crush?",
  "What is the worst gift you have ever received?",
  "Have you ever pretended to be sick to skip school or work?",
  "What is one habit you wish you could break?",
  "If you could erase one past mistake, what would it be?",
  "Have you ever read someone else's private messages?",
  "What is the most expensive thing you ever broke?",
  "Who is the last person you searched for on social media?",
  "Have you ever blamed someone else for something you did?",
  "What is your guilty pleasure song or movie?",
  "Have you ever fallen asleep during a call or class?",
  "What is the strangest food combination you secretly enjoy?",
  "Have you ever lied about your age?",
  "Who is the funniest person you know?",
  "What is one thing you are scared to try?",
  "Have you ever cried watching a movie? Which one?",
  "What is the longest you have gone without showering?",
  "Have you ever sent a screenshot to the wrong person?",
  "What is your biggest insecurity?",
  "If you could swap lives with anyone for a day, who would it be?",
  "Have you ever had a crush on a teacher or boss?",
  "What is the worst trouble you ever got into at home?",
  "Have you ever kept a secret that was hard to hold?",
  "What is your most used emoji right now?",
  "Have you ever laughed at a moment when you were supposed to be serious?",
  "What is one thing on your bucket list?",
  "Have you ever forgotten a close friend's birthday?",
  "What is the boldest thing you have ever done?",
  "Have you ever snooped through someone's phone?",
  "What is a rumor you heard about yourself that was true?",
  "Who do you call first when you are in trouble?",
  "What is the worst advice you ever gave someone?",
  "Have you ever faked liking a gift?",
  "What is your biggest pet peeve?",
  "Have you ever been caught talking to yourself?",
  "What is the most awkward date or hangout you ever had?",
  "If you won 1 Crore today, what is the first thing you would buy?",
  "What is one thing you would never do even for 10 Lakhs?",
  "Have you ever accidentally liked an old photo while stalking?",
  "Who is the most dramatic person you know?",
  "What is your worst habit when you are angry?",
  "Have you ever lied to get out of hanging out with friends?",
  "What is the most spontaneous thing you have ever done?"
];

const DARES = [
  "Send the 5th photo from your phone gallery right now!",
  "Type 'I surrender, you are the boss!' in this chat.",
  "Send a 5-second voice note singing your favorite song!",
  "Change your Telegram bio to 'I lost a Dare!' for 1 hour.",
  "Send the most embarrassing selfie you have on your phone.",
  "Text your best friend 'I have a huge secret to tell you' and screenshot the reply!",
  "Send a voice note doing your best evil villain laugh!",
  "Write a 4-line poem praising the other player right now.",
  "Use only emojis to reply for the next 3 minutes!",
  "Send a screenshot of your recent emoji keyboard.",
  "Say the alphabet backwards in a voice note!",
  "Send a random sticker and explain why it describes your life.",
  "Tell a genuinely bad joke and act like it is hilarious.",
  "Send a voice note speaking in a robot voice for 10 seconds.",
  "Compliment the opponent in 3 different ways right now.",
  "Share your current phone battery percentage and screen time!",
  "Send the last meme saved on your phone.",
  "Type a message with your eyes closed without fixing typos!",
  "Send a voice note imitating a famous movie dialogue.",
  "Confess your favorite snack and describe it dramatically.",
  "Drop a heart emoji on the opponent's last 3 messages.",
  "Send a photo of whatever is directly in front of you right now.",
  "Write 'I am a certified potato' 5 times in a row.",
  "Send a voice note whistling a tune!",
  "Share the last song you listened to.",
  "Pretend to be a news anchor and report what you ate today in a voice note.",
  "Send your funniest sticker right now.",
  "Call the opponent 'Your Majesty' for the rest of the game!",
  "Do 10 pushups right now and send a voice note out of breath!",
  "Type your full name using only your nose!",
  "Send a screenshot of your home screen wallpaper.",
  "Share the weirdest nickname anyone has ever called you.",
  "Send a voice note saying 'I love homework' with full enthusiasm.",
  "Make up a brand new word and define it in the chat.",
  "Send the 3rd video from your gallery (or a funny GIF)!",
  "Rate the opponent's profile picture out of 10 with honest commentary.",
  "Send a voice note meowing like a cat 3 times.",
  "Write a dramatic movie trailer intro about your day.",
  "Send a GIF that represents your current mood.",
  "Promise to treat the winner next time you meet!",
  "Send a voice note counting from 1 to 20 as fast as possible.",
  "Type a sentence without using the letter 'E'!",
  "Send a selfie making the funniest face possible.",
  "Share your most unpopular opinion in the chat.",
  "Send a voice note whispering a random secret.",
  "Change your profile name temporarily to 'Game Loser' for 10 minutes.",
  "Send a sticker that looks like the opponent.",
  "Describe your crush using only 3 emojis.",
  "Send a voice note cheering loudly like a stadium crowd!",
  "Let the opponent pick your next Telegram status message!",
  "Send the oldest photo you can find in your gallery.",
  "Write a fake apology letter for stealing someone's snacks.",
  "Send a voice note saying a tongue twister 3 times fast!",
  "Drop a funny pickup line in the chat right now.",
  "Admit defeat and crown the opponent as the Champion!"
];

// ============================================================================
// TELEGRAM API HELPERS & COLORFUL INLINE BUTTONS
// ============================================================================
function btn(text, data, style = null) {
  const b = { text, callback_data: data };
  // style removed for inline compatibility // "danger" (red) | "primary" (blue) | "success" (green)
  return b;
}

function urlBtn(text, url, style = "primary") {
  const b = { text, url };
  // style removed for inline compatibility
  return b;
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
// DURABLE OBJECT: USERS, RANKINGS, CHANNELS & MATCH STATES
// ============================================================================
export class GameHubDO {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const body = request.method === "POST" ? await request.json() : {};

    if (url.pathname === "/user/register") {
      let users = (await this.state.storage.get("users")) || {};
      const { id, name, username, started } = body;
      const existing = users[id] || { id, name, username: username || "", started: false, totalWins: 0, gameWins: {} };
      existing.name = name || existing.name;
      if (username !== undefined) existing.username = username;
      if (started) existing.started = true;
      users[id] = existing;
      await this.state.storage.put("users", users);
      return Response.json(existing);
    }

    if (url.pathname === "/user/get") {
      const users = (await this.state.storage.get("users")) || {};
      return Response.json(users[body.id] || null);
    }

    if (url.pathname === "/users/all") {
      const users = (await this.state.storage.get("users")) || {};
      return Response.json(Object.values(users));
    }

    if (url.pathname === "/user/win") {
      let users = (await this.state.storage.get("users")) || {};
      const { id, name, username, gameName } = body;
      const u = users[id] || { id, name, username: username || "", started: true, totalWins: 0, gameWins: {} };
      u.name = name || u.name;
      if (username) u.username = username;
      u.totalWins = (u.totalWins || 0) + 1;
      u.gameWins = u.gameWins || {};
      u.gameWins[gameName] = (u.gameWins[gameName] || 0) + 1;
      users[id] = u;
      await this.state.storage.put("users", users);
      return Response.json(u);
    }

    if (url.pathname === "/rankings") {
      const users = (await this.state.storage.get("users")) || {};
      const list = Object.values(users).filter(u => (u.totalWins || 0) > 0);
      list.sort((a, b) => b.totalWins - a.totalWins);
      return Response.json(list.slice(0, 15));
    }

    if (url.pathname === "/channels/get") {
      let channels = await this.state.storage.get("force_channels");
      if (!channels) {
        channels = DEFAULT_CHANNELS;
        await this.state.storage.put("force_channels", channels);
      }
      return Response.json(channels);
    }

    if (url.pathname === "/channels/add") {
      let channels = (await this.state.storage.get("force_channels")) || DEFAULT_CHANNELS;
      const exists = channels.some(c => c.username.toLowerCase() === body.username.toLowerCase());
      if (!exists) {
        channels.push({ username: body.username, url: body.url, title: body.title || body.username });
        await this.state.storage.put("force_channels", channels);
      }
      return Response.json({ ok: true, channels });
    }

    if (url.pathname === "/channels/remove") {
      let channels = (await this.state.storage.get("force_channels")) || DEFAULT_CHANNELS;
      channels = channels.filter(c => c.username.toLowerCase() !== body.username.toLowerCase());
      await this.state.storage.put("force_channels", channels);
      return Response.json({ ok: true, channels });
    }

    if (url.pathname === "/state/get") {
      const val = await this.state.storage.get(body.key);
      return Response.json({ val: val || null });
    }
    if (url.pathname === "/state/put") {
      await this.state.storage.put(body.key, body.val);
      return Response.json({ ok: true });
    }

    return new Response("Not Found", { status: 404 });
  }
}

function getDO(env) {
  const id = env.GAME_HUB.idFromName("GLOBAL_AMANE_HUB");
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
// SMART FORCE-JOIN VERIFICATION (SHOWS ONLY UNJOINED CHANNELS)
// ============================================================================
async function verifyUserAccess(env, user) {
  if (user.id === OWNER_ID) return { ok: true, missing: [], started: true };

  const userData = await doCall(env, "/user/get", { id: user.id });
  const started = Boolean(userData && userData.started);
  const channels = await doCall(env, "/channels/get");

  const missing = [];
  for (const ch of channels) {
    try {
      const res = await tg("getChatMember", { chat_id: ch.username, user_id: user.id });
      const status = res?.result?.status;
      if (!res.ok || ["left", "kicked", "restricted"].includes(status)) {
        missing.push(ch);
      }
    } catch (e) {
      missing.push(ch);
    }
  }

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

// ============================================================================
// WIN HANDLER (+1 POINT IN DO & CONGRATULATIONS DM)
// ============================================================================
async function awardWin(env, user, gameTitle) {
  if (!user || !user.id) return;
  const updated = await doCall(env, "/user/win", {
    id: user.id,
    name: user.first_name,
    username: user.username || "",
    gameName: gameTitle
  });
  const tag = formatTag(user);
  await tg("sendMessage", {
    chat_id: user.id,
    text: `🎉 **CONGRATULATIONS ${tag}!** 🏆\n\n` +
          `You won the **${gameTitle}** match!\n` +
          `➕ **+1 Point** has been added to your account.\n` +
          `🏅 Total Points: **${updated.totalWins}**\n\n` +
          `🔥 Type \`@${BOT_USERNAME}\` in any DM or group to play more!`,
    parse_mode: "Markdown"
  });
}

// ============================================================================
// 13 MINI-GAMES CATALOG & INITIALIZERS (ALL ENGLISH)
// ============================================================================
const GAMES_LIST = [
  { id: "ttt_ai", title: "1️⃣ Tic-Tac-Toe (vs AI)", desc: "3x3 Classic XO vs Computer" },
  { id: "ttt_pvp", title: "2️⃣ Tic-Tac-Toe (1v1)", desc: "3x3 Friend vs Friend Duel" },
  { id: "tod_group", title: "3️⃣ Truth or Dare (Multiplayer)", desc: "1-Min Join Lobby + Round-by-Round Turns" },
  { id: "tod_bot", title: "4️⃣ Truth or Dare (vs Bot)", desc: "100+ Questions Auto-Mode with Bot" },
  { id: "rps_pvp", title: "5️⃣ Rock Paper Scissors (1v1)", desc: "Secret Move ✊✋✌️ Clash" },
  { id: "mines_pvp", title: "6️⃣ Diamond Mines 5x5 (1v1)", desc: "Find 💎 Avoid 💣 Bombs!" },
  { id: "c4_pvp", title: "7️⃣ Connect 4 (1v1)", desc: "🔴 vs 🟡 4-in-a-Row Grid" },
  { id: "guess_pvp", title: "8️⃣ Number Duel 1-50 (1v1)", desc: "Guess Closer to the Secret Number" },
  { id: "dice_pvp", title: "9️⃣ Lucky Dice Battle (1v1)", desc: "🎲 Roll & Beat Opponent Score" },
  { id: "math_pvp", title: "🔟 Fast Math Duel (1v1)", desc: "⚡ Solve the Equation First!" },
  { id: "flip_pvp", title: "1️⃣1️⃣ Coin Flip Clash (1v1)", desc: "🪙 Heads vs Tails Prediction" },
  { id: "hl_solo", title: "1️⃣2️⃣ High-Low Card (vs AI)", desc: "🃏 Predict Next Card Higher/Lower" },
  { id: "penalty_pvp", title: "1️⃣3️⃣ Penalty Shootout (1v1)", desc: "⚽ Striker vs Goalkeeper" }
];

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

function createGameMessage(gameId, user) {
  const uName = user.first_name;
  const uTag = formatTag(user);
  switch (gameId) {
    case "ttt_ai":
      return {
        text: `🎮 **TIC-TAC-TOE (vs AI)**\n❌ **${uName}**  🆚  ⭕ **AI Bot**\n\n👉 Your turn! Tap a box below:`,
        reply_markup: tttKb(Array(9).fill(" "), "g_ttt_ai")
      };
    case "ttt_pvp":
      return {
        text: `🎮 **TIC-TAC-TOE (1 vs 1)**\n❌ P1: **${uName}**\n⭕ P2: *Waiting for opponent...*\n\n👉 **${uName} (❌)**'s turn:`,
        reply_markup: tttKb(Array(9).fill(" "), "g_ttt_pvp")
      };
    case "tod_group":
      return {
        text: `🎡 **TRUTH OR DARE — MULTIPLAYER LOBBY**\n` +
              `⏱️ **Join Window:** 1 Minute (or Host can click Confirm)\n\n` +
              `👥 **Joined Players (1):**\n1. ${uTag}\n\n` +
              `👇 Click **Join Game** below to enter the round!`,
        reply_markup: {
          inline_keyboard: [
            [btn("🙋‍♂️ Join Game", "g_todm:join", "primary")],
            [btn("✅ Confirm & Start Round", "g_todm:confirm", "success")]
          ]
        }
      };
    case "tod_bot":
      return {
        text: `🤖 **TRUTH OR DARE — VS BOT (100+ QUESTIONS)**\n` +
              `👤 Player: **${uTag}**  🆚  🤖 **Bot**\n\n` +
              `👇 Choose **Truth**, **Dare**, or let the Bot pick randomly:`,
        reply_markup: {
          inline_keyboard: [
            [btn("🔥 Truth", "g_todb:truth", "primary"), btn("⚡ Dare", "g_todb:dare", "danger")],
            [btn("🎲 Random (Bot Picks)", "g_todb:rand", "success")]
          ]
        }
      };
    case "rps_pvp":
      return {
        text: `✊✋✌️ **ROCK PAPER SCISSORS (1v1)**\n👤 P1: **${uName}** (⏳ Choosing...)\n👤 P2: *Waiting...*\n\n🔒 Secret Move — choose your weapon below:`,
        reply_markup: {
          inline_keyboard: [[
            btn("✊ Rock", "g_rps:R", "primary"),
            btn("✋ Paper", "g_rps:P", "success"),
            btn("✌️ Scissors", "g_rps:S", "danger")
          ]]
        }
      };
    case "mines_pvp": {
      const rows = [];
      for (let r=0; r<5; r++) {
        const row = [];
        for (let c=0; c<5; c++) row.push(btn("🟦", `g_mines:${r*5+c}`, "primary"));
        rows.push(row);
      }
      return {
        text: `💣 **DIAMOND MINES 5x5 (1v1)**\n💎 P1: **${uName}** (0 💎)\n💎 P2: *Waiting...* (0 💎)\n\n👉 **${uName}** open a tile (3 💎 & 3 💣 hidden!):`,
        reply_markup: { inline_keyboard: rows }
      };
    }
    case "c4_pvp": {
      const grid = Array(30).fill("⚪");
      const kb = [[0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary"))];
      for (let r=0; r<5; r++) kb.push(grid.slice(r*6, (r+1)*6).map(cell => btn(cell, "noop")));
      return {
        text: `🔴🟡 **CONNECT 4 (1v1)**\n🔴 P1: **${uName}**\n🟡 P2: *Waiting...*\n\n👉 **${uName} (🔴)** select a column:`,
        reply_markup: { inline_keyboard: kb }
      };
    }
    case "guess_pvp": {
      const nums = [5, 12, 18, 25, 31, 37, 42, 49];
      return {
        text: `🔢 **NUMBER DUEL 1-50 (1v1)**\n👤 P1: **${uName}**\n👤 P2: *Waiting...*\n\n🎯 Who gets closer to the secret number? Pick one:`,
        reply_markup: {
          inline_keyboard: [
            nums.slice(0,4).map(n => btn(`${n}`, `g_guess:${n}`, "primary")),
            nums.slice(4,8).map(n => btn(`${n}`, `g_guess:${n}`, "success"))
          ]
        }
      };
    }
    case "dice_pvp":
      return {
        text: `🎲 **LUCKY DICE BATTLE (1v1)**\n👤 P1: **${uName}** (⏳)\n👤 P2: *Waiting...* (⏳)\n\n🎲 Tap below to roll your dice:`,
        reply_markup: { inline_keyboard: [[btn("🎲 Roll My Dice!", "g_dice:roll", "success")]] }
      };
    case "math_pvp": {
      const a = Math.floor(Math.random()*20)+10;
      const b = Math.floor(Math.random()*15)+5;
      const ans = a + b;
      const opts = [ans, ans+3, ans-2, ans+5].sort(() => Math.random()-0.5);
      return {
        text: `⚡ **FAST MATH DUEL (1v1)**\n🏆 First player to tap the right answer wins!\n\n❓ Solve: **${a} + ${b} = ?**`,
        reply_markup: { inline_keyboard: [opts.map(o => btn(`${o}`, `g_math:${o}:${ans}`, "primary"))] }
      };
    }
    case "flip_pvp":
      return {
        text: `🪙 **COIN FLIP CLASH (1v1)**\n👤 P1: **${uName}**\n👤 P2: *Waiting...*\n\n🪙 Heads or Tails? Make your call:`,
        reply_markup: {
          inline_keyboard: [[btn("👑 Heads", "g_flip:HEADS", "success"), btn("🦅 Tails", "g_flip:TAILS", "danger")]]
        }
      };
    case "hl_solo": {
      const card = Math.floor(Math.random()*11)+2;
      return {
        text: `🃏 **HIGH-LOW CARD (vs AI)**\n👤 Player: **${uName}** | Streak: **0/3**\n\n🎴 Current Card: **[ ${card} ]**\nWill the next card be Higher or Lower?`,
        reply_markup: {
          inline_keyboard: [[btn("⬆️ Higher", `g_hl:H:${card}:0`, "success"), btn("⬇️ Lower", `g_hl:L:${card}:0`, "danger")]]
        }
      };
    }
    case "penalty_pvp":
      return {
        text: `⚽ **PENALTY SHOOTOUT (1v1)**\n👟 Striker: **${uName}**\n🧤 Keeper: *Waiting...*\n\n🎯 Striker, choose where to shoot:`,
        reply_markup: {
          inline_keyboard: [[btn("⬅️ Left", "g_pen:L", "primary"), btn("⬆️ Center", "g_pen:C", "success"), btn("➡️ Right", "g_pen:R", "danger")]]
        }
      };
    default:
      return createGameMessage("ttt_pvp", user);
  }
}

function buildMainMenu(isOwner) {
  const rows = [
    [btn("🎮 Open All 13 Games (Inline)", "open_games_help", "success")],
    [btn("🏆 Top Ranking Leaderboard", "show_rankings", "primary")],
    [btn("👑 Owner & Bot Info", "show_owner_info", "danger")]
  ];
  if (isOwner) {
    rows.push([
      btn("➕ Add Channel", "owner_add_ch", "success"),
      btn("🗑️ Remove Channel", "owner_rem_ch", "danger")
    ]);
    rows.push([
      btn("📣 Broadcast", "owner_bc_start", "primary"),
      btn("📊 User Stats", "owner_stats", "primary")
    ]);
  }
  return { inline_keyboard: rows };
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
      return new Response("Amane 13-Game Hub Worker Active!");
    }

    const update = await request.json();

    // ========================================================================
    // 1. MESSAGE HANDLER (/start, /help, Owner Add Channel & Broadcast)
    // ========================================================================
    if (update.message) {
      const msg = update.message;
      const chatId = msg.chat.id;
      const user = msg.from;
      const text = (msg.text || "").trim();

      await doCall(env, "/user/register", {
        id: user.id,
        name: user.first_name,
        username: user.username || "",
        started: msg.chat.type === "private"
      });

      // OWNER INPUT HANDLER (Add Channel Link OR Broadcast)
      if (user.id === OWNER_ID && msg.chat.type === "private") {
        const ownerAction = (await doCall(env, "/state/get", { key: "owner_action" })).val;

        if (ownerAction === "ADD_CHANNEL") {
          if (text === "/cancel") {
            await doCall(env, "/state/put", { key: "owner_action", val: null });
            await tg("sendMessage", { chat_id: chatId, text: "❌ Add channel cancelled." });
            return new Response("OK");
          }
          let raw = text.replace("https://t.me/", "").replace("http://t.me/", "").replace("t.me/", "").split("/")[0].split("?")[0].trim();
          if (!raw.startsWith("@")) raw = `@${raw}`;
          const chUrl = `https://t.me/${raw.replace("@", "")}`;

          const check = await tg("getChat", { chat_id: raw });
          if (!check.ok) {
            await tg("sendMessage", {
              chat_id: chatId,
              text: `⚠️ **Channel not found or Bot is not Admin!**\nPlease make @${BOT_USERNAME} an **Admin** in \`${raw}\` first, then send the link again (or type \`/cancel\`):`,
              parse_mode: "Markdown"
            });
            return new Response("OK");
          }

          await doCall(env, "/channels/add", {
            username: raw,
            url: chUrl,
            title: check.result.title || raw
          });
          await doCall(env, "/state/put", { key: "owner_action", val: null });

          await tg("sendMessage", {
            chat_id: chatId,
            text: `✅ **Channel Auto-Added to Force Join!**\n\n📢 **Name:** ${check.result.title || raw}\n🔗 **Username:** ${raw}\n\nNew users must now join this channel to unlock games.`,
            parse_mode: "Markdown",
            reply_markup: buildMainMenu(true)
          });
          return new Response("OK");
        }

        if (ownerAction === "BROADCAST") {
          if (text === "/cancel") {
            await doCall(env, "/state/put", { key: "owner_action", val: null });
            await tg("sendMessage", { chat_id: chatId, text: "❌ Broadcast cancelled." });
            return new Response("OK");
          }
          await doCall(env, "/state/put", { key: "owner_action", val: null });
          const allUsers = await doCall(env, "/users/all");
          let sent = 0;
          for (const u of allUsers) {
            if (u.started) {
              const r = await tg("copyMessage", {
                chat_id: u.id,
                from_chat_id: chatId,
                message_id: msg.message_id
              });
              if (r.ok) sent++;
            }
          }
          await tg("sendMessage", {
            chat_id: chatId,
            text: `✅ **Broadcast Complete!**\n📨 Delivered to **${sent}** users.`,
            parse_mode: "Markdown"
          });
          return new Response("OK");
        }
      }

      // SMART FORCE-JOIN CHECK
      const access = await verifyUserAccess(env, user);
      if (!access.ok) {
        const missingList = access.missing.map(c => `• ${c.username}`).join("\n");
        await tg("sendMessage", {
          chat_id: chatId,
          text: `🔒 **ACCESS LOCKED — FORCE JOIN REQUIRED!**\n\n` +
                `To play all 13 games in DMs or Groups, please join the remaining channel(s) below:\n${missingList}\n\n` +
                `*(Channels you have already joined are hidden automatically)*`,
          parse_mode: "Markdown",
          reply_markup: buildDynamicForceJoinKeyboard(access)
        });
        return new Response("OK");
      }

      // /start or /help
      if (text.startsWith("/start") || text.startsWith("/help")) {
        const isOwner = user.id === OWNER_ID;
        await tg("sendMessage", {
          chat_id: chatId,
          text: `🎮 **WELCOME TO AMANE GAME HUB (13 GAMES)**\n` +
                `━━━━━━━━━━━━━━━━━━\n` +
                `Open any friend's DM or Group and type:\n` +
                `• \`@amane_ai\`\n• \`@amane\`\n• \`@game\`\n• \`@amane_loyal_me\`\n\n` +
                `*(Do not hit Send — tap the Help, Top Ranking, or Game popup card that appears above your keyboard!)*\n\n` +
                `🏆 Win any match to earn **+1 Point**!`,
          parse_mode: "Markdown",
          reply_markup: buildMainMenu(isOwner)
        });
        return new Response("OK");
      }
    }

    // ========================================================================
    // 2. INLINE QUERY HANDLER
    // ========================================================================
    if (update.inline_query) {
      const iq = update.inline_query;
      const user = iq.from;
      const q = iq.query.trim().toLowerCase();

      const access = await verifyUserAccess(env, user);
      if (!access.ok) {
        const missingNames = access.missing.map(c => c.username).join(", ");
        await tg("answerInlineQuery", {
          inline_query_id: iq.id,
          results: [{
            type: "article",
            id: "locked",
            title: "🔒 Bot Start + Force Join Required!",
            description: !access.started ? "Start @amane_ai_bot first!" : `Remaining to join: ${missingNames}`,
            input_message_content: {
              message_text: `🔒 **Unlock All 13 Games:**\nStart the bot first and join the remaining channel(s) below:`,
              parse_mode: "Markdown"
            },
            reply_markup: buildDynamicForceJoinKeyboard(access)
          }],
          cache_time: 0
        });
        return new Response("OK");
      }

      const channels = await doCall(env, "/channels/get");
      const chNames = channels.map(c => c.username).join(" | ");
      const results = [];

      // Card 1: Help Menu (Shows Owner @amane_loyal_me)
      results.push({
        type: "article",
        id: "menu_help",
        title: "📘 HELP MENU & OWNER INFO",
        description: "Tap to view all 13 games, rules & Owner info",
        input_message_content: {
          message_text: `📘 **AMANE GAME HUB — HELP MENU**\n` +
                        `━━━━━━━━━━━━━━━━━━\n` +
                        `👑 **Owner:** ${OWNER_USERNAME}\n` +
                        `📢 **Channels:** ${chNames}\n\n` +
                        `🎮 **Available 13 Games:**\n` +
                        GAMES_LIST.map(g => `• ${g.title}`).join("\n") +
                        `\n\n🏆 Win any match to earn **+1 Point**!`,
          parse_mode: "Markdown"
        },
        reply_markup: {
          inline_keyboard: [
            [btn("🎮 Select Any Game (13 Games)", "open_games_help", "success")],
            [btn("🏆 Top Ranking", "show_rankings", "primary"), btn("👑 Owner: @amane_loyal_me", "show_owner_info", "danger")]
          ]
        }
      });

      // Card 2: Top Ranking Leaderboard
      const topUsers = await doCall(env, "/rankings");
      const rankText = topUsers.length
        ? topUsers.map((u, idx) => {
            const medal = idx === 0 ? "🥇" : (idx === 1 ? "🥈" : (idx === 2 ? "🥉" : `#${idx+1}`));
            const uname = u.username ? `@${u.username}` : u.name;
            const favGame = u.gameWins ? Object.entries(u.gameWins).sort((a,b)=>b[1]-a[1])[0]?.[0] || "Multi-Game" : "Multi-Game";
            return `${medal} **${uname}** — **${u.totalWins} Pts** _(${favGame})_`;
          }).join("\n")
        : "No winners yet! Win your first match to claim #1!";

      results.push({
        type: "article",
        id: "menu_rank",
        title: "🏆 TOP RANKING LEADERBOARD",
        description: "View top players, points & best games!",
        input_message_content: {
          message_text: `🏆 **TOP RANKING LEADERBOARD**\n━━━━━━━━━━━━━━━━━━\n${rankText}\n\n👑 Owner: ${OWNER_USERNAME}`,
          parse_mode: "Markdown"
        },
        reply_markup: {
          inline_keyboard: [[btn("🔄 Refresh Ranking", "show_rankings", "primary")]]
        }
      });

      // Cards 3..15: All 13 Games (Clean UI, no owner shown during gameplay)
      const filteredGames = q
        ? GAMES_LIST.filter(g => g.title.toLowerCase().includes(q) || g.id.includes(q))
        : GAMES_LIST;

      for (const g of (filteredGames.length ? filteredGames : GAMES_LIST)) {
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
          reply_markup: msgData.reply_markup
        });
      }

      await tg("answerInlineQuery", {
        inline_query_id: iq.id,
        results: results.slice(0, 15),
        cache_time: 0,
        switch_pm_text: "📘 Help & Open All 13 Games Menu",
        switch_pm_parameter: "help"
      });
      return new Response("OK");
    }

    // ========================================================================
    // 3. CALLBACK QUERY HANDLER
    // ========================================================================
    if (update.callback_query) {
      const call = update.callback_query;
      const user = call.from;
      const data = call.data;

      if (data === "noop") {
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // Verify Access Button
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
        await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ Verified! All 13 games unlocked!" });
        if (call.message) {
          await tg("editMessageText", {
            chat_id: call.message.chat.id,
            message_id: call.message.message_id,
            text: `✅ **ACCESS UNLOCKED!**\n\nNow open any friend's DM and type \`@${BOT_USERNAME}\` to play all 13 games!`,
            parse_mode: "Markdown",
            reply_markup: buildMainMenu(user.id === OWNER_ID)
          });
        }
        return new Response("OK");
      }

      // Enforce Smart Force Join on Every Click
      const access = await verifyUserAccess(env, user);
      if (!access.ok) {
        const leftNames = access.missing.map(c => c.username).join(", ");
        await tg("answerCallbackQuery", {
          callback_query_id: call.id,
          text: !access.started ? `🔒 Start @${BOT_USERNAME} first!` : `🔒 Please join: ${leftNames}`,
          show_alert: true
        });
        return new Response("OK");
      }

      // OWNER: Add Channel Prompt
      if (data === "owner_add_ch" && user.id === OWNER_ID) {
        await doCall(env, "/state/put", { key: "owner_action", val: "ADD_CHANNEL" });
        await tg("sendMessage", {
          chat_id: call.message.chat.id,
          text: "➕ **ADD FORCE-JOIN CHANNEL**\n\nSend the channel link (`https://t.me/channel`) or `@username` (make sure the bot is Admin there first).\nType `/cancel` to abort:",
          parse_mode: "Markdown"
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // OWNER: Remove Channel List
      if (data === "owner_rem_ch" && user.id === OWNER_ID) {
        const channels = await doCall(env, "/channels/get");
        const rows = channels.map(c => [btn(`🗑️ Remove ${c.username}`, `del_ch:${c.username}`, "danger")]);
        rows.push([btn("🔙 Back", "back_main_menu", "primary")]);
        await tg("editMessageText", {
          chat_id: call.message.chat.id,
          message_id: call.message.message_id,
          text: "🗑️ **MANAGE FORCE-JOIN CHANNELS**\n\nTap a channel below to remove it:",
          parse_mode: "Markdown",
          reply_markup: { inline_keyboard: rows }
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data.startsWith("del_ch:") && user.id === OWNER_ID) {
        const chUser = data.split(":")[1];
        const res = await doCall(env, "/channels/remove", { username: chUser });
        await tg("answerCallbackQuery", { callback_query_id: call.id, text: `✅ ${chUser} removed!` });
        const rows = res.channels.map(c => [btn(`🗑️ Remove ${c.username}`, `del_ch:${c.username}`, "danger")]);
        rows.push([btn("🔙 Back", "back_main_menu", "primary")]);
        await tg("editMessageReplyMarkup", {
          chat_id: call.message.chat.id,
          message_id: call.message.message_id,
          reply_markup: { inline_keyboard: rows }
        });
        return new Response("OK");
      }

      if (data === "back_main_menu") {
        await tg("editMessageText", {
          chat_id: call.message.chat.id,
          message_id: call.message.message_id,
          text: `🎮 **AMANE GAME HUB (13 GAMES)**\n👑 Owner: ${OWNER_USERNAME}`,
          parse_mode: "Markdown",
          reply_markup: buildMainMenu(user.id === OWNER_ID)
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // Menu Buttons: Open 13 Games List
      if (data === "open_games_help") {
        const kb = [];
        for (let i = 0; i < GAMES_LIST.length; i += 2) {
          const row = [btn(GAMES_LIST[i].title, `launch:${GAMES_LIST[i].id}`, i % 4 === 0 ? "primary" : "success")];
          if (GAMES_LIST[i+1]) {
            row.push(btn(GAMES_LIST[i+1].title, `launch:${GAMES_LIST[i+1].id}`, "danger"));
          }
          kb.push(row);
        }
        const payload = {
          text: `🎮 **SELECT A GAME TO START**\n👑 Owner: ${OWNER_USERNAME}\n\nTap any game below to start playing right here:`,
          parse_mode: "Markdown",
          reply_markup: { inline_keyboard: kb }
        };
        if (call.inline_message_id) {
          await tg("editMessageText", { inline_message_id: call.inline_message_id, ...payload });
        } else {
          await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, ...payload });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data.startsWith("launch:")) {
        const gid = data.split(":")[1];
        const msgData = createGameMessage(gid, user);
        if (call.inline_message_id) {
          await tg("editMessageText", { inline_message_id: call.inline_message_id, ...msgData, parse_mode: "Markdown" });
        } else {
          await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, ...msgData, parse_mode: "Markdown" });
        }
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
          reply_markup: {
            inline_keyboard: [
              [btn("🔄 Refresh", "show_rankings", "primary"), btn("🎮 Play Games", "open_games_help", "success")]
            ]
          }
        };
        if (call.inline_message_id) {
          await tg("editMessageText", { inline_message_id: call.inline_message_id, ...payload });
        } else {
          await tg("editMessageText", { chat_id: call.message.chat.id, message_id: call.message.message_id, ...payload });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data === "show_owner_info") {
        await tg("answerCallbackQuery", {
          callback_query_id: call.id,
          text: `👑 Owner: ${OWNER_USERNAME}\n📢 Channel: @amane_friends`,
          show_alert: true
        });
        return new Response("OK");
      }

      if (data === "owner_bc_start" && user.id === OWNER_ID) {
        await doCall(env, "/state/put", { key: "owner_action", val: "BROADCAST" });
        await tg("sendMessage", {
          chat_id: call.message.chat.id,
          text: "📣 **OWNER BROADCAST MODE**\n\nSend any **Text, Photo, Video, Voice, or Sticker** now—it will be delivered to all active bot users!\nType `/cancel` to abort.",
          parse_mode: "Markdown"
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      if (data === "owner_stats" && user.id === OWNER_ID) {
        const allUsers = await doCall(env, "/users/all");
        const startedCount = allUsers.filter(u => u.started).length;
        await tg("answerCallbackQuery", {
          callback_query_id: call.id,
          text: `📊 Total Users: ${allUsers.length} | Active DM Users: ${startedCount}`,
          show_alert: true
        });
        return new Response("OK");
      }

      // ======================================================================
      // GAMEPLAY ENGINE (ALL 13 GAMES IN ENGLISH)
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

      // ----------------------------------------------------------------------
      // GAME 3: TRUTH OR DARE — MULTIPLAYER LOBBY (1 MIN TIMER / CONFIRM + TURNS)
      // ----------------------------------------------------------------------
      if (data.startsWith("g_todm:")) {
        const act = data.split(":")[1];

        // Initialize Lobby if first interaction
        if (!state || act === "restart") {
          state = {
            hostId: user.id,
            players: [{ id: user.id, first_name: user.first_name, username: user.username || "" }],
            startedAt: Date.now(),
            phase: "LOBBY",
            round: 1,
            turnIdx: 0,
            currentChoice: null
          };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            const pList = state.players.map((p, i) => `${i+1}. ${formatTag(p)}`).join("\n");
            await editBoard(
              `🎡 **TRUTH OR DARE — MULTIPLAYER LOBBY**\n⏱️ **Join Window:** 1 Minute (or Host can click Confirm)\n\n👥 **Joined Players (1):**\n${pList}\n\n👇 Click **Join Game** below to enter!`,
              { inline_keyboard: [[btn("🙋‍♂️ Join Game", "g_todm:join", "primary")], [btn("✅ Confirm & Start Round", "g_todm:confirm", "success")]] }
            );
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "New lobby created!" });
            return new Response("OK");
          }
        }

        const elapsedSec = Math.floor((Date.now() - state.startedAt) / 1000);
        const timeLeft = Math.max(0, 60 - elapsedSec);

        // Player clicks Join
        if (act === "join") {
          if (state.phase !== "LOBBY") {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Game has already started!", show_alert: true });
            return new Response("OK");
          }
          if (timeLeft === 0) {
            state.phase = "PLAYING";
          } else {
            const already = state.players.some(p => p.id === user.id);
            if (already) {
              await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ You are already in the lobby!" });
              return new Response("OK");
            }
            state.players.push({ id: user.id, first_name: user.first_name, username: user.username || "" });
            await doCall(env, "/state/put", { key: stateKey, val: state });

            const pList = state.players.map((p, i) => `${i+1}. ${formatTag(p)}`).join("\n");
            await editBoard(
              `🎡 **TRUTH OR DARE — MULTIPLAYER LOBBY**\n` +
              `⏱️ **Time Remaining:** ${timeLeft}s (or click Confirm)\n\n` +
              `👥 **Joined Players (${state.players.length}):**\n${pList}\n\n` +
              `👇 Click **Join Game** to enter before timer ends!`,
              {
                inline_keyboard: [
                  [btn("🙋‍♂️ Join Game", "g_todm:join", "primary")],
                  [btn("✅ Confirm & Start Round", "g_todm:confirm", "success")]
                ]
              }
            );
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "🎉 Joined! Waiting for round start..." });
            return new Response("OK");
          }
        }

        // Host clicks Confirm OR 1-Minute Timer Expired
        if (act === "confirm" || state.phase === "PLAYING") {
          if (act === "confirm" && user.id !== state.hostId && timeLeft > 0) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: `Only the host can confirm early (${timeLeft}s left)!`, show_alert: true });
            return new Response("OK");
          }
          state.phase = "PLAYING";
          state.turnIdx = 0;
          state.round = 1;
          await doCall(env, "/state/put", { key: stateKey, val: state });

          const curPlayer = state.players[0];
          const pTag = formatTag(curPlayer);
          await editBoard(
            `🎡 **TRUTH OR DARE — ROUND ${state.round}**\n` +
            `👥 Players: ${state.players.map(formatTag).join(", ")}\n\n` +
            `🎯 **Current Turn:** ${pTag}\n` +
            `❓ Hey **${pTag}**, what do you choose — **Truth** or **Dare**?`,
            {
              inline_keyboard: [
                [btn("🔥 Truth", "g_todm:pick_T", "primary"), btn("⚡ Dare", "g_todm:pick_D", "danger")],
                [btn("⏭️ Skip Turn", "g_todm:next", "success")]
              ]
            }
          );
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Round 1 Started!" });
          return new Response("OK");
        }

        // Player Picks Truth or Dare
        if (act === "pick_T" || act === "pick_D") {
          const curPlayer = state.players[state.turnIdx];
          if (user.id !== curPlayer.id) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: `It is ${formatTag(curPlayer)}'s turn!`, show_alert: true });
            return new Response("OK");
          }
          const isTruth = act === "pick_T";
          const qText = isTruth
            ? TRUTHS[Math.floor(Math.random() * TRUTHS.length)]
            : DARES[Math.floor(Math.random() * DARES.length)];
          const typeLabel = isTruth ? "🔥 TRUTH" : "⚡ DARE";
          const pTag = formatTag(curPlayer);

          await editBoard(
            `🎡 **TRUTH OR DARE — ROUND ${state.round}**\n` +
            `👤 **Player:** ${pTag}\n` +
            `📌 **Selected:** ${typeLabel}\n\n` +
            `💬 **Question for ${pTag}:**\n_"${qText}"_\n\n` +
            `👇 Complete it to earn **+1 Point**, then pass to the next player!`,
            {
              inline_keyboard: [
                [btn("✅ Completed (+1 Pt & Next Turn)", "g_todm:done", "success")],
                [btn("🔄 Change Question", isTruth ? "g_todm:pick_T" : "g_todm:pick_D", "primary"), btn("⏭️ Skip", "g_todm:next", "danger")]
              ]
            }
          );
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }

        // Completed (+1 Point) or Next Turn
        if (act === "done" || act === "next") {
          const curPlayer = state.players[state.turnIdx];
          if (user.id !== curPlayer.id) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: `Only ${formatTag(curPlayer)} can confirm their turn!`, show_alert: true });
            return new Response("OK");
          }
          if (act === "done") {
            await awardWin(env, curPlayer, "Truth or Dare Multiplayer");
          }
          state.turnIdx = (state.turnIdx + 1) % state.players.length;
          if (state.turnIdx === 0) state.round += 1;
          await doCall(env, "/state/put", { key: stateKey, val: state });

          const nextPlayer = state.players[state.turnIdx];
          const nextTag = formatTag(nextPlayer);
          await editBoard(
            `🎡 **TRUTH OR DARE — ROUND ${state.round}**\n` +
            `${act === "done" ? `✅ **${formatTag(curPlayer)}** completed their task (+1 Pt)!\n\n` : ""}` +
            `🎯 **Next Turn:** ${nextTag}\n` +
            `❓ **${nextTag}**, choose **Truth** or **Dare**:`,
            {
              inline_keyboard: [
                [btn("🔥 Truth", "g_todm:pick_T", "primary"), btn("⚡ Dare", "g_todm:pick_D", "danger")],
                [btn("🛑 End Game", "g_todm:restart", "success")]
              ]
            }
          );
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
      }

      // ----------------------------------------------------------------------
      // GAME 4: TRUTH OR DARE — VS BOT (AUTOMATIC 100+ QUESTIONS)
      // ----------------------------------------------------------------------
      if (data.startsWith("g_todb:")) {
        const act = data.split(":")[1];
        const uTag = formatTag(user);

        if (act === "done") {
          await awardWin(env, user, "Truth or Dare vs Bot");
          const botAutoType = Math.random() < 0.5 ? "🔥 TRUTH" : "⚡ DARE";
          const botQ = botAutoType.includes("TRUTH")
            ? TRUTHS[Math.floor(Math.random() * TRUTHS.length)]
            : DARES[Math.floor(Math.random() * DARES.length)];

          await editBoard(
            `🤖 **TRUTH OR DARE — VS BOT**\n` +
            `🎉 **${uTag}** earned **+1 Point**!\n\n` +
            `🤖 **Bot's Next Auto-Pick:** ${botAutoType}\n` +
            `💬 **${uTag}:** _"${botQ}"_`,
            {
              inline_keyboard: [
                [btn("✅ Done (+1 Pt)", "g_todb:done", "success")],
                [btn("🔥 Next Truth", "g_todb:truth", "primary"), btn("⚡ Next Dare", "g_todb:dare", "danger")]
              ]
            }
          );
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "+1 Point awarded!" });
          return new Response("OK");
        }

        const isTruth = act === "truth" || (act === "rand" && Math.random() < 0.5);
        const qText = isTruth
          ? TRUTHS[Math.floor(Math.random() * TRUTHS.length)]
          : DARES[Math.floor(Math.random() * DARES.length)];
        const label = isTruth ? "🔥 TRUTH" : "⚡ DARE";

        await editBoard(
          `🤖 **TRUTH OR DARE — VS BOT**\n` +
          `👤 **Player:** ${uTag} | **Mode:** ${label}\n\n` +
          `💬 **Bot asks ${uTag}:**\n_"${qText}"_`,
          {
            inline_keyboard: [
              [btn("✅ Completed (+1 Pt)", "g_todb:done", "success")],
              [btn("🔥 Truth", "g_todb:truth", "primary"), btn("⚡ Dare", "g_todb:dare", "danger"), btn("🎲 Auto", "g_todb:rand", "primary")]
            ]
          }
        );
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 1: TIC TAC TOE (VS AI)
      // ----------------------------------------------------------------------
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
        if (user.id !== state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "This is not your match!" });
          return new Response("OK");
        }
        const pos = parseInt(act);
        if (state.board[pos] !== " ") return new Response("OK");
        state.board[pos] = "X";
        let w = tttWinner(state.board);
        if (!w) {
          const ai = tttAiMove(state.board);
          if (ai !== null) state.board[ai] = "O";
          w = tttWinner(state.board);
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        let status = "👉 Your turn (❌):";
        if (w === "X") { status = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Tic-Tac-Toe AI"); }
        else if (w === "O") status = "🤖 **AI Bot Wins!**";
        else if (w === "DRAW") status = "🤝 **Match Draw!**";
        await editBoard(`🎮 **TIC-TAC-TOE (vs AI)**\n❌ **${state.p1.first_name}**  🆚  ⭕ **AI Bot**\n\n${status}`, tttKb(state.board, "g_ttt_ai", Boolean(w)));
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 2: TIC TAC TOE (1v1)
      // ----------------------------------------------------------------------
      if (data.startsWith("g_ttt_pvp:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { board: Array(9).fill(" "), p1: user, p2: null, turn: "X" };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            await editBoard(`🎮 **TIC-TAC-TOE (1 vs 1)**\n❌ P1: **${user.first_name}**\n⭕ P2: *Waiting...*\n\n👉 **${user.first_name} (❌)**'s turn:`, tttKb(state.board, "g_ttt_pvp"));
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === "O" && !state.p2) {
          if (user.id === state.p1.id) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Let your friend make the second move!", show_alert: true });
            return new Response("OK");
          }
          state.p2 = user;
        }
        if ((state.turn === "X" && user.id !== state.p1.id) || (state.turn === "O" && user.id !== state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "It is not your turn!" });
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
        else if (w === "DRAW") status = "🤝 **Match Draw!**";
        else {
          state.turn = state.turn === "X" ? "O" : "X";
          status = `👉 **${state.turn === "X" ? state.p1.first_name : p2Name}**'s turn:`;
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        await editBoard(`🎮 **TIC-TAC-TOE (1 vs 1)**\n❌ **${state.p1.first_name}**  🆚  ⭕ **${p2Name}**\n\n${status}`, tttKb(state.board, "g_ttt_pvp", Boolean(w)));
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 5: ROCK PAPER SCISSORS
      // ----------------------------------------------------------------------
      if (data.startsWith("g_rps:")) {
        const move = data.split(":")[1];
        if (!state || move === "restart") {
          state = { p1: user, m1: null, p2: null, m2: null };
          if (move === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`✊✋✌️ **ROCK PAPER SCISSORS (1v1)**\n👤 P1: **${user.first_name}**\n👤 P2: *Waiting...*\n\n🔒 Choose your secret move:`, {
              inline_keyboard: [[btn("✊ Rock", "g_rps:R", "primary"), btn("✋ Paper", "g_rps:P", "success"), btn("✌️ Scissors", "g_rps:S", "danger")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (!state.m1) {
          state.p1 = user;
          state.m1 = move;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(`✊✋✌️ **ROCK PAPER SCISSORS (1v1)**\n✅ **${user.first_name}** is Ready!\n⏳ Waiting for opponent's move...`, {
            inline_keyboard: [[btn("✊ Rock", "g_rps:R", "primary"), btn("✋ Paper", "g_rps:P", "success"), btn("✌️ Scissors", "g_rps:S", "danger")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ Your move is locked!" });
          return new Response("OK");
        }
        if (user.id === state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "You already picked! Let your friend choose.", show_alert: true });
          return new Response("OK");
        }
        state.p2 = user;
        state.m2 = move;
        const names = { R: "✊ Rock", P: "✋ Paper", S: "✌️ Scissors" };
        let resText = "🤝 **Match Draw!**";
        if ((state.m1 === "R" && state.m2 === "S") || (state.m1 === "P" && state.m2 === "R") || (state.m1 === "S" && state.m2 === "P")) {
          resText = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`;
          await awardWin(env, state.p1, "Rock Paper Scissors");
        } else if (state.m1 !== state.m2) {
          resText = `🎉 **${state.p2.first_name} Wins! (+1 Pt)**`;
          await awardWin(env, state.p2, "Rock Paper Scissors");
        }
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`✊✋✌️ **ROCK PAPER SCISSORS — RESULT**\n\n• **${state.p1.first_name}:** ${names[state.m1]}\n• **${state.p2.first_name}:** ${names[state.m2]}\n\n${resText}`, {
          inline_keyboard: [[btn("🔄 Play Again", "g_rps:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 6: DIAMOND MINES 5x5
      // ----------------------------------------------------------------------
      if (data.startsWith("g_mines:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          const items = Array(25).fill("⬜");
          let placed = 0;
          while (placed < 3) { const r = Math.floor(Math.random()*25); if (items[r]==="⬜") { items[r]="💎"; placed++; } }
          while (placed < 6) { const r = Math.floor(Math.random()*25); if (items[r]==="⬜") { items[r]="💣"; placed++; } }
          state = { items, opened: Array(25).fill(false), p1: user, p2: null, s1: 0, s2: 0, turn: 1 };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            const rows = [];
            for (let r=0; r<5; r++) rows.push([0,1,2,3,4].map(c => btn("🟦", `g_mines:${r*5+c}`, "primary")));
            await editBoard(`💣 **DIAMOND MINES 5x5 (1v1)**\n💎 P1: **${user.first_name}** (0)\n💎 P2: *Waiting...* (0)\n\n👉 **${user.first_name}** open a tile:`, { inline_keyboard: rows });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === 2 && !state.p2) {
          if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Let your friend open a tile!" }); return new Response("OK"); }
          state.p2 = user;
        }
        if ((state.turn === 1 && user.id !== state.p1.id) || (state.turn === 2 && user.id !== state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "It is not your turn!" });
          return new Response("OK");
        }
        const idx = parseInt(act);
        if (state.opened[idx]) return new Response("OK");
        state.opened[idx] = true;
        const found = state.items[idx];
        let over = false;
        let status = "";
        const p2Name = state.p2 ? state.p2.first_name : "Waiting...";

        if (found === "💣") {
          over = true;
          const winner = state.turn === 1 ? state.p2 : state.p1;
          status = `💥 **BOOM! You hit a Bomb!**\n🎉 **${winner ? winner.first_name : "Opponent"} Wins! (+1 Pt)**`;
          if (winner) await awardWin(env, winner, "Diamond Mines");
        } else {
          if (found === "💎") {
            if (state.turn === 1) state.s1++; else state.s2++;
          }
          if (state.s1 >= 2) { over = true; status = `🎉 **${state.p1.first_name} found 2 Diamonds & Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Diamond Mines"); }
          else if (state.s2 >= 2) { over = true; status = `🎉 **${state.p2.first_name} found 2 Diamonds & Wins! (+1 Pt)**`; await awardWin(env, state.p2, "Diamond Mines"); }
          else {
            state.turn = state.turn === 1 ? 2 : 1;
            status = `👉 **${state.turn === 1 ? state.p1.first_name : p2Name}**'s turn:`;
          }
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        const rows = [];
        for (let r=0; r<5; r++) {
          const row = [];
          for (let c=0; c<5; c++) {
            const k = r*5+c;
            const show = over || state.opened[k];
            const txt = show ? state.items[k] : "🟦";
            const st = show ? (state.items[k]==="💣" ? "danger" : (state.items[k]==="💎" ? "success" : null)) : "primary";
            row.push(btn(txt, over || state.opened[k] ? "noop" : `g_mines:${k}`, st));
          }
          rows.push(row);
        }
        if (over) rows.push([btn("🔄 Play Again", "g_mines:restart", "success")]);
        await editBoard(`💣 **DIAMOND MINES 5x5 (1v1)**\n💎 **${state.p1.first_name}:** ${state.s1}  |  💎 **${p2Name}:** ${state.s2}\n\n${status}`, { inline_keyboard: rows });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 7: CONNECT 4
      // ----------------------------------------------------------------------
      if (data.startsWith("g_c4:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { grid: Array(30).fill("⚪"), p1: user, p2: null, turn: "🔴" };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            const kb = [[0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary"))];
            for (let r=0; r<5; r++) kb.push(state.grid.slice(r*6,(r+1)*6).map(x => btn(x, "noop")));
            await editBoard(`🔴🟡 **CONNECT 4 (1v1)**\n🔴 **${user.first_name}**  🆚  🟡 *Waiting...*\n\n👉 **${user.first_name} (🔴)** select a column:`, { inline_keyboard: kb });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === "🟡" && !state.p2) {
          if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Let your friend take a turn!" }); return new Response("OK"); }
          state.p2 = user;
        }
        if ((state.turn === "🔴" && user.id !== state.p1.id) || (state.turn === "🟡" && user.id !== state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "It is not your turn!" });
          return new Response("OK");
        }
        const col = parseInt(act);
        let placedRow = -1;
        for (let r = 4; r >= 0; r--) {
          if (state.grid[r*6 + col] === "⚪") { state.grid[r*6 + col] = state.turn; placedRow = r; break; }
        }
        if (placedRow === -1) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "This column is full!" });
          return new Response("OK");
        }
        const checkC4 = (g, sym) => {
          for (let r=0; r<5; r++) for (let c=0; c<6; c++) {
            if (c<=2 && g[r*6+c]===sym && g[r*6+c+1]===sym && g[r*6+c+2]===sym && g[r*6+c+3]===sym) return true;
            if (r<=1 && g[r*6+c]===sym && g[(r+1)*6+c]===sym && g[(r+2)*6+c]===sym && g[(r+3)*6+c]===sym) return true;
            if (r<=1 && c<=2 && g[r*6+c]===sym && g[(r+1)*6+c+1]===sym && g[(r+2)*6+c+2]===sym && g[(r+3)*6+c+3]===sym) return true;
            if (r>=3 && c<=2 && g[r*6+c]===sym && g[(r-1)*6+c+1]===sym && g[(r-2)*6+c+2]===sym && g[(r-3)*6+c+3]===sym) return true;
          }
          return false;
        };
        const won = checkC4(state.grid, state.turn);
        const draw = !won && !state.grid.includes("⚪");
        const p2Name = state.p2 ? state.p2.first_name : "Waiting...";
        let status = "";
        if (won) {
          const winUser = state.turn === "🔴" ? state.p1 : state.p2;
          status = `🎉 **${winUser.first_name} (${state.turn}) Wins! (+1 Pt)**`;
          await awardWin(env, winUser, "Connect 4");
        } else if (draw) {
          status = "🤝 **Match Draw!**";
        } else {
          state.turn = state.turn === "🔴" ? "🟡" : "🔴";
          status = `👉 **${state.turn === "🔴" ? state.p1.first_name : p2Name} (${state.turn})**'s turn:`;
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        const kb = [];
        if (!won && !draw) kb.push([0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary")));
        for (let r=0; r<5; r++) kb.push(state.grid.slice(r*6,(r+1)*6).map(x => btn(x, "noop")));
        if (won || draw) kb.push([btn("🔄 Play Again", "g_c4:restart", "success")]);
        await editBoard(`🔴🟡 **CONNECT 4 (1v1)**\n🔴 **${state.p1.first_name}**  🆚  🟡 **${p2Name}**\n\n${status}`, { inline_keyboard: kb });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 8: NUMBER DUEL 1-50
      // ----------------------------------------------------------------------
      if (data.startsWith("g_guess:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { secret: Math.floor(Math.random()*50)+1, p1: user, g1: null };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            const nums = [5, 12, 18, 25, 31, 37, 42, 49];
            await editBoard(`🔢 **NUMBER DUEL 1-50 (1v1)**\n👤 P1: **${user.first_name}**\n👤 P2: *Waiting...*\n\n🎯 Pick a number:`, {
              inline_keyboard: [nums.slice(0,4).map(n => btn(`${n}`, `g_guess:${n}`, "primary")), nums.slice(4,8).map(n => btn(`${n}`, `g_guess:${n}`, "success"))]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const num = parseInt(act);
        if (!state.g1) {
          state.p1 = user;
          state.g1 = num;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: `✅ You picked ${num}! Waiting for opponent.` });
          return new Response("OK");
        }
        if (user.id === state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Let your friend pick a number!" });
          return new Response("OK");
        }
        const d1 = Math.abs(state.secret - state.g1);
        const d2 = Math.abs(state.secret - num);
        let res = "🤝 **Exact Tie!**";
        if (d1 < d2) { res = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Number Duel"); }
        else if (d2 < d1) { res = `🎉 **${user.first_name} Wins! (+1 Pt)**`; await awardWin(env, user, "Number Duel"); }
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`🔢 **NUMBER DUEL — RESULT**\n🎯 Secret Number: **${state.secret}**\n\n• **${state.p1.first_name}:** ${state.g1}\n• **${user.first_name}:** ${num}\n\n${res}`, {
          inline_keyboard: [[btn("🔄 Play Again", "g_guess:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 9: LUCKY DICE BATTLE
      // ----------------------------------------------------------------------
      if (data.startsWith("g_dice:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { p1: user, r1: null };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`🎲 **LUCKY DICE BATTLE (1v1)**\n👤 P1: **${user.first_name}**\n👤 P2: *Waiting...*\n\n🎲 Roll your dice:`, {
              inline_keyboard: [[btn("🎲 Roll My Dice!", "g_dice:roll", "success")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const roll = Math.floor(Math.random()*6)+1;
        if (!state.r1) {
          state.p1 = user;
          state.r1 = roll;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(`🎲 **LUCKY DICE BATTLE (1v1)**\n• **${user.first_name}** rolled: **${roll} 🎲**\n• Opponent: *Waiting for roll...*`, {
            inline_keyboard: [[btn("🎲 Roll Opponent Dice!", "g_dice:roll", "primary")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
        if (user.id === state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Let your friend roll!" });
          return new Response("OK");
        }
        let res = "🤝 **Draw! Same Roll!**";
        if (state.r1 > roll) { res = `🎉 **${state.p1.first_name} Wins! (+1 Pt)**`; await awardWin(env, state.p1, "Dice Battle"); }
        else if (roll > state.r1) { res = `🎉 **${user.first_name} Wins! (+1 Pt)**`; await awardWin(env, user, "Dice Battle"); }
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`🎲 **LUCKY DICE — RESULT**\n\n• **${state.p1.first_name}:** ${state.r1} 🎲\n• **${user.first_name}:** ${roll} 🎲\n\n${res}`, {
          inline_keyboard: [[btn("🔄 Roll Again", "g_dice:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 10: FAST MATH DUEL
      // ----------------------------------------------------------------------
      if (data.startsWith("g_math:")) {
        const [, chosen, ans] = data.split(":");
        if (chosen === "restart") {
          const m = createGameMessage("math_pvp", user);
          await editBoard(m.text, m.reply_markup);
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
        if (chosen === ans) {
          await awardWin(env, user, "Fast Math Duel");
          await editBoard(`⚡ **FAST MATH DUEL — SOLVED!**\n\n🎉 **${user.first_name}** answered **${ans}** first!\n➕ **+1 Point** added!`, {
            inline_keyboard: [[btn("🔄 Next Question", "g_math:restart:0", "success")]]
          });
        } else {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "❌ Wrong answer! Try again." });
          return new Response("OK");
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 11: COIN FLIP CLASH
      // ----------------------------------------------------------------------
      if (data.startsWith("g_flip:")) {
        const pick = data.split(":")[1];
        if (pick === "restart") {
          const m = createGameMessage("flip_pvp", user);
          await editBoard(m.text, m.reply_markup);
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
        const outcome = Math.random() < 0.5 ? "HEADS" : "TAILS";
        const won = pick === outcome;
        if (won) await awardWin(env, user, "Coin Flip");
        await editBoard(`🪙 **COIN FLIP RESULT**\n\n👤 **${user.first_name}** picked: **${pick}**\n🪙 Coin landed on: **${outcome}**\n\n${won ? `🎉 **${user.first_name} Wins! (+1 Pt)**` : "😢 **You Lost! Try again.**"}`, {
          inline_keyboard: [[btn("🔄 Flip Again", "g_flip:restart", "primary")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 12: HIGH-LOW CARD (VS AI)
      // ----------------------------------------------------------------------
      if (data.startsWith("g_hl:")) {
        const [, dir, prevStr, streakStr] = data.split(":");
        if (dir === "restart") {
          const m = createGameMessage("hl_solo", user);
          await editBoard(m.text, m.reply_markup);
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
        const prev = parseInt(prevStr);
        const streak = parseInt(streakStr);
        let next = Math.floor(Math.random()*12)+2;
        if (next === prev) next = prev < 13 ? prev + 1 : prev - 1;
        const correct = (dir === "H" && next > prev) || (dir === "L" && next < prev);
        if (!correct) {
          await editBoard(`🃏 **HIGH-LOW CARD — GAME OVER**\n\n🎴 Previous: **[ ${prev} ]** ➡️ Next: **[ ${next} ]**\n❌ Wrong guess! Streak: **${streak}/3**`, {
            inline_keyboard: [[btn("🔄 Try Again", "g_hl:restart:0:0", "danger")]]
          });
        } else if (streak + 1 >= 3) {
          await awardWin(env, user, "High-Low Card");
          await editBoard(`🃏 **HIGH-LOW CARD — CHAMPION!**\n\n🎴 Final Card: **[ ${next} ]** (Streak **3/3**)\n🎉 **${user.first_name} Wins! (+1 Pt)**`, {
            inline_keyboard: [[btn("🔄 Play Again", "g_hl:restart:0:0", "success")]]
          });
        } else {
          await editBoard(`🃏 **HIGH-LOW CARD (vs AI)**\n👤 Player: **${user.first_name}** | Streak: **${streak+1}/3**\n\n✅ Correct! Current Card: **[ ${next} ]**\nWill the next card be Higher or Lower?`, {
            inline_keyboard: [[btn("⬆️ Higher", `g_hl:H:${next}:${streak+1}`, "success"), btn("⬇️ Lower", `g_hl:L:${next}:${streak+1}`, "danger")]]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // ----------------------------------------------------------------------
      // GAME 13: PENALTY SHOOTOUT
      // ----------------------------------------------------------------------
      if (data.startsWith("g_pen:")) {
        const dir = data.split(":")[1];
        if (!state || dir === "restart") {
          state = { striker: user, shot: null };
          if (dir === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`⚽ **PENALTY SHOOTOUT (1v1)**\n👟 Striker: **${user.first_name}**\n🧤 Keeper: *Waiting...*\n\n🎯 Striker, choose where to shoot:`, {
              inline_keyboard: [[btn("⬅️ Left", "g_pen:L", "primary"), btn("⬆️ Center", "g_pen:C", "success"), btn("➡️ Right", "g_pen:R", "danger")]]
            });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        const labels = { L: "⬅️ Left", C: "⬆️ Center", R: "➡️ Right" };
        if (!state.shot) {
          state.striker = user;
          state.shot = dir;
          await doCall(env, "/state/put", { key: stateKey, val: state });
          await editBoard(`⚽ **PENALTY SHOOTOUT (1v1)**\n👟 Striker **${user.first_name}** locked in the shot!\n🧤 Goalkeeper, choose which way to dive:`, {
            inline_keyboard: [[btn("⬅️ Dive Left", "g_pen:L", "primary"), btn("⬆️ Stay Center", "g_pen:C", "success"), btn("➡️ Dive Right", "g_pen:R", "danger")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "⚽ Shot locked!" });
          return new Response("OK");
        }
        if (user.id === state.striker.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Let your friend be the Goalkeeper!" });
          return new Response("OK");
        }
        const saved = state.shot === dir;
        const winner = saved ? user : state.striker;
        await awardWin(env, winner, "Penalty Shootout");
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`⚽ **PENALTY SHOOTOUT — RESULT**\n\n👟 **${state.striker.first_name}** shot: **${labels[state.shot]}**\n🧤 **${user.first_name}** dived: **${labels[dir]}**\n\n${saved ? `🧤 **WHAT A SAVE!** 🎉 **${user.first_name} Wins! (+1 Pt)**` : `⚽ **GOOOAAAL!** 🎉 **${state.striker.first_name} Wins! (+1 Pt)**`}`, {
          inline_keyboard: [[btn("🔄 Rematch", "g_pen:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }
    }

    return new Response("OK");
  }
};
