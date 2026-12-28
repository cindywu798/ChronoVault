/* RealEscape Wave 7 (Rooms 59–68 · Act 7 Luxury Hospitality, Culinary & Artisanal Suites + Act 8 Extreme Expeditions & Subterranean) — 100% Parity with Native SwiftUI RealEscape */
window.RE_WAVE7 = window.WAVE7 = (() => {
  const ROOMS = {
    59: { id: 59, badge: ['ROOM 59', '第 59 室'], stars: '★★★★★', diff: ['Lv.59 Master', 'Lv.59 大师'], title: ['Les Crayeres Champagne Vault', '香槟白垩岩地窖'], sub: ['Vault 59 · Reims Chalk Cellar', '59 室 · 兰斯白垩岩香槟地窖'], thumb: 'img/r59_room_main.jpg' },
    60: { id: 60, badge: ['ROOM 60', '第 60 室'], stars: '★★★★★', diff: ['Lv.60 Master', 'Lv.60 大师'], title: ['Salon Prive Monte Carlo', '蒙特卡洛高额沙龙'], sub: ['Salon 60 · Monte Carlo VIP', '60 室 · 蒙特卡洛高额贵宾沙龙'], thumb: 'img/r60_room_main.jpg' },
    61: { id: 61, badge: ['ROOM 61', '第 61 室'], stars: '★★★★★', diff: ['Lv.61 Master', 'Lv.61 大师'], title: ['The Grand Concierge Desk', '大酒店首席礼宾台'], sub: ['Desk 61 · 1928 Grand Hotel', '61 室 · 1928 欧洲传奇大酒店'], thumb: 'img/r61_room_main.jpg' },
    62: { id: 62, badge: ['ROOM 62', '第 62 室'], stars: '★★★★★', diff: ['Lv.62 Master', 'Lv.62 大师'], title: ['The Hinoki Kaiseki Kitchen', '京都桧木怀石料理厨房'], sub: ['Kitchen 62 · Kyoto Kaiseki', '62 室 · 京都米其林桧木怀石厨房'], thumb: 'img/r62_room_main.jpg' },
    63: { id: 63, badge: ['ROOM 63', '第 63 室'], stars: '★★★★★', diff: ['Lv.63 Master', 'Lv.63 大师'], title: ["Atelier d'Horlogerie Geneve", '日内瓦高级制表金库'], sub: ['Vault 63 · Rue du Rhone', '63 室 · 日内瓦罗纳街制表金库'], thumb: 'img/r63_room_main.jpg' },
    64: { id: 64, badge: ['ROOM 64', '第 64 室'], stars: '★★★★★', diff: ['Lv.64 Master', 'Lv.64 大师'], title: ['No. 14 Savile Row', '伦敦萨维尔街定制试衣间'], sub: ['Parlor 64 · Mayfair Bespoke', '64 室 · 伦敦梅菲尔萨维尔街14号'], thumb: 'img/r64_room_main.jpg' },
    65: { id: 65, badge: ['ROOM 65', '第 65 室'], stars: '★★★★★', diff: ['Lv.65 Master+', 'Lv.65 大师+'], title: ['Antarctic Glaciology Ice-Core Lab', '南极冰芯冰川实验室'], sub: ['Lab 65 · Dome C Polar Vault', '65 室 · 南极冰穹C冰川冷库'], thumb: 'img/r65_room_main.jpg' },
    66: { id: 66, badge: ['ROOM 66', '第 66 室'], stars: '★★★★★', diff: ['Lv.66 Master+', 'Lv.66 大师+'], title: ['Deep-Earth Geothermal Shaft Control', '深地地热竖井控制室'], sub: ['Shaft 66 · -3.6 km Borehole', '66 室 · 地下3.6公里地热竖井'], thumb: 'img/r66_room_main.jpg' },
    67: { id: 67, badge: ['ROOM 67', '第 67 室'], stars: '★★★★★', diff: ['Lv.67 Master+', 'Lv.67 大师+'], title: ['Underground Salt-Mine Chapel', '地下盐矿圣堂'], sub: ['Chapel 67 · -130 m Halite Nave', '67 室 · 地下130米岩盐圣堂'], thumb: 'img/r67_room_main.jpg' },
    68: { id: 68, badge: ['ROOM 68', '第 68 室'], stars: '★★★★★', diff: ['Lv.68 Master+', 'Lv.68 大师+'], title: ['Volcanic Observatory Thermal Bunker', '火山观测站热力地堡'], sub: ['Bunker 68 · Caldera Rim', '68 室 · 火山口边缘热力地堡'], thumb: 'img/r68_room_main.jpg' }
  };

  const ITEMS = {
    // Room 59 (4)
    sabreBlade:         { name: ['Sabre Blade', '雕花香槟军刀刃'], ico: '⚔️', propAsset: 'prop_sabre_blade', img: 'img/props/prop_sabre_blade.png', desc: ['Engraved Reims steel champagne sabre blade resting on the candlelit tasting barrel. Tap 🔍 and fit the Napoleon Brass Sabre Hilt onto its tang!', '烛光品酒木桶上找到的兰斯雕花精钢香槟军刀刃。点 🔍 装上「拿破仑黄铜刀柄护手」！'] },
    brassHilt:          { name: ['Napoleon Brass Hilt', '拿破仑黄铜刀柄'], ico: '🛡️', propAsset: 'prop_sabre_hilt', img: 'img/props/prop_sabre_hilt.png', desc: ['Ornate brass knuckle-guard hilt unlocked from the 0409 vintage oak casket. Combine with Engraved Sabre Blade to forge the Ceremonial Champagne Sabre!', '输入 0409 开启橡木珍藏匣取出的拿破仑黄铜刀柄护手，与「雕花香槟军刀刃」旋合组装！'] },
    champagneSabre:     { name: ['Champagne Sabre', '仪式香槟军刀'], ico: '🗡️', propAsset: 'prop_champagne_sabre', img: 'img/props/prop_champagne_sabre.png', desc: ['Complete ceremonial Reims champagne sabre. After aligning all 4 pupitre riddling rows, glide its dull spine along the chilled Magnum seam!', '组装完毕的仪式香槟军刀。先将四排转瓶架角度与瓶底钟点全部校准，再以刀背沿大瓶香槟接缝削瓶开酒！'] },
    cellarGateKey:      { name: ['Cellar Gate Key', '锻铁地窖门钥匙'], ico: '🗝️', propAsset: 'prop_cellar_key', img: 'img/props/prop_cellar_key.png', desc: ['Antique wrought-iron chalk cellar gate key recovered from inside the sabred Magnum neck. Unlock the Reims vineyard gate!', '削开陈年大瓶香槟瓶颈后取出的锻铁地窖门钥匙，开启兰斯白垩岩酒窖锻铁大门！'] },

    // Room 60 (4)
    brassCroupierRake:  { name: ['Brass Rake Head', '黄铜筹码耙头'], ico: '🔱', propAsset: 'prop_rake_head', img: 'img/props/prop_rake_head.png', desc: ['Belle Epoque brass croupier chip-rake head from the gilded portrait alcove. Tap 🔍 and screw onto the Threaded Mahogany Shaft!', '鎏金肖像壁龛拾得的黄铜荷官筹码耙头。点 🔍 与「螺纹红木耙柄」旋合！'] },
    mahoganyShaft:      { name: ['Mahogany Shaft', '螺纹红木耙柄'], ico: '🪄', propAsset: 'prop_mahogany_shaft', img: 'img/props/prop_mahogany_shaft.png', desc: ['Turned mahogany croupier shaft resting beside the European single-zero roulette wheel. Combine with Brass Rake Head to reach across the poker table!', '欧式单零轮盘旁拾得的螺纹红木耙柄，与「黄铜筹码耙头」组成荷官长柄筹码耙！'] },
    croupierRake:       { name: ['Croupier Rake', '荷官长柄筹码耙'], ico: '🏌️', propAsset: 'prop_croupier_rake', img: 'img/props/prop_croupier_rake.png', desc: ['Full-length Monte Carlo croupier rake. Reach across the inlaid Hold\'em table to hook and draw back the weighted velvet shroud!', '组装完成的荷官长柄筹码耙，伸过德州扑克桌勾拉天鹅绒盖布显露全部公共牌与四席手牌！'] },
    monteCarloKey:      { name: ['Salon Prive Key', '贵宾沙龙鎏金钥匙'], ico: '🔑', propAsset: 'prop_gold_key', img: 'img/props/prop_gold_key.png', desc: ['Gilded Monte Carlo VIP salon key unlocked from the 4935 / 4926 croupier chip-tray safe. Unbolt the gilded double terrace doors!', '依次以 4935 与 4926 开启荷官筹码盘双层保险箱取出的贵宾沙龙鎏金钥匙！'] },

    // Room 61 (4)
    brassCrankShaft:    { name: ['Pulley Shaft', '传菜梯滑轮方轴'], ico: '🔩', propAsset: 'prop_crank_shaft', img: 'img/props/prop_crank_shaft.png', desc: ['Machined brass square dumbwaiter pulley shaft from the concierge guest ledger. Tap 🔍 and mount the Spoked Brass Pulley Wheel!', '礼宾台真皮登记簿旁拾得的传菜梯滑轮方轴。点 🔍 装配「黄铜辐条手轮」！'] },
    brassCrankWheel:    { name: ['Brass Pulley Wheel', '黄铜辐条手轮'], ico: '☸️', propAsset: 'prop_pulley_wheel', img: 'img/props/prop_pulley_wheel.png', desc: ['Spoked Art-Deco brass pulley wheel delivered via pneumatic canister after routing VIP keys 309-208-603-401. Combine with Pulley Shaft!', '将四把贵宾钥匙归位 309-208-603-401 后由气动传信筒送达的黄铜辐条手轮，与方轴组装！'] },
    dumbwaiterCrank:    { name: ['Dumbwaiter Crank', '传菜梯升降摇柄'], ico: '⚙️', propAsset: 'prop_dumbwaiter_crank', img: 'img/props/prop_dumbwaiter_crank.png', desc: ['Complete Art-Deco brass dumbwaiter hoist crank. After dialing 0853 on the oak shaft lock, seat onto the arbor and hoist the shutter!', '组装完毕的传菜梯升降摇柄。先输入 0853 解除橡木锁盘，再套上方轴摇升传菜井挡板！'] },
    lobbyMasterKey:     { name: ['Lobby Master Key', '大堂黄铜总钥匙'], ico: '🗝️', propAsset: 'prop_faberge_key', img: 'img/props/prop_faberge_key.png', desc: ['Grand 1928 hotel brass lobby master key lifted from the illuminated dumbwaiter cab. Unbolt the brass-grilled lobby exit!', '升起传菜升降井后从黄铜轿厢内取出的大堂黄铜总钥匙，开启黄铜格栅大堂大门！'] },

    // Room 62 (4)
    kumikoPin:          { name: ['Cedar Dowel Pin', '雕花桧木定位销'], ico: '📍', propAsset: 'prop_kumiko_pin', img: 'img/props/prop_kumiko_pin.png', desc: ['Hand-carved Kyoto hinoki alignment dowel from the unvarnished cypress counter. Combine with Dovetail Joinery Spline to unlock the Kumiko tracks!', '素木桧木吧台拾得的雕花桧木定位销，与「燕尾榫木契」榫卯组合开启组子细工机关盒！'] },
    hinokiWedge:        { name: ['Dovetail Spline', '燕尾榫木契'], ico: '🪵', propAsset: 'prop_hinoki_wedge', img: 'img/props/prop_hinoki_wedge.png', desc: ['Precision Japanese dovetail joinery spline unlocked from the 3875 clay hearth drawer. Tap 🔍 and pin with the Cedar Dowel Pin!', '输入 3875 开启陶土灶台暗屉取出的燕尾榫木契。点 🔍 插入「雕花桧木定位销」组合！'] },
    kumikoSlideKey:     { name: ['Cedar Joinery Key', '榫卯组合木钥'], ico: '🧩', propAsset: 'prop_kumiko_key', img: 'img/props/prop_kumiko_key.png', desc: ['Interlocked hinoki joinery key. Seat into the side dovetail slot of the 5×5 Kumiko Himitsu-Bako box to free the sliding cedar tracks!', '榫卯扣合完成的桧木组合木钥，插入组子细工木盒侧面燕尾槽解除滑轨卡死！'] },
    shojiLatchKey:      { name: ['Noren Partition Key', '暖帘拉门铜钥'], ico: '🗝️', propAsset: 'prop_fusuma_key', img: 'img/props/prop_fusuma_key.png', desc: ['Flush-latch brass Kyoto partition key released from the solved 5×5 Kumiko box. Part the indigo noren curtain and slide the cedar shoji open!', '解开 5×5 组子木盒后取出的暖帘拉门铜钥。先拨开靛蓝暖帘，再插入桧木拉门暗锁逃脱！'] },

    // Room 63 (4)
    smudgedCrystal:     { name: ['Smudged Crystal', '留有指纹蓝宝石表镜'], ico: '🔍', propAsset: 'prop_watch_crystal', img: 'img/props/prop_watch_crystal.png', desc: ['Domed sapphire watch crystal bearing the master watchmaker\'s latent thumbprint, found on the walnut bench. Tap 🔍 and dust with Graphite Lift Kit!', '胡桃木制表台拾得的蓝宝石表镜，表面留有制表大师潜在拇指指纹。点 🔍 用「石墨粉刷与拓印膜」提取！'] },
    graphiteBrush:      { name: ['Graphite Lift Kit', '石墨粉刷与拓印膜'], ico: '🖌️', propAsset: 'prop_graphite_kit', img: 'img/props/prop_graphite_kit.png', desc: ['Forensic fine graphite powder brush and clear silicone lifting tape from the 1-07-12-SAT Perpetual Calendar bezel. Combine with Smudged Crystal!', '校准万年历 1-07-12-SAT 后取出的石墨粉刷与拓印胶膜，用于提取蓝宝石表镜上的指纹！'] },
    liftedPrintFilm:    { name: ['Lifted Print Film', '制表大师指纹拓膜'], ico: '🖐️', propAsset: 'prop_lifted_print', img: 'img/props/prop_lifted_print.png', desc: ['Crisp graphite-dusted thumbprint lifted onto clear silicone film. After entering 6845 on the display dome, press onto the optical scanner!', '清晰拓印在硅胶膜上的制表大师指纹。先在展柜键盘输入 6845，再贴合光学指纹仪升起防弹玻璃罩！'] },
    vaultChronometerKey:{ name: ['Platinum Vault Key', '铂金金库上链钥匙'], ico: '🔑', propAsset: 'prop_silver_key', img: 'img/props/prop_silver_key.png', desc: ['Square-arbor platinum winding key elevated inside the Geneva display pedestal. Turn 360° in the steel horology vault door!', '升起防弹玻璃展柜后取出的铂金金库上链钥匙，套上日内瓦金库门方轴旋转开锁！'] },

    // Room 64 (4)
    brassProtractorPin: { name: ['Hinge Locking Pin', '试衣镜铰链定角销'], ico: '📐', propAsset: 'prop_protractor_pin', img: 'img/props/prop_protractor_pin.png', desc: ['Precision Savile Row brass mirror-hinge locking pin tucked beside the bespoke tuxedo jacket. Tap 🔍 and fit the Engraved Brass Key Handle!', '雪松木架礼服旁拾得的试衣镜铰链定角销。点 🔍 装配「雕花黄铜铰链匙柄」！'] },
    hingeTorqueBow:     { name: ['Brass Key Handle', '雕花黄铜铰链匙柄'], ico: '👑', propAsset: 'prop_hinge_bow', img: 'img/props/prop_hinge_bow.png', desc: ['Engraved Mayfair brass torque handle unlocked from the 6924 IWTO wool-swatch cabinet. Combine with Hinge Locking Pin!', '输入 6924 开启羊毛样本柜取出的雕花黄铜铰链匙柄，与「试衣镜铰链定角销」组合！'] },
    mirrorHingeKey:     { name: ['Mirror Hinge Key', '校准试衣镜调角匙'], ico: '🔧', propAsset: 'prop_mirror_hinge_key', img: 'img/props/prop_mirror_hinge_key.png', desc: ['Calibrated Savile Row mirror protractor hinge key. Seat into the three-way beveled mirror hinge and lock both wings at exactly 60°!', '组装完毕的校准试衣镜调角匙，插入三面立镜黄铜角度铰链并将两侧镜翼锁定在 60°！'] },
    wardrobeToggleKey:  { name: ['Wardrobe Latch Key', '萨维尔暗门衣钩钥匙'], ico: '🗝️', propAsset: 'prop_loft_key', img: 'img/props/prop_loft_key.png', desc: ['Bespoke oak wardrobe toggle-latch key unlocked from the 2956 velvet fitting pedestal. Insert into the concealed coat-hook cylinder inside the suit rack!', '输入 2956 开启天鹅绒试衣台暗格取出的衣钩钥匙，插入橡木衣柜暗藏挂钩锁芯推开梅菲尔秘门！'] },

    // Room 65 (4)
    coreLoupe:          { name: ['Polarizing Core Loupe', '偏光冰芯显微镜'], ico: '🔬', propAsset: 'prop_vernier_loupe', img: 'img/props/prop_vernier_loupe.png', desc: ['Glaciology polarizing rail loupe from the Dome C bench. Clamp onto the backlit acrylic ice-core trough to resolve the volcanic tephra layers!', '冰穹 C 实验台拾得的偏光冰芯显微镜，卡装到背光亚克力冰芯槽轨道上精读火山灰层深度！'] },
    cryoCell:           { name: ['Lithium Cryo-Cell', '低温锂电池芯'], ico: '🔋', propAsset: 'prop_cryo_cell', img: 'img/props/prop_cryo_cell.png', desc: ['Polar-rated high-discharge lithium cryo battery unlocked from the 0536 archive locker. Lock into the rear breech of the De-Icer Lance Barrel!', '输入 0536 开启低温档案柜取出的抗寒锂电池芯，装入「除冰热枪枪管」尾部弹舱！'] },
    lanceBarrel:        { name: ['De-Icer Lance Barrel', '除冰热枪枪管'], ico: '🔥', propAsset: 'prop_lance_barrel', img: 'img/props/prop_lance_barrel.png', desc: ['Stainless thermal de-icer lance barrel freed after melting the ice capsule at exactly 1880 W. Tap 🔍 and lock in the Lithium Cryo-Cell!', '以 1880 W 精准熔融冰芯胶囊取出的除冰热枪枪管。点 🔍 装入「低温锂电池芯」！'] },
    thermalLance:       { name: ['Powered Thermal Lance', '通电热能除冰枪'], ico: '♨️', propAsset: 'prop_thermal_lance', img: 'img/props/prop_thermal_lance.png', desc: ['Energized polar thermal de-icer lance. Melt the frozen steel locking collar on the sub-zero bulkhead door so the dog-wheel turns free!', '通电就绪的热能除冰枪，融化结冰气密舱门上的厚冰锁环以旋开防爆门轮！'] },

    // Room 66 (4)
    valveKey:           { name: ['Brass Valve Key', '黄铜阀门扳键'], ico: '🔧', propAsset: 'prop_valve_key', img: 'img/props/prop_valve_key.png', desc: ['Heavy square-socket geothermal brass valve key hanging on the clipboard rack. Seat onto the seized Bay 1 heat-exchanger stem!', '图纸架拾得的黄铜阀门扳键，套上热交换总成 1 号冷排方杆以切换循环支路！'] },
    wheelRim:           { name: ['Cast-Iron Wheel Rim', '铸铁阀轮外环'], ico: '⭕', propAsset: 'prop_wheel_rim', img: 'img/props/prop_wheel_rim.png', desc: ['Heavy cast-iron blast-valve wheel rim released after routing cooling Bays 1+3+4 to 216°C. Tap 🔍 and bolt in the Hex Drive Hub!', '精准冷却回水至 216°C 后从除雾暗槽取出的铸铁阀轮外环。点 🔍 嵌入「六角驱动轮毂」！'] },
    driveHub:           { name: ['Hex Drive Hub', '六角驱动轮毂'], ico: '⬡', propAsset: 'prop_drive_hub', img: 'img/props/prop_drive_hub.png', desc: ['Splined steel hex drive hub unlocked from the 1036 bar borehole telemetry drawer. Combine with Cast-Iron Wheel Rim!', '输入 1036 bar 开启压力遥测柜取出的六角驱动轮毂，与「铸铁阀轮外环」螺栓锁合！'] },
    blastWheel:         { name: ['Blast-Valve Wheel', '组装防爆阀手轮'], ico: '☸️', propAsset: 'prop_assembled_wheel', img: 'img/props/prop_assembled_wheel.png', desc: ['Complete bolted geothermal blast-valve handwheel. Mount onto the splined borehole lift spindle and spin counter-clockwise to unseal!', '组装完毕的防爆阀手轮，装上装甲防爆门花键轴并逆时针旋足开启深地竖井！'] },

    // Room 67 (4)
    davyLamp:           { name: ['Davy Safety Lamp', '矿工戴维安全灯'], ico: '🏮', propAsset: 'prop_davy_lamp', img: 'img/props/prop_davy_lamp.png', desc: ['Lit wire-gauze Davy miner\'s safety lamp from the salt-chapel timber bench. Seat inside the brass firedamp test chimney to measure methane halos!', '矿工长凳拾得的防爆网罩戴维安全灯，放入黄铜甲烷检测灯筒观测三巷道蓝色火焰帽高度！'] },
    ratchetPawl:        { name: ['Iron Ratchet Pawl', '锻铁棘轮棘爪'], ico: '⚙️', propAsset: 'prop_ratchet_pawl', img: 'img/props/prop_ratchet_pawl.png', desc: ['Forged-iron hoist ratchet pawl unlocked from the salt reliquary after refracting the halite beam at 24°-30°-37°. Pin onto the Oak Brake Lever!', '校准石盐棱镜 24°-30°-37° 点亮圣堂吊灯后取出的锻铁棘轮棘爪，与「橡木制动杠杆」销接！'] },
    brakeBar:           { name: ['Oak Brake Lever', '橡木制动杠杆'], ico: '🪵', propAsset: 'prop_brake_bar', img: 'img/props/prop_brake_bar.png', desc: ['Seasoned oak mine-hoist brake lever unlocked from the 2.0-3.0-3.5% gas-cage chest. Tap 🔍 and pin the Iron Ratchet Pawl into its mortise!', '调准甲烷浓度 2.0-3.0-3.5% 开启气锁箱取出的橡木制动杠杆。点 🔍 装配「锻铁棘轮棘爪」！'] },
    hoistHandle:        { name: ['Hoist Brake Handle', '完整绞车制动柄'], ico: '🕹️', propAsset: 'prop_hoist_handle', img: 'img/props/prop_hoist_handle.png', desc: ['Pinned oak-and-iron mine-hoist counterweight brake handle. Slot into the timber hoist quadrant and throw back to release the cage gate!', '销接完整的绞车制动柄，插入原木矿井绞车棘齿槽向后拉闸释放配重笼门！'] },

    // Room 68 (4)
    irLens:             { name: ['Germanium IR Lens', '锗晶体红外滤镜'], ico: '📷', propAsset: 'prop_ir_lens', img: 'img/props/prop_ir_lens.png', desc: ['Coated germanium infrared objective lens from the caldera Pelican gear case. Thread onto the FLIR spectrometer wall to resolve fumarole peaks!', '防震器材箱拾得的锗晶体红外滤镜，旋装到 FLIR 热成像光谱墙镜头上解析五处火山喷气孔峰值波长！'] },
    overrideChip:       { name: ['Seismic Override Chip', '防震越权芯片'], ico: '💾', propAsset: 'prop_override_chip', img: 'img/props/prop_override_chip.png', desc: ['Programmed volcano-bunker override microchip ejected after ranking fumaroles hottest-to-coolest (Γ-Α-Ε-Β-Δ). Seat inside Ceramic Key Housing!', '按维恩位移定律由热至冷排定 Γ-Α-Ε-Β-Δ 后弹出的防震越权芯片，装入「耐热陶瓷钥匙壳」！'] },
    keyHousing:         { name: ['Ceramic Key Housing', '耐热陶瓷钥匙壳'], ico: '🔐', propAsset: 'prop_key_housing', img: 'img/props/prop_key_housing.png', desc: ['High-temp insulated ceramic key shell released after purging the sulfur vents at 138 s. Tap 🔍 and insert the Seismic Override Chip!', '设置 138 秒完成三路硫磺同步清雾后取出的耐热陶瓷钥匙壳。点 🔍 嵌入「防震越权芯片」！'] },
    seismicKey:         { name: ['Programmed Seismic Key', '编程防震越权钥匙'], ico: '🗝️', propAsset: 'prop_seismic_key', img: 'img/props/prop_seismic_key.png', desc: ['Complete heat-shielded seismic shutter override key. Insert into the basalt bunker hydraulic socket and hoist the steel evacuation shutter!', '组装完毕的编程防震越权钥匙，插入防震卷帘闸门液压锁座拉闸升门逃出火山地堡！'] }
  };

  const ROOM_IMAGES = {
    59: ['r59_room_main', 'r59_room_racked', 'r59_barrel_idle', 'r59_chalk_idle', 'r59_casket_closed', 'r59_casket_open', 'r59_pupitre_idle', 'r59_door_closed', 'r59_door_open'],
    60: ['r60_room_main', 'r60_room_tray_open', 'r60_portrait_idle', 'r60_roulette_idle', 'r60_poker_shrouded', 'r60_poker_revealed', 'r60_podium_idle', 'r60_door_closed', 'r60_door_open'],
    61: ['r61_room_main', 'r61_room_dumbwaiter_open', 'r61_ledger_idle', 'r61_pigeonhole_idle', 'r61_tube_idle', 'r61_dumbwaiter_closed', 'r61_dumbwaiter_open', 'r61_door_closed', 'r61_door_open'],
    62: ['r62_room_main', 'r62_room_noren_parted', 'r62_counter_idle', 'r62_tokonoma_idle', 'r62_hearth_closed', 'r62_hearth_open', 'r62_kumiko_idle', 'r62_door_closed', 'r62_door_open'],
    63: ['r63_room_main', 'r63_room_case_open', 'r63_bench_idle', 'r63_calendar_idle', 'r63_microscope_idle', 'r63_case_closed', 'r63_case_open', 'r63_door_closed', 'r63_door_open'],
    64: ['r64_room_main', 'r64_room_wardrobe_open', 'r64_jacket_idle', 'r64_swatches_idle', 'r64_mirror_idle', 'r64_mirror_aligned', 'r64_pedestal_idle', 'r64_wardrobe_closed', 'r64_wardrobe_open'],
    65: ['r65_room_main', 'r65_room_thawed', 'r65_bench_idle', 'r65_core_idle', 'r65_locker_closed', 'r65_locker_open', 'r65_extractor_idle', 'r65_door_closed', 'r65_door_open'],
    66: ['r66_room_main', 'r66_room_vented', 'r66_rack_idle', 'r66_manifold_idle', 'r66_manifold_solved', 'r66_telemetry_closed', 'r66_telemetry_open', 'r66_door_closed', 'r66_door_open'],
    67: ['r67_room_main', 'r67_room_lit', 'r67_bench_idle', 'r67_altar_idle', 'r67_altar_aligned', 'r67_vent_idle', 'r67_vent_lit', 'r67_hoist_closed', 'r67_hoist_open'],
    68: ['r68_room_main', 'r68_room_cleared', 'r68_case_idle', 'r68_flir_idle', 'r68_flir_solved', 'r68_sulfur_idle', 'r68_sulfur_cleared', 'r68_shutter_closed', 'r68_shutter_open']
  };

  function initState(state) {
    state.r59Pitch = [30, 25, 20, 15];
    state.r59Punt = [12, 12, 12, 12];
    state.r61KeySlots = [101, 101, 101, 101];
    state.r62KumikoPos = [[2, 0], [1, 2], [0, 2], [1, 4], [4, 3], [3, 2]];
    state.r63CalLeap = 0;
    state.r63CalMonth = 2;
    state.r63CalDay = 28;
    state.r63CalWeekday = 3;
    state.r64MirrorAngle = 90;
    state.r65Coils = [false, false, false, false, false];
    state.r66Bays = [false, false, false, false, false];
    state.r67PrismAngles = [20, 25, 32];
    state.r67MethanePct = [15, 15, 15];
    state.r68FumaroleOrder = [];
  }

  function intro(roomId, L) {
    const map = {
      59: L('Les Crayeres Champagne Vault — compute leap-year disgorgement dates on the Reims chalk ledger, align all 4 oak pupitre riddling rows, and sabre the chilled reserve Magnum.', '香槟白垩岩地窖——在兰斯岩壁账册推算闰年除渣日期、校准四排橡木转瓶架倾角与瓶底钟点，并组装仪式军刀削开陈年大瓶香槟。'),
      60: L('Salon Prive Monte Carlo — sum opposite pockets on the 37-slot European roulette wheel, assemble the croupier rake to unveil the double-paired Hold\'em board, and crack both podium safes.', '蒙特卡洛高额沙龙——核算 37 格欧式单零轮盘的对侧扇区之和、拼装荷官长柄筹码耙揭开双公对德州扑克牌局，连破筹码台双层密码锁。'),
      61: L('The Grand Concierge Desk — route 4 VIP keys across the 6×9 pigeonhole rack by dual-modulus math, sweep half-open July guest intervals, and hoist the oak service dumbwaiter.', '大酒店首席礼宾台——按双模数路由公式将四把贵宾钥匙归位 6×9 信箱架、扫描七月入住重叠区间算出峰值密码，摇升橡木传菜升降井。'),
      62: L('The Hinoki Kaiseki Kitchen — deduce the 4×4×4 seasonal Shun vessel order, assemble the cedar joinery key, and execute the 7-move 5×5 Kumiko Himitsu-Bako slide sequence.', '京都桧木怀石料理厨房——推理四季旬味器皿与怀石上菜序、拼装榫卯组合木钥，并解开 5×5 组子细工机关木盒的唯一七步滑道。'),
      63: L("Atelier d'Horlogerie Geneve — advance the Grand Complication perpetual calendar 500 days across leap-year 2024, lift the watchmaker's thumbprint, and audit Calibre 63 tourbillon ruby jewels.", '日内瓦高级制表金库——跨 2024 闰年精确推算 500 天后的万年历四窗读数、用石墨粉拓取蓝宝石表镜指纹，并清点 63 型飞行陀飞轮功能红宝石轴承。'),
      64: L('No. 14 Savile Row — grade four wool swatches by IWTO micron fineness, lock the three-way tailor mirror at 60° for 5 reflections, and decode odd/even bounce parity to pivot the secret oak wardrobe.', '伦敦萨维尔街定制试衣间——按 IWTO 羊毛微米细度给四款面料排序、将三面试衣镜锁定至 60° 呈五重虚像，解码奇偶反射翻转密码推开橡木衣柜秘门。'),
      65: L('Antarctic Glaciology Ice-Core Lab — clamp the polarizing loupe to date the 69.5 m volcanic tephra layer, calibrate exact sensible+latent melt wattage (1880 W), and thaw the frozen polar bulkhead.', '南极冰芯冰川实验室——装上偏光显微镜按分段沉积速率定年 69.5 米火山灰层、计算显热与潜热总功率精准熔芯，组装热能除冰枪融化防爆舱门。'),
      66: L('Deep-Earth Geothermal Shaft Control — route five copper cooling bays to drop 340°C brine to 216°C, extrapolate lithostatic borehole pressure to 3.60 km, and bolt together the blast-valve wheel.', '深地地热竖井控制室——切换五路红铜冷却排将 340°C 卤水精准降至 216°C 排散蒸汽、线性外推 3.60 公里地层压力，组装防爆阀手轮旋开竖井。'),
      67: L('Underground Salt-Mine Chapel — refract three beams through n=1.54 halite prisms via Snell\'s Law, extrapolate Davy-lamp methane flame-cap heights, and pin the timber mine-hoist brake handle.', '地下盐矿圣堂——以斯涅尔折射定律（n=1.54）校准三面石盐棱镜点亮圣堂吊灯、借二阶差分外推戴维灯甲烷火焰帽浓度，销接原木绞车制动柄升笼逃脱。'),
      68: L('Volcanic Observatory Thermal Bunker — mount the Germanium IR lens to rank caldera fumaroles via Wien\'s Law, solve the 3-pipe Chinese Remainder Theorem purge timer, and raise the seismic blast shutter.', '火山观测站热力地堡——旋装锗晶体红外滤镜以维恩位移定律排定五处喷气孔温度、解三路同余方程设 138 秒同步清雾，编程防震钥匙升起逃生卷帘闸门。')
    };
    return map[roomId] || '';
  }

  function currentPhoto(state, has) {
    const r = state.room, v = state.view;
    if (r === 59) {
      if (v === 'room') return has('r59_pupitre_aligned') ? 'img/r59_room_racked.jpg' : 'img/r59_room_main.jpg';
      if (v === 'barrel') return 'img/r59_barrel_idle.jpg';
      if (v === 'chalk') return 'img/r59_chalk_idle.jpg';
      if (v === 'casket') return has('r59_casket_open') ? 'img/r59_casket_open.jpg' : 'img/r59_casket_closed.jpg';
      if (v === 'pupitre') return 'img/r59_pupitre_idle.jpg';
      if (v === 'door') return has('r59_door_open') ? 'img/r59_door_open.jpg' : 'img/r59_door_closed.jpg';
    }
    if (r === 60) {
      if (v === 'room') return has('r60_top_unlocked') ? 'img/r60_room_tray_open.jpg' : 'img/r60_room_main.jpg';
      if (v === 'portrait') return 'img/r60_portrait_idle.jpg';
      if (v === 'roulette') return 'img/r60_roulette_idle.jpg';
      if (v === 'poker') return has('r60_poker_revealed') ? 'img/r60_poker_revealed.jpg' : 'img/r60_poker_shrouded.jpg';
      if (v === 'podium') return 'img/r60_podium_idle.jpg';
      if (v === 'door') return has('r60_door_open') ? 'img/r60_door_open.jpg' : 'img/r60_door_closed.jpg';
    }
    if (r === 61) {
      if (v === 'room') return has('r61_dumbwaiter_open') ? 'img/r61_room_dumbwaiter_open.jpg' : 'img/r61_room_main.jpg';
      if (v === 'ledger') return 'img/r61_ledger_idle.jpg';
      if (v === 'pigeonhole') return 'img/r61_pigeonhole_idle.jpg';
      if (v === 'tube') return 'img/r61_tube_idle.jpg';
      if (v === 'dumbwaiter') return has('r61_dumbwaiter_open') ? 'img/r61_dumbwaiter_open.jpg' : 'img/r61_dumbwaiter_closed.jpg';
      if (v === 'door') return has('r61_door_open') ? 'img/r61_door_open.jpg' : 'img/r61_door_closed.jpg';
    }
    if (r === 62) {
      if (v === 'room') return has('r62_noren_parted') ? 'img/r62_room_noren_parted.jpg' : 'img/r62_room_main.jpg';
      if (v === 'counter') return 'img/r62_counter_idle.jpg';
      if (v === 'tokonoma') return 'img/r62_tokonoma_idle.jpg';
      if (v === 'hearth') return has('r62_hearth_open') ? 'img/r62_hearth_open.jpg' : 'img/r62_hearth_closed.jpg';
      if (v === 'kumiko') return 'img/r62_kumiko_idle.jpg';
      if (v === 'door') return has('r62_door_open') ? 'img/r62_door_open.jpg' : 'img/r62_door_closed.jpg';
    }
    if (r === 63) {
      if (v === 'room') return has('r63_case_open') ? 'img/r63_room_case_open.jpg' : 'img/r63_room_main.jpg';
      if (v === 'bench') return 'img/r63_bench_idle.jpg';
      if (v === 'calendar') return 'img/r63_calendar_idle.jpg';
      if (v === 'microscope') return 'img/r63_microscope_idle.jpg';
      if (v === 'glassCase') return has('r63_case_open') ? 'img/r63_case_open.jpg' : 'img/r63_case_closed.jpg';
      if (v === 'door') return has('r63_door_open') ? 'img/r63_door_open.jpg' : 'img/r63_door_closed.jpg';
    }
    if (r === 64) {
      if (v === 'room') return has('r64_wardrobe_open') ? 'img/r64_room_wardrobe_open.jpg' : 'img/r64_room_main.jpg';
      if (v === 'jacket') return 'img/r64_jacket_idle.jpg';
      if (v === 'swatches') return 'img/r64_swatches_idle.jpg';
      if (v === 'mirror') return has('r64_mirror_aligned') ? 'img/r64_mirror_aligned.jpg' : 'img/r64_mirror_idle.jpg';
      if (v === 'pedestal') return 'img/r64_pedestal_idle.jpg';
      if (v === 'wardrobe') return has('r64_wardrobe_open') ? 'img/r64_wardrobe_open.jpg' : 'img/r64_wardrobe_closed.jpg';
    }
    if (r === 65) {
      if (v === 'room') return has('r65_door_thawed') ? 'img/r65_room_thawed.jpg' : 'img/r65_room_main.jpg';
      if (v === 'bench') return 'img/r65_bench_idle.jpg';
      if (v === 'core') return 'img/r65_core_idle.jpg';
      if (v === 'locker') return has('r65_locker_open') ? 'img/r65_locker_open.jpg' : 'img/r65_locker_closed.jpg';
      if (v === 'extractor') return 'img/r65_extractor_idle.jpg';
      if (v === 'door') return has('r65_door_open') ? 'img/r65_door_open.jpg' : 'img/r65_door_closed.jpg';
    }
    if (r === 66) {
      if (v === 'room') return has('r66_manifold_solved') ? 'img/r66_room_vented.jpg' : 'img/r66_room_main.jpg';
      if (v === 'rack') return 'img/r66_rack_idle.jpg';
      if (v === 'manifold') return has('r66_manifold_solved') ? 'img/r66_manifold_solved.jpg' : 'img/r66_manifold_idle.jpg';
      if (v === 'telemetry') return has('r66_telemetry_open') ? 'img/r66_telemetry_open.jpg' : 'img/r66_telemetry_closed.jpg';
      if (v === 'door') return has('r66_door_open') ? 'img/r66_door_open.jpg' : 'img/r66_door_closed.jpg';
    }
    if (r === 67) {
      if (v === 'room') return has('r67_prism_aligned') ? 'img/r67_room_lit.jpg' : 'img/r67_room_main.jpg';
      if (v === 'bench') return 'img/r67_bench_idle.jpg';
      if (v === 'altar') return has('r67_prism_aligned') ? 'img/r67_altar_aligned.jpg' : 'img/r67_altar_idle.jpg';
      if (v === 'vent') return has('r67_lamp_placed') ? 'img/r67_vent_lit.jpg' : 'img/r67_vent_idle.jpg';
      if (v === 'hoist') return has('r67_hoist_open') ? 'img/r67_hoist_open.jpg' : 'img/r67_hoist_closed.jpg';
    }
    if (r === 68) {
      if (v === 'room') return has('r68_sulfur_cleared') ? 'img/r68_room_cleared.jpg' : 'img/r68_room_main.jpg';
      if (v === 'gearCase') return 'img/r68_case_idle.jpg';
      if (v === 'flir') return has('r68_flir_solved') ? 'img/r68_flir_solved.jpg' : 'img/r68_flir_idle.jpg';
      if (v === 'sulfur') return has('r68_sulfur_cleared') ? 'img/r68_sulfur_cleared.jpg' : 'img/r68_sulfur_idle.jpg';
      if (v === 'shutter') return has('r68_shutter_open') ? 'img/r68_shutter_open.jpg' : 'img/r68_shutter_closed.jpg';
    }
    return null;
  }

  function currentSceneProps(state, has) {
    const r = state.room, v = state.view, p = [];
    if (r === 59) {
      if (v === 'barrel' && !has('r59_blade_taken')) p.push({ id: 'r59_blade', asset: 'prop_sabre_blade', x: 34, y: 54, w: 28, h: 22, rot: -14 });
      if (v === 'casket' && has('r59_casket_open') && !has('r59_hilt_taken')) p.push({ id: 'r59_hilt', asset: 'prop_sabre_hilt', x: 50, y: 44, w: 20, h: 20, rot: -6 });
      if (v === 'pupitre') {
        if (has('r59_sabre_aligned') && !has('r59_magnum_sabred')) p.push({ id: 'r59_sabre_in', asset: 'prop_champagne_sabre', x: 45, y: 55, w: 24, h: 22, rot: -16, inserted: true, turnDeg: -38 });
        if (has('r59_magnum_sabred') && !has('r59_key_taken')) p.push({ id: 'r59_ckey', asset: 'prop_cellar_key', x: 48, y: 60, w: 16, h: 18, rot: 64 });
      }
      if (v === 'door' && has('r59_door_key_in') && !has('r59_door_open')) p.push({ id: 'r59_dkey_in', asset: 'prop_cellar_key', x: 53, y: 73, w: 10, h: 16, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 60) {
      if (v === 'portrait' && !has('r60_rake_taken')) p.push({ id: 'r60_rake', asset: 'prop_rake_head', x: 60, y: 90, w: 20, h: 14, rot: -12 });
      if (v === 'roulette' && !has('r60_shaft_taken')) p.push({ id: 'r60_shaft', asset: 'prop_mahogany_shaft', x: 87, y: 52, w: 18, h: 44, rot: 78 });
      if (v === 'poker' && has('r60_rake_hooked') && !has('r60_poker_revealed')) p.push({ id: 'r60_rake_in', asset: 'prop_croupier_rake', x: 56, y: 44, w: 28, h: 24, rot: 14, inserted: true, turnDeg: -26 });
      if (v === 'podium' && has('r60_safe_open') && !has('r60_key_taken')) p.push({ id: 'r60_mkey', asset: 'prop_gold_key', x: 67, y: 58, w: 18, h: 20, rot: 18 });
      if (v === 'door' && has('r60_door_key_in') && !has('r60_door_open')) p.push({ id: 'r60_dkey_in', asset: 'prop_gold_key', x: 51, y: 56, w: 10, h: 16, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 61) {
      if (v === 'ledger' && !has('r61_shaft_taken')) p.push({ id: 'r61_shaft', asset: 'prop_crank_shaft', x: 73, y: 59, w: 22, h: 20, rot: -14 });
      if (v === 'tube' && has('r61_pigeonhole_open') && !has('r61_wheel_taken')) p.push({ id: 'r61_wheel', asset: 'prop_pulley_wheel', x: 53, y: 76, w: 19, h: 22, rot: 8 });
      if (v === 'dumbwaiter') {
        if (has('r61_crank_in') && !has('r61_dumbwaiter_open')) p.push({ id: 'r61_crank_prop', asset: 'prop_dumbwaiter_crank', x: 71, y: 65, w: 16, h: 22, rot: 0, inserted: true, turnDeg: 180 });
        if (has('r61_dumbwaiter_open') && !has('r61_key_taken')) p.push({ id: 'r61_lkey', asset: 'prop_faberge_key', x: 43, y: 78, w: 16, h: 16, rot: 10 });
      }
      if (v === 'door' && has('r61_door_key_in') && !has('r61_door_open')) p.push({ id: 'r61_dkey_in', asset: 'prop_faberge_key', x: 60, y: 50, w: 10, h: 16, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 62) {
      if (v === 'counter' && !has('r62_pin_taken')) p.push({ id: 'r62_pin', asset: 'prop_kumiko_pin', x: 64, y: 56, w: 18, h: 20, rot: -16 });
      if (v === 'hearth' && has('r62_hearth_open') && !has('r62_wedge_taken')) p.push({ id: 'r62_wedge', asset: 'prop_hinoki_wedge', x: 50, y: 71, w: 20, h: 15, rot: -6 });
      if (v === 'kumiko') {
        if (has('r62_kumiko_key_in') && !has('r62_kumiko_open')) p.push({ id: 'r62_kkey_in', asset: 'prop_kumiko_key', x: 71, y: 46, w: 14, h: 16, rot: -8, inserted: true, turnDeg: 30 });
        if (has('r62_kumiko_open') && !has('r62_shoji_key_taken')) p.push({ id: 'r62_skey', asset: 'prop_fusuma_key', x: 50, y: 32, w: 16, h: 16, rot: 32 });
      }
      if (v === 'door' && has('r62_door_key_in') && !has('r62_door_open')) p.push({ id: 'r62_dkey_in', asset: 'prop_fusuma_key', x: 50, y: 86, w: 11, h: 16, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 63) {
      if (v === 'bench' && !has('r63_crystal_taken')) p.push({ id: 'r63_crystal', asset: 'prop_watch_crystal', x: 49, y: 58, w: 18, h: 22, rot: -8 });
      if (v === 'calendar' && has('r63_calendar_open') && !has('r63_brush_taken')) p.push({ id: 'r63_brush', asset: 'prop_graphite_kit', x: 50, y: 82, w: 20, h: 16, rot: 4 });
      if (v === 'glassCase') {
        if (has('r63_print_placed') && !has('r63_case_open')) p.push({ id: 'r63_print_in', asset: 'prop_lifted_print', x: 60, y: 84, w: 11, h: 14, rot: 0, inserted: true, turnDeg: -14 });
        if (has('r63_case_open') && !has('r63_key_taken')) p.push({ id: 'r63_vkey', asset: 'prop_silver_key', x: 50, y: 47, w: 16, h: 18, rot: 42 });
      }
      if (v === 'door' && has('r63_door_key_in') && !has('r63_door_open')) p.push({ id: 'r63_dkey_in', asset: 'prop_silver_key', x: 50, y: 50, w: 12, h: 18, rot: 0, inserted: true, turnDeg: 180 });
    }
    if (r === 64) {
      if (v === 'jacket' && !has('r64_pin_taken')) p.push({ id: 'r64_pin', asset: 'prop_protractor_pin', x: 72, y: 68, w: 16, h: 18, rot: -14 });
      if (v === 'swatches' && has('r64_swatches_open') && !has('r64_bow_taken')) p.push({ id: 'r64_bow', asset: 'prop_hinge_bow', x: 50, y: 78, w: 16, h: 18, rot: 8 });
      if (v === 'mirror' && has('r64_mirror_key_in') && !has('r64_mirror_aligned')) p.push({ id: 'r64_hkey_in', asset: 'prop_mirror_hinge_key', x: 50, y: 42, w: 12, h: 18, rot: -4, inserted: true, turnDeg: 60 });
      if (v === 'pedestal' && has('r64_pedestal_open') && !has('r64_toggle_taken')) p.push({ id: 'r64_wkey', asset: 'prop_loft_key', x: 64, y: 36, w: 16, h: 17, rot: 24 });
      if (v === 'wardrobe' && has('r64_wardrobe_key_in') && !has('r64_wardrobe_open')) p.push({ id: 'r64_dkey_in', asset: 'prop_loft_key', x: 60, y: 60, w: 11, h: 17, rot: 0, inserted: true, turnDeg: 75 });
    }
    if (r === 65) {
      if (v === 'bench' && !has('r65_loupe_taken')) p.push({ id: 'r65_loupe', asset: 'prop_vernier_loupe', x: 68, y: 50, w: 20, h: 24, rot: -10 });
      if (v === 'core' && has('r65_loupe_mounted')) p.push({ id: 'r65_loupe_in', asset: 'prop_vernier_loupe', x: 47.5, y: 23.5, w: 14, h: 22, rot: 0, inserted: !has('r65_core_inspected'), turnDeg: 18 });
      if (v === 'locker' && has('r65_locker_open') && !has('r65_cell_taken')) p.push({ id: 'r65_cell', asset: 'prop_cryo_cell', x: 50, y: 65, w: 18, h: 22, rot: -4 });
      if (v === 'extractor' && has('r65_extractor_open') && !has('r65_barrel_taken')) p.push({ id: 'r65_barrel', asset: 'prop_lance_barrel', x: 73, y: 61, w: 24, h: 20, rot: -14 });
      if (v === 'door' && has('r65_door_thawed') && !has('r65_door_open')) p.push({ id: 'r65_lance_in', asset: 'prop_thermal_lance', x: 50, y: 50, w: 20, h: 22, rot: -20, inserted: true, turnDeg: -22 });
    }
    if (r === 66) {
      if (v === 'rack' && !has('r66_vkey_taken')) p.push({ id: 'r66_vkey', asset: 'prop_valve_key', x: 68, y: 73, w: 22, h: 20, rot: -12 });
      if (v === 'manifold') {
        if (has('r66_valve_seated') && !has('r66_manifold_solved')) p.push({ id: 'r66_vkey_in', asset: 'prop_valve_key', x: 18, y: 40.5, w: 18, h: 24, rot: 0, inserted: true, turnDeg: 90 });
        if (has('r66_manifold_solved') && !has('r66_rim_taken')) p.push({ id: 'r66_rim', asset: 'prop_wheel_rim', x: 61.5, y: 76.5, w: 20, h: 28, rot: 8 });
      }
      if (v === 'telemetry' && has('r66_telemetry_open') && !has('r66_hub_taken')) p.push({ id: 'r66_hub', asset: 'prop_drive_hub', x: 50, y: 77, w: 16, h: 18, rot: 6 });
      if (v === 'door' && has('r66_wheel_mounted') && !has('r66_door_open')) p.push({ id: 'r66_wheel_in', asset: 'prop_assembled_wheel', x: 50, y: 57.5, w: 22, h: 36, rot: 0, inserted: true, turnDeg: -180 });
    }
    if (r === 67) {
      if (v === 'bench' && !has('r67_lamp_taken')) p.push({ id: 'r67_lamp', asset: 'prop_davy_lamp', x: 64, y: 57.5, w: 18, h: 32, rot: 0 });
      if (v === 'altar' && has('r67_prism_aligned') && !has('r67_pawl_taken')) p.push({ id: 'r67_pawl', asset: 'prop_ratchet_pawl', x: 50, y: 77, w: 18, h: 22, rot: -6 });
      if (v === 'vent') {
        if (has('r67_lamp_placed') && !has('r67_vent_open')) p.push({ id: 'r67_lamp_in', asset: 'prop_davy_lamp', x: 36.5, y: 55.5, w: 15, h: 34, rot: 0, inserted: true, turnDeg: 14 });
        if (has('r67_vent_open') && !has('r67_bar_taken')) p.push({ id: 'r67_bar', asset: 'prop_brake_bar', x: 68, y: 59, w: 28, h: 18, rot: -2 });
      }
      if (v === 'hoist' && has('r67_handle_slotted') && !has('r67_hoist_open')) p.push({ id: 'r67_handle_in', asset: 'prop_hoist_handle', x: 70, y: 44, w: 20, h: 32, rot: 0, inserted: true, turnDeg: -40 });
    }
    if (r === 68) {
      if (v === 'gearCase' && !has('r68_lens_taken')) p.push({ id: 'r68_lens', asset: 'prop_ir_lens', x: 52, y: 60, w: 20, h: 28, rot: 0 });
      if (v === 'flir') {
        if (has('r68_lens_mounted') && !has('r68_flir_solved')) p.push({ id: 'r68_lens_in', asset: 'prop_ir_lens', x: 24, y: 49, w: 16, h: 28, rot: 0, inserted: true, turnDeg: 90 });
        if (has('r68_flir_solved') && !has('r68_chip_taken')) p.push({ id: 'r68_chip', asset: 'prop_override_chip', x: 68.5, y: 80, w: 16, h: 14, rot: 4 });
      }
      if (v === 'sulfur' && has('r68_sulfur_cleared') && !has('r68_housing_taken')) p.push({ id: 'r68_housing', asset: 'prop_key_housing', x: 74.5, y: 64, w: 14, h: 20, rot: 0 });
      if (v === 'shutter' && has('r68_key_seated') && !has('r68_shutter_open')) p.push({ id: 'r68_skey_in', asset: 'prop_seismic_key', x: 90, y: 53, w: 8, h: 14, rot: 0, inserted: true, turnDeg: 90 });
    }
    return p;
  }

  function renderHits(state, has, h) {
    const r = state.room, v = state.view;
    if (r === 59) {
      if (v === 'room') return [h('zoom:barrel', 4, 50, 26, 48), h('zoom:chalk', 16, 12, 20, 34), h('zoom:casket', 31, 47, 16, 18), h('zoom:pupitre', 50, 28, 24, 64), h('zoom:door', 78, 15, 20, 74)].join('');
      if (v === 'barrel') return h('r59_readRemuageNote', 56, 46, 32, 38, 'action') + (!has('r59_blade_taken') ? h('r59_takeBlade', 13, 36, 42, 36, 'grab') : '');
      if (v === 'chalk') return h('r59_openChalkLedger', 26, 20, 48, 54, 'action');
      if (v === 'casket') {
        if (!has('r59_casket_open')) return h('r59_openCasketKeypad', 24, 38, 52, 38, 'action');
        return !has('r59_hilt_taken') ? h('r59_takeHilt', 30, 30, 40, 28, 'grab') : h('r59_readEmptyCasket', 24, 24, 52, 54, 'action');
      }
      if (v === 'pupitre') {
        if (!has('r59_pupitre_aligned')) return h('r59_openPupitreRack', 10, 8, 80, 84, 'action');
        if (!has('r59_sabre_aligned') && !has('r59_magnum_sabred')) return h('r59_openPupitreRack', 8, 10, 18, 80, 'action') + h('r59_alignSabre', 28, 30, 44, 48, 'action');
        if (has('r59_sabre_aligned') && !has('r59_magnum_sabred')) return h('r59_shearMagnum', 28, 30, 44, 48, 'action');
        return h('r59_openPupitreRack', 8, 10, 18, 80, 'action') + (!has('r59_key_taken') ? h('r59_takeCellarKey', 32, 44, 36, 32, 'grab') : '');
      }
      if (v === 'door') {
        if (!has('r59_door_key_in') && !has('r59_door_open')) return h('r59_insertKey', 42, 58, 20, 26, 'action');
        if (has('r59_door_key_in') && !has('r59_door_open')) return h('r59_turnKey', 42, 58, 20, 26, 'action');
        return h('finishEscape', 30, 12, 40, 84, 'action');
      }
    }
    if (r === 60) {
      if (v === 'room') return [h('zoom:portrait', 4, 15, 18, 74), h('zoom:roulette', 23, 58, 21, 36), h('zoom:door', 45, 24, 11, 45), h('zoom:poker', 56, 52, 22, 28), h('zoom:podium', 79, 58, 20, 40)].join('');
      if (v === 'portrait') return h('r60_openHouseRules', 32, 4, 36, 74, 'action') + (!has('r60_rake_taken') ? h('r60_takeRakeHead', 42, 81, 36, 17, 'grab') : '');
      if (v === 'roulette') return h('r60_openRouletteWheel', 6, 6, 68, 88, 'action') + (!has('r60_shaft_taken') ? h('r60_takeShaft', 76, 16, 22, 72, 'grab') : '');
      if (v === 'poker') {
        if (!has('r60_rake_hooked') && !has('r60_poker_revealed')) return h('r60_hookShroud', 20, 18, 62, 58, 'action');
        if (has('r60_rake_hooked') && !has('r60_poker_revealed')) return h('r60_pullShroud', 20, 18, 62, 58, 'action');
        return h('r60_openPokerTable', 16, 36, 70, 34, 'action');
      }
      if (v === 'podium') {
        if (!has('r60_top_unlocked')) return h('r60_openTopDial', 10, 10, 42, 66, 'action');
        if (!has('r60_safe_open')) return h('r60_openInnerSafe', 10, 10, 42, 66, 'action');
        return !has('r60_key_taken') ? h('r60_takeMonteCarloKey', 48, 36, 38, 44, 'grab') : h('r60_readEmptyPodium', 14, 14, 72, 72, 'action');
      }
      if (v === 'door') {
        if (!has('r60_door_key_in') && !has('r60_door_open')) return h('r60_insertKey', 40, 38, 20, 30, 'action');
        if (has('r60_door_key_in') && !has('r60_door_open')) return h('r60_turnKey', 40, 38, 20, 30, 'action');
        return h('finishEscape', 34, 10, 32, 84, 'action');
      }
    }
    if (r === 61) {
      if (v === 'room') return [h('zoom:ledger', 4, 52, 38, 38), h('zoom:pigeonhole', 20, 16, 20, 35), h('zoom:tube', 46, 8, 12, 59), h('zoom:dumbwaiter', 59, 25, 15, 38), h('zoom:door', 84, 18, 16, 66)].join('');
      if (v === 'ledger') return h('r61_openGuestLedger', 6, 30, 44, 54, 'action') + (!has('r61_shaft_taken') ? h('r61_takeShaft', 54, 38, 38, 42, 'grab') : '');
      if (v === 'pigeonhole') return h('r61_openPigeonhole', 7, 6, 86, 90, 'action');
      if (v === 'tube') {
        if (!has('r61_pigeonhole_open')) return h('r61_readEmptyTube', 30, 10, 44, 78, 'action');
        return h('r61_readDispatchSlip', 34, 6, 32, 48, 'action') + (!has('r61_wheel_taken') ? h('r61_takeWheel', 34, 56, 40, 36, 'grab') : '');
      }
      if (v === 'dumbwaiter') {
        if (!has('r61_dial_open')) return h('r61_openDumbwaiterKeypad', 24, 18, 56, 68, 'action');
        if (!has('r61_crank_in') && !has('r61_dumbwaiter_open')) return h('r61_seatCrank', 24, 18, 56, 68, 'action');
        if (has('r61_crank_in') && !has('r61_dumbwaiter_open')) return h('r61_windCrank', 24, 18, 56, 68, 'action');
        return !has('r61_key_taken') ? h('r61_takeLobbyKey', 30, 62, 26, 26, 'grab') : h('r61_readEmptyDumbwaiter', 24, 18, 52, 68, 'action');
      }
      if (v === 'door') {
        if (!has('r61_door_key_in') && !has('r61_door_open')) return h('r61_insertKey', 52, 38, 16, 28, 'action');
        if (has('r61_door_key_in') && !has('r61_door_open')) return h('r61_turnKey', 52, 38, 16, 28, 'action');
        return h('finishEscape', 38, 12, 26, 80, 'action');
      }
    }
    if (r === 62) {
      if (v === 'room') return [h('zoom:tokonoma', 6, 15, 24, 45), h('zoom:counter', 2, 62, 42, 36), h('zoom:hearth', 45, 49, 13, 32), h('zoom:kumiko', 58, 65, 17, 27), h('zoom:door', 76, 18, 20, 72)].join('');
      if (v === 'counter') return h('r62_readCourseCard', 5, 30, 28, 38, 'action') + (!has('r62_pin_taken') ? h('r62_takePin', 48, 38, 34, 34, 'grab') : '');
      if (v === 'tokonoma') return h('r62_openTokonomaScroll', 24, 10, 52, 78, 'action');
      if (v === 'hearth') {
        if (!has('r62_hearth_open')) return h('r62_openHearthKeypad', 20, 54, 60, 38, 'action');
        return !has('r62_wedge_taken') ? h('r62_takeWedge', 30, 60, 40, 22, 'grab') : h('r62_readEmptyHearth', 24, 16, 52, 70, 'action');
      }
      if (v === 'kumiko') {
        if (!has('r62_kumiko_key_in') && !has('r62_kumiko_open')) return h('r62_seatJoineryKey', 20, 20, 60, 62, 'action');
        if (has('r62_kumiko_key_in') && !has('r62_kumiko_open')) return h('r62_openKumikoFromProp', 20, 20, 60, 62, 'action');
        return h('r62_openKumiko', 20, 46, 56, 36, 'action') + (!has('r62_shoji_key_taken') ? h('r62_takeShojiKey', 36, 20, 28, 24, 'grab') : '');
      }
      if (v === 'door') {
        if (!has('r62_noren_parted')) return h('r62_partNoren', 12, 12, 76, 52, 'action');
        if (!has('r62_door_key_in') && !has('r62_door_open')) return h('r62_insertKey', 40, 72, 20, 26, 'action');
        if (has('r62_door_key_in') && !has('r62_door_open')) return h('r62_turnKey', 40, 72, 20, 26, 'action');
        return h('finishEscape', 31, 14, 38, 84, 'action');
      }
    }
    if (r === 63) {
      if (v === 'room') return [h('zoom:bench', 0, 38, 26, 58), h('zoom:calendar', 27, 23, 11, 58), h('zoom:microscope', 41, 34, 20, 32), h('zoom:glassCase', 62, 27, 13, 68), h('zoom:door', 77, 21, 19, 58)].join('');
      if (v === 'bench') return h('r63_readObservatoryPlaque', 18, 12, 28, 28, 'action') + (!has('r63_crystal_taken') ? h('r63_takeCrystal', 34, 42, 32, 32, 'grab') : '');
      if (v === 'calendar') return h('r63_openCalendar', 22, 16, 56, 48, 'action') + (has('r63_calendar_open') && !has('r63_brush_taken') ? h('r63_takeBrush', 30, 72, 40, 22, 'grab') : '');
      if (v === 'microscope') return h('r63_openTourbillonScope', 26, 6, 48, 88, 'action');
      if (v === 'glassCase') {
        if (!has('r63_code_open')) return h('r63_openCaseKeypad', 24, 24, 52, 72, 'action');
        if (!has('r63_print_placed') && !has('r63_case_open')) return h('r63_placePrint', 24, 24, 52, 72, 'action');
        if (has('r63_print_placed') && !has('r63_case_open')) return h('r63_liftDome', 24, 24, 52, 72, 'action');
        return !has('r63_key_taken') ? h('r63_takeVaultKey', 36, 34, 28, 28, 'grab') : h('r63_readEmptyCase', 30, 16, 40, 76, 'action');
      }
      if (v === 'door') {
        if (!has('r63_door_key_in') && !has('r63_door_open')) return h('r63_insertKey', 38, 32, 24, 36, 'action');
        if (has('r63_door_key_in') && !has('r63_door_open')) return h('r63_turnKey', 38, 32, 24, 36, 'action');
        return h('finishEscape', 36, 18, 36, 80, 'action');
      }
    }
    if (r === 64) {
      if (v === 'room') return [h('zoom:jacket', 4, 21, 20, 74), h('zoom:swatches', 25, 52, 15, 28), h('zoom:mirror', 41, 18, 26, 56), h('zoom:pedestal', 45, 76, 18, 18), h('zoom:wardrobe', 82, 14, 14, 72)].join('');
      if (v === 'jacket') return h('r64_readTailorCard', 16, 42, 26, 28, 'action') + (!has('r64_pin_taken') ? h('r64_takePin', 56, 52, 34, 34, 'grab') : '');
      if (v === 'swatches') {
        if (!has('r64_swatches_open')) return h('r64_openWoolSwatches', 4, 8, 92, 42, 'action') + h('r64_openSwatchesKeypad', 38, 51, 24, 15, 'action');
        return h('r64_openWoolSwatches', 4, 8, 92, 42, 'action') + (!has('r64_bow_taken') ? h('r64_takeBow', 32, 66, 36, 26, 'grab') : '');
      }
      if (v === 'mirror') {
        if (!has('r64_mirror_key_in') && !has('r64_mirror_aligned')) return h('r64_seatMirrorKey', 32, 28, 36, 44, 'action');
        if (has('r64_mirror_key_in') && !has('r64_mirror_aligned')) return h('r64_openMirrorFromProp', 22, 24, 56, 66, 'action');
        return h('r64_openMirror', 22, 24, 56, 66, 'action');
      }
      if (v === 'pedestal') {
        if (!has('r64_pedestal_open')) return h('r64_openPedestalKeypad', 16, 22, 68, 68, 'action');
        return !has('r64_toggle_taken') ? h('r64_takeWardrobeKey', 48, 22, 34, 28, 'grab') : h('r64_readEmptyPedestal', 20, 20, 60, 64, 'action');
      }
      if (v === 'wardrobe') {
        if (!has('r64_wardrobe_key_in') && !has('r64_wardrobe_open')) return h('r64_insertKey', 52, 38, 16, 28, 'action');
        if (has('r64_wardrobe_key_in') && !has('r64_wardrobe_open')) return h('r64_depressHook', 52, 38, 16, 28, 'action');
        return h('finishEscape', 38, 10, 26, 84, 'action');
      }
    }
    if (r === 65) {
      if (v === 'room') return [h('zoom:bench', 0, 60, 28, 40), h('zoom:core', 20, 45, 31, 14), h('zoom:locker', 52, 30, 22, 28), h('zoom:extractor', 50, 59, 26, 41), h('zoom:door', 78, 21, 20, 66)].join('');
      if (v === 'bench') return h('r65_readDrillLog', 4, 10, 41, 78, 'action') + (!has('r65_loupe_taken') ? h('r65_takeLoupe', 52, 34, 34, 34, 'grab') : '');
      if (v === 'core') {
        if (!has('r65_loupe_mounted')) return h('r65_mountLoupe', 14, 12, 74, 68, 'action');
        if (!has('r65_core_inspected')) return h('r65_inspectCoreProp', 14, 12, 74, 68, 'action');
        return h('r65_openCoreTrough', 14, 12, 74, 68, 'action');
      }
      if (v === 'locker') {
        if (!has('r65_locker_open')) return h('r65_openLockerKeypad', 22, 16, 56, 70, 'action');
        return !has('r65_cell_taken') ? h('r65_takeCryoCell', 34, 48, 32, 32, 'grab') : h('r65_readEmptyLocker', 22, 16, 56, 70, 'action');
      }
      if (v === 'extractor') return h('r65_openExtractor', 12, 10, 42, 78, 'action') + (has('r65_extractor_open') && !has('r65_barrel_taken') ? h('r65_takeBarrel', 54, 44, 38, 36, 'grab') : '');
      if (v === 'door') {
        if (!has('r65_door_thawed') && !has('r65_door_open')) return h('r65_thawDoor', 34, 36, 32, 58, 'action');
        if (has('r65_door_thawed') && !has('r65_door_open')) return h('r65_spinDogWheel', 34, 36, 32, 58, 'action');
        return h('finishEscape', 38, 20, 34, 78, 'action');
      }
    }
    if (r === 66) {
      if (v === 'room') return [h('zoom:rack', 4, 28, 19, 44), h('zoom:manifold', 25, 7, 26, 79), h('zoom:telemetry', 52, 47, 17, 33), h('zoom:door', 70, 21, 29, 64)].join('');
      if (v === 'rack') return h('r66_readThermalSpec', 16, 18, 28, 66, 'action') + (!has('r66_vkey_taken') ? h('r66_takeValveKey', 48, 60, 40, 26, 'grab') : '');
      if (v === 'manifold') {
        if (!has('r66_valve_seated') && !has('r66_manifold_solved')) return h('r66_seatValveKey', 8, 12, 86, 44, 'action');
        if (has('r66_valve_seated') && !has('r66_manifold_solved')) return h('r66_openManifoldFromProp', 8, 12, 86, 44, 'action');
        return h('r66_openManifold', 14, 6, 78, 46, 'action') + (!has('r66_rim_taken') ? h('r66_takeRim', 46, 56, 32, 38, 'grab') : '');
      }
      if (v === 'telemetry') {
        if (!has('r66_telemetry_open')) return h('r66_openPressureLog', 16, 20, 68, 22, 'action') + h('r66_openTelemetryKeypad', 14, 43, 32, 20, 'action');
        return h('r66_openPressureLog', 16, 20, 68, 22, 'action') + (!has('r66_hub_taken') ? h('r66_takeHub', 32, 66, 36, 26, 'grab') : '');
      }
      if (v === 'door') {
        if (!has('r66_wheel_mounted') && !has('r66_door_open')) return h('r66_mountWheel', 34, 34, 32, 48, 'action');
        if (has('r66_wheel_mounted') && !has('r66_door_open')) return h('r66_spinWheel', 34, 34, 32, 48, 'action');
        return h('finishEscape', 32, 24, 36, 64, 'action');
      }
    }
    if (r === 67) {
      if (v === 'room') return [h('zoom:bench', 3, 30, 23, 66), h('zoom:altar', 35, 34, 27, 59), h('zoom:vent', 63, 32, 11, 49), h('zoom:hoist', 75, 21, 23, 71)].join('');
      if (v === 'bench') return h('r67_readFiredampChart', 20, 2, 53, 32, 'action') + (!has('r67_lamp_taken') ? h('r67_takeLamp', 50, 38, 28, 40, 'grab') : '');
      if (v === 'altar') return h('r67_openHalitePrism', 13, 7, 73, 38, 'action') + (has('r67_prism_aligned') && !has('r67_pawl_taken') ? h('r67_takePawl', 34, 56, 32, 38, 'grab') : '');
      if (v === 'vent') {
        if (!has('r67_lamp_placed') && !has('r67_vent_open')) return h('r67_placeLamp', 24, 8, 24, 80, 'action');
        if (has('r67_lamp_placed') && !has('r67_vent_open')) return h('r67_openChimneyFromProp', 24, 8, 55, 40, 'action');
        return h('r67_openChimney', 24, 8, 55, 38, 'action') + (!has('r67_bar_taken') ? h('r67_takeBrakeBar', 49, 48, 37, 36, 'grab') : '');
      }
      if (v === 'hoist') {
        if (!has('r67_handle_slotted') && !has('r67_hoist_open')) return h('r67_slotHandle', 20, 20, 62, 74, 'action');
        if (has('r67_handle_slotted') && !has('r67_hoist_open')) return h('r67_throwLever', 20, 20, 62, 74, 'action');
        return h('finishEscape', 20, 22, 36, 72, 'action');
      }
    }
    if (r === 68) {
      if (v === 'room') return [h('zoom:gearCase', 6, 47, 29, 41), h('zoom:flir', 36, 47, 16, 22), h('zoom:sulfur', 54, 16, 13, 61), h('zoom:shutter', 70, 27, 26, 54)].join('');
      if (v === 'gearCase') return h('r68_readWienPlaque', 32, 8, 28, 20, 'action') + (!has('r68_lens_taken') ? h('r68_takeLens', 38, 37, 28, 42, 'grab') : '');
      if (v === 'flir') {
        if (!has('r68_lens_mounted') && !has('r68_flir_solved')) return h('r68_mountLens', 14, 16, 36, 58, 'action');
        if (has('r68_lens_mounted') && !has('r68_flir_solved')) return h('r68_openFlirFromProp', 14, 12, 72, 54, 'action');
        return h('r68_openFlir', 14, 12, 72, 54, 'action') + (!has('r68_chip_taken') ? h('r68_takeChip', 55, 68, 27, 24, 'grab') : '');
      }
      if (v === 'sulfur') {
        if (!has('r68_sulfur_cleared')) return h('r68_openSulfurChart', 16, 26, 28, 54, 'action') + h('r68_openSulfurKeypad', 48, 26, 20, 38, 'action');
        return h('r68_openSulfurChart', 16, 26, 28, 54, 'action') + (!has('r68_housing_taken') ? h('r68_takeHousing', 65, 48, 19, 32, 'grab') : '');
      }
      if (v === 'shutter') {
        if (!has('r68_key_seated') && !has('r68_shutter_open')) return h('r68_insertKey', 19, 18, 79, 74, 'action');
        if (has('r68_key_seated') && !has('r68_shutter_open')) return h('r68_pullRelease', 19, 18, 79, 74, 'action');
        return h('finishEscape', 19, 20, 62, 72, 'action');
      }
    }
    return '';
  }

  function getNextHint(state, has, L) {
    const r = state.room;
    if (r === 59) {
      if (!has('r59_blade_taken')) return { text: L('Zoom into the candlelit barrel on the left — read the Remuage riddling schedule & collect the Engraved Sabre Blade!', '点左侧烛光品酒木桶放大——阅读转瓶时间表并拾取「雕花香槟军刀刃」！'), spot: { view: 'room', x: 12, y: 66 } };
      if (!has('r59_casket_open')) return { text: L('Jan 25, 2016 + 4 yrs = Jan 25, 2020 (LEAP YEAR: Feb = 29 days!). +75 days = 6(Jan)+29(Feb)+31(Mar)+9(Apr) → April 9! Enter 0409 on the oak casket!', '2016年1月25日 + 4年 = 2020年1月25日（闰年二月29天！）。再加75天：1月剩6 + 2月29 + 3月31 + 4月9 = 4月9日 → 橡木匣输入 0409！'), spot: { view: 'room', x: 50, y: 66 } };
      if (!has('r59_hilt_taken')) return { text: L('Collect the Napoleon Brass Sabre Hilt from the opened oak vintage casket!', '从打开的橡木珍藏匣拾取「拿破仑黄铜刀柄」！'), spot: { view: 'casket', x: 50, y: 58 } };
      if (!has('r59_sabre_built')) return { text: L('Tap 🔍 on Sabre Blade in toolbox, pick Napoleon Brass Hilt, and lock together the Ceremonial Champagne Sabre!', '点道具栏「雕花香槟军刀刃」🔍，选中「拿破仑黄铜刀柄」组装成「仪式香槟军刀」！'), spot: null };
      if (!has('r59_pupitre_aligned')) return { text: L('Pupitre targets: A(30+45=75°, 6×45°=9h), B(25+40=65°, 5×90°=3h), C(20+60=80°, 4×45°=6h), D(15+30=45°, 4×90°=12h)! Align all 4 rows!', '转瓶架目标：A(75°/9点)、B(65°/3点)、C(80°/6点)、D(45°/12点)！将四排全部校准！'), spot: { view: 'room', x: 69, y: 56 } };
      if (!has('r59_sabre_aligned') && !has('r59_magnum_sabred')) return { text: L('Pick Ceremonial Champagne Sabre in toolbox and align its dull spine flush along the chilled Magnum glass seam!', '选中「仪式香槟军刀」，点击转瓶架暗格里的陈年大瓶香槟对准玻璃接缝！'), spot: { view: 'pupitre', x: 64, y: 52 } };
      if (!has('r59_magnum_sabred')) return { text: L('Tap the aligned Champagne Sabre again to shear the Magnum lip cleanly and release the Cellar Gate Key!', '再点一次仪式香槟军刀利落削开瓶口，弹出锻铁地窖门钥匙！'), spot: { view: 'pupitre', x: 54, y: 52 } };
      if (!has('r59_key_taken')) return { text: L('Collect the Wrought-Iron Cellar Key from inside the sabred Magnum recess!', '拾取削开的大瓶香槟暗槽里的「锻铁地窖门钥匙」！'), spot: { view: 'pupitre', x: 66, y: 68 } };
      if (!has('r59_door_key_in')) return { text: L('Zoom into the wrought-iron cellar gate, pick Cellar Gate Key, and insert it into the padlock.', '点右侧锻铁地窖门放大，选中「锻铁地窖门钥匙」插入古董铁锁。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the inserted Cellar Gate Key again to unclasp the padlock and escape Les Crayeres!', '再点一次钥匙打开地窖锻铁大门逃脱！'), spot: { view: 'door', x: 42, y: 56 } };
    }
    if (r === 60) {
      if (!has('r60_rake_taken')) return { text: L('Zoom into the gilded portrait alcove — read the European Roulette opposite-sector rule & grab Brass Rake Head!', '点左侧鎏金肖像壁龛放大——阅读欧式轮盘对侧规则并拾取「黄铜筹码耙头」！'), spot: { view: 'room', x: 11, y: 50 } };
      if (!has('r60_shaft_taken')) return { text: L('Zoom into the European single-zero roulette wheel — note Ivory 19 (idx 3) & Gold 36 (idx 13), and grab Mahogany Shaft!', '点欧式轮盘桌放大——记下象牙球 19（序3）与金球 36（序13），并拾取「螺纹红木耙柄」！'), spot: { view: 'room', x: 31, y: 64 } };
      if (!has('r60_rake_built')) return { text: L('Tap 🔍 on Brass Rake Head in toolbox, pick Mahogany Shaft, and screw together Full-Length Croupier Rake!', '点道具栏「黄铜筹码耙头」🔍，选中「螺纹红木耙柄」旋合成「荷官长柄筹码耙」！'), spot: null };
      if (!has('r60_rake_hooked') && !has('r60_poker_revealed')) return { text: L('Zoom into the Texas Hold\'em table, pick Croupier Rake, and hook the weighted velvet shroud ring!', '点德州扑克桌放大，选中「荷官长柄筹码耙」勾住天鹅绒盖布铜环！'), spot: { view: 'room', x: 51, y: 66 } };
      if (!has('r60_poker_revealed')) return { text: L('Tap the hooked Croupier Rake again to pull the shroud back and reveal the 5-card board & 4 VIP hands!', '再点一次筹码耙拉开盖布，显露五张公共牌与四位贵宾手牌！'), spot: { view: 'poker', x: 52, y: 54 } };
      if (!has('r60_top_unlocked')) return { text: L('Opposite Ivory 19 (idx 3): idx 21(16)+22(33) = 49. Opposite Gold 36 (idx 13): idx 31(7)+32(28) = 35 → enter 4935 on the podium top dial!', '象牙球19对侧：16+33=49；金球36对侧：7+28=35 → 在荷官筹码台顶层密码盘输入 4935！'), spot: { view: 'room', x: 70, y: 62 } };
      if (!has('r60_safe_open')) return { text: L('Board K-K-10-10-6: #4 Full House K-K-K-10-10 (1st) > #9 Full House 10-10-10-K-K (2nd) > #2 Two Pair K-K-Q-Q-10 (3rd) > #6 K-K-10-10-A (4th) → enter 4926!', '公共牌 K-K-10-10-6：4号 K葫芦 > 9号 10葫芦 > 2号 KKQQ10两对 > 6号 KK1010A两对 → 内层保险箱输入 4926！'), spot: { view: 'podium', x: 50, y: 52 } };
      if (!has('r60_key_taken')) return { text: L('Collect the Salon Prive Gilded Key from inside the opened croupier podium safe!', '从开启的荷官筹码台保险箱拾取「贵宾沙龙鎏金钥匙」！'), spot: { view: 'podium', x: 52, y: 66 } };
      if (!has('r60_door_key_in')) return { text: L('Zoom into the gilded double salon doors, pick Salon Prive Key, and insert it.', '点右侧鎏金双开门放大，选中「贵宾沙龙鎏金钥匙」插入锁孔。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the inserted Salon Prive Key again to unbolt the gilded doors to the Monte Carlo terrace!', '再点一次鎏金钥匙旋开双开门步出蒙特卡洛露台！'), spot: { view: 'door', x: 44, y: 55 } };
    }
    if (r === 61) {
      if (!has('r61_shaft_taken')) return { text: L('Zoom into the mahogany concierge ledger — read the modulo routing formula & July stays, and collect Pulley Shaft!', '点左侧礼宾登记簿放大——查阅模数路由与七月入住表，并拾取「传菜梯滑轮方轴」！'), spot: { view: 'room', x: 12, y: 66 } };
      if (!has('r61_pigeonhole_open')) return { text: L('Floor=(N%6)+1, Unit=(N%9)+1: A(152)→309, B(205)→208, C(317)→603, D(423)→401! Route all 4 VIP keys on the pigeonhole rack!', '楼层=(N%6)+1，房号=(N%9)+1：A(152)→309、B(205)→208、C(317)→603、D(423)→401！归位四把贵宾钥匙！'), spot: { view: 'room', x: 33, y: 48 } };
      if (!has('r61_wheel_taken')) return { text: L('Canister arrived! Zoom into the brass pneumatic tube to read the dispatch slip & collect Brass Pulley Wheel.', '气动传信筒送达！放大拾取「黄铜辐条手轮」并查看纸条密码公式。'), spot: { view: 'room', x: 52, y: 56 } };
      if (!has('r61_crank_built')) return { text: L('Tap 🔍 on Pulley Shaft in toolbox, pick Brass Pulley Wheel, and assemble the Dumbwaiter Hoist Crank!', '点道具栏「传菜梯滑轮方轴」🔍，选中「黄铜辐条手轮」拼装成「传菜梯升降摇柄」！'), spot: null };
      if (!has('r61_dial_open')) return { text: L('Half-open nights [S, E): Jul 8 peaks at 5 guests (unique peak 08, max 5); nights with ≥4 guests = Jul 8, 9, 10 (3 nights) → dial 0853 on dumbwaiter!', '半开夜数 [S,E)：7月8日独峰 5 人（峰日08、峰值5），≥4人夜数为 8/9/10 共 3 夜 → 传菜井输入 0853！'), spot: { view: 'room', x: 70, y: 54 } };
      if (!has('r61_crank_in') && !has('r61_dumbwaiter_open')) return { text: L('Pick Dumbwaiter Crank from toolbox and seat it onto the unlocked dumbwaiter arbor!', '选中「传菜梯升降摇柄」套上传菜井方轴！'), spot: { view: 'dumbwaiter', x: 50, y: 54 } };
      if (!has('r61_dumbwaiter_open')) return { text: L('Tap the seated Dumbwaiter Crank again to wind open the oak shutter and reveal the brass cab!', '再点一次升降摇柄摇升橡木挡板显露传菜轿厢！'), spot: { view: 'dumbwaiter', x: 50, y: 54 } };
      if (!has('r61_key_taken')) return { text: L('Collect the Grand Lobby Master Key resting inside the lit brass dumbwaiter cab!', '从亮灯的传菜梯黄铜轿厢取出「大堂黄铜总钥匙」！'), spot: { view: 'dumbwaiter', x: 50, y: 62 } };
      if (!has('r61_door_key_in')) return { text: L('Zoom into the brass-grilled lobby exit door, pick Lobby Master Key, and insert it.', '点右侧黄铜格栅大堂门放大，选中「大堂黄铜总钥匙」插入锁孔。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the inserted Lobby Master Key again to unbolt the 1928 Grand Hotel exit!', '再点一次总钥匙打开 1928 大酒店大堂门逃脱！'), spot: { view: 'door', x: 40, y: 54 } };
    }
    if (r === 62) {
      if (!has('r62_pin_taken')) return { text: L('Zoom into the hinoki cypress counter — read the Kaiseki course order & collect Cedar Dowel Pin!', '点左侧桧木吧台放大——查阅怀石上菜序并拾取「雕花桧木定位销」！'), spot: { view: 'room', x: 12, y: 68 } };
      if (!has('r62_hearth_open')) return { text: L('Tokonoma Shun grid: 1:Sakizuke=Spring(Celadon #3), 2:Wanmono=Winter(Lacquer #8), 3:Yakimono=Summer(Bamboo #7), 4:Gohan=Autumn(Oribe #5) → dial 3875 on hearth!', '床之间旬味推理：1先附=春(青瓷#3)、2椀物=冬(漆盒#8)、3烧物=夏(竹篮#7)、4御饭=秋(织部#5) → 灶台输入 3875！'), spot: { view: 'room', x: 50, y: 64 } };
      if (!has('r62_wedge_taken')) return { text: L('Collect the Dovetail Joinery Spline from the opened clay donabe hearth drawer!', '从打开的陶土灶台暗屉取出「燕尾榫木契」！'), spot: { view: 'hearth', x: 50, y: 62 } };
      if (!has('r62_kumiko_key_built')) return { text: L('Tap 🔍 on Dovetail Spline in toolbox, pick Cedar Dowel Pin, and interlock the Cedar Joinery Key!', '点道具栏「燕尾榫木契」🔍，选中「雕花桧木定位销」拼装成「榫卯组合木钥」！'), spot: null };
      if (!has('r62_kumiko_key_in') && !has('r62_kumiko_open')) return { text: L('Zoom into the geometric Kumiko puzzle box, pick Cedar Joinery Key, and seat it into the side dovetail slot!', '点组子细工木盒放大，选中「榫卯组合木钥」插入侧面燕尾槽解锁滑轨！'), spot: { view: 'room', x: 69, y: 64 } };
      if (!has('r62_kumiko_open')) return { text: L('7-move Kumiko solution: B ◀◀ → A ▲ → E ▲ → D ◀◀◀ → C ▼▼ → E ▼ → Red Key K ▶▶▶ out the mortise!', '组子木盒唯一七步解：B ◀◀ → A ▲ → E ▲ → D ◀◀◀ → C ▼▼ → E ▼ → 红钥 K ▶▶▶ 滑出榫口！'), spot: { view: 'kumiko', x: 50, y: 54 } };
      if (!has('r62_shoji_key_taken')) return { text: L('Collect the Brass Noren Partition Key from the opened Kumiko box!', '从打开的组子木盒里拾取「暖帘拉门铜钥」！'), spot: { view: 'kumiko', x: 64, y: 64 } };
      if (!has('r62_noren_parted')) return { text: L('Zoom into the indigo noren exit screen and tap to part the linen curtain first!', '点右侧靛蓝暖帘拉门放大，先拨开靛蓝暖帘露出铜锁！'), spot: { view: 'room', x: 89, y: 52 } };
      if (!has('r62_door_key_in')) return { text: L('Pick Brass Noren Partition Key from toolbox and insert it into the cedar shoji flush mortise.', '选中「暖帘拉门铜钥」插入桧木拉门暗锁。'), spot: { view: 'door', x: 44, y: 56 } };
      return { text: L('Tap the seated Partition Key again to slide open the slatted shoji into the Kyoto moss garden!', '再点一次拉门铜钥推开桧木障子门步入京都枯山水庭院！'), spot: { view: 'door', x: 44, y: 56 } };
    }
    if (r === 63) {
      if (!has('r63_crystal_taken')) return { text: L('Zoom into the burr-walnut bench — read the 500-day Observatory plaque & collect Smudged Sapphire Crystal!', '点左侧胡桃木制表台放大——阅读 500 天日内瓦天文台铭牌并拾取「留有指纹蓝宝石表镜」！'), spot: { view: 'room', x: 12, y: 68 } };
      if (!has('r63_calendar_open')) return { text: L('2024 is leap (366 d): 307 d left after Feb 28 → 193 d into 2025 (Cam 1) = Jul 12 (07-12); Wed + (500%7=3) = SAT! Set 1-07-12-SAT!', '2024 闰年余 307 天 → 2025年（闰轮 1）第 193 天为 7 月 12 日；周三 + 3 = 周六！万年历拨至 1-07-12-SAT！'), spot: { view: 'room', x: 31, y: 52 } };
      if (!has('r63_brush_taken')) return { text: L('Collect the Graphite Powder & Lifting Tape Kit from the unlocked perpetual calendar drawer!', '从弹开的万年历胡桃木暗屉拾取「石墨粉刷与拓印膜」！'), spot: { view: 'calendar', x: 68, y: 74 } };
      if (!has('r63_print_lifted')) return { text: L('Tap 🔍 on Smudged Crystal in toolbox, pick Graphite Lift Kit, and lift the Master Watchmaker\'s thumbprint!', '点道具栏「留有指纹蓝宝石表镜」🔍，选中「石墨粉刷与拓印膜」拓取「制表大师指纹拓膜」！'), spot: null };
      if (!has('r63_code_open')) return { text: L('Tourbillon microscope ruby audit (ignore screws/chatons): Barrel=6, Going Train=8, Escapement=4, Balance=5 → dial 6845 on the glass dome!', '陀飞轮显微镜功能红宝石清点（忽略螺钉/金套）：发条盒 6、轮系 8、擒纵 4、摆轮 5 → 玻璃展柜输入 6845！'), spot: { view: 'room', x: 68, y: 54 } };
      if (!has('r63_print_placed') && !has('r63_case_open')) return { text: L('Pick Lifted Print Film in toolbox and press it flush onto the glass pedestal optical scanner!', '选中「制表大师指纹拓膜」贴合展柜底座光学指纹仪！'), spot: { view: 'glassCase', x: 50, y: 66 } };
      if (!has('r63_case_open')) return { text: L('Tap the placed Lifted Print Film again to trigger the steel hydraulic pistons and elevate the glass dome!', '再点一次指纹拓膜触发液压柱升起防弹玻璃罩！'), spot: { view: 'glassCase', x: 50, y: 66 } };
      if (!has('r63_key_taken')) return { text: L('Collect the Platinum Vault Winding Key illuminated beneath the raised glass dome!', '拾取玻璃展柜升起后露出的「铂金金库上链钥匙」！'), spot: { view: 'glassCase', x: 50, y: 54 } };
      if (!has('r63_door_key_in')) return { text: L('Zoom into the Geneva steel vault door, pick Platinum Vault Key, and seat it onto the square arbor.', '点右侧日内瓦金库门放大，选中「铂金金库上链钥匙」套上方轴。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the seated Platinum Winding Key again to rotate 360° and unbolt Atelier d\'Horlogerie Geneve!', '再点一次铂金钥匙旋足 360° 打开日内瓦制表金库门逃脱！'), spot: { view: 'door', x: 42, y: 56 } };
    }
    if (r === 64) {
      if (!has('r64_pin_taken')) return { text: L('Zoom into the bespoke tuxedo jacket — read the IWTO & Mirror Optics cards and collect Hinge Locking Pin!', '点左侧高定礼服架放大——查阅 IWTO 羊毛细度与光学反射卡，拾取「试衣镜铰链定角销」！'), spot: { view: 'room', x: 11, y: 60 } };
      if (!has('r64_swatches_open')) return { text: L('IWTO coarsest→finest (120s→180s): #6(17.75µm) → #9(16.75µm) → #2(15.75µm) → #4(14.75µm) → enter 6924 on the swatch cabinet!', 'IWTO 由粗到细（120s→180s）：#6(17.75µm) → #9(16.75µm) → #2(15.75µm) → #4(14.75µm) → 面料柜输入 6924！'), spot: { view: 'room', x: 30, y: 58 } };
      if (!has('r64_bow_taken')) return { text: L('Collect the Engraved Brass Key Handle from the unlocked walnut wool-swatch cabinet!', '从开启的胡桃木面料样本柜拾取「雕花黄铜铰链匙柄」！'), spot: { view: 'swatches', x: 68, y: 72 } };
      if (!has('r64_hinge_key_built')) return { text: L('Tap 🔍 on Hinge Locking Pin in toolbox, pick Brass Key Handle, and forge Calibrated Mirror Hinge Key!', '点道具栏「试衣镜铰链定角销」🔍，选中「雕花黄铜铰链匙柄」组装成「校准试衣镜调角匙」！'), spot: null };
      if (!has('r64_mirror_key_in') && !has('r64_mirror_aligned')) return { text: L('Zoom into the three-way Savile Row mirror, pick Mirror Hinge Key, and seat it into the brass protractor hinge!', '点三面立镜放大，选中「校准试衣镜调角匙」插入黄铜角度铰链！'), spot: { view: 'room', x: 50, y: 52 } };
      if (!has('r64_mirror_aligned')) return { text: L('N = (360/α) − 1 = 5 → α = 60°! Swing mirror wings to 60° and lock to align the 4 bounce-tagged chalk digits!', 'N = (360/α)−1 = 5 → α = 60°！将三面镜翼调至 60° 并锁定显出四位反射密码！'), spot: { view: 'mirror', x: 50, y: 52 } };
      if (!has('r64_pedestal_open')) return { text: L('Apply mirror parity (1× odd flips 5↔2; 2× even keeps): 1×:5→2, 2×:9→9, 1×:2→5, 2×:6→6 → dial 2956 on the velvet pedestal!', '按奇偶反射翻转（1×奇次 5↔2，2×偶次不变）：1×:5→2、2×:9→9、1×:2→5、2×:6→6 → 试衣台输入 2956！'), spot: { view: 'room', x: 69, y: 66 } };
      if (!has('r64_toggle_taken')) return { text: L('Collect the Savile Row Toggle Latch Key from the unlocked velvet fitting pedestal!', '从打开的天鹅绒试衣台暗格拾取「萨维尔暗门衣钩钥匙」！'), spot: { view: 'pedestal', x: 52, y: 64 } };
      if (!has('r64_wardrobe_key_in')) return { text: L('Zoom into the oak suit wardrobe, pick Wardrobe Latch Key, and insert it into the concealed brass coat-hook!', '点右侧橡木定制衣柜放大，选中「萨维尔暗门衣钩钥匙」插入暗藏黄铜衣钩锁芯！'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the seated Toggle Latch Key again to depress the coat-hook and pivot the oak wardrobe into Mayfair!', '再点一次衣钩钥匙下压转轴，推开无缝橡木衣柜步入伦敦梅菲尔密道！'), spot: { view: 'wardrobe', x: 44, y: 52 } };
    }
    if (r === 65) {
      if (!has('r65_loupe_taken')) return { text: L('Zoom into the glaciology bench — read the 1986 CE stratigraphy drill log & thermodynamic plaque, and grab Polarizing Core Loupe!', '点左侧冰川实验台放大——阅读 1986 CE 沉积速率日志与热力学铭牌，并拾取「偏光冰芯显微镜」！'), spot: { view: 'room', x: 11, y: 66 } };
      if (!has('r65_loupe_mounted')) return { text: L('Zoom into the backlit ice-core trough, pick Polarizing Core Loupe, and clamp it onto the rail!', '点背光冰芯槽放大，选中「偏光冰芯显微镜」卡装在滑轨上！'), spot: { view: 'room', x: 32, y: 60 } };
      if (!has('r65_core_inspected')) return { text: L('Tap the mounted Core Loupe again to slide across the 24.0 / 51.5 / 69.5 m tephra bands & read capsule mass 1.5 kg!', '再点一次偏光显微镜滑动观测 24.0/51.5/69.5 米火山灰层与 1.5 kg 冰芯胶囊规格！'), spot: { view: 'core', x: 52, y: 50 } };
      if (!has('r65_locker_open')) return { text: L('Years = 2400/8(300) + 2750/5(550) + 1800/3(600) = 1450 yrs → 1986 − 1450 = 536 CE → enter 0536 on the cryo-archive locker!', '累计年数 = 2400/8(300) + 2750/5(550) + 1800/3(600) = 1450年 → 1986−1450 = 公元 536 年 → 低温柜输入 0536！'), spot: { view: 'room', x: 51, y: 54 } };
      if (!has('r65_cell_taken')) return { text: L('Collect the Lithium Cryo-Cell from inside the unlocked 0536 archive locker!', '从打开的 0536 低温档案柜取出「低温锂电池芯」！'), spot: { view: 'locker', x: 50, y: 60 } };
      if (!has('r65_extractor_open')) return { text: L('Q = 1.5×2100×20 + 1.5×334000 = 564,000 J → P = 564,000 / 300 s = 1880 W → engage unique coils 1200W + 600W + 80W!', '总热量 Q = 63000+501000 = 564000 J → 功率 P = 564000/300 = 1880 W → 闭合 1200W + 600W + 80W 三路线圈！'), spot: { view: 'room', x: 69, y: 62 } };
      if (!has('r65_barrel_taken')) return { text: L('Ice capsule melted cleanly! Collect the De-Icer Lance Barrel from the thermal extractor tray.', '冰芯胶囊已熔融！从热能熔芯台托盘拾取「除冰热枪枪管」。'), spot: { view: 'extractor', x: 70, y: 72 } };
      if (!has('r65_lance_built')) return { text: L('Tap 🔍 on De-Icer Lance Barrel in toolbox, pick Lithium Cryo-Cell, and lock together Powered Thermal Lance!', '点道具栏「除冰热枪枪管」🔍，选中「低温锂电池芯」组装成「通电热能除冰枪」！'), spot: null };
      if (!has('r65_door_thawed')) return { text: L('Zoom into the frost-locked polar bulkhead, pick Powered Thermal Lance, and thaw the frozen locking collar!', '点右侧结冰气密舱门放大，选中「通电热能除冰枪」融化厚冰锁环！'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Frost melted! Tap the thawed bulkhead collar again to crank the red dog-wheel open and exit Dome C!', '冰封已融！再点一次舱门旋开红色手轮走出南极冰穹 C 实验室！'), spot: { view: 'door', x: 46, y: 56 } };
    }
    if (r === 66) {
      if (!has('r66_vkey_taken')) return { text: L('Zoom into the clipboard rack on the left — read the 340°C→216°C thermal spec & collect Brass Valve Key!', '点左侧图纸架放大——查阅 340°C→216°C 冷却规格并拾取「黄铜阀门扳键」！'), spot: { view: 'room', x: 12, y: 60 } };
      if (!has('r66_valve_seated') && !has('r66_manifold_solved')) return { text: L('Zoom into the copper heat-exchanger manifold, pick Brass Valve Key, and seat it onto Bay 1 stem!', '点红铜热交换管道总成放大，选中「黄铜阀门扳键」套上 1 号冷排方杆！'), spot: { view: 'room', x: 37, y: 56 } };
      if (!has('r66_manifold_solved')) return { text: L('Drop needed = 340 − 216 = 124°C → unique cooling loop: Bay 1 (−72) + Bay 3 (−33) + Bay 4 (−19) = −124°C!', '所需降温 = 340 − 216 = 124°C → 唯一组合：1号排(−72) + 3号排(−33) + 4号排(−19) = −124°C！'), spot: { view: 'manifold', x: 50, y: 54 } };
      if (!has('r66_rim_taken')) return { text: L('Steam vented cleanly! Collect the Cast-Iron Wheel Rim from the manifold niche.', '蒸汽已彻底排净！从管道总成暗槽拾取「铸铁阀轮外环」。'), spot: { view: 'manifold', x: 72, y: 72 } };
      if (!has('r66_telemetry_open')) return { text: L('Gradient = (793−388)/(2.70−1.20) = 270 bar/km → at 3.60 km: 793 + 0.90×270 = 1036 bar! Dial 1036 on telemetry!', '压力梯度 = (793−388)/1.50 = 270 bar/km → 3.60 km 处 = 793 + 243 = 1036 bar！遥测柜输入 1036！'), spot: { view: 'room', x: 64, y: 60 } };
      if (!has('r66_hub_taken')) return { text: L('Collect the Hex Drive Hub from the unlocked 1036 bar borehole telemetry drawer!', '从打开的 1036 bar 压力遥测暗屉取出「六角驱动轮毂」！'), spot: { view: 'telemetry', x: 54, y: 68 } };
      if (!has('r66_wheel_built')) return { text: L('Tap 🔍 on Cast-Iron Wheel Rim in toolbox, pick Hex Drive Hub, and bolt together Assembled Blast-Valve Wheel!', '点道具栏「铸铁阀轮外环」🔍，选中「六角驱动轮毂」螺栓组装成「组装防爆阀手轮」！'), spot: null };
      if (!has('r66_wheel_mounted')) return { text: L('Zoom into the armored blast-valve door, pick Blast-Valve Wheel, and mount it onto the splined spindle!', '点右侧装甲防爆门放大，选中「组装防爆阀手轮」套上花键转轴！'), spot: { view: 'room', x: 88, y: 52 } };
      return { text: L('Tap the mounted Blast-Valve Wheel again to spin counter-clockwise and unseal the -3.6 km shaft lift!', '再点一次防爆手轮逆时针旋足，打开地下 3.6 公里竖井逃脱！'), spot: { view: 'door', x: 46, y: 56 } };
    }
    if (r === 67) {
      if (!has('r67_lamp_taken')) return { text: L('Zoom into the miner\'s timber bench — note the firedamp flame-cap table & collect Miner\'s Davy Safety Lamp!', '点左侧矿工原木凳放大——记下甲烷火焰帽标尺并拾取「矿工戴维安全灯」！'), spot: { view: 'room', x: 13, y: 66 } };
      if (!has('r67_prism_aligned')) return { text: L('Snell\'s Law (n=1.54): sin(θr)=sin(θi)/1.54 → 0.616/1.54=0.40(24°), 0.770/1.54=0.50(30°), 0.924/1.54=0.60(37°)! Set 24°-30°-37° on the salt altar!', '斯涅尔折射（n=1.54）：0.616/1.54=0.40(24°)、0.770/1.54=0.50(30°)、0.924/1.54=0.60(37°)！将石盐祭坛三棱镜拨至 24°-30°-37°！'), spot: { view: 'room', x: 38, y: 54 } };
      if (!has('r67_pawl_taken')) return { text: L('Halite chandelier lit! Collect the Iron Ratchet Pawl from the salt reliquary recess.', '岩盐吊灯璀璨点亮！从祭坛暗龛拾取「锻铁棘轮棘爪」。'), spot: { view: 'altar', x: 70, y: 74 } };
      if (!has('r67_lamp_placed') && !has('r67_vent_open')) return { text: L('Zoom into the firedamp brass gas chimney, pick Davy Safety Lamp, and seat it inside!', '点甲烷检测灯筒放大，选中「矿工戴维安全灯」放入密封铜筒！'), spot: { view: 'room', x: 63, y: 54 } };
      if (!has('r67_vent_open')) return { text: L('Flame-cap steps (+8,+12,+16,+20 mm): 20mm=2.0%, 48mm=3.0%, 68mm=3.5%! Dial West 2.0% · Crown 3.0% · Sump 3.5%!', '火焰帽二阶等差（+8,+12,+16,+20 mm）：20mm=2.0%、48mm=3.0%、68mm=3.5%！将三巷道拨至 2.0% · 3.0% · 3.5%！'), spot: { view: 'vent', x: 48, y: 56 } };
      if (!has('r67_bar_taken')) return { text: L('Collect the Oak Brake Lever Bar from the unlocked gas-cage chest!', '从解锁的防爆气锁箱拾取「橡木制动杠杆」！'), spot: { view: 'vent', x: 72, y: 74 } };
      if (!has('r67_hoist_built')) return { text: L('Tap 🔍 on Oak Brake Lever in toolbox, pick Iron Ratchet Pawl, and pin the Engaged Hoist Brake Handle!', '点道具栏「橡木制动杠杆」🔍，选中「锻铁棘轮棘爪」销接为「完整绞车制动柄」！'), spot: null };
      if (!has('r67_handle_slotted')) return { text: L('Zoom into the timber mine-shaft hoist, pick Hoist Brake Handle, and slot it into the brake quadrant!', '点右侧原木矿井绞车放大，选中「完整绞车制动柄」插入铁制动棘齿槽！'), spot: { view: 'room', x: 87, y: 52 } };
      return { text: L('Tap the slotted Hoist Brake Handle again to throw back the brake and ascend out of the -130 m salt chapel!', '再点一次绞车制动柄向后拉闸，开启配重笼门升出地下 130 米盐矿圣堂！'), spot: { view: 'hoist', x: 46, y: 54 } };
    }
    if (r === 68) {
      if (!has('r68_lens_taken')) return { text: L('Zoom into the Pelican gear case — note Wien\'s Law (2898 µm·K) & collect Germanium IR Filter Lens!', '点左侧防震器材箱放大——记下维恩位移常数 2898 µm·K 并拾取「锗晶体红外滤镜」！'), spot: { view: 'room', x: 13, y: 66 } };
      if (!has('r68_lens_mounted') && !has('r68_flir_solved')) return { text: L('Zoom into the FLIR spectrometer wall, pick Germanium IR Lens, and thread it onto the thermal objective!', '点红外光谱墙放大，选中「锗晶体红外滤镜」旋装到热成像镜头上！'), spot: { view: 'room', x: 38, y: 52 } };
      if (!has('r68_flir_solved')) return { text: L('T = 2898/λ (shorter λ = hotter!): Γ(2.3µm, 1260K) > Α(2.8µm, 1035K) > Ε(3.5µm, 828K) > Β(4.2µm, 690K) > Δ(4.6µm, 630K) → rank Γ-Α-Ε-Β-Δ!', 'T = 2898/λ（波长越短温度越高）：Γ(1260K) > Α(1035K) > Ε(828K) > Β(690K) > Δ(630K) → 依序点击 Γ-Α-Ε-Β-Δ！'), spot: { view: 'flir', x: 48, y: 52 } };
      if (!has('r68_chip_taken')) return { text: L('Collect the Seismic Override Chip popped from the FLIR spectrometer slot!', '拾取 FLIR 光谱墙弹出的「防震越权芯片」！'), spot: { view: 'flir', x: 74, y: 74 } };
      if (!has('r68_sulfur_cleared')) return { text: L('CRT in 1..140 s: t ≡ 3 (mod 5), t ≡ 5 (mod 7), t ≡ 2 (mod 4) → t = 138 s! Enter 138 on the sulfur scrubber bank!', '同余方程（1..140秒）：t≡3(mod 5)、t≡5(mod 7)、t≡2(mod 4) → 唯一解 t = 138 秒！硫磺排气阀输入 138！'), spot: { view: 'room', x: 63, y: 54 } };
      if (!has('r68_housing_taken')) return { text: L('Sulfur haze scrubbed clear! Collect the Ceramic Key Housing from the vent locker.', '黄色硫雾彻底散尽！从排气柜暗格拾取「耐热陶瓷钥匙壳」。'), spot: { view: 'sulfur', x: 68, y: 72 } };
      if (!has('r68_seismic_built')) return { text: L('Tap 🔍 on Ceramic Key Housing in toolbox, pick Seismic Override Chip, and seat Programmed Seismic Key!', '点道具栏「耐热陶瓷钥匙壳」🔍，选中「防震越权芯片」组装成「编程防震越权钥匙」！'), spot: null };
      if (!has('r68_key_seated')) return { text: L('Zoom into the steel seismic blast shutter, pick Programmed Seismic Key, and insert it into the hydraulic override socket!', '点右侧防震钢制卷帘闸门放大，选中「编程防震越权钥匙」插入液压越权锁座！'), spot: { view: 'room', x: 87, y: 52 } };
      return { text: L('Tap the seated Programmed Seismic Key again to pull the hydraulic release and complete Wave 7!', '再点一次防震越权钥匙拉动液压升门，完成第七波全部十室通关！'), spot: { view: 'shutter', x: 44, y: 56 } };
    }
    return null;
  }

  function renderOverlay(ctx) {
    const { state, has, L } = ctx;
    const ov = state.overlay;
    if (!ov) return null;

    const combineBox = (titleEn, titleZh, act, imgAsset, forged, ready, statusDoneEn, statusDoneZh, statusIdleEn, statusIdleZh, readyEn, readyZh, promptEn, promptZh, extraHtml = '') =>
      `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:425px;">
        <div class="modal-hd"><strong>${L(titleEn, titleZh)}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          ${extraHtml}
          <div data-act="${act}" style="width:100%;padding:18px;border-radius:14px;background:rgba(255,255,255,.06);border:2px solid ${ready && !forged ? '#4ade80' : 'rgba(255,255,255,.18)'};text-align:center;cursor:pointer;">
            <img src="img/props/${imgAsset}.png" style="width:108px;height:108px;object-fit:contain;" alt=""/>
            <div style="font-size:12px;font-weight:800;margin-top:8px;color:${forged ? '#4ade80' : 'var(--muted)'};">${forged ? L(statusDoneEn, statusDoneZh) : L(statusIdleEn, statusIdleZh)}</div>
          </div>
          <div style="font-size:12px;text-align:center;color:${ready ? 'var(--gold)' : 'var(--muted)'};font-weight:${ready ? 700 : 400};">${ready ? L(readyEn, readyZh) : L(promptEn, promptZh)}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;

    // ===== ROOM 59 OVERLAYS (3) =====
    // 1. r59ChalkLedger
    if (ov === 'r59ChalkLedger') {
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🥂 ${L('Reims Chalk-Wall Chef de Cave Ledger', '兰斯白垩岩壁酒窖总管账册')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:15px 17px;border-radius:10px;background:linear-gradient(155deg,#25282c,#17191c);border:1.8px solid rgba(226,232,240,.32);font-family:Georgia,serif;color:#f1f5f9;line-height:1.68;">
            <div style="font-size:10px;font-weight:900;letter-spacing:1.6px;color:var(--gold);margin-bottom:6px;">${L('LES CRAYERES · GRAND RESERVE DISGORGEMENT RECORD', '白垩岩地窖 · 珍藏香槟除渣年份记录')}</div>
            <div style="font-size:13px;">
              • <strong>${L('Tirage (Bottling Date):', '装瓶日期（Tirage）：')}</strong> ${L('January 25, 2016', '2016 年 1 月 25 日')}<br/>
              • <strong>${L('Sur Lies Aging Duration:', '酒泥陈酿时长：')}</strong> ${L('Exactly 4 full years + 75 calendar days', '精确 4 个整年 + 75 个自然日')}<br/>
              • <strong>${L('Gregorian Calendar Note:', '公历闰年提示：')}</strong> ${L('Account carefully for leap-year February days!', '务必核对目标年份是否为闰年二月（29天）！')}
            </div>
            <div style="margin-top:10px;padding:8px 10px;border-radius:7px;background:rgba(229,184,105,.12);border:1px solid rgba(229,184,105,.38);font-family:monospace;font-size:11px;color:#fde68a;text-align:center;">
              ${L('OAK VINTAGE CASKET LOCK: Enter Disgorgement Date as [M1 M2 D1 D2] (MMDD)', '橡木珍藏匣四位密码锁：输入除渣月日 [M1 M2 D1 D2]（MMDD）')}
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Check the candlelit barrel for the 4-row Pupitre Remuage schedule!', '别忘了查看左侧烛光品酒木桶上的四排转瓶架（Remuage）倾角与钟点表！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收回目光')}</button>
        </div>
      </div></div>`;
    }

    // 2. r59PupitreRack
    if (ov === 'r59PupitreRack') {
      const aligned = has('r59_pupitre_aligned');
      const rows = [
        { label: 'Row A · 1988', spec: L('Start 30° · +15°/wk × 3 wks · 1/8 turn (45°)/day × 6 d', '初始30° · 每周+15°×3周 · 每日顺转1/8圈(45°)×6天') },
        { label: 'Row B · 1990', spec: L('Start 25° · +10°/wk × 4 wks · 1/4 turn (90°)/day × 5 d', '初始25° · 每周+10°×4周 · 每日顺转1/4圈(90°)×5天') },
        { label: 'Row C · 1996', spec: L('Start 20° · +15°/wk × 4 wks · 1/8 turn (45°)/day × 4 d', '初始20° · 每周+15°×4周 · 每日顺转1/8圈(45°)×4天') },
        { label: 'Row D · 2002', spec: L('Start 15° · +10°/wk × 3 wks · 1/4 turn (90°)/day × 4 d', '初始15° · 每周+10°×3周 · 每日顺转1/4圈(90°)×4天') }
      ];
      const puntDot = h => (h === 12 ? [16, 4] : h === 3 ? [28, 16] : h === 6 ? [16, 28] : [4, 16]);
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🍾 ${L('Oak A-Frame Pupitre Riddling Rack', '橡木人字香槟转瓶架（Pupitre）')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;">
            ${L('CHALK PUNT MARK STARTS AT 12h (0°) · ROTATE CLOCKWISE · SET FINAL PITCH (°) & PUNT HOUR', '瓶底白垩记号起于 12 点（0°）· 顺时针旋转 · 设定每排最终倾角（°）与瓶底钟点')}
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;width:100%;">
            ${rows.map((rw, i) => {
              const pitch = state.r59Pitch[i], punt = state.r59Punt[i];
              const [dx, dy] = puntDot(punt);
              return `<div style="padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${aligned ? '#4ade80' : 'rgba(229,184,105,.32)'};display:flex;flex-direction:column;gap:5px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <div>
                    <div style="font-size:11.5px;font-weight:900;color:var(--gold);">${rw.label}</div>
                    <div style="font-size:9.5px;color:var(--muted);">${rw.spec}</div>
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                    <button class="top-btn" style="width:28px;justify-content:center;padding:0;" data-act="r59Pitch:${i}:-5" ${aligned ? 'disabled' : ''}>−5</button>
                    <span style="font-family:monospace;font-size:14px;font-weight:900;min-width:36px;text-align:center;color:${aligned ? '#4ade80' : '#fff'};">${pitch}°</span>
                    <button class="top-btn" style="width:28px;justify-content:center;padding:0;" data-act="r59Pitch:${i}:5" ${aligned ? 'disabled' : ''}>+5</button>
                    <button class="top-btn" style="height:34px;padding:0 8px;gap:5px;border-color:${aligned ? '#4ade80' : 'rgba(229,184,105,.55)'};" data-act="r59Punt:${i}" ${aligned ? 'disabled' : ''}>
                      <svg width="24" height="24" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#172318" stroke="#e5b869" stroke-width="2"/><circle cx="${dx}" cy="${dy}" r="3.6" fill="#fef08a"/></svg>
                      <span style="font-family:monospace;font-size:12px;font-weight:900;color:#fde68a;">${punt}h</span>
                    </button>
                  </div>
                </div>
              </div>`;
            }).join('')}
          </div>
          <div style="font-size:11px;color:${aligned ? '#4ade80' : 'var(--muted)'};text-align:center;">
            ${aligned ? L('✓ All 4 rows aligned sur pointe! Hidden oak counterweight tripped revealing the chilled Reserve Magnum!', '✓ 四排香槟倾角与钟点精准归位！橡木配重机关弹开，露出冰镇珍藏大瓶香槟！') : L('Adjust Pitch (15°–85°) and tap the Punt Clock dial (12h → 3h → 6h → 9h), then test the rack counterweight!', '调节各排倾角（15°–85°）并点击瓶底钟点圈（12→3→6→9点），然后检验配重机关！')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!aligned ? `<button class="btn-primary" data-act="r59_commitPupitre">${L('Test Pupitre Counterweight', '检验转瓶架配重')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 3. inspectSabreBlade
    if (ov === 'inspectSabreBlade') {
      const forged = has('r59_sabre_built');
      const ready = (state.selected === 'sabreBlade' && state.inv.includes('brassHilt')) || (state.selected === 'brassHilt' && state.inv.includes('sabreBlade'));
      return combineBox(
        '⚔️ Ceremonial Champagne Sabre Assembly', '⚔️ 兰斯仪式香槟军刀拼装',
        'r59_combineSabre', forged ? 'prop_champagne_sabre' : 'prop_sabre_blade', forged, ready,
        'NAPOLEON BRASS HILT LOCKED TO SABRE BLADE!', '拿破仑黄铜刀柄护手已稳固锁入香槟军刀刃！',
        'Engraved steel tang exposed — needs Napoleon Brass Sabre Hilt', '雕花精钢刀茎裸露——缺少拿破仑黄铜刀柄护手',
        '✋ Ready — tap the sabre blade above to lock the Brass Hilt!', '✋ 齐备 — 点击上方军刀刃装配「拿破仑黄铜刀柄」！',
        'Pick Napoleon Brass Hilt from your right toolbox first, then tap above.', '请先在右侧工具箱选中「拿破仑黄铜刀柄」，再点击上方军刀刃组装。'
      );
    }

    // ===== ROOM 60 OVERLAYS (4) =====
    // 4. r60HouseRules
    if (ov === 'r60HouseRules') {
      const wheel = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🏛️ ${L('Salon Prive · European Roulette House Plaque', '蒙特卡洛贵宾沙龙 · 欧式轮盘铭牌规则')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:13px 16px;font-size:12px;line-height:1.65;">
            <div style="font-size:10px;font-weight:900;letter-spacing:1.3px;color:#78350f;margin-bottom:5px;">${L('MONTE CARLO 1898 · 37-POCKET SINGLE-ZERO WHEEL', '蒙特卡洛 1898 · 37 格单零轮盘对侧规则')}</div>
            ${L('Clockwise pocket order (indices 0..36):', '顺时针轮盘编号序列（索引 0..36）：')}<br/>
            <span style="font-family:monospace;font-size:10.5px;font-weight:800;color:#1c1917;">${wheel.join(', ')}</span><br/><br/>
            • ${L('Directly opposite any pocket index i lies the exact 2-pocket sector at indices (i + 18) mod 37 and (i + 19) mod 37.', '任意编号索引 i 的正对侧为索引 (i + 18) mod 37 与 (i + 19) mod 37 的两格扇区。')}<br/>
            • <strong>${L('Croupier Chip-Tray Top Dial (4 digits):', '荷官筹码盘顶层密码锁（4位）：')}</strong> ${L('[Ivory Ball Opposite Pair Sum][Gold Ball Opposite Pair Sum]', '[象牙球对侧两格之和][金球对侧两格之和]')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收回铭牌')}</button>
        </div>
      </div></div>`;
    }

    // 5. r60RouletteWheel
    if (ov === 'r60RouletteWheel') {
      const wheel = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
      const reds = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:500px;">
        <div class="modal-hd"><strong>🎡 ${L('European Single-Zero Roulette Wheel', '欧式单零 37 格轮盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 260 260" style="width:236px;height:236px;border-radius:50%;background:#1a110a;border:4px solid #c89844;">
            <circle cx="130" cy="130" r="118" fill="#2c190d" stroke="#e5b869" stroke-width="2"/>
            ${wheel.map((num, idx) => {
              const ang = (idx * 360 / 37 - 90) * Math.PI / 180;
              const x = 130 + 99 * Math.cos(ang), y = 130 + 99 * Math.sin(ang);
              const bx = 130 + 78 * Math.cos(ang), by = 130 + 78 * Math.sin(ang);
              const col = num === 0 ? '#16a34a' : (reds.has(num) ? '#b91c1c' : '#111827');
              const isIvory = idx === 3, isGold = idx === 13;
              return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8.5" fill="${col}" stroke="${isIvory ? '#f8fafc' : (isGold ? '#fde047' : '#d4af37')}" stroke-width="${isIvory || isGold ? 2 : 0.8}"/>` +
                `<text x="${x.toFixed(1)}" y="${(y + 2.8).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="7.2" font-weight="900" font-family="monospace">${num}</text>` +
                (isIvory ? `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>` : '') +
                (isGold ? `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="5" fill="#facc15" stroke="#92400e" stroke-width="1"/>` : '');
            }).join('')}
            <circle cx="130" cy="130" r="46" fill="#22140a" stroke="#d4af37" stroke-width="2"/>
            <text x="130" y="122" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="900" font-family="monospace">⚪ IVORY: #19 (i=3)</text>
            <text x="130" y="138" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">🟡 GOLD:  #36 (i=13)</text>
          </svg>
          <div style="width:100%;display:grid;grid-template-columns:repeat(6,1fr);gap:3px;font-family:monospace;font-size:9px;text-align:center;">
            ${[
              'i=3: 19 ⚪', 'i=13: 36 🟡', 'i=21: 16', 'i=22: 33', 'i=31: 7', 'i=32: 28'
            ].map(s => `<div style="padding:4px 2px;border-radius:5px;background:rgba(255,255,255,.05);border:1px solid rgba(229,184,105,.3);color:#fde68a;font-weight:800;">${s}</div>`).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">
            ${L('Opposite of index i = indices (i+18) mod 37 & (i+19) mod 37. Sum Ivory opposite pair, then Gold opposite pair!', '索引 i 的正对侧为 (i+18) mod 37 与 (i+19) mod 37。分别求象牙球与金球对侧两格之和，拼接为筹码台顶层 4 位密码！')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // 6. r60PokerTable
    if (ov === 'r60PokerTable') {
      const cardHtml = (rank, suit, red) =>
        `<span style="display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:44px;padding:0 5px;border-radius:6px;background:#faf7f0;border:1.5px solid #cbd5e1;color:${red ? '#dc2626' : '#0f172a'};font-family:monospace;font-size:14px;font-weight:900;box-shadow:0 3px 6px rgba(0,0,0,.4);">${rank}${suit}</span>`;
      const seats = [
        { num: 4, role: L('Seat 4 · Magnate', '4 号席 · 实业巨擘'), cards: [['K', '♦', true], ['4', '♣', false]] },
        { num: 9, role: L('Seat 9 · Countess', '9 号席 · 伯爵夫人'), cards: [['10', '♣', false], ['3', '♥', true]] },
        { num: 2, role: L('Seat 2 · Baron', '2 号席 · 男爵'), cards: [['Q', '♠', false], ['Q', '♥', true]] },
        { num: 6, role: L('Seat 6 · Envoy', '6 号席 · 外交特使'), cards: [['A', '♣', false], ['2', '♦', true]] }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🃏 ${L("Unveiled Texas Hold'em VIP Table", '揭幕的蒙特卡洛德州扑克贵宾局')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:10px;border-radius:12px;background:radial-gradient(circle,#14532d,#052e16);border:2px solid #d4af37;text-align:center;">
            <div style="font-size:10px;font-weight:900;letter-spacing:1.3px;color:#fde047;margin-bottom:8px;">${L('5-CARD COMMUNITY BOARD (DOUBLE-PAIRED)', '五张公共牌（双公对牌面）')}</div>
            <div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap;">
              ${cardHtml('K', '♠', false)}${cardHtml('K', '♥', true)}${cardHtml('10', '♠', false)}${cardHtml('10', '♦', true)}${cardHtml('6', '♣', false)}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;">
            ${seats.map(s => `<div style="padding:9px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid rgba(229,184,105,.38);text-align:center;">
              <div style="font-size:11px;font-weight:900;color:var(--gold);margin-bottom:6px;">${s.role}</div>
              <div style="display:flex;justify-content:center;gap:6px;">${s.cards.map(c => cardHtml(c[0], c[1], c[2])).join('')}</div>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;line-height:1.55;">
            ${L('INNER SAFE DIAL: Rank the 4 Seat Numbers from 1st (strongest best-5-of-7 Hold\'em hand) down to 4th (watch counterfeited board pairs!).', '内层保险箱密码：按 7 选 5 最佳德州成牌牌力从第 1 名（最强）到第 4 名（最弱）依次输入四位席位编号（注意双公对反超踢脚规则）！')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收起牌桌')}</button>
        </div>
      </div></div>`;
    }

    // 7. inspectRakeHead
    if (ov === 'inspectRakeHead') {
      const forged = has('r60_rake_built');
      const ready = (state.selected === 'brassCroupierRake' && state.inv.includes('mahoganyShaft')) || (state.selected === 'mahoganyShaft' && state.inv.includes('brassCroupierRake'));
      return combineBox(
        '🔱 Monte Carlo Croupier Rake Assembly', '🔱 蒙特卡洛荷官长柄筹码耙组装',
        'r60_combineRake', forged ? 'prop_croupier_rake' : 'prop_rake_head', forged, ready,
        'THREADED MAHOGANY SHAFT LOCKED INTO BRASS RAKE!', '螺纹红木耙柄已稳固旋入黄铜筹码耙头！',
        'Brass croupier rake head — screw onto Threaded Mahogany Shaft', '黄铜筹码耙头——需旋接「螺纹红木耙柄」以够到牌桌中央',
        '✋ Ready — tap the rake head above to attach the Mahogany Shaft!', '✋ 齐备 — 点击上方耙头旋接「螺纹红木耙柄」！',
        'Pick Mahogany Shaft from your right toolbox first, then tap above.', '请先在右侧工具箱选中「螺纹红木耙柄」，再点击上方耙头组装。'
      );
    }

    // ===== ROOM 61 OVERLAYS (3) =====
    // 8. r61GuestLedger
    if (ov === 'r61GuestLedger') {
      const stays = [
        { id: 'G1', s: 2, e: 9, col: '#f59e0b' },
        { id: 'G2', s: 5, e: 13, col: '#38bdf8' },
        { id: 'G3', s: 7, e: 11, col: '#a855f7' },
        { id: 'G4', s: 8, e: 16, col: '#4ade80' },
        { id: 'G5', s: 8, e: 12, col: '#fb7185' },
        { id: 'G6', s: 14, e: 19, col: '#facc15' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:500px;">
        <div class="modal-hd"><strong>📖 ${L('1928 Grand Hotel Leather Concierge Ledger', '1928 大酒店真皮礼宾登记簿')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:9px 12px;border-radius:9px;background:rgba(229,184,105,.12);border:1.3px solid rgba(229,184,105,.45);font-family:monospace;font-size:10.5px;color:#fde68a;line-height:1.55;">
            <strong>1. ${L('VIP KEY PIGEONHOLE ROUTING (6 Floors × 9 Units: 101–609)', '贵宾钥匙信箱路由公式（6 层 × 9 间：101–609）')}</strong><br/>
            Floor = (N mod 6) + 1 · Unit = (N mod 9) + 1 · Room = Floor×100 + Unit<br/>
            Key A: N=152 · Key B: N=205 · Key C: N=317 · Key D: N=423
          </div>
          <div style="width:100%;padding:10px;border-radius:9px;background:rgba(255,255,255,.04);border:1.3px solid rgba(255,255,255,.15);">
            <div style="font-size:10.5px;font-weight:900;color:var(--gold);margin-bottom:6px;">
              2. ${L('PENTHOUSE WING JULY STAYS (Check-in S to Check-out E occupies nights S .. E−1)', '顶层套房七月入住登记（入住 S 日至退房 E 日占用第 S 至 E−1 夜）')}
            </div>
            <div style="display:flex;flex-direction:column;gap:5px;font-family:monospace;font-size:10px;">
              ${stays.map(st => {
                const leftPct = ((st.s - 1) / 18 * 100).toFixed(1);
                const widthPct = ((st.e - st.s) / 18 * 100).toFixed(1);
                return `<div style="display:grid;grid-template-columns:82px 1fr;gap:8px;align-items:center;">
                  <span style="color:#e2e8f0;font-weight:800;">${st.id}: Jul ${st.s}–${st.e}</span>
                  <div style="position:relative;height:14px;border-radius:4px;background:rgba(255,255,255,.07);overflow:hidden;">
                    <div style="position:absolute;left:${leftPct}%;width:${widthPct}%;top:0;bottom:0;background:${st.col};border-radius:3px;"></div>
                  </div>
                </div>`;
              }).join('')}
              <div style="display:grid;grid-template-columns:82px 1fr;gap:8px;font-size:8.5px;color:var(--muted);">
                <span>${L('Nights', '日期刻度')}</span>
                <div style="display:flex;justify-content:space-between;"><span>Jul 1</span><span>Jul 5</span><span>Jul 8</span><span>Jul 12</span><span>Jul 16</span><span>Jul 19</span></div>
              </div>
            </div>
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Close Ledger', '合上登记簿')}</button>
        </div>
      </div></div>`;
    }

    // 9. r61PigeonholeRack
    if (ov === 'r61PigeonholeRack') {
      const open = has('r61_pigeonhole_open');
      const keys = [
        { tag: 'Key A', n: 152, col: '#f59e0b' },
        { tag: 'Key B', n: 205, col: '#38bdf8' },
        { tag: 'Key C', n: 317, col: '#a855f7' },
        { tag: 'Key D', n: 423, col: '#4ade80' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🔑 ${L('6×9 Mahogany Key Pigeonhole Rack', '6×9 红木黄铜钥匙信箱架')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.4);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;">
            ${L('Floor = (N mod 6) + 1 (1..6) · Unit = (N mod 9) + 1 (1..9) · Room = Floor×100 + Unit', '楼层 = (N mod 6) + 1（1..6）· 房号 = (N mod 9) + 1（1..9）· 房间 = 楼层×100 + 房号')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(9,1fr);gap:2px;width:100%;padding:6px;border-radius:8px;background:#24170f;border:1.4px solid rgba(229,184,105,.4);">
            ${[6, 5, 4, 3, 2, 1].map(fl => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(un => {
              const rm = fl * 100 + un;
              const hitIdx = state.r61KeySlots.indexOf(rm);
              const bg = hitIdx >= 0 ? keys[hitIdx].col : 'rgba(255,255,255,.06)';
              const fg = hitIdx >= 0 ? '#0f172a' : '#a8a29e';
              return `<div style="height:20px;border-radius:3px;background:${bg};color:${fg};font-family:monospace;font-size:8.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${hitIdx >= 0 ? ['A', 'B', 'C', 'D'][hitIdx] : rm}</div>`;
            }).join('')).join('')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;width:100%;">
            ${keys.map((k, i) => {
              const rm = state.r61KeySlots[i];
              const fl = Math.floor(rm / 100), un = rm % 100;
              return `<div style="padding:8px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${open ? '#4ade80' : k.col};">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                  <strong style="font-size:11.5px;color:${k.col};">${k.tag} (N=${k.n})</strong>
                  <span style="font-family:monospace;font-size:16px;font-weight:900;color:${open ? '#4ade80' : '#fff'};">${rm}</span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                  <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r61Floor:${i}:-1" ${open ? 'disabled' : ''}>Fl−</button>
                  <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r61Floor:${i}:1" ${open ? 'disabled' : ''}>Fl+</button>
                  <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r61Unit:${i}:-1" ${open ? 'disabled' : ''}>U−</button>
                  <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r61Unit:${i}:1" ${open ? 'disabled' : ''}>U+</button>
                </div>
                <div style="font-size:9px;color:var(--muted);text-align:center;margin-top:3px;">Fl ${fl} · Unit ${un}</div>
              </div>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="btn-primary" data-act="r61_commitKeys">${L('Close Rack Circuit', '闭合钥匙架电路')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 10. inspectPulleyShaft
    if (ov === 'inspectPulleyShaft') {
      const forged = has('r61_crank_built');
      const ready = (state.selected === 'brassCrankShaft' && state.inv.includes('brassCrankWheel')) || (state.selected === 'brassCrankWheel' && state.inv.includes('brassCrankShaft'));
      return combineBox(
        '⚙️ Dumbwaiter Hoist Crank Assembly', '⚙️ 传菜梯升降摇柄组装',
        'r61_combineCrank', forged ? 'prop_dumbwaiter_crank' : 'prop_crank_shaft', forged, ready,
        'SPOKED BRASS PULLEY WHEEL KEYED ONTO SHAFT!', '黄铜辐条手轮已稳固装上传菜梯滑轮方轴！',
        'Square dumbwaiter pulley shaft — needs Spoked Brass Pulley Wheel', '滑轮方轴裸露——缺少黄铜辐条手轮',
        '✋ Ready — tap the shaft above to mount the Brass Pulley Wheel!', '✋ 齐备 — 点击上方方轴装配「黄铜辐条手轮」！',
        'Pick Brass Pulley Wheel from your right toolbox first, then tap above.', '请先在右侧工具箱选中「黄铜辐条手轮」，再点击上方方轴组装。'
      );
    }

    // ===== ROOM 62 OVERLAYS (3) =====
    // 11. r62TokonomaScroll
    if (ov === 'r62TokonomaScroll') {
      const clues = [
        L('(1) Spring serves Bamboo Shoot — never in Lacquer Box or Oribe Dish.', '（1）春季呈「春笋」，绝不用漆盒或织部盘。'),
        L('(2) Autumn serves Matsutake on Oribe Dish (#5).', '（2）秋季在「织部盘（#5）」上呈「松茸」。'),
        L('(3) Summer uses Bamboo Basket (#7) — not for Snow Crab.', '（3）夏季用「竹篮（#7）」，但不盛雪蟹。'),
        L('(4) Winter serves Snow Crab.', '（4）冬季呈「雪蟹」。'),
        L('(5) Sweetfish is never served in Spring or Winter.', '（5）「香鱼」绝不在春季或冬季呈现。'),
        L('(6) Yakimono (3rd course) is Summer.', '（6）第三道「烧物（Yakimono）」为夏季。'),
        L('(7) Gohan (4th course) is neither Spring nor Winter.', '（7）第四道「御饭（Gohan）」既非春季也非冬季。'),
        L('(8) Wanmono (2nd course) is Winter in the lidded Lacquer Box (#8).', '（8）第二道「椀物（Wanmono）」为冬季，盛于「漆盒（#8）」。')
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>📜 ${L('Tokonoma Seasonal Shun Calligraphy Scroll', '床之间四季旬味怀石挂轴')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:13px 16px;font-size:11.8px;line-height:1.6;">
            <div style="font-size:10px;font-weight:900;letter-spacing:1.3px;color:#991b1b;margin-bottom:6px;">
              ${L('VESSELS: Celadon Bowl (#3) · Oribe Dish (#5) · Bamboo Basket (#7) · Lacquer Box (#8)', '四大器皿窑号：青瓷碗（#3）· 织部盘（#5）· 竹篮（#7）· 漆盒（#8）')}
            </div>
            ${clues.map(c => `<div>${c}</div>`).join('')}
            <div style="margin-top:8px;padding-top:7px;border-top:1px dashed #92400e;font-weight:800;color:#78350f;">
              ${L('HEARTH LOCK: Enter the 4 Vessel Kiln Numbers in Kaiseki Course Order (1:Sakizuke → 2:Wanmono → 3:Yakimono → 4:Gohan)', '灶台密码锁：按怀石上菜序（1:先附 → 2:椀物 → 3:烧物 → 4:御饭）输入 4 位器皿窑号')}
            </div>
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收起挂轴')}</button>
        </div>
      </div></div>`;
    }

    // 12. r62KumikoBox
    if (ov === 'r62KumikoBox') {
      const keyed = has('r62_kumiko_key_in'), open = has('r62_kumiko_open');
      const pieces = [
        { id: 'K', axis: 'H', col: '#dc2626', fg: '#fff', nm: L('Red Key K', '红钥 K') },
        { id: 'A', axis: 'V', col: '#d97706', fg: '#111', nm: 'A (V)' },
        { id: 'B', axis: 'H', col: '#0284c7', fg: '#fff', nm: 'B (H)' },
        { id: 'C', axis: 'V', col: '#7c3aed', fg: '#fff', nm: 'C (V)' },
        { id: 'D', axis: 'H', col: '#059669', fg: '#fff', nm: 'D (H)' },
        { id: 'E', axis: 'V', col: '#b45309', fg: '#fff', nm: 'E (V)' }
      ];
      const grid = Array.from({ length: 5 }, () => Array(5).fill(null));
      grid[0][4] = { id: '🔒', col: '#52525b', fg: '#fde047' };
      state.r62KumikoPos.forEach(([r0, c0], pi) => {
        const pc = pieces[pi];
        grid[r0][c0] = pc;
        if (pc.axis === 'H') grid[r0][c0 + 1] = pc;
        else grid[r0 + 1][c0] = pc;
      });
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🧩 ${L('5×5 Kumiko Himitsu-Bako Puzzle Box', '5×5 京都组子细工机关木盒')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;">
            ${keyed ? L('Slide Red Key K horizontally to the right mortise exit at Row 2 (2,3)–(2,4)! Boss (0,4) is fixed.', '将红色水平木钥 K 滑至第 2 行右侧榫口 (2,3)–(2,4) 弹出！角落 (0,4) 铜钉固定不可移动。') : L('Tracks jammed! Assemble & insert the Interlocked Cedar Joinery Key into the side dovetail first!', '木盒滑轨卡死！请先拼装「榫卯组合木钥」并插入木盒侧面燕尾槽！')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,48px);gap:4px;padding:8px;border-radius:10px;background:#261a10;border:2px solid #b48a46;">
            ${grid.map((row, ri) => row.map((cell, ci) => {
              const isExit = ri === 2 && ci === 4;
              const bg = cell ? cell.col : 'rgba(255,255,255,.05)';
              const bd = isExit ? '#fde047' : (cell ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.1)');
              return `<div style="width:48px;height:44px;border-radius:6px;background:${bg};border:1.6px solid ${bd};display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:monospace;font-size:14px;font-weight:900;color:${cell ? cell.fg : '#64748b'};position:relative;">
                ${cell ? cell.id : (isExit ? '→' : '·')}
                ${isExit ? `<span style="position:absolute;bottom:1px;right:2px;font-size:7px;color:#fde047;">EXIT</span>` : ''}
              </div>`;
            }).join('')).join('')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;">
            ${pieces.map((pc, pi) => `<div style="padding:6px;border-radius:8px;background:rgba(255,255,255,.05);border:1.3px solid ${pc.col};display:flex;flex-direction:column;align-items:center;gap:4px;">
              <strong style="font-family:monospace;font-size:11px;color:${pc.col === '#dc2626' ? '#fca5a5' : '#f8fafc'};">${pc.nm}</strong>
              <div style="display:flex;gap:5px;width:100%;">
                <button class="top-btn" style="flex:1;justify-content:center;height:28px;" data-act="r62Slide:${pi}:-1" ${!keyed || open ? 'disabled' : ''}>${pc.axis === 'H' ? '◀' : '▲'}</button>
                <button class="top-btn" style="flex:1;justify-content:center;height:28px;" data-act="r62Slide:${pi}:1" ${!keyed || open ? 'disabled' : ''}>${pc.axis === 'H' ? '▶' : '▼'}</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="top-btn" data-act="r62_resetKumiko" ${!keyed ? 'disabled' : ''}>↺ ${L('Reset Lattice', '重置木盒')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 13. inspectJoinerySpline
    if (ov === 'inspectJoinerySpline') {
      const forged = has('r62_kumiko_key_built');
      const ready = (state.selected === 'hinokiWedge' && state.inv.includes('kumikoPin')) || (state.selected === 'kumikoPin' && state.inv.includes('hinokiWedge'));
      return combineBox(
        '🧩 Kyoto Hinoki Joinery Key Assembly', '🧩 京都桧木榫卯组合木钥拼装',
        'r62_combineKumiko', forged ? 'prop_kumiko_key' : 'prop_hinoki_wedge', forged, ready,
        'CEDAR DOWEL PINNED THROUGH DOVETAIL SPLINE!', '雕花桧木定位销已精准扣入燕尾榫木契销孔！',
        'Dovetail joinery spline — pin with Carved Cedar Dowel', '燕尾榫木契销孔空缺——需插入「雕花桧木定位销」',
        '✋ Ready — tap the dovetail spline above to interlock the Dowel Pin!', '✋ 齐备 — 点击上方燕尾榫木契插入「雕花桧木定位销」！',
        'Pick Cedar Dowel Pin from your right toolbox first, then tap above.', '请先在右侧工具箱选中「雕花桧木定位销」，再点击上方燕尾榫组装。'
      );
    }

    // ===== ROOM 63 OVERLAYS (3) =====
    // 14. r63PerpetualCal
    if (ov === 'r63PerpetualCal') {
      const open = has('r63_calendar_open');
      const leapLabels = ['L (Leap)', '1 (+1 yr)', '2 (+2 yr)', '3 (+3 yr)'];
      const months = ['', '01 JAN', '02 FEB', '03 MAR', '04 APR', '05 MAY', '06 JUN', '07 JUL', '08 AUG', '09 SEP', '10 OCT', '11 NOV', '12 DEC'];
      const wdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>⌚ ${L('Grand Complication Perpetual Calendar', '日内瓦大复杂万年历精密座钟')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10px;text-align:center;color:#bae6fd;line-height:1.5;">
            ${L('GENEVA OBSERVATORY TARGET: Exact Gregorian date 500 days after Wednesday, February 28, 2024 (2024 = Leap Year L)', '日内瓦天文台目标：公历 2024 年 2 月 28 日（周三，2024 为闰年 L）之后精确第 500 天的日期与星期！')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;">
            <div style="padding:10px;border-radius:10px;background:#10141c;border:1.5px solid ${open ? '#4ade80' : '#d4af37'};text-align:center;">
              <div style="font-size:10px;color:var(--gold);font-weight:800;">${L('LEAP CAM (L / 1 / 2 / 3)', '闰年凸轮（L / 1 / 2 / 3）')}</div>
              <div style="font-family:monospace;font-size:20px;font-weight:900;color:${open ? '#4ade80' : '#fff'};margin:6px 0;">${leapLabels[state.r63CalLeap]}</div>
              <button class="top-btn" style="width:100%;justify-content:center;" data-act="r63CycleLeap" ${open ? 'disabled' : ''}>↻ ${L('Cycle Leap Cam', '切换闰年轮')}</button>
            </div>
            <div style="padding:10px;border-radius:10px;background:#10141c;border:1.5px solid ${open ? '#4ade80' : '#38bdf8'};text-align:center;">
              <div style="font-size:10px;color:#7dd3fc;font-weight:800;">${L('MONTH (01–12)', '月份窗（01–12）')}</div>
              <div style="font-family:monospace;font-size:20px;font-weight:900;color:${open ? '#4ade80' : '#fff'};margin:6px 0;">${months[state.r63CalMonth]}</div>
              <div style="display:flex;gap:6px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r63Month:-1" ${open ? 'disabled' : ''}>◀</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r63Month:1" ${open ? 'disabled' : ''}>▶</button>
              </div>
            </div>
            <div style="padding:10px;border-radius:10px;background:#10141c;border:1.5px solid ${open ? '#4ade80' : '#a855f7'};text-align:center;">
              <div style="font-size:10px;color:#d8b4fe;font-weight:800;">${L('DATE (01–31)', '日期窗（01–31）')}</div>
              <div style="font-family:monospace;font-size:22px;font-weight:900;color:${open ? '#4ade80' : '#fff'};margin:6px 0;">${String(state.r63CalDay).padStart(2, '0')}</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r63Day:-5" ${open ? 'disabled' : ''}>−5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r63Day:-1" ${open ? 'disabled' : ''}>−1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r63Day:1" ${open ? 'disabled' : ''}>+1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r63Day:5" ${open ? 'disabled' : ''}>+5</button>
              </div>
            </div>
            <div style="padding:10px;border-radius:10px;background:#10141c;border:1.5px solid ${open ? '#4ade80' : '#f59e0b'};text-align:center;">
              <div style="font-size:10px;color:#fde68a;font-weight:800;">${L('WEEKDAY (SUN–SAT)', '星期窗（SUN–SAT）')}</div>
              <div style="font-family:monospace;font-size:22px;font-weight:900;color:${open ? '#4ade80' : '#fff'};margin:6px 0;">${wdays[state.r63CalWeekday]}</div>
              <div style="display:flex;gap:6px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r63Wday:-1" ${open ? 'disabled' : ''}>◀</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r63Wday:1" ${open ? 'disabled' : ''}>▶</button>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="btn-primary" data-act="r63_commitCalendar">${L('Engage Perpetual Regulator', '核验万年历暗屉')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 15. r63TourbillonScope
    if (ov === 'r63TourbillonScope') {
      const stages = [
        { k: '1. Twin Barrel Bridge', zh: '1. 双发条盒夹板', detail: L('2 barrels × 2 arbor jewels + 2 click jewels  (ignore 3 heat-blued screws)', '2只发条盒×2轴眼红宝石 + 2枚棘爪红宝石（忽略 3 颗烤蓝钢螺钉）'), col: '#f59e0b' },
        { k: '2. Going Train', zh: '2. 走时轮系', detail: L('4 wheels (Center, Third, Fourth, Escape) × 2 upper/lower jewels each', '4枚走时齿轮（中心/三/四/擒纵轮）× 每轮上下 2 颗红宝石轴承'), col: '#38bdf8' },
        { k: '3. Swiss Lever Escapement', zh: '3. 瑞士杠杆擒纵', detail: L('2 pallet stones + 2 pallet-fork pivot jewels  (ignore 2 gold chatons)', '2枚红宝石擒纵瓦 + 2枚擒纵叉枢轴红宝石（忽略 2 枚装饰金套）'), col: '#a855f7' },
        { k: '4. Free-Sprung Balance', zh: '4. 无卡度游丝摆轮', detail: L('2 hole jewels + 2 endstone cap jewels + 1 impulse roller jewel', '2颗孔钻 + 2颗避震托钻 + 1颗圆盘冲钻红宝石'), col: '#4ade80' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🔬 ${L('Zeiss Microscope · Calibre 63 Flying Tourbillon', '蔡司显微镜 · 63 型飞行陀飞轮机芯')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(244,63,94,.14);border:1.2px solid rgba(244,63,94,.5);font-family:monospace;font-size:10px;text-align:center;color:#fecdd3;">
            ${L('GENEVA SEAL AUDIT: Count ONLY functional synthetic RUBY bearings (ignore blued screws & gold chatons) in energy-flow order 1→2→3→4!', '日内瓦印记稽核：仅统计功能性合成红宝石轴承（忽略烤蓝螺钉与金套），按能量传递序 1→2→3→4 输入玻璃展柜！')}
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;width:100%;">
            ${stages.map(st => `<div style="padding:9px 11px;border-radius:9px;background:rgba(255,255,255,.05);border-left:4px solid ${st.col};">
              <div style="font-size:11.5px;font-weight:900;color:${st.col};">${L(st.k, st.zh)}</div>
              <div style="font-size:11px;color:#e2e8f0;margin-top:2px;">${st.detail}</div>
            </div>`).join('')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back from Eyepiece', '移开目镜')}</button>
        </div>
      </div></div>`;
    }

    // 16. inspectWatchCrystal
    if (ov === 'inspectWatchCrystal') {
      const forged = has('r63_print_lifted');
      const ready = (state.selected === 'smudgedCrystal' && state.inv.includes('graphiteBrush')) || (state.selected === 'graphiteBrush' && state.inv.includes('smudgedCrystal'));
      return combineBox(
        '🖐️ Forensic Watchmaker Thumbprint Lift', '🖐️ 蓝宝石表镜石墨指纹提取',
        'r63_combinePrint', forged ? 'prop_lifted_print' : 'prop_watch_crystal', forged, ready,
        'LATENT THUMBPRINT DUSTED & LIFTED ONTO SILICONE FILM!', '制表大师潜在指纹已成功刷粉拓印至透明硅胶膜！',
        'Faint oily thumbprint on domed sapphire crystal — dust with Graphite Lift Kit', '蓝宝石表镜上留有微弱指纹——需用「石墨粉刷与拓印膜」提取',
        '✋ Ready — tap the watch crystal above to dust & lift the print!', '✋ 齐备 — 点击上方表镜刷粉拓取指纹！',
        'Pick Graphite Lift Kit from your right toolbox first, then tap above.', '请先在右侧工具箱选中「石墨粉刷与拓印膜」，再点击上方表镜提取指纹。'
      );
    }

    // ===== ROOM 64 OVERLAYS (3) =====
    // 17. r64WoolSwatches
    if (ov === 'r64WoolSwatches') {
      const open = has('r64_swatches_open');
      const swatches = [
        { nm: L('Glen Plaid', '格伦格纹'), tag: '#6', um: '17.75 µm', bg: 'repeating-linear-gradient(45deg,#334155,#334155 4px,#1e293b 4px,#1e293b 8px)' },
        { nm: L('Chalkstripe', '粉笔细条纹'), tag: '#2', um: '15.75 µm', bg: 'repeating-linear-gradient(90deg,#1e3a5f,#1e3a5f 6px,#93c5fd 6px,#93c5fd 7px)' },
        { nm: L('Herringbone', '人字呢'), tag: '#9', um: '16.75 µm', bg: 'repeating-linear-gradient(-45deg,#44403c,#44403c 4px,#292524 4px,#292524 8px)' },
        { nm: L('Houndstooth', '千鸟格'), tag: '#4', um: '14.75 µm', bg: 'repeating-linear-gradient(45deg,#3f3f46,#3f3f46 5px,#18181b 5px,#18181b 10px)' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>🧵 ${L('Savile Row IWTO Wool Swatch Library', '萨维尔街 IWTO 羊毛面料样本柜')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;line-height:1.5;">
            ${L('IWTO SUPER S: Super 100s = 18.75 µm · Every 0.5 µm FINER = +10s · Order Brass Tags COARSEST → FINEST (120s → 140s → 160s → 180s)', 'IWTO 标准：Super 100s = 18.75 µm · 每细 0.5 µm 升 +10s · 按支数由粗到细（120s → 140s → 160s → 180s）排列黄铜标号！')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;">
            ${swatches.map(sw => `<div style="padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid rgba(229,184,105,.38);display:flex;align-items:center;gap:10px;">
              <div style="width:44px;height:44px;border-radius:7px;background:${sw.bg};border:1.5px solid #e5b869;flex-shrink:0;"></div>
              <div>
                <div style="font-size:12px;font-weight:800;color:#f8fafc;">${sw.nm} <span style="color:var(--gold);font-family:monospace;">${sw.tag}</span></div>
                <div style="font-family:monospace;font-size:12px;font-weight:900;color:#7dd3fc;margin-top:2px;">${sw.um}</div>
              </div>
            </div>`).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="btn-primary" data-act="r64_openSwatchesKeypad">🔐 ${L('Enter Swatch Code', '输入样本柜密码')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 18. r64TriptychMirror
    if (ov === 'r64TriptychMirror') {
      const keyed = has('r64_mirror_key_in'), aligned = has('r64_mirror_aligned');
      const ang = state.r64MirrorAngle;
      const rad = ang * Math.PI / 180;
      const lx = 100 - 62 * Math.cos(rad), ly = 92 - 62 * Math.sin(rad);
      const rx = 180 + 62 * Math.cos(rad), ry = 92 - 62 * Math.sin(rad);
      const nExact = (360 / ang) - 1;
      const nStr = Number.isInteger(nExact) ? String(nExact) : nExact.toFixed(1);
      const sightline = [
        { pos: 'Pos 1', bounce: '1× ODD', disp: '5', odd: true },
        { pos: 'Pos 2', bounce: '2× EVEN', disp: '9', odd: false },
        { pos: 'Pos 3', bounce: '1× ODD', disp: '2', odd: true },
        { pos: 'Pos 4', bounce: '2× EVEN', disp: '6', odd: false }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🪞 ${L('Three-Way Savile Row Protractor Mirror', '萨维尔街三面黄铜定角立镜')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10px;text-align:center;color:#bae6fd;line-height:1.5;">
            ${L('OPTICS: N = (360° / α) − 1 virtual images · Lock wings at exact angle for N = 5 reflections! 1× odd bounce mirrors 5↔2; 2× even stays un-flipped.', '光学公式：N = (360° / α) − 1 虚像数 · 将镜翼锁于产生正好 N = 5 个虚像的角度！1×奇次反射水平翻转 5↔2，2×偶次保持原貌。')}
          </div>
          <svg viewBox="0 0 280 116" style="width:100%;max-width:280px;height:112px;border-radius:10px;background:#10141c;border:1.6px solid ${aligned ? '#4ade80' : '#d4af37'};">
            <line x1="100" y1="92" x2="180" y2="92" stroke="#e5b869" stroke-width="5" stroke-linecap="round"/>
            <line x1="100" y1="92" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="#7dd3fc" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="180" y1="92" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#7dd3fc" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="100" cy="92" r="4" fill="#fde047"/>
            <circle cx="180" cy="92" r="4" fill="#fde047"/>
            <text x="140" y="24" text-anchor="middle" fill="${aligned ? '#4ade80' : '#fde68a'}" font-size="11.5" font-weight="900" font-family="monospace">α = ${ang}°  →  N = ${nStr}</text>
            <text x="140" y="109" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">${aligned ? L('60° KALEIDOSCOPE SIGHTLINE LOCKED!', '60° 五重折射视准线已对齐！') : L('TOP-DOWN TRIPTYCH WING VIEW', '三面立镜俯视角度示意')}</text>
          </svg>
          <div style="display:flex;align-items:center;gap:8px;width:100%;">
            <button class="top-btn" style="flex:1;justify-content:center;" data-act="r64Mirror:-15" ${!keyed || aligned ? 'disabled' : ''}>−15°</button>
            <div style="font-family:monospace;font-size:24px;font-weight:900;min-width:74px;text-align:center;color:${aligned ? '#4ade80' : '#fff'};">${ang}°</div>
            <button class="top-btn" style="flex:1;justify-content:center;" data-act="r64Mirror:15" ${!keyed || aligned ? 'disabled' : ''}>+15°</button>
          </div>
          ${aligned ? `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${sightline.map(s => `<div style="padding:8px 4px;border-radius:9px;background:${s.odd ? 'rgba(245,158,11,.18)' : 'rgba(74,222,128,.16)'};border:1.5px solid ${s.odd ? '#fbbf24' : '#4ade80'};text-align:center;font-family:monospace;">
              <div style="font-size:9px;color:#cbd5e1;">${s.pos}</div>
              <div style="font-size:9px;font-weight:900;color:${s.odd ? '#fde047' : '#86efac'};">${s.bounce}</div>
              <div style="font-size:28px;font-weight:900;color:#fff;margin-top:2px;">${s.disp}</div>
            </div>`).join('')}
          </div>` : `<div style="font-size:11px;color:var(--muted);text-align:center;">${keyed ? L('Swing wings to the exact angle for N = 5 reflections, then lock the protractor hinge!', '将两侧镜翼调至产生 N = 5 虚像的精确角度并锁定铰链！') : L('Hinge is frozen — assemble & insert the Calibrated Mirror Hinge Key first!', '黄铜铰链锁死——请先拼装并插入「校准试衣镜调角匙」！')}</div>`}
          <div style="display:flex;gap:10px;">
            ${!aligned ? `<button class="btn-primary" data-act="r64_lockMirror" ${!keyed ? 'disabled' : ''}>${L('Lock Protractor Hinge', '锁定镜翼角度')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 19. inspectHingePin
    if (ov === 'inspectHingePin') {
      const forged = has('r64_hinge_key_built');
      const ready = (state.selected === 'brassProtractorPin' && state.inv.includes('hingeTorqueBow')) || (state.selected === 'hingeTorqueBow' && state.inv.includes('brassProtractorPin'));
      return combineBox(
        '📐 Savile Row Mirror Hinge Key Assembly', '📐 萨维尔试衣镜调角匙组装',
        'r64_combineHinge', forged ? 'prop_mirror_hinge_key' : 'prop_protractor_pin', forged, ready,
        'ENGRAVED BRASS HANDLE PINNED TO PROTRACTOR KEY!', '雕花黄铜铰链匙柄已精准销接至试衣镜定角销！',
        'Mirror hinge locking pin — attach Engraved Brass Key Handle', '试衣镜铰链定角销——缺少雕花黄铜铰链匙柄',
        '✋ Ready — tap the locking pin above to forge Mirror Hinge Key!', '✋ 齐备 — 点击上方定角销装上「雕花黄铜铰链匙柄」！',
        'Pick Brass Key Handle from your right toolbox first, then tap above.', '请先在右侧工具箱选中「雕花黄铜铰链匙柄」，再点击上方组装。'
      );
    }

    // ===== ROOM 65 OVERLAYS (3) =====
    // 20. r65CoreTrough
    if (ov === 'r65CoreTrough') {
      const mounted = has('r65_loupe_mounted');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🧊 ${L('Dome C Backlit Ice-Core Stratigraphy Trough', '南极冰穹 C 背光冰芯地层槽')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 320 120" style="width:100%;max-width:320px;height:116px;border-radius:10px;background:#081a2b;border:1.8px solid #38bdf8;">
            <rect x="16" y="34" width="288" height="38" rx="14" fill="url(#iceGrad)" stroke="#7dd3fc" stroke-width="1.6"/>
            <defs><linearGradient id="iceGrad" x1="0" x2="1" y1="0" y2="0"><stop offset="0%" stop-color="#bae6fd" stop-opacity=".45"/><stop offset="100%" stop-color="#0284c7" stop-opacity=".65"/></linearGradient></defs>
            ${mounted ? `
              <line x1="115" y1="34" x2="115" y2="72" stroke="#1e293b" stroke-width="4"/>
              <text x="115" y="24" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">24.0 m</text>
              <line x1="224" y1="34" x2="224" y2="72" stroke="#1e293b" stroke-width="4.5"/>
              <text x="224" y="24" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">51.5 m</text>
              <line x1="292" y1="34" x2="292" y2="72" stroke="#ef4444" stroke-width="5"/>
              <text x="288" y="24" text-anchor="middle" fill="#fca5a5" font-size="9.5" font-weight="900" font-family="monospace">69.5 m ★</text>
              <text x="65" y="92" text-anchor="middle" fill="#bae6fd" font-size="9" font-family="monospace">8 cm/yr</text>
              <text x="170" y="92" text-anchor="middle" fill="#bae6fd" font-size="9" font-family="monospace">5 cm/yr</text>
              <text x="258" y="92" text-anchor="middle" fill="#bae6fd" font-size="9" font-family="monospace">3 cm/yr</text>
              <text x="22" y="24" fill="#94a3b8" font-size="9" font-family="monospace">0 m (1986 CE)</text>
            ` : `<text x="160" y="57" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="800" font-family="monospace">${L('FROSTED — CLAMP POLARIZING CORE LOUPE', '冰芯雾白模糊 — 请装上偏光冰芯显微镜')}</text>`}
          </svg>
          <div class="paper-note" style="padding:10px 14px;font-size:11.5px;line-height:1.6;">
            <strong>${L('1. VOLCANIC TEPHRA DATING (Cryo-Locker 4-Digit CE Year):', '1. 火山灰地层定年（低温档案柜 4 位公元年份）：')}</strong><br/>
            ${L('Surface = 1986 CE · 0–24.0 m: 8 cm/yr · 24.0–51.5 m: 5 cm/yr · 51.5–69.5 m: 3 cm/yr · Target ash spike = 69.5 m.', '表层基准 = 公元 1986 年 · 0–24.0 m：8 cm/年 · 24.0–51.5 m：5 cm/年 · 51.5–69.5 m：3 cm/年 · 目标火山灰峰值：69.5 m。')}<br/>
            <strong>${L('2. ICE CAPSULE GAUGE (Thermal Extractor):', '2. 冰芯胶囊规格（热能熔芯台）：')}</strong><br/>
            ${L('m = 1.5 kg at T₀ = −20°C → melt completely at 0°C in t = 300 s (c_ice = 2100 J/(kg·K), L_f = 334,000 J/kg).', '质量 m = 1.5 kg、初温 −20°C → 须在 t = 300 秒内于 0°C 恰好完全融化（c_ice = 2100 J/(kg·K)，L_f = 334,000 J/kg）。')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收起观测槽')}</button>
        </div>
      </div></div>`;
    }

    // 21. r65ThermalExtractor
    if (ov === 'r65ThermalExtractor') {
      const open = has('r65_extractor_open');
      const watts = [1200, 600, 320, 160, 80];
      const total = watts.reduce((s, w, i) => s + (state.r65Coils[i] ? w : 0), 0);
      const col = total === 1880 ? '#4ade80' : (total > 1880 ? '#f87171' : '#38bdf8');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🔥 ${L('Thermal Core-Extractor Coil Bank', '热能熔芯台五路电热线圈排')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10px;text-align:center;color:#bae6fd;line-height:1.5;">
            ${L('P = (m·c_ice·ΔT + m·L_f) / t · m=1.5 kg, ΔT=20 K, c=2100, L_f=334,000, t=300 s · Over-wattage trips thermal breaker!', 'P = (m·c·ΔT + m·L_f) / t · m=1.5 kg、ΔT=20 K、c=2100、L_f=334,000、t=300 s · 超功率将触发过载跳闸！')}
          </div>
          <div style="width:100%;padding:10px;border-radius:10px;background:#0c141d;border:1.6px solid ${col};text-align:center;">
            <div style="font-size:10px;color:var(--muted);">${L('ACTIVE HEATER LOAD', '当前闭合总功率')}</div>
            <div style="font-family:monospace;font-size:30px;font-weight:900;color:${col};">${total} W</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${watts.map((w, i) => {
              const on = state.r65Coils[i];
              return `<button class="top-btn" style="height:68px;flex-direction:column;justify-content:center;gap:4px;padding:4px;background:${on ? 'rgba(251,146,60,.25)' : 'rgba(255,255,255,.05)'};border:1.6px solid ${on ? '#fb923c' : 'rgba(255,255,255,.18)'};" data-act="r65Coil:${i}" ${open ? 'disabled' : ''}>
                <strong style="font-family:monospace;font-size:12.5px;color:${on ? '#fed7aa' : '#e2e8f0'};">${w}W</strong>
                <span style="font-size:9.5px;font-weight:900;color:${on ? '#4ade80' : '#94a3b8'};">${on ? 'ON' : 'OFF'}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="btn-primary" data-act="r65_commitExtractor">${L('Energize Thermal Melter', '通电熔融冰芯胶囊')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 22. inspectLanceBarrel
    if (ov === 'inspectLanceBarrel') {
      const forged = has('r65_lance_built');
      const ready = (state.selected === 'lanceBarrel' && state.inv.includes('cryoCell')) || (state.selected === 'cryoCell' && state.inv.includes('lanceBarrel'));
      return combineBox(
        '♨️ Polar Thermal De-Icer Lance Assembly', '♨️ 南极通电热能除冰枪组装',
        'r65_combineLance', forged ? 'prop_thermal_lance' : 'prop_lance_barrel', forged, ready,
        'LITHIUM CRYO-CELL LOCKED INTO LANCE BREECH!', '低温锂电池芯已锁入除冰热枪尾部弹舱！',
        'Unpowered de-icer lance barrel — needs Lithium Cryo-Cell', '未装电池的除冰热枪枪管——缺少低温锂电池芯',
        '✋ Ready — tap the lance barrel above to lock in the Cryo-Cell!', '✋ 齐备 — 点击上方枪管装入「低温锂电池芯」！',
        'Pick Lithium Cryo-Cell from your right toolbox first, then tap above.', '请先在右侧工具箱选中「低温锂电池芯」，再点击上方枪管组装。'
      );
    }

    // ===== ROOM 66 OVERLAYS (3) =====
    // 23. r66ManifoldControl
    if (ov === 'r66ManifoldControl') {
      const seated = has('r66_valve_seated'), solved = has('r66_manifold_solved');
      const drops = [72, 46, 33, 19, 12];
      const totalDrop = drops.reduce((s, d, i) => s + (state.r66Bays[i] ? d : 0), 0);
      const retTemp = 340 - totalDrop;
      const col = retTemp === 216 ? '#4ade80' : (retTemp < 216 ? '#38bdf8' : '#fb923c');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>🌡️ ${L('Copper Heat-Exchanger Loop Manifold', '红铜热交换管道总成路由台')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(245,158,11,.13);border:1.2px solid rgba(245,158,11,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;">
            ${seated ? L('BRINE INLET: 340°C · REQUIRED TURBINE RETURN: 216°C (EXACT DROP: −124°C)', '地热卤水进温：340°C · 汽轮机回水目标：216°C（需精确降温 −124°C）') : L('Bay 1 valve stem is seized — seat the Brass Valve Key from the clipboard rack first!', '1 号冷排阀杆卡死——请先拾取并套上「黄铜阀门扳键」！')}
          </div>
          <div style="width:100%;padding:10px;border-radius:10px;background:#121716;border:1.6px solid ${col};text-align:center;">
            <div style="font-size:10px;color:var(--muted);">${L('COMPUTED TURBINE RETURN TEMP', '当前回水温度（340°C − 总降幅）')}</div>
            <div style="font-family:monospace;font-size:28px;font-weight:900;color:${col};">${retTemp}°C <span style="font-size:13px;color:var(--muted);">(−${totalDrop}°C)</span></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${drops.map((d, i) => {
              const on = state.r66Bays[i];
              return `<button class="top-btn" style="height:68px;flex-direction:column;justify-content:center;gap:4px;padding:4px;background:${on ? 'rgba(56,189,248,.22)' : 'rgba(255,255,255,.05)'};border:1.6px solid ${on ? '#38bdf8' : 'rgba(255,255,255,.18)'};" data-act="r66Bay:${i}" ${!seated || solved ? 'disabled' : ''}>
                <span style="font-size:9.5px;color:#cbd5e1;">Bay ${i + 1}</span>
                <strong style="font-family:monospace;font-size:12.5px;color:${on ? '#7dd3fc' : '#f8fafc'};">−${d}°C</strong>
                <span style="font-size:9px;font-weight:900;color:${on ? '#4ade80' : '#94a3b8'};">${on ? 'ACTIVE' : 'BYPASS'}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-primary" data-act="r66_commitManifold" ${!seated ? 'disabled' : ''}>${L('Equalize Cooling Loop', '核验冷却循环并排雾')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 24. r66PressureLog
    if (ov === 'r66PressureLog') {
      const open = has('r66_telemetry_open');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>📊 ${L('Borehole Lithostatic Pressure-Depth Telemetry', '深地竖井岩石静压-深度线性遥测图')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 300 138" style="width:100%;max-width:300px;height:132px;border-radius:10px;background:#0a1612;border:1.6px solid #22c55e;">
            <line x1="36" y1="112" x2="276" y2="112" stroke="#4ade80" stroke-width="1.2"/>
            <line x1="36" y1="16" x2="36" y2="112" stroke="#4ade80" stroke-width="1.2"/>
            <line x1="92" y1="84" x2="188" y2="50" stroke="#38bdf8" stroke-width="2.4"/>
            <line x1="188" y1="50" x2="246" y2="30" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="92" cy="84" r="4.5" fill="#38bdf8"/>
            <text x="92" y="100" text-anchor="middle" fill="#bae6fd" font-size="9" font-weight="800" font-family="monospace">1.20 km: 388 bar</text>
            <circle cx="188" cy="50" r="4.5" fill="#38bdf8"/>
            <text x="188" y="42" text-anchor="middle" fill="#bae6fd" font-size="9" font-weight="800" font-family="monospace">2.70 km: 793 bar</text>
            <circle cx="246" cy="30" r="5" fill="none" stroke="#fde047" stroke-width="2"/>
            <text x="246" y="20" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">3.60 km: ? bar</text>
          </svg>
          <div class="paper-note" style="padding:10px 14px;font-size:11.5px;line-height:1.6;">
            <strong>${L('LINEAR ROCK-OVERBURDEN PRESSURE GRADIENT', '地层压力线性外推规范')}</strong><br/>
            • ${L('Measured stations: 1.20 km = 388 bar · 2.70 km = 793 bar.', '实测点：1.20 km = 388 bar · 2.70 km = 793 bar。')}<br/>
            • ${L('Active Bulkhead Depth Plaque: 3.60 km → Extrapolate exact pressure (bar) for the 4-digit telemetry drawer!', '当前竖井舱门深度铭牌：3.60 km → 线性外推 3.60 km 处精确压强（bar）开启遥测暗屉！')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="btn-primary" data-act="r66_openTelemetryKeypad">🔐 ${L('Enter Pressure (bar)', '输入遥测压强密码')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 25. inspectWheelRim
    if (ov === 'inspectWheelRim') {
      const forged = has('r66_wheel_built');
      const ready = (state.selected === 'wheelRim' && state.inv.includes('driveHub')) || (state.selected === 'driveHub' && state.inv.includes('wheelRim'));
      return combineBox(
        '☸️ Armored Blast-Valve Wheel Assembly', '☸️ 地热装甲防爆阀手轮组装',
        'r66_combineWheel', forged ? 'prop_assembled_wheel' : 'prop_wheel_rim', forged, ready,
        'HEX DRIVE HUB BOLTED INTO CAST-IRON WHEEL RIM!', '六角驱动轮毂已稳固栓入铸铁阀轮外环！',
        'Hollow cast-iron wheel rim — center bore missing Hex Drive Hub', '铸铁阀轮外环中心空缺——缺少六角驱动轮毂',
        '✋ Ready — tap the wheel rim above to bolt in the Hex Drive Hub!', '✋ 齐备 — 点击上方阀轮外环装入「六角驱动轮毂」！',
        'Pick Hex Drive Hub from your right toolbox first, then tap above.', '请先在右侧工具箱选中「六角驱动轮毂」，再点击上方外环组装。'
      );
    }

    // ===== ROOM 67 OVERLAYS (3) =====
    // 26. r67HalitePrism
    if (ov === 'r67HalitePrism') {
      const aligned = has('r67_prism_aligned');
      const emitters = [
        { nm: L('Prism 1', '棱镜 1'), inc: '38.0°', sinI: '0.616', col: '#f59e0b' },
        { nm: L('Prism 2', '棱镜 2'), inc: '50.4°', sinI: '0.770', col: '#38bdf8' },
        { nm: L('Prism 3', '棱镜 3'), inc: '67.5°', sinI: '0.924', col: '#a855f7' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>💎 ${L('Salt Altar Halite Snell-Refraction Goniometer', '石盐祭坛斯涅尔折射测角仪')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(229,184,105,.13);border:1.2px solid rgba(229,184,105,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;line-height:1.55;">
            ${L('HALITE (NaCl) n = 1.54 · Snell\'s Law: sin(θ_r) = sin(θ_i) / 1.54', '石盐（NaCl）折射率 n = 1.54 · 斯涅尔定律：sin(θ_r) = sin(θ_i) / 1.54')}<br/>
            sin(24°)=0.40 · sin(30°)=0.50 · sin(37°)=0.60 · sin(38.0°)=0.616 · sin(50.4°)=0.770 · sin(67.5°)=0.924
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${emitters.map((em, i) => `<div style="padding:9px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid ${aligned ? '#4ade80' : em.col};text-align:center;">
              <div style="font-size:10.5px;font-weight:900;color:${em.col};">${em.nm}</div>
              <div style="font-family:monospace;font-size:9.5px;color:var(--muted);margin-top:2px;">θ_i = ${em.inc} (${em.sinI})</div>
              <div style="font-family:monospace;font-size:26px;font-weight:900;color:${aligned ? '#4ade80' : '#fff'};margin:6px 0;">${state.r67PrismAngles[i]}°</div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r67Prism:${i}:-5" ${aligned ? 'disabled' : ''}>−5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r67Prism:${i}:5" ${aligned ? 'disabled' : ''}>+5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r67Prism:${i}:-1" ${aligned ? 'disabled' : ''}>−1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r67Prism:${i}:1" ${aligned ? 'disabled' : ''}>+1</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!aligned ? `<button class="btn-primary" data-act="r67_commitPrisms">${L('Strike Chandelier Crystal', '折射对准岩盐吊灯')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 27. r67DavyChimney
    if (ov === 'r67DavyChimney') {
      const lit = has('r67_lamp_placed'), open = has('r67_vent_open');
      const galleries = [
        { nm: L('West Gallery', '西侧巷道'), cap: 20, h: 18 },
        { nm: L('Crown Seam', '顶部矿脉'), cap: 48, h: 36 },
        { nm: L('Sump Drift', '底坑平巷'), cap: 68, h: 52 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🏮 ${L('Davy Safety-Lamp Methane Flame-Cap Chimney', '戴维安全灯甲烷火焰帽检测筒')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10px;text-align:center;color:#bae6fd;">
            ${L('FIREDAMP SCALE: 1.5% = 12 mm · 2.0% = 20 mm · 2.5% = 32 mm · 3.0% = 48 mm · (Check 2nd-order step!)', '矿井甲烷火焰帽标尺：1.5%=12 mm · 2.0%=20 mm · 2.5%=32 mm · 3.0%=48 mm（注意二阶递增步长！）')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${galleries.map((g, i) => {
              const pctStr = (state.r67MethanePct[i] / 10).toFixed(1) + '%';
              return `<div style="padding:8px 6px;border-radius:10px;background:#0e131b;border:1.5px solid ${open ? '#4ade80' : (lit ? '#38bdf8' : '#52525b')};text-align:center;">
                <div style="font-size:10px;font-weight:900;color:#e2e8f0;">${g.nm}</div>
                <svg viewBox="0 0 80 68" style="width:72px;height:62px;margin:4px auto;display:block;">
                  <rect x="20" y="6" width="40" height="56" rx="4" fill="#090d14" stroke="#94a3b8" stroke-width="1.4"/>
                  ${lit ? `<polygon points="40,${58 - g.h} 29,58 51,58" fill="rgba(56,189,248,.55)" stroke="#38bdf8" stroke-width="1.2"/>
                  <ellipse cx="40" cy="56" rx="6" ry="4" fill="#fbbf24"/>
                  <text x="40" y="18" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">${g.cap}mm</text>` : `<text x="40" y="38" text-anchor="middle" fill="#64748b" font-size="9" font-family="monospace">DARK</text>`}
                </svg>
                <div style="font-family:monospace;font-size:20px;font-weight:900;color:${open ? '#4ade80' : '#fff'};margin:4px 0;">${pctStr}</div>
                <div style="display:flex;gap:4px;">
                  <button class="top-btn" style="flex:1;justify-content:center;padding:0;" data-act="r67CH4:${i}:-5" ${!lit || open ? 'disabled' : ''}>−0.5</button>
                  <button class="top-btn" style="flex:1;justify-content:center;padding:0;" data-act="r67CH4:${i}:5" ${!lit || open ? 'disabled' : ''}>+0.5</button>
                </div>
              </div>`;
            }).join('')}
          </div>
          <div style="font-size:11px;color:${open ? '#4ade80' : 'var(--muted)'};text-align:center;">
            ${lit ? (open ? L('✓ 2.0% · 3.0% · 3.5% CH₄ verified! Gas-cage lockbox sprang open revealing the Oak Brake Lever!', '✓ 2.0% · 3.0% · 3.5% 甲烷浓度核验通过！气锁箱弹开露出橡木制动杠杆！') : L('Match each gallery\'s blue methane flame-cap height to its exact % CH₄!', '根据各巷道蓝色火焰帽高度推算并拨入精确甲烷百分比！')) : L('Gas chimney is dark — seat the lit Miner\'s Davy Safety Lamp inside first!', '检测铜筒漆黑——请先将「矿工戴维安全灯」放入检测筒！')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="btn-primary" data-act="r67_commitMethane" ${!lit ? 'disabled' : ''}>${L('Verify Ventilation Dials', '核验三巷道甲烷浓度')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 28. inspectBrakeBar
    if (ov === 'inspectBrakeBar') {
      const forged = has('r67_hoist_built');
      const ready = (state.selected === 'brakeBar' && state.inv.includes('ratchetPawl')) || (state.selected === 'ratchetPawl' && state.inv.includes('brakeBar'));
      return combineBox(
        '🕹️ Timber Mine-Hoist Brake Handle Assembly', '🕹️ 原木矿井绞车制动柄组装',
        'r67_combineHoist', forged ? 'prop_hoist_handle' : 'prop_brake_bar', forged, ready,
        'IRON RATCHET PAWL PINNED INTO OAK BRAKE LEVER!', '锻铁棘轮棘爪已稳固销接入橡木制动杠杆榫槽！',
        'Oak brake lever bar — mortised pivot missing Iron Ratchet Pawl', '橡木制动杠杆——榫槽缺少锻铁棘轮棘爪',
        '✋ Ready — tap the brake bar above to pin the Iron Ratchet Pawl!', '✋ 齐备 — 点击上方杠杆销接「锻铁棘轮棘爪」！',
        'Pick Iron Ratchet Pawl from your right toolbox first, then tap above.', '请先在右侧工具箱选中「锻铁棘轮棘爪」，再点击上方杠杆组装。'
      );
    }

    // ===== ROOM 68 OVERLAYS (3) =====
    // 29. r68FlirSpectra
    if (ov === 'r68FlirSpectra') {
      const mounted = has('r68_lens_mounted'), solved = has('r68_flir_solved');
      const fums = [
        { code: 'A', sym: 'Α', lam: '2.8 µm', col: '#fb923c' },
        { code: 'B', sym: 'Β', lam: '4.2 µm', col: '#60a5fa' },
        { code: 'G', sym: 'Γ', lam: '2.3 µm', col: '#ef4444' },
        { code: 'D', sym: 'Δ', lam: '4.6 µm', col: '#818cf8' },
        { code: 'E', sym: 'Ε', lam: '3.5 µm', col: '#facc15' }
      ];
      const symMap = { A: 'Α', B: 'Β', G: 'Γ', D: 'Δ', E: 'Ε' };
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🌋 ${L('FLIR Infrared Blackbody Spectrometer Wall', 'FLIR 火山红外黑体光谱墙')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(239,68,68,.15);border:1.2px solid rgba(239,68,68,.5);font-family:monospace;font-size:10px;text-align:center;color:#fecaca;line-height:1.5;">
            ${L('WIEN\'S DISPLACEMENT LAW: λ_max · T = 2898 µm·K · Rank all 5 caldera fumaroles strictly HOTTEST → COOLEST!', '维恩位移定律：λ_max · T = 2898 µm·K · 严格按温度「由最热到最冷」依次点击五处喷气孔！')}
          </div>
          ${mounted ? `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${fums.map(f => {
              const pos = state.r68FumaroleOrder.indexOf(f.code);
              return `<button class="top-btn" style="height:76px;flex-direction:column;justify-content:center;gap:3px;padding:4px;background:${pos >= 0 ? 'rgba(245,158,11,.24)' : 'rgba(255,255,255,.05)'};border:1.6px solid ${pos >= 0 ? '#fde047' : f.col};" data-act="r68Pick:${f.code}" ${solved ? 'disabled' : ''}>
                <strong style="font-size:18px;color:${f.col};">${f.sym}</strong>
                <span style="font-family:monospace;font-size:10.5px;color:#f8fafc;">${f.lam}</span>
                <span style="font-family:monospace;font-size:9.5px;font-weight:900;color:${pos >= 0 ? '#fde047' : '#94a3b8'};">${pos >= 0 ? `#${pos + 1}` : '—'}</span>
              </button>`;
            }).join('')}
          </div>` : `<div style="padding:22px;text-align:center;color:var(--muted);font-size:12px;">${L('Thermal camera unfocused — thread the Germanium IR Filter Lens onto the objective first!', '红外镜头模糊失焦——请先从防震箱拾取并旋装「锗晶体红外滤镜」！')}</div>`}
          <div style="font-family:monospace;font-size:12px;color:var(--gold);text-align:center;">
            ${L('HOTTEST → COOLEST', '最热 → 最冷')}: ${state.r68FumaroleOrder.length ? state.r68FumaroleOrder.map(c => symMap[c]).join(' → ') : '—'}
            ${mounted && !solved && state.r68FumaroleOrder.length ? `<button class="top-btn" style="height:22px;font-size:10px;margin-left:8px;" data-act="r68_clearFumaroles">${L('Clear', '清空')}</button>` : ''}
          </div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-primary" data-act="r68_commitFlir" ${!mounted ? 'disabled' : ''}>${L('Verify Thermal Gradient', '核验温度排序')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 30. r68SulfurChart
    if (ov === 'r68SulfurChart') {
      const cleared = has('r68_sulfur_cleared');
      const pipes = [
        { nm: L('East Pipe', '东路排管'), rule: 't ≡ 3 (mod 5 s)', col: '#f59e0b', mod: 5, rem: 3 },
        { nm: L('Center Pipe', '中路排管'), rule: 't ≡ 5 (mod 7 s)', col: '#38bdf8', mod: 7, rem: 5 },
        { nm: L('West Pipe', '西路排管'), rule: 't ≡ 2 (mod 4 s)', col: '#a855f7', mod: 4, rem: 2 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>📈 ${L('Sulfur-Vent Triple Surge Strip-Chart Recorder', '三路硫磺喷发周期纸带记录仪')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(250,204,21,.13);border:1.2px solid rgba(250,204,21,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde047;">
            ${L('FIND UNIQUE SIMULTANEOUS TRIPLE SURGE TIME t (1..140 s) TO SCRUB SULFUR HAZE!', '求解 1..140 秒捕获窗口内三路排管同时喷发的唯一秒数 t，触发同步清雾！')}
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;width:100%;">
            ${pipes.map(pp => {
              const ticks = [];
              for (let t = pp.rem; t <= 28; t += pp.mod) ticks.push(t);
              return `<div style="padding:8px 10px;border-radius:9px;background:#131210;border:1.3px solid ${pp.col};">
                <div style="display:flex;justify-content:space-between;font-family:monospace;font-size:11px;margin-bottom:5px;">
                  <strong style="color:${pp.col};">${pp.nm}</strong>
                  <span style="color:#f8fafc;font-weight:900;">${pp.rule}</span>
                </div>
                <svg viewBox="0 0 280 26" style="width:100%;height:24px;background:#0a0a09;border-radius:4px;">
                  <line x1="0" y1="20" x2="280" y2="20" stroke="rgba(255,255,255,.15)" stroke-width="1"/>
                  ${ticks.map(t => `<line x1="${t * 9.6}" y1="20" x2="${t * 9.6}" y2="4" stroke="${pp.col}" stroke-width="2.5"/><text x="${t * 9.6}" y="13" dx="3" fill="#cbd5e1" font-size="7.5" font-family="monospace">${t}</text>`).join('')}
                </svg>
              </div>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!cleared ? `<button class="btn-primary" data-act="r68_openSulfurKeypad">🔐 ${L('Set Scrubber Timer (s)', '输入同步清雾秒数')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 31. inspectKeyHousing
    if (ov === 'inspectKeyHousing') {
      const forged = has('r68_seismic_built');
      const ready = (state.selected === 'keyHousing' && state.inv.includes('overrideChip')) || (state.selected === 'overrideChip' && state.inv.includes('keyHousing'));
      return combineBox(
        '🔐 Programmed Seismic Override Key Assembly', '🔐 火山防震越权钥匙芯片组装',
        'r68_combineSeismic', forged ? 'prop_seismic_key' : 'prop_key_housing', forged, ready,
        'SEISMIC OVERRIDE CHIP SEATED IN CERAMIC HOUSING!', '防震越权芯片已稳固嵌入耐热陶瓷钥匙壳绝缘槽！',
        'Empty insulated ceramic key housing — needs Seismic Override Chip', '耐热陶瓷钥匙壳芯片槽空着——缺少防震越权芯片',
        '✋ Ready — tap the ceramic housing above to seat the Override Chip!', '✋ 齐备 — 点击上方陶瓷壳装入「防震越权芯片」！',
        'Pick Seismic Override Chip from your right toolbox first, then tap above.', '请先在右侧工具箱选中「防震越权芯片」，再点击上方陶瓷壳组装。'
      );
    }

    return null;
  }

  function selectCombine(ctx, id) {
    const { state, sfx, say, L } = ctx;
    const pairs = [
      ['sabreBlade', 'brassHilt', 'inspectSabreBlade', 'Inspecting Engraved Sabre Blade — tap directly with Napoleon Brass Hilt to assemble!', '放大雕花香槟军刀刃——点击装上拿破仑黄铜刀柄护手！'],
      ['brassCroupierRake', 'mahoganyShaft', 'inspectRakeHead', 'Inspecting Brass Rake Head — tap directly with Mahogany Shaft to screw together!', '放大黄铜筹码耙头——点击旋接螺纹红木耙柄！'],
      ['brassCrankShaft', 'brassCrankWheel', 'inspectPulleyShaft', 'Inspecting Pulley Shaft — tap directly with Brass Pulley Wheel to mount!', '放大传菜梯滑轮方轴——点击装上黄铜辐条手轮！'],
      ['hinokiWedge', 'kumikoPin', 'inspectJoinerySpline', 'Inspecting Dovetail Spline — tap directly with Cedar Dowel Pin to interlock!', '放大燕尾榫木契——点击插入雕花桧木定位销！'],
      ['smudgedCrystal', 'graphiteBrush', 'inspectWatchCrystal', 'Inspecting Smudged Sapphire Crystal — tap directly with Graphite Lift Kit to dust & lift!', '放大留有指纹蓝宝石表镜——点击用石墨粉刷拓印提取！'],
      ['brassProtractorPin', 'hingeTorqueBow', 'inspectHingePin', 'Inspecting Hinge Locking Pin — tap directly with Brass Key Handle to forge!', '放大试衣镜铰链定角销——点击拼装雕花黄铜铰链匙柄！'],
      ['lanceBarrel', 'cryoCell', 'inspectLanceBarrel', 'Inspecting De-Icer Lance Barrel — tap directly with Lithium Cryo-Cell to energize!', '放大除冰热枪枪管——点击装入低温锂电池芯！'],
      ['wheelRim', 'driveHub', 'inspectWheelRim', 'Inspecting Cast-Iron Wheel Rim — tap directly with Hex Drive Hub to bolt!', '放大铸铁阀轮外环——点击栓入六角驱动轮毂！'],
      ['brakeBar', 'ratchetPawl', 'inspectBrakeBar', 'Inspecting Oak Brake Lever — tap directly with Iron Ratchet Pawl to pin!', '放大橡木制动杠杆——点击销接锻铁棘轮棘爪！'],
      ['keyHousing', 'overrideChip', 'inspectKeyHousing', 'Inspecting Ceramic Key Housing — tap directly with Seismic Override Chip to program!', '放大耐热陶瓷钥匙壳——点击嵌入防震越权芯片！']
    ];
    for (const [a, b, ov, en, zh] of pairs) {
      if (((state.selected === a && id === b) || (state.selected === b && id === a)) && state.overlay !== ov) {
        state.overlay = ov; sfx.zoom();
        say(L(en, zh));
        return true;
      }
    }
    return false;
  }

  function inspectItem(state, id) {
    const map = {
      sabreBlade: 'inspectSabreBlade', brassHilt: 'inspectSabreBlade',
      brassCroupierRake: 'inspectRakeHead', mahoganyShaft: 'inspectRakeHead',
      brassCrankShaft: 'inspectPulleyShaft', brassCrankWheel: 'inspectPulleyShaft',
      hinokiWedge: 'inspectJoinerySpline', kumikoPin: 'inspectJoinerySpline',
      smudgedCrystal: 'inspectWatchCrystal', graphiteBrush: 'inspectWatchCrystal',
      brassProtractorPin: 'inspectHingePin', hingeTorqueBow: 'inspectHingePin',
      lanceBarrel: 'inspectLanceBarrel', cryoCell: 'inspectLanceBarrel',
      wheelRim: 'inspectWheelRim', driveHub: 'inspectWheelRim',
      brakeBar: 'inspectBrakeBar', ratchetPawl: 'inspectBrakeBar',
      keyHousing: 'inspectKeyHousing', overrideChip: 'inspectKeyHousing'
    };
    if (map[id]) { state.overlay = map[id]; return true; }
    return false;
  }

  function evaluateKeypad(ctx, id) {
    const { state, say, L } = ctx;
    if (id === 'r59_casket') {
      state.flags.add('r59_casket_open');
      say(L('0409 accepted (April 9, 2020 — leap-year February accounted for)! Oak vintage casket opens revealing the Napoleon Brass Sabre Hilt!', '0409 校验通过（2020 闰年 4 月 9 日除渣）！橡木珍藏匣弹开，露出拿破仑黄铜刀柄护手！'), true);
      return true;
    }
    if (id === 'r60_top_dial') {
      state.flags.add('r60_top_unlocked');
      say(L('4935 accepted (Ivory 16+33=49 · Gold 7+28=35)! Mahogany chip-tray retracts (wide view updated), exposing the inner 4-digit poker safe!', '4935 正确（象牙球对侧 49 · 金球对侧 35）！红木筹码盘滑开（全景同步更新），露出内层四位保险箱！'), true);
      return true;
    }
    if (id === 'r60_inner_safe') {
      state.flags.add('r60_safe_open');
      say(L('4926 verified (#4 K-Full > #9 10-Full > #2 K-K-Q-Q-10 > #6 K-K-10-10-A)! Inner safe opens revealing the Salon Prive Gilded Key!', '4926 牌力排序精准（#4 K葫芦 > #9 10葫芦 > #2 KKQQ10 > #6 KK1010A）！保险箱打开，露出贵宾沙龙鎏金钥匙！'), true);
      return true;
    }
    if (id === 'r61_dumbwaiter') {
      state.flags.add('r61_dial_open');
      say(L('0853 verified (Peak Jul 08 · Max 5 Guests · 3 Nights ≥ 4)! Brass lock frees the dumbwaiter arbor — seat your Dumbwaiter Hoist Crank!', '0853 校验无误（7月08日独峰 5 人、≥4 人共 3 夜）！锁盘解除，现在可套上「传菜梯升降摇柄」！'), true);
      return true;
    }
    if (id === 'r62_hearth') {
      state.flags.add('r62_hearth_open');
      say(L('3875 accepted (Spring #3 → Winter #8 → Summer #7 → Autumn #5)! Clay donabe hearth drawer slides open revealing the Dovetail Joinery Spline!', '3875 怀石上菜窑号精准（春#3→冬#8→夏#7→秋#5）！陶土灶台暗屉打开，露出燕尾榫木契！'), true);
      return true;
    }
    if (id === 'r63_case') {
      state.flags.add('r63_code_open');
      say(L('6845 accepted (Calibre 63 functional rubies: 6 · 8 · 4 · 5)! Optical fingerprint scanner energized — press the Lifted Print Film flush!', '6845 校验通过（63型机芯功能红宝石 6·8·4·5）！光学指纹仪通电就绪——贴上制表大师指纹拓膜！'), true);
      return true;
    }
    if (id === 'r64_swatches') {
      state.flags.add('r64_swatches_open');
      say(L('6924 accepted (Super 120s #6 → 140s #9 → 160s #2 → 180s #4)! Walnut wool-swatch cabinet opens revealing the Engraved Brass Key Handle!', '6924 支数排序精准（120s #6→140s #9→160s #2→180s #4）！胡桃木面料样本柜弹开，露出雕花黄铜铰链匙柄！'), true);
      return true;
    }
    if (id === 'r64_pedestal') {
      state.flags.add('r64_pedestal_open');
      say(L('2956 verified (1×:5→2, 2×:9→9, 1×:2→5, 2×:6→6)! Velvet fitting pedestal opens revealing the Savile Row Toggle Latch Key!', '2956 反射翻转密码无误（1×:5→2、2×:9→9、1×:2→5、2×:6→6）！天鹅绒试衣台弹开，露出萨维尔暗门衣钩钥匙！'), true);
      return true;
    }
    if (id === 'r65_locker') {
      state.flags.add('r65_locker_open');
      say(L('0536 CE verified (1986 − [300+550+600] = 536 CE volcanic winter)! Cryo-archive locker clicks open revealing the Lithium Cryo-Cell!', '公元 0536 年定年精准（1986−1450=536）！低温档案柜弹开，露出低温锂电池芯！'), true);
      return true;
    }
    if (id === 'r66_telemetry') {
      state.flags.add('r66_telemetry_open');
      say(L('1036 bar verified (270 bar/km × 0.90 km + 793 bar)! Armored borehole telemetry drawer opens revealing the Hex Drive Hub!', '1036 bar 压力外推精准（270 bar/km）！装甲遥测抽屉弹开，露出六角驱动轮毂！'), true);
      return true;
    }
    if (id === 'r68_sulfur') {
      state.flags.add('r68_sulfur_cleared');
      say(L('138 s triple-surge purge verified (3 mod 5 · 5 mod 7 · 2 mod 4)! Yellow sulfur haze scrubbed clean (wide view updated), unlocking Ceramic Key Housing!', '138 秒三路同余清雾精准触发！地堡硫磺黄雾彻底消散（全景同步更新），耐热陶瓷钥匙壳已解锁！'), true);
      return true;
    }
    return false;
  }

  function handleAction(ctx, act) {
    const { state, has, sfx, say, L, addItem, removeItem, openNote, openKeypad, performPropTurn, markEscaped, triggerEscape, render } = ctx;
    const doneRender = () => (typeof render === 'function' ? render() : true);
    const finishRoom = () => {
      if (typeof markEscaped === 'function') markEscaped();
      else if (typeof triggerEscape === 'function') triggerEscape();
    };

    // === ROOM 59: Les Crayeres Champagne Vault ===
    if (act === 'r59_readRemuageNote') return openNote(
      ['Barrel Remuage Riddling Schedule', '品酒木桶香槟转瓶日程卡'],
      ['LES CRAYERES 59 · REMUAGE', '59 室 · 兰斯白垩岩转瓶规范'],
      [
        'Starting chalk punt mark at 12 o\'clock (0°), rotated CLOCKWISE:\n\n• Row A (1988): starts 30° pitch, +15°/wk for 3 wks; rotated 1/8 turn (45°)/day for 6 days\n• Row B (1990): starts 25° pitch, +10°/wk for 4 wks; rotated 1/4 turn (90°)/day for 5 days\n• Row C (1996): starts 20° pitch, +15°/wk for 4 wks; rotated 1/8 turn (45°)/day for 4 days\n• Row D (2002): starts 15° pitch, +10°/wk for 3 wks; rotated 1/4 turn (90°)/day for 4 days\n\nAlign all 4 rows on the oak pupitre rack to trip the counterweight and expose the chilled Reserve Magnum!',
        '各排香槟瓶底白垩记号均起始于 12 点钟（0°），按顺时针旋转：\n\n• A 排（1988）：初角 30°，每周 +15° 共 3 周；每日顺转 1/8 圈（45°）共 6 天\n• B 排（1990）：初角 25°，每周 +10° 共 4 周；每日顺转 1/4 圈（90°）共 5 天\n• C 排（1996）：初角 20°，每周 +15° 共 4 周；每日顺转 1/8 圈（45°）共 4 天\n• D 排（2002）：初角 15°，每周 +10° 共 3 周；每日顺转 1/4 圈（90°）共 4 天\n\n在橡木人字转瓶架上校准全部四排，触发配重露出陈年大瓶香槟！'
      ]
    );
    if (act === 'r59_takeBlade') { state.flags.add('r59_blade_taken'); addItem('sabreBlade'); return doneRender(); }
    if (act === 'r59_openChalkLedger') { state.overlay = 'r59ChalkLedger'; sfx.zoom(); return doneRender(); }
    if (act === 'r59_openCasketKeypad') return openKeypad('r59_casket', '0409', 4, ['Oak Vintage Casket Lock', '橡木珍藏匣四位密码锁'], ['Enter exact Disgorgement Date (MMDD) for Jan 25, 2016 + 4 yrs + 75 days.', '输入 2016 年 1 月 25 日起经 4 年加 75 天后的除渣月日（MMDD）。'], ['M1', 'M2', 'D1', 'D2']);
    if (act === 'r59_takeHilt') { state.flags.add('r59_hilt_taken'); addItem('brassHilt'); return doneRender(); }
    if (act === 'r59_readEmptyCasket') { say(L('The oak vintage casket is empty — you already retrieved the Napoleon Brass Sabre Hilt.', '橡木珍藏匣已空，你已经取出拿破仑黄铜刀柄护手。')); return doneRender(); }
    if (act === 'r59_combineSabre') {
      if (has('r59_sabre_built')) { say(L('Ceremonial Champagne Sabre is already assembled!', '仪式香槟军刀已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'sabreBlade' && state.inv.includes('brassHilt')) || (state.selected === 'brassHilt' && state.inv.includes('sabreBlade'));
      if (ok) {
        removeItem('sabreBlade'); removeItem('brassHilt'); state.flags.add('r59_sabre_built');
        if (!state.inv.includes('champagneSabre')) state.inv.push('champagneSabre');
        state.overlay = null; sfx.unlock();
        say(L('Locked Napoleon Brass Hilt onto the Engraved Sabre Blade — Ceremonial Champagne Sabre added to toolbox!', '拿破仑黄铜刀柄锁入香槟军刀刃——「仪式香槟军刀」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Sabre Blade & Napoleon Brass Hilt, hold one in toolbox, and tap above!', '请集齐「雕花香槟军刀刃」与「拿破仑黄铜刀柄」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r59_openPupitreRack') { state.overlay = 'r59PupitreRack'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r59Pitch:')) {
      if (has('r59_pupitre_aligned')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      state.r59Pitch[i] = Math.max(15, Math.min(85, state.r59Pitch[i] + d));
      sfx.screw(); return doneRender();
    }
    if (act.startsWith('r59Punt:')) {
      if (has('r59_pupitre_aligned')) return doneRender();
      const i = Number(act.split(':')[1]);
      const nxt = { 12: 3, 3: 6, 6: 9, 9: 12 };
      state.r59Punt[i] = nxt[state.r59Punt[i]] || 12;
      sfx.keybeep(i + 2); return doneRender();
    }
    if (act === 'r59_commitPupitre') {
      if (has('r59_pupitre_aligned')) return doneRender();
      const pOk = state.r59Pitch.join(',') === '75,65,80,45';
      const uOk = state.r59Punt.join(',') === '9,3,6,12';
      if (pOk && uOk) {
        state.flags.add('r59_pupitre_aligned'); state.overlay = null; sfx.unlock();
        say(L('All 4 pupitre rows aligned sur pointe! Hidden oak counterweight swings open (wide view updated), exposing the chilled Reserve Magnum!', '四排香槟转瓶角度与瓶底钟点全部精准！隐藏橡木暗格弹开（全景同步更新），露出冰镇陈年大瓶香槟！'), true);
      } else {
        sfx.locked(); say(L('Rack counterweight refuses to trip! Double-check each row\'s cumulative pitch (°) and clockwise punt clock (12/3/6/9h).', '转瓶架配重未触发！请核对每排累计倾角（°）与顺时针瓶底钟点（12/3/6/9 点）。'));
      }
      return doneRender();
    }
    if (act === 'r59_alignSabre') {
      if (state.selected === 'champagneSabre') {
        removeItem('champagneSabre'); state.flags.add('r59_sabre_aligned'); sfx.keyInsert();
        say(L('Aligned the dull spine of the Ceremonial Champagne Sabre flush along the chilled Magnum glass seam! Tap again to shear the lip.', '仪式香槟军刀刀背已贴紧大瓶香槟玻璃接缝！再点一次利落削瓶！'), true);
      } else if (state.selected === 'sabreBlade' || state.selected === 'brassHilt') {
        sfx.locked(); say(L('Incomplete sabre! Tap 🔍 on Sabre Blade in toolbox and lock on the Napoleon Brass Hilt first.', '香槟军刀尚未拼装！先点道具栏「雕花香槟军刀刃」🔍 装上拿破仑黄铜刀柄！'));
      } else {
        sfx.locked(); say(L('A wax-sealed Reserve Magnum rests in the opened pupitre recess — assemble & bring the Ceremonial Champagne Sabre!', '转瓶架暗格中竖着一瓶封蜡大瓶香槟——请先组装并选中「仪式香槟军刀」削瓶！'));
      }
      return doneRender();
    }
    if (act === 'r59_shearMagnum') return performPropTurn('r59_sabre_in', () => {
      state.flags.add('r59_magnum_sabred'); sfx.unlock();
      say(L('Crisp Reims sabrage! The glass collar sheared cleanly off, revealing a Wrought-Iron Cellar Key inside the hollow neck cavity!', '干脆利落的兰斯军刀削瓶！瓶口齐声飞落，瓶颈暗腔内露出一把锻铁地窖门钥匙！'), true);
    });
    if (act === 'r59_takeCellarKey') { state.flags.add('r59_key_taken'); addItem('cellarGateKey'); return doneRender(); }
    if (act === 'r59_insertKey') {
      if (state.selected === 'cellarGateKey') {
        removeItem('cellarGateKey'); state.flags.add('r59_door_key_in'); sfx.keyInsert();
        say(L('Inserted Wrought-Iron Cellar Key into the antique padlock! Tap again to unclasp and swing open the Reims gate.', '锻铁地窖门钥匙已插入古董铁锁！再点一次开锁走出酒窖。'), true);
      } else {
        sfx.locked(); say(L('Wrought-iron chalk cellar gate is padlocked — retrieve & select Cellar Gate Key first!', '白垩岩酒窖锻铁大门挂锁锁死——请先取得并选中「锻铁地窖门钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r59_turnKey') return performPropTurn('r59_dkey_in', () => {
      state.flags.add('r59_door_open'); sfx.doorOpen();
      say(L('Unclasped the wrought-iron padlock and ascended out of Les Crayeres into sunlit Reims — Room 59 escaped!', '打开古董铁锁推开锻铁大门，重见兰斯阳光酒庄——第 59 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 60: Salon Prive Monte Carlo ===
    if (act === 'r60_openHouseRules') { state.overlay = 'r60HouseRules'; sfx.zoom(); return doneRender(); }
    if (act === 'r60_takeRakeHead') { state.flags.add('r60_rake_taken'); addItem('brassCroupierRake'); return doneRender(); }
    if (act === 'r60_openRouletteWheel') { state.overlay = 'r60RouletteWheel'; sfx.zoom(); return doneRender(); }
    if (act === 'r60_takeShaft') { state.flags.add('r60_shaft_taken'); addItem('mahoganyShaft'); return doneRender(); }
    if (act === 'r60_combineRake') {
      if (has('r60_rake_built')) { say(L('Full-Length Croupier Rake is already assembled!', '荷官长柄筹码耙已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'brassCroupierRake' && state.inv.includes('mahoganyShaft')) || (state.selected === 'mahoganyShaft' && state.inv.includes('brassCroupierRake'));
      if (ok) {
        removeItem('brassCroupierRake'); removeItem('mahoganyShaft'); state.flags.add('r60_rake_built');
        if (!state.inv.includes('croupierRake')) state.inv.push('croupierRake');
        state.overlay = null; sfx.unlock();
        say(L('Screwed Threaded Mahogany Shaft into the Brass Rake Head — Full-Length Croupier Rake added to toolbox!', '螺纹红木耙柄旋入黄铜筹码耙头——「荷官长柄筹码耙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Brass Rake Head & Mahogany Shaft, hold one in toolbox, and tap above!', '请集齐「黄铜筹码耙头」与「螺纹红木耙柄」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r60_hookShroud') {
      if (state.selected === 'croupierRake') {
        removeItem('croupierRake'); state.flags.add('r60_rake_hooked'); sfx.keyInsert();
        say(L('Extended Full-Length Croupier Rake across the baize and hooked the velvet shroud ring! Tap again to draw it aside.', '荷官长柄筹码耙已伸过台呢勾住天鹅绒盖布铜环！再点一次拉开盖布。'), true);
      } else if (state.selected === 'brassCroupierRake' || state.selected === 'mahoganyShaft') {
        sfx.locked(); say(L('Too short to reach the velvet shroud! Tap 🔍 on Brass Rake Head and screw on the Mahogany Shaft first.', '长度不够伸到牌桌中央！先点道具栏「黄铜筹码耙头」🔍 旋接螺纹红木耙柄！'));
      } else {
        sfx.locked(); say(L('The Texas Hold\'em pot is shrouded out of reach beyond the rail — assemble & bring the Full-Length Croupier Rake!', '德州扑克台中央被加权天鹅绒盖布遮住，单手够不到——请组装「荷官长柄筹码耙」！'));
      }
      return doneRender();
    }
    if (act === 'r60_pullShroud') return performPropTurn('r60_rake_in', () => {
      state.flags.add('r60_poker_revealed'); state.overlay = 'r60PokerTable'; sfx.fabric();
      say(L('Pulled the weighted velvet shroud aside — full 5-card double-paired board and all 4 VIP seats\' hole cards revealed!', '拉开了天鹅绒盖布——五张双公对公共牌与四位贵宾手牌一览无遗！'), true);
    });
    if (act === 'r60_openPokerTable') { state.overlay = 'r60PokerTable'; sfx.zoom(); return doneRender(); }
    if (act === 'r60_openTopDial') return openKeypad('r60_top_dial', '4935', 4, ['Croupier Chip-Tray Top Dial', '荷官筹码盘顶层密码锁'], ['Enter [Ivory Ball Opposite Pair Sum][Gold Ball Opposite Pair Sum] on the 37-pocket wheel.', '输入 37 格欧式轮盘 [象牙球对侧两格之和][金球对侧两格之和]。'], ['I1', 'I2', 'G1', 'G2']);
    if (act === 'r60_openInnerSafe') return openKeypad('r60_inner_safe', '4926', 4, ['Recessed Poker Inner Safe', '筹码台内层扑克保险箱'], ['Rank the 4 VIP Seat Numbers from 1st (strongest 5-card Hold\'em hand) down to 4th.', '按最佳五张德州扑克牌力从第 1 名到第 4 名输入四位席位号。'], ['1st', '2nd', '3rd', '4th']);
    if (act === 'r60_takeMonteCarloKey') { state.flags.add('r60_key_taken'); addItem('monteCarloKey'); return doneRender(); }
    if (act === 'r60_readEmptyPodium') { say(L('The croupier chip-tray safe is empty — you already retrieved the Salon Prive Gilded Key.', '荷官筹码台保险箱已空，你已经取出贵宾沙龙鎏金钥匙。')); return doneRender(); }
    if (act === 'r60_insertKey') {
      if (state.selected === 'monteCarloKey') {
        removeItem('monteCarloKey'); state.flags.add('r60_door_key_in'); sfx.keyInsert();
        say(L('Inserted Salon Prive Gilded Key into the bronze French lock! Tap again to unbolt the gilded double doors.', '贵宾沙龙鎏金钥匙已插入法式青铜门锁！再点一次旋开逃脱。'), true);
      } else {
        sfx.locked(); say(L('Gilded Monte Carlo double doors are bolted — crack both podium safes & select Salon Prive Key first!', '蒙特卡洛鎏金双开门反锁了——请先开启筹码台双层保险箱并选中「贵宾沙龙鎏金钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r60_turnKey') return performPropTurn('r60_dkey_in', () => {
      state.flags.add('r60_door_open'); sfx.doorOpen();
      say(L('Unbolted the gilded double doors onto the moonlit Monte Carlo seaside terrace — Room 60 escaped!', '旋开鎏金双开门步出月色下的蒙特卡洛海滨露台——第 60 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 61: The Grand Concierge Desk ===
    if (act === 'r61_openGuestLedger') { state.overlay = 'r61GuestLedger'; sfx.zoom(); return doneRender(); }
    if (act === 'r61_takeShaft') { state.flags.add('r61_shaft_taken'); addItem('brassCrankShaft'); return doneRender(); }
    if (act === 'r61_openPigeonhole') { state.overlay = 'r61PigeonholeRack'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r61Floor:')) {
      if (has('r61_pigeonhole_open')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      let fl = Math.floor(state.r61KeySlots[i] / 100), un = state.r61KeySlots[i] % 100;
      fl = ((fl - 1 + d) % 6 + 6) % 6 + 1;
      state.r61KeySlots[i] = fl * 100 + un;
      sfx.screw(); return doneRender();
    }
    if (act.startsWith('r61Unit:')) {
      if (has('r61_pigeonhole_open')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      let fl = Math.floor(state.r61KeySlots[i] / 100), un = state.r61KeySlots[i] % 100;
      un = ((un - 1 + d) % 9 + 9) % 9 + 1;
      state.r61KeySlots[i] = fl * 100 + un;
      sfx.keybeep(un); return doneRender();
    }
    if (act === 'r61_commitKeys') {
      if (has('r61_pigeonhole_open')) return doneRender();
      if (state.r61KeySlots.join(',') === '309,208,603,401') {
        state.flags.add('r61_pigeonhole_open'); state.overlay = null; sfx.unlock();
        say(L('Keys A:309 · B:208 · C:603 · D:401 closed the rack circuit! WHOOSH — a brass canister just arrived in the pneumatic dispatch tube!', '四把贵宾钥匙 A:309·B:208·C:603·D:401 闭合电路！嗖的一声——黄铜气动传信筒送达了一枚胶囊！'), true);
      } else {
        sfx.locked(); say(L('Rack circuit stays open! Check Floor=(N mod 6)+1 and Unit=(N mod 9)+1 for N = 152, 205, 317, 423.', '信箱电路未接通！请核对 N = 152、205、317、423 对应的 Floor=(N mod 6)+1 与 Unit=(N mod 9)+1。'));
      }
      return doneRender();
    }
    if (act === 'r61_readEmptyTube') { sfx.locked(); say(L('The brass pneumatic tube cradle is empty — route all 4 VIP keys on the 6×9 pigeonhole rack to trigger dispatch!', '黄铜气动传信筒空着——先在 6×9 钥匙信箱架正确挂好四把贵宾钥匙触发派送！')); return doneRender(); }
    if (act === 'r61_readDispatchSlip') return openNote(
      ['Pneumatic Tube Dispatch Slip', '气动传信筒内部调度纸条'],
      ['GRAND HOTEL 61 · DUMBWAITER CODE', '61 室 · 传菜升降井四位密码规则'],
      [
        'Penthouse Wing July Occupancy Lock (Half-open Hotel Night Rule: stay S–E occupies nights S .. E−1):\n\nDumbwaiter 4-Digit Code:\n• Digits 1–2: Unique Peak Night Day in July (2 digits, e.g. 08)\n• Digit 3: Maximum Simultaneous Guests on that peak night\n• Digit 4: Total July Nights with ≥ 4 Simultaneous Guests\n\nSweep the 6 stays in the Leather Concierge Ledger!',
        '顶层套房七月入住占用密码（酒店过夜规则：入住 S 日至退房 E 日占用第 S 至 E−1 夜）：\n\n传菜升降井 4 位密码：\n• 第 1–2 位：七月唯一峰值夜日期（2 位数，如 08）\n• 第 3 位：该峰值夜同时入住的最大宾客数\n• 第 4 位：同时入住人数 ≥ 4 人的总夜数\n\n请对照礼宾台真皮登记簿的 6 组入住区间核算！'
      ]
    );
    if (act === 'r61_takeWheel') { state.flags.add('r61_wheel_taken'); addItem('brassCrankWheel'); return doneRender(); }
    if (act === 'r61_combineCrank') {
      if (has('r61_crank_built')) { say(L('Dumbwaiter Hoist Crank is already assembled!', '传菜梯升降摇柄已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'brassCrankShaft' && state.inv.includes('brassCrankWheel')) || (state.selected === 'brassCrankWheel' && state.inv.includes('brassCrankShaft'));
      if (ok) {
        removeItem('brassCrankShaft'); removeItem('brassCrankWheel'); state.flags.add('r61_crank_built');
        if (!state.inv.includes('dumbwaiterCrank')) state.inv.push('dumbwaiterCrank');
        state.overlay = null; sfx.unlock();
        say(L('Keyed Spoked Brass Pulley Wheel onto the Square Shaft — Dumbwaiter Hoist Crank added to toolbox!', '黄铜辐条手轮装上传菜梯滑轮方轴——「传菜梯升降摇柄」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Pulley Shaft & Brass Pulley Wheel, hold one in toolbox, and tap above!', '请集齐「传菜梯滑轮方轴」与「黄铜辐条手轮」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r61_openDumbwaiterKeypad') return openKeypad('r61_dumbwaiter', '0853', 4, ['Oak Service Dumbwaiter Lock', '橡木传菜升降井四位密码锁'], ['Enter [Unique Peak Night 2d][Max Simultaneous Guests][Nights with ≥4 Guests].', '输入 [唯一峰值夜2位][最大同时入住数][≥4人总夜数]。'], ['P1', 'P2', 'Max', '4+']);
    if (act === 'r61_seatCrank') {
      if (state.selected === 'dumbwaiterCrank') {
        removeItem('dumbwaiterCrank'); state.flags.add('r61_crank_in'); sfx.keyInsert();
        say(L('Seated Dumbwaiter Hoist Crank onto the square brass arbor! Tap again to wind the oak shutter open.', '传菜梯升降摇柄已套上传菜井方轴！再点一次摇升橡木挡板。'), true);
      } else if (state.selected === 'brassCrankShaft' || state.selected === 'brassCrankWheel') {
        sfx.locked(); say(L('Incomplete hoist crank! Tap 🔍 on Pulley Shaft in toolbox and mount Brass Pulley Wheel first.', '升降摇柄尚未拼装！先点道具栏「传菜梯滑轮方轴」🔍 装上黄铜辐条手轮！'));
      } else {
        sfx.locked(); say(L('Dial 0853 unlocked the brake, but the square arbor is bare — assemble & seat Dumbwaiter Hoist Crank!', '0853 已解除锁止，但传菜井方轴缺少摇柄——请组装并选中「传菜梯升降摇柄」！'));
      }
      return doneRender();
    }
    if (act === 'r61_windCrank') return performPropTurn('r61_crank_prop', () => {
      state.flags.add('r61_dumbwaiter_open'); sfx.unlock();
      say(L('Wound the oak dumbwaiter shutter high (wide view updated)! Inside the lit brass cab gleams the Grand Lobby Master Key!', '摇升了橡木传菜井挡板（全景同步更新）！灯光明亮的黄铜轿厢内放着大堂黄铜总钥匙！'), true);
    });
    if (act === 'r61_takeLobbyKey') { state.flags.add('r61_key_taken'); addItem('lobbyMasterKey'); return doneRender(); }
    if (act === 'r61_readEmptyDumbwaiter') { say(L('The brass dumbwaiter cab is empty — you already retrieved the Grand Lobby Master Key.', '传菜梯轿厢已空，你已经取出大堂黄铜总钥匙。')); return doneRender(); }
    if (act === 'r61_insertKey') {
      if (state.selected === 'lobbyMasterKey') {
        removeItem('lobbyMasterKey'); state.flags.add('r61_door_key_in'); sfx.keyInsert();
        say(L('Inserted Grand Lobby Master Key into the gilded mortise lock! Tap again to unbolt the lobby grill.', '大堂黄铜总钥匙已插入鎏金门锁！再点一次开启大堂大门。'), true);
      } else {
        sfx.locked(); say(L('Brass-grilled lobby exit door is locked — hoist the dumbwaiter & select Lobby Master Key first!', '黄铜格栅大堂门反锁了——请先升起传菜梯取得并选中「大堂黄铜总钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r61_turnKey') return performPropTurn('r61_dkey_in', () => {
      state.flags.add('r61_door_open'); sfx.doorOpen();
      say(L('Unbolted the brass grill and stepped out into the 1928 Grand Hotel atrium — Room 61 escaped!', '打开黄铜格栅大门步出 1928 传奇大酒店中庭——第 61 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 62: The Hinoki Kaiseki Kitchen ===
    if (act === 'r62_readCourseCard') return openNote(
      ['Kyoto Kaiseki Course-Order Card', '京都米其林怀石料理上菜序菜单'],
      ['KITCHEN 62 · SHUN LOGIC', '62 室 · 四季旬味与器皿序'],
      [
        'Official 4-Course Kaiseki Progression:\n1st Course — Sakizuke (Appetizer)\n2nd Course — Wanmono (Lidded Soup)\n3rd Course — Yakimono (Grilled Fish)\n4th Course — Gohan (Seasonal Rice)\n\nCross-reference the 8 seasonal clues on the Tokonoma calligraphy scroll to map each course to its Kiln Vessel Number (#3 Celadon Bowl, #5 Oribe Dish, #7 Bamboo Basket, #8 Lacquer Box), then dial the 4-digit Hearth lock!',
        '京都怀石料理四道正统上菜序：\n第一道 — 先附（Sakizuke）\n第二道 — 椀物（Wanmono）\n第三道 — 烧物（Yakimono）\n第四道 — 御饭（Gohan）\n\n对照床之间挂轴上的八条四季旬味线索，将四道菜依次对应至四大器皿窑号（#3 青瓷碗、#5 织部盘、#7 竹篮、#8 漆盒），输入陶土灶台密码锁！'
      ]
    );
    if (act === 'r62_takePin') { state.flags.add('r62_pin_taken'); addItem('kumikoPin'); return doneRender(); }
    if (act === 'r62_openTokonomaScroll') { state.overlay = 'r62TokonomaScroll'; sfx.zoom(); return doneRender(); }
    if (act === 'r62_openHearthKeypad') return openKeypad('r62_hearth', '3875', 4, ['Clay Donabe Hearth Drawer', '陶土灶台四位器皿密码锁'], ['Enter the 4 Vessel Kiln Numbers in Kaiseki Course Order (1:Sakizuke → 2:Wanmono → 3:Yakimono → 4:Gohan).', '按怀石上菜序（1先附→2椀物→3烧物→4御饭）输入 4 位器皿窑号。'], ['1st', '2nd', '3rd', '4th']);
    if (act === 'r62_takeWedge') { state.flags.add('r62_wedge_taken'); addItem('hinokiWedge'); return doneRender(); }
    if (act === 'r62_readEmptyHearth') { say(L('The clay donabe hearth drawer is empty — you already retrieved the Dovetail Joinery Spline.', '陶土灶台暗屉已空，你已经取出燕尾榫木契。')); return doneRender(); }
    if (act === 'r62_combineKumiko') {
      if (has('r62_kumiko_key_built')) { say(L('Interlocked Cedar Joinery Key is already assembled!', '榫卯组合木钥已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'hinokiWedge' && state.inv.includes('kumikoPin')) || (state.selected === 'kumikoPin' && state.inv.includes('hinokiWedge'));
      if (ok) {
        removeItem('hinokiWedge'); removeItem('kumikoPin'); state.flags.add('r62_kumiko_key_built');
        if (!state.inv.includes('kumikoSlideKey')) state.inv.push('kumikoSlideKey');
        state.overlay = null; sfx.unlock();
        say(L('Pinned Carved Cedar Dowel through the Dovetail Spline — Interlocked Cedar Joinery Key added to toolbox!', '雕花桧木定位销扣入燕尾榫木契——「榫卯组合木钥」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Dovetail Spline & Cedar Dowel Pin, hold one in toolbox, and tap above!', '请集齐「燕尾榫木契」与「雕花桧木定位销」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r62_seatJoineryKey') {
      if (state.selected === 'kumikoSlideKey') {
        removeItem('kumikoSlideKey'); state.flags.add('r62_kumiko_key_in'); sfx.keyInsert();
        say(L('Seated Interlocked Cedar Joinery Key into the side dovetail slot — timber tracks freed! Tap again to slide the 5×5 Kumiko box.', '榫卯组合木钥已插入木盒侧面燕尾槽，滑轨解除卡死！再点一次推开 5×5 组子细工机关。'), true);
      } else if (state.selected === 'hinokiWedge' || state.selected === 'kumikoPin') {
        sfx.locked(); say(L('Loose piece won\'t turn the hidden detent! Tap 🔍 on Dovetail Spline and interlock with Cedar Dowel Pin first.', '单件木料顶不开内部暗卡！先点道具栏「燕尾榫木契」🔍 装入雕花桧木定位销！'));
      } else {
        state.overlay = 'r62KumikoBox'; sfx.zoom();
        say(L('The 5×5 Kumiko box tracks are jammed — assemble & insert the Interlocked Cedar Joinery Key first!', '组子细工木盒滑轨卡死——请先拼装并插入「榫卯组合木钥」！'));
      }
      return doneRender();
    }
    if (act === 'r62_openKumikoFromProp') return performPropTurn('r62_kkey_in', () => { state.overlay = 'r62KumikoBox'; sfx.zoom(); say(L('Joinery detent released! Slide Red Key K all the way out the Row 2 right mortise!', '暗榫已脱卡！将红色水平木钥 K 滑出第 2 行右侧榫口！')); });
    if (act === 'r62_openKumiko') { state.overlay = 'r62KumikoBox'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r62Slide:')) {
      if (!has('r62_kumiko_key_in') || has('r62_kumiko_open')) return doneRender();
      const [, pStr, dStr] = act.split(':');
      const pi = Number(pStr), d = Number(dStr);
      const axes = ['H', 'V', 'H', 'V', 'H', 'V'];
      const [r0, c0] = state.r62KumikoPos[pi];
      const nr = axes[pi] === 'V' ? r0 + d : r0;
      const nc = axes[pi] === 'H' ? c0 + d : c0;
      const cells = axes[pi] === 'H' ? [[nr, nc], [nr, nc + 1]] : [[nr, nc], [nr + 1, nc]];
      const occ = new Set(['0,4']);
      state.r62KumikoPos.forEach(([or, oc], oi) => {
        if (oi === pi) return;
        occ.add(`${or},${oc}`);
        if (axes[oi] === 'H') occ.add(`${or},${oc + 1}`);
        else occ.add(`${or + 1},${oc}`);
      });
      const valid = cells.every(([rr, cc]) => rr >= 0 && rr <= 4 && cc >= 0 && cc <= 4 && !occ.has(`${rr},${cc}`));
      if (!valid) {
        sfx.locked(); say(L('Blocked by another cedar bar or fixed brass boss (0,4)!', '路径被相邻木条或 (0,4) 固定黄铜钉挡住了！'));
        return doneRender();
      }
      state.r62KumikoPos[pi] = [nr, nc];
      sfx.screw();
      if (state.r62KumikoPos[0][0] === 2 && state.r62KumikoPos[0][1] === 3) {
        state.flags.add('r62_kumiko_open'); state.overlay = null; sfx.unlock();
        say(L('Red Key K slid clean out the Row 2 mortise! The Kumiko cedar lid springs open revealing the Brass Noren Partition Key!', '红色木钥 K 顺滑脱出第 2 行榫口！组子细工木盒盖弹开，露出暖帘拉门铜钥！'), true);
      }
      return doneRender();
    }
    if (act === 'r62_resetKumiko') {
      if (has('r62_kumiko_open')) return doneRender();
      state.r62KumikoPos = [[2, 0], [1, 2], [0, 2], [1, 4], [4, 3], [3, 2]];
      sfx.zoom(); say(L('Reset Kumiko 5×5 cedar lattice to initial positions.', '已将 5×5 组子木盒滑块重置到初始位置。'));
      return doneRender();
    }
    if (act === 'r62_takeShojiKey') { state.flags.add('r62_shoji_key_taken'); addItem('shojiLatchKey'); return doneRender(); }
    if (act === 'r62_partNoren') {
      state.flags.add('r62_noren_parted'); sfx.fabric();
      say(L('Parted the indigo-dyed linen noren curtain (wide view updated), exposing the slatted cedar shoji screen & brass flush mortise lock!', '拨开了靛蓝麻布暖帘（全景同步更新），露出桧木格栅拉门与黄铜暗锁！'), true);
      return doneRender();
    }
    if (act === 'r62_insertKey') {
      if (state.selected === 'shojiLatchKey') {
        removeItem('shojiLatchKey'); state.flags.add('r62_door_key_in'); sfx.keyInsert();
        say(L('Inserted Brass Noren Partition Key into the flush cedar mortise! Tap again to turn and slide the shoji screen open.', '暖帘拉门铜钥已插入桧木拉门暗锁！再点一次旋开障子门。'), true);
      } else {
        sfx.locked(); say(L('Slatted cedar shoji screen is flush-latched — solve the Kumiko box & select Noren Partition Key first!', '桧木格栅拉门暗锁紧闭——请先解开组子木盒并选中「暖帘拉门铜钥」！'));
      }
      return doneRender();
    }
    if (act === 'r62_turnKey') return performPropTurn('r62_dkey_in', () => {
      state.flags.add('r62_door_open'); sfx.doorOpen();
      say(L('Turned the brass latch and slid open the hinoki shoji into the golden Kyoto moss garden — Room 62 escaped!', '旋开铜锁推开桧木拉门，步入阳光洒落的京都苔藓石庭——第 62 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 63: Atelier d'Horlogerie Geneve ===
    if (act === 'r63_readObservatoryPlaque') return openNote(
      ['Geneva Observatory Chronometry Plaque', '日内瓦天文台精密万年历校准铭牌'],
      ['ATELIER 63 · 500-DAY GREGORIAN', '63 室 · 500 天跨闰年公历推算'],
      [
        'Grand Complication Perpetual Calendar Specification:\n\nCalibrate all 4 windows [Leap Cam (L/1/2/3) · Month · Date · Weekday] to the EXACT Gregorian calendar date 500 days after:\n\n  Wednesday, February 28, 2024\n\nNotes:\n• Leap Cam: L = Leap Year (366 days, e.g. 2024), 1 = +1 yr, 2 = +2 yr, 3 = +3 yr\n• Remember 2024 has February 29!\n• 500 mod 7 = 3 weekdays forward.',
        '大复杂功能万年历座钟校准规范：\n\n请将四个视窗 [闰年凸轮(L/1/2/3) · 月份 · 日期 · 星期] 精确拨至以下基准日之后恰好 500 天的公历日期：\n\n  2024 年 2 月 28 日（星期三）\n\n提示：\n• 闰年凸轮：L = 闰年（366 天，如 2024）、1 = 闰后第 1 年、2 = 第 2 年、3 = 第 3 年\n• 切记 2024 年 2 月有 29 日！\n• 500 除以 7 余 3，星期顺推 3 天。'
      ]
    );
    if (act === 'r63_takeCrystal') { state.flags.add('r63_crystal_taken'); addItem('smudgedCrystal'); return doneRender(); }
    if (act === 'r63_openCalendar') { state.overlay = 'r63PerpetualCal'; sfx.zoom(); return doneRender(); }
    if (act === 'r63CycleLeap') {
      if (has('r63_calendar_open')) return doneRender();
      state.r63CalLeap = (state.r63CalLeap + 1) % 4;
      sfx.screw(); return doneRender();
    }
    if (act.startsWith('r63Month:')) {
      if (has('r63_calendar_open')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r63CalMonth = ((state.r63CalMonth - 1 + d) % 12 + 12) % 12 + 1;
      sfx.screw(); return doneRender();
    }
    if (act.startsWith('r63Day:')) {
      if (has('r63_calendar_open')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r63CalDay = ((state.r63CalDay - 1 + d) % 31 + 31) % 31 + 1;
      sfx.screw(); return doneRender();
    }
    if (act.startsWith('r63Wday:')) {
      if (has('r63_calendar_open')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r63CalWeekday = ((state.r63CalWeekday + d) % 7 + 7) % 7;
      sfx.screw(); return doneRender();
    }
    if (act === 'r63_commitCalendar') {
      if (has('r63_calendar_open')) return doneRender();
      if (state.r63CalLeap === 1 && state.r63CalMonth === 7 && state.r63CalDay === 12 && state.r63CalWeekday === 6) {
        state.flags.add('r63_calendar_open'); state.overlay = null; sfx.unlock();
        say(L('1 · 07 · 12 · SAT (July 12, 2025) verified! The walnut bezel drawer pops open revealing the Graphite Powder & Lifting Tape Kit!', '1 · 07 · 12 · SAT（2025年7月12日周六）校准精准！万年历胡桃木暗屉弹开，露出石墨粉刷与拓印胶膜！'), true);
      } else {
        sfx.locked(); say(L('Regulator detent won\'t release! Check 307 remaining days in leap-year 2024 + 193 days into 2025 (Cam 1), plus Wed + (500 mod 7).', '万年历锁舌未释放！请核对 2024 闰年余下 307 天与 2025 年（闰轮 1）第 193 天，以及周三 + (500 mod 7)。'));
      }
      return doneRender();
    }
    if (act === 'r63_takeBrush') { state.flags.add('r63_brush_taken'); addItem('graphiteBrush'); return doneRender(); }
    if (act === 'r63_combinePrint') {
      if (has('r63_print_lifted')) { say(L('Master Watchmaker\'s Lifted Print is already prepared!', '制表大师指纹拓膜已经提取完成了！')); return doneRender(); }
      const ok = (state.selected === 'smudgedCrystal' && state.inv.includes('graphiteBrush')) || (state.selected === 'graphiteBrush' && state.inv.includes('smudgedCrystal'));
      if (ok) {
        removeItem('smudgedCrystal'); removeItem('graphiteBrush'); state.flags.add('r63_print_lifted');
        if (!state.inv.includes('liftedPrintFilm')) state.inv.push('liftedPrintFilm');
        state.overlay = null; sfx.unlock();
        say(L('Dusted the sapphire crystal with fine graphite and peeled a crisp silicone print — Lifted Print Film added to toolbox!', '用细石墨粉刷显表镜指纹并完好拓印至透明硅胶膜——「制表大师指纹拓膜」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Smudged Crystal & Graphite Lift Kit, hold one in toolbox, and tap above!', '请集齐「留有指纹蓝宝石表镜」与「石墨粉刷与拓印膜」，选中其一再点击上方提取！'));
      }
      return doneRender();
    }
    if (act === 'r63_openTourbillonScope') { state.overlay = 'r63TourbillonScope'; sfx.zoom(); return doneRender(); }
    if (act === 'r63_openCaseKeypad') return openKeypad('r63_case', '6845', 4, ['Biometric Display Dome Keypad', '防弹玻璃展柜四位机芯密码'], ['Enter Calibre 63 functional ruby jewel counts: [Barrel][Going Train][Escapement][Balance].', '按能量传递序输入 63 型机芯功能红宝石数：[发条盒][轮系][擒纵][摆轮]。'], ['Bar', 'Trn', 'Esc', 'Bal']);
    if (act === 'r63_placePrint') {
      if (state.selected === 'liftedPrintFilm') {
        removeItem('liftedPrintFilm'); state.flags.add('r63_print_placed'); sfx.keyInsert();
        say(L('Pressed Master Watchmaker\'s Lifted Print flush onto the optical biometric scanner! Tap again to verify & elevate the dome.', '制表大师指纹拓膜已严密贴合光学指纹仪！再点一次验证升起玻璃展柜。'), true);
      } else if (state.selected === 'smudgedCrystal' || state.selected === 'graphiteBrush') {
        sfx.locked(); say(L('Scanner rejects curved sapphire glare! Tap 🔍 on Smudged Crystal and lift the print with Graphite Kit first.', '光学仪无法直读反光曲镜！先点道具栏「留有指纹蓝宝石表镜」🔍 用石墨粉刷拓膜！'));
      } else {
        sfx.locked(); say(L('Keypad 6845 accepted — optical biometric scanner now awaits the Master Watchmaker\'s Lifted Print!', '6845 已通过——光学指纹仪正等待贴入「制表大师指纹拓膜」！'));
      }
      return doneRender();
    }
    if (act === 'r63_liftDome') return performPropTurn('r63_print_in', () => {
      state.flags.add('r63_case_open'); sfx.unlock();
      say(L('Optical thumbprint matched! Steel hydraulic pistons elevate the glass dome in warm golden light (wide view updated), exposing the Platinum Vault Key!', '指纹光学匹配成功！液压柱在金色灯光中缓缓升起防弹玻璃罩（全景同步更新），露出铂金金库上链钥匙！'), true);
    });
    if (act === 'r63_takeVaultKey') { state.flags.add('r63_key_taken'); addItem('vaultChronometerKey'); return doneRender(); }
    if (act === 'r63_readEmptyCase') { say(L('The raised glass display pedestal is empty — you already retrieved the Platinum Vault Key.', '升起的玻璃展柜已空，你已经取出铂金金库上链钥匙。')); return doneRender(); }
    if (act === 'r63_insertKey') {
      if (state.selected === 'vaultChronometerKey') {
        removeItem('vaultChronometerKey'); state.flags.add('r63_door_key_in'); sfx.keyInsert();
        say(L('Seated Platinum Vault Winding Key onto the square Geneva vault arbor! Tap again to wind 360° and unbolt.', '铂金金库上链钥匙已套上日内瓦金库门方轴！再点一次旋足 360° 开门。'), true);
      } else {
        sfx.locked(); say(L('Platinum-locked Geneva horology vault door is sealed — elevate the display dome & select Platinum Vault Key first!', '日内瓦高级制表金库门紧锁——请先升起展柜取得并选中「铂金金库上链钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r63_turnKey') return performPropTurn('r63_dkey_in', () => {
      state.flags.add('r63_door_open'); sfx.doorOpen();
      say(L('Wound the platinum key 360°, retracting the Swiss locking lugs onto Rue du Rhone — Room 63 escaped!', '铂金钥匙旋足 360° 收回精密锁舌，步出日内瓦罗纳街金库——第 63 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 64: No. 14 Savile Row ===
    if (act === 'r64_readTailorCard') return openNote(
      ['Savile Row Bespoke Tailor & Optics Cards', '萨维尔街高定面料与三面镜光学卡'],
      ['NO. 14 SAVILE ROW · MAYFAIR', '64 室 · IWTO 支数与反射奇偶规则'],
      [
        '1. IWTO SUPER S WOOL GRADING (Breast-Pocket Card):\n• Super 100s = 18.75 µm; every 0.5 µm FINER increases grade by +10s:\n  Super S = 100 + 20 × (18.75 − microns)\n• Swatch Cabinet Code: arrange Brass Tag Digits from COARSEST to FINEST (Super 120s → 140s → 160s → 180s).\n\n2. THREE-WAY TAILOR MIRROR OPTICS (Silk Lining Note):\n• Two angled mirrors at interior angle α form N = (360° / α) − 1 virtual images. Lock both wings at the unique angle yielding N = 5 reflections.\n• Along the aligned sightline, 1× (odd-bounce) 7-segment chalk digits are horizontally MIRROR-REVERSED (5 ↔ 2), whereas 2× (even-bounce) digits stay un-flipped!',
        '1. IWTO 羊毛支数标准（胸袋礼卡）：\n• Super 100s = 18.75 µm；纤维直径每细 0.5 µm 支数提升 +10s：\n  Super S = 100 + 20 × (18.75 − 微米数)\n• 面料样本柜密码：按由粗到细（Super 120s → 140s → 160s → 180s）排列四组黄铜编号。\n\n2. 三面立镜光学规律（丝绸内衬便签）：\n• 夹角 α 的双镜产生 N = (360° / α) − 1 个虚像。锁定镜翼于恰呈 N = 5 个虚像的角度。\n• 视准线中 1×（奇次反射）的七段划粉数字会左右镜像翻转（5 ↔ 2），2×（偶次反射）保持原数字不变！'
      ]
    );
    if (act === 'r64_takePin') { state.flags.add('r64_pin_taken'); addItem('brassProtractorPin'); return doneRender(); }
    if (act === 'r64_openWoolSwatches') { state.overlay = 'r64WoolSwatches'; sfx.zoom(); return doneRender(); }
    if (act === 'r64_openSwatchesKeypad') return openKeypad('r64_swatches', '6924', 4, ['Walnut Wool-Swatch Cabinet', '胡桃木羊毛样本柜四位密码锁'], ['Order Brass Tag Digits from COARSEST to FINEST: Super 120s → 140s → 160s → 180s.', '按由粗到细顺序（Super 120s → 140s → 160s → 180s）输入四位样本黄铜标号。'], ['120', '140', '160', '180']);
    if (act === 'r64_takeBow') { state.flags.add('r64_bow_taken'); addItem('hingeTorqueBow'); return doneRender(); }
    if (act === 'r64_combineHinge') {
      if (has('r64_hinge_key_built')) { say(L('Calibrated Mirror Hinge Key is already assembled!', '校准试衣镜调角匙已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'brassProtractorPin' && state.inv.includes('hingeTorqueBow')) || (state.selected === 'hingeTorqueBow' && state.inv.includes('brassProtractorPin'));
      if (ok) {
        removeItem('brassProtractorPin'); removeItem('hingeTorqueBow'); state.flags.add('r64_hinge_key_built');
        if (!state.inv.includes('mirrorHingeKey')) state.inv.push('mirrorHingeKey');
        state.overlay = null; sfx.unlock();
        say(L('Forged Mirror Hinge Locking Pin with Engraved Brass Handle — Calibrated Mirror Hinge Key added to toolbox!', '定角销与雕花黄铜匙柄拼装完毕——「校准试衣镜调角匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Hinge Locking Pin & Brass Key Handle, hold one in toolbox, and tap above!', '请集齐「试衣镜铰链定角销」与「雕花黄铜铰链匙柄」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r64_seatMirrorKey') {
      if (state.selected === 'mirrorHingeKey') {
        removeItem('mirrorHingeKey'); state.flags.add('r64_mirror_key_in'); sfx.keyInsert();
        say(L('Seated Calibrated Mirror Hinge Key into the brass protractor lock! Tap again to pivot the triptych wings.', '校准试衣镜调角匙已插入黄铜角度铰链！再点一次调节三面立镜角度。'), true);
      } else if (state.selected === 'brassProtractorPin' || state.selected === 'hingeTorqueBow') {
        sfx.locked(); say(L('Incomplete torque key! Tap 🔍 on Hinge Locking Pin in toolbox and attach Brass Key Handle first.', '调角匙尚未拼装完整！先点道具栏「试衣镜铰链定角销」🔍 装上雕花黄铜匙柄！'));
      } else {
        state.overlay = 'r64TriptychMirror'; sfx.zoom();
        say(L('Three-way mirror brass protractor hinge is locked — assemble & seat the Calibrated Mirror Hinge Key first!', '三面立镜黄铜角度铰链锁死——请先拼装并插入「校准试衣镜调角匙」！'));
      }
      return doneRender();
    }
    if (act === 'r64_openMirrorFromProp') return performPropTurn('r64_hkey_in', () => { state.overlay = 'r64TriptychMirror'; sfx.zoom(); say(L('Hinge unlocked! Swing the mirror wings to yield exactly N = 5 virtual images and lock!', '铰链解锁！将三面镜翼旋至产生正好 N = 5 个虚像的角度并锁定！')); });
    if (act === 'r64_openMirror') { state.overlay = 'r64TriptychMirror'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r64Mirror:')) {
      if (!has('r64_mirror_key_in') || has('r64_mirror_aligned')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r64MirrorAngle = Math.max(30, Math.min(120, state.r64MirrorAngle + d));
      sfx.screw(); return doneRender();
    }
    if (act === 'r64_lockMirror') {
      if (!has('r64_mirror_key_in') || has('r64_mirror_aligned')) return doneRender();
      if (state.r64MirrorAngle === 60) {
        state.flags.add('r64_mirror_aligned'); sfx.unlock();
        say(L('60° locked (N = 360/60 − 1 = 5 reflections)! Central parallax sightline reveals: 1×:5 · 2×:9 · 1×:2 · 2×:6 — apply reflection parity for the pedestal!', '60° 锁定成功（N = 5 个虚像）！视准线显出四位划粉数字：1×:5 · 2×:9 · 1×:2 · 2×:6 —— 按奇偶翻转规则开启试衣台！'), true);
      } else {
        sfx.locked(); say(L('Sightline misaligned! Solve N = (360° / α) − 1 = 5 for exact interior angle α.', '反射视准线未重合！请由 N = (360° / α) − 1 = 5 算出精确夹角 α。'));
      }
      return doneRender();
    }
    if (act === 'r64_openPedestalKeypad') return openKeypad('r64_pedestal', '2956', 4, ['Velvet Fitting Pedestal Lock', '天鹅绒试衣台四位密码锁'], ['Decode the 60° mirror sightline (1× odd bounce flips 5↔2; 2× even stays unchanged).', '解码 60° 视准线四位密码（1×奇次反射 5↔2 翻转，2×偶次保持不变）。'], ['1x', '2x', '1x', '2x']);
    if (act === 'r64_takeWardrobeKey') { state.flags.add('r64_toggle_taken'); addItem('wardrobeToggleKey'); return doneRender(); }
    if (act === 'r64_readEmptyPedestal') { say(L('The velvet fitting pedestal drawer is empty — you already retrieved the Wardrobe Latch Key.', '天鹅绒试衣台暗格已空，你已经取出萨维尔暗门衣钩钥匙。')); return doneRender(); }
    if (act === 'r64_insertKey') {
      if (state.selected === 'wardrobeToggleKey') {
        removeItem('wardrobeToggleKey'); state.flags.add('r64_wardrobe_key_in'); sfx.keyInsert();
        say(L('Inserted Savile Row Toggle Latch Key into the concealed brass coat-hook cylinder! Tap again to depress and pivot the oak wardrobe.', '萨维尔暗门衣钩钥匙已插入暗藏黄铜衣钩锁芯！再点一次下压推开整座橡木衣柜。'), true);
      } else {
        sfx.locked(); say(L('The seamless oak bespoke wardrobe conceals a brass coat-hook cylinder — unlock the 2956 pedestal & bring Wardrobe Latch Key!', '无缝橡木定制衣柜内藏黄铜衣钩暗锁——请开启 2956 试衣台并选中「萨维尔暗门衣钩钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r64_depressHook') return performPropTurn('r64_dkey_in', () => {
      state.flags.add('r64_wardrobe_open'); sfx.doorOpen();
      say(L('Depressed the brass coat-hook — the entire oak Savile Row wardrobe pivots open into the lit Mayfair passage (wide view updated) — Act VII complete, Room 64 escaped!', '下压衣钩转轴，整座橡木定制衣柜悄然旋开露出梅菲尔秘道（全景同步更新）——第 64 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 65: Antarctic Glaciology Ice-Core Lab ===
    if (act === 'r65_readDrillLog') return openNote(
      ['Dome C Stratigraphy & Thermodynamic Plaque', '冰穹 C 冰芯沉积日志与热力学铭牌'],
      ['LAB 65 · DOME C POLAR VAULT', '65 室 · 火山灰定年与熔芯功率'],
      [
        '1. ICE-LAYER STRATIGRAPHY DRILL LOG:\n• Surface Datum = 1986 CE\n• Stratum 1 (0 – 24.0 m): 8 cm/yr accumulation\n• Stratum 2 (24.0 – 51.5 m): 5 cm/yr accumulation\n• Stratum 3 (51.5 – 69.5 m): 3 cm/yr accumulation\n• Clamp the Polarizing Core Loupe on the ice-core trough to verify the target volcanic tephra layer (69.5 m) and compute its 4-digit CE year for the Cryo-Archive Locker!\n\n2. THERMAL CORE-EXTRACTOR PLAQUE:\n• c_ice = 2100 J/(kg·K),  L_f = 334,000 J/kg\n• Required Heater Power: P = (m·c_ice·ΔT + m·L_f) / t\n• Over-wattage trips the polar thermal breaker!',
        '1. 冰层沉积速率钻探日志：\n• 表层基准年份 = 公元 1986 年\n• 第一层（0 – 24.0 m）：8 cm/年\n• 第二层（24.0 – 51.5 m）：5 cm/年\n• 第三层（51.5 – 69.5 m）：3 cm/年\n• 将偏光冰芯显微镜卡上冰芯槽确认目标火山灰深度（69.5 m），推算 4 位公元年份开启低温档案柜！\n\n2. 热能熔芯台热力学铭牌：\n• 冰比热容 c_ice = 2100 J/(kg·K)，熔解潜热 L_f = 334,000 J/kg\n• 所需功率 P = (m·c_ice·ΔT + m·L_f) / t（超功率将跳闸！）'
      ]
    );
    if (act === 'r65_takeLoupe') { state.flags.add('r65_loupe_taken'); addItem('coreLoupe'); return doneRender(); }
    if (act === 'r65_mountLoupe') {
      if (state.selected === 'coreLoupe') {
        removeItem('coreLoupe'); state.flags.add('r65_loupe_mounted'); sfx.keyInsert();
        say(L('Clamped Polarizing Core Loupe onto the acrylic ice-core rail! Tap again to slide the crosshair & read all tephra depths.', '偏光冰芯显微镜已卡装在亚克力冰芯滑轨上！再点一次滑动十字丝精读火山灰深度。'), true);
      } else {
        state.overlay = 'r65CoreTrough'; sfx.zoom();
        say(L('Ice core bands are frosted over — collect & clamp the Polarizing Core Loupe from the bench first!', '冰芯层面雾白模糊——请先从实验台拾取并卡装「偏光冰芯显微镜」！'));
      }
      return doneRender();
    }
    if (act === 'r65_inspectCoreProp') return performPropTurn('r65_loupe_in', () => {
      state.flags.add('r65_core_inspected'); state.overlay = 'r65CoreTrough'; sfx.zoom();
      say(L('Polarized bands crystal clear! Tephra layers at 24.0 m, 51.5 m, and target 69.5 m; ice capsule = 1.5 kg at −20°C (melt in 300 s)!', '偏光视野清晰无比！火山灰层位于 24.0/51.5/69.5 m，冰芯胶囊重 1.5 kg、初温 −20°C（300 秒熔融）！'), true);
    });
    if (act === 'r65_openCoreTrough') { state.overlay = 'r65CoreTrough'; sfx.zoom(); return doneRender(); }
    if (act === 'r65_openLockerKeypad') return openKeypad('r65_locker', '0536', 4, ['Cryo-Archive Locker Keypad', '南极低温档案柜四位年份锁'], ['Enter the 4-digit CE year of the 69.5 m volcanic tephra spike (e.g. 0536).', '输入 69.5 m 火山灰层对应的 4 位公元年份（如 0536）。'], ['Y1', 'Y2', 'Y3', 'Y4']);
    if (act === 'r65_takeCryoCell') { state.flags.add('r65_cell_taken'); addItem('cryoCell'); return doneRender(); }
    if (act === 'r65_readEmptyLocker') { say(L('The 0536 cryo-archive locker is empty — you already retrieved the Lithium Cryo-Cell.', '低温档案柜已空，你已经取出低温锂电池芯。')); return doneRender(); }
    if (act === 'r65_openExtractor') { state.overlay = 'r65ThermalExtractor'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r65Coil:')) {
      if (has('r65_extractor_open')) return doneRender();
      const idx = Number(act.split(':')[1]);
      state.r65Coils[idx] = !state.r65Coils[idx];
      sfx.keybeep(idx + 2); return doneRender();
    }
    if (act === 'r65_commitExtractor') {
      if (has('r65_extractor_open')) return doneRender();
      const watts = [1200, 600, 320, 160, 80];
      const total = watts.reduce((s, w, i) => s + (state.r65Coils[i] ? w : 0), 0);
      if (total === 1880) {
        state.flags.add('r65_extractor_open'); state.overlay = null; sfx.unlock();
        say(L('1880 W exact (1200W + 600W + 80W)! The 1.5 kg ice capsule melts cleanly in 300 s, freeing the De-Icer Lance Barrel!', '1880 W 功率精准（1200W+600W+80W）！1.5 kg 冰芯胶囊在 300 秒内平稳完全融化，露出除冰热枪枪管！'), true);
      } else if (total > 1880) {
        sfx.locked(); say(L(`Over-wattage breaker tripped at ${total} W! Compute exact P = (1.5×2100×20 + 1.5×334000) / 300.`, `${total} W 触发过载保护跳闸！请精确核算 P = (1.5×2100×20 + 1.5×334000) ÷ 300。`));
      } else {
        sfx.locked(); say(L(`Insufficient power (${total} W) — capsule fails to melt within 300 s! Check sensible + latent heat.`, `功率不足（${total} W），300 秒内无法熔尽冰芯胶囊！请同时计入显热与熔解潜热。`));
      }
      return doneRender();
    }
    if (act === 'r65_takeBarrel') { state.flags.add('r65_barrel_taken'); addItem('lanceBarrel'); return doneRender(); }
    if (act === 'r65_combineLance') {
      if (has('r65_lance_built')) { say(L('Powered Thermal Lance is already assembled!', '通电热能除冰枪已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'lanceBarrel' && state.inv.includes('cryoCell')) || (state.selected === 'cryoCell' && state.inv.includes('lanceBarrel'));
      if (ok) {
        removeItem('lanceBarrel'); removeItem('cryoCell'); state.flags.add('r65_lance_built');
        if (!state.inv.includes('thermalLance')) state.inv.push('thermalLance');
        state.overlay = null; sfx.unlock();
        say(L('Locked Lithium Cryo-Cell into the Lance Barrel breech — Powered Thermal Lance added to toolbox!', '低温锂电池芯锁入除冰热枪枪管——「通电热能除冰枪」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH De-Icer Lance Barrel & Lithium Cryo-Cell, hold one in toolbox, and tap above!', '请集齐「除冰热枪枪管」与「低温锂电池芯」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r65_thawDoor') {
      if (state.selected === 'thermalLance') {
        removeItem('thermalLance'); state.flags.add('r65_door_thawed'); sfx.keyInsert();
        say(L('Blasted the frozen bulkhead collar with the Powered Thermal Lance! Crystalline frost melts off (wide view updated) — tap again to spin the dog-wheel open!', '通电热能除冰枪融化了气密舱门厚冰锁环（全景同步更新）！再点一次旋开红色防爆门轮！'), true);
      } else if (state.selected === 'lanceBarrel' || state.selected === 'cryoCell') {
        sfx.locked(); say(L('Unpowered barrel won\'t heat! Tap 🔍 on De-Icer Lance Barrel in toolbox and lock in Lithium Cryo-Cell first.', '未装电池的枪管无法发热！先点道具栏「除冰热枪枪管」🔍 装入低温锂电池芯！'));
      } else {
        sfx.locked(); say(L('Sub-zero polar bulkhead wheel is sealed solid in −35°C frost — assemble & bring Powered Thermal Lance!', '−35°C 厚冰将防爆门锁环冻死了——请组装并选中「通电热能除冰枪」！'));
      }
      return doneRender();
    }
    if (act === 'r65_spinDogWheel') return performPropTurn('r65_lance_in', () => {
      state.flags.add('r65_door_open'); sfx.doorOpen();
      say(L('Cranked open the thawed polar steel bulkhead into the sunlit Dome C corridor — Room 65 escaped!', '旋开解冻的重型极地钢质舱门，步出南极冰穹 C 实验室——第 65 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 66: Deep-Earth Geothermal Shaft Control ===
    if (act === 'r66_readThermalSpec') return openNote(
      ['Geothermal Shaft -3.60 km Spec Clipboard', '地下 3.60 公里地热竖井工况夹板'],
      ['SHAFT 66 · THERMAL & PRESSURE', '66 室 · 热交换回温与静岩压力'],
      [
        '1. HEAT-EXCHANGER LOOP THERMAL ROUTING:\n• Superheated Brine Inlet = 340°C\n• Required Turbine Return = 216°C (exact drop = −124°C)\n• Seat the Brass Valve Key onto Bay 1 stem and route the unique active combination of the 5 cooling bays (−72, −46, −33, −19, −12°C) to clear steam haze.\n\n2. SHAFT STATION BULKHEAD PLAQUE:\n• Active Bulkhead Depth = 3.60 km\n• Use the linear lithostatic pressure telemetry log (1.20 km & 2.70 km) to extrapolate exact pressure at 3.60 km in bar!',
        '1. 热交换循环降温规范：\n• 高温地热卤水进温 = 340°C\n• 汽轮机目标回水温度 = 216°C（需精确降温 −124°C）\n• 将黄铜阀门扳键套上 1 号冷排方杆，开启五路冷排（−72、−46、−33、−19、−12°C）的唯一组合排散蒸汽。\n\n2. 竖井防爆站深度铭牌：\n• 当前舱门深度 = 3.60 km\n• 结合遥测仪上的 1.20 km 与 2.70 km 线性岩石静压，外推 3.60 km 精确压强（bar）！'
      ]
    );
    if (act === 'r66_takeValveKey') { state.flags.add('r66_vkey_taken'); addItem('valveKey'); return doneRender(); }
    if (act === 'r66_seatValveKey') {
      if (state.selected === 'valveKey') {
        removeItem('valveKey'); state.flags.add('r66_valve_seated'); sfx.keyInsert();
        say(L('Fitted Brass Valve Key onto the seized Bay 1 square stem! Tap again to open the heat-exchanger routing panel.', '黄铜阀门扳键已套上 1 号冷排方杆！再点一次切换五路冷却循环。'), true);
      } else {
        state.overlay = 'r66ManifoldControl'; sfx.zoom();
        say(L('Bay 1 valve stem is seized — collect & seat the Brass Valve Key from the left clipboard rack first!', '1 号冷排阀杆卡死——请先从左侧图纸架拾取并套上「黄铜阀门扳键」！'));
      }
      return doneRender();
    }
    if (act === 'r66_openManifoldFromProp') return performPropTurn('r66_vkey_in', () => { state.overlay = 'r66ManifoldControl'; sfx.zoom(); say(L('Valve stem freed! Route active cooling bays to bring 340°C brine down to exactly 216°C!', '阀杆已松动！组合五路冷排将 340°C 卤水精确冷却至 216°C！')); });
    if (act === 'r66_openManifold') { state.overlay = 'r66ManifoldControl'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r66Bay:')) {
      if (!has('r66_valve_seated') || has('r66_manifold_solved')) return doneRender();
      const idx = Number(act.split(':')[1]);
      state.r66Bays[idx] = !state.r66Bays[idx];
      sfx.keybeep(idx + 2); return doneRender();
    }
    if (act === 'r66_commitManifold') {
      if (!has('r66_valve_seated') || has('r66_manifold_solved')) return doneRender();
      const drops = [72, 46, 33, 19, 12];
      const retTemp = 340 - drops.reduce((s, d, i) => s + (state.r66Bays[i] ? d : 0), 0);
      if (retTemp === 216) {
        state.flags.add('r66_manifold_solved'); state.overlay = null; sfx.unlock();
        say(L('216°C return exact (Bays 1+3+4 = −124°C)! Steam mist vents clean under emerald beacons (wide view updated), freeing the Cast-Iron Wheel Rim!', '216°C 回水温度精准达成（1+3+4 号排共降 124°C）！蒸汽彻底排散（全景同步更新），暗槽弹出铸铁阀轮外环！'), true);
      } else {
        sfx.locked(); say(L(`Turbine return is ${retTemp}°C (target 216°C, drop −124°C)! Check which subset of {72,46,33,19,12} sums to 124.`, `当前回水温度为 ${retTemp}°C（目标 216°C，需降 124°C）！请重算 {72,46,33,19,12} 凑出 124 的唯一组合。`));
      }
      return doneRender();
    }
    if (act === 'r66_takeRim') { state.flags.add('r66_rim_taken'); addItem('wheelRim'); return doneRender(); }
    if (act === 'r66_openPressureLog') { state.overlay = 'r66PressureLog'; sfx.zoom(); return doneRender(); }
    if (act === 'r66_openTelemetryKeypad') return openKeypad('r66_telemetry', '1036', 4, ['Borehole Pressure Telemetry Lock', '深地竖井压力遥测四位锁'], ['Extrapolate linear lithostatic pressure (bar) at 3.60 km from (1.20 km=388, 2.70 km=793).', '由 (1.20 km=388 bar, 2.70 km=793 bar) 线性外推 3.60 km 处精确压强（bar）。'], ['1K', '100', '10', '1']);
    if (act === 'r66_takeHub') { state.flags.add('r66_hub_taken'); addItem('driveHub'); return doneRender(); }
    if (act === 'r66_combineWheel') {
      if (has('r66_wheel_built')) { say(L('Assembled Blast-Valve Wheel is already bolted together!', '组装防爆阀手轮已经装配完成了！')); return doneRender(); }
      const ok = (state.selected === 'wheelRim' && state.inv.includes('driveHub')) || (state.selected === 'driveHub' && state.inv.includes('wheelRim'));
      if (ok) {
        removeItem('wheelRim'); removeItem('driveHub'); state.flags.add('r66_wheel_built');
        if (!state.inv.includes('blastWheel')) state.inv.push('blastWheel');
        state.overlay = null; sfx.unlock();
        say(L('Bolted Hex Drive Hub cleanly into Cast-Iron Wheel Rim — Assembled Blast-Valve Wheel added to toolbox!', '六角驱动轮毂螺栓锁入铸铁阀轮外环——「组装防爆阀手轮」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Cast-Iron Wheel Rim & Hex Drive Hub, hold one in toolbox, and tap above!', '请集齐「铸铁阀轮外环」与「六角驱动轮毂」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r66_mountWheel') {
      if (state.selected === 'blastWheel') {
        removeItem('blastWheel'); state.flags.add('r66_wheel_mounted'); sfx.keyInsert();
        say(L('Mounted Assembled Blast-Valve Wheel onto the splined borehole lift spindle! Tap again to spin counter-clockwise.', '组装防爆阀手轮已套上装甲防爆门花键轴！再点一次逆时针旋开竖井门。'), true);
      } else if (state.selected === 'wheelRim' || state.selected === 'driveHub') {
        sfx.locked(); say(L('Incomplete handwheel slips on the spline! Tap 🔍 on Wheel Rim in toolbox and bolt in Hex Drive Hub first.', '缺少轮毂的手轮无法咬合花键轴！先点道具栏「铸铁阀轮外环」🔍 装入六角驱动轮毂！'));
      } else {
        sfx.locked(); say(L('Pressurized borehole blast-valve spindle is bare — assemble & mount the Assembled Blast-Valve Wheel!', '防爆门花键转轴空着——请先组装并选中「组装防爆阀手轮」！'));
      }
      return doneRender();
    }
    if (act === 'r66_spinWheel') return performPropTurn('r66_wheel_in', () => {
      state.flags.add('r66_door_open'); sfx.doorOpen();
      say(L('Spun the blast-valve wheel full counter-clockwise, unsealing the -3.6 km geothermal lift shaft — Room 66 escaped!', '逆时针旋足防爆阀手轮，打开地下 3.6 公里深地提升竖井——第 66 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 67: Underground Salt-Mine Chapel ===
    if (act === 'r67_readFiredampChart') return openNote(
      ['Miner\'s Davy-Lamp Firedamp Chart', '矿工戴维安全灯甲烷火焰帽标尺'],
      ['CHAPEL 67 · −130 M HALITE NAVE', '67 室 · 地下 130 米岩盐圣堂'],
      [
        'Historic Firedamp (CH₄) Blue Flame-Cap Calibration:\n• 1.5% CH₄  →  12 mm blue halo\n• 2.0% CH₄  →  20 mm blue halo\n• 2.5% CH₄  →  32 mm blue halo\n• 3.0% CH₄  →  48 mm blue halo\n\nNotice the constant second-order step between +0.5% increments!\nPlace the lit Davy Safety Lamp inside the brass gas-test chimney to measure the West Gallery, Crown Seam, and Sump Drift flame caps.',
        '历史矿井甲烷（CH₄）蓝色火焰帽高度对照表：\n• 1.5% CH₄  →  12 mm 蓝晕\n• 2.0% CH₄  →  20 mm 蓝晕\n• 2.5% CH₄  →  32 mm 蓝晕\n• 3.0% CH₄  →  48 mm 蓝晕\n\n注意每递增 0.5% 浓度时火焰帽增幅呈恒定二阶等差！\n将点燃的戴维安全灯放入黄铜检测灯筒，测量西侧巷道、顶部矿脉与底坑平巷的甲烷浓度。'
      ]
    );
    if (act === 'r67_takeLamp') { state.flags.add('r67_lamp_taken'); addItem('davyLamp'); return doneRender(); }
    if (act === 'r67_openHalitePrism') { state.overlay = 'r67HalitePrism'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r67Prism:')) {
      if (has('r67_prism_aligned')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      state.r67PrismAngles[i] = Math.max(15, Math.min(45, state.r67PrismAngles[i] + d));
      sfx.screw(); return doneRender();
    }
    if (act === 'r67_commitPrisms') {
      if (has('r67_prism_aligned')) return doneRender();
      if (state.r67PrismAngles.join(',') === '24,30,37') {
        state.flags.add('r67_prism_aligned'); state.overlay = null; sfx.unlock();
        say(L('24° · 30° · 37° Snell refraction exact! Golden rays strike the halite chandelier, bathing the salt chapel in radiant light (wide view updated) & unlocking Iron Ratchet Pawl!', '24° · 30° · 37° 斯涅尔折射精准！金色光束点亮岩盐吊灯照耀整座圣堂（全景同步更新），祭坛暗龛弹出锻铁棘轮棘爪！'), true);
      } else {
        sfx.locked(); say(L('Refracted beams miss the chandelier crystal! Divide sin(38.0°), sin(50.4°), sin(67.5°) by halite n = 1.54.', '折射光束偏离了岩盐吊灯！请将三组入射角正弦值分别除以石盐折射率 n = 1.54。'));
      }
      return doneRender();
    }
    if (act === 'r67_takePawl') { state.flags.add('r67_pawl_taken'); addItem('ratchetPawl'); return doneRender(); }
    if (act === 'r67_placeLamp') {
      if (state.selected === 'davyLamp') {
        removeItem('davyLamp'); state.flags.add('r67_lamp_placed'); sfx.keyInsert();
        say(L('Seated lit Miner\'s Davy Safety Lamp inside the brass gas-test chimney! Blue methane flame halos appear — tap again to inspect & dial!', '矿工戴维安全灯已放入黄铜甲烷检测灯筒，蓝色火焰帽显现！再点一次观测并校准三巷道浓度！'), true);
      } else {
        state.overlay = 'r67DavyChimney'; sfx.zoom();
        say(L('The firedamp gas chimney is dark — collect & place the Miner\'s Davy Safety Lamp inside first!', '甲烷检测灯筒内部漆黑——请先从矿工凳拾取并放入「矿工戴维安全灯」！'));
      }
      return doneRender();
    }
    if (act === 'r67_openChimneyFromProp') return performPropTurn('r67_lamp_in', () => { state.overlay = 'r67DavyChimney'; sfx.zoom(); say(L('Blue methane caps steady at 20 mm, 48 mm, and 68 mm — dial exact % CH₄ for all 3 galleries!', '蓝色甲烷火焰帽稳定于 20 mm、48 mm、68 mm —— 请拨入三巷道精确甲烷百分比！')); });
    if (act === 'r67_openChimney') { state.overlay = 'r67DavyChimney'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r67CH4:')) {
      if (!has('r67_lamp_placed') || has('r67_vent_open')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      state.r67MethanePct[i] = Math.max(10, Math.min(40, state.r67MethanePct[i] + d));
      sfx.screw(); return doneRender();
    }
    if (act === 'r67_commitMethane') {
      if (!has('r67_lamp_placed') || has('r67_vent_open')) return doneRender();
      if (state.r67MethanePct.join(',') === '20,30,35') {
        state.flags.add('r67_vent_open'); state.overlay = null; sfx.unlock();
        say(L('2.0% · 3.0% · 3.5% CH₄ verified (68 mm = 48 + 20 mm)! The gas-cage chest unlocks revealing the Oak Brake Lever Bar!', '2.0% · 3.0% · 3.5% 甲烷浓度核验通过（68 mm = 48+20 mm）！防爆气锁箱打开，露出橡木制动杠杆！'), true);
      } else {
        sfx.locked(); say(L('Gas-cage latch stays locked! Check second-order flame-cap steps: +8, +12, +16, +20 mm → 68 mm = 3.5%.', '防爆气锁箱未解锁！核对火焰帽二阶等差递增（+8、+12、+16、+20 mm → 68 mm 为 3.5%）。'));
      }
      return doneRender();
    }
    if (act === 'r67_takeBrakeBar') { state.flags.add('r67_bar_taken'); addItem('brakeBar'); return doneRender(); }
    if (act === 'r67_combineHoist') {
      if (has('r67_hoist_built')) { say(L('Engaged Hoist Brake Handle is already assembled!', '完整绞车制动柄已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'brakeBar' && state.inv.includes('ratchetPawl')) || (state.selected === 'ratchetPawl' && state.inv.includes('brakeBar'));
      if (ok) {
        removeItem('brakeBar'); removeItem('ratchetPawl'); state.flags.add('r67_hoist_built');
        if (!state.inv.includes('hoistHandle')) state.inv.push('hoistHandle');
        state.overlay = null; sfx.unlock();
        say(L('Pinned Iron Ratchet Pawl into the Oak Brake Lever mortise — Engaged Hoist Brake Handle added to toolbox!', '锻铁棘轮棘爪销入橡木制动杠杆——「完整绞车制动柄」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Oak Brake Lever & Iron Ratchet Pawl, hold one in toolbox, and tap above!', '请集齐「橡木制动杠杆」与「锻铁棘轮棘爪」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r67_slotHandle') {
      if (state.selected === 'hoistHandle') {
        removeItem('hoistHandle'); state.flags.add('r67_handle_slotted'); sfx.keyInsert();
        say(L('Slotted Engaged Hoist Brake Handle into the iron brake quadrant! Tap again to throw the brake lever back.', '完整绞车制动柄已插入铁制动棘齿槽！再点一次向后拉闸释放矿笼。'), true);
      } else if (state.selected === 'brakeBar' || state.selected === 'ratchetPawl') {
        sfx.locked(); say(L('Missing ratchet pawl — brake lever won\'t catch the quadrant teeth! Tap 🔍 on Oak Brake Lever and pin Ratchet Pawl first.', '缺少棘爪咬不住棘齿槽！先点道具栏「橡木制动杠杆」🔍 销接锻铁棘轮棘爪！'));
      } else {
        sfx.locked(); say(L('Timber mine-shaft hoist brake quadrant is empty — assemble & slot the Engaged Hoist Brake Handle!', '原木矿井绞车制动棘齿槽空着——请组装并选中「完整绞车制动柄」！'));
      }
      return doneRender();
    }
    if (act === 'r67_throwLever') return performPropTurn('r67_handle_in', () => {
      state.flags.add('r67_hoist_open'); sfx.doorOpen();
      say(L('Threw back the counterweight brake — the timber mine-hoist cage gate unlatches for ascent out of the -130 m salt chapel — Room 67 escaped!', '拉闸松开配重制动，原木矿井绞车笼门敞开升离地下 130 米盐矿圣堂——第 67 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 68: Volcanic Observatory Thermal Bunker ===
    if (act === 'r68_readWienPlaque') return openNote(
      ['Caldera Observatory Wien\'s Law Plaque', '火山口观测站维恩位移定律铭牌'],
      ['BUNKER 68 · CALDERA RIM', '68 室 · 黑体红外测温与同余清雾'],
      [
        '1. WIEN\'S DISPLACEMENT LAW (FLIR Spectrometer Wall):\n• λ_max · T = 2898 µm·K  →  T = 2898 / λ_max\n• Shorter peak emission wavelength means HIGHER blackbody temperature!\n• Thread the Germanium IR Filter Lens onto the FLIR objective to resolve all 5 caldera fumarole peaks (Α, Β, Γ, Δ, Ε) and rank them strictly HOTTEST → COOLEST.\n\n2. SULFUR-VENT SCRUBBER BANK:\n• Solve the 3-pipe periodic surge synchronization within 1..140 s to clear toxic yellow sulfur haze!',
        '1. 维恩位移定律（FLIR 红外光谱墙）：\n• λ_max · T = 2898 µm·K  →  T = 2898 / λ_max\n• 峰值辐射波长越短，黑体温度越高！\n• 将锗晶体红外滤镜旋装到热成像镜头上解析五处喷气孔（Α、Β、Γ、Δ、Ε），严格按「由最热到最冷」排序。\n\n2. 三路硫磺排气清雾阀：\n• 求解 1..140 秒内三路排管同时喷发的唯一同步秒数清除硫雾！'
      ]
    );
    if (act === 'r68_takeLens') { state.flags.add('r68_lens_taken'); addItem('irLens'); return doneRender(); }
    if (act === 'r68_mountLens') {
      if (state.selected === 'irLens') {
        removeItem('irLens'); state.flags.add('r68_lens_mounted'); sfx.keyInsert();
        say(L('Threaded Germanium IR Filter Lens onto the FLIR thermal objective! Tap again to inspect & rank all 5 fumaroles.', '锗晶体红外滤镜已旋装到 FLIR 热成像镜头上！再点一次查看五处喷气孔峰值波长并排序。'), true);
      } else {
        state.overlay = 'r68FlirSpectra'; sfx.zoom();
        say(L('FLIR spectrometer objective is bare — collect & thread the Germanium IR Filter Lens from the gear case first!', 'FLIR 光谱镜头缺少滤镜——请先从防震箱拾取并旋装「锗晶体红外滤镜」！'));
      }
      return doneRender();
    }
    if (act === 'r68_openFlirFromProp') return performPropTurn('r68_lens_in', () => { state.overlay = 'r68FlirSpectra'; sfx.zoom(); say(L('Germanium IR optics calibrated! Compute T = 2898 / λ_max and rank all 5 fumaroles hottest → coolest!', '锗晶体红外光学已校准！按 T = 2898 / λ_max 将五处火山喷气孔由最热到最冷排序！')); });
    if (act === 'r68_openFlir') { state.overlay = 'r68FlirSpectra'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r68Pick:')) {
      if (!has('r68_lens_mounted') || has('r68_flir_solved')) return doneRender();
      const code = act.split(':')[1];
      if (!['A', 'B', 'G', 'D', 'E'].includes(code)) return doneRender();
      if (state.r68FumaroleOrder.includes(code)) {
        state.r68FumaroleOrder = state.r68FumaroleOrder.filter(x => x !== code);
      } else if (state.r68FumaroleOrder.length < 5) {
        state.r68FumaroleOrder.push(code);
      }
      sfx.keybeep(state.r68FumaroleOrder.length + 1); return doneRender();
    }
    if (act === 'r68_clearFumaroles') { state.r68FumaroleOrder = []; sfx.zoom(); return doneRender(); }
    if (act === 'r68_commitFlir') {
      if (!has('r68_lens_mounted') || has('r68_flir_solved')) return doneRender();
      if (state.r68FumaroleOrder.join(',') === 'G,A,E,B,D') {
        state.flags.add('r68_flir_solved'); state.overlay = null; sfx.unlock();
        say(L('Γ(1260K) > Α(1035K) > Ε(828K) > Β(690K) > Δ(630K) verified! The FLIR telemetry slot pops open ejecting the Seismic Override Chip!', 'Γ(1260K) > Α(1035K) > Ε(828K) > Β(690K) > Δ(630K) 排序无误！红外墙芯片槽弹开，露出防震越权芯片！'), true);
      } else {
        sfx.locked(); say(L('Thermal ranking mismatch! Remember Wien\'s Law T = 2898 / λ_max — shorter peak wavelength is HOTTER!', '温度排序不符！切记维恩位移定律 T = 2898 / λ_max —— 峰值波长越短温度越高！'));
      }
      return doneRender();
    }
    if (act === 'r68_takeChip') { state.flags.add('r68_chip_taken'); addItem('overrideChip'); return doneRender(); }
    if (act === 'r68_openSulfurChart') { state.overlay = 'r68SulfurChart'; sfx.zoom(); return doneRender(); }
    if (act === 'r68_openSulfurKeypad') return openKeypad('r68_sulfur', '138', 3, ['Sulfur-Vent Scrubber Timer', '三路硫磺排气清雾三位定时锁'], ['Enter unique simultaneous surge time t (1..140 s): t≡3(mod 5), t≡5(mod 7), t≡2(mod 4).', '输入 1..140 秒内唯一同步喷发秒数：t≡3(mod 5)、t≡5(mod 7)、t≡2(mod 4)。'], ['100', '10', '1']);
    if (act === 'r68_takeHousing') { state.flags.add('r68_housing_taken'); addItem('keyHousing'); return doneRender(); }
    if (act === 'r68_combineSeismic') {
      if (has('r68_seismic_built')) { say(L('Programmed Seismic Key is already assembled!', '编程防震越权钥匙已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'keyHousing' && state.inv.includes('overrideChip')) || (state.selected === 'overrideChip' && state.inv.includes('keyHousing'));
      if (ok) {
        removeItem('keyHousing'); removeItem('overrideChip'); state.flags.add('r68_seismic_built');
        if (!state.inv.includes('seismicKey')) state.inv.push('seismicKey');
        state.overlay = null; sfx.unlock();
        say(L('Seated Seismic Override Chip into Ceramic Key Housing — Programmed Seismic Key added to toolbox!', '防震越权芯片嵌入耐热陶瓷钥匙壳——「编程防震越权钥匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Ceramic Key Housing & Seismic Override Chip, hold one in toolbox, and tap above!', '请集齐「耐热陶瓷钥匙壳」与「防震越权芯片」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r68_insertKey') {
      if (state.selected === 'seismicKey') {
        removeItem('seismicKey'); state.flags.add('r68_key_seated'); sfx.keyInsert();
        say(L('Inserted Programmed Seismic Key into the hydraulic override socket! Tap again to pull the release and hoist the steel blast shutter.', '编程防震越权钥匙已插入液压越权锁座！再点一次拉动液压释放升起防震卷帘闸门。'), true);
      } else if (state.selected === 'keyHousing' || state.selected === 'overrideChip') {
        sfx.locked(); say(L('Unprogrammed ceramic shell rejected! Tap 🔍 on Ceramic Key Housing in toolbox and seat Seismic Override Chip first.', '未装芯片的陶瓷壳无法通过校验！先点道具栏「耐热陶瓷钥匙壳」🔍 装入防震越权芯片！'));
      } else {
        sfx.locked(); say(L('Armored seismic blast shutter is locked down — assemble & bring the Programmed Seismic Key!', '防震钢制卷帘闸门锁死——请先组装并选中「编程防震越权钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r68_pullRelease') return performPropTurn('r68_skey_in', () => {
      state.flags.add('r68_shutter_open'); sfx.doorOpen();
      say(L('Hydraulic release engaged — the steel seismic blast shutter hoists open onto the caldera evacuation tunnel — WAVE 7 GRAND FINALE ESCAPED!', '液压释放拉闸生效，重型防震钢制卷帘闸门轰隆升起通向安全撤离隧道——第七波全部十室圆满通关！'), true);
      finishRoom();
    });

    return false;
  }

  return {
    ROOMS,
    ITEMS,
    ROOM_IMAGES,
    initState,
    resetState: initState,
    intro,
    currentPhoto,
    getPhoto: currentPhoto,
    currentSceneProps,
    renderHits,
    getNextHint,
    renderOverlay,
    selectCombine,
    inspectItem,
    evaluateKeypad,
    handleAction
  };
})();
