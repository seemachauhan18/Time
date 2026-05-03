// function timing(){
// const timer=document.getElementById('root');
// const now = new Date();

// const Indiantime=now.toLocaleTimeString();
// timer.innerHTML = Indiantime;
// }
// setInterval(timing,1000);




// const timer=document.getElementById('root');
// timer.style.fontSize = "100px";
// timer.style.display = "flex";
// timer.style.height = "100vh";
// timer.style.justifyContent = "center";
// timer.style.alignItems = "center";



function timing(){
    const timer = document.getElementById('root');
    const now = new Date();

    //time AM/PM
    const time= now.toLocaleTimeString('en-IN',{ 
        hour: 'numeric',
        minute: 'numeric',
        second : 'numeric',
        hour12 : true//enables AM/PM
})

   //Day
   const day = now.toLocaleDateString('en-IN',{weekday:'long'});

   //Date
   const date = now.toLocaleDateString('en-IN', {
    day:'numeric', 
    month: 'long', 
    year: "numeric"
   });


   timer.innerHTML =`
   <div>
     <div style="font-size:30px">${day}</div>
     <div style="font-size:30px">${date}</div>
     <div>${time}</div>
   </div>`
}

setInterval(timing, 1000);

//styling
const timer = document.getElementById('root');
timer.style.fontSize = "100px";
timer.style.display = "flex";
timer.style.height = "100vh";
timer.style.justifyContent = "center";
timer.style.alignItems = "center";