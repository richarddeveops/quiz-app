// Recall quiz: one question at a time, score tracking, and replay.
const result=document.getElementById("result");
const questions=[{question:"Which HTML element creates the largest heading?",options:["h1","p","head"],answer:0},{question:"Which CSS property changes text colour?",options:["font-size","color","padding"],answer:1},{question:"Which JavaScript keyword declares a block-scoped variable that can change?",options:["const","let","static"],answer:1},{question:"Which HTML element creates a hyperlink?",options:["a","link","href"],answer:0},{question:"Which method converts a JSON string into a JavaScript value?",options:["JSON.stringify()","JSON.parse()","JSON.write()"],answer:1}];
let questionIndex=0;let score=0;let finished=false;
// showQuestion: handles one focused part of the application.
const showQuestion=()=>{if(questionIndex>=questions.length){finished=true;result.innerHTML="Quiz complete. Your score: "+score+" / "+questions.length+".<br><button onclick=\"restartQuiz()\">Try again</button>";return;}const question=questions[questionIndex];let output="<strong>Question "+(questionIndex+1)+" of "+questions.length+"</strong><p>"+question.question+"</p>";for(let i=0;i<question.options.length;i++){output+='<label class="answer-option"><input type="radio" name="answer" value="'+i+'"> '+question.options[i]+'</label><br>';}result.innerHTML=output;};
// submitAnswer: handles one focused part of the application.
const submitAnswer=()=>{if(finished){return;}const choices=document.getElementsByName("answer");let selected=-1;for(let i=0;i<choices.length;i++){if(choices[i].checked){selected=Number(choices[i].value);}}if(selected===-1){result.innerHTML+="<p>Select an answer before continuing.</p>";return;}if(selected===questions[questionIndex].answer){score++;}questionIndex++;showQuestion();};
// restartQuiz: handles one focused part of the application.
const restartQuiz=()=>{questionIndex=0;score=0;finished=false;showQuestion();};
document.getElementById("controls").innerHTML='<button onclick="submitAnswer()">Submit answer</button>';
showQuestion();