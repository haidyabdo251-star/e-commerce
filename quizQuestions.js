// Questions for the quiz page. scam: true means the message is a scam.

export const quizQuestions = [
  {
    text: "SMS: 'Your line will be suspended in 2 hours. Update your data now: vodafone-egypt-update.top/login'",
    scam: true,
    why: "The website is not the real company website, the ending .top is common in spam, and the message makes you hurry."
  },
  {
    text: "Bank SMS: 'Never share this code with anyone. Your code for a transfer of 500 EGP is 482913. If it was not you, call the number on your card.'",
    scam: false,
    why: "It only gives a code that you asked for, has no link, and warns you not to share it."
  },
  {
    text: "An Instagram page sells the newest phone for 3,000 EGP. You must send the money to a wallet first, then they ship it.",
    scam: true,
    why: "The price is too low and paying before delivery to a wallet gives you no protection."
  },
  {
    text: "Your friend sends: 'Is this you in this video??' with a short link (bit.ly/3xYk).",
    scam: true,
    why: "The friend's account is probably hacked. Short links hide the real website."
  },
  {
    text: "Work from home and earn 2,000 EGP per day. Just pay 300 EGP for registration.",
    scam: true,
    why: "A real job does not ask you to pay. Big money for easy work is a classic trick."
  },
  {
    text: "Email from an online shop you use: 'Your password was changed. If it was you, nothing to do. If not, open the app and reset it.'",
    scam: false,
    why: "It has no link, no pressure, and tells you to use the official app."
  },
  {
    text: "A shop website with HTTPS, an address, a phone number, a clear return policy and reviews from different people. The price is 10% lower because of a sale.",
    scam: false,
    why: "Many trust signs are there, and a small discount is normal."
  },
  {
    text: "Courier SMS: 'Your package could not be delivered. Pay a 15 EGP fee here: courier-pay-eg.xyz'",
    scam: true,
    why: "Small fees are used to steal your card data. The domain is not the courier's real website."
  }
];
