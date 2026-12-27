const questions=[
{
type:"multiple",
question:"What does HTML stand for?",
options:["Hyper Text Markup Language","High Text Machine Language","Hyper Tool Multi Language","Home Text Markup Language"],
correct:[0]
},
{
type:"multiple",
question:"Which language is used for styling web pages?",
options:["Python","CSS","Java","C++"],
correct:[1]
},
{
type:"multiple",
question:"Which language makes a website interactive?",
options:["HTML","CSS","JavaScript","SQL"],
correct:[2]
},
{
type:"multiple",
question:"Which tag is used to create a hyperlink?",
options:["<link>","<a>","<href>","<url>"],
correct:[1]
},
{
type:"multiple",
question:"Which symbol is used for single-line comments in JavaScript?",
options:["//","##","<!-- -->","**"],
correct:[0]
},
{
type:"checkbox",
question:"Which of the following are programming languages?",
options:["JavaScript","Python","HTML","Java"],
correct:[0,1,3]
},
{
type:"checkbox",
question:"Which of these are HTML tags?",
options:["<h1>","<p>","<body>","color"],
correct:[0,1,2]
},
{
type:"checkbox",
question:"Which CSS properties are used for styling?",
options:["color","margin","padding","print"],
correct:[0,1,2]
},
{
type:"fill",
question:"Which HTML tag is used to insert an image?",
correct:["img"]
},
{
type:"fill",
question:"Which keyword is used to declare a variable in JavaScript?",
correct:["let","var","const"]
}
];
let currentQuestion=0;
let score=0;
let answered=false;
function loadQuestion(){
answered=false;
let q=questions[currentQuestion];
document.getElementById("question-number").textContent=`Question ${currentQuestion+1}/10`;
document.getElementById("score").textContent=`Score: ${score}`;
document.getElementById("progress-bar").style.width=((currentQuestion+1)/10*100)+"%";
document.getElementById("question").textContent=q.question;
document.getElementById("type").textContent=q.type==="multiple"?"Multiple Choice":q.type==="checkbox"?"Select All Correct Answers":"Fill in the Blank";
document.getElementById("feedback").textContent="";
document.getElementById("answers").innerHTML="";
document.getElementById("submit-btn").disabled=false;
document.getElementById("next-btn").disabled=true;
if(q.type==="multiple"){
q.options.forEach((option,index)=>{
let btn=document.createElement("button");
btn.className="answer";
btn.textContent=option;
btn.onclick=()=>{
document.querySelectorAll(".answer").forEach(b=>b.classList.remove("selected"));
btn.classList.add("selected");
btn.dataset.index=index;
};
document.getElementById("answers").appendChild(btn);
});
}
else if(q.type==="checkbox"){
q.options.forEach((option,index)=>{
let label=document.createElement("label");
label.className="checkbox-option";
let input=document.createElement("input");
input.type="checkbox";
input.value=index;
label.appendChild(input);
label.appendChild(document.createTextNode(option));
document.getElementById("answers").appendChild(label);
});
}
else{
let input=document.createElement("input");
input.type="text";
input.id="fill-answer";
input.className="fill-input";
input.placeholder="Type your answer here...";
document.getElementById("answers").appendChild(input);
}
}
function submitAnswer(){
if(answered)return;
let q=questions[currentQuestion];
let selected=[];
if(q.type==="multiple"){
let btn=document.querySelector(".answer.selected");
if(!btn){
showMessage("Please select an answer.","red");
return;
}
selected=[Number(btn.dataset.index)];
}
else if(q.type==="checkbox"){
selected=[...document.querySelectorAll(".checkbox-option input:checked")].map(input=>Number(input.value));
if(selected.length===0){
showMessage("Please select at least one answer.","red");
return;
}
}
else{
let value=document.getElementById("fill-answer").value.trim().toLowerCase();
if(!value){
showMessage("Please enter your answer.","red");
return;
}
selected=[value];
}
let correct=q.type==="fill"?q.correct.includes(selected[0]):selected.length===q.correct.length&&selected.every(value=>q.correct.includes(value));
if(correct){
score++;
showMessage("Correct answer! Well done.","green");
}else{
let answerText=q.type==="fill"?q.correct[0]:q.correct.map(index=>q.options[index]).join(", ");
showMessage("Incorrect! Correct answer: "+answerText,"red");
}
answered=true;
document.getElementById("score").textContent=`Score: ${score}`;
document.getElementById("submit-btn").disabled=true;
document.getElementById("next-btn").disabled=false;
document.querySelectorAll(".answer,.checkbox-option input,#fill-answer").forEach(element=>element.disabled=true);
if(q.type==="multiple"){
document.querySelectorAll(".answer").forEach((btn,index)=>{
if(q.correct.includes(index))btn.classList.add("correct");
else if(btn.classList.contains("selected"))btn.classList.add("wrong");
});
}
else if(q.type==="checkbox"){
document.querySelectorAll(".checkbox-option").forEach((label,index)=>{
if(q.correct.includes(index))label.classList.add("correct");
else if(label.querySelector("input").checked)label.classList.add("wrong");
});
}
}
function showMessage(message,color){
let feedback=document.getElementById("feedback");
feedback.textContent=message;
feedback.style.color=color;
}
function nextQuestion(){
if(currentQuestion<questions.length-1){
currentQuestion++;
loadQuestion();
}else{
showResult();
}
}
function showResult(){
document.getElementById("quiz").classList.add("hidden");
document.getElementById("result").classList.remove("hidden");
let percentage=Math.round((score/questions.length)*100);
document.getElementById("percentage").textContent=percentage+"%";
document.getElementById("final-score").textContent=`Your score: ${score} out of 10`;
document.getElementById("result-message").textContent=percentage>=80?"Excellent work!":percentage>=50?"Good job! Keep practising.":"Keep learning and try again!";
}
function restartQuiz(){
currentQuestion=0;
score=0;
document.getElementById("quiz").classList.remove("hidden");
document.getElementById("result").classList.add("hidden");
loadQuestion();
}
loadQuestion();