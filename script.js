const secretPassword = "7years"; 
let i = 0;
let text = "بيبو... أجدع واحدة وسند في الـ 7 سنين اللي فاتوا ❤️";
let isPlaying = false;

function checkPassword(){
    let input = document.getElementById("passwordInput").value;
    if(input === secretPassword){
        document.getElementById("lockScreen").style.opacity = "0";
        setTimeout(() => {
            document.getElementById("lockScreen").style.display = "none";
            document.getElementById("navbar").style.display = "flex";
            document.getElementById("mainContent").style.display = "block";
            typingEffect();
        }, 1000);
    } else {
        document.getElementById("errorMsg").innerText = "الباسورد غلط يا بيبو 😉";
    }
}

function typingEffect(){
    if(i < text.length){
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++; setTimeout(typingEffect, 80);
    }
}

function showSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// تأثير القلوب عند فتح الرسالة
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    document.getElementById('hearts-container').appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

function revealSecret() {
    document.getElementById("secretMessage").classList.add("active");
    document.getElementById("revealBtn").style.display = "none";
    // ابدأ تساقط القلوب
    let heartInterval = setInterval(createHeart, 300);
    setTimeout(() => clearInterval(heartInterval), 10000); // يستمر 10 ثواني
}

function toggleMusic() {
    const audio = document.getElementById("bgMusic");
    const musicCard = document.querySelector(".music-card");
    if (isPlaying) {
        audio.pause();
        document.getElementById("btnIcon").innerHTML = "▶";
        musicCard.classList.remove("playing");
    } else {
        audio.play().catch(e => console.log("تحقق من مسار الأغنية"));
        document.getElementById("btnIcon").innerHTML = "⏸";
        musicCard.classList.add("playing");
    }
    isPlaying = !isPlaying;
}

function cinema() {
    const cinemaDiv = document.getElementById("cinemaEnd");
    cinemaDiv.style.display = "flex";
    const sentence = "إنتي أغلى حاجة في دنيتي يا بيبو.. Forever My Home ⭐";
    let j = 0;
    function type() {
        if (j < sentence.length) {
            document.getElementById("finalText").innerHTML += sentence.charAt(j);
            j++; setTimeout(type, 100);
        }
    }
    setTimeout(type, 1000);
}

function closeCinema() { document.getElementById("cinemaEnd").style.display = "none"; }
function fakeScan(){ document.getElementById("errorMsg").innerText = "تم التعرف على بصمة الجمال! اكتبي الباسورد ❤️"; }