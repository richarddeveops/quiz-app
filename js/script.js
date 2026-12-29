// Recall quiz: one question at a time, score tracking, and replay.
const result=document.getElementById("result");
const questions=[{question:"Which HTML element creates the largest heading?",options:["h1","p","head"],answer:0},{question:"Which CSS property changes text colour?",options:["font-size","color","padding"],answer:1},{question:"Which JavaScript keyword declares a block-scoped variable that can change?",options:["const","let","static"],answer:1},{question:"Which HTML element creates a hyperlink?",options:["a","link","href"],answer:0},{question:"Which method converts a JSON string into a JavaScript value?",options:["JSON.stringify()","JSON.parse()","JSON.write()"],answer:1}];
let questionIndex=0;let score=0;let finished=false;
// showQuestion: renders the current question and its available answers.
const showQuestion=()=>{if(questionIndex>=questions.length){finished=true;result.innerHTML="Quiz complete. Your score: "+score+" / "+questions.length+".<br><button onclick=\"restartQuiz()\">Try again</button>";return;}const question=questions[questionIndex];let output="<strong>Question "+(questionIndex+1)+" of "+questions.length+"</strong><p>"+question.question+"</p><select id=\"answer\"><option value=\"\">Choose an answer</option>";for(let i=0;i<question.options.length;i++){output+='<option value="'+i+'">'+question.options[i]+'</option>';}output+="</select>";result.innerHTML=output;};
// submitAnswer: validates the selection, updates the score, and advances the quiz.
const submitAnswer=()=>{if(finished){return;}const selectedValue=document.getElementById("answer").value;if(selectedValue===""){result.innerHTML+="<p>Select an answer before continuing.</p>";return;}const selected=Number(selectedValue);if(selected===questions[questionIndex].answer){score++;}questionIndex++;showQuestion();};
// restartQuiz: resets the score and returns to the first question.
const restartQuiz=()=>{questionIndex=0;score=0;finished=false;showQuestion();};
document.getElementById("controls").innerHTML='<button onclick="submitAnswer()">Submit answer</button>';
showQuestion();