var CH = [
  {name: "🧋 La Movie Tv", url: "https://la-movie-tv-copy-6bcea7e4.base44.app"}, 
  {name: "🧋 FUTURAMA TV", url: "https://cine-loop-247-copy-7efb5cf0.base44.app/"}, 
  {name: "🧋 BASS NATION Tv", url: "https://la-movie-tv-copy-99050b07.base44.app"}
 ];

 CH.forEach(canal => {
    let li = document.createElement('li');
    li.innerHTML = `<a class="DATA" href="${canal.url}">${canal.name}</a>`;
    Lista.appendChild(li);  
 });


    var LIST = document.querySelectorAll('#Lista li');
    
    var isMobile = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
 LIST.forEach(lis => {
   lis.onclick = (e) => {    
     e.preventDefault();  
       LIST.forEach(other => {
   other.style.border = '';
  other.style.color = '#4f7'; 
  other.style.background = '#001';
      });
 var Enlace = e.target.href;
 var Titulo = e.target.textContent;
     lis.style.color = '#7F05FF';
  lis.style.background = '#000';
lis.style.borderTop = '1px solid #4f3';
lis.style.borderBottom = '.1px solid #4f3';
   
      if (lis.textContent.includes('FUTURAMA')) {
    F.style.transform = "translate(0vh, -11vh)";
    F.style.height = "65vh";
    F.style.marginBottom = '-6vh';
    document.body.style.background = '#000016';   
             } else if (lis.textContent.includes('BASS NATION')) {
    F.style.transform = "translate(0vh, -3vh)";
    F.style.height = "62vh";
    F.style.marginBottom = '-3vh';
    document.body.style.background = '#08020f';   
             } else {
       F.style.width = "100%";
       F.style.height = "59vh";
       F.style.marginBottom = '0vh';
       F.style.transform = "none";
     document.body.style.background = '#08020f';
   }
       if (!isMobile) {
  window.location.href = Enlace;       
     } else {
        F.src = Enlace;
  var Titulo = Titulo.replace('🧋', '');
        H.textContent = Titulo;
      } 
    }
 })
 
   
   if (isMobile) {
         window.onload = () => {
    var ENLACES = document.querySelectorAll('#Lista li a');   
    
    var OBJ = Array.from(ENLACES).find(a => a.textContent.includes('FUTURAMA'));
    
         if (OBJ) {
       setTimeout(() => {
           OBJ.click();
       }, 2000) 
    }          
  }
          } else {
      F.src = 'https://la-movie-tv-copy-6bcea7e4.base44.app';
    H.textContent = 'La Movie Tv';
      }
 

        B.onclick = () => {
      Chat.style.display = Chat.style.display === "block" ? "none" : "block";
      
    if (Chat.style.display === "none") {
         B.style.color = 'blue';
      } else {
         B.style.color = '#4f3';
      }
   };
 
 
 
 
 
 
 
 