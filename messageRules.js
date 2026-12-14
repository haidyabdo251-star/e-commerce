// Message analyzer
// Looks for red flag words inside the text (English)

import { checkLink } from "./linkRules";

const urgentWords = ["urgent", "immediately", "right now", "last chance", "within 24 hours", "suspended", "expires",
                     "act now", "final notice", "today only", "limited time", "your account will be closed"];

const moneyWords = ["winner", "prize", "congratulations", "free gift", "you won", "lottery", "cash",
                    "claim your reward", "free money", "jackpot", "gift card"];

const secretWords = ["password", "otp", "verification code", "pin", "card number", "cvv", "bank account",
                     "security code", "social security", "id number", "login details"];

const actionWords = ["click here", "click the link", "verify your", "confirm your", "log in", "update your",
                     "open the link", "tap the link", "reply with", "send us your"];

// helper: returns the words from the list that are found in the text
function findWords(text, list) {
  return list.filter((word) => text.includes(word));
}

export function checkMessage(rawText) {
  let score = 0;
  const reasons = [];
  const text = rawText.toLowerCase();

  const urgent = findWords(text, urgentWords);
  if (urgent.length > 0) {
    score += 25;
    reasons.push("The message pushes you to act fast (" + urgent[0] + "). Scammers do this so you don't think.");
  }

  const money = findWords(text, moneyWords);
  if (money.length > 0) {
    score += 20;
    reasons.push("It talks about prizes or free things (" + money[0] + ").");
  }

  const secret = findWords(text, secretWords);
  if (secret.length > 0) {
    score += 30;
    reasons.push("It asks about private data (" + secret[0] + "). Real companies never ask for this in a message.");
  }

  const action = findWords(text, actionWords);
  if (action.length > 0) {
    score += 15;
    reasons.push("It tells you to click or confirm something (" + action[0] + ").");
  }

  // links inside the message
  const links = rawText.match(/(https?:\/\/[^\s]+|www\.[^\s]+)/gi);
  if (links) {
    score += 10;
    reasons.push("The message has " + links.length + " link(s). Check each one in the Link Checker.");

    // run the first link through the link checker too
    const linkResult = checkLink(links[0]);
    if (linkResult.valid && linkResult.score >= 30) {
      score += 20;
      reasons.push("The first link looks suspicious too: " + links[0]);
    }
  }

  // lots of capital letters
  const letters = rawText.replace(/[^A-Za-z]/g, "");
  const capitals = rawText.replace(/[^A-Z]/g, "");
  if (letters.length > 20 && capitals.length / letters.length > 0.5) {
    score += 10;
    reasons.push("Too many CAPITAL letters, like someone is shouting.");
  }

  // lots of exclamation marks
  if ((rawText.match(/!/g) || []).length >= 3) {
    score += 5;
    reasons.push("Many exclamation marks.");
  }

  return { score, reasons };
}
