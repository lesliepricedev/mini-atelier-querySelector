const title = document.querySelector(".title");
console.log(title);

title.textContent = "Profil de Shockobon";

const avatar = document.querySelector(".avatar");

avatar.src = "https://placecats.com/201/200 ";
avatar.alt = "Shockobon, un chat roux";

const bioNew = document.querySelector(".bio");

bioNew.textContent = "Shockobon est un adorable chat roux au pelage tout doux. Très gourmand et fan de siestes au soleil, il passe ses journées à ronronner et à réclamer des câlins."

const catSkills = document.querySelectorAll(".skills li");

catSkills.forEach((element) => {
 element.classList.add("highlight")});

 title.style.color = "steelblue";
 title.style.textAlign = "center";

