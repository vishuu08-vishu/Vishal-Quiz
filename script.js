document.addEventListener("DOMContentLoaded", () => {

  // ===== INDEX PAGE =====
  const nextBtn = document.getElementById("nextBtn");
  if(nextBtn){
    nextBtn.addEventListener("click", (e)=>{
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      if(username){
        localStorage.setItem("username", username);
        window.location.href = "select.html";
      } else {
        alert("Please enter your name!");
      }
    });
  }

  // ===== SELECT PAGE =====
  const userSpan = document.getElementById("user");
  if(userSpan) userSpan.textContent = localStorage.getItem("username") || "User";

  const schoolBtn = document.getElementById("schoolBtn");
  const collegeBtn = document.getElementById("collegeBtn");
  if(schoolBtn) schoolBtn.addEventListener("click", ()=>window.location.href="school.html");
  if(collegeBtn) collegeBtn.addEventListener("click", ()=>window.location.href="college.html");

  // ===== QUIZ PAGES =====
  const quizContainer = document.getElementById("quiz-container");
  const nextBtnQuiz = document.getElementById("next-btn");

  if(quizContainer && nextBtnQuiz){
    let currentQuestion=0;
    let score=0;
    let questionsGlobal=[];

    const schoolQuestions = [
      {q:"What does CPU stand for?", options:["Central Processing Unit","Computer Personal Unit","Central Power Unit","Control Processing Unit"], answer:0},
      {q:"What is the brain of the computer?", options:["CPU","RAM","Hard Disk","Monitor"], answer:0},
      {q:"Which device is used to input data?", options:["Keyboard","Monitor","Printer","Speaker"], answer:0},
      {q:"What is software?", options:["Programs","Hardware","CPU","Memory"], answer:0},
      {q:"Which is an operating system?", options:["Windows","HTML","Excel","Photoshop"], answer:0},
      {q:"Which is volatile memory?", options:["RAM","ROM","Hard Disk","SSD"], answer:0},
      {q:"What does HTML stand for?", options:["HyperText Markup Language","Hyper Transfer Markup Language","HighText Machine Language","None"], answer:0},
      {q:"Which is permanent storage?", options:["Hard Disk","RAM","Cache","Registers"], answer:0},
      {q:"Which is used to connect computers?", options:["Network","Monitor","Printer","Keyboard"], answer:0},
      {q:"Which is an input/output device?", options:["Touchscreen","RAM","CPU","Motherboard"], answer:0}
    ];

    const collegeQuestions = [
      {q:"What does CSS stand for?", options:["Cascading Style Sheets","Computer Style Sheets","Creative Style System","Colorful Style Sheets"], answer:0},
      {q:"Which HTML tag is used for a link?", options:["<a>","<link>","<href>","<l>"], answer:0},
      {q:"What does JS stand for?", options:["JavaScript","Java System","Just Script","Job Script"], answer:0},
      {q:"Which HTML attribute is used for inline styles?", options:["style","class","id","css"], answer:0},
      {q:"What does DOM stand for?", options:["Document Object Model","Data Object Model","Document Oriented Model","Digital Object Model"], answer:0},
      {q:"Which property changes text color in CSS?", options:["color","font","background-color","text-style"], answer:0},
      {q:"Which is a JavaScript framework?", options:["React","Photoshop","Excel","Word"], answer:0},
      {q:"Which HTML tag is for table row?", options:["<tr>","<td>","<table>","<th>"], answer:0},
      {q:"Which event occurs when a user clicks an element?", options:["onclick","onhover","onchange","onmouse"], answer:0},
      {q:"Which method is used to
