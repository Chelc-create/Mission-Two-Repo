console.log("Welcome to Meowscles Club Quiz");

// <!-----------------------Variable to store user's name -------------------------->
let savedUserName = "";

// <-----------------------Introduction Page -------------------------->
// <-----------------------Hide Quiz Initially -------------------------->
document.getElementById("quiz").style.display = "none";

// Start Quiz Button
const startButton = document.getElementById("start-btn");
startButton.addEventListener("click", (event) => {
  const userName = document.getElementById("nameInput").value.trim();
  const userAge = document.getElementById("ageInput").value.trim();
  const ageNumber = +userAge;

  // <-----------------------Name and Age Input -------------------------->
  if (userName === "" || userAge === "") {
    alert("Please enter your name and age to continue.");
    return;
  }
  //Save userame for later use in results
  savedUserName = userName;

  // <-----------------------Hide Introduction, show Quiz -------------------------->⭐
  document.getElementById("intro-container").style.display = "none";
  document.getElementById("quiz").style.display = "block";
});

// <-----------------------Quiz Navigation -------------------------->

let currentQuestion = 0; //Keeps track of which question is bein displayed

// Array of all question container IDs
const nextButton = document.querySelectorAll(".next-btn");
const questionIds = [
  "q1-container",
  "q2-container",
  "q3-container",
  "q4-container",
  "q5-container",
];
const questionsArray = ["q1", "q2", "q3", "q4", "q5"];

// <!-----------------------Next button -------------------------->⭐
nextButton.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log("Next button clicked");

// Validate Selected Answer Before Continuing
    let currentId = questionIds[currentQuestion];
    let name = currentId.split("-")[0];
    let selected = document.querySelector('input[name="' + name + '"]:checked'); //🚨🚨🚨
    if (!selected) {
      alert("Please choose an answer");
      return;
    }
    document.getElementById(currentId).style.display = "none";
    console.log("Hiding", currentId);

    currentQuestion++;
    if (currentQuestion < questionIds.length) {
      let nextId = questionIds[currentQuestion];
      document.getElementById(nextId).style.display = "block";
      console.log("Showing", nextId);
    }
  });
});

// <!-----------------------Back button -------------------------->
const backButton = document.querySelectorAll(".back-btn");
backButton.forEach(function (button) {
  button.addEventListener("click", function () {
    if (currentQuestion >= 0 && currentQuestion < questionIds.length) {
      let currentId = questionIds[currentQuestion];
      document.getElementById(currentId).style.display = "none";
      console.log("Hiding", currentId);

      currentQuestion--;
      let previousId = questionIds[currentQuestion];
      document.getElementById(previousId).style.display = "block";
      console.log("Showing", previousId);
    }
  });
});


//Altering Display Names
const displayNames = {
  ginger: "Senor-Ginger",
  mewyonce: "Mewyonce",
  amber: "Amber Stretch",
  meowgi: "Mr.Meowgi",
};

// <!-----------------------Submit button -------------------------->
document.getElementById("submit").addEventListener("click", function () {
  let allAnswered = true;

// Validate All Questions Are Answered Before Submitting
  questionsArray.forEach(function (element) {
    let selected = document.querySelector(
      'input[name="' + element + '"]:checked'
    );
    if (!selected) allAnswered = false;
  });
  if (!allAnswered) {
    alert("Please answer all questions before submitting.");
    return;
  }

  // <!-------------------- Calculating Results -----------------------> 
  //Initialise Scores
  let scores = {
    ginger: 0,
    mewyonce: 0,
    amber: 0,
    meowgi: 0,
  };
  // Go through each question and count trainer values 🚨🚨🚨
  questionsArray.forEach(function (questionName) {
    let selected = document.querySelector(
      'input[name="' + questionName + '"]:checked'
    );
    if (selected) {
      let value = selected.value;
      scores[value]++;
    } 
  });

  console.log("Final Scores:", scores);


  // <!-------------------- Finding the Top Score----------------------->
  const maxScore = Math.max(...Object.values(scores));
  const topTrainers = Object.keys(scores).filter(
    (trainer) => scores[trainer] === maxScore
  );

  //Hide quiz, Show results
  document.getElementById("quiz").style.display = "none";
  document.getElementById("resultsPage").style.display = "block";

  //Variables for results display
  let resultText = "";
  let imageSrc = "";
  let trainerInfo = "";


  // <!-------------------- Creating Imae Container----------------------->
  const imageContainer = document.getElementById("trainerImageContainer");
  imageContainer.innerHTML = ""; //removes images when retaking quiz, so it starts fresh

  // <!-------------------- Single vs Tie----------------------->

  if (topTrainers.length === 1) {
    //Single winner:
    const winner = topTrainers[0];
    const displayName = displayNames[winner];
    resultText = `Great Job, ${savedUserName}! 
    The trainer best matched for you is: ${displayName}`;

  //Showing Single Winner Image🚨🚨🚨
    if (winner === "ginger") {
      imageSrc = "images/senor-ginger.jpg";
      trainerInfo = "Ginger is calm, cozy, and loves yoga naps.";
    } else if (winner === "mewyonce") {
      imageSrc = "images/mewyonce.jpg";
      trainerInfo =
        "Mewyonce is sparkly, fun, and all about glittery workouts!";
    } else if (winner === "amber") {
      imageSrc = "images/amber-stretch.jpg";
      trainerInfo = "Amber is disciplined, strong, and form-focused.";
    } else if (winner === "meowgi") {
      imageSrc = "images/mr-meowgi.jpg";
      trainerInfo = "Meowgi is intense, serious, and loves a challenge.";
    }

    //Single Winner Images
    const img = document.createElement("img");
    img.src = imageSrc;
    img.alt = displayName;
    img.classList.add("trainer-image");
    imageContainer.appendChild(img);

    // <!-------------------- Tied SCore ----------------------->🪢
  } else {
    const displayList = topTrainers.map((key) => displayNames[key]);
    resultText = `UH OH ${savedUserName}!🫣 It's a tie between ${displayList.join(
      " and "
    )}`;
    trainerInfo = "Tough Choice! Who will you pick";

    //loop through each trainer and add their image🚨🚨🚨
    topTrainers.forEach(function (trainer1) {
      const img = document.createElement("img");

      if (trainer1 === "ginger") {
        img.src = "images/senor-ginger.jpg";
      } else if (trainer1 === "mewyonce") {
        img.src = "images/mewyonce.jpg";
      } else if (trainer1 === "amber") {
        img.src = "images/amber-stretch.jpg";
      } else if (trainer1 === "meowgi") {
        img.src = "images/mr-meowgi.jpg";
      }

      img.alt = displayNames[trainer1]; //makes it readable if img fails
      img.classList.add("trainer-image");
      imageContainer.appendChild(img); // 🚨🚨🚨adds it to the results area
    });
  }

  document.getElementById("resultsText").textContent = resultText;
  document.getElementById("trainerInfo").textContent = trainerInfo;
});

// <!--------------------- Restart Button----------------------->
document.getElementById("restartBtn").addEventListener("click", function () {
  currentQuestion = 0;
  // Show intro, hide quiz and results
  document.getElementById("intro-container").style.display = "block";
  document.getElementById("quiz").style.display = "none";
  document.getElementById("resultsPage").style.display = "none";

  // Reset all answers
  document
    .querySelectorAll("input[type=radio]")
    .forEach((input) => (input.checked = false));

  //Reset questions view (so only q1 shows next time)
  questionIds.forEach((id, index) => {
    document.getElementById(id).style.display = index === 0 ? "block" : "none";
  });
});
