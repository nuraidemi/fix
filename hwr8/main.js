   let inp = document.getElementById('inp');
let color = document.getElementById('color');
let btn = document.getElementById('btn');
let root = document.getElementById('root');

btn.onclick = () => {
    let data = {
        text: inp.value,
        col: color.value
    };

    localStorage.setItem('colorData', JSON.stringify(data));

    applyData();
};

const applyData = () => {
    let saved = localStorage.getItem('colorData');
    if (saved) {
        saved = JSON.parse(saved);

        document.body.style.backgroundColor = saved.col;
        root.innerText = saved.text; 
        root.style.color = "#fff";  
    }
}

applyData();
