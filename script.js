const stars=document.getElementById("stars");

for (let i=0;i<150;i++){
    const star=document.createElement("div");

    star.className="star";

    const size=Math.random()*2+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random() *5+ "s";

    stars.appendChild(star);
}