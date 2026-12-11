// ============================================================================
// AMANE ULTIMATE 12-GAME TELEGRAM INLINE & DM BOT (CLOUDFLARE WORKERS + DO)
// Owner: @amane_loyal_me | ID: 8145485145
// Channels: @amane_friends, @amanefriends, @amane_friends_backup
// ============================================================================

const BOT_TOKEN = "9168302365:AAEsVPldNefhdZ1s8JVJ6RvFRXVVoaUEH1I";
const BOT_USERNAME = "amane_ai_bot";
const OWNER_ID = 8145485145;
const OWNER_USERNAME = "@amane_loyal_me";
const API_URL = `https://api.telegram.org/bot${BOT_TOKEN}`;

const REQUIRED_CHANNELS = [
  { username: "@amane_friends", url: "https://t.me/amane_friends", label: "📢 Join @amane_friends" },
  { username: "@amanefriends", url: "https://t.me/amanefriends", label: "📢 Join @amanefriends" },
  { username: "@amane_friends_backup", url: "https://t.me/amane_friends_backup", label: "🛡️ Join Backup Channel" }
];

// Telegram Bot API 9.4+ Inline Keyboard Button Styles (danger=red, primary=blue, success=green)
function btn(text, data, style = null) {
  const b = { text, callback_data: data };
  if (style) b.style = style; // "danger" | "primary" | "success"
  return b;
}

