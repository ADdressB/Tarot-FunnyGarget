const tarotCards = [
    {
        id: 0,
        name: "愚者",
        nameEn: "The Fool",
        symbol: "🃏",
        upright: "新的开始、冒险精神、纯真无畏、自由灵魂",
        reversed: "鲁莽行事、缺乏方向、不切实际、逃避责任",
        meaning: "愚者代表着无限的可能性和新的旅程。他站在悬崖边缘，却毫无畏惧，象征着对未知的信任和勇气。这张牌提醒我们保持开放的心态，拥抱生活中的每一个机遇。"
    },
    {
        id: 1,
        name: "魔术师",
        nameEn: "The Magician",
        symbol: "🎭",
        upright: "创造力、意志力、技能展现、资源整合",
        reversed: "欺骗、操纵、才能浪费、缺乏方向",
        meaning: "魔术师象征着将想法转化为现实的能力。他一手指向天空，一手指向大地，代表着连接精神与物质世界的桥梁。这张牌提醒你，你拥有实现目标所需的一切工具。"
    },
    {
        id: 2,
        name: "女祭司",
        nameEn: "The High Priestess",
        symbol: "🌙",
        upright: "直觉、神秘、内在智慧、潜意识",
        reversed: "隐藏的议程、信息被隐瞒、脱离内在",
        meaning: "女祭司守护着神秘的知识和深层的智慧。她坐在两根柱子之间，代表着二元性的平衡。这张牌邀请你倾听内心的声音，探索潜意识的深处。"
    },
    {
        id: 3,
        name: "女皇",
        nameEn: "The Empress",
        symbol: "👑",
        upright: "丰饶、母性、创造力、自然之美",
        reversed: "创造力受阻、依赖他人、忽视自我",
        meaning: "女皇代表着大地母亲的能量，象征着丰饶与创造。她提醒我们欣赏生活中的美好，培育我们的事业和关系，让生命绽放出最美丽的光芒。"
    },
    {
        id: 4,
        name: "皇帝",
        nameEn: "The Emperor",
        symbol: "🏰",
        upright: "权威、结构、控制、父亲形象",
        reversed: "专制、僵化、过度控制、缺乏纪律",
        meaning: "皇帝代表着秩序、结构和权威。他坐在石座上，象征着稳固的基础和坚定的意志。这张牌提醒你建立秩序，承担责任，以理性的方式实现目标。"
    },
    {
        id: 5,
        name: "教皇",
        nameEn: "The Hierophant",
        symbol: "⛪",
        upright: "传统、精神指导、教育、信仰",
        reversed: "打破传统、个人信念、非常规方法",
        meaning: "教皇代表着精神智慧和传统价值。他是连接神圣与世俗的桥梁。这张牌提醒我们尊重传统，同时也要找到属于自己的精神道路。"
    },
    {
        id: 6,
        name: "恋人",
        nameEn: "The Lovers",
        symbol: "💕",
        upright: "爱情、和谐、关系、价值观选择",
        reversed: "不和谐、失衡、价值观冲突、错误选择",
        meaning: "恋人牌代表着爱与选择。它不仅象征着浪漫关系，也代表着人生中的重要抉择。这张牌提醒我们倾听内心，做出与真实自我相符的决定。"
    },
    {
        id: 7,
        name: "战车",
        nameEn: "The Chariot",
        symbol: "⚔️",
        upright: "意志力、决心、胜利、控制",
        reversed: "缺乏方向、侵略性、失控、受阻",
        meaning: "战车象征着通过意志和决心取得的胜利。驾驭者控制着两只斯芬克斯，代表着对立力量的统一。这张牌鼓励你坚定前行，克服一切障碍。"
    },
    {
        id: 8,
        name: "力量",
        nameEn: "Strength",
        symbol: "🦁",
        upright: "勇气、耐心、内在力量、温柔控制",
        reversed: "自我怀疑、软弱、缺乏自信",
        meaning: "力量牌展示了一个女人温柔地抚摸狮子。这象征着真正的力量来自于内心的平静和温柔。这张牌提醒你，你有足够的力量面对任何挑战。"
    },
    {
        id: 9,
        name: "隐士",
        nameEn: "The Hermit",
        symbol: "🏔️",
        upright: "内省、寻求真理、独处、指导",
        reversed: "孤立、孤独、退缩、拒绝帮助",
        meaning: "隐士手持灯笼站在山顶，代表着内在的探索和智慧的追寻。这张牌邀请你暂时远离喧嚣，在宁静中找到内心的答案。"
    },
    {
        id: 10,
        name: "命运之轮",
        nameEn: "Wheel of Fortune",
        symbol: "☸️",
        upright: "命运、转折点、机遇、循环",
        reversed: "厄运、抗拒改变、失控",
        meaning: "命运之轮象征着生命的循环和变迁。它提醒我们，生活总是在变化之中，好运和坏运都是暂时的。接受变化，顺应命运的流转。"
    },
    {
        id: 11,
        name: "正义",
        nameEn: "Justice",
        symbol: "⚖️",
        upright: "公正、真理、因果、法律",
        reversed: "不公正、不诚实、逃避责任",
        meaning: "正义女神手持天平，代表着公平和真理。这张牌提醒我们，每个行为都有其后果，真相终将大白。做出公正的决定，承担应有的责任。"
    },
    {
        id: 12,
        name: "倒吊人",
        nameEn: "The Hanged Man",
        symbol: "🙃",
        upright: "牺牲、新视角、等待、放下",
        reversed: "拖延、抵制、无谓牺牲",
        meaning: "倒吊人悬挂在树上，却面带平静。这象征着通过放下和牺牲获得新的视角。有时候，暂停和等待也是一种智慧。"
    },
    {
        id: 13,
        name: "死神",
        nameEn: "Death",
        symbol: "💀",
        upright: "结束、转变、过渡、新生",
        reversed: "抗拒改变、停滞、无法放下",
        meaning: "死神牌并不代表肉体的死亡，而是象征着一个阶段的结束和新的开始。它提醒我们，只有放下旧的，才能迎接新的生命。"
    },
    {
        id: 14,
        name: "节制",
        nameEn: "Temperance",
        symbol: "🏺",
        upright: "平衡、调和、耐心、适度",
        reversed: "失衡、过度、缺乏耐心",
        meaning: "天使将两杯水混合，代表着平衡与和谐。这张牌提醒我们在生活的各个方面寻找中庸之道，保持身心灵的和谐统一。"
    },
    {
        id: 15,
        name: "恶魔",
        nameEn: "The Devil",
        symbol: "😈",
        upright: "束缚、物质主义、诱惑、阴影自我",
        reversed: "解脱、打破束缚、面对阴影",
        meaning: "恶魔牌代表着我们内心的恐惧和欲望。它提醒我们，很多时候束缚我们的锁链是自己套上的。认识到这些束缚，你就能获得自由。"
    },
    {
        id: 16,
        name: "塔",
        nameEn: "The Tower",
        symbol: "🗼",
        upright: "突变、毁灭、启示、觉醒",
        reversed: "避免灾难、恐惧改变、延迟崩溃",
        meaning: "塔被闪电击中，象征着突如其来的改变。虽然这看起来像是灾难，但它往往是为了打破虚假的结构，让我们重建更坚实的基础。"
    },
    {
        id: 17,
        name: "星星",
        nameEn: "The Star",
        symbol: "⭐",
        upright: "希望、灵感、宁静、更新",
        reversed: "绝望、失去信心、脱离现实",
        meaning: "星星牌展示了一个女人在星空下倒水，象征着希望和更新。这张牌提醒我们，即使在最黑暗的时刻，星光依然指引着我们前进的方向。"
    },
    {
        id: 18,
        name: "月亮",
        nameEn: "The Moon",
        symbol: "🌕",
        upright: "幻觉、恐惧、潜意识、直觉",
        reversed: "释放恐惧、真相显现、克服困惑",
        meaning: "月亮照亮夜空，投下神秘的光芒。它代表着我们内心深处的恐惧和幻觉。这张牌提醒我们，事物可能并不像表面看起来那样，要相信直觉。"
    },
    {
        id: 19,
        name: "太阳",
        nameEn: "The Sun",
        symbol: "☀️",
        upright: "快乐、成功、活力、积极",
        reversed: "暂时的阴霾、过度乐观、延迟的成功",
        meaning: "太阳牌是塔罗牌中最积极的牌之一。它代表着光明、快乐和成功。这张牌提醒你，黑暗已经过去，光明正在照耀你的道路。"
    },
    {
        id: 20,
        name: "审判",
        nameEn: "Judgement",
        symbol: "📯",
        upright: "觉醒、重生、召唤、宽恕",
        reversed: "自我怀疑、拒绝召唤、逃避审视",
        meaning: "审判牌展示天使吹响号角，死者从坟墓中升起。这象征着精神的觉醒和重生。这张牌呼唤你审视过去，接受内心的召唤。"
    },
    {
        id: 21,
        name: "世界",
        nameEn: "The World",
        symbol: "🌍",
        upright: "完成、成就、圆满、旅程结束",
        reversed: "未完成、缺乏闭合、延迟成功",
        meaning: "世界牌代表着旅程的完成和目标的实现。花环中的人物象征着圆满和统一。这张牌告诉你，你已经完成了一个重要的循环，准备好迎接新的篇章。"
    }
];

