// 先聲明 const 變數 = 值;
const myName = "凱睿";

document.querySelector("#nav-name").textContent = myName;
document.querySelector("#footer-name").textContent = myName;
document.querySelector("#title").textContent = `${myName}的個人網站`;

// ========

const moreButton = document.querySelector("#more-button");
const moreIntro = document.querySelector("#more-intro");

function toggleIntro() {
    moreIntro.classList.toggle("d-none");
    console.log('moreIntro.classList: ', moreIntro.classList)
}

moreButton.addEventListener("click", toggleIntro);