var users = [
  {
    fullName: "Elon Musk",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg",
    profession: "Entrepreneur",
    description:
      "CEO of Tesla and SpaceX, focused on electric vehicles and space exploration.",
  },
  {
    fullName: "Sundar Pichai",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/d6/Sundar_Pichai_%282023%29.jpg",
    profession: "Tech Executive",
    description:
      "CEO of Google and Alphabet, leading innovation in AI and cloud computing.",
  },
  {
    fullName: "Virat Kohli",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/5e/Virat_Kohli_%28cropped%29.jpg",
    profession: "Cricketer",
    description:
      "Indian international cricketer and one of the greatest batsmen of modern era.",
  },
  {
    fullName: "Priyanka Chopra",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/0c/Priyanka_Chopra_2019.jpg",
    profession: "Actor & Producer",
    description:
      "International actress, singer, and film producer working in Bollywood and Hollywood.",
  },
];

var sum = "";
users.forEach(function (elem) {
  sum += `  <div class="card">
  <img src="${elem.image}">
  <h3>${elem.fullName
  }</h3>
  <h4>${elem.profession} </h4>
  <p>${elem.description} </p>
  </div>
`;
});

var main = document.querySelector("main");
main.innerHTML = sum;
