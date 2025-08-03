let time=25*60;
let timerInterval=null;

const timerDisplay=document.querySelector("#timer");
const startbtn=document.querySelector("#button1");
const stopbtn=document.querySelector("#button2");
const resetbtn=document.querySelector("#button3");


function updateTimerDisplay(){
    let minutes=Math.floor(time/60);
    let seconds=time%60;

    timerDisplay.textContent=`${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;

}

function startTimer(){
    if(timerInterval===null){
        timerInterval=setInterval(()=>{
            if(time>0){
                time--;
                updateTimerDisplay();
            }else{
                clearInterval(timerInterval);
                timerInterval=null;
                alert("Time is up!Take break");
            }
        },1000);
    }
}

function stoptimer(){
    clearInterval(timerInterval);
        timerInterval= null;
    
}
function resetTimer(){
    clearInterval(timerInterval);
    timerInterval=null;
    time=25*60;
    updateTimerDisplay();
}

updateTimerDisplay();

startbtn.addEventListener("click",startTimer);
stopbtn.addEventListener("click",stoptimer);
resetbtn.addEventListener("click",resetTimer);