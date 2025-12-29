function toggleMusic(){
const m=document.getElementById('bgm');
m.paused?m.play():m.pause();
}
function openLightbox(src){
const lb=document.getElementById('lightbox');
document.getElementById('lightbox-img').src=src;
lb.style.display='flex';
}
function closeLightbox(){
document.getElementById('lightbox').style.display='none';
}