const spreadConfigs = {
    single: {
        count: 1,
        positions: ["当前指引"],
        title: "单张牌占卜"
    },
    three: {
        count: 3,
        positions: ["过去", "现在", "未来"],
        title: "三张牌占卜"
    },
    celtic: {
        count: 3,
        positions: ["现状", "挑战", "结果"],
        title: "凯尔特十字牌阵"
    }
};

let currentSpread = null;
let selectedCards = [];
let revealedCount = 0;

const spreadCards = document.querySelectorAll('.spread-card');
const cardsContainer = document.getElementById('cardsContainer');
const instruction = document.getElementById('instruction');
const revealBtn = document.getElementById('revealBtn');
const resultSection = document.getElementById('resultSection');
const resultCards = document.getElementById('resultCards');
const resultInterpretation = document.getElementById('resultInterpretation');
const restartBtn = document.getElementById('restartBtn');
const particlesContainer = document.getElementById('particles');
const energyWave = document.getElementById('energyWave');

spreadCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    setTimeout(() => {
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 400 + index * 200);
    
    card.addEventListener('click', () => {
        spreadCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        currentSpread = card.dataset.spread;
        initializeCards();
        createMysticalBurst(card);
        playMagicSound();
    });
});

function initializeCards() {
    cardsContainer.innerHTML = '';
    selectedCards = [];
    revealedCount = 0;
    
    const config = spreadConfigs[currentSpread];
    instruction.innerHTML = `<span class="pulse-text">点击卡牌进行抽取，共需抽取 ${config.count} 张牌</span>`;
    revealBtn.style.display = 'none';
    resultSection.style.display = 'none';
    
    for (let i = 0; i < config.count; i++) {
        const cardElement = createCardElement(i);
        cardsContainer.appendChild(cardElement);
        
        setTimeout(() => {
            cardElement.classList.add('visible');
        }, 100 + i * 200);
    }
}

