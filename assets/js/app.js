const selectMovie=document.getElementById("selectMovie"); 




function onselectMovie(eve){ 
    let selectMovie= eve.target.value; 

  const allDivs=[...document.querySelectorAll('.all')]; 
      allDivs.forEach((div)=> div.classList.add('d-none'));

  const selMovie=[...document.querySelectorAll('.' +selectMovie)];
   selMovie.forEach((d)=>d.classList.remove('d-none'));    
  

}



selectMovie.addEventListener('change', onselectMovie);