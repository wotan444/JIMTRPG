// spells.js - D&D 5E 法術資料庫

const spellDatabase = {
    // ==================== 法師 ====================
    "法師": {
        spellcastingAbility: "智力",
        cantrips: [
            { name: "法師之手", desc: "召喚一隻幽靈手，可操作10磅以內的物體" },
            { name: "冷凍射線", desc: "遠程攻擊，1d8 冷凍傷害，目標速度降低10呎" },
            { name: "火焰箭", desc: "遠程攻擊，1d10 火焰傷害" },
            { name: "電爪", desc: "近戰攻擊，1d8 閃電傷害，對金屬護甲有優勢" },
            { name: "魔法伎倆", desc: "創造微小的魔法效果，如聲音、氣味、顏色" },
            { name: "亡者喪鐘", desc: "遠程攻擊，1d8 死靈傷害，目標需通過感知豁免" },
            { name: "心靈之刃", desc: "遠程攻擊，1d6 心靈傷害" },
            { name: "光亮術", desc: "觸摸一個物體，使其發出20呎明亮光" }
        ],
        level1: [
            { name: "魔法飛彈", desc: "必中攻擊，3發各 1d4+1 力場傷害" },
            { name: "燃燒之手", desc: "15呎錐形，3d6 火焰傷害，敏捷豁免減半" },
            { name: "油膩術", desc: "10呎方形，敏捷豁免失敗則摔倒" },
            { name: "睡眠術", desc: "5d8 生命值的生物陷入睡眠，無豁免" },
            { name: "護盾術", desc: "反應動作，+5 AC 直到回合結束，免疫魔法飛彈" },
            { name: "鑑定術", desc: "鑑定一件魔法物品的屬性和使用方法" },
            { name: "通曉語言", desc: "理解所有語言（包含書寫）" },
            { name: "魅惑人類", desc: "目標魅惑，對你友好的態度" },
            { name: "跳躍術", desc: "觸摸生物，跳躍距離變成三倍" },
            { name: "隱形僕役", desc: "召喚一隻無形力量，執行簡單任務" },
            { name: "偵測魔法", desc: "感知60呎內是否魔法存在" },
            { name: "油膩術", desc: "製造魔法油膩區域" }
        ]
    },
    
    // ==================== 牧師 ====================
    "牧師": {
        spellcastingAbility: "感知",
        cantrips: [
            { name: "光亮術", desc: "觸摸一個物體，使其發出20呎明亮光" },
            { name: "聖火術", desc: "遠程攻擊，1d8 光耀傷害，目標需敏捷豁免" },
            { name: "治療禱言", desc: "觸摸生物，恢復 1d8 生命值" },
            { name: "提升抗力", desc: "觸摸生物，獲得 1d4 加到下一次豁免" },
            { name: "神導術", desc: "觸摸生物，獲得 1d4 加到下一次屬性檢定" },
            { name: "芒耀法陣", desc: "創造一個眩光區域，有機率致盲" }
        ],
        level1: [
            { name: "治療傷勢", desc: "觸摸生物，恢復 1d8+施法屬性 生命值" },
            { name: "祝福術", desc: "最多3個生物，攻擊和豁免獲得 1d4 加值" },
            { name: "神恩", desc: "武器攻擊獲得額外 1d4 光耀傷害" },
            { name: "聖言術", desc: "遠程攻擊，1d6 光耀傷害" },
            { name: "防護善惡", desc: "對抗特定生物類型有優勢" },
            { name: "偵測魔法", desc: "感知60呎內是否魔法存在" },
            { name: "聖燁", desc: "目標受攻擊時獲得優勢" },
            { name: "虔誠護盾", desc: "目標 AC +2" },
            { name: "命令術", desc: "一個詞的命令，目標需通過感知豁免" },
            { name: "造成傷勢", desc: "近戰法術攻擊，3d10 死靈傷害" }
        ]
    },
    
    // ==================== 德魯伊 ====================
    "德魯伊": {
        spellcastingAbility: "感知",
        cantrips: [
            { name: "德魯伊伎倆", desc: "創造微小的自然效果" },
            { name: "火焰箭", desc: "遠程攻擊，1d10 火焰傷害" },
            { name: "毒液噴濺", desc: "目標體質豁免，1d12 毒素傷害" },
            { name: "蟲群", desc: "召喚蟲群，干擾敵人" },
            { name: "橡棍術", desc: "木棍變成魔法武器，1d8 傷害" },
            { name: "修復術", desc: "修復一個小型破損物體" }
        ],
        level1: [
            { name: "治療傷勢", desc: "恢復 1d8+施法屬性 生命值" },
            { name: "化獸為友", desc: "讓野獸相信你不是威脅" },
            { name: "神莓", desc: "創造10顆莓果，每顆恢復1生命" },
            { name: "妖火", desc: "目標發出光芒，攻擊有優勢" },
            { name: "糾纏術", desc: "20呎方形，力量豁免失敗被束縛" },
            { name: "大步奔行", desc: "目標速度加倍" },
            { name: "獵人印記", desc: "對目標攻擊額外 1d6 傷害" },
            { name: "造水/毀水術", desc: "創造或破壞水的法術" },
            { name: "吸收元素", desc: "對抗元素傷害，下次攻擊附加 1d6 傷害" },
            { name: "動物信使", desc: "派一隻小動物送信" }
        ]
    },
    
    // ==================== 吟遊詩人 ====================
    "吟遊詩人": {
        spellcastingAbility: "魅力",
        cantrips: [
            { name: "惡言相向", desc: "心靈傷害 1d4，下次攻擊有劣勢" },
            { name: "魔法伎倆", desc: "創造微小的魔法效果" },
            { name: "光亮術", desc: "使物體發光" },
            { name: "傳訊術", desc: "對 120 呎內的人輕聲說話" },
            { name: "舞光術", desc: "創造漂浮的燈光" },
            { name: "修復術", desc: "修復小型破損物體" }
        ],
        level1: [
            { name: "療傷術", desc: "恢復 1d8+施法屬性 生命值" },
            { name: "英雄氣概", desc: "目標免疫恐懼，獲得暫時生命值" },
            { name: "不諧低語", desc: "心靈傷害 3d6，目標須用反應移動" },
            { name: "動物信使", desc: "派小動物送信" },
            { name: "通曉語言", desc: "理解所有語言" },
            { name: "偵測魔法", desc: "感知魔法存在" },
            { name: "魅惑人類", desc: "目標魅惑，友好態度" },
            { name: "睡眠術", desc: "5d8 生命值的生物陷入睡眠" },
            { name: "治癒真言", desc: "附贈動作，恢復 1d4+屬性 生命" },
            { name: "易容術", desc: "改變外貌 1 小時" }
        ]
    },
    
    // ==================== 術士 ====================
    "術士": {
        spellcastingAbility: "魅力",
        isSorcerer: true,
        cantrips: [
            { name: "火焰箭", desc: "1d10 火焰傷害" },
            { name: "冷凍射線", desc: "1d8 冷凍，速度降低" },
            { name: "電爪", desc: "1d8 閃電，近戰法術攻擊" },
            { name: "魔法伎倆", desc: "微小魔法效果" },
            { name: "兇兆", desc: "讓目標下次豁免有劣勢" },
            { name: "心靈之刃", desc: "1d6 心靈傷害" }
        ],
        level1: [
            { name: "魔法飛彈", desc: "必中 3 發 1d4+1 力場" },
            { name: "燃燒之手", desc: "3d6 火焰，錐形" },
            { name: "護盾術", desc: "+5 AC" },
            { name: "雷鳴波", desc: "2d8 雷鳴，推開目標" },
            { name: "災難術", desc: "目標豁免有劣勢" },
            { name: "易容術", desc: "改變外貌" },
            { name: "虛假生命", desc: "獲得 1d4+4 暫時生命" },
            { name: "睡眠術", desc: "5d8 生命值生物入睡" },
            { name: "繁彩球", desc: "選擇元素類型，3d8 傷害" },
            { name: "混亂箭", desc: "隨機元素類型，2d8 傷害" }
        ]
    },
    
    // ==================== 邪術師 ====================
    "邪術師": {
        spellcastingAbility: "魅力",
        isWarlock: true,
        pactSlots: 1,
        cantrips: [
            { name: "魔能爆", desc: "遠程攻擊，1d10 力場傷害" },
            { name: "恐怖刀鋒", desc: "召喚近戰武器攻擊" },
            { name: "法師之手", desc: "召喚幽靈手" },
            { name: "惡言相向", desc: "1d4 心靈，劣勢" },
            { name: "魔法伎倆", desc: "微小效果" },
            { name: "傳訊術", desc: "輕聲傳訊" }
        ],
        level1: [
            { name: "脆弱詛咒", desc: "額外造成 1d6 死靈傷害，附贈動作" },
            { name: "魔能爆強化", desc: "增加攻擊力" },
            { name: "驅魔附魔", desc: "對抗不死生物" },
            { name: "煉獄斥責", desc: "反應動作，造成 2d10 火焰" },
            { name: "魅惑人類", desc: "魅惑目標" },
            { name: "睡眠術", desc: "5d8 生命值入睡" },
            { name: "防護善惡", desc: "防護特定生物" },
            { name: "虛假生命", desc: "獲得暫時生命" },
            { name: "雷鳴波", desc: "2d8 雷鳴，推開" },
            { name: "隱形僕役", desc: "召喚無形力量" }
        ]
    },
    
    // ==================== 聖騎士（1級無法術，但為未來預留）====================
    "聖騎士": {
        spellcastingAbility: "魅力",
        halfCaster: true,
        level1SpellSlots: 0,
        cantrips: [],
        level1: []
    },
    
    // ==================== 遊俠（1級無法術，但為未來預留）====================
    "遊俠": {
        spellcastingAbility: "感知",
        halfCaster: true,
        level1SpellSlots: 0,
        cantrips: [],
        level1: []
    },
    
    // ==================== 非施法職業 ====================
    "野蠻人": { nonCaster: true, cantrips: [], level1: [] },
    "戰士": { nonCaster: true, cantrips: [], level1: [] },
    "武僧": { nonCaster: true, cantrips: [], level1: [] },
    "遊蕩者": { nonCaster: true, cantrips: [], level1: [] }
};

// 輔助函數：取得職業的法術清單
function getSpellsForClass(className) {
    return spellDatabase[className] || { cantrips: [], level1: [], nonCaster: true };
}

// 輔助函數：取得職業的法術位資訊（1級）
function getSpellSlotsInfo(className) {
    const classData = spellDatabase[className];
    if (!classData) return { hasSpells: false, message: "無施法能力" };
    
    if (classData.nonCaster) {
        return { hasSpells: false, message: "此職業無施法能力" };
    }
    
    if (classData.halfCaster) {
        return { hasSpells: false, message: "半施法者，1級時無法術（2級開始有法術位）" };
    }
    
    if (classData.isWarlock) {
        return { 
            hasSpells: true, 
            isWarlock: true,
            pactSlots: 1,
            spellLevel: 1,
            message: "契約法術位：1 個（短休息恢復）"
        };
    }
    
    return {
        hasSpells: true,
        level1Slots: 2,
        cantripsCount: classData.cantrips ? Math.min(3, classData.cantrips.length) : 3,
        message: "1環法術位：2 個，戲法：3 個"
    };
}