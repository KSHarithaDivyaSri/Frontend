let circularprogress=document.querySelector(".circular-progress-bar"),
progressValue=document.querySelector(".progress-value");
let progressStarValue=0,
progressEndValue=95,
speed=100;
let progress=setInterval(()=>{
    progressStarValue++;
    progressValue.textContent=`${progressStarValue}%`
    circularprogress.style.background=`  conic-gradient(#0652dd
    ${progressStartValue*3.6}deg,orange 0deg)`
    if(progressStartValue==progressEndValue) {
        clearInterval(progress)
    }
},speed);