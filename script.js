let i = 0;
let imgArr = new Array();

imgArr[0] = "https://cdn.discordapp.com/attachments/1572067472331513900/1583151548731621701/IMG_0163.jpeg?ex=6b255846&is=6b2406c6&hm=f828a4ff37e7b50fbe762efe4478e9c93941bbc76dbaa77896c010d7835e9014&";
imgArr[1] = "https://cdn.discordapp.com/attachments/1572067472331513900/1583151549209776169/IMG_0164.jpeg?ex=6b255846&is=6b2406c6&hm=314e7c9c5550f1288d2322ac271deca0734e498d6d74c0155867beffec155a9d&";

function showImg1() {

    document.getElementById("frogimg1").src = imgArr[i];

    i = (i + 1) % 2;

}

let j = 0;
let imgArr2 = new Array();

imgArr2[0] = "https://cdn.discordapp.com/attachments/1572067472331513900/1583151549742456872/IMG_0165.jpeg?ex=6b255846&is=6b2406c6&hm=15e3cc5b72f281a2f91bc74d96fa6b226d63c3e0bfd7e494586ae2b658856a68&";
imgArr2[1] = "https://cdn.discordapp.com/attachments/1572067472331513900/1583151550304620688/IMG_0166.jpeg?ex=6b255847&is=6b2406c7&hm=78d6f26bf6c541789b7c6656d0df3573aed512b9afb068bbf0c87c92d6bc188d&";

function showImg2() {

    document.getElementById("frogimg2").src = imgArr2[j];

    j = (j + 1) % 2;

}

let k = 0;
let imgArr3 = new Array();

imgArr3[0] = "https://cdn.discordapp.com/attachments/1572067472331513900/1583151550753148928/IMG_0167.jpeg?ex=6b255847&is=6b2406c7&hm=29ec090c1a6106ce0c85759aa32007a0b94911ce7746be2d1611f76ec75e7c5d&";
imgArr3[1] = "https://cdn.discordapp.com/attachments/1572067472331513900/1583151551453593751/IMG_0168.jpeg?ex=6b255847&is=6b2406c7&hm=fb88d62f676aafd84f824579a842977b1241031984911ca47850f27f9f9ff8fd&";

function showImg3() {

    document.getElementById("frogimg3").src = imgArr3[k];

    k = (k + 1) % 2;

}

function show() {

    showImg1();
    showImg2();
    showImg3();

    setInterval(showImg1, 2000);
    setInterval(showImg2, 2000);
    setInterval(showImg3, 2000);

}

function frog1() {

    let a1 = document.getElementById("a1");

    a1.innerHTML = `
        <h3>外觀特徵</h3>
        <p>草綠色，體側有白線</p>

        <h3>分布地區</h3>
        <p>雲林、嘉義、臺南</p>

        <h3>生活習性</h3>
        <p>喜歡雨夜鳴叫</p>
    `;

}

function frog2() {

    let a2 = document.getElementById("a2");

    a2.innerHTML = `
        <h3>外觀特徵</h3>
        <p>草綠色背部、橘紅色大腿內側，腹部有黑色斑點</p>

        <h3>分布地區</h3>
        <p>全臺各地山區</p>

        <h3>生活習性</h3>
        <p>平時棲息於樹林</p>
    `;

}

function frog3() {

    let a3 = document.getElementById("a3");

    a3.innerHTML = `
        <h3>外觀特徵</h3>
        <p>淺綠背部、黃色腹部</p>

        <h3>分布地區</h3>
        <p>南投以北山區</p>

        <h3>生活習性</h3>
        <p>冬季挖洞繁殖</p>
    `;

}