const body = document.querySelector("body");
const colortext = document.querySelector(".colortxt");
const btn = document.querySelector(".colorbtn");
const n = 6;

const getCompChoice = () => {
        const hex = ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'];

        let result = "#"
        for(let i = 0; i < n; i++){
            const choice = Math.floor(Math.random() * 16);
            result += hex[choice];
        }

        return result;
}

btn.addEventListener("click", () => {
    let color = getCompChoice();
    colortext.innerText = color;
    body.style.backgroundColor = color;
})