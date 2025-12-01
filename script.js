let question = document.querySelector(".question");
let cerealBtn = document.querySelector(".left");
let sandBtn = document.querySelector(".right");
let videoBtn = document.querySelector(".up");
let playBtn = document.querySelector(".down");
let pic = document.querySelector(".pic");
let heading = document.querySelector(".head");
let mowBtn = document.querySelector(".mow");
let arcBtn = document.querySelector(".arcade")



cerealBtn.addEventListener("click", function () {
  heading.innerHTML = "They enjoy cereal";
   question.innerHTML = "Benson sees them and wants them to mow the lawn after they finish eating but Mordecai and rigby already planned to go to the arcade."
  pic.src="regularCereal.jpg";
  sandBtn.style.display = "none";
  cerealBtn.style.display = "none";
  videoBtn.style.display = "none";
  playBtn.style.display = "none";
  arcBtn.style.display = "initial";
  mowBtn.style.display = "initial";
});

sandBtn.addEventListener("dblclick", function () {
  heading.innerHTML = "Yummy sandwich";
  question.innerHTML = "Their want to do something after they finish their sandwich. What should they do?"
  pic.src="regularCheese.jpg";
  sandBtn.style.display = "none";
  cerealBtn.style.display = "none";
videoBtn.style.display ="initial";
  playBtn.style.display = "initial";
  arcBtn.style.display = "none";
  mowBtn.style.display = "none";
});

videoBtn.addEventListener("mouseout", function () {
  heading.innerHTML = "Their watching videos";
  question.innerHTML = "Modricai beats rigby in a videogame."
  pic.src="regularVideo.gif";
   sandBtn.style.display = "none";
  cerealBtn.style.display = "none";
  videoBtn.style.display = "none";
  playBtn.style.display = "none";
  arcBtn.style.display = "none";
  mowBtn.style.display = "none";
});

playBtn.addEventListener("keydown", function () {
  heading.innerHTML = "Their watching videos";
   question.innerHTML = "Mordicai and Rigby are watching people fall on YouTube."
  pic.src="videoGames.jpg";
   sandBtn.style.display = "none";
  cerealBtn.style.display = "none";
  videoBtn.style.display = "none";
  playBtn.style.display = "none";
  arcBtn.style.display = "none";
  mowBtn.style.display = "none";
});

mowBtn.addEventListener("click", function () {
  heading.innerHTML = "Their mowing the lawn";
   question.innerHTML = "They are really bored now and regret mowing the lawn, but atleast they wont get fired."
  pic.src="mowLawn.jpg";
   sandBtn.style.display = "none";
  cerealBtn.style.display = "none";
  videoBtn.style.display = "none";
  playBtn.style.display = "none";
  arcBtn.style.display = "none";
  mowBtn.style.display = "none";
});

arcBtn.addEventListener("click", function () {
  heading.innerHTML = "Theyre at the arcade";
   question.innerHTML = "Mordicai and Rigby did not mow the lawn. Benson is going to fire them when they comeback from the arcade, atleast they got a new high score on Dig Doug."
  pic.src="regArcade.jpg";
   sandBtn.style.display = "none";
  cerealBtn.style.display = "none";
  videoBtn.style.display = "none";
  playBtn.style.display = "none";
  marcBtn.style.display = "none";
  mowBtn.style.display = "none";
});