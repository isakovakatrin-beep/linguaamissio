const blocks = document.querySelectorAll('.block:not(.text-block)');

// Массив с возможным контентом
const contentData = [
    { type: 'image', value: './assets/second-section/1.svg' },
    { type: 'image', value: './assets/second-section/2.svg' },
    { type: 'image', value: './assets/second-section/3.svg' },
    { type: 'image', value: './assets/second-section/4.svg' },
    { type: 'image', value: './assets/second-section/5.svg' },
    { type: 'image', value: './assets/second-section/6.svg' },
    { type: 'image', value: './assets/second-section/7.svg' },
    { type: 'image', value: './assets/second-section/8.svg' },
    { type: 'empty', value: '#000' },
    { type: 'empty', value: '#000' }, 
    { type: 'empty', value: '#000' },
    { type: 'empty', value: '#000' },
    { type: 'empty', value: '#000' },
    { type: 'empty', value: '#000' },
];



function shuffleBlocks() {
    blocks.forEach((block) => {
        const randomItem = contentData[Math.floor(Math.random() * contentData.length)];
        block.style.backgroundColor = 'transparent';
        block.style.backgroundImage = 'none';
        if (randomItem.type === 'empty') block.style.backgroundColor = randomItem.value;
        else if (randomItem.type === 'image') block.style.backgroundImage = `url('${randomItem.value}')`;
    })
}

window.addEventListener('keydown', (event) => {
    if (/^[a-zA-Z0-9а-яА-Я]$/.test(event.key)) {
        shuffleBlocks();
    }
})

shuffleBlocks();
