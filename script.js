const welcome = document.getElementById("welcome");
const question = document.getElementById("question");
const password = document.getElementById("password");
const home = document.getElementById("home");

setTimeout(() => {
  welcome.classList.remove("active");
  question.classList.add("active");
}, 2500);

// Question logic
document.getElementById("noBtn").addEventListener("mouseover", () => {
  document.getElementById("noBtn").innerText = "Iya 😠";
});

document.getElementById("yesBtn").addEventListener("click", () => {
  question.classList.remove("active");
  password.classList.add("active");
});

// Password logic
document.getElementById("passBtn").addEventListener("click", () => {
  const pass = document.getElementById("passInput").value;
  const error = document.getElementById("passError");

  if (pass.toLowerCase() === "sayang") {
    password.classList.remove("active");
    home.classList.add("active");
  } else {
    error.innerText = "Salahhhh, masa lupa sih 😤";
  }
});

// Love floating animation
function createLove() {
  const love = document.createElement("div");
  love.classList.add("love");
  love.innerText = "♡";

  love.style.left = Math.random() * 100 + "vw";
  love.style.animationDuration = (4 + Math.random() * 3) + "s";

  document.body.appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 7000);
}

setInterval(createLove, 500);

function openLetter(num) {
  const title = document.getElementById("letterTitle");
  const text = document.getElementById("letterText");
  const box = document.getElementById("letterContent");

  box.classList.remove("hidden");

  if (num === 1) {
    title.innerText = "Kenapa aku suka kamu?";
    text.innerText = `
Honestly, aku bisa suka sama seseorang karena nyaman.
Dan sama kamu, bukan cuma nyaman, we actually click.
You make me feel safe, understood, and before I realized it,
that I fell into you so bad, every single day.

Kamu pinter banget bikin aku jatuh cinta terus.
Hal-hal kecil yang kamu lakuin itu always hits me right in the heart.
Sometimes I feel like I’m going crazy when I’m with you,
in the good way ofc.

Respon kamu yang lucu itu bikin aku makin jfmsjfjsk,
apalagi kalau kamu lagi mode mommy mommy…
I swear, my brain just shuts down.
MAKIN BIKIN AKU GA WARAS, YOU KNOW?

Kalau ditanya apa yang aku suka dari kamu?
Semua. Literally everything.

Aku suka cara kamu treat aku.
Cara kamu notice hal-hal kecil tentang aku.
Cara kamu bikin aku ngerasa disayang tanpa harus begging.

Aku suka ketika kamu babying aku,
dan yang paling nempel di kepalaku itu pas kamu nanya,
"Sayang, makannya banyak nggak hari ini?"

BRO I FELT SO LOVED.

Lalu, aku suka kamu yang clingy,
because it makes me feel wanted.
I love how you tease me,
I LOVE IT SO MUCH sounds sexy hehehe.

I love how being with you feels so natural,
like I don't have to pretend to be anyone else.

And you, you're such an angel.
So pretty it's unfair.

I love your eyes.
I love your eyebrows,
your nose,
your lips,
your voice.

I love the way you exist.

You mean so much more than you think.
Aku nggak tau gimana ceritanya ke depannya,
but I know one thing for sure:
that I always choose you.

Over and over again.

I love everything about you, baby. 🤍
    `;
  }
  else {
  title.innerText = "Sooo...";
  text.innerText = `
Mungkin aku belum mengenal kamu sejauh itu,
belum tau semua ceritamu.

But let me into you.
Let me know you slowly as you are.

Let me be someone you can come to.
Someone you don’t have to pretend with.
Someone who stays,
even when things get messy.

Aku mungkin nggak selalu tau harus ngapain,
tapi aku janji bakal selalu berusaha ngerti.

Aku mau belajar tentang kamu,
tentang cara kamu pengen dicintai,
tentang cara aku bisa jadi tempat yang aman buat kamu.

Because if you let me in,
I promise I won’t take it lightly.
I’ll take care of your heart
the best way I know how.

So…
with all my heart,
with all my intentions,
and with everything I have.

Would you be my last forever, Kern?
  `;
}

 box.scrollTop = 0;
}