function createCardElement(index) {
    const card = document.createElement('div');
    card.className = 'tarot-card';
    card.dataset.index = index;
    card.innerHTML = `
        <div class="card-inner">
            <div class="card-back">
                <div class="card-back-design">
                    <span class="card-back-symbol">✧</span>
                </div>
            </div>
            <div class="card-front">
                <div class="card-image"></div>
                <div class="card-name"></div>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => selectCard(card, index));
    card.addEventListener('mouseenter', () => createHoverParticles(card));
    
    return card;
}

function selectCard(cardElement, index) {
    if (cardElement.classList.contains('selected')) return;
    if (selectedCards.length >= spreadConfigs[currentSpread].count) return;
    
    const randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)];
    const isReversed = Math.random() > 0.7;
    
    selectedCards.push({
        card: randomCard,
        reversed: isReversed,
        position: spreadConfigs[currentSpread].positions[index]
    });
    
    cardElement.classList.add('selected');
    
    const cardFront = cardElement.querySelector('.card-front');
    const cardImage = cardElement.querySelector('.card-image');
    const cardName = cardElement.querySelector('.card-name');
    
    cardImage.textContent = randomCard.symbol;
    cardName.textContent = randomCard.name + (isReversed ? ' (逆位)' : '');
    
    if (isReversed) {
        cardFront.style.transform = 'rotateY(180deg) rotate(180deg)';
    }
    
    createMysticalBurst(cardElement);
    triggerEnergyWave(cardElement);
    playFlipSound();
    
    setTimeout(() => {
        cardElement.classList.add('flipped');
    }, 300);
    
    const config = spreadConfigs[currentSpread];
    if (selectedCards.length === config.count) {
        instruction.innerHTML = '<span class="pulse-text">所有牌已抽取完成</span>';
        revealBtn.style.display = 'block';
        createCelebrationEffect();
    } else {
        instruction.innerHTML = `<span class="pulse-text">已抽取 ${selectedCards.length} 张，还需抽取 ${config.count - selectedCards.length} 张</span>`;
    }
}

revealBtn.addEventListener('click', showResults);

function showResults() {
    resultSection.style.display = 'block';
    resultCards.innerHTML = '';
    
    triggerFullScreenWave();
    
    selectedCards.forEach((selected, index) => {
        const resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        resultCard.innerHTML = `
            <div class="card-position">${selected.position}</div>
            <div class="tarot-card flipped visible">
                <div class="card-inner">
                    <div class="card-back">
                        <div class="card-back-design">
                            <span class="card-back-symbol">✧</span>
                        </div>
                    </div>
                    <div class="card-front" ${selected.reversed ? 'style="transform: rotateY(180deg) rotate(180deg)"' : ''}>
                        <div class="card-image">${selected.card.symbol}</div>
                        <div class="card-name">${selected.card.name}${selected.reversed ? ' (逆位)' : ''}</div>
                    </div>
                </div>
            </div>
        `;
        resultCards.appendChild(resultCard);
    });
    
    generateInterpretation();
    
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

function generateInterpretation() {
    const config = spreadConfigs[currentSpread];
    let interpretationHTML = `<h3 class="interpretation-title">${config.title} - 解读</h3><div class="interpretation-text">`;
    
    if (currentSpread === 'single') {
        const selected = selectedCards[0];
        interpretationHTML += `
            <p><strong>${selected.card.name}</strong>${selected.reversed ? '（逆位）' : ''}</p>
            <p>${selected.card.meaning}</p>
            <p><strong>关键词：</strong>${selected.reversed ? selected.card.reversed : selected.card.upright}</p>
        `;
    } else if (currentSpread === 'three') {
        selectedCards.forEach((selected, index) => {
            const positionNames = ['过去的影响', '现在的状况', '未来的趋势'];
            interpretationHTML += `
                <p><strong>${positionNames[index]} - ${selected.card.name}</strong>${selected.reversed ? '（逆位）' : ''}</p>
                <p>${selected.card.meaning}</p>
                <p><strong>关键词：</strong>${selected.reversed ? selected.card.reversed : selected.card.upright}</p>
            `;
        });
        
        interpretationHTML += `
            <p><strong>综合解读：</strong>从过去的${selectedCards[0].card.name}，到现在的${selectedCards[1].card.name}，再到未来的${selectedCards[2].card.name}，命运之轮正在转动。每一张牌都是你生命旅程中的一个篇章，它们相互关联，共同编织出你独特的人生故事。</p>
        `;
    } else if (currentSpread === 'celtic') {
        selectedCards.forEach((selected, index) => {
            interpretationHTML += `
                <p><strong>${selected.position} - ${selected.card.name}</strong>${selected.reversed ? '（逆位）' : ''}</p>
                <p>${selected.card.meaning}</p>
                <p><strong>关键词：</strong>${selected.reversed ? selected.card.reversed : selected.card.upright}</p>
            `;
        });
        
        interpretationHTML += `
            <p><strong>综合解读：</strong>当前的${selectedCards[0].card.name}揭示了你的现状，${selectedCards[1].card.name}代表着你面临的挑战，而${selectedCards[2].card.name}则预示着可能的结果。记住，塔罗牌揭示的是可能性的道路，未来始终掌握在你自己手中。</p>
        `;
    }
    
    interpretationHTML += '</div>';
    resultInterpretation.innerHTML = interpretationHTML;
}

restartBtn.addEventListener('click', () => {
    currentSpread = null;
    selectedCards = [];
    revealedCount = 0;
    
    spreadCards.forEach(c => c.classList.remove('selected'));
    cardsContainer.innerHTML = '';
    instruction.innerHTML = '<span class="pulse-text">请先选择上方的占卜牌阵</span>';
    revealBtn.style.display = 'none';
    resultSection.style.display = 'none';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function createMysticalBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const colors = ['#ffd700', '#c77dff', '#7b2cbf', '#00f0ff', '#fff'];
    
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        particle.style.boxShadow = `0 0 10px ${color}`;
        
        const size = 3 + Math.random() * 6;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        const angle = (Math.PI * 2 * i) / 25 + Math.random() * 0.5;
        const velocity = 80 + Math.random() * 120;
        const duration = 1 + Math.random() * 0.5;
        
        particle.style.animation = `particleFloat ${duration}s ease-out forwards`;
        
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'ease-out'
        });
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => particle.remove(), duration * 1000);
    }
}

function createHoverParticles(element) {
    if (Math.random() > 0.3) return;
    
    const rect = element.getBoundingClientRect();
    const x = rect.left + Math.random() * rect.width;
    const y = rect.top + Math.random() * rect.height;
    
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.background = Math.random() > 0.5 ? '#ffd700' : '#c77dff';
    particle.style.width = '3px';
    particle.style.height = '3px';
    particle.style.boxShadow = '0 0 8px currentColor';
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => particle.remove(), 2000);
}

function triggerEnergyWave(element) {
    const rect = element.getBoundingClientRect();
    const wave = document.createElement('div');
    wave.className = 'energy-wave';
    wave.style.left = (rect.left + rect.width / 2) + 'px';
    wave.style.top = (rect.top + rect.height / 2) + 'px';
    wave.style.transform = 'translate(-50%, -50%)';
    
    document.body.appendChild(wave);
    
    requestAnimationFrame(() => {
        wave.classList.add('active');
    });
    
    setTimeout(() => wave.remove(), 1000);
}

function triggerFullScreenWave() {
    const wave = document.createElement('div');
    wave.className = 'energy-wave';
    wave.style.left = '50%';
    wave.style.top = '50%';
    wave.style.transform = 'translate(-50%, -50%)';
    wave.style.zIndex = '1000';
    
    document.body.appendChild(wave);
    
    requestAnimationFrame(() => {
        wave.classList.add('active');
    });
    
    setTimeout(() => wave.remove(), 1000);
}

function createCelebrationEffect() {
    const colors = ['#ffd700', '#c77dff', '#7b2cbf', '#00f0ff', '#fff', '#d4af37'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = window.innerHeight + 20 + 'px';
            
            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = color;
            particle.style.boxShadow = `0 0 15px ${color}`;
            
            const size = 4 + Math.random() * 8;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            particlesContainer.appendChild(particle);
            
            const targetY = -100 - Math.random() * 200;
            const targetX = (Math.random() - 0.5) * 200;
            const duration = 2000 + Math.random() * 1000;
            
            particle.animate([
                { transform: 'translateY(0) scale(1)', opacity: 1 },
                { transform: `translate(${targetX}px, ${targetY}px) scale(0)`, opacity: 0 }
            ], {
                duration: duration,
                easing: 'ease-out'
            });
            
            setTimeout(() => particle.remove(), duration);
        }, i * 30);
    }
}

function playMagicSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
        oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.2);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {}
}

function playFlipSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.15);
        
        gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) {}
}

document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.92) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        
        const colors = ['#ffd700', '#c77dff', '#fff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        particle.style.boxShadow = `0 0 8px ${color}`;
        particle.style.width = '3px';
        particle.style.height = '3px';
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => particle.remove(), 2000);
    }
});

function createFloatingOrbs() {
    setInterval(() => {
        if (Math.random() > 0.85) {
            const orb = document.createElement('div');
            orb.className = 'particle';
            orb.style.left = Math.random() * window.innerWidth + 'px';
            orb.style.top = window.innerHeight + 10 + 'px';
            
            const colors = ['#ffd700', '#c77dff', '#7b2cbf', '#00f0ff'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            orb.style.background = `radial-gradient(circle, ${color}, transparent)`;
            orb.style.boxShadow = `0 0 20px ${color}`;
            
            const size = 8 + Math.random() * 15;
            orb.style.width = size + 'px';
            orb.style.height = size + 'px';
            
            particlesContainer.appendChild(orb);
            
            const duration = 4000 + Math.random() * 3000;
            const swayAmount = 50 + Math.random() * 100;
            
            orb.animate([
                { transform: 'translateY(0) translateX(0)', opacity: 0 },
                { transform: `translateY(-${window.innerHeight * 0.3}px) translateX(${swayAmount}px)`, opacity: 0.8 },
                { transform: `translateY(-${window.innerHeight * 0.6}px) translateX(-${swayAmount}px)`, opacity: 0.6 },
                { transform: `translateY(-${window.innerHeight}px) translateX(${swayAmount / 2}px)`, opacity: 0 }
            ], {
                duration: duration,
                easing: 'ease-in-out'
            });
            
            setTimeout(() => orb.remove(), duration);
        }
    }, 300);
}

createFloatingOrbs();

document.addEventListener('click', (e) => {
    if (e.target.closest('.spread-card') || e.target.closest('.tarot-card') || 
        e.target.closest('.reveal-btn') || e.target.closest('.restart-btn')) {
        return;
    }
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        
        const colors = ['#ffd700', '#c77dff', '#fff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        particle.style.boxShadow = `0 0 10px ${color}`;
        particle.style.width = '4px';
        particle.style.height = '4px';
        
        particlesContainer.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const velocity = 50 + Math.random() * 50;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        });
        
        setTimeout(() => particle.remove(), 800);
    }
});

console.log('%c✧ 神秘塔罗牌占卜 ✧', 'color: #ffd700; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px #ffd700;');
console.log('%c愿星光指引你的道路...', 'color: #c77dff; font-size: 14px;');