function urlBtn(text, url, style = "primary") {
  const b = { text, url };
  if (style) b.style = style;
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

// ============================================================================
// DURABLE OBJECT: STORES USERS, POINTS, RANKINGS & ACTIVE INLINE GAMES
// ============================================================================
export class GameHubDO {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const body = request.method === "POST" ? await request.json() : {};

    // 1. Register / Update User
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

    // 2. Get User
    if (url.pathname === "/user/get") {
      const users = (await this.state.storage.get("users")) || {};
      return Response.json(users[body.id] || null);
    }

    // 3. Get All Users (For Broadcast & Stats)
    if (url.pathname === "/users/all") {
      const users = (await this.state.storage.get("users")) || {};
      return Response.json(Object.values(users));
    }

    // 4. Add Win Point (+1 Point per Match Win)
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

    // 5. Top Rankings (Overall + Per Game)
    if (url.pathname === "/rankings") {
      const users = (await this.state.storage.get("users")) || {};
      const list = Object.values(users).filter(u => (u.totalWins || 0) > 0);
      list.sort((a, b) => b.totalWins - a.totalWins);
      return Response.json(list.slice(0, 15));
    }

    // 6. Owner Broadcast State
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
// FORCE JOIN + BOT START VERIFICATION
// ============================================================================
async function verifyUserAccess(env, user) {
  const userData = await doCall(env, "/user/get", { id: user.id });
  if (!userData || !userData.started) {
    return { ok: false, reason: "NOT_STARTED" };
  }
  for (const ch of REQUIRED_CHANNELS) {
    try {
      const res = await tg("getChatMember", { chat_id: ch.username, user_id: user.id });
      const status = res?.result?.status;
      if (!res.ok || ["left", "kicked", "restricted"].includes(status)) {
        return { ok: false, reason: "NOT_JOINED", missing: ch.username };
      }
    } catch (e) {
      return { ok: false, reason: "NOT_JOINED", missing: ch.username };
    }
  }
  return { ok: true };
}

function forceJoinKeyboard() {
  return {
    inline_keyboard: [
      [urlBtn("🤖 1. Start Bot First", `https://t.me/${BOT_USERNAME}?start=verify`, "success")],
      [urlBtn("📢 2. Join @amane_friends", "https://t.me/amane_friends", "primary")],
      [urlBtn("📢 3. Join @amanefriends", "https://t.me/amanefriends", "primary")],
      [urlBtn("🛡️ 4. Join @amane_friends_backup", "https://t.me/amane_friends_backup", "danger")],
      [btn("✅ Verify & Unlock Games", "verify_access", "success")]
    ]
  };
}

// ============================================================================
// WIN HANDLER: +1 POINT IN DO + CONGRATULATIONS DM FROM BOT
// ============================================================================
async function awardWin(env, user, gameTitle) {
  if (!user || !user.id) return;
  const updated = await doCall(env, "/user/win", {
    id: user.id,
    name: user.first_name,
    username: user.username || "",
    gameName: gameTitle
  });
  const tag = user.username ? `@${user.username}` : user.first_name;
  await tg("sendMessage", {
    chat_id: user.id,
    text: `🎉 **CONGRATULATIONS ${tag}!** 🏆

` +
          `Tumi **${gameTitle}** match-e jitecho!
` +
          `➕ **+1 Point** tomar account-e add hoyeche.
` +
          `🏅 Total Points: **${updated.totalWins}**

` +
          `🔥 Aro khelte je kono DM-e \`@${BOT_USERNAME}\` likho!`,
    parse_mode: "Markdown"
  });
}

// ============================================================================
// 12 MINI-GAMES CATALOG & ENGINE
// ============================================================================
const GAMES_LIST = [
  { id: "ttt_ai", title: "1️⃣ Tic-Tac-Toe (vs AI)", desc: "3x3 Classic Neon XO vs Computer", mode: "solo" },
  { id: "ttt_pvp", title: "2️⃣ Tic-Tac-Toe (1v1)", desc: "3x3 Friend vs Friend Duel", mode: "pvp" },
  { id: "rps_pvp", title: "3️⃣ Rock Paper Scissors (1v1)", desc: "Secret Move ✊✋✌️ Duel", mode: "pvp" },
  { id: "mines_pvp", title: "4️⃣ Diamond Mines 5x5 (1v1)", desc: "Find 💎 Avoid 💣 Bombs!", mode: "pvp" },
  { id: "c4_pvp", title: "5️⃣ Connect 4 (1v1)", desc: "🔴 vs 🟡 4-in-a-Row Grid", mode: "pvp" },
  { id: "guess_pvp", title: "6️⃣ Number Duel 1-50 (1v1)", desc: "Guess Secret Number Faster", mode: "pvp" },
  { id: "dice_pvp", title: "7️⃣ Lucky Dice Battle (1v1)", desc: "🎲 Roll & Beat Opponent Score", mode: "pvp" },
  { id: "math_pvp", title: "8️⃣ Fast Math Duel (1v1)", desc: "⚡ Solve Equation First!", mode: "pvp" },
  { id: "flip_pvp", title: "9️⃣ Coin Flip Prediction (1v1)", desc: "🪙 Heads vs Tails Clash", mode: "pvp" },
  { id: "tod_pvp", title: "🔟 Truth or Dare Spinner (1v1)", desc: "🎡 Spin Bottle & Complete Task", mode: "pvp" },
  { id: "hl_solo", title: "1️⃣1️⃣ High-Low Card (vs AI)", desc: "🃏 Predict Next Card Higher/Lower", mode: "solo" },
  { id: "penalty_pvp", title: "1️⃣2️⃣ Penalty Shootout (1v1)", desc: "⚽ Striker vs Goalkeeper", mode: "pvp" }
];

// --- HELPER: TIC TAC TOE ---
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

// --- CREATE INITIAL MESSAGE FOR ANY GAME ---
function createGameMessage(gameId, user) {
  const uName = user.first_name;
  switch (gameId) {
    case "ttt_ai":
      return {
        text: `🎮 **TIC-TAC-TOE (vs AI)**
❌ **${uName}**  🆚  ⭕ **AI Bot**

👉 Tomar chal! Box-e click koro:`,
        reply_markup: tttKb(Array(9).fill(" "), "g_ttt_ai")
      };
    case "ttt_pvp":
      return {
        text: `🎮 **TIC-TAC-TOE (1 vs 1)**
❌ P1: **${uName}**
⭕ P2: *Waiting...*

👉 **${uName} (❌)**-er chal:`,
        reply_markup: tttKb(Array(9).fill(" "), "g_ttt_pvp")
      };
    case "rps_pvp":
      return {
        text: `✊✋✌️ **ROCK PAPER SCISSORS (1v1)**
👤 P1: **${uName}** (⏳ Choosing...)
👤 P2: *Waiting...*

🔒 Secret Move — niche button click koro:`,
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
        text: `💣 **DIAMOND MINES 5x5 (1v1)**
💎 P1: **${uName}** (0 💎)
💎 P2: *Waiting...* (0 💎)

👉 **${uName}** box khulo (3 💎 & 3 💣 lukano ache!):`,
        reply_markup: { inline_keyboard: rows }
      };
    }
    case "c4_pvp": {
      const grid = Array(30).fill("⚪"); // 5 rows x 6 cols
      const kb = [];
      kb.push([0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary")));
      for (let r=0; r<5; r++) {
        kb.push(grid.slice(r*6, (r+1)*6).map(cell => btn(cell, "noop")));
      }
      return {
        text: `🔴🟡 **CONNECT 4 (1v1)**
🔴 P1: **${uName}**
🟡 P2: *Waiting...*

👉 **${uName} (🔴)** column select koro:`,
        reply_markup: { inline_keyboard: kb }
      };
    }
    case "guess_pvp": {
      const nums = [5, 12, 18, 25, 31, 37, 42, 49];
      return {
        text: `🔢 **NUMBER DUEL 1-50 (1v1)**
👤 P1: **${uName}**
👤 P2: *Waiting...*

🎯 Secret number-er sobcheye kache ke jabe? Ekta number choose koro:`,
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
        text: `🎲 **LUCKY DICE BATTLE (1v1)**
👤 P1: **${uName}** (⏳)
👤 P2: *Waiting...* (⏳)

🎲 Nicher button chepe Dice roll koro:`,
        reply_markup: {
          inline_keyboard: [[btn("🎲 Roll My Dice!", "g_dice:roll", "success")]]
        }
      };
    case "math_pvp": {
      const a = Math.floor(Math.random()*20)+10;
      const b = Math.floor(Math.random()*15)+5;
      const ans = a + b;
      const opts = [ans, ans+3, ans-2, ans+5].sort(() => Math.random()-0.5);
      return {
        text: `⚡ **FAST MATH DUEL (1v1)**
🏆 Je age thik answer click korbe sei jitbe!

❓ Question: **${a} + ${b} = ?**`,
        reply_markup: {
          inline_keyboard: [opts.map(o => btn(`${o}`, `g_math:${o}:${ans}`, "primary"))]
        }
      };
    }
    case "flip_pvp":
      return {
        text: `🪙 **COIN FLIP CLASH (1v1)**
👤 P1: **${uName}**
👤 P2: *Waiting...*

🪙 Heads naki Tails? Choose koro:`,
        reply_markup: {
          inline_keyboard: [[
            btn("👑 Heads", "g_flip:HEADS", "success"),
            btn("🦅 Tails", "g_flip:TAILS", "danger")
          ]]
        }
      };
    case "tod_pvp":
      return {
        text: `🎡 **TRUTH OR DARE SPINNER (1v1)**
👤 Host: **${uName}**

🍾 Bottle spin korle Truth ba Dare task asbe!`,
        reply_markup: {
          inline_keyboard: [[
            btn("🍾 Spin Bottle", "g_tod:spin", "primary"),
            btn("✅ Task Done (+1 Pt)", "g_tod:done", "success")
          ]]
        }
      };
    case "hl_solo": {
      const card = Math.floor(Math.random()*11)+2;
      return {
        text: `🃏 **HIGH-LOW CARD (vs AI)**
👤 Player: **${uName}** | Streak: **0/3**

🎴 Current Card: **[ ${card} ]**
Poroborti card ki etar cheye Boro (High) naki Choto (Low)?`,
        reply_markup: {
          inline_keyboard: [[
            btn("⬆️ Higher", `g_hl:H:${card}:0`, "success"),
            btn("⬇️ Lower", `g_hl:L:${card}:0`, "danger")
          ]]
        }
      };
    }
    case "penalty_pvp":
      return {
        text: `⚽ **PENALTY SHOOTOUT (1v1)**
👟 Striker: **${uName}**
🧤 Keeper: *Waiting...*

🎯 Striker kon dike kick korbe?`,
        reply_markup: {
          inline_keyboard: [[
            btn("⬅️ Left", "g_pen:L", "primary"),
            btn("⬆️ Center", "g_pen:C", "success"),
            btn("➡️ Right", "g_pen:R", "danger")
          ]]
        }
      };
    default:
      return createGameMessage("ttt_pvp", user);
  }
}

// ============================================================================
// MAIN WORKER ENTRYPOINT
// ============================================================================
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Setup Webhook
    if (url.pathname === "/setup") {
      const res = await tg("setWebhook", {
        url: `${url.origin}/webhook`,
        allowed_updates: ["message", "inline_query", "callback_query"]
      });
      return Response.json(res);
    }

    if (request.method !== "POST") {
      return new Response("Amane 12-Game Hub Worker Active!");
    }

    const update = await request.json();

    // ========================================================================
    // 1. MESSAGE HANDLER (/start, /help, /admin, Owner Broadcast)
    // ========================================================================
    if (update.message) {
      const msg = update.message;
      const chatId = msg.chat.id;
      const user = msg.from;
      const text = msg.text || "";

      // Register user in DO
      await doCall(env, "/user/register", {
        id: user.id,
        name: user.first_name,
        username: user.username || "",
        started: msg.chat.type === "private"
      });

      // OWNER BROADCAST CAPTURE (Photo / Video / Voice / Text / Sticker)
      if (user.id === OWNER_ID && msg.chat.type === "private") {
        const bState = await doCall(env, "/state/get", { key: "owner_broadcast" });
        if (bState.val === "WAITING") {
          if (text === "/cancel") {
            await doCall(env, "/state/put", { key: "owner_broadcast", val: null });
            await tg("sendMessage", { chat_id: chatId, text: "❌ Broadcast cancelled." });
            return new Response("OK");
          }
          await doCall(env, "/state/put", { key: "owner_broadcast", val: null });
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
            text: `✅ **Broadcast Complete!**
📨 Delivered to **${sent}** users.`,
            parse_mode: "Markdown"
          });
          return new Response("OK");
        }
      }

      // Check Force Join + Bot Start
      const access = await verifyUserAccess(env, user);
      if (!access.ok && !text.startsWith("/start")) {
        await tg("sendMessage", {
          chat_id: chatId,
          text: `🔒 **ACCESS LOCKED!**

Bot-er 12-ta game DM ba Group-e khelte hole age:
1️⃣ Bot-ta Start koro
2️⃣ Amader 3-te channel join koro:
• @amane_friends
• @amanefriends
• @amane_friends_backup

Join kore niche **Verify** button-e click koro:`,
          parse_mode: "Markdown",
          reply_markup: forceJoinKeyboard()
        });
        return new Response("OK");
      }

      // /start or /help
      if (text.startsWith("/start") || text.startsWith("/help")) {
        const isOwner = user.id === OWNER_ID;
        const rows = [
          [btn("🎮 Open All 12 Games (Inline)", "open_games_help", "success")],
          [btn("🏆 Top Ranking Leaderboard", "show_rankings", "primary")],
          [btn("👑 Owner & Bot Info", "show_owner_info", "danger")]
        ];
        if (isOwner) {
          rows.push([btn("📣 Owner Broadcast (Pic/Video/Voice/Msg)", "owner_bc_start", "danger")]);
          rows.push([btn("📊 Live User Stats", "owner_stats", "primary")]);
        }

        await tg("sendMessage", {
          chat_id: chatId,
          text: `🎮 **WELCOME TO AMANE GAME HUB (12 GAMES)**
` +
                `━━━━━━━━━━━━━━━━━━
` +
                `Jekono friend-er DM ba Group-e giye likho:
` +
                `• \`@amane_ai\`
• \`@amane\`
• \`@game\`
• \`@amane_loyal_me\`

` +
                `*(Likhe Send korbe na — upore colorful Help, Top Ranking ar 12-ta Game popup asbe!)*

` +
                `🏆 Prottek match win korle **+1 Point** pabe!`,
          parse_mode: "Markdown",
          reply_markup: { inline_keyboard: rows }
        });
        return new Response("OK");
      }
    }

    // ========================================================================
    // 2. INLINE QUERY HANDLER (WORKS FOR @amane_ai_bot, @amane_ai, @amane, @game, @amane_loyal_me)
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
            title: "🔒 Bot Start + 3 Channels Join Must!",
            description: "Click kore age bot start ar @amane_friends join koro",
            input_message_content: {
              message_text: `🔒 **Game Unlock Korte Hole:**
1️⃣ Bot-ta Start koro
2️⃣ @amane_friends, @amanefriends & @amane_friends_backup join koro!`,
              parse_mode: "Markdown"
            },
            reply_markup: forceJoinKeyboard()
          }],
          cache_time: 0
        });
        return new Response("OK");
      }

      // Build Inline Results: Help Menu + Top Ranking + All 12 Games
      const results = [];

      // Card 1: Help Menu (Shows Owner @amane_loyal_me & All Games Guide)
      results.push({
        type: "article",
        id: "menu_help",
        title: "📘 HELP MENU & OWNER INFO",
        description: "All 12 Games list, rules & Owner details dekhte click koro",
        input_message_content: {
          message_text: `📘 **AMANE GAME HUB — HELP MENU**
` +
                        `━━━━━━━━━━━━━━━━━━
` +
                        `👑 **Owner:** ${OWNER_USERNAME}
` +
                        `📢 **Channels:** @amane_friends | @amanefriends | @amane_friends_backup

` +
                        `🎮 **Available 12 Games:**
` +
                        GAMES_LIST.map(g => `• ${g.title}`).join("\n") +
                        `

🏆 Prottek match win korle **+1 Point** pabe!`,
          parse_mode: "Markdown"
        },
        reply_markup: {
          inline_keyboard: [
            [btn("🎮 Select Any Game (12 Games)", "open_games_help", "success")],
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
        : "Ekhono keu match jitenni! Prothom match jite #1 hou!";

      results.push({
        type: "article",
        id: "menu_rank",
        title: "🏆 TOP RANKING LEADERBOARD",
        description: "Kon game-e ke top ache & sobar points dekho!",
        input_message_content: {
          message_text: `🏆 **TOP RANKING LEADERBOARD**
━━━━━━━━━━━━━━━━━━
${rankText}

👑 Owner: ${OWNER_USERNAME}`,
          parse_mode: "Markdown"
        },
        reply_markup: {
          inline_keyboard: [[btn("🔄 Refresh Ranking", "show_rankings", "primary")]]
        }
      });

      // Cards 3..14: All 12 Games (No Owner shown during game!)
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
        cache_time: 0
      });
      return new Response("OK");
    }

    // ========================================================================
    // 3. CALLBACK QUERY HANDLER (BUTTON CLICKS IN DM, GROUPS & INLINE)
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
          await tg("answerCallbackQuery", {
            callback_query_id: call.id,
            text: "❌ Ekhono sob channel join ba bot start koro ni!",
            show_alert: true
          });
          return new Response("OK");
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ Verified! Sob 12-ta game unlock hoyeche!" });
        if (call.message) {
          await tg("sendMessage", {
            chat_id: call.message.chat.id,
            text: "✅ **Access Unlocked!** Ebar je kono friend-er DM-e giye `@amane_ai_bot` likhe 12-ta game khelo!",
            parse_mode: "Markdown"
          });
        }
        return new Response("OK");
      }

      // Enforce Force Join on Every Game Click
      const access = await verifyUserAccess(env, user);
      if (!access.ok) {
        await tg("answerCallbackQuery", {
          callback_query_id: call.id,
          text: "🔒 Age @amane_ai_bot start koro ebong @amane_friends, @amanefriends, @amane_friends_backup join koro!",
          show_alert: true
        });
        return new Response("OK");
      }

      // Menu Buttons: Open 12 Games List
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
          text: `🎮 **SELECT A GAME TO START**
👑 Owner: ${OWNER_USERNAME}

Nicher je kono game-e click korle ekhanei start hobe:`,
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

      // Launch Selected Game Directly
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

      // Show Top Ranking
      if (data === "show_rankings") {
        const topUsers = await doCall(env, "/rankings");
        const rankText = topUsers.length
          ? topUsers.map((u, idx) => {
              const medal = idx === 0 ? "🥇" : (idx === 1 ? "🥈" : (idx === 2 ? "🥉" : `#${idx+1}`));
              const uname = u.username ? `@${u.username}` : u.name;
              const favGame = u.gameWins ? Object.entries(u.gameWins).sort((a,b)=>b[1]-a[1])[0]?.[0] || "Multi-Game" : "Multi-Game";
              return `${medal} **${uname}** — **${u.totalWins} Pts** _(${favGame})_`;
            }).join("\n")
          : "Ekhono keu match jitenni! Prothom match jite #1 hou!";

        const payload = {
          text: `🏆 **TOP RANKING LEADERBOARD**
━━━━━━━━━━━━━━━━━━
${rankText}

👑 Owner: ${OWNER_USERNAME}`,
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

      // Show Owner Info
      if (data === "show_owner_info") {
        await tg("answerCallbackQuery", {
          callback_query_id: call.id,
          text: `👑 Owner: ${OWNER_USERNAME}
📢 Join: @amane_friends`,
          show_alert: true
        });
        return new Response("OK");
      }

      // Owner Broadcast Start & Stats
      if (data === "owner_bc_start" && user.id === OWNER_ID) {
        await doCall(env, "/state/put", { key: "owner_broadcast", val: "WAITING" });
        await tg("sendMessage", {
          chat_id: call.message.chat.id,
          text: "📣 **OWNER BROADCAST MODE**\n\nEbar tumi je kono **Text, Photo, Video, Voice, ba Sticker** pathao—seta sob users-er kache chole jabe!\nCancel korte `/cancel` likho.",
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
      // GAMEPLAY ENGINE (ALL 12 GAMES — NO OWNER TEXT DURING MATCH)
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

      // --- 1. TIC TAC TOE (VS AI) ---
      if (data.startsWith("g_ttt_ai:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { board: Array(9).fill(" "), p1: user };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            await editBoard(`🎮 **TIC-TAC-TOE (vs AI)**
❌ **${user.first_name}**  🆚  ⭕ **AI Bot**

👉 Tomar chal:`, tttKb(state.board, "g_ttt_ai"));
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (user.id !== state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Eta tomar match noy!" });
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
        let status = "👉 Tomar chal (❌):";
        if (w === "X") { status = `🎉 **${state.p1.first_name} Jite Geche! (+1 Pt)**`; await awardWin(env, state.p1, "Tic-Tac-Toe AI"); }
        else if (w === "O") status = "🤖 **AI Bot Jite Geche!**";
        else if (w === "DRAW") status = "🤝 **Match Draw!**";
        await editBoard(`🎮 **TIC-TAC-TOE (vs AI)**
❌ **${state.p1.first_name}**  🆚  ⭕ **AI Bot**

${status}`, tttKb(state.board, "g_ttt_ai", Boolean(w)));
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 2. TIC TAC TOE (1v1 PVP) ---
      if (data.startsWith("g_ttt_pvp:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { board: Array(9).fill(" "), p1: user, p2: null, turn: "X" };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            await editBoard(`🎮 **TIC-TAC-TOE (1 vs 1)**
❌ P1: **${user.first_name}**
⭕ P2: *Waiting...*

👉 **${user.first_name} (❌)**-er chal:`, tttKb(state.board, "g_ttt_pvp"));
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === "O" && !state.p2) {
          if (user.id === state.p1.id) {
            await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend-ke click korte dao!", show_alert: true });
            return new Response("OK");
          }
          state.p2 = user;
        }
        if ((state.turn === "X" && user.id !== state.p1.id) || (state.turn === "O" && user.id !== state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Ekhon tomar turn noy!" });
          return new Response("OK");
        }
        const pos = parseInt(act);
        if (state.board[pos] !== " ") return new Response("OK");
        state.board[pos] = state.turn;
        const w = tttWinner(state.board);
        const p2Name = state.p2 ? state.p2.first_name : "Waiting...";
        let status = "";
        if (w === "X") { status = `🎉 **${state.p1.first_name} Jite Geche! (+1 Pt)**`; await awardWin(env, state.p1, "Tic-Tac-Toe 1v1"); }
        else if (w === "O") { status = `🎉 **${state.p2.first_name} Jite Geche! (+1 Pt)**`; await awardWin(env, state.p2, "Tic-Tac-Toe 1v1"); }
        else if (w === "DRAW") status = "🤝 **Match Draw!**";
        else {
          state.turn = state.turn === "X" ? "O" : "X";
          status = `👉 Ekhon **${state.turn === "X" ? state.p1.first_name : p2Name}**-er chal:`;
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        await editBoard(`🎮 **TIC-TAC-TOE (1 vs 1)**
❌ **${state.p1.first_name}**  🆚  ⭕ **${p2Name}**

${status}`, tttKb(state.board, "g_ttt_pvp", Boolean(w)));
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 3. ROCK PAPER SCISSORS (1v1) ---
      if (data.startsWith("g_rps:")) {
        const move = data.split(":")[1];
        if (!state || move === "restart") {
          state = { p1: user, m1: null, p2: null, m2: null };
          if (move === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`✊✋✌️ **ROCK PAPER SCISSORS (1v1)**
👤 P1: **${user.first_name}**
👤 P2: *Waiting...*

🔒 Secret Move choose koro:`, {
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
          await editBoard(`✊✋✌️ **ROCK PAPER SCISSORS (1v1)**
✅ **${user.first_name}** Ready!
⏳ Opponent-er move-er jonno wait korche...`, {
            inline_keyboard: [[btn("✊ Rock", "g_rps:R", "primary"), btn("✋ Paper", "g_rps:P", "success"), btn("✌️ Scissors", "g_rps:S", "danger")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "✅ Tomar move lock hoyeche!" });
          return new Response("OK");
        }
        if (user.id === state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Tumi agei move diyecho! Friend-ke click korte dao.", show_alert: true });
          return new Response("OK");
        }
        state.p2 = user;
        state.m2 = move;
        const names = { R: "✊ Rock", P: "✋ Paper", S: "✌️ Scissors" };
        let resText = "🤝 **Match Draw!**";
        if ((state.m1 === "R" && state.m2 === "S") || (state.m1 === "P" && state.m2 === "R") || (state.m1 === "S" && state.m2 === "P")) {
          resText = `🎉 **${state.p1.first_name} Jite Geche! (+1 Pt)**`;
          await awardWin(env, state.p1, "Rock Paper Scissors");
        } else if (state.m1 !== state.m2) {
          resText = `🎉 **${state.p2.first_name} Jite Geche! (+1 Pt)**`;
          await awardWin(env, state.p2, "Rock Paper Scissors");
        }
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`✊✋✌️ **ROCK PAPER SCISSORS — RESULT**

• **${state.p1.first_name}:** ${names[state.m1]}
• **${state.p2.first_name}:** ${names[state.m2]}

${resText}`, {
          inline_keyboard: [[btn("🔄 Play Again", "g_rps:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 4. DIAMOND MINES 5x5 (1v1) ---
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
            await editBoard(`💣 **DIAMOND MINES 5x5 (1v1)**
💎 P1: **${user.first_name}** (0)
💎 P2: *Waiting...* (0)

👉 **${user.first_name}** box khulo:`, { inline_keyboard: rows });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === 2 && !state.p2) {
          if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend-ke box khulte dao!" }); return new Response("OK"); }
          state.p2 = user;
        }
        if ((state.turn === 1 && user.id !== state.p1.id) || (state.turn === 2 && user.id !== state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Ekhon tomar chal noy!" });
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
          status = `💥 **BOOM! Bomb fete geche!**
🎉 **${winner ? winner.first_name : "Opponent"} Jite Geche! (+1 Pt)**`;
          if (winner) await awardWin(env, winner, "Diamond Mines");
        } else {
          if (found === "💎") {
            if (state.turn === 1) state.s1++; else state.s2++;
          }
          if (state.s1 >= 2) { over = true; status = `🎉 **${state.p1.first_name} 2-to Diamond peye Jite Geche! (+1 Pt)**`; await awardWin(env, state.p1, "Diamond Mines"); }
          else if (state.s2 >= 2) { over = true; status = `🎉 **${state.p2.first_name} 2-to Diamond peye Jite Geche! (+1 Pt)**`; await awardWin(env, state.p2, "Diamond Mines"); }
          else {
            state.turn = state.turn === 1 ? 2 : 1;
            status = `👉 Ekhon **${state.turn === 1 ? state.p1.first_name : p2Name}**-er chal:`;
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
        await editBoard(`💣 **DIAMOND MINES 5x5 (1v1)**
💎 **${state.p1.first_name}:** ${state.s1}  |  💎 **${p2Name}:** ${state.s2}

${status}`, { inline_keyboard: rows });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 5. CONNECT 4 (5x6 1v1) ---
      if (data.startsWith("g_c4:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { grid: Array(30).fill("⚪"), p1: user, p2: null, turn: "🔴" };
          await doCall(env, "/state/put", { key: stateKey, val: state });
          if (act === "restart") {
            const kb = [[0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary"))];
            for (let r=0; r<5; r++) kb.push(state.grid.slice(r*6,(r+1)*6).map(x => btn(x, "noop")));
            await editBoard(`🔴🟡 **CONNECT 4 (1v1)**
🔴 **${user.first_name}**  🆚  🟡 *Waiting...*

👉 **${user.first_name} (🔴)** column select koro:`, { inline_keyboard: kb });
            await tg("answerCallbackQuery", { callback_query_id: call.id });
            return new Response("OK");
          }
        }
        if (state.turn === "🟡" && !state.p2) {
          if (user.id === state.p1.id) { await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend-ke chal dite dao!" }); return new Response("OK"); }
          state.p2 = user;
        }
        if ((state.turn === "🔴" && user.id !== state.p1.id) || (state.turn === "🟡" && user.id !== state.p2.id)) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Ekhon tomar turn noy!" });
          return new Response("OK");
        }
        const col = parseInt(act);
        let placedRow = -1;
        for (let r = 4; r >= 0; r--) {
          if (state.grid[r*6 + col] === "⚪") { state.grid[r*6 + col] = state.turn; placedRow = r; break; }
        }
        if (placedRow === -1) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Ei column full!" });
          return new Response("OK");
        }
        // Check 4 in a row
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
          status = `🎉 **${winUser.first_name} (${state.turn}) Jite Geche! (+1 Pt)**`;
          await awardWin(env, winUser, "Connect 4");
        } else if (draw) {
          status = "🤝 **Match Draw!**";
        } else {
          state.turn = state.turn === "🔴" ? "🟡" : "🔴";
          status = `👉 Ekhon **${state.turn === "🔴" ? state.p1.first_name : p2Name} (${state.turn})**-er chal:`;
        }
        await doCall(env, "/state/put", { key: stateKey, val: state });
        const kb = [];
        if (!won && !draw) kb.push([0,1,2,3,4,5].map(c => btn(`⬇️${c+1}`, `g_c4:${c}`, "primary")));
        for (let r=0; r<5; r++) kb.push(state.grid.slice(r*6,(r+1)*6).map(x => btn(x, "noop")));
        if (won || draw) kb.push([btn("🔄 Play Again", "g_c4:restart", "success")]);
        await editBoard(`🔴🟡 **CONNECT 4 (1v1)**
🔴 **${state.p1.first_name}**  🆚  🟡 **${p2Name}**

${status}`, { inline_keyboard: kb });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 6. NUMBER DUEL 1-50 (1v1) ---
      if (data.startsWith("g_guess:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { secret: Math.floor(Math.random()*50)+1, p1: user, g1: null };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            const nums = [5, 12, 18, 25, 31, 37, 42, 49];
            await editBoard(`🔢 **NUMBER DUEL 1-50 (1v1)**
👤 P1: **${user.first_name}**
👤 P2: *Waiting...*

🎯 Ekta number choose koro:`, {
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
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: `✅ Tumi ${num} choose korecho! Opponent-er wait koro.` });
          return new Response("OK");
        }
        if (user.id === state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend-ke number choose korte dao!" });
          return new Response("OK");
        }
        const d1 = Math.abs(state.secret - state.g1);
        const d2 = Math.abs(state.secret - num);
        let res = "🤝 **Exact Tie!**";
        if (d1 < d2) { res = `🎉 **${state.p1.first_name} Jite Geche! (+1 Pt)**`; await awardWin(env, state.p1, "Number Duel"); }
        else if (d2 < d1) { res = `🎉 **${user.first_name} Jite Geche! (+1 Pt)**`; await awardWin(env, user, "Number Duel"); }
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`🔢 **NUMBER DUEL — RESULT**
🎯 Secret Number: **${state.secret}**

• **${state.p1.first_name}:** ${state.g1}
• **${user.first_name}:** ${num}

${res}`, {
          inline_keyboard: [[btn("🔄 Play Again", "g_guess:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 7. LUCKY DICE BATTLE (1v1) ---
      if (data.startsWith("g_dice:")) {
        const act = data.split(":")[1];
        if (!state || act === "restart") {
          state = { p1: user, r1: null };
          if (act === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`🎲 **LUCKY DICE BATTLE (1v1)**
👤 P1: **${user.first_name}**
👤 P2: *Waiting...*

🎲 Dice roll koro:`, {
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
          await editBoard(`🎲 **LUCKY DICE BATTLE (1v1)**
• **${user.first_name}** rolled: **${roll} 🎲**
• Opponent: *Waiting for roll...*`, {
            inline_keyboard: [[btn("🎲 Roll Opponent Dice!", "g_dice:roll", "primary")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id });
          return new Response("OK");
        }
        if (user.id === state.p1.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend-ke roll korte dao!" });
          return new Response("OK");
        }
        let res = "🤝 **Draw! Same Number!**";
        if (state.r1 > roll) { res = `🎉 **${state.p1.first_name} Jite Geche! (+1 Pt)**`; await awardWin(env, state.p1, "Dice Battle"); }
        else if (roll > state.r1) { res = `🎉 **${user.first_name} Jite Geche! (+1 Pt)**`; await awardWin(env, user, "Dice Battle"); }
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`🎲 **LUCKY DICE — RESULT**

• **${state.p1.first_name}:** ${state.r1} 🎲
• **${user.first_name}:** ${roll} 🎲

${res}`, {
          inline_keyboard: [[btn("🔄 Roll Again", "g_dice:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 8. FAST MATH DUEL ---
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
          await editBoard(`⚡ **FAST MATH DUEL — SOLVED!**

🎉 **${user.first_name}** sobar age thik answer (**${ans}**) diyeche!
➕ **+1 Point** added!`, {
            inline_keyboard: [[btn("🔄 Next Question", "g_math:restart:0", "success")]]
          });
        } else {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "❌ Bhul answer! Abar chesta koro." });
          return new Response("OK");
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 9. COIN FLIP CLASH (1v1) ---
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
        await editBoard(`🪙 **COIN FLIP RESULT**

👤 **${user.first_name}** picked: **${pick}**
🪙 Coin landed on: **${outcome}**

${won ? `🎉 **${user.first_name} Jite Geche! (+1 Pt)**` : "😢 **Here Gecho! Abar try koro.**"}`, {
          inline_keyboard: [[btn("🔄 Flip Again", "g_flip:restart", "primary")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 10. TRUTH OR DARE SPINNER ---
      if (data.startsWith("g_tod:")) {
        const act = data.split(":")[1];
        const tasks = [
          "🔥 **TRUTH:** Tomar last crush-er naam ki?",
          "😂 **DARE:** Chat-e tomar ekta funny selfie pathao!",
          "🔥 **TRUTH:** Telegram-e kar sathe sobcheye beshi kotha bolo?",
          "⚡ **DARE:** Opponent-ke 'Tumi amar boss' likhe pathao!",
          "🔥 **TRUTH:** Tomar sobcheye boro secret ki?",
          "🎤 **DARE:** Ekta 5-second-er voice note-e gaan geye pathao!"
        ];
        if (act === "spin") {
          const task = tasks[Math.floor(Math.random()*tasks.length)];
          await editBoard(`🎡 **TRUTH OR DARE SPINNER**
🎯 Selected Player: **${user.first_name}**

${task}`, {
            inline_keyboard: [[
              btn("🍾 Spin Again", "g_tod:spin", "primary"),
              btn("✅ Task Done (+1 Pt)", "g_tod:done", "success")
            ]]
          });
        } else if (act === "done") {
          await awardWin(env, user, "Truth or Dare");
          await editBoard(`🎡 **TRUTH OR DARE — COMPLETED!**

🎉 **${user.first_name}** task complete kore **+1 Point** jite niyeche!`, {
            inline_keyboard: [[btn("🍾 Next Spin", "g_tod:spin", "success")]]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 11. HIGH-LOW CARD (VS AI) ---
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
          await editBoard(`🃏 **HIGH-LOW CARD — GAME OVER**

🎴 Previous: **[ ${prev} ]** ➡️ Next: **[ ${next} ]**
❌ Bhul guess! Streak: **${streak}/3**`, {
            inline_keyboard: [[btn("🔄 Try Again", "g_hl:restart:0:0", "danger")]]
          });
        } else if (streak + 1 >= 3) {
          await awardWin(env, user, "High-Low Card");
          await editBoard(`🃏 **HIGH-LOW CARD — CHAMPION!**

🎴 Final Card: **[ ${next} ]** (Streak **3/3**)
🎉 **${user.first_name} Jite Geche! (+1 Pt)**`, {
            inline_keyboard: [[btn("🔄 Play Again", "g_hl:restart:0:0", "success")]]
          });
        } else {
          await editBoard(`🃏 **HIGH-LOW CARD (vs AI)**
👤 Player: **${user.first_name}** | Streak: **${streak+1}/3**

✅ Thik! Current Card: **[ ${next} ]**
Poroborti card ki Boro (High) naki Choto (Low)?`, {
            inline_keyboard: [[
              btn("⬆️ Higher", `g_hl:H:${next}:${streak+1}`, "success"),
              btn("⬇️ Lower", `g_hl:L:${next}:${streak+1}`, "danger")
            ]]
          });
        }
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }

      // --- 12. PENALTY SHOOTOUT (1v1) ---
      if (data.startsWith("g_pen:")) {
        const dir = data.split(":")[1];
        if (!state || dir === "restart") {
          state = { striker: user, shot: null };
          if (dir === "restart") {
            await doCall(env, "/state/put", { key: stateKey, val: state });
            await editBoard(`⚽ **PENALTY SHOOTOUT (1v1)**
👟 Striker: **${user.first_name}**
🧤 Keeper: *Waiting...*

🎯 Striker kon dike kick korbe?`, {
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
          await editBoard(`⚽ **PENALTY SHOOTOUT (1v1)**
👟 Striker **${user.first_name}** shot lock koreche!
🧤 Ebar Goalkeeper kon dike dive debe?`, {
            inline_keyboard: [[btn("⬅️ Dive Left", "g_pen:L", "primary"), btn("⬆️ Stay Center", "g_pen:C", "success"), btn("➡️ Dive Right", "g_pen:R", "danger")]]
          });
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "⚽ Shot locked!" });
          return new Response("OK");
        }
        if (user.id === state.striker.id) {
          await tg("answerCallbackQuery", { callback_query_id: call.id, text: "Friend-ke Goalkeeper hote dao!" });
          return new Response("OK");
        }
        const saved = state.shot === dir;
        const winner = saved ? user : state.striker;
        await awardWin(env, winner, "Penalty Shootout");
        await doCall(env, "/state/put", { key: stateKey, val: null });
        await editBoard(`⚽ **PENALTY SHOOTOUT — RESULT**

👟 **${state.striker.first_name}** shot: **${labels[state.shot]}**
🧤 **${user.first_name}** dive: **${labels[dir]}**

${saved ? `🧤 **WHAT A SAVE!** 🎉 **${user.first_name} Jite Geche! (+1 Pt)**` : `⚽ **GOOOAAAL!** 🎉 **${state.striker.first_name} Jite Geche! (+1 Pt)**`}`, {
          inline_keyboard: [[btn("🔄 Rematch", "g_pen:restart", "success")]]
        });
        await tg("answerCallbackQuery", { callback_query_id: call.id });
        return new Response("OK");
      }
    }

    return new Response("OK");
  }
};
