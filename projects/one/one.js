const change=document.querySelector('body');
const buttons=document.querySelectorAll('.button');
buttons.forEach(function(button){
   button.addEventListener('click',function(e){
    console.log(e)
    console.log(e.target);
    if(e.target.id==='yellow'){
      change.style.backgroundColor=e.target.id;
   }
   if(e.target.id==='pink'){
      change.style.backgroundColor=e.target.id;
   }
   if(e.target.id==='white'){
      change.style.backgroundColor=e.target.id;
   }
   if(e.target.id==='red'){
      change.style.backgroundColor=e.target.id;
   }
});
});