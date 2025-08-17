const quote = document.querySelector("#quoteLine");
const author = document.querySelector("#author");
const newQuoteBtn = document.querySelector("#newQuoteBtn");
const tweetBtn = document.querySelector("#tweetBtn");

// const data = [
//   {
//     quote: "Elevate your selfhood so high, that before every decree ,God Himself asks you: tell Me, what is your desire?",
//     author: "Allama Iqbal",
//   },
//   {
//     quote: "Love is a disease, and unless it becomes chronic, it is not truly a disease—just a joke.",
//     author: "William Sheikhsphere",
//   },
//   {
//     quote: "Do what you can, with what you have, where you are.",
//     author: "Theodore Roosevelt",
//   },
//   {
//     quote: "It always seems impossible until it's done.",
//     author: "Nelson Mandela",
//   },
//   {
//     quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
//     author: "Winston Churchill",
//   },
// ];

// newQuoteBtn.addEventListener("click", () => {
//   const randomIndex = Math.floor(Math.random() * data.length);
//   const randomQuote = data[randomIndex];
//   quote.textContent = randomQuote.quote;
//   author.textContent = randomQuote.author;
// });

// Tweet Functionality
tweetBtn.addEventListener("click", () => {
  const currQuote = quote.textContent;
  const currAuthor = author.textContent;
  const tweetText = `${currQuote}-${currAuthor}`;
  console.log(tweetBtn);
  const twitterPostUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
  console.log(twitterPostUrl);
  window.open(twitterPostUrl, "_blank");
});

// With API
const getQuote = async () => {
  try {
    const response = await fetch("https://johndturn-quotableapiproxy.web.val.run/");
    console.log(response);
    const jsonData = await response.json();
    console.log(jsonData);
    quote.textContent = jsonData[0].content;
    author.textContent = jsonData[0].author;
  } catch (error) {
    console.log("Quote fetching error");
    
  }


};

newQuoteBtn.addEventListener("click",getQuote);
window.addEventListener("load",getQuote)

