// script.js - D&D 5E 標準購點角色卡生成器 (完整版 + 整組重骰功能)

(function() {
    // ==================== 規則資料庫 ====================
    
    const pointCost = { 8:0, 9:1, 10:2, 11:3, 12:4, 13:5, 14:7, 15:9 };
    let baseStats = { str:8, dex:8, con:8, int:8, wis:8, cha:8 };
    
    // 金幣系統
    let currentGold = 120;
    
    // 已擁有的裝備
    let ownedWeapons = [];
    let ownedItems = [];
    let ownedArmor = "";
    let ownedShield = "";
    
    // 購物車暫存
    let cart = {};
    
    // 已選法術
    let selectedSpells = { cantrips: [], level1: [] };
    
    // 種族速度對照表
    const racialSpeed = {
        "矮人": 25,
        "半身人": 25,
        "侏儒": 25,
        "木精靈": 35,
        "人類": 30,
        "精靈": 30,
        "高等精靈": 30,
        "龍裔": 30,
        "提夫林": 30,
        "半精靈": 30
    };
    
    // 商店物品清單
    const shopItems = {
        weapons: [
            { name: "匕首", price: 2, desc: "1d4 穿刺", type: "weapon" },
            { name: "短劍", price: 10, desc: "1d6 穿刺", type: "weapon" },
            { name: "長劍", price: 15, desc: "1d8 揮砍", type: "weapon" },
            { name: "手斧", price: 5, desc: "1d6 揮砍", type: "weapon" },
            { name: "戰鎚", price: 15, desc: "1d8 鈍擊", type: "weapon" },
            { name: "長矛", price: 1, desc: "1d6 穿刺", type: "weapon" },
            { name: "短弓", price: 25, desc: "1d6 穿刺", type: "weapon" },
            { name: "長弓", price: 50, desc: "1d8 穿刺", type: "weapon" },
            { name: "輕弩", price: 25, desc: "1d8 穿刺", type: "weapon" },
            { name: "箭矢(20支)", price: 1, desc: "彈藥", type: "ammo" },
            { name: "法杖", price: 5, desc: "1d6 鈍擊/法器", type: "weapon" },
            { name: "魔法書", price: 50, desc: "法師必備", type: "item" },
          
        ],
        armors: [
            { name: "皮甲", price: 10, ac: 11, desc: "AC 11 + 敏捷", type: "armor" },
            { name: "鑲釘皮甲", price: 45, ac: 12, desc: "AC 12 + 敏捷", type: "armor" },
            { name: "鏈甲衫", price: 50, ac: 13, desc: "AC 13 + 敏捷(上限+2)", type: "armor" },
            { name: "鱗甲", price: 50, ac: 14, desc: "AC 14 + 敏捷(上限+2)", type: "armor" }
        ],
        items: [
            { name: "探險者套裝", price: 10, desc: "背包、睡袋等", type: "item" },
            { name: "法術材料包", price: 25, desc: "施法材料", type: "item" },
            { name: "盜賊工具", price: 25, desc: "開鎖、解陷阱", type: "item" },
            { name: "醫藥包", price: 5, desc: "穩定傷勢", type: "item" },
            { name: "治療藥水", price: 50, desc: "回復 2d4+2", type: "item" },
            { name: "照明棒(10支)", price: 1, desc: "照亮20呎", type: "item" },
            { name: "口糧(1天份)", price: 0.5, desc: "乾糧", type: "item" },
            { name: "長袍", price: 1, desc: "法師/術士常見服裝（非護甲）", type: "item" }
        ]
    };
    
    const allShopItems = [
        ...shopItems.weapons, ...shopItems.armors, ...shopItems.items,
        { name: "盾牌", price: 10, desc: "+2 AC", type: "shield" }
    ];
    
    // 職業熟練與最大技能數量
    const classProficiencies = {
        "野蠻人": { saves: ["str","con"], skillOptions: ["athletics","intimidation","survival","animal"], maxSkills: 2, spellAbility: null },
        "吟遊詩人": { saves: ["dex","cha"], skillOptions: ["acrobatics","deception","performance","persuasion","perception","insight"], maxSkills: 3, spellAbility: "魅力" },
        "牧師": { saves: ["wis","cha"], skillOptions: ["insight","medicine","persuasion","religion"], maxSkills: 2, spellAbility: "感知" },
        "德魯伊": { saves: ["int","wis"], skillOptions: ["nature","perception","survival","animal"], maxSkills: 2, spellAbility: "感知" },
        "戰士": { saves: ["str","con"], skillOptions: ["athletics","perception","animal","history"], maxSkills: 2, spellAbility: null },
        "武僧": { saves: ["str","dex"], skillOptions: ["acrobatics","athletics","perception","stealth"], maxSkills: 2, spellAbility: null },
        "聖騎士": { saves: ["wis","cha"], skillOptions: ["athletics","persuasion","insight","religion"], maxSkills: 2, spellAbility: "魅力" },
        "遊俠": { saves: ["str","dex"], skillOptions: ["athletics","nature","stealth","survival"], maxSkills: 3, spellAbility: "感知" },
        "遊蕩者": { saves: ["dex","int"], skillOptions: ["acrobatics","deception","investigation","perception","sleight","stealth"], maxSkills: 4, spellAbility: null },
        "術士": { saves: ["con","cha"], skillOptions: ["arcana","deception","persuasion","intimidation"], maxSkills: 2, spellAbility: "魅力" },
        "邪術師": { saves: ["wis","cha"], skillOptions: ["arcana","deception","intimidation","investigation"], maxSkills: 2, spellAbility: "魅力" },
        "法師": { saves: ["int","wis"], skillOptions: ["arcana","history","investigation","religion"], maxSkills: 2, spellAbility: "智力" }
    };
    
    const hitDice = {
        "野蠻人":12, "戰士":10, "聖騎士":10, "遊俠":10,
        "吟遊詩人":8, "牧師":8, "德魯伊":8, "武僧":8, "遊蕩者":8, "邪術師":8,
        "術士":6, "法師":6
    };
    
    const racialTraits = {
        "人類": "額外語言、任一技能熟練", "精靈": "黑暗視覺、精靈血統、冥想",
        "高等精靈": "黑暗視覺、額外戲法", "木精靈": "黑暗視覺、隱匿熟練",
        "矮人": "黑暗視覺、毒素抗性", "半身人": "幸運、勇敢",
        "龍裔": "龍族血統、龍息武器", "侏儒": "黑暗視覺、侏儒狡黠",
        "半精靈": "黑暗視覺、額外技能", "提夫林": "黑暗視覺、火焰抗性"
    };
    
    const classTraits = {
        "野蠻人": "怒氣、無甲防禦", "吟遊詩人": "施法、激勵骰",
        "牧師": "施法、神聖領域", "德魯伊": "施法、德魯伊語",
        "戰士": "戰鬥風格、回氣", "武僧": "無甲防禦、武術",
        "聖騎士": "神聖感知、聖療", "遊俠": "宿敵、自然探索者",
        "遊蕩者": "專業知識、偷襲", "術士": "施法、術法起源",
        "邪術師": "施法、魔能祈喚", "法師": "施法、奧術恢復"
    };
    
    function getRacialBonus(race) {
        const bonuses = {
            "人類": { str:1, dex:1, con:1, int:1, wis:1, cha:1 },
            "精靈": { dex:2, wis:1 }, "高等精靈": { dex:2, int:1 },
            "木精靈": { dex:2, wis:1 }, "矮人": { con:2, str:1 },
            "半身人": { dex:2, cha:1 }, "龍裔": { str:2, cha:1 },
            "侏儒": { int:2, con:1 }, "半精靈": { cha:2, str:1, dex:1 },
            "提夫林": { cha:2, int:1 }
        };
        return bonuses[race] || {};
    }
    
    const skills = {
        athletics: { name:"運動", attr:"str", category:"力量" },
        acrobatics: { name:"特技", attr:"dex", category:"敏捷" },
        sleight: { name:"巧手", attr:"dex", category:"敏捷" },
        stealth: { name:"隱匿", attr:"dex", category:"敏捷" },
        arcana: { name:"祕法", attr:"int", category:"智力" },
        history: { name:"歷史", attr:"int", category:"智力" },
        investigation: { name:"調查", attr:"int", category:"智力" },
        nature: { name:"自然", attr:"int", category:"智力" },
        religion: { name:"宗教", attr:"int", category:"智力" },
        animal: { name:"馴獸", attr:"wis", category:"感知" },
        insight: { name:"洞悉", attr:"wis", category:"感知" },
        medicine: { name:"醫療", attr:"wis", category:"感知" },
        perception: { name:"察覺", attr:"wis", category:"感知" },
        survival: { name:"求生", attr:"wis", category:"感知" },
        deception: { name:"欺瞞", attr:"cha", category:"魅力" },
        intimidation: { name:"威嚇", attr:"cha", category:"魅力" },
        performance: { name:"表演", attr:"cha", category:"魅力" },
        persuasion: { name:"說服", attr:"cha", category:"魅力" }
    };
    
    let skillProficiencies = {};
    let currentMaxSkills = 2;
    
    // DOM 元素
    const raceSelect = document.getElementById('raceSelect');
    const classSelect = document.getElementById('classSelect');
    const backgroundSelect = document.getElementById('backgroundSelect');
    const generateBtn = document.getElementById('generateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const copyBtn = document.getElementById('copyTextBtn');
    const pointsRemainingSpan = document.getElementById('pointsRemaining');
    const pointBuyWarning = document.getElementById('pointBuyWarning');
    const calcHpBtn = document.getElementById('calcHpBtn');
    const hpMaxInput = document.getElementById('hpMax');
    const hpCurrentInput = document.getElementById('hpCurrent');
    const spellAttackInput = document.getElementById('spellAttack');
    const spellDCInput = document.getElementById('spellDC');
    const spellAbilitySelect = document.getElementById('spellAbility');
    const goldAmountSpan = document.getElementById('goldAmount');
    const weaponInput = document.getElementById('weapon');
    const armorInput = document.getElementById('armor');
    const shieldInput = document.getElementById('shield');
    const itemsTextarea = document.getElementById('items');
    const featuresTextarea = document.getElementById('features');
    const acInput = document.getElementById('ac');
    const speedInput = document.getElementById('speed');
    const initiativeInput = document.getElementById('initiative');
    
    let statInputs = {};
    
    // ==================== Roll 點函數 ====================
    
    // 4d6 取最高 3 個
    function roll4d6k3() {
        const rolls = [];
        for (let i = 0; i < 4; i++) {
            rolls.push(Math.floor(Math.random() * 6) + 1);
        }
        const sorted = [...rolls].sort((a, b) => b - a);
        return sorted[0] + sorted[1] + sorted[2];
    }
    
    // 整組重骰
    function rollFullSet() {
        const newStats = {
            str: roll4d6k3(),
            dex: roll4d6k3(),
            con: roll4d6k3(),
            int: roll4d6k3(),
            wis: roll4d6k3(),
            cha: roll4d6k3()
        };
        
        // 更新 baseStats
        baseStats = newStats;
        
        // 更新輸入框
        for (let s in statInputs) {
            if (statInputs[s]) statInputs[s].value = baseStats[s];
        }
        
        // 更新所有相關數值
        updateRemainingPoints();
        updateAll();
        
        // 顯示 Roll 結果提示
        showRollSetResult(newStats);
    }
    
    // 顯示整組結果
    function showRollSetResult(stats) {
        const statNames = { str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '感知', cha: '魅力' };
        const resultText = Object.entries(stats).map(([key, val]) => `${statNames[key]}: ${val}`).join(' · ');
        
        // 移除舊提示
        const oldHint = document.querySelector('.roll-set-result');
        if (oldHint) oldHint.remove();
        
        // 在屬性面板上方顯示結果
        const container = document.querySelector('.card-panel .point-buy-info');
        if (container) {
            const hint = document.createElement('div');
            hint.className = 'roll-set-result';
            hint.style.background = '#efe2d0';
            hint.style.borderRadius = '16px';
            hint.style.padding = '0.5rem';
            hint.style.marginTop = '0.5rem';
            hint.style.fontSize = '0.8rem';
            hint.style.textAlign = 'center';
            hint.innerHTML = `🎲 骰點結果：${resultText}`;
            container.parentNode.insertBefore(hint, container.nextSibling);
            
            // 3 秒後消失
            setTimeout(() => hint.remove(), 4000);
        }
    }
    
    // ==================== 核心函數 ====================
    
    function getFinalStats() {
        const race = raceSelect.value;
        const racialBonus = getRacialBonus(race);
        let finals = {};
        for (let s in baseStats) {
            let bonus = racialBonus[s] || 0;
            if (race === '半精靈' && (s === 'str' || s === 'dex')) bonus += 1;
            finals[s] = Math.min(baseStats[s] + bonus, 20);
        }
        return finals;
    }
    
    function getModifiers() {
        const finals = getFinalStats();
        let mods = {};
        for (let s in finals) mods[s] = Math.floor((finals[s] - 10) / 2);
        return mods;
    }
    
    function updateSpeedByRace() {
        const race = raceSelect.value;
        const speed = racialSpeed[race] || 30;
        speedInput.value = `${speed} 呎`;
    }
    
    function updateInitiative() {
        const mods = getModifiers();
        const dexMod = mods.dex || 0;
        initiativeInput.value = dexMod >= 0 ? `+${dexMod}` : `${dexMod}`;
    }
    
    function updateSpellAbilityByClass() {
        const className = classSelect.value;
        const prof = classProficiencies[className];
        if (prof && prof.spellAbility) {
            spellAbilitySelect.value = prof.spellAbility;
        }
        updateSpellStats();
    }
    
    function updateGoldDisplay() {
        goldAmountSpan.innerText = currentGold;
    }
    
    function updateAC() {
        let ac = 10;
        const mods = getModifiers();
        if (ownedArmor) {
            const armor = shopItems.armors.find(a => a.name === ownedArmor);
            if (armor) {
                ac = armor.ac;
                if (armor.name !== "皮甲") {
                    ac = Math.min(ac + (mods.dex || 0), armor.name === "鏈甲衫" ? 15 : (armor.name === "鱗甲" ? 16 : ac + (mods.dex || 0)));
                } else {
                    ac = armor.ac + (mods.dex || 0);
                }
            }
        } else {
            ac = 10 + (mods.dex || 0);
        }
        if (ownedShield === "盾牌") ac += 2;
        acInput.value = ac;
    }
    
    function updateEquipmentDisplay() {
        weaponInput.value = ownedWeapons.length > 0 ? ownedWeapons.join(", ") : "";
        armorInput.value = ownedArmor || "";
        shieldInput.value = ownedShield || "";
        itemsTextarea.value = ownedItems.join(", ");
    }
    
    function updateOwnedItemsList() {
        const container = document.getElementById('ownedItemsList');
        if (!container) return;
        const allOwned = [
            ...ownedWeapons.map(w => ({ name: w, type: "weapon" })),
            ownedArmor ? [{ name: ownedArmor, type: "armor" }] : [],
            ownedShield ? [{ name: ownedShield, type: "shield" }] : [],
            ...ownedItems.map(i => ({ name: i, type: "item" }))
        ].flat();
        
        if (allOwned.length === 0) {
            container.innerHTML = '<span style="color:#9b7a5a;">暫無裝備</span>';
            return;
        }
        container.innerHTML = allOwned.map(item => `
            <div style="display:inline-block; background:#efe6d6; border-radius:20px; padding:0.2rem 0.6rem; margin:0.2rem;">
                ${item.name}
                <button class="sell-btn" data-name="${item.name}" data-type="${item.type}">賣回</button>
            </div>
        `).join('');
        
        document.querySelectorAll('.sell-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                const type = btn.dataset.type;
                sellItem(name, type);
            });
        });
    }
    
    function sellItem(name, type) {
        const item = allShopItems.find(i => i.name === name);
        if (!item) return;
        
        if (type === "weapon") {
            const index = ownedWeapons.indexOf(name);
            if (index !== -1) ownedWeapons.splice(index, 1);
        } else if (type === "armor") {
            ownedArmor = "";
        } else if (type === "shield") {
            ownedShield = "";
        } else if (type === "item") {
            const index = ownedItems.indexOf(name);
            if (index !== -1) ownedItems.splice(index, 1);
        }
        
        currentGold += item.price;
        updateGoldDisplay();
        updateEquipmentDisplay();
        updateOwnedItemsList();
        updateAC();
    }
    
    // 購物車功能
    function addToCart(item) {
        const key = item.name;
        if (cart[key]) {
            cart[key].quantity++;
        } else {
            cart[key] = { ...item, quantity: 1 };
        }
        updateCartDisplay();
        updateCartQuantitiesDisplay();
    }
    
    function removeFromCart(itemName) {
        if (cart[itemName]) {
            cart[itemName].quantity--;
            if (cart[itemName].quantity <= 0) {
                delete cart[itemName];
            }
        }
        updateCartDisplay();
        updateCartQuantitiesDisplay();
    }
    
    function getCartTotal() {
        let total = 0;
        for (let key in cart) {
            total += cart[key].price * cart[key].quantity;
        }
        return total;
    }
    
    function updateCartDisplay() {
        const cartItemsDiv = document.getElementById('cartItems');
        const cartTotalSpan = document.getElementById('cartTotal');
        
        const cartKeys = Object.keys(cart);
        if (cartKeys.length === 0) {
            cartItemsDiv.innerHTML = '暫無物品';
            cartTotalSpan.innerText = '0';
            return;
        }
        
        cartItemsDiv.innerHTML = cartKeys.map(key => {
            const item = cart[key];
            return `
                <div class="cart-item">
                    <span>${item.name} x${item.quantity}</span>
                    <span>${item.price * item.quantity} GP</span>
                    <button class="cart-remove-btn" data-name="${item.name}">移除</button>
                </div>
            `;
        }).join('');
        
        cartTotalSpan.innerText = getCartTotal();
        
        document.querySelectorAll('.cart-remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.dataset.name;
                delete cart[name];
                updateCartDisplay();
            });
        });
    }
    
    function confirmPurchase() {
        const total = getCartTotal();
        if (total > currentGold) {
            alert(`金幣不足！需要 ${total} GP，只剩 ${currentGold} GP`);
            return;
        }
        
        let hasArmorInCart = false;
        let hasShieldInCart = false;
        for (let key in cart) {
            const item = cart[key];
            if (item.type === "armor") hasArmorInCart = true;
            if (item.type === "shield") hasShieldInCart = true;
        }
        
        if (hasArmorInCart && ownedArmor) {
            alert(`你已經擁有護甲「${ownedArmor}」，不能再購買其他護甲！`);
            return;
        }
        if (hasShieldInCart && ownedShield) {
            alert(`你已經擁有盾牌，不能再購買第二個！`);
            return;
        }
        
        currentGold -= total;
        updateGoldDisplay();
        
        for (let key in cart) {
            const item = cart[key];
            for (let i = 0; i < item.quantity; i++) {
                if (item.type === "weapon" || item.type === "ammo") {
                    ownedWeapons.push(item.name);
                } else if (item.type === "armor") {
                    ownedArmor = item.name;
                } else if (item.type === "shield") {
                    ownedShield = item.name;
                } else if (item.type === "item") {
                    ownedItems.push(item.name);
                }
            }
        }
        
        const weaponCount = {};
        ownedWeapons.forEach(w => { weaponCount[w] = (weaponCount[w] || 0) + 1; });
        ownedWeapons = Object.entries(weaponCount).map(([name, count]) => count > 1 ? `${name} x${count}` : name);
        
        cart = {};
        updateCartDisplay();
        updateEquipmentDisplay();
        updateOwnedItemsList();
        updateAC();
        
        alert(`購買完成！共花費 ${total} GP`);
    }
    
    function clearCart() {
        if (Object.keys(cart).length > 0 && confirm('確定要清空購物車嗎？')) {
            cart = {};
            updateCartDisplay();
        }
    }
    
    function resetShop() {
        if (confirm('確定要重置所有購買嗎？這會清空所有裝備並恢復金幣到 120 GP。')) {
            currentGold = 120;
            ownedWeapons = [];
            ownedItems = [];
            ownedArmor = "";
            ownedShield = "";
            cart = {};
            updateGoldDisplay();
            updateCartDisplay();
            updateEquipmentDisplay();
            updateOwnedItemsList();
            updateAC();
        }
    }
    
    function buildShop() {
        const container = document.getElementById('shopContainer');
        if (!container) return;
        
        const categories = [
            { title: "⚔️ 武器", items: shopItems.weapons },
            { title: "🛡️ 護甲", items: shopItems.armors },
            { title: "🎒 冒險用品", items: shopItems.items },
            { title: "🛡️ 盾牌", items: [{ name: "盾牌", price: 10, desc: "+2 AC", type: "shield" }] }
        ];
        
        container.innerHTML = categories.map(cat => `
            <div class="shop-category">
                <h3>${cat.title}</h3>
                ${cat.items.map(item => `
                    <div class="shop-item">
                        <div class="shop-item-info">
                            <span class="shop-item-name">${item.name}</span>
                            <span class="shop-item-desc">${item.desc}</span>
                        </div>
                        <span class="shop-item-price">${item.price} GP</span>
                        <div class="shop-item-controls">
                            <button class="cart-minus" data-name="${item.name}">-</button>
                            <span id="qty_${item.name.replace(/\s/g, '_')}">0</span>
                            <button class="cart-plus" data-name="${item.name}">+</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('');
        
        allShopItems.forEach(item => {
            const minusBtn = document.querySelector(`.cart-minus[data-name="${item.name}"]`);
            const plusBtn = document.querySelector(`.cart-plus[data-name="${item.name}"]`);
            if (minusBtn) {
                minusBtn.addEventListener('click', () => {
                    if (cart[item.name] && cart[item.name].quantity > 0) {
                        removeFromCart(item.name);
                    }
                });
            }
            if (plusBtn) {
                plusBtn.addEventListener('click', () => {
                    addToCart(item);
                });
            }
        });
    }
    
    function updateCartQuantitiesDisplay() {
        for (let key in cart) {
            const span = document.getElementById(`qty_${key.replace(/\s/g, '_')}`);
            if (span) span.innerText = cart[key].quantity;
        }
    }
    
    // 法術系統
    function updateSpellSelector() {
        const className = classSelect.value;
        const spells = getSpellsForClass(className);
        const slotsInfo = getSpellSlotsInfo(className);
        const container = document.getElementById('spellSelector');
        const slotsDisplay = document.getElementById('spellSlotsDisplay');
        const spellInfo = document.getElementById('spellInfo');
        
        if (!container) return;
        
        if (!slotsInfo.hasSpells) {
            spellInfo.innerHTML = `<div class="mod-note">${slotsInfo.message}</div>`;
            slotsDisplay.innerHTML = '';
            container.innerHTML = '';
            document.getElementById('selectedSpellsList').innerHTML = '暫無';
            return;
        }
        
        spellInfo.innerHTML = `<div class="mod-note">施法屬性：${spells.spellcastingAbility || classProficiencies[className]?.spellAbility || '魅力'}</div>`;
        slotsDisplay.innerHTML = `<div class="mod-note">${slotsInfo.message}</div>`;
        
        let html = '';
        
        if (spells.cantrips && spells.cantrips.length > 0) {
            html += `
                <div class="spell-category">
                    <div class="spell-category-header">
                        <span>🎭 戲法 (可選 ${Math.min(3, spells.cantrips.length)} 個)</span>
                        <span class="toggle-icon">▼</span>
                    </div>
                    <div class="spell-category-content">
                        ${spells.cantrips.map(spell => `
                            <div class="spell-item">
                                <input type="checkbox" class="spell-check" data-type="cantrip" data-name="${spell.name}" ${selectedSpells.cantrips.includes(spell.name) ? 'checked' : ''}>
                                <span class="spell-name">${spell.name}</span>
                                <span class="spell-desc">${spell.desc}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        if (spells.level1 && spells.level1.length > 0) {
            html += `
                <div class="spell-category">
                    <div class="spell-category-header">
                        <span>✨ 1環法術 (可選 ${Math.min(2, spells.level1.length)} 個)</span>
                        <span class="toggle-icon">▼</span>
                    </div>
                    <div class="spell-category-content">
                        ${spells.level1.map(spell => `
                            <div class="spell-item">
                                <input type="checkbox" class="spell-check" data-type="level1" data-name="${spell.name}" ${selectedSpells.level1.includes(spell.name) ? 'checked' : ''}>
                                <span class="spell-name">${spell.name}</span>
                                <span class="spell-desc">${spell.desc}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        container.innerHTML = html;
        
        document.querySelectorAll('.spell-category-header').forEach(header => {
            header.addEventListener('click', () => {
                const content = header.nextElementSibling;
                content.classList.toggle('open');
                const icon = header.querySelector('.toggle-icon');
                icon.innerText = content.classList.contains('open') ? '▲' : '▼';
            });
            header.nextElementSibling.classList.add('open');
        });
        
        const maxCantrips = Math.min(3, spells.cantrips?.length || 0);
        const maxLevel1 = Math.min(2, spells.level1?.length || 0);
        
        document.querySelectorAll('.spell-check').forEach(cb => {
            cb.addEventListener('change', (e) => {
                const type = cb.dataset.type;
                const name = cb.dataset.name;
                const isChecked = cb.checked;
                
                if (type === 'cantrip') {
                    if (isChecked && selectedSpells.cantrips.length >= maxCantrips) {
                        alert(`你只能選擇 ${maxCantrips} 個戲法！`);
                        cb.checked = false;
                        return;
                    }
                    if (isChecked) {
                        selectedSpells.cantrips.push(name);
                    } else {
                        selectedSpells.cantrips = selectedSpells.cantrips.filter(n => n !== name);
                    }
                } else if (type === 'level1') {
                    if (isChecked && selectedSpells.level1.length >= maxLevel1) {
                        alert(`你只能選擇 ${maxLevel1} 個 1環法術！`);
                        cb.checked = false;
                        return;
                    }
                    if (isChecked) {
                        selectedSpells.level1.push(name);
                    } else {
                        selectedSpells.level1 = selectedSpells.level1.filter(n => n !== name);
                    }
                }
                updateSelectedSpellsDisplay();
            });
        });
        
        updateSelectedSpellsDisplay();
    }
    
    function updateSelectedSpellsDisplay() {
        const container = document.getElementById('selectedSpellsList');
        const spellsList = [...selectedSpells.cantrips.map(s => `🎭 ${s}`), ...selectedSpells.level1.map(s => `✨ ${s}`)];
        container.innerHTML = spellsList.length > 0 ? spellsList.join('<br>') : '暫無';
    }
    
    function resetSpells() {
        selectedSpells = { cantrips: [], level1: [] };
        updateSpellSelector();
    }
    
    function updateSaves() {
        const className = classSelect.value;
        const profs = classProficiencies[className] || { saves: [] };
        const mods = getModifiers();
        const profBonus = 2;
        const saveMap = { str:"saveStr", dex:"saveDex", con:"saveCon", int:"saveInt", wis:"saveWis", cha:"saveCha" };
        for (let [attr, id] of Object.entries(saveMap)) {
            let total = mods[attr] + (profs.saves.includes(attr) ? profBonus : 0);
            document.getElementById(id).innerText = total >= 0 ? `+${total}` : `${total}`;
        }
    }
    
    function getSelectedSkillCount() {
        let count = 0;
        for (let id in skillProficiencies) if (skillProficiencies[id]) count++;
        return count;
    }
    
    function updateSkillCheckboxDisabled() {
        const selectedCount = getSelectedSkillCount();
        const isAtMax = selectedCount >= currentMaxSkills;
        document.querySelectorAll('.skill-prof-check').forEach(cb => {
            const isChecked = skillProficiencies[cb.dataset.skill];
            cb.disabled = (isAtMax && !isChecked);
        });
    }
    
    function updateSkillCountDisplay() {
        const selectedCount = getSelectedSkillCount();
        let hintDiv = document.getElementById('skillCountHint');
        if (!hintDiv) {
            const container = document.getElementById('skillsAccordion');
            if (container && container.parentNode) {
                hintDiv = document.createElement('div');
                hintDiv.id = 'skillCountHint';
                hintDiv.className = 'mod-note';
                hintDiv.style.marginTop = '0.5rem';
                hintDiv.style.padding = '0.3rem';
                hintDiv.style.background = '#efe6d6';
                hintDiv.style.borderRadius = '16px';
                hintDiv.style.textAlign = 'center';
                container.parentNode.insertBefore(hintDiv, container.nextSibling);
            }
        }
        if (hintDiv) {
            hintDiv.innerHTML = `📌 技能熟練數量：${selectedCount} / ${currentMaxSkills} ${selectedCount >= currentMaxSkills ? '（已達上限）' : '（還可選擇 ' + (currentMaxSkills - selectedCount) + ' 個）'}`;
            hintDiv.style.color = selectedCount >= currentMaxSkills ? '#c44' : '#7a5a44';
        }
    }
    
    function onSkillCheckboxChange(skillId, checkbox) {
        const newChecked = checkbox.checked;
        const currentCount = getSelectedSkillCount();
        
        if (newChecked && currentCount >= currentMaxSkills) {
            checkbox.checked = false;
            alert(`你只能選擇 ${currentMaxSkills} 個技能熟練！請先取消其他技能再選擇。`);
            return;
        }
        
        skillProficiencies[skillId] = checkbox.checked;
        updateAllSkills();
        updateSkillCheckboxDisabled();
        updateSkillCountDisplay();
    }
    
    function updateAllSkills() {
        const mods = getModifiers();
        const profBonus = 2;
        for (let id in skills) {
            const skill = skills[id];
            const value = mods[skill.attr] + (skillProficiencies[id] ? profBonus : 0);
            const span = document.getElementById(`skill_${id}`);
            if (span) span.innerText = value >= 0 ? `+${value}` : `${value}`;
        }
    }
    
    function updateSpellStats() {
        const spellAttr = spellAbilitySelect.value;
        const attrMap = { '智力':'int', '感知':'wis', '魅力':'cha' };
        const attr = attrMap[spellAttr];
        const mod = getModifiers()[attr] || 0;
        spellAttackInput.value = `+${mod + 2}`;
        spellDCInput.value = 8 + 2 + mod;
    }
    
  function suggestHP() {
    const dice = hitDice[classSelect.value] || 8;
    const conMod = getModifiers().con || 0;
    const newMax = dice + conMod;
    hpMaxInput.value = newMax;
    
    // 如果當前生命值為空、0、或等於舊的上限值，則同步更新
    const currentHp = parseInt(hpCurrentInput.value);
    const oldMax = parseInt(hpMaxInput.getAttribute('data-old-max')) || 0;
    
    if (isNaN(currentHp) || currentHp === 0 || currentHp === oldMax) {
        hpCurrentInput.value = newMax;
    }
    
    // 記錄當前上限值，供下次比較
    hpMaxInput.setAttribute('data-old-max', newMax);
}
    
    function updateFeatures() {
        const race = raceSelect.value;
        const className = classSelect.value;
        featuresTextarea.value = `【種族】${race}：${racialTraits[race] || ""}\n【職業】${className}：${classTraits[className] || ""}`;
    }
    
    function buildStatsUI() {
        const grid = document.getElementById('statsGrid');
        const stats = ['str', 'dex', 'con', 'int', 'wis', 'cha'];
        const labels = { str: '力量', dex: '敏捷', con: '體質', int: '智力', wis: '感知', cha: '魅力' };
        
        grid.innerHTML = stats.map(s => `
            <div class="stat-item">
                <label>${labels[s]} (${s.toUpperCase()})</label>
                <div class="stat-control">
                    <button class="stat-btn minus" data-stat="${s}">-</button>
                    <input type="number" id="stat_${s}" value="8" min="3" max="18" readonly>
                    <button class="stat-btn plus" data-stat="${s}">+</button>
                </div>
                <div class="stat-mod">調整值: <span id="mod_${s}">-1</span></div>
                <div class="stat-final">最終: <span id="final_${s}">8</span></div>
            </div>
        `).join('');
        
        stats.forEach(s => statInputs[s] = document.getElementById(`stat_${s}`));
        
        document.querySelectorAll('.stat-btn.minus').forEach(btn => {
            btn.addEventListener('click', () => changeStat(btn.dataset.stat, -1));
        });
        document.querySelectorAll('.stat-btn.plus').forEach(btn => {
            btn.addEventListener('click', () => changeStat(btn.dataset.stat, 1));
        });
    }
    
    function changeStat(stat, delta) {
        let newVal = baseStats[stat] + delta;
        if (newVal < 8) newVal = 8;
        if (newVal > 15) newVal = 15;
        const spent = Object.values(baseStats).reduce((s,v) => s + pointCost[v], 0);
        const newSpent = spent - pointCost[baseStats[stat]] + pointCost[newVal];
        if (newSpent > 27) { pointBuyWarning.innerText = `⚠️ 點數不足！`; return; }
        baseStats[stat] = newVal;
        statInputs[stat].value = newVal;
        pointBuyWarning.innerText = '';
        updateRemainingPoints();
        updateAll();
    }
    
    function updateRemainingPoints() {
        const spent = Object.values(baseStats).reduce((s,v) => s + pointCost[v], 0);
        pointsRemainingSpan.innerText = 27 - spent;
    }
    
    function updateAll() {
        const finals = getFinalStats();
        const mods = getModifiers();
        for (let s of ['str','dex','con','int','wis','cha']) {
            document.getElementById(`mod_${s}`).innerText = mods[s] >= 0 ? `+${mods[s]}` : `${mods[s]}`;
            document.getElementById(`final_${s}`).innerText = finals[s];
        }
        updateSaves();
        updateAllSkills();
        updateSpellStats();
        suggestHP();
        updateAC();
        updateInitiative();
    }
    
    function buildSkillsAccordion() {
        const container = document.getElementById('skillsAccordion');
        const categories = { "力量":[], "敏捷":[], "智力":[], "感知":[], "魅力":[] };
        for (let [id, skill] of Object.entries(skills)) categories[skill.category].push({ id, name: skill.name });
        container.innerHTML = Object.entries(categories).map(([cat, list]) => `
            <div class="skill-category">
                <div class="category-header"><span>📂 ${cat}技能 (${list.length})</span><span class="toggle-icon">▼</span></div>
                <div class="category-content">${list.map(s => `
                    <div class="skill-item">
                        <label>${s.name}</label>
                        <span class="skill-value" id="skill_${s.id}">+0</span>
                        <input type="checkbox" class="skill-prof-check" data-skill="${s.id}">
                    </div>
                `).join('')}</div>
            </div>
        `).join('');
        
        document.querySelectorAll('.category-header').forEach(h => h.addEventListener('click', function() {
            const content = this.nextElementSibling;
            content.classList.toggle('open');
            this.querySelector('.toggle-icon').innerText = content.classList.contains('open') ? '▲' : '▼';
        }));
        
        document.querySelectorAll('.skill-prof-check').forEach(cb => {
            cb.addEventListener('change', (e) => {
                onSkillCheckboxChange(e.target.dataset.skill, e.target);
            });
        });
        
        setDefaultSkills();
    }
    
    function setDefaultSkills() {
        const profs = classProficiencies[classSelect.value];
        if (!profs) return;
        
        currentMaxSkills = profs.maxSkills || 2;
        
        for (let id in skills) skillProficiencies[id] = false;
        
        const defaultSkills = profs.skillOptions || [];
        for (let i = 0; i < Math.min(currentMaxSkills, defaultSkills.length); i++) {
            skillProficiencies[defaultSkills[i]] = true;
        }
        
        document.querySelectorAll('.skill-prof-check').forEach(cb => {
            const skillId = cb.dataset.skill;
            cb.checked = skillProficiencies[skillId] || false;
        });
        
        updateAllSkills();
        updateSkillCheckboxDisabled();
        updateSkillCountDisplay();
    }
    
    function buildCharacterCard() {
        const name = document.getElementById('charName').value.trim() || "未命名";
        const player = document.getElementById('playerName').value.trim() || "冒險者";
        const race = raceSelect.value;
        const className = classSelect.value;
        const bg = backgroundSelect.value;
        const align = document.getElementById('alignment').value;
        const finals = getFinalStats();
        const mods = getModifiers();
        const saves = { str:document.getElementById('saveStr').innerText, dex:document.getElementById('saveDex').innerText, con:document.getElementById('saveCon').innerText, int:document.getElementById('saveInt').innerText, wis:document.getElementById('saveWis').innerText, cha:document.getElementById('saveCha').innerText };
        const skillDisplays = { athletics:document.getElementById('skill_athletics')?.innerText || "+0", stealth:document.getElementById('skill_stealth')?.innerText || "+0", perception:document.getElementById('skill_perception')?.innerText || "+0", persuasion:document.getElementById('skill_persuasion')?.innerText || "+0" };
        
        const spellsList = [...selectedSpells.cantrips.map(s => `🎭 ${s}`), ...selectedSpells.level1.map(s => `✨ ${s}`)];
        const spellsText = spellsList.length > 0 ? spellsList.join(', ') : "無";
        
        const speed = speedInput.value;
        const initiative = initiativeInput.value;
        
        const cardHTML = `
            <div class="card-header"><div class="card-name">${escapeHtml(name)}</div><div class="card-sub">${escapeHtml(race)} · ${escapeHtml(className)} Lv.1 · ${escapeHtml(align)}</div><div class="card-sub">玩家: ${escapeHtml(player)} · 背景: ${escapeHtml(bg)}</div></div>
            <div class="card-stats">${Object.entries(finals).map(([k,v]) => `<div class="stat-block"><strong>${k==='str'?'力量':k==='dex'?'敏捷':k==='con'?'體質':k==='int'?'智力':k==='wis'?'感知':'魅力'}</strong> ${v} (${mods[k]>=0?'+':''}${mods[k]})</div>`).join('')}</div>
            <div class="card-detail-grid"><div class="detail-col"><p>❤️ <strong>HP</strong> ${hpCurrentInput.value || hpMaxInput.value} / ${hpMaxInput.value}</p><p>🛡️ <strong>AC</strong> ${acInput.value} &nbsp;| <strong>速度</strong> ${escapeHtml(speed)}</p><p>⚙️ <strong>先攻</strong> ${escapeHtml(initiative)} &nbsp;| <strong>熟練</strong> +2</p></div><div class="detail-col"><p>💪 <strong>豁免</strong> 力${saves.str} / 敏${saves.dex} / 體${saves.con}<br>　 智${saves.int} / 感${saves.wis} / 魅${saves.cha}</p><p>🔍 <strong>技能</strong> 運動${skillDisplays.athletics} | 隱匿${skillDisplays.stealth} | 察覺${skillDisplays.perception}<br>　 說服${skillDisplays.persuasion}</p></div></div>
            <div class="card-equip"><div><strong>⚔️ 武器</strong> ${weaponInput.value || "無"}</div><div><strong>🛡️ 護甲</strong> ${armorInput.value || "無"}${shieldInput.value ? " + " + shieldInput.value : ""}</div><div><strong>💰 金幣</strong> ${currentGold} GP &nbsp;| <strong>🎒 道具</strong> ${itemsTextarea.value || "無"}</div></div>
            <div class="card-magic"><p><strong>✨ 法術</strong> ${spellsText}</p><p><strong>🎯 施法</strong> ${spellAbilitySelect.value} &nbsp;| 攻擊 ${spellAttackInput.value} &nbsp;| DC ${spellDCInput.value}</p><p><strong>🏅 特性</strong> ${featuresTextarea.value.replace(/\n/g, '<br>') || "無"}</p></div>
            <div class="card-backstory">📜 ${escapeHtml(document.getElementById('backstory').value || "無").replace(/\n/g, '<br>')}</div>
            <div class="card-footer">⚔️ 龍與地下城第五版 · 1級英雄 ⚔️</div>
        `;
        document.getElementById('characterCardDisplay').innerHTML = cardHTML;
    }
    
    function escapeHtml(str) { if (!str) return ''; return str.replace(/[&<>]/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;' }[m])); }
    
    function resetAll() {
        if (!confirm('確定要重設所有資料嗎？所有填寫內容和購買紀錄都會被清除。')) return;
        baseStats = { str:8, dex:8, con:8, int:8, wis:8, cha:8 };
        for (let s in statInputs) if (statInputs[s]) statInputs[s].value = 8;
        currentGold = 120;
        ownedWeapons = [];
        ownedItems = [];
        ownedArmor = "";
        ownedShield = "";
        cart = {};
        selectedSpells = { cantrips: [], level1: [] };
        document.getElementById('charName').value = '';
        document.getElementById('playerName').value = '';
        raceSelect.value = '精靈';
        classSelect.value = '戰士';
        backgroundSelect.value = '平民英雄';
        document.getElementById('alignment').value = '中立善良';
        document.getElementById('backstory').value = '';
        hpCurrentInput.value = '';
        updateGoldDisplay();
        updateCartDisplay();
        updateEquipmentDisplay();
        updateOwnedItemsList();
        updateRemainingPoints();
        updateAll();
        setDefaultSkills();
        updateFeatures();
        updateSpellAbilityByClass();
        updateSpellSelector();
        updateSpeedByRace();
        updateInitiative();
        pointBuyWarning.innerText = '';
    }
    
    function copyTextCard() {
        const text = document.getElementById('characterCardDisplay').innerText;
        navigator.clipboard.writeText(text.includes('英雄') ? text : '尚未生成角色卡').then(() => alert('角色卡已複製！'));
    }
    
    function init() {
        buildStatsUI();
        buildSkillsAccordion();
        buildShop();
        
        document.getElementById('confirmPurchaseBtn').addEventListener('click', confirmPurchase);
        document.getElementById('clearCartBtn').addEventListener('click', clearCart);
        document.getElementById('resetShopBtn').addEventListener('click', resetShop);
        
        // 綁定整組重骰按鈕
        const rollSetBtn = document.getElementById('rollSetBtn');
        if (rollSetBtn) {
            rollSetBtn.addEventListener('click', rollFullSet);
        }
        
        generateBtn.addEventListener('click', buildCharacterCard);
        resetBtn.addEventListener('click', resetAll);
        copyBtn.addEventListener('click', copyTextCard);
        
        raceSelect.addEventListener('change', () => { updateAll(); updateFeatures(); updateSpeedByRace(); updateInitiative(); });
        classSelect.addEventListener('change', () => { updateSaves(); setDefaultSkills(); suggestHP(); updateFeatures(); updateSpellAbilityByClass(); updateSpellSelector(); updateInitiative(); });
        spellAbilitySelect.addEventListener('change', updateSpellStats);
        calcHpBtn.addEventListener('click', suggestHP);
        
        updateRemainingPoints();
        updateAll();
        setDefaultSkills();
        updateFeatures();
        updateSpellAbilityByClass();
        updateSpellSelector();
        updateGoldDisplay();
        updateCartDisplay();
        updateOwnedItemsList();
        updateSpeedByRace();
        updateInitiative();
    }
    
    init();
})();