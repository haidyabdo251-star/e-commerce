// Text for the Learn page

export const scamTypes = [
  {
    id: "phishing",
    name: "Fake messages (phishing)",
    color: "pink",
    story: "An SMS says your line or bank card will be stopped today, and gives you a link to fix it.",
    flags: [
      "It makes you hurry",
      "The link is not the real website of the company",
      "It asks you to log in or enter card data"
    ],
    todo: [
      "Do not click the link",
      "Open the official app or website by yourself",
      "Call the number written on the back of your card"
    ]
  },
  {
    id: "shop",
    name: "Fake online shops",
    color: "sun",
    story: "A page on Instagram sells a new phone for half the price, but only if you pay by wallet first.",
    flags: [
      "The price is much lower than everywhere else",
      "No clear address, phone or return policy",
      "Only transfer before delivery"
    ],
    todo: [
      "Search the page name + the word scam",
      "Ask for cash on delivery",
      "Look for real photos of customers"
    ]
  },
  {
    id: "prize",
    name: "Fake prizes and giveaways",
    color: "mint",
    story: "You get a message that you won a car or money, but you must pay a small fee first.",
    flags: [
      "You never joined any competition",
      "They ask for a fee to send the prize",
      "They want your ID or card photo"
    ],
    todo: [
      "Ignore and delete the message",
      "Never pay to receive a prize",
      "Report the account"
    ]
  },
  {
    id: "otp",
    name: "Code and wallet scams",
    color: "violet",
    story: "Someone calls and says they are from the bank. They ask for the code that you just received.",
    flags: [
      "They ask for an OTP, PIN or CVV",
      "They say it is an emergency",
      "They ask you to install an app"
    ],
    todo: [
      "Hang up immediately",
      "Never share a code with anyone",
      "Call the bank yourself"
    ]
  },
  {
    id: "job",
    name: "Fake job offers",
    color: "sun",
    story: "A job from home with a huge salary, but you must pay a registration fee at the start.",
    flags: [
      "Very high pay for easy work",
      "You pay money to get the job",
      "The interview is only on chat"
    ],
    todo: [
      "Real jobs never ask you to pay",
      "Check the company on LinkedIn",
      "Ask for an official contract"
    ]
  },
  {
    id: "fake-person",
    name: "Pretending to be someone you know",
    color: "pink",
    story: "A friend's hacked account sends you a strange video link, or a 'relative' asks for money urgently.",
    flags: [
      "The message style is not like your friend",
      "A link with no explanation",
      "Urgent money request"
    ],
    todo: [
      "Call the person on the phone",
      "Do not open the link",
      "Tell your friend that his account may be hacked"
    ]
  }
];
