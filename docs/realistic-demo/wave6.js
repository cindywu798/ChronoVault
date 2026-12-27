/* RealEscape Wave 6 (Rooms 49–58 · Act 6 Mid-Century Science & Espionage + Act 7 Luxury Hospitality, Culinary & Artisanal Suites) — 100% Parity with Native SwiftUI RealEscape */
window.RE_WAVE6 = window.WAVE6 = (() => {
  const ROOMS = {
    49: { id: 49, badge: ['ROOM 49', '第 49 室'], stars: '★★★★★', diff: ['Lv.49 Expert', 'Lv.49 专家'], title: ['System/68 Tape Vault', '1968大型机磁带室'], sub: ['Vault 49 · 1968 Mainframe', '49 室 · 1968 大型机磁带室'], thumb: 'img/r49_room_main.jpg' },
    50: { id: 50, badge: ['ROOM 50', '第 50 室'], stars: '★★★★★', diff: ['Lv.50 Expert', 'Lv.50 专家'], title: ['Subterranean Radiosonde Vault', '地下气象气球实验室'], sub: ['Cavern 50 · 1962 Met Lab', '50 室 · 1962 地下气象实验室'], thumb: 'img/r50_room_main.jpg' },
    51: { id: 51, badge: ['ROOM 51', '第 51 室'], stars: '★★★★★', diff: ['Lv.51 Expert', 'Lv.51 专家'], title: ['The Chancellery Safe Room', '大使馆机密密室'], sub: ['Room 51 · 1966 Vienna Embassy', '51 室 · 1966 维也纳外交密室'], thumb: 'img/r51_room_main.jpg' },
    52: { id: 52, badge: ['ROOM 52', '第 52 室'], stars: '★★★★★', diff: ['Lv.52 Expert', 'Lv.52 专家'], title: ['NORAD Sector Four Bunker', '冷战雷达指挥地堡'], sub: ['Bunker 52 · 1969 NORAD Sector 4', '52 室 · 1969 NORAD四区地堡'], thumb: 'img/r52_room_main.jpg' },
    53: { id: 53, badge: ['ROOM 53', '第 53 室'], stars: '★★★★★', diff: ['Lv.53 Expert', 'Lv.53 专家'], title: ['The Wilson Cloud Chamber', '复古粒子云室实验室'], sub: ['Lab 53 · 1958 Nuclear Basement', '53 室 · 1958 核物理云室地下室'], thumb: 'img/r53_room_main.jpg' },
    54: { id: 54, badge: ['ROOM 54', '第 54 室'], stars: '★★★★★', diff: ['Lv.54 Expert+', 'Lv.54 专家+'], title: ['Permafrost Seed Cryo-Vault', '北极冻土种子低温库'], sub: ['Cryo 54 · Svalbard Seed Vault', '54 室 · 斯瓦尔巴种子低温库'], thumb: 'img/r54_room_main.jpg' },
    55: { id: 55, badge: ['ROOM 55', '第 55 室'], stars: '★★★★★', diff: ['Lv.55 Expert+', 'Lv.55 专家+'], title: ['The Rain-Slicked Casefile', '1940年代黑色电影侦探事务所'], sub: ['Office 55 · 1947 LA Noir', '55 室 · 1947 洛杉矶侦探事务所'], thumb: 'img/r55_room_main.jpg' },
    56: { id: 56, badge: ['ROOM 56', '第 56 室'], stars: '★★★★★', diff: ['Lv.56 Expert+', 'Lv.56 专家+'], title: ['Studio B Control Room', '1970年代模拟录音棚控制室'], sub: ['Studio 56 · 1974 Analog Desk', '56 室 · 1974 模拟录音棚控制室'], thumb: 'img/r56_room_main.jpg' },
    57: { id: 57, badge: ['ROOM 57', '第 57 室'], stars: '★★★★★', diff: ['Lv.57 Master', 'Lv.57 大师'], title: ['Atelier Saint-Honore', '巴黎高定裁缝工坊'], sub: ['Atelier 57 · Rue Saint-Honore', '57 室 · 巴黎圣奥诺雷高定工坊'], thumb: 'img/r57_room_main.jpg' },
    58: { id: 58, badge: ['ROOM 58', '第 58 室'], stars: '★★★★★', diff: ['Lv.58 Master', 'Lv.58 大师'], title: ['La Brigade Copper Kitchen', '米其林红铜主厨厨房'], sub: ['Kitchen 58 · 3-Star Paris', '58 室 · 巴黎米其林红铜厨房'], thumb: 'img/r58_room_main.jpg' }
  };

  const ITEMS = {
    // Room 49 (4)
    writeRing:            { name: ['Write-Enable Ring', '塑料写允许环'], ico: '⭕', propAsset: 'prop_write_ring', desc: ['Molded red IBM 9-track write-enable plastic ring found beside the punch-card hopper. Snap into the rear hub groove of the 10.5-Inch Magnetic Tape Reel ("NO RING, NO WRITE")!', '霍勒里斯卡片槽旁找到的红色九轨磁带写允许环，需扣入 10.5 英寸磁带盘背面环槽解除「无环禁写」互锁！'] },
    magTapeReel:          { name: ['10.5-Inch Tape Reel', '10.5英寸磁带盘'], ico: '📼', propAsset: 'prop_mag_tape', desc: ['Half-inch 9-track magnetic boot tape unlocked from the 7294 under-desk vault. Tap 🔍 and seat the Write-Enable Ring into its rear hub!', '输入 7294 开启桌下磁带柜取出的九轨系统启动磁带盘。点 🔍 扣入「塑料写允许环」！'] },
    writableTapeReel:     { name: ['Armed Tape Reel', '装环磁带盘'], ico: '🎞️', propAsset: 'prop_armed_tape', desc: ['Write-enabled 10.5-inch System/68 magnetic boot reel. Mount onto the left vertical 9-track drive spindle and latch the vacuum columns!', '已装好写允许环的 10.5 英寸启动磁带盘，安装到左侧立式九轨磁带机上轴并加载引导！'] },
    operatorCard:         { name: ['Operator Punch Badge', '系统操作员穿孔磁卡'], ico: '🪪', propAsset: 'prop_punch_badge', desc: ['Authorized System/68 magnetic operator badge ejected after setting Octal 536 on the front console. Insert into the cleanroom door reader!', '主控台拨出八进制 536 后弹出的操作员穿孔磁卡，插入防尘门读卡槽解除电磁门锁！'] },
    // Room 50 (4)
    valveWheel:           { name: ['Valve Handwheel', '铸铁气阀手轮'], ico: '☸️', propAsset: 'prop_valve_wheel', desc: ['Heavy cast-iron regulator handwheel found below the North Atlantic isobar chart. Tap 🔍 and seat the Copper Seal Gasket onto its collar!', '北大西洋等压线天气图下方拾得的铸铁调压手轮。点 🔍 装入「紫铜密封垫圈」防漏气！'] },
    teflonRing:           { name: ['Copper Seal Gasket', '紫铜密封垫圈'], ico: '🪙', propAsset: 'prop_copper_gasket', desc: ['Machined soft-copper high-pressure helium seal ring from the balloon gantry bench. Combine with Cast-Iron Valve Handwheel!', '气象气球配重架台拾得的紫铜高压密封垫圈，与「铸铁气阀手轮」组装成密封调压阀轮！'] },
    sealedValve:          { name: ['Sealed Regulator Valve', '密封调压阀轮'], ico: '⚙️', propAsset: 'prop_sealed_valve', desc: ['Leak-proof high-pressure helium regulator valve. Seat onto the compressed helium manifold stem and dial the exact PV=nRT lift pressure!', '密封完好的氦气调压阀轮，装上高压汇流阀杆并调节至精确的浮力气压！'] },
    bulkheadKey:          { name: ['Cavern Bulkhead Key', '洞库防爆门钥匙'], ico: '🗝️', propAsset: 'prop_bunker_key', desc: ['Heavy brass meteorological cavern bulkhead key released from the Fortin mercury barometer cistern. Unlock the subterranean blast door!', '校准福廷水银气压计（2-3-4-1 与 1015 hPa）后取出的洞库防爆门钥匙！'] },
    // Room 51 (4)
    microficheCard:       { name: ['Microfiche Film', '外交缩微平片'], ico: '🎞️', propAsset: 'prop_microfiche_film', desc: ['1966 Vienna diplomatic cable microfiche sheet from the ambassador\'s desk. Sandwich inside the Microfiche Glass Carrier before viewing!', '大使真皮书桌拾得的 1966 维也纳外交密电缩微平片，须夹入「缩微玻璃载片夹」再放入阅读器！'] },
    glassCarrier:         { name: ['Glass Carrier', '缩微玻璃载片夹'], ico: '🪟', propAsset: 'prop_glass_carrier', desc: ['Hinged anti-Newton optical glass carrier from the marble hearth mantel. Tap 🔍 and load the Diplomatic Microfiche Film inside!', '大理石壁炉台上找到的防牛顿环光学玻璃载片夹。点 🔍 夹入「外交缩微平片」！'] },
    loadedMicrofiche:     { name: ['Framed Microfiche', '装帧缩微载片'], ico: '📽️', propAsset: 'prop_framed_fiche', desc: ['Flat-sandwiched diplomatic microfiche carrier ready for the Kodak optical reader platen. Slide in and power the amber halogen lamp!', '装帧平整的外交缩微载片，滑入桌面缩微胶片阅读器并点亮卤素灯投影全部六份密电！'] },
    chuteCrank:           { name: ['Flue Ratchet Crank', '烟道棘轮摇柄'], ico: '🔧', propAsset: 'prop_vent_crank', desc: ['Forged-iron fireplace flue gear crank unlocked from the 7492 marble mantel cubby. Seat onto the square arbor inside the hearth chute!', '在壁炉拨盘输入 7492 取出的烟道棘轮摇柄，插入雕花壁炉暗道方轴旋开铸铁背板！'] },
    // Room 52 (4)
    launchKeyA:           { name: ['Commander Key A', '指挥官A号启动钥匙'], ico: '🔑', propAsset: 'prop_launch_key_a', desc: ['Red-fobbed NORAD Commander station key found beside the green-phosphor PPI radar scope. Insert into Station A of the dual-operator console!', '绿磷光 PPI 雷达屏幕旁拾得的 NORAD 指挥官 A 号启动钥匙，插入双人控制台 A 席锁芯！'] },
    extensionRod:         { name: ['Linkage Rod', '伸缩机械同步连杆'], ico: '📏', propAsset: 'prop_linkage_rod', desc: ['Telescoping steel mechanical sync linkage rod from the polar plotting table. Attach to Deputy Officer Key B to bridge the 2-meter span!', '极坐标标绘台拾得的伸缩机械同步连杆，连接至「副官B号启动钥匙」跨越两米双人间距！'] },
    launchKeyB:           { name: ['Deputy Key B', '副官B号启动钥匙'], ico: '🗝️', propAsset: 'prop_launch_key_b', desc: ['Deputy Officer launch key unlocked from the 120080 steel security locker. Tap 🔍 and lock on the Telescoping Linkage Rod!', '输入 120080 开启地堡装备柜取出的副官 B 号钥匙。点 🔍 接上「伸缩机械同步连杆」！'] },
    linkedLaunchKey:      { name: ['Linkage-Armed Key B', '连杆联动B号钥匙'], ico: '⛓️', propAsset: 'prop_linked_key_b', desc: ['Deputy Key B fitted with a 2-meter telescoping sync linkage arm. Insert into Station B so both launch keys turn within 2.0 seconds!', '装好同步连杆的副官 B 号启动钥匙，插入控制台 B 席即可单人同步双转解除防爆锁！'] },
    // Room 53 (4)
    coilFuse:             { name: ['Ceramic Coil Fuse', '陶瓷高压线圈保险丝'], ico: '⚡', propAsset: 'prop_bus_fuse', desc: ['High-current ceramic Helmholtz coil fuse from the progressive shielding plate rack. Tap 🔍 and clip onto the Copper Terminal Busbar!', '辐射屏蔽板架拾得的陶瓷高压线圈保险丝。点 🔍 与「紫铜励磁汇流排」组合！'] },
    copperBusbar:         { name: ['Copper Busbar', '紫铜励磁汇流排'], ico: '🧲', propAsset: 'prop_copper_busbar', desc: ['Heavy flat copper bridge bar found beside the yellow Geiger-Muller counter. Clip together with Ceramic Coil Fuse to energize the coils!', '黄色盖革计数器旁拾得的紫铜励磁汇流排，与「陶瓷高压线圈保险丝」卡合组建励磁桥！'] },
    magnetBridge:         { name: ['Helmholtz Bridge', '亥姆霍兹励磁桥'], ico: '🔋', propAsset: 'prop_magnet_bridge', desc: ['Fused high-current copper bridge for the Wilson cloud chamber Helmholtz magnet coils. Clamp onto the binding posts and throw the knife switch!', '组装完毕的亥姆霍兹励磁桥，卡上云室线圈接线柱并合闸通电点亮粒子雾迹！'] },
    leadExitKey:          { name: ['Shielded Lab Key', '核物理实验室总钥匙'], ico: '🗝️', propAsset: 'prop_vault_master_key', desc: ['Heavy brass key unlocked from the 9472 lead-lined isotope safe. Insert into the radiation-shielded basement exit door!', '输入 9472 开启铅衬同位素保险柜取出的核物理实验室总钥匙，开启辐射屏蔽钢门！'] },
    // Room 54 (4)
    batteryPack:          { name: ['24V Cryo Battery', '24V耐寒锂电池组'], ico: '🔋', propAsset: 'prop_cryo_battery', desc: ['Arctic-rated 24V lithium battery pack from the permafrost cryo-bench. Combine with the Thermal De-Icer Cartridge to melt door frost!', '低温工作台拾得的北极耐寒 24V 锂电池组，与「电热除霜芯」对接驱动除霜器！'] },
    heatCartridge:        { name: ['De-Icer Cartridge', '电热除霜芯'], ico: '🔥', propAsset: 'prop_heat_cartridge', desc: ['Ceramic thermal-probe heating cartridge unlocked from the 255/270/312 K cryo-thermostat. Tap 🔍 and snap in the 24V Cryo Battery!', '校准 255/270/312 K 温控仪后取出的电热除霜芯。点 🔍 装入「24V耐寒锂电池组」！'] },
    poweredDeicer:        { name: ['Powered De-Icer', '通电除霜装置'], ico: '♨️', propAsset: 'prop_powered_deicer', desc: ['24V-powered permafrost thermal de-icer unit. Clamp into the wall door-seal heater junction and flip the amber toggle to thaw the reader!', '通电就绪的热能除霜装置，接入墙面除霜接线盒并合闸融化防爆门读卡器厚霜！'] },
    vaultKeycard:         { name: ['Cryo Keycard', '低温库门禁卡'], ico: '🪪', propAsset: 'prop_cryo_keycard', desc: ['Svalbard cryo-vault override badge released by solving the 4×4 heritage grain Latin square. Insert into the thawed blast-door reader!', '解开 4×4 谷物拉丁方标本阵后弹出的低温库门禁卡，插入已解冻的防爆门读卡槽！'] },
    // Room 55 (4)
    indentedPad:          { name: ['Indented Notepad', '压痕黄色便签纸'], ico: '📝', propAsset: 'prop_indented_pad', desc: ['1947 detective legal pad whose torn-off top page left crisp stylus indentations. Tap 🔍 and shade gently sideways with the 4B Charcoal Pencil!', '红木书桌上的压痕黄色便签纸，撕走的首页留下清晰笔迹压痕。点 🔍 用「4B软炭绘图铅笔」涂抹显影！'] },
    charcoalPencil:       { name: ['4B Charcoal Pencil', '4B软炭绘图铅笔'], ico: '✏️', propAsset: 'prop_charcoal_pencil', desc: ['Soft 4B drafting charcoal pencil tucked along the cork caseboard rail. Rub across the Indented Legal Notepad to lift hidden instructions!', '软木案情板边框拾得的 4B 软炭铅笔，轻擦「压痕黄色便签纸」显出百叶窗倾斜角度指令！'] },
    revealedMemo:         { name: ['Shaded Noir Memo', '显影炭笔压痕便条'], ico: '📄', propAsset: 'prop_revealed_memo', desc: ['Charcoal-rubbed detective note: "SLAT ANGLE = 45° — READ ONLY AMBER LIT BANDS TOP TO BOTTOM — SKIP RED-PINNED DECOYS."', '炭笔显影出的侦探便条：「百叶窗角度 = 45° — 仅自上而下读取琥珀光带内的数字 — 忽略红图钉诱饵。」'] },
    officeExitKey:        { name: ['Corridor Office Key', '事务所走廊钥匙'], ico: '🗝️', propAsset: 'prop_silver_key', desc: ['Vintage brass night-latch key unlocked from the 7539 inner filing strongbox after exposing Hugo\'s triple alibi contradiction.', '揭穿雨果三重证词矛盾、输入 7539 开启铁盒取出的侦探事务所走廊钥匙！'] },
    // Room 56 (4)
    bareCable:            { name: ['Shielded Audio Cable', '屏蔽音频线'], ico: '➰', propAsset: 'prop_bare_cable', desc: ['Quarter-inch braided studio audio lead with one stripped end found on the Studer 2-inch tape deck. Tap 🔍 and crimp on the Brass TRS Plug!', '两英寸母带盘式机旁拾得的屏蔽音频线，一端铜芯外露。点 🔍 压接「黄铜6.35mm音频插头」！'] },
    trsPlug:              { name: ['Brass TRS Plug', '黄铜6.35mm音频插头'], ico: '🔌', propAsset: 'prop_trs_plug', desc: ['Machined brass 1/4-inch TRS jack unlocked from the 2467 outboard rack. Combine with Shielded Audio Cable to complete the patch chain!', '输入 2467 开启机架柜取出的 6.35mm 黄铜音频插头，与「屏蔽音频线」压接成修复跳线！'] },
    repairedPatchCable:   { name: ['Soldered TRS Cable', '修复6.35mm跳线'], ico: '🔗', propAsset: 'prop_trs_cable', desc: ['Repaired balanced TRS patch lead. Plug into the Studio B patch-bay matrix, route TAPE→PREAMP→EQ→COMP→LOCK, and set threshold to +18 dB!', '修复完成的 6.35mm 平衡跳线，接入跳线板按 TAPE→PREAMP→EQ→COMP→LOCK 路由并调至 +18 dB！'] },
    airlockStudioKey:     { name: ['Acoustic Airlock Key', '隔音气密门钥匙'], ico: '🗝️', propAsset: 'prop_padlock_key', desc: ['Heavy studio deadbolt key dropped after tripping the +18 dB compressor relay and extinguishing ON AIR lockdown.', '触发 +18 dB 压限继电器熄灭 ON AIR 锁闭灯后弹出的隔音气密门钥匙！'] },
    // Room 57 (4)
    ivoryHookTip:         { name: ['Ivory Hook Blade', '象牙暗扣钩头'], ico: '🪝', propAsset: 'prop_ivory_hook', desc: ['Carved French ivory corset-clasp hook blade from the oak cutting table. Tap 🔍 and fit into the Turned Ebony Ferrule Handle!', '橡木裁剪台拾得的巴黎象牙胸衣暗扣钩头。点 🔍 与「黑檀木旋纹握柄」榫接组装！'] },
    ebonyHandle:          { name: ['Ebony Ferrule Handle', '黑檀木旋纹握柄'], ico: '🖋️', propAsset: 'prop_ebony_handle', desc: ['Turned ebony and brass ferrule handle unlocked from the 3726 gilded sewing cabinet. Combine with Ivory Clasp Hook Blade!', '输入 3726 开启鎏金缝纫柜取出的黑檀木旋纹握柄，与「象牙暗扣钩头」拼装成胸衣暗扣起子！'] },
    corsetClaspKey:       { name: ['Bust Clasp Tool', '高定胸衣暗扣起子'], ico: '🪡', propAsset: 'prop_clasp_tool', desc: ['Bespoke ivory-and-ebony haute couture clasp lever. After setting the mannequin metric dials (94-66-61-38 cm), slip beneath the corset bone!', '组装完毕的高定胸衣暗扣起子。将人台公制旋钮调至 94-66-61-38 cm 后插入胸骨缝撬开暗扣！'] },
    coutureSalonKey:      { name: ['Gilded Salon Key', '鎏金工坊沙龙钥匙'], ico: '🗝️', propAsset: 'prop_atelier_key', desc: ['Ornate Parisian bronze-gilt salon key nestled inside the split mahogany couture mannequin. Unlock the Rue Saint-Honore exit doors!', '撬开红木高定人台后从绯红丝绒暗格取出的鎏金工坊沙龙钥匙，开启法式沙龙大门！'] },
    // Room 58 (4)
    brassHandle:          { name: ['Freezer Lever', '铸铜冷库门把手杆'], ico: '🔧', propAsset: 'prop_freezer_lever', desc: ['Heavy cast-brass walk-in cold-room lever arm missing its pivot clevis pin, found on the butcher-block prep island. Tap 🔍 to lock the pin!', '实木料理岛拾得的铸铜冷库门把手杆，缺少轴孔固定销。找到「黄铜门闩固定销」后点 🔍 拼装！'] },
    powerCord:            { name: ['Heater Power Cord', '防水恒温棒电源线'], ico: '🔌', propAsset: 'prop_power_cord', desc: ['Heavy insulated French immersion-circulator power cord unlocked from the 2075 dry-store pantry safe. Plug into the sous-vide bath head!', '输入 2075 开启干货密码柜取出的防水恒温棒电源线，接入低温慢煮水浴槽顶部插座！'] },
    latchClevisPin:       { name: ['Latch Clevis Pin', '黄铜门闩固定销'], ico: '📌', propAsset: 'prop_clasp_pin', desc: ['Machined brass pivot clevis pin freed after melting the beeswax seal at 55→65→85°C. Combine with Cast-Brass Freezer Lever!', '以 55→65→85°C 慢煮融化蜂蜡筒取出的黄铜门闩固定销，与「铸铜冷库门把手杆」锁定组装！'] },
    assembledFreezerLatch:{ name: ['Complete Freezer Handle', '完整黄铜冷库门把手'], ico: '🚪', propAsset: 'prop_freezer_latch', desc: ['Fully pinned cast-brass walk-in freezer cam handle. Bolt onto the cold-room cam spindle and pull down to crack the rubber gasket!', '安装完固定销的完整黄铜冷库门把手，装上冷库门凸轮轴向下压开气密胶条逃脱！'] }
  };

  const ROOM_IMAGES = {
    49: ['r49_room_main', 'r49_room_ready', 'r49_hopper_idle', 'r49_terminal_closed', 'r49_terminal_open', 'r49_tapedrive_idle', 'r49_console_idle', 'r49_door_closed', 'r49_door_open'],
    50: ['r50_room_main', 'r50_room_inflated', 'r50_chart_idle', 'r50_gantry_idle', 'r50_manifold_idle', 'r50_manifold_open', 'r50_barometer_idle', 'r50_door_closed', 'r50_door_open'],
    51: ['r51_room_main', 'r51_room_chute_open', 'r51_desk_idle', 'r51_viewer_dark', 'r51_viewer_lit', 'r51_hearth_closed', 'r51_hearth_open', 'r51_chute_closed', 'r51_chute_open'],
    52: ['r52_room_main', 'r52_room_override', 'r52_radar_idle', 'r52_plot_idle', 'r52_locker_closed', 'r52_locker_open', 'r52_console_idle', 'r52_door_closed', 'r52_door_open'],
    53: ['r53_room_main', 'r53_room_magnet_on', 'r53_rack_idle', 'r53_chamber_dark', 'r53_chamber_lit', 'r53_safe_closed', 'r53_safe_open', 'r53_door_closed', 'r53_door_open'],
    54: ['r54_room_main', 'r54_room_defrosted', 'r54_bench_idle', 'r54_thermo_closed', 'r54_thermo_open', 'r54_grid_idle', 'r54_heater_idle', 'r54_door_closed', 'r54_door_open'],
    55: ['r55_room_main', 'r55_room_blinds_aligned', 'r55_desk_idle', 'r55_blinds_idle', 'r55_board_dark', 'r55_board_lit', 'r55_cabinet_closed', 'r55_door_closed', 'r55_door_open'],
    56: ['r56_room_main', 'r56_room_unlocked', 'r56_tapedeck_idle', 'r56_console_idle', 'r56_rack_closed', 'r56_rack_open', 'r56_patch_idle', 'r56_door_closed', 'r56_door_open'],
    57: ['r57_room_main', 'r57_room_mannequin_open', 'r57_table_idle', 'r57_cabinet_closed', 'r57_cabinet_open', 'r57_mannequin_closed', 'r57_mannequin_open', 'r57_door_closed', 'r57_door_open'],
    58: ['r58_room_main', 'r58_room_steam', 'r58_island_idle', 'r58_pantry_closed', 'r58_pantry_open', 'r58_sousvide_off', 'r58_sousvide_hot', 'r58_door_closed', 'r58_door_open']
  };

  function initState(state) {
    state.r49ParityFlipped = false;
    state.r49BootBits = [false, false, false, false, false, false, false, false, false];
    state.r50RegPressure = 2500;
    state.r50VentOrder = [];
    state.r50BaroHpa = 995;
    state.r51SelectedCables = [];
    state.r52HeadingDeg = 90;
    state.r52CpaKm = 20;
    state.r53TrackTags = [0, 0, 0, 0];
    state.r54KelvinDials = [250, 265, 300];
    state.r54SeedGrid = [1, 0, 0, 4, 2, 0, 1, 0, 0, 0, 4, 0, 0, 2, 0, 0];
    state.r55SlatAngle = 0;
    state.r56SoloCh = [false, false, false, false, false, false, false, false];
    state.r56SignalChain = [];
    state.r56CompDb = 10;
    state.r57NotchAligned = [false, false, false, false];
    state.r57MetricDials = [90, 60, 55, 35];
    state.r58RampTemps = [50, 60, 75];
  }

  function intro(roomId, L) {
    const map = {
      49: L('System/68 Tape Vault — correct the single 2D parity bit on the jammed Hollerith card to decode 7-bit ASCII, arm the 9-track boot tape with its write-enable ring, and toggle Octal 536 in binary.', '1968大型机磁带室——修正穿孔卡片二维奇偶校验错位并解码 7 位 ASCII、为九轨磁带装上写允许环启动系统，再以二进制拨出八进制 536。'),
      50: L('Subterranean Radiosonde Vault — solve PV=nRT molar buoyancy to inflate the weather balloon, rank North Atlantic isobar pressure gradients, and balance the Fortin brass barometer.', '地下气象气球实验室——以理想气体与摩尔浮力算出精准充气压升起配重、排序北大西洋等压线气压梯度，并校准福廷水银气压计。'),
      51: L('The Chancellery Safe Room — sandwich and project the Vienna microfiche cables, filter TOP SECRET VIENNA dispatches chronologically, and look up the Ottendorf book cipher to pivot the marble hearth chute.', '大使馆机密密室——装帧并投影外交缩微胶片、按时间筛选维也纳绝密密电、查阅《维也纳礼宾条约》书密码摇开壁炉暗道。'),
      52: L('NORAD Sector Four Bunker — extrapolate the constant-velocity polar radar bogey to T=02 min, compute true course heading & CPA, and bridge the 2-meter dual-operator launch console.', '冷战雷达指挥地堡——由极坐标雷达回波外推 T=02 分钟拦截点、算出真实航向与最近交会距，并用伸缩连杆同步双人钥匙解除防爆锁。'),
      53: L('The Wilson Cloud Chamber — fuse the Helmholtz magnet coils to illuminate vapor particle tracks, apply the Lorentz right-hand rule, and cross-reference Geiger shielding attenuation.', '复古粒子云室实验室——拼装亥姆霍兹励磁桥通电显出云室雾迹、用洛伦兹右手定则辨识四种粒子，再按盖革屏蔽穿透序开启铅衬保险柜。'),
      54: L('Permafrost Seed Cryo-Vault — calibrate Celsius-to-Kelvin chamber thresholds, power the thermal de-icer to thaw the blast-door reader, and solve the 4×4 heritage grain Latin square.', '北极冻土种子低温库——完成摄氏至开尔文三室控温、组装通电除霜器融化门禁厚霜，并解开 4×4 谷物四宫格拉丁方标本阵。'),
      55: L('The Rain-Slicked Casefile — shade the indented legal pad with 4B charcoal, tilt the venetian blinds to 45° to light the corkboard digits, and expose the lying witness in a triple alibi contradiction.', '1940年代黑色电影侦探事务所——用 4B 炭笔擦显便签压痕、调准 45° 百叶窗光栅读取案情板密码，再从四份宣誓书揪出三重矛盾说谎者。'),
      56: L('Studio B Control Room — isolate the four CARRIER channels on the 8-track mixing desk, solder the TRS patch lead, and route TAPE→PREAMP→EQ→COMP→LOCK at the summed +18 dB threshold.', '1970年代模拟录音棚控制室——在八轨调音台独奏筛选四路载波通道并叠加 VU 增益、压接 6.35mm 跳线，以无混响信号链触发 +18 dB 门禁继电器。'),
      57: L('Atelier Saint-Honore — align the four French tailoring pattern notches, convert Imperial inches to whole centimeters (×2.54), and assemble the ivory-and-ebony clasp tool to split the couture mannequin.', '巴黎高定裁缝工坊——按裁缝平衡缺口拼接四张牛皮纸样、将英制尺寸精准换算为公制厘米，组装象牙黑檀起子撬开红木人台暗格。'),
      58: L('La Brigade Copper Kitchen — scale the 6-cover truffle jus recipe proportionally to 25 covers, convert visiting chef Fahrenheit cards to Celsius for the sous-vide ramp, and pin the brass freezer lever.', '米其林红铜主厨厨房——将 6 人份黑松露酱汁等比换算为 25 人晚宴配比开启干货柜、把华氏低温慢煮卡换算为摄氏三段融蜡取销，组装冷库门把手逃脱。')
    };
    return map[roomId] || '';
  }

  function currentPhoto(state, has) {
    const r = state.room, v = state.view;
    if (r === 49) {
      if (v === 'room') return has('r49_tape_booted') ? 'img/r49_room_ready.jpg' : 'img/r49_room_main.jpg';
      if (v === 'hopper') return 'img/r49_hopper_idle.jpg';
      if (v === 'terminal') return has('r49_terminal_open') ? 'img/r49_terminal_open.jpg' : 'img/r49_terminal_closed.jpg';
      if (v === 'tapedrive') return 'img/r49_tapedrive_idle.jpg';
      if (v === 'console') return 'img/r49_console_idle.jpg';
      if (v === 'door') return has('r49_door_open') ? 'img/r49_door_open.jpg' : 'img/r49_door_closed.jpg';
    }
    if (r === 50) {
      if (v === 'room') return has('r50_balloon_inflated') ? 'img/r50_room_inflated.jpg' : 'img/r50_room_main.jpg';
      if (v === 'chart') return 'img/r50_chart_idle.jpg';
      if (v === 'gantry') return 'img/r50_gantry_idle.jpg';
      if (v === 'manifold') return has('r50_balloon_inflated') ? 'img/r50_manifold_open.jpg' : 'img/r50_manifold_idle.jpg';
      if (v === 'barometer') return 'img/r50_barometer_idle.jpg';
      if (v === 'door') return has('r50_door_open') ? 'img/r50_door_open.jpg' : 'img/r50_door_closed.jpg';
    }
    if (r === 51) {
      if (v === 'room') return has('r51_chute_open') ? 'img/r51_room_chute_open.jpg' : 'img/r51_room_main.jpg';
      if (v === 'desk') return 'img/r51_desk_idle.jpg';
      if (v === 'viewer') return has('r51_viewer_lit') ? 'img/r51_viewer_lit.jpg' : 'img/r51_viewer_dark.jpg';
      if (v === 'hearth') return has('r51_hearth_open') ? 'img/r51_hearth_open.jpg' : 'img/r51_hearth_closed.jpg';
      if (v === 'chute') return has('r51_chute_open') ? 'img/r51_chute_open.jpg' : 'img/r51_chute_closed.jpg';
    }
    if (r === 52) {
      if (v === 'room') return has('r52_override_on') ? 'img/r52_room_override.jpg' : 'img/r52_room_main.jpg';
      if (v === 'radar') return 'img/r52_radar_idle.jpg';
      if (v === 'plot') return 'img/r52_plot_idle.jpg';
      if (v === 'locker') return has('r52_locker_open') ? 'img/r52_locker_open.jpg' : 'img/r52_locker_closed.jpg';
      if (v === 'console') return 'img/r52_console_idle.jpg';
      if (v === 'door') return has('r52_door_open') ? 'img/r52_door_open.jpg' : 'img/r52_door_closed.jpg';
    }
    if (r === 53) {
      if (v === 'room') return has('r53_chamber_lit') ? 'img/r53_room_magnet_on.jpg' : 'img/r53_room_main.jpg';
      if (v === 'rack') return 'img/r53_rack_idle.jpg';
      if (v === 'chamber') return has('r53_chamber_lit') ? 'img/r53_chamber_lit.jpg' : 'img/r53_chamber_dark.jpg';
      if (v === 'safe') return has('r53_safe_open') ? 'img/r53_safe_open.jpg' : 'img/r53_safe_closed.jpg';
      if (v === 'door') return has('r53_door_open') ? 'img/r53_door_open.jpg' : 'img/r53_door_closed.jpg';
    }
    if (r === 54) {
      if (v === 'room') return has('r54_door_defrosted') ? 'img/r54_room_defrosted.jpg' : 'img/r54_room_main.jpg';
      if (v === 'bench') return 'img/r54_bench_idle.jpg';
      if (v === 'thermo') return has('r54_thermo_open') ? 'img/r54_thermo_open.jpg' : 'img/r54_thermo_closed.jpg';
      if (v === 'grid') return 'img/r54_grid_idle.jpg';
      if (v === 'heater') return 'img/r54_heater_idle.jpg';
      if (v === 'door') return has('r54_door_open') ? 'img/r54_door_open.jpg' : 'img/r54_door_closed.jpg';
    }
    if (r === 55) {
      if (v === 'room') return has('r55_blinds_aligned') ? 'img/r55_room_blinds_aligned.jpg' : 'img/r55_room_main.jpg';
      if (v === 'desk') return 'img/r55_desk_idle.jpg';
      if (v === 'blinds') return 'img/r55_blinds_idle.jpg';
      if (v === 'board') return has('r55_blinds_aligned') ? 'img/r55_board_lit.jpg' : 'img/r55_board_dark.jpg';
      if (v === 'cabinet') return 'img/r55_cabinet_closed.jpg';
      if (v === 'door') return has('r55_door_open') ? 'img/r55_door_open.jpg' : 'img/r55_door_closed.jpg';
    }
    if (r === 56) {
      if (v === 'room') return has('r56_relay_tripped') ? 'img/r56_room_unlocked.jpg' : 'img/r56_room_main.jpg';
      if (v === 'tapedeck') return 'img/r56_tapedeck_idle.jpg';
      if (v === 'console') return 'img/r56_console_idle.jpg';
      if (v === 'rack') return has('r56_rack_open') ? 'img/r56_rack_open.jpg' : 'img/r56_rack_closed.jpg';
      if (v === 'patch') return 'img/r56_patch_idle.jpg';
      if (v === 'door') return has('r56_door_open') ? 'img/r56_door_open.jpg' : 'img/r56_door_closed.jpg';
    }
    if (r === 57) {
      if (v === 'room') return has('r57_mannequin_open') ? 'img/r57_room_mannequin_open.jpg' : 'img/r57_room_main.jpg';
      if (v === 'table') return 'img/r57_table_idle.jpg';
      if (v === 'cabinet') return has('r57_cabinet_open') ? 'img/r57_cabinet_open.jpg' : 'img/r57_cabinet_closed.jpg';
      if (v === 'mannequin') return has('r57_mannequin_open') ? 'img/r57_mannequin_open.jpg' : 'img/r57_mannequin_closed.jpg';
      if (v === 'door') return has('r57_door_open') ? 'img/r57_door_open.jpg' : 'img/r57_door_closed.jpg';
    }
    if (r === 58) {
      if (v === 'room') return has('r58_wax_melted') ? 'img/r58_room_steam.jpg' : 'img/r58_room_main.jpg';
      if (v === 'island') return 'img/r58_island_idle.jpg';
      if (v === 'pantry') return has('r58_pantry_open') ? 'img/r58_pantry_open.jpg' : 'img/r58_pantry_closed.jpg';
      if (v === 'sousvide') return has('r58_wax_melted') ? 'img/r58_sousvide_hot.jpg' : 'img/r58_sousvide_off.jpg';
      if (v === 'door') return has('r58_door_open') ? 'img/r58_door_open.jpg' : 'img/r58_door_closed.jpg';
    }
    return null;
  }

  function currentSceneProps(state, has) {
    const r = state.room, v = state.view, p = [];
    if (r === 49) {
      if (v === 'hopper' && !has('r49_ring_taken')) p.push({ id: 'r49_ring', asset: 'prop_write_ring', x: 78, y: 52, w: 14, h: 18, rot: -12 });
      if (v === 'terminal' && has('r49_terminal_open') && !has('r49_tape_taken')) p.push({ id: 'r49_tape', asset: 'prop_mag_tape', x: 50, y: 62, w: 17, h: 20, rot: 0 });
      if (v === 'tapedrive' && has('r49_tape_mounted')) p.push({ id: 'r49_tape_in', asset: 'prop_armed_tape', x: 50, y: 31, w: 22, h: 36, rot: 0, inserted: !has('r49_tape_booted'), turnDeg: 120 });
      if (v === 'console' && has('r49_switches_done') && !has('r49_card_taken')) p.push({ id: 'r49_badge', asset: 'prop_punch_badge', x: 74, y: 78, w: 15, h: 17, rot: 8 });
      if (v === 'door' && has('r49_door_card_in') && !has('r49_door_open')) p.push({ id: 'r49_card_in', asset: 'prop_punch_badge', x: 72, y: 33, w: 10, h: 16, rot: 0, inserted: true, turnDeg: -18 });
    }
    if (r === 50) {
      if (v === 'chart' && !has('r50_wheel_taken')) p.push({ id: 'r50_wheel', asset: 'prop_valve_wheel', x: 72, y: 79, w: 16, h: 20, rot: -10 });
      if (v === 'gantry' && !has('r50_gasket_taken')) p.push({ id: 'r50_gasket', asset: 'prop_copper_gasket', x: 78, y: 78, w: 14, h: 16, rot: 14 });
      if (v === 'manifold' && has('r50_valve_seated')) p.push({ id: 'r50_valve_in', asset: 'prop_sealed_valve', x: 50, y: 56, w: 18, h: 23, rot: 0, inserted: !has('r50_balloon_inflated'), turnDeg: 135 });
      if (v === 'barometer' && has('r50_barometer_open') && !has('r50_key_taken')) p.push({ id: 'r50_bkey', asset: 'prop_bunker_key', x: 58, y: 86, w: 14, h: 15, rot: 62 });
      if (v === 'door' && has('r50_door_key_in') && !has('r50_door_open')) p.push({ id: 'r50_dkey_in', asset: 'prop_bunker_key', x: 39, y: 77, w: 10, h: 16, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 51) {
      if (v === 'desk' && !has('r51_fiche_taken')) p.push({ id: 'r51_fiche', asset: 'prop_microfiche_film', x: 73, y: 64, w: 18, h: 20, rot: -10 });
      if (v === 'hearth') {
        if (!has('r51_carrier_taken')) p.push({ id: 'r51_carrier', asset: 'prop_glass_carrier', x: 22, y: 25, w: 17, h: 16, rot: -6 });
        if (has('r51_hearth_open') && !has('r51_crank_taken')) p.push({ id: 'r51_crank', asset: 'prop_vent_crank', x: 54, y: 66, w: 16, h: 18, rot: 18 });
      }
      if (v === 'viewer' && has('r51_viewer_loaded') && !has('r51_viewer_lit')) p.push({ id: 'r51_fiche_in', asset: 'prop_framed_fiche', x: 50, y: 74, w: 20, h: 15, rot: 0, inserted: true, turnDeg: -15 });
      if (v === 'chute' && has('r51_chute_crank_in') && !has('r51_chute_open')) p.push({ id: 'r51_crank_in', asset: 'prop_vent_crank', x: 50, y: 52, w: 16, h: 22, rot: 0, inserted: true, turnDeg: 180 });
    }
    if (r === 52) {
      if (v === 'radar' && !has('r52_keya_taken')) p.push({ id: 'r52_keya', asset: 'prop_launch_key_a', x: 76, y: 71, w: 15, h: 18, rot: -14 });
      if (v === 'plot' && !has('r52_rod_taken')) p.push({ id: 'r52_rod', asset: 'prop_linkage_rod', x: 80, y: 78, w: 20, h: 16, rot: -22 });
      if (v === 'locker' && has('r52_locker_open') && !has('r52_keyb_taken')) p.push({ id: 'r52_keyb', asset: 'prop_launch_key_b', x: 50, y: 44, w: 15, h: 16, rot: -8 });
      if (v === 'console') {
        if (has('r52_keya_in')) p.push({ id: 'r52_keya_in_prop', asset: 'prop_launch_key_a', x: 17, y: 55, w: 12, h: 18, rot: 0, inserted: !has('r52_override_on'), turnDeg: 90 });
        if (has('r52_keyb_in')) p.push({ id: 'r52_keyb_in_prop', asset: 'prop_linked_key_b', x: 83, y: 55, w: 14, h: 19, rot: 0, inserted: !has('r52_override_on'), turnDeg: 90 });
      }
    }
    if (r === 53) {
      if (v === 'rack') {
        if (!has('r53_fuse_taken')) p.push({ id: 'r53_fuse', asset: 'prop_bus_fuse', x: 24, y: 74, w: 14, h: 17, rot: -16 });
        if (!has('r53_busbar_taken')) p.push({ id: 'r53_busbar', asset: 'prop_copper_busbar', x: 76, y: 74, w: 16, h: 18, rot: 14 });
      }
      if (v === 'chamber' && has('r53_bridge_in')) p.push({ id: 'r53_bridge_in_prop', asset: 'prop_magnet_bridge', x: 57, y: 75, w: 16, h: 16, rot: 0, inserted: !has('r53_chamber_lit'), turnDeg: 24 });
      if (v === 'safe' && has('r53_safe_open') && !has('r53_key_taken')) p.push({ id: 'r53_key', asset: 'prop_vault_master_key', x: 48, y: 71, w: 15, h: 16, rot: 66 });
      if (v === 'door' && has('r53_door_key_in') && !has('r53_door_open')) p.push({ id: 'r53_dkey_in', asset: 'prop_vault_master_key', x: 37, y: 68, w: 10, h: 16, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 54) {
      if (v === 'bench' && !has('r54_battery_taken')) p.push({ id: 'r54_batt', asset: 'prop_cryo_battery', x: 72, y: 67, w: 18, h: 21, rot: -12 });
      if (v === 'thermo' && has('r54_thermo_open') && !has('r54_cartridge_taken')) p.push({ id: 'r54_cart', asset: 'prop_heat_cartridge', x: 50, y: 69, w: 17, h: 18, rot: -8 });
      if (v === 'heater' && has('r54_deicer_in')) p.push({ id: 'r54_deicer_in_prop', asset: 'prop_powered_deicer', x: 46, y: 51, w: 17, h: 22, rot: 0, inserted: !has('r54_door_defrosted'), turnDeg: 22 });
      if (v === 'grid' && has('r54_grid_open') && !has('r54_keycard_taken')) p.push({ id: 'r54_card', asset: 'prop_cryo_keycard', x: 84, y: 75, w: 15, h: 14, rot: 6 });
      if (v === 'door' && has('r54_door_card_in') && !has('r54_door_open')) p.push({ id: 'r54_card_in', asset: 'prop_cryo_keycard', x: 87, y: 60, w: 10, h: 15, rot: 0, inserted: true, turnDeg: -16 });
    }
    if (r === 55) {
      if (v === 'desk' && !has('r55_pad_taken')) p.push({ id: 'r55_pad', asset: 'prop_indented_pad', x: 62, y: 61, w: 20, h: 24, rot: -12 });
      if (v === 'board' && !has('r55_pencil_taken')) p.push({ id: 'r55_pencil', asset: 'prop_charcoal_pencil', x: 70, y: 85, w: 20, h: 12, rot: 4 });
      if (v === 'cabinet' && has('r55_strongbox_open') && !has('r55_key_taken')) p.push({ id: 'r55_okey', asset: 'prop_silver_key', x: 67, y: 82, w: 15, h: 15, rot: 14 });
      if (v === 'door' && has('r55_door_key_in') && !has('r55_door_open')) p.push({ id: 'r55_dkey_in', asset: 'prop_silver_key', x: 34, y: 62, w: 10, h: 16, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 56) {
      if (v === 'tapedeck' && !has('r56_cable_taken')) p.push({ id: 'r56_cable', asset: 'prop_bare_cable', x: 73, y: 72, w: 22, h: 24, rot: -10 });
      if (v === 'rack' && has('r56_rack_open') && !has('r56_plug_taken')) p.push({ id: 'r56_plug', asset: 'prop_trs_plug', x: 50, y: 70, w: 14, h: 14, rot: 18 });
      if (v === 'patch') {
        if (has('r56_cable_wired') && !has('r56_relay_tripped')) p.push({ id: 'r56_cable_in', asset: 'prop_trs_cable', x: 30, y: 51, w: 22, h: 24, rot: 0, inserted: true, turnDeg: 28 });
        if (has('r56_relay_tripped') && !has('r56_key_taken')) p.push({ id: 'r56_skey', asset: 'prop_padlock_key', x: 74, y: 63, w: 15, h: 16, rot: 58 });
      }
      if (v === 'door' && has('r56_door_key_in') && !has('r56_door_open')) p.push({ id: 'r56_dkey_in', asset: 'prop_padlock_key', x: 41, y: 45, w: 10, h: 14, rot: 0, inserted: true, turnDeg: 90 });
    }
    if (r === 57) {
      if (v === 'table' && !has('r57_hook_taken')) p.push({ id: 'r57_hook', asset: 'prop_ivory_hook', x: 76, y: 68, w: 16, h: 19, rot: -18 });
      if (v === 'cabinet' && has('r57_cabinet_open') && !has('r57_handle_taken')) p.push({ id: 'r57_handle', asset: 'prop_ebony_handle', x: 50, y: 44, w: 17, h: 15, rot: -6 });
      if (v === 'mannequin') {
        if (has('r57_hook_in') && !has('r57_mannequin_open')) p.push({ id: 'r57_hook_in_prop', asset: 'prop_clasp_tool', x: 50, y: 42, w: 15, h: 17, rot: -20, inserted: true, turnDeg: 42 });
        if (has('r57_mannequin_open') && !has('r57_key_taken')) p.push({ id: 'r57_ckey', asset: 'prop_atelier_key', x: 50, y: 60, w: 13, h: 21, rot: 0 });
      }
      if (v === 'door' && has('r57_door_key_in') && !has('r57_door_open')) p.push({ id: 'r57_dkey_in', asset: 'prop_atelier_key', x: 34, y: 42, w: 10, h: 15, rot: 10, inserted: true, turnDeg: 72 });
    }
    if (r === 58) {
      if (v === 'island' && !has('r58_handle_taken')) p.push({ id: 'r58_handle', asset: 'prop_freezer_lever', x: 68, y: 66, w: 20, h: 22, rot: -14 });
      if (v === 'pantry' && has('r58_pantry_open') && !has('r58_cord_taken')) p.push({ id: 'r58_cord', asset: 'prop_power_cord', x: 50, y: 39, w: 18, h: 19, rot: 10 });
      if (v === 'sousvide') {
        if (has('r58_cord_in') && !has('r58_wax_melted')) p.push({ id: 'r58_cord_in_prop', asset: 'prop_power_cord', x: 37, y: 33, w: 15, h: 18, rot: -8, inserted: true, turnDeg: 24 });
        if (has('r58_wax_melted') && !has('r58_pin_taken')) p.push({ id: 'r58_pin', asset: 'prop_clasp_pin', x: 73, y: 80, w: 15, h: 16, rot: 18 });
      }
      if (v === 'door' && has('r58_door_latch_in') && !has('r58_door_open')) p.push({ id: 'r58_latch_in', asset: 'prop_freezer_latch', x: 36, y: 63, w: 17, h: 20, rot: 0, inserted: true, turnDeg: 52 });
    }
    return p;
  }

  function renderHits(state, has, h) {
    const r = state.room, v = state.view;
    if (r === 49) {
      if (v === 'room') return [h('zoom:hopper', 3, 46, 17, 42), h('zoom:terminal', 21, 42, 18, 46), h('zoom:tapedrive', 40, 22, 19, 64), h('zoom:console', 60, 44, 18, 44), h('zoom:door', 80, 20, 17, 66)].join('');
      if (v === 'hopper') return h('r49_openPunchCard', 12, 18, 52, 68, 'action') + (!has('r49_ring_taken') ? h('r49_takeRing', 66, 38, 24, 28, 'grab') : '');
      if (v === 'terminal') {
        if (!has('r49_terminal_open')) return h('r49_openTerminalKeypad', 20, 18, 60, 68, 'action');
        return !has('r49_tape_taken') ? h('r49_takeTape', 34, 46, 32, 32, 'grab') : h('r49_readEmptyTerminal', 22, 22, 56, 56, 'action');
      }
      if (v === 'tapedrive') {
        if (!has('r49_tape_mounted') && !has('r49_tape_booted')) return h('r49_mountTape', 24, 14, 52, 72, 'action');
        if (has('r49_tape_mounted') && !has('r49_tape_booted')) return h('r49_bootTape', 24, 14, 52, 72, 'action');
        return h('r49_readTapeBooted', 24, 14, 52, 72, 'action');
      }
      if (v === 'console') return h('r49_openBootSwitches', 12, 16, 54, 68, 'action') + (has('r49_switches_done') && !has('r49_card_taken') ? h('r49_takeCard', 64, 60, 24, 28, 'grab') : '');
      if (v === 'door') {
        if (!has('r49_door_card_in') && !has('r49_door_open')) return h('r49_insertCard', 63, 12, 18, 36, 'action');
        if (has('r49_door_card_in') && !has('r49_door_open')) return h('r49_openDoor', 63, 12, 18, 36, 'action');
        return h('finishEscape', 28, 12, 42, 78, 'action');
      }
    }
    if (r === 50) {
      if (v === 'room') return [h('zoom:chart', 2, 26, 20, 56), h('zoom:gantry', 24, 24, 20, 62), h('zoom:manifold', 46, 42, 16, 46), h('zoom:barometer', 63, 28, 15, 56), h('zoom:door', 80, 22, 17, 64)].join('');
      if (v === 'chart') return h('r50_openIsobarChart', 10, 14, 58, 70, 'action') + (!has('r50_wheel_taken') ? h('r50_takeWheel', 66, 62, 26, 28, 'grab') : '');
      if (v === 'gantry') return h('r50_readGantryPlaque', 12, 18, 52, 66, 'action') + (!has('r50_gasket_taken') ? h('r50_takeGasket', 60, 62, 26, 28, 'grab') : '');
      if (v === 'manifold') {
        if (!has('r50_valve_seated') && !has('r50_balloon_inflated')) return h('r50_seatValve', 22, 18, 56, 68, 'action');
        if (has('r50_valve_seated') && !has('r50_balloon_inflated')) return h('r50_openManifoldFromProp', 22, 18, 56, 68, 'action');
        return h('r50_openManifold', 22, 18, 56, 68, 'action');
      }
      if (v === 'barometer') return h('r50_openBarometer', 32, 12, 38, 65, 'action') + (has('r50_barometer_open') && !has('r50_key_taken') ? h('r50_takeKey', 45, 78, 26, 18, 'grab') : '');
      if (v === 'door') {
        if (!has('r50_door_key_in') && !has('r50_door_open')) return h('r50_insertKey', 30, 64, 18, 26, 'action');
        if (has('r50_door_key_in') && !has('r50_door_open')) return h('r50_turnKey', 30, 64, 18, 26, 'action');
        return h('finishEscape', 30, 12, 40, 78, 'action');
      }
    }
    if (r === 51) {
      if (v === 'room') return [h('zoom:desk', 2, 48, 22, 42), h('r51_openProtocolBook', 24, 18, 16, 56, 'action'), h('zoom:viewer', 41, 44, 18, 42), h('zoom:hearth', 60, 26, 19, 60), h('zoom:chute', 80, 32, 17, 56)].join('');
      if (v === 'desk') return h('r51_readDispatchMemo', 10, 22, 48, 56, 'action') + h('r51_openProtocolBook', 10, 80, 40, 16, 'action') + (!has('r51_fiche_taken') ? h('r51_takeFiche', 58, 58, 28, 28, 'grab') : '');
      if (v === 'viewer') {
        if (!has('r51_viewer_loaded') && !has('r51_viewer_lit')) return h('r51_loadViewer', 20, 16, 60, 72, 'action');
        if (has('r51_viewer_loaded') && !has('r51_viewer_lit')) return h('r51_lightViewer', 20, 16, 60, 72, 'action');
        return h('r51_openViewer', 20, 16, 60, 72, 'action');
      }
      if (v === 'hearth') {
        let o = '';
        if (!has('r51_carrier_taken')) o += h('r51_takeCarrier', 12, 20, 26, 28, 'grab');
        if (!has('r51_hearth_open')) o += h('r51_openHearthKeypad', 40, 24, 46, 60, 'action');
        else if (!has('r51_crank_taken')) o += h('r51_takeCrank', 40, 52, 30, 28, 'grab');
        else o += h('r51_readEmptyHearth', 40, 28, 44, 52, 'action');
        return o;
      }
      if (v === 'chute') {
        if (!has('r51_chute_crank_in') && !has('r51_chute_open')) return h('r51_seatCrank', 28, 24, 44, 58, 'action');
        if (has('r51_chute_crank_in') && !has('r51_chute_open')) return h('r51_turnCrank', 28, 24, 44, 58, 'action');
        return h('finishEscape', 26, 14, 48, 76, 'action');
      }
    }
    if (r === 52) {
      if (v === 'room') return [h('zoom:radar', 2, 34, 19, 52), h('zoom:plot', 22, 48, 19, 42), h('zoom:locker', 42, 24, 15, 60), h('zoom:console', 58, 42, 20, 44), h('zoom:door', 80, 18, 18, 70)].join('');
      if (v === 'radar') return h('r52_openRadarPlot', 10, 16, 54, 68, 'action') + (!has('r52_keya_taken') ? h('r52_takeKeyA', 64, 60, 26, 28, 'grab') : '');
      if (v === 'plot') return h('r52_openRadarPlot', 10, 18, 52, 66, 'action') + (!has('r52_rod_taken') ? h('r52_takeRod', 62, 62, 26, 28, 'grab') : '');
      if (v === 'locker') {
        if (!has('r52_locker_open')) return h('r52_openLockerKeypad', 22, 16, 56, 72, 'action');
        return !has('r52_keyb_taken') ? h('r52_takeKeyB', 36, 30, 28, 26, 'grab') : h('r52_readEmptyLocker', 24, 20, 52, 60, 'action');
      }
      if (v === 'console') {
        let o = '';
        if (!has('r52_keya_in')) o += h('r52_insertKeyA', 8, 32, 22, 42, 'action');
        if (!has('r52_keyb_in')) o += h('r52_insertKeyB', 70, 32, 22, 42, 'action');
        o += h('r52_openDualConsole', 36, 14, 28, 72, 'action');
        if (has('r52_keya_in') && has('r52_keyb_in')) o = h('r52_openDualConsole', 14, 14, 72, 72, 'action');
        return o;
      }
      if (v === 'door') {
        if (has('r52_door_open')) return h('finishEscape', 26, 12, 48, 78, 'action');
        if (!has('r52_override_on')) return h('r52_tapLockedDoor', 24, 18, 52, 68, 'action');
        if (!has('r52_door_unpinned')) return h('r52_spinWheel', 24, 18, 52, 68, 'action');
        return h('r52_haulDoor', 24, 18, 52, 68, 'action');
      }
    }
    if (r === 53) {
      if (v === 'room') return [h('zoom:rack', 2, 34, 26, 56), h('zoom:chamber', 30, 36, 24, 52), h('zoom:safe', 56, 36, 20, 50), h('zoom:door', 78, 18, 19, 68)].join('');
      if (v === 'rack') return h('r53_openGeigerLog', 32, 14, 36, 54, 'action') + (!has('r53_fuse_taken') ? h('r53_takeFuse', 10, 58, 28, 30, 'grab') : '') + (!has('r53_busbar_taken') ? h('r53_takeBusbar', 62, 58, 28, 30, 'grab') : '');
      if (v === 'chamber') {
        if (!has('r53_bridge_in') && !has('r53_chamber_lit')) return h('r53_clampBridge', 18, 16, 64, 72, 'action');
        if (has('r53_bridge_in') && !has('r53_chamber_lit')) return h('r53_throwSwitch', 18, 16, 64, 72, 'action');
        return h('r53_openCloudChamber', 18, 16, 64, 72, 'action');
      }
      if (v === 'safe') {
        if (!has('r53_safe_open')) return h('r53_openSafeKeypad', 22, 16, 56, 72, 'action');
        return !has('r53_key_taken') ? h('r53_takeKey', 35, 58, 28, 24, 'grab') : h('r53_readEmptySafe', 24, 20, 52, 60, 'action');
      }
      if (v === 'door') {
        if (!has('r53_door_key_in') && !has('r53_door_open')) return h('r53_insertKey', 26, 56, 18, 24, 'action');
        if (has('r53_door_key_in') && !has('r53_door_open')) return h('r53_turnKey', 26, 56, 18, 24, 'action');
        return h('finishEscape', 28, 12, 44, 78, 'action');
      }
    }
    if (r === 54) {
      if (v === 'room') return [h('zoom:bench', 2, 46, 20, 44), h('zoom:thermo', 23, 28, 16, 48), h('zoom:grid', 40, 26, 20, 58), h('zoom:heater', 61, 32, 16, 48), h('zoom:door', 79, 18, 18, 68)].join('');
      if (v === 'bench') return h('r54_readCryoProtocol', 10, 18, 52, 66, 'action') + (!has('r54_battery_taken') ? h('r54_takeBattery', 62, 58, 26, 28, 'grab') : '');
      if (v === 'thermo') {
        if (!has('r54_thermo_open')) return h('r54_openThermostat', 20, 16, 60, 70, 'action');
        return h('r54_openThermostat', 20, 12, 60, 40, 'action') + (!has('r54_cartridge_taken') ? h('r54_takeCartridge', 34, 54, 32, 28, 'grab') : '');
      }
      if (v === 'grid') return h('r54_openSeedGrid', 12, 14, 52, 72, 'action') + (has('r54_grid_open') && !has('r54_keycard_taken') ? h('r54_takeKeycard', 71, 62, 27, 26, 'grab') : '');
      if (v === 'heater') {
        if (!has('r54_deicer_in') && !has('r54_door_defrosted')) return h('r54_plugDeicer', 22, 18, 56, 68, 'action');
        if (has('r54_deicer_in') && !has('r54_door_defrosted')) return h('r54_toggleDeicer', 22, 18, 56, 68, 'action');
        return h('r54_readHeaterOn', 22, 18, 56, 68, 'action');
      }
      if (v === 'door') {
        if (!has('r54_door_card_in') && !has('r54_door_open')) return h('r54_insertKeycard', 76, 42, 18, 34, 'action');
        if (has('r54_door_card_in') && !has('r54_door_open')) return h('r54_openDoor', 76, 42, 18, 34, 'action');
        return h('finishEscape', 26, 12, 46, 78, 'action');
      }
    }
    if (r === 55) {
      if (v === 'room') return [h('zoom:desk', 2, 48, 21, 44), h('zoom:blinds', 24, 18, 17, 56), h('zoom:board', 42, 22, 18, 52), h('zoom:cabinet', 61, 38, 17, 50), h('zoom:door', 80, 18, 17, 68)].join('');
      if (v === 'desk') return h('r55_readCaseSummary', 10, 18, 50, 66, 'action') + (!has('r55_pad_taken') ? h('r55_takePad', 49, 44, 26, 34, 'grab') : '');
      if (v === 'blinds') return h('r55_openBlinds', 16, 12, 68, 76, 'action');
      if (v === 'board') return h('r55_openCaseBoard', 10, 12, 56, 74, 'action') + (!has('r55_pencil_taken') ? h('r55_takePencil', 54, 76, 32, 16, 'grab') : '');
      if (v === 'cabinet') {
        if (!has('r55_drawer_open')) return h('r55_openDrawerKeypad', 20, 16, 60, 70, 'action');
        if (!has('r55_strongbox_open')) return h('r55_readAffidavits', 14, 14, 36, 70, 'action') + h('r55_openStrongboxKeypad', 52, 14, 36, 70, 'action');
        return h('r55_readAffidavits', 14, 16, 32, 66, 'action') + (!has('r55_key_taken') ? h('r55_takeOfficeKey', 54, 72, 28, 20, 'grab') : '');
      }
      if (v === 'door') {
        if (!has('r55_door_key_in') && !has('r55_door_open')) return h('r55_insertKey', 26, 50, 16, 24, 'action');
        if (has('r55_door_key_in') && !has('r55_door_open')) return h('r55_turnKey', 26, 50, 16, 24, 'action');
        return h('finishEscape', 26, 12, 46, 78, 'action');
      }
    }
    if (r === 56) {
      if (v === 'room') return [h('zoom:tapedeck', 2, 34, 19, 54), h('zoom:console', 22, 46, 22, 44), h('zoom:rack', 45, 28, 16, 56), h('zoom:patch', 62, 32, 17, 52), h('zoom:door', 81, 18, 16, 68)].join('');
      if (v === 'tapedeck') return h('r56_readEngineerSheet', 10, 18, 52, 66, 'action') + (!has('r56_cable_taken') ? h('r56_takeCable', 62, 60, 26, 28, 'grab') : '');
      if (v === 'console') return h('r56_openConsole', 12, 16, 76, 70, 'action');
      if (v === 'rack') {
        if (!has('r56_rack_open')) return h('r56_openRackKeypad', 20, 16, 60, 72, 'action');
        return h('r56_readSignalDiagram', 14, 14, 34, 68, 'action') + (!has('r56_plug_taken') ? h('r56_takePlug', 34, 60, 32, 20, 'grab') : '');
      }
      if (v === 'patch') {
        if (!has('r56_cable_wired') && !has('r56_relay_tripped')) return h('r56_wireCable', 14, 14, 72, 72, 'action');
        if (has('r56_cable_wired') && !has('r56_relay_tripped')) return h('r56_openPatchFromProp', 14, 14, 72, 72, 'action');
        return h('r56_openPatch', 12, 14, 52, 72, 'action') + (!has('r56_key_taken') ? h('r56_takeAirlockKey', 62, 50, 25, 26, 'grab') : '');
      }
      if (v === 'door') {
        if (!has('r56_door_key_in') && !has('r56_door_open')) return h('r56_insertKey', 34, 37, 15, 22, 'action');
        if (has('r56_door_key_in') && !has('r56_door_open')) return h('r56_turnKey', 34, 37, 15, 22, 'action');
        return h('finishEscape', 26, 12, 46, 78, 'action');
      }
    }
    if (r === 57) {
      if (v === 'room') return [h('zoom:table', 2, 48, 22, 42), h('r57_openMirrorSpec', 25, 20, 16, 56, 'action'), h('zoom:cabinet', 42, 34, 16, 52), h('zoom:mannequin', 59, 24, 19, 64), h('zoom:door', 80, 18, 17, 68)].join('');
      if (v === 'table') return h('r57_openPatternTable', 10, 16, 54, 68, 'action') + (!has('r57_hook_taken') ? h('r57_takeHook', 64, 60, 26, 28, 'grab') : '');
      if (v === 'cabinet') {
        if (!has('r57_cabinet_open')) return h('r57_openCabinetKeypad', 20, 16, 60, 72, 'action');
        return !has('r57_handle_taken') ? h('r57_takeHandle', 36, 33, 28, 22, 'grab') : h('r57_readEmptyCabinet', 24, 20, 52, 60, 'action');
      }
      if (v === 'mannequin') {
        if (!has('r57_dials_aligned')) return h('r57_openMannequinDials', 20, 14, 60, 72, 'action');
        if (!has('r57_hook_in') && !has('r57_mannequin_open')) return h('r57_slipHook', 20, 14, 60, 72, 'action');
        if (has('r57_hook_in') && !has('r57_mannequin_open')) return h('r57_leverClasp', 20, 14, 60, 72, 'action');
        return (!has('r57_key_taken') ? h('r57_takeSalonKey', 34, 42, 32, 30, 'grab') : h('r57_readEmptyMannequin', 24, 18, 52, 62, 'action'));
      }
      if (v === 'door') {
        if (!has('r57_door_key_in') && !has('r57_door_open')) return h('r57_insertKey', 27, 28, 16, 28, 'action');
        if (has('r57_door_key_in') && !has('r57_door_open')) return h('r57_turnKey', 27, 28, 16, 28, 'action');
        return h('finishEscape', 26, 12, 46, 78, 'action');
      }
    }
    if (r === 58) {
      if (v === 'room') return [h('zoom:island', 2, 48, 22, 44), h('r58_openRecipeLedger', 25, 24, 18, 56, 'action'), h('zoom:pantry', 44, 28, 16, 56), h('zoom:sousvide', 61, 42, 17, 46), h('zoom:door', 80, 18, 17, 68)].join('');
      if (v === 'island') return h('r58_openRecipeLedger', 10, 18, 52, 66, 'action') + (!has('r58_handle_taken') ? h('r58_takeHandle', 62, 60, 26, 28, 'grab') : '');
      if (v === 'pantry') {
        if (!has('r58_pantry_open')) return h('r58_openPantryKeypad', 20, 16, 60, 72, 'action');
        return !has('r58_cord_taken') ? h('r58_takeCord', 36, 26, 28, 24, 'grab') : h('r58_readEmptyPantry', 24, 20, 52, 60, 'action');
      }
      if (v === 'sousvide') {
        if (!has('r58_cord_in') && !has('r58_wax_melted')) return h('r58_plugCord', 18, 16, 64, 70, 'action');
        if (has('r58_cord_in') && !has('r58_wax_melted')) return h('r58_openSousVideFromProp', 18, 16, 64, 70, 'action');
        return h('r58_openSousVide', 12, 16, 44, 70, 'action') + (!has('r58_pin_taken') ? h('r58_takePin', 60, 68, 26, 24, 'grab') : '');
      }
      if (v === 'door') {
        if (!has('r58_door_latch_in') && !has('r58_door_open')) return h('r58_boltHandle', 25, 52, 20, 24, 'action');
        if (has('r58_door_latch_in') && !has('r58_door_open')) return h('r58_pullHandle', 25, 52, 20, 24, 'action');
        return h('finishEscape', 26, 12, 46, 78, 'action');
      }
    }
    return '';
  }

  function getNextHint(state, has, L) {
    const r = state.room;
    if (r === 49) {
      if (!has('r49_ring_taken')) return { text: L('Zoom into the punch-card hopper on the left — collect the red Write-Enable Ring & inspect the jammed 5×8 Hollerith card!', '点左侧穿孔卡片槽放大——拾取红色「塑料写允许环」并查看卡住的 5×8 穿孔卡片！'), spot: { view: 'room', x: 11, y: 66 } };
      if (!has('r49_parity_fixed')) return { text: L('2D even-parity check: Row 3 has 5 ones (ODD) and Col 5 (value 4) has 3 ones (ODD). Flip bit (Row 3, Col 5) to decode 7-bit ASCII 55·50·57·52 → 7294!', '二维偶校验：第 3 行有 5 个 1（奇），第 5 列（位权 4）有 3 个 1（奇）。翻转（第 3 行、第 5 列）还原 7 位 ASCII 55·50·57·52 → 7294！'), spot: { view: 'hopper', x: 38, y: 50 } };
      if (!has('r49_terminal_open')) return { text: L('Zoom into the under-desk terminal vault and enter the corrected ASCII code 7294!', '点桌下终端磁带柜放大，输入校正后的 4 位 ASCII 密码 7294！'), spot: { view: 'room', x: 30, y: 65 } };
      if (!has('r49_tape_taken')) return { text: L('Collect the 10.5-Inch Magnetic Tape Reel from the unlocked terminal vault!', '从打开的桌下磁带柜取出「10.5英寸磁带盘」！'), spot: { view: 'terminal', x: 50, y: 62 } };
      if (!has('r49_tape_armed')) return { text: L('Tap 🔍 on 10.5-Inch Tape Reel in toolbox, pick Write-Enable Ring, and snap it into the rear hub ("NO RING, NO WRITE")!', '点道具栏「10.5英寸磁带盘」🔍，选中「塑料写允许环」扣入背面环槽解除禁写互锁！'), spot: null };
      if (!has('r49_tape_mounted') && !has('r49_tape_booted')) return { text: L('Zoom into the 9-track vertical tape drive, pick Armed Tape Reel, and mount it on the supply spindle.', '点立式九轨磁带机放大，选中「装环磁带盘」装上上轴。'), spot: { view: 'room', x: 50, y: 52 } };
      if (!has('r49_tape_booted')) return { text: L('Tap the mounted Armed Tape Reel again to thread the vacuum columns & boot System/68 (prints OCTAL 536)!', '再点一次磁带盘穿入真空柱并引导系统（显示 OCTAL 536）！'), spot: { view: 'tapedrive', x: 50, y: 46 } };
      if (!has('r49_switches_done')) return { text: L('Convert OCTAL 536 to three 3-bit binary triads [4 2 1]: 5=101, 3=011, 6=110 → set console switches to 101 011 110!', '将八进制 536 逐位转为 3 位二进制 [4 2 1]：5=101、3=011、6=110 → 将主控台 9 个开关拨为 101 011 110！'), spot: { view: 'room', x: 69, y: 64 } };
      if (!has('r49_card_taken')) return { text: L('Collect the System Operator Punch Badge ejected from the console!', '拾取主控台弹出的「系统操作员穿孔磁卡」！'), spot: { view: 'console', x: 74, y: 74 } };
      if (!has('r49_door_card_in')) return { text: L('Zoom into the cleanroom steel exit door, pick Operator Punch Badge, and insert it into the card slot.', '点右侧防尘门放大，选中「系统操作员穿孔磁卡」插入读卡槽。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the inserted Operator Punch Badge again to release the magnetic bolt and exit System/68!', '再点一次操作员磁卡解除电磁门栓，走出 1968 大型机磁带室！'), spot: { view: 'door', x: 64, y: 54 } };
    }
    if (r === 50) {
      if (!has('r50_wheel_taken')) return { text: L('Zoom into the North Atlantic isobar chart on the left — study the 4 sectors & collect Cast-Iron Valve Handwheel.', '点左侧北大西洋等压线图放大——查看四扇区梯度并拾取「铸铁气阀手轮」。'), spot: { view: 'room', x: 12, y: 54 } };
      if (!has('r50_gasket_taken')) return { text: L('Zoom into the balloon gantry — read the PV=nRT buoyancy plaque & collect Copper Seal Gasket.', '点气象气球配重架放大——阅读理想气体浮力铭牌并拾取「紫铜密封垫圈」。'), spot: { view: 'room', x: 34, y: 55 } };
      if (!has('r50_valve_sealed')) return { text: L('Tap 🔍 on Valve Handwheel in toolbox, pick Copper Seal Gasket, and seat the leak-proof helium seal!', '点道具栏「铸铁气阀手轮」🔍，选中「紫铜密封垫圈」拼装成「密封调压阀轮」！'), spot: null };
      if (!has('r50_valve_seated') && !has('r50_balloon_inflated')) return { text: L('Zoom into the helium manifold, pick Sealed Regulator Valve, and seat it onto the regulator stem.', '点氦气汇流阀放大，选中「密封调压阀轮」装上调压阀杆。'), spot: { view: 'room', x: 54, y: 64 } };
      if (!has('r50_balloon_inflated')) return { text: L('Gross lift = 750+2250 = 3000 g → n = 3000/25 = 120 mol → P = (120×2500)/60 = 5000 kPa! Dial 5000 kPa & open helium!', '总浮力=750+2250=3000 g → n=3000/25=120 mol → P=(120×2500)/60=5000 kPa！调至 5000 kPa 充气升球！'), spot: { view: 'manifold', x: 50, y: 52 } };
      if (!has('r50_barometer_open')) return { text: L('Gradients G (hPa/100km): S1=4, S2=10, S3=8, S4=5 → steepest order 2-3-4-1; sum=27 → 988+27 = 1015 hPa! Set 2-3-4-1 & 1015 on the barometer!', '四区梯度（hPa/百公里）：S1=4、S2=10、S3=8、S4=5 → 最陡序 2-3-4-1；和=27 → 988+27=1015 hPa！设定气压计！'), spot: { view: 'room', x: 70, y: 56 } };
      if (!has('r50_key_taken')) return { text: L('Collect the Cavern Bulkhead Key released from the Fortin mercury barometer cistern!', '拾取福廷水银气压计暗槽弹出的「洞库防爆门钥匙」！'), spot: { view: 'barometer', x: 72, y: 74 } };
      if (!has('r50_door_key_in')) return { text: L('Zoom into the concrete bulkhead door, pick Cavern Bulkhead Key, and insert it.', '点右侧防爆门放大，选中「洞库防爆门钥匙」插入锁孔。'), spot: { view: 'room', x: 89, y: 54 } };
      return { text: L('Tap the seated Bulkhead Key again to unlatch the meteorological cavern door and escape!', '再点一次钥匙旋开洞库防爆门逃脱！'), spot: { view: 'door', x: 42, y: 58 } };
    }
    if (r === 51) {
      if (!has('r51_fiche_taken')) return { text: L('Zoom into the walnut desk — read the Dispatch Filtering Memo & collect Diplomatic Microfiche Film.', '点左侧大使书桌放大——阅读密电筛选备忘并拾取「外交缩微平片」。'), spot: { view: 'room', x: 13, y: 68 } };
      if (!has('r51_carrier_taken')) return { text: L('Zoom into the carved marble hearth and collect the Microfiche Glass Carrier from the mantel.', '点大理石壁炉放大，从炉台拾取「缩微玻璃载片夹」。'), spot: { view: 'room', x: 69, y: 54 } };
      if (!has('r51_fiche_framed')) return { text: L('Tap 🔍 on Glass Carrier in toolbox, pick Microfiche Film, and sandwich it flat into Framed Microfiche!', '点道具栏「缩微玻璃载片夹」🔍，选中「外交缩微平片」装帧成「装帧缩微载片」！'), spot: null };
      if (!has('r51_viewer_loaded') && !has('r51_viewer_lit')) return { text: L('Zoom into the desktop microfiche reader, pick Framed Microfiche, and slide it into the optical platen.', '点缩微胶片阅读器放大，选中「装帧缩微载片」滑入玻璃载片台。'), spot: { view: 'room', x: 50, y: 64 } };
      if (!has('r51_viewer_lit')) return { text: L('Tap the loaded microfiche carrier again to ignite the amber halogen lamp & project all 6 cables!', '再点一次载片夹点亮琥珀卤素灯投影全部六份外交密电！'), spot: { view: 'viewer', x: 50, y: 56 } };
      if (!has('r51_cables_filtered')) return { text: L('Select ONLY the 4 cables marked TOP SECRET & VIENNA (Mar 04, Jun 12, Sep 22, Dec 08) — skip CONFIDENTIAL & BERN!', '仅勾选同时标为 TOP SECRET 与 VIENNA 的 4 份密电（3月、6月、9月、12月），忽略 CONFIDENTIAL 与 BERN！'), spot: { view: 'viewer', x: 50, y: 50 } };
      if (!has('r51_hearth_open')) return { text: L('Look up P-L-W in Treatise on Vienna Protocol: (14-2-3)=seven, (27-1-5)=four, (42-3-2)=nine, (68-2-4)=two → enter 7492 on the marble hearth!', '查《维也纳礼宾条约》页-行-词：(14-2-3)=seven、(27-1-5)=four、(42-3-2)=nine、(68-2-4)=two → 在壁炉密码盘输入 7492！'), spot: { view: 'room', x: 69, y: 56 } };
      if (!has('r51_crank_taken')) return { text: L('Collect the Iron Flue Ratchet Crank from the opened hearth brass cubby!', '从打开的壁炉黄铜暗格拾取「烟道棘轮摇柄」！'), spot: { view: 'hearth', x: 54, y: 66 } };
      if (!has('r51_chute_crank_in')) return { text: L('Zoom into the fireplace extraction chute, pick Flue Ratchet Crank, and seat it on the square gear arbor.', '点右侧壁炉暗道放大，选中「烟道棘轮摇柄」套上方轴。'), spot: { view: 'room', x: 89, y: 58 } };
      return { text: L('Tap the seated Flue Ratchet Crank again to rotate 180° and pivot the cast-iron fireback open!', '再点一次摇柄旋转 180° 推开铸铁炉背板进入逃生暗道！'), spot: { view: 'chute', x: 50, y: 54 } };
    }
    if (r === 52) {
      if (!has('r52_keya_taken')) return { text: L('Zoom into the green PPI radar scope — record T=00 (80 km, 000°) & T=01 (40 km, 060°) and grab Commander Key A.', '点左侧 PPI 雷达屏幕放大——记下 T=00（80 km, 000°）与 T=01（40 km, 060°）并拾取「指挥官A号启动钥匙」。'), spot: { view: 'room', x: 11, y: 58 } };
      if (!has('r52_rod_taken')) return { text: L('Zoom into the polar plotting table — inspect the intercept geometry & collect Telescoping Linkage Rod.', '点极坐标标绘台放大——研读矢量拦截图并拾取「伸缩机械同步连杆」。'), spot: { view: 'room', x: 31, y: 68 } };
      if (!has('r52_locker_open')) return { text: L('P0=(0,80), P1=(20√3,20) → v=(+20√3,-60) → P2=(40√3,-40): Range 080 km, Azimuth 120° → enter 120080 on the steel locker!', 'P0=(0,80)、P1=(20√3,20) → v=(+20√3,-60) → P2=(40√3,-40)：方位 120°、距离 080 km → 钢柜输入 120080！'), spot: { view: 'room', x: 49, y: 54 } };
      if (!has('r52_keyb_taken')) return { text: L('Collect Deputy Officer Key B from the unlocked NORAD steel locker!', '从打开的装备柜取出「副官B号启动钥匙」！'), spot: { view: 'locker', x: 50, y: 62 } };
      if (!has('r52_keyb_linked')) return { text: L('Tap 🔍 on Deputy Key B in toolbox, pick Telescoping Linkage Rod, and assemble Linkage-Armed Key B!', '点道具栏「副官B号启动钥匙」🔍，选中「伸缩机械同步连杆」组成「连杆联动B号钥匙」！'), spot: null };
      if (!has('r52_keya_in') || !has('r52_keyb_in')) return { text: L('Zoom into the dual-operator launch console and insert BOTH Commander Key A (left) and Linkage-Armed Key B (right)!', '点双人启动控制台放大，分别插入左侧「指挥官A号启动钥匙」与右侧「连杆联动B号钥匙」！'), spot: { view: 'room', x: 68, y: 64 } };
      if (!has('r52_override_on')) return { text: L('v=(+20√3 E, -60 N) → Heading 150°; P1·v = 0 so CPA is at T=01 (40 km)! Dial Heading 150° & CPA 40 km, then engage sync turn!', '速度矢量朝南偏东 30° 即航向 150°；P1·v=0 证最近交会距为 40 km！拨至 150° / 40 km 并双钥同步旋开！'), spot: { view: 'console', x: 50, y: 50 } };
      if (!has('r52_door_unpinned')) return { text: L('Green override active! Zoom into the steel blast door and spin the spoked handwheel.', '绿灯解除已生效！点右侧防爆门放大，旋动手轮解除闭锁。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the unpinned blast door again to haul it open into the exit shaft!', '再点一次重型防爆门奋力拉开走出冷战地堡！'), spot: { view: 'door', x: 50, y: 50 } };
    }
    if (r === 53) {
      if (!has('r53_fuse_taken') || !has('r53_busbar_taken')) return { text: L('Zoom into the shielding rack & Geiger bench — read the CPM shielding log and collect BOTH Ceramic Coil Fuse & Copper Busbar!', '点左侧屏蔽板架与盖革台放大——查阅 CPM 衰减表并同时拾取「陶瓷高压线圈保险丝」与「紫铜励磁汇流排」！'), spot: { view: 'room', x: 15, y: 60 } };
      if (!has('r53_bridge_built')) return { text: L('Tap 🔍 on Ceramic Coil Fuse in toolbox, pick Copper Busbar, and clip together the Helmholtz Bridge!', '点道具栏「陶瓷高压线圈保险丝」🔍，选中「紫铜励磁汇流排」卡合为「亥姆霍兹励磁桥」！'), spot: null };
      if (!has('r53_bridge_in') && !has('r53_chamber_lit')) return { text: L('Zoom into the Wilson cloud chamber, pick Helmholtz Bridge, and clamp it onto the coil binding posts.', '点威尔逊云室放大，选中「亥姆霍兹励磁桥」卡上励磁线圈接线柱。'), spot: { view: 'room', x: 42, y: 62 } };
      if (!has('r53_chamber_lit')) return { text: L('Tap the clamped Helmholtz Bridge again to throw the knife switch & illuminate the 4 particle tracks!', '再点一次励磁桥合闸通电，点亮弧光灯显现四条粒子雾迹！'), spot: { view: 'chamber', x: 50, y: 56 } };
      if (!has('r53_tracks_classified')) return { text: L('Inward B, upward v: +q bends LEFT (r ∝ m/q) → #9 wide LEFT = Alpha, #4 medium LEFT = Proton; #7 RIGHT = Beta−; #2 pair V-fork = Gamma!', 'B 向内、粒子向上：正电左偏（半径正比 m/q）→ #9 宽左弧=Alpha、#4 中左弧=Proton；#7 右偏=Beta−；#2 直线分叉=Gamma！'), spot: { view: 'chamber', x: 50, y: 50 } };
      if (!has('r53_safe_open')) return { text: L('Increasing shielding order Paper→Al→Cu→Pb = Alpha(#9) → Proton(#4) → Beta−(#7) → Gamma(#2) → enter 9472 on the lead safe!', '按屏蔽递增序 纸→铝→铜→铅 = Alpha(#9)→Proton(#4)→Beta−(#7)→Gamma(#2) → 铅衬保险柜输入 9472！'), spot: { view: 'room', x: 66, y: 60 } };
      if (!has('r53_key_taken')) return { text: L('Collect the Shielded Lab Master Key from inside the opened lead isotope safe!', '从打开的铅衬保险柜取出「核物理实验室总钥匙」！'), spot: { view: 'safe', x: 50, y: 62 } };
      if (!has('r53_door_key_in')) return { text: L('Zoom into the lead-clad lab exit door, pick Shielded Lab Key, and insert it.', '点右侧辐射屏蔽钢门放大，选中「核物理实验室总钥匙」插入锁孔。'), spot: { view: 'room', x: 88, y: 52 } };
      return { text: L('Tap the inserted Lab Master Key again to retract the bolt and exit the 1958 physics basement!', '再点一次总钥匙旋开铅衬钢门逃脱！'), spot: { view: 'door', x: 42, y: 58 } };
    }
    if (r === 54) {
      if (!has('r54_battery_taken')) return { text: L('Zoom into the cryo-bench — read the Kelvin & Latin-square protocols and grab the 24V Cryo Lithium Battery.', '点左侧低温工作台放大——阅读开尔文温控与拉丁方规程并拾取「24V耐寒锂电池组」。'), spot: { view: 'room', x: 12, y: 66 } };
      if (!has('r54_thermo_open')) return { text: L('K = C + 273: Seed = −18+273 = 255 K, Buffer = −3+273 = 270 K, De-Icer = +39+273 = 312 K! Set dials to 255 / 270 / 312!', 'K = °C + 273：种子库 255 K、缓冲闸 270 K、除霜圈 312 K！将温控仪三盘拨至 255 / 270 / 312！'), spot: { view: 'room', x: 31, y: 52 } };
      if (!has('r54_cartridge_taken')) return { text: L('Collect the Thermal De-Icer Cartridge from the unlocked thermostat bay!', '拾取温控仪弹出暗格里的「电热除霜芯」！'), spot: { view: 'thermo', x: 50, y: 66 } };
      if (!has('r54_deicer_built')) return { text: L('Tap 🔍 on De-Icer Cartridge in toolbox, pick 24V Cryo Battery, and snap together the Powered De-Icer!', '点道具栏「电热除霜芯」🔍，选中「24V耐寒锂电池组」组装成「通电除霜装置」！'), spot: null };
      if (!has('r54_deicer_in') && !has('r54_door_defrosted')) return { text: L('Zoom into the wall heater junction box, pick Powered De-Icer, and clamp it into the socket.', '点除霜接线盒放大，选中「通电除霜装置」接入插座。'), spot: { view: 'room', x: 69, y: 56 } };
      if (!has('r54_door_defrosted')) return { text: L('Tap the plugged Powered De-Icer again to flip the amber toggle and thaw the frosted blast-door card reader!', '再点一次除霜装置合闸通电，融化防爆门读卡器上的厚重冻霜！'), spot: { view: 'heater', x: 50, y: 54 } };
      if (!has('r54_grid_open')) return { text: L('Unique 4×4 Latin-quadrant grid: Row 1 [W B R O], Row 2 [R O W B], Row 3 [B W O R], Row 4 [O R B W]!', '唯一 4×4 四宫格拉丁方：第一行 [W B R O]、第二行 [R O W B]、第三行 [B W O R]、第四行 [O R B W]！'), spot: { view: 'room', x: 50, y: 54 } };
      if (!has('r54_keycard_taken')) return { text: L('Collect the Cryo-Override Keycard released from the solved 4×4 seed drawer array!', '拾取解开谷物标本阵后弹出的「低温库门禁卡」！'), spot: { view: 'grid', x: 74, y: 76 } };
      if (!has('r54_door_card_in')) return { text: L('Zoom into the thawed insulated blast hatch, pick Cryo Keycard, and insert it into the reader.', '点右侧已解冻的防爆舱门放大，选中「低温库门禁卡」插入读卡槽。'), spot: { view: 'room', x: 88, y: 52 } };
      return { text: L('Tap the inserted Cryo Keycard again to release the pneumatic compression seal and exit the permafrost vault!', '再点一次门禁卡解除气密压锁，走出北极种子低温库！'), spot: { view: 'door', x: 64, y: 52 } };
    }
    if (r === 55) {
      if (!has('r55_pad_taken')) return { text: L('Zoom into the mahogany desk and collect the Indented Legal Notepad!', '点左侧红木书桌放大，拾取「压痕黄色便签纸」！'), spot: { view: 'room', x: 12, y: 68 } };
      if (!has('r55_pencil_taken')) return { text: L('Zoom into the cork evidence board — inspect the 5 hard exhibits & grab the 4B Charcoal Pencil.', '点软木案情板放大——查看五份硬物证并拾取「4B软炭绘图铅笔」。'), spot: { view: 'room', x: 51, y: 48 } };
      if (!has('r55_memo_rubbed')) return { text: L('Tap 🔍 on Indented Notepad in toolbox, pick 4B Charcoal Pencil, and rub sideways to reveal the 45° venetian-blind clue!', '点道具栏「压痕黄色便签纸」🔍，选中「4B软炭绘图铅笔」涂抹显出 45° 百叶窗线索！'), spot: null };
      if (!has('r55_blinds_aligned')) return { text: L('Zoom into the metal venetian blinds: (1) unhook the cord cleat, then (2) tilt slats to exactly 45°!', '点金属百叶窗放大：先（1）解开拉绳壁钩，再（2）将叶片倾角调至正好 45°！'), spot: { view: 'room', x: 32, y: 46 } };
      if (!has('r55_drawer_open')) return { text: L('Amber neon bands at 45° light unpinned digits 8-3-1-6 top-to-bottom (skip red-pinned 4 & 9) → enter 8316 on the oak cabinet!', '45° 琥珀霓虹光带自上而下照亮无红钉数字 8-3-1-6（跳过红钉 4 和 9）→ 档案柜输入 8316！'), spot: { view: 'room', x: 69, y: 62 } };
      if (!has('r55_strongbox_open')) return { text: L('Hugo (#9) is refuted chronologically by Drawbridge #7 (9:50), Switchboard #5 (10:02), & Weather #3 (10:10) → enter 7539 on the strongbox!', '说谎者雨果（#9）被三份物证按时间驳倒：吊桥记录 #7（9:50）、总机单 #5（10:02）、气象报 #3（10:10）→ 铁盒输入 7539！'), spot: { view: 'cabinet', x: 68, y: 50 } };
      if (!has('r55_key_taken')) return { text: L('Collect the Corridor Office Key from the unlocked strongbox!', '从打开的铁盒里拾取「事务所走廊钥匙」！'), spot: { view: 'cabinet', x: 50, y: 66 } };
      if (!has('r55_door_key_in')) return { text: L('Zoom into the frosted-glass corridor door, pick Corridor Office Key, and insert it.', '点右侧磨砂玻璃走廊门放大，选中「事务所走廊钥匙」插入锁孔。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the inserted Office Key again to turn the night-latch and step into rainy 1947 Los Angeles!', '再点一次钥匙旋开暗锁，步出雨夜 1947 洛杉矶走廊！'), spot: { view: 'door', x: 40, y: 58 } };
    }
    if (r === 56) {
      if (!has('r56_cable_taken')) return { text: L('Zoom into the 2-inch tape deck — read the Engineer Sheet & grab Shielded Audio Cable.', '点左侧两英寸母带机放大——阅读录音师工作单并拾取「屏蔽音频线」。'), spot: { view: 'room', x: 11, y: 60 } };
      if (!has('r56_carriers_found')) return { text: L('Solo all 8 console tracks to find the 4 CARRIER channels: Ch2(+3), Ch4(+6), Ch6(+5), Ch7(+4) → code 2467 & gain +18 dB!', '在八轨调音台独奏找出四路 CARRIER 载波通道：Ch2(+3)、Ch4(+6)、Ch6(+5)、Ch7(+4) → 密码 2467、总增益 +18 dB！'), spot: { view: 'room', x: 33, y: 68 } };
      if (!has('r56_rack_open')) return { text: L('Zoom into the outboard compressor rack and dial the 4 CARRIER channels in order: 2467!', '点机架压限器柜放大，按升序输入四路载波通道号 2467！'), spot: { view: 'room', x: 53, y: 56 } };
      if (!has('r56_plug_taken')) return { text: L('Read the Signal-Flow Diagram & collect the Brass 1/4-Inch TRS Plug from the unlocked rack!', '阅读信号流路由图并拾取机架柜内的「黄铜6.35mm音频插头」！'), spot: { view: 'rack', x: 50, y: 62 } };
      if (!has('r56_cable_soldered')) return { text: L('Tap 🔍 on Shielded Audio Cable in toolbox, pick Brass TRS Plug, and crimp the Soldered TRS Cable!', '点道具栏「屏蔽音频线」🔍，选中「黄铜6.35mm音频插头」压接成「修复6.35mm跳线」！'), spot: null };
      if (!has('r56_cable_wired') && !has('r56_relay_tripped')) return { text: L('Zoom into the TT patch-bay matrix, pick Soldered TRS Cable, and plug it in to complete the 4-cable chain.', '点跳线矩阵板放大，选中「修复6.35mm跳线」接入接口面板。'), spot: { view: 'room', x: 70, y: 58 } };
      if (!has('r56_relay_tripped')) return { text: L('Route TAPE → PREAMP → EQ → COMP → LOCK (bypass REVERB & BUS), dial compressor threshold to +18 dB, and trigger relay!', '按 TAPE → PREAMP → EQ → COMP → LOCK 路由（旁路 REVERB 与 BUS），将压限阈值拨至 +18 dB 并触发继电器！'), spot: { view: 'patch', x: 50, y: 50 } };
      if (!has('r56_key_taken')) return { text: L('ON AIR extinguished! Collect the Acoustic Airlock Key from the patch-bay relay tray.', 'ON AIR 锁闭灯熄灭！拾取继电器暗格弹出的「隔音气密门钥匙」。'), spot: { view: 'patch', x: 74, y: 74 } };
      if (!has('r56_door_key_in')) return { text: L('Zoom into the heavy acoustic studio door, pick Acoustic Airlock Key, and insert it.', '点右侧隔音气密门放大，选中「隔音气密门钥匙」插入锁芯。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the seated Airlock Key again to drop the acoustic seal and exit Studio B!', '再点一次钥匙解除隔音压栓，走出 1974 B 号录音棚！'), spot: { view: 'door', x: 40, y: 58 } };
    }
    if (r === 57) {
      if (!has('r57_hook_taken')) return { text: L('Zoom into the oak pattern table — collect Ivory Hook Blade & align all 4 tailoring balance notches!', '点左侧橡木裁剪台放大——拾取「象牙暗扣钩头」并按平衡缺口拼接四张纸样！'), spot: { view: 'room', x: 13, y: 68 } };
      if (!has('r57_patterns_aligned')) return { text: L('Align Single(Bust 37"), Double(Waist 26"), Triple(Sleeve 24"), Diamond(Shoulder 15") notches on the cutting table → cabinet code 3726!', '在裁剪台拼接单缺口(胸37")、双缺口(腰26")、三缺口(袖24")、菱形(肩15") → 缝纫柜密码 3726！'), spot: { view: 'table', x: 38, y: 50 } };
      if (!has('r57_cabinet_open')) return { text: L('Zoom into the gilded sewing cabinet and enter [Bust in][Waist in] = 3726!', '点鎏金缝纫柜放大，输入胸围与腰围英寸数 3726！'), spot: { view: 'room', x: 50, y: 60 } };
      if (!has('r57_handle_taken')) return { text: L('Collect the Turned Ebony Ferrule Handle from the unlocked sewing cabinet!', '从打开的鎏金缝纫柜拾取「黑檀木旋纹握柄」！'), spot: { view: 'cabinet', x: 50, y: 62 } };
      if (!has('r57_hook_built')) return { text: L('Tap 🔍 on Ivory Hook Blade in toolbox, pick Ebony Ferrule Handle, and assemble the Couture Bust Clasp Tool!', '点道具栏「象牙暗扣钩头」🔍，选中「黑檀木旋纹握柄」拼装成「高定胸衣暗扣起子」！'), spot: null };
      if (!has('r57_dials_aligned')) return { text: L('Multiply by 2.54 cm/in (see Mirror Spec): 37→94 cm, 26→66 cm, 24→61 cm, 15→38 cm! Set mannequin dials to 94-66-61-38!', '乘以 2.54 cm/in（见鎏金试衣镜卡）：37→94、26→66、24→61、15→38 cm！将人台公制旋钮拨至 94-66-61-38！'), spot: { view: 'room', x: 68, y: 56 } };
      if (!has('r57_hook_in') && !has('r57_mannequin_open')) return { text: L('Metric catch freed! Pick Bust Clasp Tool and slip it beneath the velvet corset bone on the mannequin.', '公制暗扣松脱！选中「高定胸衣暗扣起子」插入人台丝绒胸骨暗缝。'), spot: { view: 'mannequin', x: 50, y: 52 } };
      if (!has('r57_mannequin_open')) return { text: L('Tap the seated Bust Clasp Tool again to lever open the mahogany couture bust!', '再点一次暗扣起子撬开红木人台暗格！'), spot: { view: 'mannequin', x: 50, y: 52 } };
      if (!has('r57_key_taken')) return { text: L('Collect the Gilded Atelier Salon Key gleaming on crimson velvet inside the split mannequin!', '从裂开的红木人台绯红丝绒槽拾取「鎏金工坊沙龙钥匙」！'), spot: { view: 'mannequin', x: 50, y: 56 } };
      if (!has('r57_door_key_in')) return { text: L('Zoom into the paneled French salon door, pick Gilded Salon Key, and insert it.', '点右侧法式沙龙大门放大，选中「鎏金工坊沙龙钥匙」插入锁孔。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the inserted Gilded Salon Key again to unbolt the atelier doors onto Rue Saint-Honore!', '再点一次钥匙旋开法式沙龙大门步入巴黎圣奥诺雷街！'), spot: { view: 'door', x: 42, y: 58 } };
    }
    if (r === 58) {
      if (!has('r58_handle_taken')) return { text: L('Zoom into the butcher-block prep island — read the Tasting Ledger & Gala Ticket and collect Cast-Brass Freezer Lever.', '点左侧实木料理岛放大——查阅晚宴食谱账簿并拾取「铸铜冷库门把手杆」。'), spot: { view: 'room', x: 13, y: 68 } };
      if (!has('r58_pantry_open')) return { text: L('Scale 6-cover sauce (240+150+90+18 = 498) by 25/6 → 1000+625+375+75 = 2075! Enter 2075 on the dry-store pantry safe!', '将 6 人份酱汁（240+150+90+18=498）按 25/6 等比放大得 1000+625+375+75=2075！干货柜输入 2075！'), spot: { view: 'room', x: 52, y: 56 } };
      if (!has('r58_cord_taken')) return { text: L('Collect the Waterproof Heater Power Cord from the unlocked pantry safe!', '从打开的干货密码柜拾取「防水恒温棒电源线」！'), spot: { view: 'pantry', x: 50, y: 62 } };
      if (!has('r58_cord_in') && !has('r58_wax_melted')) return { text: L('Zoom into the stainless sous-vide bath, pick Heater Power Cord, and seat it into the circulator head.', '点低温慢煮水浴槽放大，选中「防水恒温棒电源线」插入恒温头插座。'), spot: { view: 'room', x: 70, y: 64 } };
      if (!has('r58_wax_melted')) return { text: L('C = (F−32)×5/9: Duck 131°F = 55°C, Egg 149°F = 65°C, Carrots 185°F = 85°C! Program ramp 55 / 65 / 85°C to melt the wax seal!', 'C = (F−32)×5/9：鸭胸 131°F=55°C、蛋黄 149°F=65°C、胡萝卜 185°F=85°C！设三段 55/65/85°C 融蜡！'), spot: { view: 'sousvide', x: 50, y: 50 } };
      if (!has('r58_pin_taken')) return { text: L('Beeswax melted! Collect the Brass Latch Clevis Pin from the steaming water bath.', '蜂蜡筒已融化！从水浴槽拾取「黄铜门闩固定销」。'), spot: { view: 'sousvide', x: 64, y: 68 } };
      if (!has('r58_latch_built')) return { text: L('Tap 🔍 on Freezer Lever in toolbox, pick Latch Clevis Pin, and lock the Complete Brass Freezer Handle!', '点道具栏「铸铜冷库门把手杆」🔍，选中「黄铜门闩固定销」锁定为「完整黄铜冷库门把手」！'), spot: null };
      if (!has('r58_door_latch_in')) return { text: L('Zoom into the walk-in brass cold-room door, pick Complete Freezer Handle, and bolt it onto the cam spindle.', '点右侧黄铜冷库门放大，选中「完整黄铜冷库门把手」装上凸轮轴。'), spot: { view: 'room', x: 89, y: 52 } };
      return { text: L('Tap the bolted Brass Freezer Handle again to pull down, crack the gasket, and complete Wave 6!', '再点一次冷库门把手向下压开气密胶条，完成第六波全部十室通关！'), spot: { view: 'door', x: 42, y: 56 } };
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

    // ===== ROOM 49 OVERLAYS (3) =====
    // 1. r49PunchCard
    if (ov === 'r49PunchCard') {
      const flipped = state.r49ParityFlipped;
      const rows = [
        [1, 0, 1, 1, 0, 1, 1, 1],
        [1, 0, 1, 1, 0, 0, 1, 0],
        [0, 0, 1, 1, 1, flipped ? 0 : 1, 0, 1],
        [1, 0, 1, 1, 0, 1, 0, 0]
      ];
      const lrc = [1, 0, 0, 0, 1, 0, 0, 0];
      const weights = ['P', '64', '32', '16', '8', '4', '2', '1'];
      const colSums = [0, 1, 2, 3, 4, 5, 6, 7].map(c => rows.reduce((s, row) => s + row[c], 0) + lrc[c]);
      const decOf = row => row.slice(1).reduce((acc, b, idx) => acc + b * (64 >> idx), 0);
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>📇 ${L('Hollerith 8-Bit ASCII 2D Parity Card', '霍勒里斯 8 位 ASCII 二维偶校验卡片')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10px;text-align:center;color:#bae6fd;">
            ${L('SPEC: [P | 64 32 16 8 4 2 1] · EVEN row & column parity · ASCII "0"=48 .. "9"=57 · 1 jammed chad!', '规格：[P｜64 32 16 8 4 2 1] · 每行与每列 1 的总数皆须为偶数 · ASCII "0"=48.."9"=57 · 恰好 1 位卡孔错位！')}
          </div>
          <div style="width:100%;overflow-x:auto;">
            <div style="display:grid;grid-template-columns:46px repeat(8,1fr) 72px;gap:4px;align-items:center;text-align:center;font-family:monospace;font-size:10px;">
              <div style="color:var(--muted);">ROW</div>
              ${weights.map((w, c) => `<div style="font-weight:900;color:${colSums[c]%2===0?'var(--gold)':'#f87171'};">${w}<div style="font-size:8px;">C${c}</div></div>`).join('')}
              <div style="color:var(--muted);">PAR / DEC</div>
              ${rows.map((row, ri) => {
                const rSum = row.reduce((a, b) => a + b, 0);
                const rOdd = rSum % 2 !== 0;
                const dVal = decOf(row);
                const ch = (dVal >= 48 && dVal <= 57) ? String.fromCharCode(dVal) : '?';
                return `<div style="font-weight:900;color:${rOdd?'#f87171':'#cbd5e1'};">R${ri + 1}</div>` +
                  row.map((bit, ci) => {
                    const isFixedCell = ri === 2 && ci === 5 && flipped;
                    const highlightErr = rOdd && colSums[ci] % 2 !== 0;
                    const bg = isFixedCell ? 'rgba(74,222,128,.28)' : (highlightErr ? 'rgba(248,113,113,.22)' : (bit ? 'rgba(229,184,105,.18)' : 'rgba(255,255,255,.04)'));
                    const bd = isFixedCell ? '#4ade80' : (highlightErr ? '#f87171' : 'rgba(255,255,255,.18)');
                    return `<button class="top-btn" style="height:34px;padding:0;justify-content:center;font-family:monospace;font-size:13px;font-weight:900;background:${bg};border-color:${bd};color:${bit?'#fde68a':'#94a3b8'};" data-act="r49Bit:${ri}:${ci}">${bit}</button>`;
                  }).join('') +
                  `<div style="font-weight:800;color:${rOdd?'#f87171':'#4ade80'};">${rOdd ? 'ODD' : 'EVN'} · ${dVal}${flipped ? `('${ch}')` : ''}</div>`;
              }).join('')}
              <div style="font-weight:900;color:#94a3b8;">LRC</div>
              ${lrc.map((b, c) => `<div style="padding:5px 0;border-radius:6px;background:rgba(255,255,255,.04);border:1px solid ${colSums[c]%2===0?'rgba(74,222,128,.35)':'#f87171'};color:${colSums[c]%2===0?'#94a3b8':'#f87171'};font-weight:800;">${b}<div style="font-size:8px;">${colSums[c]%2===0?'EVN':'ODD'}</div></div>`).join('')}
              <div style="font-size:9px;color:${flipped?'#4ade80':'#f87171'};font-weight:900;">${flipped ? 'PARITY OK' : 'HALT ERR'}</div>
            </div>
          </div>
          <div style="font-size:11.5px;color:${flipped?'#4ade80':'var(--muted)'};text-align:center;">
            ${flipped ? L('✓ Row 3, Col 5 chad cleared! All rows & columns even → ASCII 55, 50, 57, 52 = 7 2 9 4 for the Terminal Vault!', '✓ 第 3 行第 5 列卡孔已修正！全表偶校验通过 → ASCII 55、50、57、52 = 7 2 9 4，开启桌下终端磁带柜！') : L('Find the single intersection of the ODD row and ODD column, then tap that bit to punch out the jammed chad!', '找出唯一奇校验行与奇校验列的交点位，点击该位清除卡孔错位！')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // 2. inspectTapeReel
    if (ov === 'inspectTapeReel') {
      const forged = has('r49_tape_armed');
      const ready = (state.selected === 'magTapeReel' && state.inv.includes('writeRing')) || (state.selected === 'writeRing' && state.inv.includes('magTapeReel'));
      return combineBox(
        '📼 System/68 9-Track Magnetic Tape Reel', '📼 System/68 九轨磁带盘装环',
        'r49_combineTape', forged ? 'prop_armed_tape' : 'prop_mag_tape', forged, ready,
        'WRITE-ENABLE RING SEATED — READY TO BOOT!', '写允许环已稳固扣入背面环槽——可装机引导！',
        'Rear hub groove empty — "NO RING, NO WRITE" interlock active', '磁带盘背面环槽空缺——「无环禁写」互锁保护中',
        '✋ Ready — tap the tape reel above to snap in the Write-Enable Ring!', '✋ 齐备 — 点击上方磁带盘扣入「塑料写允许环」！',
        'Pick Write-Enable Ring from your right toolbox first, then tap the tape reel above.', '请先在右侧工具箱选中「塑料写允许环」，再点击上方磁带盘组装。'
      );
    }

    // 3. r49BootSwitches
    if (ov === 'r49BootSwitches') {
      const booted = has('r49_tape_booted'), solved = has('r49_switches_done');
      const triads = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
      const octVal = t => (state.r49BootBits[t[0]] ? 4 : 0) + (state.r49BootBits[t[1]] ? 2 : 0) + (state.r49BootBits[t[2]] ? 1 : 0);
      const octStr = triads.map(octVal).join('');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🎛️ ${L('System/68 Octal Boot Switch Register', 'System/68 前面板八进制引导开关寄存器')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:9px 12px;border-radius:10px;background:#081611;border:1.5px solid ${booted?'#4ade80':'#ef4444'};font-family:monospace;text-align:center;">
            <div style="font-size:10px;letter-spacing:1.4px;color:${booted?'#86efac':'#fca5a5'};">${booted ? 'SYS/68 CRT · TAPE READY' : 'PARITY HALT · NO BOOT TAPE MOUNTED'}</div>
            <div style="font-size:15px;font-weight:900;color:${booted?'#4ade80':'#f87171'};margin-top:3px;">${booted ? L('LOAD BOOT REGISTER: OCTAL 536', '加载引导寄存器：八进制 OCTAL 536') : L('MOUNT & THREAD ARMED 9-TRACK TAPE FIRST', '请先在左侧九轨磁带机装入装环磁带并加载')}</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${triads.map((tr, ti) => `<div style="padding:8px 5px;border-radius:10px;background:rgba(255,255,255,.04);border:1.4px solid ${solved?'#4ade80':'rgba(229,184,105,.4)'};text-align:center;">
              <div style="font-family:monospace;font-size:10px;font-weight:900;color:var(--gold);margin-bottom:6px;">${L(`TRIAD ${ti+1}`, `三元组 ${ti+1}`)} = ${octVal(tr)}</div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
                ${tr.map((bitIdx, bi) => {
                  const on = state.r49BootBits[bitIdx];
                  const wt = [4, 2, 1][bi];
                  return `<button class="top-btn" style="height:64px;padding:0;flex-direction:column;justify-content:center;gap:4px;background:${on?'rgba(239,68,68,.28)':'rgba(255,255,255,.06)'};border-color:${on?'#f87171':'rgba(255,255,255,.2)'};" data-act="r49Boot:${bitIdx}" ${solved||!booted?'disabled':''}>
                    <span style="font-family:monospace;font-size:9px;color:var(--muted);">${wt}</span>
                    <strong style="font-family:monospace;font-size:14px;color:${on?'#fef08a':'#94a3b8'};">${on ? '1' : '0'}</strong>
                    <span style="font-size:8px;color:${on?'#4ade80':'#64748b'};">${on ? 'UP' : 'DN'}</span>
                  </button>`;
                }).join('')}
              </div>
            </div>`).join('')}
          </div>
          <div style="font-family:monospace;font-size:12px;color:${solved?'#4ade80':'var(--gold)'};text-align:center;">
            ${solved ? L('✓ OCTAL 536 (101 011 110) LOADED — System Operator Punch Badge ejected!', '✓ 八进制 536（101 011 110）写入成功 —— 系统操作员穿孔磁卡已弹出！') : `${L('Current Register','当前寄存器')}: OCTAL ${octStr} (${state.r49BootBits.map(b => b ? '1' : '0').join('')})`}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 50 OVERLAYS (4) =====
    // 4. r50IsobarChart
    if (ov === 'r50IsobarChart') {
      const sectors = [
        { id: 1, dir: L('Sector 1 (North)', '扇区 1（北）'), p1: 1004, p2: 992, km: 300, col: '#60a5fa' },
        { id: 2, dir: L('Sector 2 (East)', '扇区 2（东）'), p1: 1012, p2: 992, km: 200, col: '#f87171' },
        { id: 3, dir: L('Sector 3 (South)', '扇区 3（南）'), p1: 1008, p2: 996, km: 150, col: '#fb923c' },
        { id: 4, dir: L('Sector 4 (West)', '扇区 4（西）'), p1: 1000, p2: 988, km: 240, col: '#facc15' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>🗺️ ${L('North Atlantic Synoptic Isobar Chart', '北大西洋等压线天气图')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10.5px;text-align:center;color:#bae6fd;">
            ${L('PRESSURE GRADIENT G = ΔP / (Span ÷ 100 km)  [hPa per 100 km]', '气压梯度公式 G = ΔP ÷ (距离 ÷ 100 km)  [单位：hPa / 百公里]')}
          </div>
          <svg viewBox="0 0 340 156" style="width:100%;max-width:340px;height:156px;border-radius:10px;background:#0e1c26;border:1.5px solid #38bdf8;">
            <circle cx="170" cy="78" r="62" fill="none" stroke="rgba(125,211,252,.22)" stroke-width="1.2" stroke-dasharray="4 3"/>
            <circle cx="170" cy="78" r="42" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
            <circle cx="170" cy="78" r="22" fill="rgba(239,68,68,.16)" stroke="#f87171" stroke-width="1.5"/>
            <text x="170" y="82" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="900" font-family="monospace">LOW EYE</text>
            <text x="170" y="16" text-anchor="middle" fill="#60a5fa" font-size="9" font-weight="900" font-family="monospace">S1 N: 1004→992 / 300km</text>
            <text x="275" y="82" text-anchor="middle" fill="#f87171" font-size="9" font-weight="900" font-family="monospace">S2 E: 1012→992</text>
            <text x="275" y="93" text-anchor="middle" fill="#f87171" font-size="8.5" font-family="monospace">/ 200km</text>
            <text x="170" y="148" text-anchor="middle" fill="#fb923c" font-size="9" font-weight="900" font-family="monospace">S3 S: 1008→996 / 150km</text>
            <text x="64" y="82" text-anchor="middle" fill="#facc15" font-size="9" font-weight="900" font-family="monospace">S4 W: 1000→988</text>
            <text x="64" y="93" text-anchor="middle" fill="#facc15" font-size="8.5" font-family="monospace">/ 240km</text>
          </svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%;font-family:monospace;font-size:11px;">
            ${sectors.map(s => `<div style="padding:7px 8px;border-radius:8px;background:rgba(255,255,255,.04);border:1.2px solid ${s.col};">
              <strong style="color:${s.col};">${s.dir}</strong><br/>
              ${s.p1} → ${s.p2} hPa (ΔP=${s.p1 - s.p2})<br/>
              ${L('Span','跨距')}: ${s.km} km
            </div>`).join('')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收起天气图')}</button>
        </div>
      </div></div>`;
    }

    // 5. inspectValveWheel
    if (ov === 'inspectValveWheel') {
      const forged = has('r50_valve_sealed');
      const ready = (state.selected === 'valveWheel' && state.inv.includes('teflonRing')) || (state.selected === 'teflonRing' && state.inv.includes('valveWheel'));
      return combineBox(
        '☸️ Helium Regulator Handwheel Assembly', '☸️ 氦气调压阀轮密封组装',
        'r50_combineValve', forged ? 'prop_sealed_valve' : 'prop_valve_wheel', forged, ready,
        'COPPER SEAL GASKET SEATED WATERTIGHT!', '紫铜密封垫圈已严密压入气阀领口！',
        'Unsealed cast-iron handwheel — leaks helium without Copper Seal Gasket', '铸铁手轮缺少紫铜密封垫圈，充气会漏压',
        '✋ Ready — tap the handwheel above to seat the Copper Seal Gasket!', '✋ 齐备 — 点击上方手轮装入「紫铜密封垫圈」！',
        'Pick Copper Seal Gasket from your right toolbox first, then tap the valve wheel above.', '请先在右侧工具箱选中「紫铜密封垫圈」，再点击上方气阀手轮组装。'
      );
    }

    // 6. r50HeliumManifold
    if (ov === 'r50HeliumManifold') {
      const seated = has('r50_valve_seated'), inflated = has('r50_balloon_inflated');
      const pVal = state.r50RegPressure;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:475px;">
        <div class="modal-hd"><strong>🎈 ${L('Compressed Helium Regulator Manifold', '高压氦气汇流调压阀')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.4);font-family:monospace;font-size:10px;text-align:center;color:var(--gold);">
            RT = 2500 L·kPa/mol &nbsp;|&nbsp; M_air − M_He = 25 g/mol &nbsp;|&nbsp; V = 60 L<br/>
            <span style="color:#e2e8f0;">${L('Tare = 750 g · Counterweight Trip = 2250 g · P = nRT / V','气球空重 750 g · 配重触发净升力 2250 g · P = nRT / V')}</span>
          </div>
          <div style="width:100%;padding:14px;border-radius:12px;background:#11171c;border:1.6px solid ${inflated?'#4ade80':'#38bdf8'};text-align:center;">
            <div style="font-size:10px;color:var(--muted);letter-spacing:1.4px;">${L('TRANSFER CYLINDER PRESSURE (1000–7000 kPa)','高压钢瓶设定气压（1000–7000 kPa）')}</div>
            <div style="font-family:monospace;font-size:34px;font-weight:900;color:${inflated?'#4ade80':'#7dd3fc'};margin:6px 0;">${pVal} <span style="font-size:15px;">kPa</span></div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px;">
              <button class="top-btn" style="justify-content:center;" data-act="r50Press:-1000" ${inflated||!seated?'disabled':''}>−1000</button>
              <button class="top-btn" style="justify-content:center;" data-act="r50Press:-250" ${inflated||!seated?'disabled':''}>−250</button>
              <button class="top-btn" style="justify-content:center;" data-act="r50Press:250" ${inflated||!seated?'disabled':''}>+250</button>
              <button class="top-btn" style="justify-content:center;" data-act="r50Press:1000" ${inflated||!seated?'disabled':''}>+1000</button>
            </div>
          </div>
          ${inflated ? `<div class="paper-note" style="padding:10px 14px;font-size:11.5px;width:100%;">
            <strong style="color:#92400e;">✨ ${L('COUNTERWEIGHT EYE PLAQUE EXPOSED','配重升起露出黄铜铭牌')}</strong><br/>
            ${L('Low-Pressure Eye = 988 hPa · Set Fortin Brass Barometer vernier to [Eye + G1 + G2 + G3 + G4] hPa and set sector vents from STEEPEST to CALMEST gradient!','低压气旋眼 = 988 hPa · 将福廷黄铜气压计游标调至 [气旋眼 + G1 + G2 + G3 + G4] hPa，并按气压梯度「从最陡到最平缓」依次开启四扇区气阀！')}
          </div>` : `<button class="btn-primary" data-act="r50_commitHelium" ${!seated?'disabled':''}>${seated ? L('Open Helium Transfer Valve', '开启氦气充气阀') : L('Seat Sealed Regulator Valve First', '请先安装密封调压阀轮')}</button>`}
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // 7. r50Barometer
    if (ov === 'r50Barometer') {
      const inflated = has('r50_balloon_inflated'), open = has('r50_barometer_open');
      const ord = state.r50VentOrder;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🌡️ ${L('Fortin Mercury Brass Barometer', '福廷水银黄铜气压计锁')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.4);font-family:monospace;font-size:10px;text-align:center;color:var(--gold);">
            ${inflated ? L('EYE PLAQUE: Eye = 988 hPa · Cistern = Eye + G1 + G2 + G3 + G4 · Vents: STEEPEST → CALMEST','配重铭牌：气旋眼 = 988 hPa · 标尺 = 气旋眼 + G1 + G2 + G3 + G4 · 气阀序：最陡 → 最平缓') : L('Inflate the radiosonde balloon at the helium manifold first to hoist the counterweight & free the barometer pin!','请先在氦气汇流阀精确充气升起探空气球，拉起配重露出铭牌并松开气压计卡销！')}
          </div>
          <div style="width:100%;font-size:10.5px;font-weight:800;color:var(--gold);text-align:center;">${L('1. SECTOR VENTS (STEEPEST → CALMEST)', '1. 四扇区气阀排序（梯度从最陡到最平缓）')}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${[1, 2, 3, 4].map(sec => {
              const pos = ord.indexOf(sec);
              const dirs = ['', 'N', 'E', 'S', 'W'];
              return `<button class="top-btn" style="height:56px;flex-direction:column;justify-content:center;gap:3px;${pos>=0?'background:rgba(245,158,11,.24);border-color:#fde047;':''}" data-act="r50Vent:${sec}" ${open||!inflated?'disabled':''}>
                <strong style="font-size:12px;">S${sec} (${dirs[sec]})</strong>
                <span style="font-family:monospace;font-size:10px;color:${pos>=0?'#fde047':'var(--muted)'};">${pos >= 0 ? `#${pos + 1}` : '—'}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:11px;color:var(--gold);">${L('Order','当前顺序')}: ${ord.length ? ord.join(' → ') : '—'} ${!open && ord.length ? `<button class="top-btn" style="height:22px;font-size:10px;margin-left:6px;" data-act="r50VentClear">${L('Clear','清空')}</button>` : ''}</div>
          <div style="width:100%;padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${open?'#4ade80':'rgba(56,189,248,.45)'};text-align:center;">
            <div style="font-size:10px;color:var(--muted);">${L('2. FORTIN VERNIER CISTERN (980–1030 hPa)', '2. 福廷水银槽游标（980–1030 hPa）')}</div>
            <div style="font-family:monospace;font-size:28px;font-weight:900;color:${open?'#4ade80':'#fff'};margin:4px 0;">${state.r50BaroHpa} hPa</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
              <button class="top-btn" style="justify-content:center;" data-act="r50Baro:-10" ${open||!inflated?'disabled':''}>−10</button>
              <button class="top-btn" style="justify-content:center;" data-act="r50Baro:-1" ${open||!inflated?'disabled':''}>−1</button>
              <button class="top-btn" style="justify-content:center;" data-act="r50Baro:1" ${open||!inflated?'disabled':''}>+1</button>
              <button class="top-btn" style="justify-content:center;" data-act="r50Baro:10" ${open||!inflated?'disabled':''}>+10</button>
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            ${!open ? `<button class="btn-primary" data-act="r50_commitBarometer" ${!inflated?'disabled':''}>${L('Release Cistern Catch', '核验并释放暗槽')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // ===== ROOM 51 OVERLAYS (3) =====
    // 8. inspectGlassCarrier
    if (ov === 'inspectGlassCarrier') {
      const forged = has('r51_fiche_framed');
      const ready = (state.selected === 'glassCarrier' && state.inv.includes('microficheCard')) || (state.selected === 'microficheCard' && state.inv.includes('glassCarrier'));
      return combineBox(
        '🪟 Optical Microfiche Glass Carrier', '🪟 外交缩微胶片玻璃载片夹',
        'r51_combineFiche', forged ? 'prop_framed_fiche' : 'prop_glass_carrier', forged, ready,
        'MICROFICHE FILM SANDWICHED FLAT IN GLASS!', '外交缩微平片已平整夹入防牛顿环光学玻璃夹！',
        'Empty hinged glass carrier — load Diplomatic Microfiche Film', '玻璃载片夹空着——需夹入「外交缩微平片」',
        '✋ Ready — tap the carrier above to load the Diplomatic Microfiche Film!', '✋ 齐备 — 点击上方玻璃载片夹装入「外交缩微平片」！',
        'Pick Microfiche Film from your right toolbox first, then tap the glass carrier above.', '请先在右侧工具箱选中「外交缩微平片」，再点击上方玻璃载片夹装帧。'
      );
    }

    // 9. r51MicroficheViewer
    if (ov === 'r51MicroficheViewer') {
      const lit = has('r51_viewer_lit'), filtered = has('r51_cables_filtered');
      const cables = [
        { date: 'Jun 12', cls: 'TOP SECRET', dest: 'VIENNA', plw: '27-1-5' },
        { date: 'Apr 03', cls: 'CONFIDENTIAL', dest: 'VIENNA', plw: '14-1-4' },
        { date: 'Dec 08', cls: 'TOP SECRET', dest: 'VIENNA', plw: '68-2-4' },
        { date: 'Aug 19', cls: 'TOP SECRET', dest: 'BERN', plw: '42-2-1' },
        { date: 'Mar 04', cls: 'TOP SECRET', dest: 'VIENNA', plw: '14-2-3' },
        { date: 'Sep 22', cls: 'TOP SECRET', dest: 'VIENNA', plw: '42-3-2' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>📽️ ${L('Kodak Diplomatic Microfiche Projection', '桌面外交缩微胶片投影仪')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(245,158,11,.13);border:1.2px solid rgba(245,158,11,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;">
            ${L('FILTER RULE: Select ONLY CLASS = TOP SECRET AND DEST = VIENNA · Sort Mar → Jun → Sep → Dec', '筛选规则：仅勾选密级 = TOP SECRET 且目的地 = VIENNA 的密电 · 按 3月→6月→9月→12月 排序')}
          </div>
          ${lit ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;width:100%;">
            ${cables.map((cb, idx) => {
              const sel = state.r51SelectedCables.includes(idx);
              return `<button class="top-btn" style="height:auto;padding:9px;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;font-family:monospace;background:${sel?'rgba(245,158,11,.24)':'rgba(20,16,12,.7)'};border-color:${sel?'#fbbf24':'rgba(255,255,255,.16)'};" data-act="r51Cable:${idx}">
                <div style="width:100%;display:flex;justify-content:space-between;font-size:10.5px;">
                  <strong style="color:#fde68a;">${cb.date}</strong>
                  <span style="color:${cb.cls==='TOP SECRET'?'#fca5a5':'#94a3b8'};font-weight:800;">${cb.cls}</span>
                </div>
                <div style="width:100%;display:flex;justify-content:space-between;font-size:10.5px;color:#e2e8f0;">
                  <span>DEST: <strong>${cb.dest}</strong></span>
                  <span style="color:#4ade80;font-weight:900;">P-L-W: ${cb.plw}</span>
                </div>
              </button>`;
            }).join('')}
          </div>` : `<div style="padding:24px;text-align:center;color:var(--muted);font-size:12px;">${L('Optical stage is dark — load & ignite the Framed Microfiche Carrier first!', '光学投影屏暗着——请先装帧并放入「装帧缩微载片」点亮卤素灯！')}</div>`}
          ${filtered ? `<div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(74,222,128,.14);border:1.2px solid #4ade80;font-family:monospace;font-size:11px;text-align:center;color:#bbf7d0;">
            ✓ ${L('CHRONOLOGICAL VIENNA TOP SECRET P-L-W:', '按时序排序后的维也纳绝密页-行-词：')}<br/>
            <strong>Mar 04: 14-2-3 → Jun 12: 27-1-5 → Sep 22: 42-3-2 → Dec 08: 68-2-4</strong>
          </div>` : ''}
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button class="btn-primary" data-act="r51_openProtocolBook">📖 ${L('Open Vienna Protocol Treatise', '查阅《维也纳礼宾条约》')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 10. r51ProtocolBook
    if (ov === 'r51ProtocolBook') {
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>📖 ${L('Treatise on Vienna Protocol (1966)', '《维也纳礼宾条约》（1966 馆藏本）')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:14px 16px;font-size:12.5px;line-height:1.7;">
            <div style="font-size:10px;font-weight:900;letter-spacing:1.4px;color:#78350f;margin-bottom:6px;">${L('OTTENDORF BOOK CIPHER · 1-INDEXED SPACE-SEPARATED WORDS (PAGE-LINE-WORD)', '书密码索引 · 按英文单词顺序从 1 计数（页-行-词）')}</div>
            <div style="margin-bottom:8px;"><strong>Page 14 · Line 1:</strong> "Envoys carry three red dossiers to northern stations."<br/>
            <strong>Page 14 · Line 2:</strong> "Couriers report seven sealed pouches across border checkpoints."</div>
            <div style="margin-bottom:8px;"><strong>Page 27 · Line 1:</strong> "Every treaty requires exactly four witnessed wax signatures."</div>
            <div style="margin-bottom:8px;"><strong>Page 42 · Line 2:</strong> "Bern couriers lock five brass cases before dusk."<br/>
            <strong>Page 42 · Line 3:</strong> "Count nine marble tiles beneath the eastern hearth."</div>
            <div><strong>Page 68 · Line 2:</strong> "Pull the iron two times to release chains."</div>
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${L('Look up each filtered chronological P-L-W triplet to obtain the 4-digit marble hearth dial code!', '用筛选排序后的 4 组页-行-词查出四个英文数词，即大理石壁炉 4 位密码！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Close Book', '合上条约书')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 52 OVERLAYS (3) =====
    // 11. r52RadarPlot
    if (ov === 'r52RadarPlot') {
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>📡 ${L('NORAD PPI Radar Scope & Polar Plotting Table', 'NORAD PPI 雷达显示器与极坐标标绘台')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 260 220" style="width:248px;height:210px;border-radius:12px;background:#071910;border:2px solid #22c55e;">
            <circle cx="130" cy="110" r="80" fill="none" stroke="rgba(34,197,94,.4)" stroke-width="1.4"/>
            <circle cx="130" cy="110" r="40" fill="none" stroke="rgba(34,197,94,.4)" stroke-width="1.2" stroke-dasharray="3 3"/>
            <line x1="130" y1="22" x2="130" y2="198" stroke="rgba(34,197,94,.28)"/>
            <line x1="42" y1="110" x2="218" y2="110" stroke="rgba(34,197,94,.28)"/>
            <text x="130" y="16" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="900" font-family="monospace">000° N (80 km)</text>
            <text x="234" y="113" text-anchor="middle" fill="#86efac" font-size="9" font-weight="900" font-family="monospace">090° E</text>
            <text x="130" y="212" text-anchor="middle" fill="#86efac" font-size="9" font-weight="900" font-family="monospace">180° S</text>
            <!-- Vector P0(130,30) -> P1(164.6,90) -> P2(199.3,150) -->
            <line x1="130" y1="30" x2="164.6" y2="90" stroke="#4ade80" stroke-width="2.4"/>
            <line x1="164.6" y1="90" x2="199.3" y2="150" stroke="#fde047" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="130" y1="110" x2="164.6" y2="90" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="2 2"/>
            <circle cx="130" cy="30" r="5" fill="#4ade80"/>
            <text x="155" y="34" fill="#bbf7d0" font-size="9" font-weight="900" font-family="monospace">T0: 80km, 000°</text>
            <circle cx="164.6" cy="90" r="5" fill="#4ade80"/>
            <text x="172" y="88" fill="#bbf7d0" font-size="9" font-weight="900" font-family="monospace">T1: 40km, 060°</text>
            <circle cx="199.3" cy="150" r="5" fill="none" stroke="#fde047" stroke-width="2"/>
            <text x="199" y="166" text-anchor="middle" fill="#fde047" font-size="9" font-weight="900" font-family="monospace">T2 = ?</text>
          </svg>
          <div class="paper-note" style="padding:10px 14px;font-size:11.5px;width:100%;line-height:1.6;">
            <strong style="color:#065f46;">${L('INTERCEPT & COURSE BRIEFING', '雷达拦截与航向标绘简报')}</strong><br/>
            • ${L('Constant velocity bogey: T=00 min at (80 km, 000°); T=01 min at (40 km, 060°).', '目标匀速直线飞行：T=00 分位于 (80 km, 000°)；T=01 分位于 (40 km, 060°)。')}<br/>
            • ${L('Polar to Cartesian (x=E, y=N): P0 = (0, 80); P1 = (20√3, 20); v = (+20√3, −60) km/min.', '直角坐标换算：P0=(0,80)、P1=(20√3,20)，每分钟速度矢量 v = (+20√3 东, −60 北)。')}<br/>
            • ${L('Steel Locker (6 digits): T=02 min [Azimuth 3d][Range 3d]. Dual Console: [True Course Heading°] & [CPA km].', '钢制装备柜（6位）：T=02 分 [方位3位][距离3位]。双人发射台：真实航向（°）与最近交会距 CPA（km）。')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收起标绘台')}</button>
        </div>
      </div></div>`;
    }

    // 12. inspectLaunchKeyB
    if (ov === 'inspectLaunchKeyB') {
      const forged = has('r52_keyb_linked');
      const ready = (state.selected === 'launchKeyB' && state.inv.includes('extensionRod')) || (state.selected === 'extensionRod' && state.inv.includes('launchKeyB'));
      return combineBox(
        '⛓️ NORAD Dual-Operator Sync Linkage Assembly', '⛓️ NORAD 双人启动钥匙连杆组装',
        'r52_combineKeyB', forged ? 'prop_linked_key_b' : 'prop_launch_key_b', forged, ready,
        '2-METER TELESCOPING LINKAGE ROD LOCKED TO KEY B!', '两米伸缩同步连杆已稳固锁入副官 B 号启动钥匙！',
        'Deputy Officer Key B — attach Telescoping Linkage Rod to bridge 2 m span', '副官 B 号钥匙——需连接「伸缩机械同步连杆」跨越两米间距',
        '✋ Ready — tap Key B above to attach the Telescoping Linkage Rod!', '✋ 齐备 — 点击上方钥匙装上「伸缩机械同步连杆」！',
        'Pick Telescoping Linkage Rod from your right toolbox first, then tap Key B above.', '请先在右侧工具箱选中「伸缩机械同步连杆」，再点击上方钥匙组装。'
      );
    }

    // 13. r52DualConsole
    if (ov === 'r52DualConsole') {
      const aIn = has('r52_keya_in'), bIn = has('r52_keyb_in'), bothIn = aIn && bIn, done = has('r52_override_on');
      const canInsertA = !aIn && state.selected === 'launchKeyA';
      const canInsertB = !bIn && state.selected === 'linkedLaunchKey';
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🚨 ${L('NORAD Dual-Operator Blast Override Console', 'NORAD 双人同步防爆解除控制台')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;">
            <div style="padding:8px;border-radius:9px;background:rgba(255,255,255,.04);border:1.4px solid ${aIn?'#4ade80':'#ef4444'};text-align:center;">
              <div style="font-size:10px;font-weight:800;color:${aIn?'#4ade80':'#fca5a5'};">${aIn ? L('✓ STATION A: KEY A SEATED', '✓ A 席：A 号钥匙就位') : L('STATION A: EMPTY', 'A 席：空锁芯')}</div>
              ${canInsertA ? `<button class="top-btn" style="margin:6px auto 0;" data-act="r52_insertKeyA">🔑 ${L('Insert Key A', '插入 A 钥匙')}</button>` : ''}
            </div>
            <div style="padding:8px;border-radius:9px;background:rgba(255,255,255,.04);border:1.4px solid ${bIn?'#4ade80':'#ef4444'};text-align:center;">
              <div style="font-size:10px;font-weight:800;color:${bIn?'#4ade80':'#fca5a5'};">${bIn ? L('✓ STATION B: LINKED KEY B SEATED', '✓ B 席：连杆 B 钥匙就位') : L('STATION B: EMPTY', 'B 席：空锁芯')}</div>
              ${canInsertB ? `<button class="top-btn" style="margin:6px auto 0;" data-act="r52_insertKeyB">⛓️ ${L('Insert Linked Key B', '插入连杆 B 钥匙')}</button>` : ''}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;">
            <div style="padding:10px;border-radius:10px;background:#0d1a14;border:1.5px solid ${done?'#4ade80':'#22c55e'};text-align:center;">
              <div style="font-size:10px;color:#86efac;font-weight:800;">${L('TRUE COURSE HEADING (°)', '真实航向角（°）')}</div>
              <div style="font-family:monospace;font-size:28px;font-weight:900;color:#fff;margin:5px 0;">${String(state.r52HeadingDeg).padStart(3, '0')}°</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Head:-30" ${done?'disabled':''}>−30</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Head:-10" ${done?'disabled':''}>−10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Head:10" ${done?'disabled':''}>+10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Head:30" ${done?'disabled':''}>+30</button>
              </div>
            </div>
            <div style="padding:10px;border-radius:10px;background:#0d1a14;border:1.5px solid ${done?'#4ade80':'#38bdf8'};text-align:center;">
              <div style="font-size:10px;color:#7dd3fc;font-weight:800;">${L('CLOSEST APPROACH (CPA km)', '最近交会距 CPA（km）')}</div>
              <div style="font-family:monospace;font-size:28px;font-weight:900;color:#fff;margin:5px 0;">${state.r52CpaKm} km</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Cpa:-10" ${done?'disabled':''}>−10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Cpa:-5" ${done?'disabled':''}>−5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Cpa:5" ${done?'disabled':''}>+5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r52Cpa:10" ${done?'disabled':''}>+10</button>
              </div>
            </div>
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${done ? L('✓ 150° / 40 km authorized & dual sync keys turned — pneumatic blast pin retracted!', '✓ 150° / 40 km 校验通过并完成双钥同步旋开 —— 防爆门气压插销已收回！') : L('Seat BOTH Commander Key A and Linkage-Armed Key B, dial True Course Heading & CPA, then pull sync turn!', '请先插入 A 号钥匙与连杆 B 号钥匙，拨好真实航向与 CPA 距离，再拉动双钥同步解除！')}</div>
          <div style="display:flex;gap:10px;">
            ${!done ? `<button class="btn-primary" data-act="r52_engageSyncKeys" ${!bothIn?'disabled':''}>⚡ ${L('Synchronized Dual-Key Turn', '同步双转解除防爆锁')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // ===== ROOM 53 OVERLAYS (3) =====
    // 14. r53GeigerLog
    if (ov === 'r53GeigerLog') {
      const rows = [
        { sp: 'Alpha (5 MeV)', open: '4200', pap: '15 ✓', al: '12', cu: '11', pb: '10' },
        { sp: 'Proton (10 MeV)', open: '3800', pap: '1900', al: '16 ✓', cu: '12', pb: '11' },
        { sp: 'Beta− (3 MeV)', open: '3100', pap: '2900', al: '1400', cu: '18 ✓', pb: '12' },
        { sp: 'Gamma (1.3 MeV)', open: '2600', pap: '2580', al: '2410', cu: '1850', pb: '24 ✓' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>☢️ ${L('Geiger-Muller Progressive Shielding Log', '盖革计数器渐进辐射屏蔽日志')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(250,204,21,.12);border:1.2px solid rgba(250,204,21,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde047;">
            ${L('COUNTS PER MINUTE (CPM) · STOPPED THRESHOLD < 50 CPM', '每分钟计数（CPM）· 屏蔽截断阈值 < 50 CPM')}
          </div>
          <div style="width:100%;font-family:monospace;font-size:10.5px;">
            <div style="display:grid;grid-template-columns:1.6fr repeat(5,1fr);gap:4px;padding:5px 4px;border-bottom:1px solid var(--border);color:var(--gold);font-weight:900;text-align:center;">
              <div style="text-align:left;">${L('Species', '粒子')}</div><div>Open</div><div>0.1mm Pap</div><div>1mm Al</div><div>5mm Cu</div><div>50mm Pb</div>
            </div>
            ${rows.map(rw => `<div style="display:grid;grid-template-columns:1.6fr repeat(5,1fr);gap:4px;padding:6px 4px;border-bottom:1px solid rgba(255,255,255,.07);text-align:center;align-items:center;">
              <div style="text-align:left;font-weight:800;color:#f8fafc;">${rw.sp}</div>
              <div style="color:#94a3b8;">${rw.open}</div>
              <div style="color:${rw.pap.includes('✓')?'#4ade80':'#cbd5e1'};font-weight:${rw.pap.includes('✓')?900:400};">${rw.pap}</div>
              <div style="color:${rw.al.includes('✓')?'#4ade80':'#cbd5e1'};font-weight:${rw.al.includes('✓')?900:400};">${rw.al}</div>
              <div style="color:${rw.cu.includes('✓')?'#4ade80':'#cbd5e1'};font-weight:${rw.cu.includes('✓')?900:400};">${rw.cu}</div>
              <div style="color:${rw.pb.includes('✓')?'#4ade80':'#cbd5e1'};font-weight:${rw.pb.includes('✓')?900:400};">${rw.pb}</div>
            </div>`).join('')}
          </div>
          <div class="paper-note" style="padding:10px 14px;font-size:11.5px;width:100%;">
            <strong style="color:#78350f;">${L('LEAD ISOTOPE SAFE DIAL INSTRUCTION', '铅衬同位素保险柜密码规则')}</strong><br/>
            ${L('Enter the 4 Wilson Cloud Chamber Track Numbers in order of INCREASING shielding required to stop them: 0.1 mm Paper → 1 mm Aluminum → 5 mm Copper → 50 mm Lead.', '按截断所需屏蔽厚度「由弱到强」依次输入云室中的 4 个粒子轨迹编号：0.1 mm 纸 → 1 mm 铝 → 5 mm 铜 → 50 mm 铅。')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收起屏蔽日志')}</button>
        </div>
      </div></div>`;
    }

    // 15. inspectCoilFuse
    if (ov === 'inspectCoilFuse') {
      const forged = has('r53_bridge_built');
      const ready = (state.selected === 'coilFuse' && state.inv.includes('copperBusbar')) || (state.selected === 'copperBusbar' && state.inv.includes('coilFuse'));
      return combineBox(
        '⚡ Helmholtz Magnet Coil Power Bridge', '⚡ 亥姆霍兹励磁线圈桥组装',
        'r53_combineBridge', forged ? 'prop_magnet_bridge' : 'prop_bus_fuse', forged, ready,
        'CERAMIC COIL FUSE CLIPPED TO COPPER BUSBAR!', '陶瓷高压保险丝已牢牢卡入紫铜励磁汇流排！',
        'Ceramic coil fuse — clip onto Copper Terminal Busbar to bridge coils', '陶瓷高压线圈保险丝——需与「紫铜励磁汇流排」组合',
        '✋ Ready — tap above to clip the fuse onto the Copper Terminal Busbar!', '✋ 齐备 — 点击上方卡合陶瓷保险丝与紫铜汇流排！',
        'Pick Copper Busbar from your right toolbox first, then tap the fuse above.', '请先在右侧工具箱选中「紫铜励磁汇流排」，再点击上方保险丝组装。'
      );
    }

    // 16. r53CloudChamber
    if (ov === 'r53CloudChamber') {
      const lit = has('r53_chamber_lit'), done = has('r53_tracks_classified');
      const tagNames = [L('Unassigned', '未标定'), 'Alpha (α)', 'Proton (p+)', 'Beta− (e−)', 'Gamma (γ)'];
      const tracks = [
        { num: '#9', desc: L('Bends LEFT · wide thick arc (r = 8 cm)', '向左偏转 · 宽粗大弧（r = 8 cm）'), col: '#f59e0b' },
        { num: '#4', desc: L('Bends LEFT · medium arc (r = 4 cm)', '向左偏转 · 中等弧度（r = 4 cm）'), col: '#38bdf8' },
        { num: '#7', desc: L('Bends RIGHT · tight thin arc (r = 2 cm)', '向右偏转 · 细小紧弧（r = 2 cm）'), col: '#a855f7' },
        { num: '#2', desc: L('Straight invisible → symmetric V-fork', '隐形直线 → 对称 V 形正负电子对分叉'), col: '#4ade80' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🔬 ${L('Wilson Cloud Chamber · Lorentz Track Classifier', '威尔逊云室 · 洛伦兹磁偏转轨迹标定')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10px;text-align:center;color:#bae6fd;">
            ${L('UNIFORM B INTO PAGE (⊗) · PARTICLES ENTER UPWARD (+y) · F = q(v × B) · +q LEFT, −q RIGHT · r ∝ m/|q|', '匀强磁场 B 垂直入纸（⊗）· 粒子自下向上射入（+y）· +q 左偏，−q 右偏 · 半径 r 正比于 m/|q|')}
          </div>
          <svg viewBox="0 0 260 154" style="width:248px;height:146px;border-radius:12px;background:${lit?'#081826':'#111316'};border:2px solid ${lit?'#38bdf8':'#52525b'};">
            <circle cx="130" cy="78" r="66" fill="none" stroke="rgba(125,211,252,.4)" stroke-width="2"/>
            ${[68, 130, 192].map(x => `<text x="${x}" y="28" text-anchor="middle" fill="rgba(125,211,252,.35)" font-size="11" font-family="monospace">⊗</text>`).join('')}
            ${lit ? `
              <!-- #9 Alpha wide thick LEFT -->
              <path d="M 130 140 Q 124 84 68 38" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
              <text x="58" y="34" fill="#fde047" font-size="10" font-weight="900" font-family="monospace">#9 (r=8)</text>
              <!-- #4 Proton medium LEFT -->
              <path d="M 130 140 Q 116 96 76 80" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
              <text x="64" y="84" fill="#7dd3fc" font-size="10" font-weight="900" font-family="monospace">#4 (r=4)</text>
              <!-- #7 Beta- tight thin RIGHT -->
              <path d="M 130 140 Q 152 114 176 112" fill="none" stroke="#c084fc" stroke-width="1.8" stroke-linecap="round"/>
              <text x="180" y="114" fill="#e9d5ff" font-size="10" font-weight="900" font-family="monospace">#7 (r=2)</text>
              <!-- #2 Gamma dashed straight -> pair V-fork -->
              <line x1="130" y1="140" x2="130" y2="76" stroke="#4ade80" stroke-width="1.4" stroke-dasharray="3 3"/>
              <path d="M 130 76 Q 120 56 108 42" fill="none" stroke="#4ade80" stroke-width="1.8"/>
              <path d="M 130 76 Q 140 56 152 42" fill="none" stroke="#4ade80" stroke-width="1.8"/>
              <text x="130" y="34" text-anchor="middle" fill="#86efac" font-size="10" font-weight="900" font-family="monospace">#2 V-FORK</text>
            ` : `<text x="130" y="82" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="monospace">${L('HELMHOLTZ COILS UNPOWERED', '亥姆霍兹励磁线圈未通电')}</text>`}
          </svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%;">
            ${tracks.map((tk, i) => {
              const tVal = state.r53TrackTags[i];
              return `<button class="top-btn" style="height:auto;padding:8px;flex-direction:column;align-items:flex-start;gap:3px;border-color:${tVal?tk.col:'rgba(255,255,255,.18)'};" data-act="r53Track:${i}" ${!lit?'disabled':''}>
                <div style="width:100%;display:flex;justify-content:space-between;font-family:monospace;">
                  <strong style="color:${tk.col};">Track ${tk.num}</strong>
                  <span style="color:${done?'#4ade80':'#fde68a'};font-weight:900;">${tagNames[tVal]}</span>
                </div>
                <div style="font-size:9.5px;color:var(--muted);text-align:left;">${tk.desc}</div>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11px;color:${done?'#4ade80':'var(--muted)'};text-align:center;">
            ${done ? L('✓ Classified: #9=Alpha, #4=Proton, #7=Beta−, #2=Gamma! Cross-reference the Geiger log (Paper→Al→Cu→Pb) for the lead safe!', '✓ 四条粒子轨迹全部标定：#9=Alpha、#4=Proton、#7=Beta−、#2=Gamma！对照盖革日志（纸→铝→铜→铅）开启铅衬保险柜！') : L('Tap each track button to classify Alpha (m/q=2), Proton (m/q=1), Beta− (q<0), and Gamma (neutral pair fork).', '点击上方各轨迹卡片循环标定粒子种类（Alpha 质荷比 2、Proton 质荷比 1、Beta− 负电、Gamma 中性对产生）。')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 54 OVERLAYS (3) =====
    // 17. r54Thermostat
    if (ov === 'r54Thermostat') {
      const open = has('r54_thermo_open');
      const chambers = [
        { nm: L('Ch 1 · Seed Bay', '一室 · 种子库'), clue: L('18°C below 0°C', '冰点以下 18°C'), col: '#38bdf8' },
        { nm: L('Ch 2 · Buffer Lock', '二室 · 缓冲气闸'), clue: L('+15°C above Seed', '比种子库暖 15°C'), col: '#818cf8' },
        { nm: L('Ch 3 · De-Icer Coil', '三室 · 除霜热圈'), clue: L('39°C above 0°C', '冰点以上 39°C'), col: '#fb923c' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>❄️ ${L('Cryo-Vault Kelvin Thermostat', '北极冻土库开尔文数字温控仪')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10.5px;text-align:center;color:#bae6fd;">
            ${L('INTEGER KELVIN STANDARD:  K = °C + 273   (Freezing = 0°C = 273 K)', '整数开尔文标准换算：K = °C + 273（冰点 0°C = 273 K）')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${chambers.map((ch, i) => `<div style="padding:9px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid ${open?'#4ade80':ch.col};text-align:center;">
              <div style="font-size:10px;font-weight:800;color:${ch.col};">${ch.nm}</div>
              <div style="font-size:9px;color:var(--muted);margin-top:2px;">${ch.clue}</div>
              <div style="font-family:monospace;font-size:24px;font-weight:900;color:${open?'#4ade80':'#fff'};margin:6px 0;">${state.r54KelvinDials[i]} K</div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r54K:${i}:-10" ${open?'disabled':''}>−10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r54K:${i}:10" ${open?'disabled':''}>+10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r54K:${i}:-1" ${open?'disabled':''}>−1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r54K:${i}:1" ${open?'disabled':''}>+1</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:${open?'#4ade80':'var(--muted)'};text-align:center;">
            ${open ? L('✓ 255 K / 270 K / 312 K locked — thermal-probe bay popped open revealing Thermal De-Icer Cartridge!', '✓ 255 K / 270 K / 312 K 校准完成 —— 温控探头舱弹开，露出电热除霜芯！') : L('Convert all three Celsius specifications into integer Kelvin (240–330 K).', '将三项摄氏温控指标分别换算为整数开尔文并拨入！')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // 18. inspectDeicer
    if (ov === 'inspectDeicer') {
      const forged = has('r54_deicer_built');
      const ready = (state.selected === 'heatCartridge' && state.inv.includes('batteryPack')) || (state.selected === 'batteryPack' && state.inv.includes('heatCartridge'));
      return combineBox(
        '♨️ Permafrost Thermal De-Icer Assembly', '♨️ 北极电热除霜装置组装',
        'r54_combineDeicer', forged ? 'prop_powered_deicer' : 'prop_heat_cartridge', forged, ready,
        '24V CRYO LITHIUM BATTERY SNAP-LOCKED!', '24V 耐寒锂电池组已稳固接入除霜热芯！',
        'Unpowered thermal de-icer cartridge — needs 24V Cryo Lithium Battery', '未通电的电热除霜芯——缺少 24V 耐寒锂电池组',
        '✋ Ready — tap the cartridge above to snap in the 24V Cryo Battery!', '✋ 齐备 — 点击上方除霜芯接入「24V耐寒锂电池组」！',
        'Pick 24V Cryo Battery from your right toolbox first, then tap above.', '请先在右侧工具箱选中「24V耐寒锂电池组」，再点击上方除霜芯组装。'
      );
    }

    // 19. r54SeedGrid
    if (ov === 'r54SeedGrid') {
      const solved = has('r54_grid_open');
      const fixedIdx = new Set([0, 3, 4, 6, 10, 13]);
      const sym = ['', 'W', 'R', 'B', 'O'];
      const names = ['', L('Wheat', '小麦'), L('Rye', '黑麦'), L('Barley', '大麦'), L('Oats', '燕麦')];
      const cols = ['#64748b', '#eab308', '#f97316', '#38bdf8', '#4ade80'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🌾 ${L('4×4 Heritage Grain Latin-Quadrant Grid', '4×4 传世谷物四宫格拉丁方标本阵')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(56,189,248,.12);border:1.2px solid rgba(56,189,248,.45);font-family:monospace;font-size:10px;text-align:center;color:#bae6fd;">
            ${L('Place W (Wheat), R (Rye), B (Barley), O (Oats) ONCE in every row, column, AND 2×2 quadrant! (🔒 = bolted)', '每行、每列及每个 2×2 铝制四宫格中 W(小麦)、R(黑麦)、B(大麦)、O(燕麦) 各恰现一次！（🔒 为固定螺栓抽屉）')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;max-width:320px;">
            ${state.r54SeedGrid.map((val, idx) => {
              const isFix = fixedIdx.has(idx);
              const rIdx = Math.floor(idx / 4), cIdx = idx % 4;
              const mr = cIdx === 1 ? 'margin-right:4px;' : '';
              const mb = rIdx === 1 ? 'margin-bottom:4px;' : '';
              const bg = val ? `${cols[val]}28` : 'rgba(255,255,255,.04)';
              const bd = isFix ? '#e2e8f0' : (val ? cols[val] : 'rgba(255,255,255,.2)');
              return `<button class="top-btn" style="height:62px;flex-direction:column;justify-content:center;gap:2px;padding:4px;background:${bg};border:1.6px solid ${bd};${mr}${mb}" data-act="r54Cell:${idx}" ${isFix||solved?'disabled':''}>
                <strong style="font-family:monospace;font-size:18px;color:${val?cols[val]:'#94a3b8'};">${val ? sym[val] : '·'}</strong>
                <span style="font-size:9px;color:#cbd5e1;">${val ? names[val] : L('Empty', '空')}${isFix ? ' 🔒' : ''}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11px;color:${solved?'#4ade80':'var(--muted)'};text-align:center;">
            ${solved ? L('✓ Unique 4×4 Latin-Quadrant matrix verified — Cryo-Override Keycard released!', '✓ 唯一 4×4 四宫格拉丁方校验通过 —— 低温库门禁卡已弹出！') : L('Tap any unlocked specimen bay to cycle W → R → B → O.', '点击任意未上锁标本抽屉循环切换 W → R → B → O。')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 55 OVERLAYS (3) =====
    // 20. inspectNotepad
    if (ov === 'inspectNotepad') {
      const forged = has('r55_memo_rubbed');
      const ready = (state.selected === 'indentedPad' && state.inv.includes('charcoalPencil')) || (state.selected === 'charcoalPencil' && state.inv.includes('indentedPad'));
      const revealedCard = forged ? `<div class="paper-note" style="padding:10px 14px;font-size:12px;width:100%;text-align:center;border:1.5px solid #92400e;">
        <div style="font-size:9.5px;font-weight:900;letter-spacing:1.3px;color:#78350f;">CHARCOAL RUBBING IMPRESSION</div>
        <strong style="font-family:monospace;font-size:12px;color:#1c1917;">"SLAT ANGLE = 45° — READ ONLY AMBER LIT BANDS TOP TO BOTTOM — SKIP RED-PINNED DECOYS"</strong>
      </div>` : '';
      return combineBox(
        '📝 Forensic Carbon-Impression Legal Notepad', '📝 侦探压痕便签纸炭笔显影',
        'r55_combineMemo', forged ? 'prop_revealed_memo' : 'prop_indented_pad', forged, ready,
        '4B CHARCOAL RUBBING REVEALED HIDDEN NOTE!', '4B 软炭铅笔斜擦显出了隐藏的压痕指令！',
        'Faint dry stylus grooves — rub sideways with 4B Charcoal Pencil', '纸面有微弱无色笔迹压痕——需用 4B 软炭绘图铅笔斜擦显影',
        '✋ Ready — tap the legal pad above to rub with the 4B Charcoal Pencil!', '✋ 齐备 — 点击上方黄纸便签用 4B 炭笔擦显！',
        'Pick 4B Charcoal Pencil from your right toolbox first, then tap above.', '请先在右侧工具箱选中「4B软炭绘图铅笔」，再点击上方压痕便签显影。',
        revealedCard
      );
    }

    // 21. r55BlindsControl
    if (ov === 'r55BlindsControl') {
      const unhooked = has('r55_cord_unhooked'), aligned = has('r55_blinds_aligned');
      const ang = state.r55SlatAngle;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:465px;">
        <div class="modal-hd"><strong>🪟 ${L('1947 Metal Venetian Blinds & Neon Streetlamp', '1947 金属百叶窗与琥珀霓虹光栅')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 280 124" style="width:100%;max-width:280px;height:124px;border-radius:10px;background:#111318;border:1.6px solid ${aligned?'#f59e0b':'#52525b'};">
            ${[24, 46, 68, 90].map(y => {
              const rad = ang * Math.PI / 180;
              const dx = 18 * Math.cos(rad), dy = 10 * Math.sin(rad);
              return `<line x1="${52-dx}" y1="${y-dy}" x2="${52+dx}" y2="${y+dy}" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>` +
                (aligned ? `<line x1="72" y1="${y}" x2="262" y2="${y+6}" stroke="#fbbf24" stroke-width="7" opacity="0.45"/>` : '');
            }).join('')}
            <text x="172" y="64" text-anchor="middle" fill="${aligned?'#fde047':'#94a3b8'}" font-size="11" font-weight="900" font-family="monospace">${aligned ? L('45° AMBER NEON BARS LIT!', '45° 琥珀霓虹光带精准投射！') : L('SLATS MISALIGNED — BOARD DIM', '叶片未对准 — 案情板昏暗')}</text>
          </svg>
          <div style="width:100%;padding:10px;border-radius:10px;background:rgba(255,255,255,.04);border:1.4px solid ${unhooked?'#4ade80':'#f59e0b'};text-align:center;">
            <div style="font-size:10.5px;font-weight:800;color:${unhooked?'#4ade80':'#fde68a'};">${unhooked ? L('✓ Step 1: Brass cord unhooked from wall cleat', '✓ 第一步：黄铜拉绳已从壁钩解开') : L('Step 1: Cord locked on brass wall cleat', '第一步：百叶窗拉绳缠锁在黄铜壁钩上')}</div>
            ${!unhooked ? `<button class="btn-primary" style="margin-top:8px;" data-act="r55_unhookCord">${L('Unhook Brass Blind Cord', '解开黄铜拉绳壁钩')}</button>` : ''}
          </div>
          <div style="width:100%;padding:10px;border-radius:10px;background:rgba(255,255,255,.04);border:1.4px solid ${aligned?'#4ade80':'rgba(245,158,11,.45)'};text-align:center;">
            <div style="font-size:10px;color:var(--muted);">${L('Step 2: Slat Tilt Angle (0°–90°, step 15°)', '第二步：百叶叶片倾角（0°–90°，每步 15°）')}</div>
            <div style="font-family:monospace;font-size:28px;font-weight:900;color:${aligned?'#4ade80':'#fde68a'};margin:4px 0;">${ang}°</div>
            <div style="display:flex;gap:8px;justify-content:center;">
              <button class="top-btn" style="flex:1;justify-content:center;" data-act="r55Slat:-15" ${!unhooked||aligned?'disabled':''}>−15°</button>
              <button class="top-btn" style="flex:1;justify-content:center;" data-act="r55Slat:15" ${!unhooked||aligned?'disabled':''}>+15°</button>
            </div>
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // 22. r55CaseBoard
    if (ov === 'r55CaseBoard') {
      const lit = has('r55_blinds_aligned'), drawerOpen = has('r55_drawer_open');
      const digits = [
        { d: '8', red: false, band: 1 },
        { d: '4', red: true, band: 1 },
        { d: '3', red: false, band: 2 },
        { d: '1', red: false, band: 3 },
        { d: '9', red: true, band: 3 },
        { d: '6', red: false, band: 4 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>📌 ${L('Detective Cork Caseboard · Pier 4 Heist (10:00–10:15 PM)', '侦探软木案情板 · 4 号码头劫案（22:00–22:15）')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:10px;border-radius:10px;background:${lit?'rgba(245,158,11,.16)':'#171412'};border:1.6px solid ${lit?'#fbbf24':'#57534e'};">
            <div style="font-size:10px;font-weight:900;color:${lit?'#fde047':'#94a3b8'};text-align:center;margin-bottom:6px;">
              ${lit ? L('✨ 45° AMBER NEON BARS ALIGNED (TOP → BOTTOM · SKIP 🔴 RED-PINNED DECOYS)', '✨ 45° 琥珀霓虹光带照亮（自上而下 · 跳过 🔴 红图钉诱饵）') : L('Board dim — align the metal venetian blinds to reveal the amber neon bands!', '案情板昏暗——请先擦显便签并调准金属百叶窗角度！')}
            </div>
            ${lit ? `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
              ${digits.map(item => `<div style="padding:7px;border-radius:8px;text-align:center;font-family:monospace;background:${item.red?'rgba(239,68,68,.18)':'rgba(251,191,36,.24)'};border:1.4px solid ${item.red?'#f87171':'#fde047'};">
                <div style="font-size:9px;color:${item.red?'#fca5a5':'#fef08a'};">${L(`Band ${item.band}`, `光带 ${item.band}`)} ${item.red ? '🔴 PIN' : '✨'}</div>
                <strong style="font-size:20px;color:#fff;">${item.d}</strong>
              </div>`).join('')}
            </div>` : ''}
          </div>
          <div class="paper-note" style="padding:10px 13px;font-size:11px;width:100%;line-height:1.55;">
            <strong style="color:#78350f;">${L('HARD EVIDENCE EXHIBITS (DOCK 4 · 10:00–10:15 PM)', '硬物证清单（4 号码头 · 晚 10:00–10:15）')}</strong><br/>
            • <strong>[Exhibit #2]</strong> ${L('Ferry Manifest: Only ferry departs Dock 4 at 9:45 PM, arrives Midtown 10:05 PM.', '渡轮日志：唯一渡轮 9:45 离 4 号码头，10:05 抵中城。')}<br/>
            • <strong>[Exhibit #7]</strong> ${L('Drawbridge Log: Bridge RAISED / impassable 9:50–10:25 PM.', '吊桥日志：9:50–10:25 吊桥升起完全禁行。')}<br/>
            • <strong>[Exhibit #5]</strong> ${L('Switchboard Slip: Dock 4 payphone called Midtown Hotel 10:02–10:07 PM.', '总机通话单：4 号码头公用电话 10:02–10:07 致电中城酒店。')}<br/>
            • <strong>[Exhibit #3]</strong> ${L('Weather Report: Citywide rain began 10:10 PM.', '气象报告：全城降雨始于 10:10。')}<br/>
            • <strong>[Exhibit #6]</strong> ${L('Hotel Register: Arthur checked in at 9:30 PM & stayed in lobby.', '酒店登记簿：亚瑟 9:30 入住并一直在大堂。')}
          </div>
          ${drawerOpen ? `<button class="btn-primary" data-act="r55_readAffidavits">📂 ${L('Review 4 Sworn Affidavits', '复阅四份宣誓书')}</button>` : ''}
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 56 OVERLAYS (3) =====
    // 23. r56MixingConsole
    if (ov === 'r56MixingConsole') {
      const channels = [
        { ch: 1, name: L('Drums', '鼓组'), tag: 'NOISE', db: 4 },
        { ch: 2, name: L('Bass', '贝斯'), tag: 'CARRIER', db: 3 },
        { ch: 3, name: L('Guitar', '吉他'), tag: 'NOISE', db: 5 },
        { ch: 4, name: L('Synth', '合成器'), tag: 'CARRIER', db: 6 },
        { ch: 5, name: L('Organ', '风琴'), tag: 'NOISE', db: 3 },
        { ch: 6, name: L('Vocal', '人声'), tag: 'CARRIER', db: 5 },
        { ch: 7, name: L('Strings', '弦乐'), tag: 'CARRIER', db: 4 },
        { ch: 8, name: L('Room', '环境麦'), tag: 'NOISE', db: 2 }
      ];
      const found = has('r56_carriers_found');
      const activeSum = channels.reduce((s, c, i) => s + (state.r56SoloCh[i] ? c.db : 0), 0);
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>🎚️ ${L('Studio B 8-Channel Walnut Mixing Desk', 'B 号录音棚八通道胡桃木调音台')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(245,158,11,.12);border:1.2px solid rgba(245,158,11,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;">
            ${L('SOLO channels to inspect NOISE vs CARRIER bus-tag & VU gain. Isolate ONLY the 4 CARRIER tracks!', '点击各通道 SOLO 独奏查看 NOISE / CARRIER 总线标记与峰值 VU 增益，仅保留 4 路 CARRIER 通道！')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${channels.map((c, i) => {
              const on = state.r56SoloCh[i];
              const isCar = c.tag === 'CARRIER';
              return `<button class="top-btn" style="height:82px;padding:6px 4px;flex-direction:column;justify-content:center;gap:3px;background:${on?(isCar?'rgba(74,222,128,.2)':'rgba(239,68,68,.2)'):'rgba(255,255,255,.04)'};border-color:${on?(isCar?'#4ade80':'#f87171'):'rgba(255,255,255,.18)'};" data-act="r56Solo:${i}">
                <strong style="font-family:monospace;font-size:12px;color:var(--gold);">CH ${c.ch}</strong>
                <span style="font-size:10px;color:#fff;">${c.name}</span>
                <span style="font-family:monospace;font-size:9.5px;font-weight:900;color:${on?(isCar?'#4ade80':'#fca5a5'):'#64748b'};">${on ? `${c.tag} +${c.db}dB` : 'MUTED'}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:11.5px;color:${found?'#4ade80':'var(--gold)'};text-align:center;">
            ${found ? L('✓ CARRIER channels isolated: Ch 2, 4, 6, 7 (Rack Code: 2467) · Summed VU Gain = +18 dB!', '✓ 四路 CARRIER 通道锁定：Ch 2、4、6、7（机架密码 2467）· 叠加 VU 增益 = +18 dB！') : `${L('Soloed VU Sum','当前独奏增益和')}: +${activeSum} dB`}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // 24. inspectAudioCable
    if (ov === 'inspectAudioCable') {
      const forged = has('r56_cable_soldered');
      const ready = (state.selected === 'bareCable' && state.inv.includes('trsPlug')) || (state.selected === 'trsPlug' && state.inv.includes('bareCable'));
      return combineBox(
        '🔌 1/4-Inch Balanced TRS Patch Cable Repair', '🔌 6.35mm 平衡音频跳线压接修复',
        'r56_combineCable', forged ? 'prop_trs_cable' : 'prop_bare_cable', forged, ready,
        'BRASS TRS PLUG CRIMPED & SOLDERED CLEAN!', '黄铜 6.35mm 插头已稳固压接焊牢屏蔽音频线！',
        'Stripped copper audio leads — missing Brass 1/4-Inch TRS Plug', '音频线端头铜芯外露——缺少黄铜 6.35mm 音频插头',
        '✋ Ready — tap the cable above to crimp on the Brass TRS Plug!', '✋ 齐备 — 点击上方音频线压接「黄铜6.35mm音频插头」！',
        'Pick Brass TRS Plug from your right toolbox first, then tap above.', '请先在右侧工具箱选中「黄铜6.35mm音频插头」，再点击上方音频线修复。'
      );
    }

    // 25. r56PatchBay
    if (ov === 'r56PatchBay') {
      const wired = has('r56_cable_wired'), tripped = has('r56_relay_tripped');
      const nodes = ['PREAMP', 'EQ', 'COMP', 'REVERB', 'BUS'];
      const chain = state.r56SignalChain;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>🎛️ ${L('Analog TT Patch-Bay Matrix & Compressor', '模拟跳线矩阵板与压限器阈值')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(245,158,11,.12);border:1.2px solid rgba(245,158,11,.45);font-family:monospace;font-size:10px;text-align:center;color:#fde68a;">
            ${L('CHAIN: TAPE OUT → [ 3 Processors ] → LOCK IN · PREAMP right after TAPE · EQ before COMP · Bypass REVERB & BUS!', '信号链：TAPE OUT → [ 3 台处理器 ] → LOCK IN · PREAMP 紧随 TAPE · EQ 在 COMP 前 · 旁路 REVERB 与 BUS！')}
          </div>
          <div style="width:100%;padding:8px;border-radius:9px;background:#101417;border:1.4px solid ${tripped?'#4ade80':'#f59e0b'};font-family:monospace;font-size:11px;text-align:center;color:#fde68a;">
            TAPE → ${chain.length ? chain.join(' → ') : '___ → ___ → ___'} → LOCK
            ${!tripped && chain.length ? `<button class="top-btn" style="height:22px;font-size:10px;margin-left:8px;" data-act="r56ClearPatch">${L('Clear','清空')}</button>` : ''}
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;width:100%;">
            ${nodes.map(nd => {
              const idx = chain.indexOf(nd);
              return `<button class="top-btn" style="height:52px;padding:2px;flex-direction:column;justify-content:center;gap:2px;font-family:monospace;font-size:9.5px;${idx>=0?'background:rgba(74,222,128,.22);border-color:#4ade80;':''}" data-act="r56Node:${nd}" ${!wired||tripped?'disabled':''}>
                <strong>${nd}</strong>
                <span style="color:${idx>=0?'#4ade80':'var(--muted)'};">${idx >= 0 ? `#${idx + 1}` : 'JACK'}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="width:100%;padding:10px;border-radius:10px;background:rgba(255,255,255,.04);border:1.4px solid ${tripped?'#4ade80':'rgba(245,158,11,.45)'};text-align:center;">
            <div style="font-size:10px;color:var(--muted);">${L('COMPRESSOR TRIGGER THRESHOLD (6–24 dB)', '压限器触发阈值（6–24 dB）')}</div>
            <div style="font-family:monospace;font-size:26px;font-weight:900;color:${tripped?'#4ade80':'#fde68a'};margin:4px 0;">+${state.r56CompDb} dB</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
              <button class="top-btn" style="justify-content:center;" data-act="r56Comp:-3" ${!wired||tripped?'disabled':''}>−3</button>
              <button class="top-btn" style="justify-content:center;" data-act="r56Comp:-1" ${!wired||tripped?'disabled':''}>−1</button>
              <button class="top-btn" style="justify-content:center;" data-act="r56Comp:1" ${!wired||tripped?'disabled':''}>+1</button>
              <button class="top-btn" style="justify-content:center;" data-act="r56Comp:3" ${!wired||tripped?'disabled':''}>+3</button>
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            ${!tripped ? `<button class="btn-primary" data-act="r56_triggerRelay" ${!wired?'disabled':''}>⚡ ${wired ? L('Send Trigger Tone', '发送触发音频信号') : L('Plug Repaired TRS Cable First', '先接入修复 6.35mm 跳线')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // ===== ROOM 57 OVERLAYS (4) =====
    // 26. r57PatternTable
    if (ov === 'r57PatternTable') {
      const done = has('r57_patterns_aligned');
      const pieces = [
        { nm: L('Single Notch (▲) · Bust', '单缺口 (▲) · 胸围'), split: '3 + 7', val: '37 in' },
        { nm: L('Double Notch (▲▲) · Waist', '双缺口 (▲▲) · 腰围'), split: '2 + 6', val: '26 in' },
        { nm: L('Triple Notch (▲▲▲) · Sleeve', '三缺口 (▲▲▲) · 袖长'), split: '2 + 4', val: '24 in' },
        { nm: L('Diamond Dart (◆) · Shoulder', '菱形省道 (◆) · 肩宽'), split: '1 + 5', val: '15 in' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>✂️ ${L('Kraft-Paper Couture Pattern Notches', '巴黎高定牛皮纸样平衡缺口拼接')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.45);font-family:monospace;font-size:10px;text-align:center;color:var(--gold);">
            ${L('CABINET BRASS TAG: Align matching balance notches to join split half-digits · Cabinet Code = [Bust in][Waist in]', '缝纫柜铜牌：按裁缝平衡缺口对齐拼接割裂数字 · 柜锁密码 = [胸围英寸][腰围英寸]')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;">
            ${pieces.map((pc, i) => {
              const ok = state.r57NotchAligned[i];
              return `<button class="top-btn" style="height:82px;padding:10px;flex-direction:column;justify-content:center;gap:4px;background:${ok?'rgba(74,222,128,.16)':'rgba(180,134,72,.14)'};border-color:${ok?'#4ade80':'rgba(229,184,105,.45)'};" data-act="r57Notch:${i}" ${ok?'disabled':''}>
                <strong style="font-size:10.5px;color:var(--gold);">${pc.nm}</strong>
                <span style="font-family:monospace;font-size:18px;font-weight:900;color:${ok?'#4ade80':'#fef08a'};">${ok ? `✓ ${pc.val}` : `[ ${pc.split} ]`}</span>
                <span style="font-size:9px;color:var(--muted);">${ok ? L('Notch Seam Aligned', '缺口接缝已对齐') : L('Tap to Align Seam', '点击对齐缝边')}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11px;color:${done?'#4ade80':'var(--muted)'};text-align:center;">
            ${done ? L('✓ All 4 Imperial specs joined: Bust 37", Waist 26", Sleeve 24", Shoulder 15" (Cabinet: 3726)! Check the gilded mirror for metric conversion!', '✓ 四项英制纸样拼接完成：胸 37"、腰 26"、袖 24"、肩 15"（缝纫柜密码 3726）！请查看鎏金试衣镜换算公制厘米！') : L('Tap all 4 kraft pattern pieces to align their balance notches edge-to-edge.', '逐一点击四张牛皮纸样，按对应裁缝缺口对齐拼出完整英制尺寸。')}
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn-primary" data-act="r57_openMirrorSpec">🪞 ${L('View Mirror Metric Card', '查看试衣镜公制卡')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 27. r57MirrorSpec
    if (ov === 'r57MirrorSpec') {
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🪞 ${L('Gilded Vanity Maison Spec Card', '鎏金试衣镜台 · 高定公制规格卡')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:14px 16px;font-size:12.5px;line-height:1.7;">
            <div style="font-size:10px;font-weight:900;letter-spacing:1.4px;color:#78350f;margin-bottom:6px;">MAISON SAINT-HONORE · TAILOR'S LINEN TAPE</div>
            <strong>${L('DUAL-FACE LINEN TAPE SCALE:', '双面亚麻软尺换算基准：')}</strong><br/>
            <div style="font-family:monospace;font-size:15px;font-weight:900;color:#7c2d12;margin:6px 0;">1 INCH  =  2.54 CM</div>
            ${L('"Set the couture mannequin\'s 4 metric brass tension dials (Bust − Waist − Sleeve − Shoulder) to exact nearest whole centimeters. Each aligned Imperial pattern dimension rounds cleanly within ±0.10 cm."', '「将中央高定人台的四枚公制黄铜张力旋钮（胸围 − 腰围 − 袖长 − 肩宽）调至最接近的整数厘米，即可释放隐藏丝绒胸骨暗扣。」')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '收起规格卡')}</button>
        </div>
      </div></div>`;
    }

    // 28. inspectClaspHook
    if (ov === 'inspectClaspHook') {
      const forged = has('r57_hook_built');
      const ready = (state.selected === 'ivoryHookTip' && state.inv.includes('ebonyHandle')) || (state.selected === 'ebonyHandle' && state.inv.includes('ivoryHookTip'));
      return combineBox(
        '🪡 Couture Bust Clasp Tool Assembly', '🪡 高定胸衣暗扣起子拼装',
        'r57_combineHook', forged ? 'prop_clasp_tool' : 'prop_ivory_hook', forged, ready,
        'IVORY HOOK LOCKED INTO TURNED EBONY FERRULE!', '象牙暗扣钩头已稳固榫接黑檀木黄铜套柄！',
        'Ivory hook blade — fit into Turned Ebony Ferrule Handle', '象牙暗扣钩头缺少握柄——需配「黑檀木旋纹握柄」',
        '✋ Ready — tap above to assemble the Couture Bust Clasp Tool!', '✋ 齐备 — 点击上方拼装成「高定胸衣暗扣起子」！',
        'Pick Ebony Ferrule Handle from your right toolbox first, then tap above.', '请先在右侧工具箱选中「黑檀木旋纹握柄」，再点击上方钩头组装。'
      );
    }

    // 29. r57MannequinDials
    if (ov === 'r57MannequinDials') {
      const aligned = has('r57_dials_aligned');
      const labels = [
        { nm: L('Bust', '胸围'), imp: '37"' },
        { nm: L('Waist', '腰围'), imp: '26"' },
        { nm: L('Sleeve', '袖长'), imp: '24"' },
        { nm: L('Shoulder', '肩宽'), imp: '15"' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:490px;">
        <div class="modal-hd"><strong>👗 ${L('Couture Mannequin Metric Tension Dials', '高定人台四组公制厘米张力旋钮')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.45);font-family:monospace;font-size:10px;text-align:center;color:var(--gold);">
            ${L('1 inch = 2.54 cm · Set Bust, Waist, Sleeve, Shoulder to nearest whole centimeters!', '1 英寸 = 2.54 厘米 · 将胸围、腰围、袖长、肩宽调至最接近的整数厘米！')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${labels.map((lb, i) => `<div style="padding:8px 4px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${aligned?'#4ade80':'rgba(229,184,105,.45)'};text-align:center;">
              <div style="font-size:10px;font-weight:800;color:var(--gold);">${lb.nm}</div>
              <div style="font-size:9px;color:var(--muted);">${has('r57_patterns_aligned') ? lb.imp : '? in'}</div>
              <div style="font-family:monospace;font-size:21px;font-weight:900;color:${aligned?'#4ade80':'#fff'};margin:5px 0;">${state.r57MetricDials[i]}<span style="font-size:10px;">cm</span></div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r57Dial:${i}:-5" ${aligned?'disabled':''}>−5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r57Dial:${i}:5" ${aligned?'disabled':''}>+5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r57Dial:${i}:-1" ${aligned?'disabled':''}>−1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r57Dial:${i}:1" ${aligned?'disabled':''}>+1</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:${aligned?'#4ade80':'var(--muted)'};text-align:center;">
            ${aligned ? L('✓ 94 · 66 · 61 · 38 cm aligned! Hidden corset clasp freed — slip your Bust Clasp Tool beneath the corset bone!', '✓ 94 · 66 · 61 · 38 cm 校验通过！隐藏暗扣已松脱——用「高定胸衣暗扣起子」撬开红木人台！') : L('Align the kraft pattern pieces first, then convert each inch measure × 2.54 cm.', '先拼接裁剪台四张牛皮纸样，再逐项乘以 2.54 换算为厘米！')}
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn-secondary" data-act="r57_openMirrorSpec">🪞 ${L('Mirror Card', '试衣镜卡')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // ===== ROOM 58 OVERLAYS (3) =====
    // 30. r58RecipeLedger
    if (ov === 'r58RecipeLedger') {
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:495px;">
        <div class="modal-hd"><strong>👨‍🍳 ${L('La Brigade Tasting Ledger & Gala Orders', '米其林主厨食谱账簿与晚宴加单')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:12px 15px;font-size:11.8px;width:100%;line-height:1.6;">
            <strong style="color:#7c2d12;">1. ${L('SIGNATURE BEURRE BLANC & TRUFFLE JUS (BASE FOR 6 COVERS)', '招牌白黄油黑松露酱汁（6 人份基准配方）')}</strong><br/>
            • ${L('Clarified Butter', '澄清黄油')}: <strong>240 g</strong> &nbsp;|&nbsp; ${L('White Burgundy', '勃艮第白葡萄酒')}: <strong>150 mL</strong><br/>
            • ${L('Shallot Reduction', '红葱头浓缩汁')}: <strong>90 g</strong> &nbsp;|&nbsp; ${L('Black Périgord Truffle', '佩里戈尔黑松露')}: <strong>18 g</strong><br/>
            <span style="opacity:.75;">${L('(Side bread rolls excluded from sauce base.)', '（配餐面包不计入酱汁配比。）')}</span><br/><br/>
            <strong style="color:#7c2d12;">2. ${L('MOLTENI RANGE PRIVATE GALA TICKET', '莫尔特尼炉灶私人晚宴订单')}</strong><br/>
            ${L('"Scale sauce base proportionally to exactly 25 covers (× 25/6); Dry-Store Pantry Safe = total summed scaled mass/volume of all 4 sauce ingredients."', '「将 6 人份酱汁等比放大至恰好 25 人份（× 25/6）；干货密码柜 = 全部 4 味酱料放大后的总和。」')}<br/><br/>
            <strong style="color:#7c2d12;">3. ${L('SOUS-VIDE HOOD PLAQUE & VISITING CHEF FAHRENHEIT CARDS', '慢煮炉罩铜铭牌与客座主厨华氏温控卡')}</strong><br/>
            <span style="font-family:monospace;font-weight:800;">C = (F − 32) × 5 / 9</span> — ${L('Program ascending Celsius stages to melt the 62°C beeswax cylinder safely:', '按升序设置三段摄氏温度安全融化 62°C 蜂蜡筒：')}<br/>
            • ${L('Duck Breast', '低温鸭胸')}: <strong>131.0°F</strong> &nbsp;|&nbsp; ${L('Custard Egg Yolk', '流心蛋黄')}: <strong>149.0°F</strong> &nbsp;|&nbsp; ${L('Glazed Carrots', '蜜汁胡萝卜')}: <strong>185.0°F</strong>
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back', '合上主厨账簿')}</button>
        </div>
      </div></div>`;
    }

    // 31. r58SousVide
    if (ov === 'r58SousVide') {
      const plugged = has('r58_cord_in'), melted = has('r58_wax_melted');
      const stages = [
        { nm: L('Stage 1 · Duck', '阶段 1 · 鸭胸'), f: '131.0°F', col: '#fb923c' },
        { nm: L('Stage 2 · Egg Yolk', '阶段 2 · 蛋黄'), f: '149.0°F', col: '#facc15' },
        { nm: L('Stage 3 · Carrots', '阶段 3 · 胡萝卜'), f: '185.0°F', col: '#ef4444' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🌡️ ${L('French Immersion Sous-Vide Thermal Ramp', '法式不锈钢低温慢煮三段温控仪')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(251,146,60,.13);border:1.2px solid rgba(251,146,60,.45);font-family:monospace;font-size:10.5px;text-align:center;color:#fed7aa;">
            ${plugged ? L('POWER ON · C = (F − 32) × 5 / 9 · Step 5°C (40–100°C)', '已通电 · C = (F − 32) × 5 / 9 · 每步 5°C（40–100°C）') : L('CIRCULATOR UNPOWERED — plug Waterproof Heater Power Cord first!', '恒温棒未通电——请先开启干货密码柜取出并插入「防水恒温棒电源线」！')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${stages.map((st, i) => `<div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid ${melted?'#4ade80':st.col};text-align:center;">
              <div style="font-size:10px;font-weight:800;color:${st.col};">${st.nm}</div>
              <div style="font-family:monospace;font-size:10px;color:var(--muted);margin-top:2px;">${st.f}</div>
              <div style="font-family:monospace;font-size:26px;font-weight:900;color:${melted?'#4ade80':'#fff'};margin:6px 0;">${state.r58RampTemps[i]}°C</div>
              <div style="display:flex;gap:5px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r58Temp:${i}:-5" ${!plugged||melted?'disabled':''}>−5</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r58Temp:${i}:5" ${!plugged||melted?'disabled':''}>+5</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:${melted?'#4ade80':'var(--muted)'};text-align:center;">
            ${melted ? L('✓ 55°C → 65°C → 85°C ramp complete! Aromatic steam rises & the beeswax seal melts, freeing the Brass Latch Clevis Pin!', '✓ 55°C → 65°C → 85°C 三段温控完成！热气氤氲融化蜂蜡筒，露出黄铜门闩固定销！') : L('Convert 131°F, 149°F, and 185°F into Celsius to run the bath past the 62°C beeswax melt point.', '将 131°F、149°F、185°F 分别换算为摄氏度，即可平稳融化 62°C 蜂蜡筒！')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close', '关闭')}</button>
        </div>
      </div></div>`;
    }

    // 32. inspectFreezerLever
    if (ov === 'inspectFreezerLever') {
      const forged = has('r58_latch_built');
      const ready = (state.selected === 'brassHandle' && state.inv.includes('latchClevisPin')) || (state.selected === 'latchClevisPin' && state.inv.includes('brassHandle'));
      return combineBox(
        '🔧 Walk-In Brass Cold-Room Handle Assembly', '🔧 黄铜冷库门把手固定销拼装',
        'r58_combineLatch', forged ? 'prop_freezer_latch' : 'prop_freezer_lever', forged, ready,
        'BRASS CLEVIS PIN LOCKED INTO LEVER EYELET!', '黄铜门闩固定销已牢牢锁定在铸铜把手轴孔！',
        'Cast-brass freezer lever — pivot eyelet missing Brass Latch Clevis Pin', '铸铜冷库门把手杆轴孔空缺——缺少黄铜门闩固定销',
        '✋ Ready — tap the lever above to lock in the Brass Latch Clevis Pin!', '✋ 齐备 — 点击上方把手杆装入「黄铜门闩固定销」！',
        'Pick Latch Clevis Pin from your right toolbox first, then tap above.', '请先在右侧工具箱选中「黄铜门闩固定销」，再点击上方把手杆组装。'
      );
    }

    return null;
  }

  function selectCombine(ctx, id) {
    const { state, sfx, say, L } = ctx;
    const pairs = [
      ['magTapeReel', 'writeRing', 'inspectTapeReel', 'Inspecting Magnetic Tape Reel — tap directly with Write-Enable Ring to arm!', '放大 10.5 英寸磁带盘——点击扣入塑料写允许环！'],
      ['valveWheel', 'teflonRing', 'inspectValveWheel', 'Inspecting Valve Handwheel — tap directly with Copper Seal Gasket to seal!', '放大铸铁气阀手轮——点击装入紫铜密封垫圈！'],
      ['glassCarrier', 'microficheCard', 'inspectGlassCarrier', 'Inspecting Glass Carrier — tap directly with Microfiche Film to frame!', '放大缩微玻璃载片夹——点击夹入外交缩微平片！'],
      ['launchKeyB', 'extensionRod', 'inspectLaunchKeyB', 'Inspecting Deputy Key B — tap directly with Telescoping Linkage Rod to link!', '放大副官 B 号启动钥匙——点击装上伸缩机械同步连杆！'],
      ['coilFuse', 'copperBusbar', 'inspectCoilFuse', 'Inspecting Ceramic Coil Fuse — tap directly with Copper Busbar to bridge!', '放大陶瓷高压线圈保险丝——点击卡合紫铜励磁汇流排！'],
      ['heatCartridge', 'batteryPack', 'inspectDeicer', 'Inspecting De-Icer Cartridge — tap directly with 24V Cryo Battery to power!', '放大电热除霜芯——点击装入 24V 耐寒锂电池组！'],
      ['indentedPad', 'charcoalPencil', 'inspectNotepad', 'Inspecting Indented Notepad — tap directly with 4B Charcoal Pencil to rub!', '放大压痕黄色便签纸——点击用 4B 软炭绘图铅笔擦显！'],
      ['bareCable', 'trsPlug', 'inspectAudioCable', 'Inspecting Shielded Audio Cable — tap directly with Brass TRS Plug to crimp!', '放大屏蔽音频线——点击压接黄铜 6.35mm 音频插头！'],
      ['ivoryHookTip', 'ebonyHandle', 'inspectClaspHook', 'Inspecting Ivory Hook Blade — tap directly with Ebony Ferrule Handle to assemble!', '放大象牙暗扣钩头——点击拼装黑檀木旋纹握柄！'],
      ['brassHandle', 'latchClevisPin', 'inspectFreezerLever', 'Inspecting Cast-Brass Freezer Lever — tap directly with Latch Clevis Pin to lock!', '放大铸铜冷库门把手杆——点击装入黄铜门闩固定销！']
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
      magTapeReel: 'inspectTapeReel', writeRing: 'inspectTapeReel',
      valveWheel: 'inspectValveWheel', teflonRing: 'inspectValveWheel',
      glassCarrier: 'inspectGlassCarrier', microficheCard: 'inspectGlassCarrier',
      launchKeyB: 'inspectLaunchKeyB', extensionRod: 'inspectLaunchKeyB',
      coilFuse: 'inspectCoilFuse', copperBusbar: 'inspectCoilFuse',
      heatCartridge: 'inspectDeicer', batteryPack: 'inspectDeicer',
      indentedPad: 'inspectNotepad', charcoalPencil: 'inspectNotepad', revealedMemo: 'inspectNotepad',
      bareCable: 'inspectAudioCable', trsPlug: 'inspectAudioCable',
      ivoryHookTip: 'inspectClaspHook', ebonyHandle: 'inspectClaspHook',
      brassHandle: 'inspectFreezerLever', latchClevisPin: 'inspectFreezerLever'
    };
    if (map[id]) { state.overlay = map[id]; return true; }
    return false;
  }

  function evaluateKeypad(ctx, id) {
    const { state, say, L } = ctx;
    if (id === 'r49_terminal') {
      state.flags.add('r49_terminal_open');
      say(L('7294 accepted! The under-desk tape vault clicks open revealing the 10.5-Inch Magnetic Tape Reel!', '7294 校验通过！桌下磁带柜弹开，露出 10.5 英寸磁带盘！'), true);
      return true;
    }
    if (id === 'r51_hearth') {
      state.flags.add('r51_hearth_open');
      say(L('7492 verified (seven · four · nine · two)! The marble hearth brass cubby swings open revealing the Iron Flue Ratchet Crank!', '7492 正确（seven·four·nine·two）！大理石壁炉黄铜暗格打开，露出烟道棘轮摇柄！'), true);
      return true;
    }
    if (id === 'r52_locker') {
      state.flags.add('r52_locker_open');
      say(L('120080 verified (Azimuth 120°, Range 080 km at T=02 min)! The NORAD steel locker opens revealing Deputy Officer Key B!', '120080 拦截矢量正确（T=02 分方位 120°、距离 080 km）！装备钢柜开启，露出副官 B 号启动钥匙！'), true);
      return true;
    }
    if (id === 'r53_safe') {
      state.flags.add('r53_safe_open');
      say(L('9472 accepted (Paper→Al→Cu→Pb = Alpha #9 · Proton #4 · Beta− #7 · Gamma #2)! Lead isotope safe opens revealing the Shielded Lab Master Key!', '9472 正确（纸→铝→铜→铅 = #9·#4·#7·#2）！铅衬保险柜开启，露出核物理实验室总钥匙！'), true);
      return true;
    }
    if (id === 'r55_drawer') {
      state.flags.add('r55_drawer_open');
      say(L('8316 unlocked the oak dossier drawer! Four sworn witness affidavits and an inner 4-digit strongbox are revealed!', '8316 开启了橡木档案柜顶层抽屉！里面放着四份证人宣誓书与一只四位密码内铁盒！'), true);
      return true;
    }
    if (id === 'r55_strongbox') {
      state.flags.add('r55_strongbox_open');
      say(L('7539 verified! Hugo (#9) refuted by Exhibits #7 (9:50), #5 (10:02), & #3 (10:10) — strongbox opens revealing the Corridor Office Key!', '7539 破案成功！物证 #7（9:50）、#5（10:02）、#3（10:10）铁证揭穿雨果（#9）——铁盒弹开露出事务所走廊钥匙！'), true);
      return true;
    }
    if (id === 'r56_rack') {
      state.flags.add('r56_rack_open');
      say(L('2467 accepted (CARRIER Ch 2, 4, 6, 7)! Outboard rack swings open revealing the Brass 1/4-Inch TRS Plug & Signal-Flow Diagram!', '2467 正确（四路 CARRIER 通道）！机架压限器柜弹开，露出黄铜 6.35mm 音频插头与信号流路由图！'), true);
      return true;
    }
    if (id === 'r57_cabinet') {
      state.flags.add('r57_cabinet_open');
      say(L('3726 accepted (Bust 37" · Waist 26")! Gilded Parisian sewing cabinet opens revealing the Turned Ebony Ferrule Handle!', '3726 正确（胸围 37" · 腰围 26"）！鎏金缝纫柜弹开，露出黑檀木旋纹握柄！'), true);
      return true;
    }
    if (id === 'r58_pantry') {
      state.flags.add('r58_pantry_open');
      say(L('2075 accepted (1000 + 625 + 375 + 75 for 25 covers)! Dry-store pantry safe opens revealing the Waterproof Heater Power Cord!', '2075 晚宴配比精准（1000+625+375+75）！干货密码柜弹开，露出防水恒温棒电源线！'), true);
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

    // === ROOM 49: System/68 Tape Vault ===
    if (act === 'r49_openPunchCard') { state.overlay = 'r49PunchCard'; sfx.zoom(); return doneRender(); }
    if (act === 'r49_takeRing') { state.flags.add('r49_ring_taken'); addItem('writeRing'); return doneRender(); }
    if (act.startsWith('r49Bit:')) {
      const [, rStr, cStr] = act.split(':');
      const ri = Number(rStr), ci = Number(cStr);
      if (ri === 2 && ci === 5) {
        if (!state.r49ParityFlipped) {
          state.r49ParityFlipped = true;
          state.flags.add('r49_parity_fixed');
          sfx.unlock();
          say(L('Cleared jammed chad at Row 3, Col 5! All row & column parities are EVEN — 7-bit ASCII decodes 55·50·57·52 = 7294!', '清除第 3 行第 5 列卡孔错位！全表行列偶校验通过——7 位 ASCII 解码 55·50·57·52 = 7294！'), true);
        }
      } else {
        sfx.locked();
        say(L('Not the parity intersection! Check which single row has an ODD count of 1s and which single column (with LRC) is ODD.', '该位不是错位交点！请查找哪一行 1 的个数为奇数，以及哪一列（含 LRC 行）为奇数。'));
      }
      return doneRender();
    }
    if (act === 'r49_openTerminalKeypad') return openKeypad('r49_terminal', '7294', 4, ['Under-Desk Tape Vault Lock', '桌下磁带柜四位密码锁'], ['Enter the 4 corrected 7-bit ASCII digits decoded from the Hollerith punch card.', '输入穿孔卡片纠错后解码出的 4 位 ASCII 数字。'], ['R1', 'R2', 'R3', 'R4']);
    if (act === 'r49_takeTape') { state.flags.add('r49_tape_taken'); addItem('magTapeReel'); return doneRender(); }
    if (act === 'r49_readEmptyTerminal') { say(L('Under-desk tape vault is empty — you already retrieved the 10.5-Inch Magnetic Tape Reel.', '桌下磁带柜已空，你已经取出 10.5 英寸磁带盘。')); return doneRender(); }
    if (act === 'r49_combineTape') {
      if (has('r49_tape_armed')) { say(L('Magnetic Tape Reel is already write-enabled!', '磁带盘已经装好写允许环了！')); return doneRender(); }
      const ok = (state.selected === 'magTapeReel' && state.inv.includes('writeRing')) || (state.selected === 'writeRing' && state.inv.includes('magTapeReel'));
      if (ok) {
        removeItem('magTapeReel'); removeItem('writeRing'); state.flags.add('r49_tape_armed');
        if (!state.inv.includes('writableTapeReel')) state.inv.push('writableTapeReel');
        state.overlay = null; sfx.unlock();
        say(L('Snapped Write-Enable Ring into rear hub groove — Armed Magnetic Tape Reel added to toolbox!', '塑料写允许环扣入背面环槽——「装环磁带盘」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH 10.5-Inch Tape Reel & Write-Enable Ring, hold one in toolbox, and tap above!', '请集齐「10.5英寸磁带盘」与「塑料写允许环」，选中其一再点击上方装环！'));
      }
      return doneRender();
    }
    if (act === 'r49_mountTape') {
      if (state.selected === 'writableTapeReel') {
        removeItem('writableTapeReel'); state.flags.add('r49_tape_mounted'); sfx.keyInsert();
        say(L('Mounted Armed Magnetic Tape Reel onto the upper 9-track supply spindle! Tap again to thread vacuum columns & boot.', '装环磁带盘已装上九轨磁带机上轴！再点一次穿入真空柱并启动引导。'), true);
      } else if (state.selected === 'magTapeReel' || state.selected === 'writeRing') {
        sfx.locked(); say(L('NO RING, NO WRITE! Tap 🔍 on 10.5-Inch Tape Reel in toolbox and snap in the Write-Enable Ring first.', '无环禁写！先点道具栏「10.5英寸磁带盘」🔍 扣入「塑料写允许环」！'));
      } else {
        sfx.locked(); say(L('Left 9-track vertical tape drive is empty — arm & mount the 10.5-Inch Magnetic Tape Reel!', '左侧立式九轨磁带机空着——请先装环并安上「装环磁带盘」！'));
      }
      return doneRender();
    }
    if (act === 'r49_bootTape') return performPropTurn('r49_tape_in', () => {
      state.flags.add('r49_tape_booted'); sfx.unlock();
      say(L('9-track leader threaded & spinning! Green SYS READY beacon glows (wide view updated) — console prints: LOAD BOOT REGISTER OCTAL 536!', '磁带穿柱运转，绿色 SYS READY 指示灯点亮（全景同步更新）——主控台显示：LOAD BOOT REGISTER OCTAL 536！'), true);
    });
    if (act === 'r49_readTapeBooted') { say(L('Armed 9-track tape spinning cleanly — console CRT reads: LOAD BOOT REGISTER OCTAL 536!', '九轨启动磁带稳定运转中——主控台显示：LOAD BOOT REGISTER OCTAL 536！')); return doneRender(); }
    if (act === 'r49_openBootSwitches') { state.overlay = 'r49BootSwitches'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r49Boot:')) {
      const idx = Number(act.split(':')[1]);
      if (!has('r49_tape_booted') || has('r49_switches_done')) return doneRender();
      state.r49BootBits[idx] = !state.r49BootBits[idx]; sfx.screw();
      const target = [true, false, true, false, true, true, true, true, false];
      if (state.r49BootBits.every((v, i) => v === target[i])) {
        state.flags.add('r49_switches_done'); state.overlay = null; sfx.unlock();
        say(L('OCTAL 536 (101 011 110) verified! Halt register cleared — System Operator Punch Badge ejected onto console!', '八进制 536（101 011 110）引导成功！停机锁解除，系统操作员穿孔磁卡已弹出！'), true);
      }
      return doneRender();
    }
    if (act === 'r49_takeCard') { state.flags.add('r49_card_taken'); addItem('operatorCard'); return doneRender(); }
    if (act === 'r49_insertCard') {
      if (state.selected === 'operatorCard') {
        removeItem('operatorCard'); state.flags.add('r49_door_card_in'); sfx.keyInsert();
        say(L('Inserted System Operator Punch Badge into the brass cleanroom card slot! Tap again to release the magnetic bolt.', '系统操作员穿孔磁卡已插入防尘门读卡槽！再点一次解除电磁门锁。'), true);
      } else {
        sfx.locked(); say(L('Cleanroom steel exit door is magnetically locked — pick Operator Punch Badge from toolbox first!', '机房防尘钢门电磁锁闭——请先取得并选中「系统操作员穿孔磁卡」！'));
      }
      return doneRender();
    }
    if (act === 'r49_openDoor') return performPropTurn('r49_card_in', () => {
      state.flags.add('r49_door_open'); sfx.doorOpen();
      say(L('Magnetic bolt released and the cleanroom exit swung open onto the 1968 university corridor — Room 49 escaped!', '电磁锁啪嗒释放，防尘钢门向 1968 年高校走廊敞开——第 49 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 50: Subterranean Radiosonde Vault ===
    if (act === 'r50_openIsobarChart') { state.overlay = 'r50IsobarChart'; sfx.zoom(); return doneRender(); }
    if (act === 'r50_takeWheel') { state.flags.add('r50_wheel_taken'); addItem('valveWheel'); return doneRender(); }
    if (act === 'r50_readGantryPlaque') return openNote(
      ['Gantry Ideal-Gas Buoyancy Plaque', '配重架理想气体浮力黄铜铭牌'],
      ['MET LAB 50 · PV = nRT', '50 号地下气象洞库 · 摩尔浮力规程'],
      [
        'Cavern Standard Conditions:\n• T = 300 K, P_atm = 100 kPa → RT = 2500 L·kPa/mol\n• M_air = 29 g/mol, M_He = 4 g/mol → Net buoyant lift = 25 g per mole He\n\nRadiosonde Rig Specification:\n• Balloon + radiosonde dry tare mass = 750 g\n• Ceiling counterweight trip-switch requires exact net upward lift = 2250 g\n• Fixed helium transfer cylinder volume V = 60 L\n\nCompute exact helium pressure P = (n · R · T) / V in kPa!' + (has('r50_balloon_inflated') ? '\n\n[EXPOSED COUNTERWEIGHT PLAQUE]\nLow-Pressure Eye = 988 hPa · Set Fortin Barometer to [Eye + G1 + G2 + G3 + G4] hPa & sector vents STEEPEST → CALMEST!' : ''),
        '洞库标准工况：\n• T = 300 K、P_atm = 100 kPa → RT = 2500 L·kPa/mol\n• 空气摩尔质量 29 g/mol、氦气 4 g/mol → 每摩尔氦气净浮力 = 25 g\n\n探空气球配重规格：\n• 气球与探空仪干重 = 750 g\n• 顶部配重触发开关需精确净升力 = 2250 g\n• 固定输气钢瓶容积 V = 60 L\n\n按 P = (n · R · T) / V 算出精确充气气压（kPa）！' + (has('r50_balloon_inflated') ? '\n\n【配重升起显露铭牌】\n低压气旋眼 = 988 hPa · 将福廷气压计调至 [气旋眼 + G1 + G2 + G3 + G4] hPa，四区气阀按梯度从最陡到最平缓开启！' : '')
      ]
    );
    if (act === 'r50_takeGasket') { state.flags.add('r50_gasket_taken'); addItem('teflonRing'); return doneRender(); }
    if (act === 'r50_combineValve') {
      if (has('r50_valve_sealed')) { say(L('Sealed Regulator Valve is already assembled!', '密封调压阀轮已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'valveWheel' && state.inv.includes('teflonRing')) || (state.selected === 'teflonRing' && state.inv.includes('valveWheel'));
      if (ok) {
        removeItem('valveWheel'); removeItem('teflonRing'); state.flags.add('r50_valve_sealed');
        if (!state.inv.includes('sealedValve')) state.inv.push('sealedValve');
        state.overlay = null; sfx.unlock();
        say(L('Seated Copper Seal Gasket onto Cast-Iron Valve Handwheel — Sealed Regulator Valve added to toolbox!', '紫铜密封垫圈压入铸铁手轮——「密封调压阀轮」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Valve Handwheel & Copper Seal Gasket, hold one in toolbox, and tap above!', '请集齐「铸铁气阀手轮」与「紫铜密封垫圈」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r50_seatValve') {
      if (state.selected === 'sealedValve') {
        removeItem('sealedValve'); state.flags.add('r50_valve_seated'); sfx.keyInsert();
        say(L('Seated Sealed Regulator Valve onto the helium manifold stem! Tap again to dial pressure & inflate the balloon.', '密封调压阀轮已装上氦气汇流阀杆！再点一次调压充气。'), true);
      } else if (state.selected === 'valveWheel' || state.selected === 'teflonRing') {
        sfx.locked(); say(L('Unsealed handwheel leaks high-pressure helium! Tap 🔍 on Valve Handwheel & seat Copper Seal Gasket first.', '未装密封垫圈的手轮会高压漏气！先点道具栏「铸铁气阀手轮」🔍 装入紫铜密封垫圈！'));
      } else {
        state.overlay = 'r50HeliumManifold'; sfx.zoom();
        say(L('Compressed helium regulator stem is missing its Sealed Regulator Valve!', '氦气汇流阀杆缺少「密封调压阀轮」！'));
      }
      return doneRender();
    }
    if (act === 'r50_openManifoldFromProp') return performPropTurn('r50_valve_in', () => { state.overlay = 'r50HeliumManifold'; sfx.zoom(); say(L('Valve seated leak-free — dial exact PV=nRT helium pressure and open the transfer valve!', '密封阀轮就位——按理想气体公式调准精确充气气压！')); });
    if (act === 'r50_openManifold') { state.overlay = 'r50HeliumManifold'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r50Press:')) {
      if (!has('r50_valve_seated') || has('r50_balloon_inflated')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r50RegPressure = Math.max(1000, Math.min(7000, state.r50RegPressure + d));
      sfx.screw(); return doneRender();
    }
    if (act === 'r50_commitHelium') {
      if (!has('r50_valve_seated') || has('r50_balloon_inflated')) return doneRender();
      if (state.r50RegPressure === 5000) {
        state.flags.add('r50_balloon_inflated'); sfx.unlock();
        say(L('5000 kPa exact (120 mol He → 3000 g gross lift)! Weather balloon inflates & hoists counterweight (wide view updated), revealing Eye = 988 hPa!', '5000 kPa 精准充气（120 mol 氦气提供 3000 g 总升力）！气球升空拉起配重（全景更新），露出气旋眼 988 hPa 铭牌！'), true);
      } else {
        sfx.locked();
        say(L(state.r50RegPressure < 5000 ? 'Too low — balloon fails to lift the 2250 g counterweight! Check (750+2250)/25 × 2500 / 60.' : 'Over-pressure safety trip — risks bursting latex! Check (750+2250)/25 × 2500 / 60.', state.r50RegPressure < 5000 ? '气压不足，浮力拉不动 2250 g 配重！请重算 (750+2250)/25 × 2500 ÷ 60。' : '超压安全阀报警，恐撑破乳胶气球！请重算 (750+2250)/25 × 2500 ÷ 60。'));
      }
      return doneRender();
    }
    if (act === 'r50_openBarometer') { state.overlay = 'r50Barometer'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r50Vent:')) {
      if (!has('r50_balloon_inflated') || has('r50_barometer_open')) return doneRender();
      const sec = Number(act.split(':')[1]);
      if (state.r50VentOrder.includes(sec)) {
        state.r50VentOrder = state.r50VentOrder.filter(x => x !== sec);
      } else if (state.r50VentOrder.length < 4) {
        state.r50VentOrder.push(sec);
      }
      sfx.keybeep(sec + 2); return doneRender();
    }
    if (act === 'r50VentClear') { state.r50VentOrder = []; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r50Baro:')) {
      if (!has('r50_balloon_inflated') || has('r50_barometer_open')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r50BaroHpa = Math.max(980, Math.min(1030, state.r50BaroHpa + d));
      sfx.screw(); return doneRender();
    }
    if (act === 'r50_commitBarometer') {
      if (!has('r50_balloon_inflated') || has('r50_barometer_open')) return doneRender();
      if (state.r50VentOrder.join(',') === '2,3,4,1' && state.r50BaroHpa === 1015) {
        state.flags.add('r50_barometer_open'); state.overlay = null; sfx.unlock();
        say(L('Vents 2-3-4-1 (10>8>5>4) & 1015 hPa (988+27) exact! Mercury cistern catch springs open revealing the Cavern Bulkhead Key!', '气阀序 2-3-4-1 与 1015 hPa（988+27）精准匹配！福廷气压计暗槽弹开，露出洞库防爆门钥匙！'), true);
      } else {
        sfx.locked();
        say(L('Cistern catch refuses to release! Check steepest-to-calmest sector gradients (G = ΔP / [km/100]) and Eye 988 + sum(G).', '气压计卡销未松！核对四扇区气压梯度排序（最陡→最平缓）及 988 + 梯度总和。'));
      }
      return doneRender();
    }
    if (act === 'r50_takeKey') { state.flags.add('r50_key_taken'); addItem('bulkheadKey'); return doneRender(); }
    if (act === 'r50_insertKey') {
      if (state.selected === 'bulkheadKey') {
        removeItem('bulkheadKey'); state.flags.add('r50_door_key_in'); sfx.keyInsert();
        say(L('Inserted Cavern Bulkhead Key into the brass escutcheon! Tap again to unlatch and swing open.', '洞库防爆门钥匙已插进锁孔！再点一次旋开逃生。'), true);
      } else {
        sfx.locked(); say(L('Concrete meteorological bulkhead door is bolted — retrieve & hold Cavern Bulkhead Key first!', '地下气象洞库防爆门反锁了——请先取得并选中「洞库防爆门钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r50_turnKey') return performPropTurn('r50_dkey_in', () => {
      state.flags.add('r50_door_open'); sfx.doorOpen();
      say(L('Unlatched the subterranean cavern bulkhead and stepped out under open Atlantic skies — Room 50 escaped!', '旋开重型防爆门走出地下气象洞库，重见北大西洋晴空——第 50 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 51: The Chancellery Safe Room ===
    if (act === 'r51_readDispatchMemo') return openNote(
      ['Ambassador\'s Dispatch Filtering Memo', '大使馆外交密电筛选备忘录'],
      ['VIENNA CHANCELLERY 51 · 1966', '51 号维也纳外交密室 · 机密规程'],
      [
        'Optical Microfiche Screening Protocol:\n1. Sandwich the Diplomatic Microfiche Film inside the Marble Mantel Glass Carrier.\n2. Project all 6 cables on the desktop Kodak reader.\n3. Filter strictly for CLASS: TOP SECRET AND DEST: VIENNA — discard CONFIDENTIAL and BERN decoys.\n4. Sort the 4 surviving cables chronologically (Mar → Jun → Sep → Dec) and look up each Page-Line-Word (P-L-W) triplet in the Treatise on Vienna Protocol on the walnut shelf!',
        '缩微密电筛选规程：\n1. 将书桌上的「外交缩微平片」夹入壁炉台拾得的「缩微玻璃载片夹」。\n2. 放入桌面阅读器点亮投影全部 6 份外交密电。\n3. 严格筛选同时满足「密级：TOP SECRET」且「目的地：VIENNA」的 4 份密电，剔除 CONFIDENTIAL 与 BERN 诱饵。\n4. 按时间顺序（3月→6月→9月→12月）在胡桃木书架《维也纳礼宾条约》中查出页-行-词数词，开启大理石壁炉暗格！'
      ]
    );
    if (act === 'r51_takeFiche') { state.flags.add('r51_fiche_taken'); addItem('microficheCard'); return doneRender(); }
    if (act === 'r51_takeCarrier') { state.flags.add('r51_carrier_taken'); addItem('glassCarrier'); return doneRender(); }
    if (act === 'r51_openProtocolBook') { state.overlay = 'r51ProtocolBook'; sfx.fabric(); return doneRender(); }
    if (act === 'r51_combineFiche') {
      if (has('r51_fiche_framed')) { say(L('Framed Microfiche Carrier is already assembled!', '装帧缩微载片已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'glassCarrier' && state.inv.includes('microficheCard')) || (state.selected === 'microficheCard' && state.inv.includes('glassCarrier'));
      if (ok) {
        removeItem('glassCarrier'); removeItem('microficheCard'); state.flags.add('r51_fiche_framed');
        if (!state.inv.includes('loadedMicrofiche')) state.inv.push('loadedMicrofiche');
        state.overlay = null; sfx.unlock();
        say(L('Sandwiched Diplomatic Microfiche Film flat in the Glass Carrier — Framed Microfiche added to toolbox!', '外交缩微平片平整装帧进光学玻璃夹——「装帧缩微载片」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Glass Carrier & Microfiche Film, hold one in toolbox, and tap above!', '请集齐「缩微玻璃载片夹」与「外交缩微平片」，选中其一再点击上方装帧！'));
      }
      return doneRender();
    }
    if (act === 'r51_loadViewer') {
      if (state.selected === 'loadedMicrofiche') {
        removeItem('loadedMicrofiche'); state.flags.add('r51_viewer_loaded'); sfx.keyInsert();
        say(L('Slid Framed Microfiche Carrier into the Kodak reader platen! Tap again to power the amber halogen lamp.', '装帧缩微载片已滑入阅读器玻璃载片台！再点一次点亮琥珀卤素灯投影。'), true);
      } else if (state.selected === 'glassCarrier' || state.selected === 'microficheCard') {
        sfx.locked(); say(L('Loose film curls out of focus! Tap 🔍 on Glass Carrier in toolbox and sandwich Microfiche Film first.', '散片会卷曲失焦！先点道具栏「缩微玻璃载片夹」🔍 夹入「外交缩微平片」！'));
      } else {
        state.overlay = 'r51MicroficheViewer'; sfx.zoom();
        say(L('Microfiche optical platen is empty — frame & load the Diplomatic Microfiche first!', '缩微胶片阅读器载片台空着——请先装帧并放入「装帧缩微载片」！'));
      }
      return doneRender();
    }
    if (act === 'r51_lightViewer') return performPropTurn('r51_fiche_in', () => {
      state.flags.add('r51_viewer_lit'); state.overlay = 'r51MicroficheViewer'; sfx.unlock();
      say(L('Amber halogen lamp ignited! Six diplomatic cables projected — filter strictly for TOP SECRET + VIENNA!', '琥珀卤素灯点亮！六份外交密电清晰投影——筛选 TOP SECRET 且 VIENNA 的 4 份密电！'), true);
    });
    if (act === 'r51_openViewer') { state.overlay = 'r51MicroficheViewer'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r51Cable:')) {
      if (!has('r51_viewer_lit')) return doneRender();
      const idx = Number(act.split(':')[1]);
      if (state.r51SelectedCables.includes(idx)) state.r51SelectedCables = state.r51SelectedCables.filter(x => x !== idx);
      else state.r51SelectedCables.push(idx);
      sfx.keybeep(idx + 2);
      const sorted = [...state.r51SelectedCables].sort((a, b) => a - b).join(',');
      if (sorted === '0,2,4,5') {
        state.flags.add('r51_cables_filtered'); sfx.unlock();
        say(L('Filtered 4 TOP SECRET VIENNA cables! Chronological P-L-W: 14-2-3 → 27-1-5 → 42-3-2 → 68-2-4. Look them up in the Vienna Protocol book!', '4 份维也纳绝密密电筛选无误！按月序：14-2-3 → 27-1-5 → 42-3-2 → 68-2-4，请查阅《维也纳礼宾条约》！'), true);
      }
      return doneRender();
    }
    if (act === 'r51_openHearthKeypad') return openKeypad('r51_hearth', '7492', 4, ['Marble Hearth Concealed Dial', '雕花大理石壁炉暗锁'], ['Enter the 4 digits looked up chronologically (Mar → Jun → Sep → Dec) in Treatise on Vienna Protocol.', '输入按 3月→6月→9月→12月 在《维也纳礼宾条约》查出的 4 位数字。'], ['Mar', 'Jun', 'Sep', 'Dec']);
    if (act === 'r51_takeCrank') { state.flags.add('r51_crank_taken'); addItem('chuteCrank'); return doneRender(); }
    if (act === 'r51_readEmptyHearth') { say(L('The marble hearth cubby is empty — you already retrieved the Iron Flue Ratchet Crank.', '壁炉暗格已空，你已经取出烟道棘轮摇柄。')); return doneRender(); }
    if (act === 'r51_seatCrank') {
      if (state.selected === 'chuteCrank') {
        removeItem('chuteCrank'); state.flags.add('r51_chute_crank_in'); sfx.keyInsert();
        say(L('Seated Iron Flue Ratchet Crank onto the square gear arbor behind the ash plate! Tap again to pivot the cast-iron fireback open.', '烟道棘轮摇柄已套上壁炉方轴！再点一次旋转 180° 推开铸铁背板。'), true);
      } else {
        sfx.locked(); say(L('Square fireplace flue gear arbor is bare! Unlock the 7492 hearth cubby & pick Flue Ratchet Crank first.', '铸铁炉背方轴空着！请先开启壁炉暗格取出「烟道棘轮摇柄」。'));
      }
      return doneRender();
    }
    if (act === 'r51_turnCrank') return performPropTurn('r51_crank_in', () => {
      state.flags.add('r51_chute_open'); sfx.doorOpen();
      say(L('Cranked 180° — cast-iron fireback pivoted inward revealing the lit Viennese extraction chute (wide view updated) — Room 51 escaped!', '摇柄旋满 180° 推开铸铁炉背板，露出灯光明亮的维也纳使馆逃生暗道（全景同步更新）——第 51 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 52: NORAD Sector Four Bunker ===
    if (act === 'r52_openRadarPlot') { state.overlay = 'r52RadarPlot'; sfx.zoom(); return doneRender(); }
    if (act === 'r52_takeKeyA') { state.flags.add('r52_keya_taken'); addItem('launchKeyA'); return doneRender(); }
    if (act === 'r52_takeRod') { state.flags.add('r52_rod_taken'); addItem('extensionRod'); return doneRender(); }
    if (act === 'r52_openLockerKeypad') return openKeypad('r52_locker', '120080', 6, ['NORAD Steel Equipment Locker', 'NORAD 钢制装备柜六位密码锁'], ['Enter 6-digit T=02 min Intercept Vector: [Azimuth 3 digits][Range 3 digits].', '输入 T=02 分钟拦截矢量 6 位密码：[方位角 3 位][距离 3 位]。'], ['A1', 'A2', 'A3', 'R1', 'R2', 'R3']);
    if (act === 'r52_takeKeyB') { state.flags.add('r52_keyb_taken'); addItem('launchKeyB'); return doneRender(); }
    if (act === 'r52_readEmptyLocker') { say(L('Steel equipment locker is empty — you already retrieved Deputy Officer Key B.', '钢制装备柜已空，你已经取出副官 B 号启动钥匙。')); return doneRender(); }
    if (act === 'r52_combineKeyB') {
      if (has('r52_keyb_linked')) { say(L('Linkage-Armed Key B is already assembled!', '连杆联动 B 号钥匙已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'launchKeyB' && state.inv.includes('extensionRod')) || (state.selected === 'extensionRod' && state.inv.includes('launchKeyB'));
      if (ok) {
        removeItem('launchKeyB'); removeItem('extensionRod'); state.flags.add('r52_keyb_linked');
        if (!state.inv.includes('linkedLaunchKey')) state.inv.push('linkedLaunchKey');
        state.overlay = null; sfx.unlock();
        say(L('Locked Telescoping Linkage Rod onto Deputy Key B — Linkage-Armed Key B added to toolbox!', '伸缩同步连杆锁入副官 B 号钥匙——「连杆联动B号钥匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Deputy Key B & Telescoping Linkage Rod, hold one in toolbox, and tap above!', '请集齐「副官B号启动钥匙」与「伸缩机械同步连杆」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r52_insertKeyA') {
      if (state.selected === 'launchKeyA') {
        removeItem('launchKeyA'); state.flags.add('r52_keya_in'); sfx.keyInsert();
        say(L('Seated Commander Key A into Station A! Now seat Linkage-Armed Key B & set Heading/CPA.', '指挥官 A 号钥匙已插入 A 席锁芯！请再插入连杆 B 号钥匙并核对航向与 CPA。'), true);
      } else {
        sfx.locked(); say(L('Station A awaits Commander Key A! Pick Commander Key A from your toolbox first.', 'A 席需要「指挥官A号启动钥匙」，请先在右侧工具箱选中！'));
      }
      return doneRender();
    }
    if (act === 'r52_insertKeyB') {
      if (state.selected === 'linkedLaunchKey') {
        removeItem('linkedLaunchKey'); state.flags.add('r52_keyb_in'); sfx.keyInsert();
        say(L('Seated Linkage-Armed Key B into Station B — 2-meter sync rod bridges across to Station A!', '连杆联动 B 号钥匙已插入 B 席，两米同步连杆成功贯通双台！'), true);
      } else if (state.selected === 'launchKeyB' || state.selected === 'extensionRod') {
        sfx.locked(); say(L('Stations are 2 meters apart! Tap 🔍 on Deputy Key B in toolbox and attach Telescoping Linkage Rod first.', '双控制台相距两米单人够不到！先点道具栏「副官B号启动钥匙」🔍 接上伸缩机械同步连杆！'));
      } else {
        sfx.locked(); say(L('Station B requires Linkage-Armed Key B — combine Deputy Key B + Linkage Rod first!', 'B 席需要组装完成的「连杆联动B号钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r52_openDualConsole') { state.overlay = 'r52DualConsole'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r52Head:')) {
      if (has('r52_override_on')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r52HeadingDeg = ((state.r52HeadingDeg + d) % 360 + 360) % 360;
      sfx.screw(); return doneRender();
    }
    if (act.startsWith('r52Cpa:')) {
      if (has('r52_override_on')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r52CpaKm = Math.max(10, Math.min(90, state.r52CpaKm + d));
      sfx.screw(); return doneRender();
    }
    if (act === 'r52_engageSyncKeys') {
      if (has('r52_override_on')) return doneRender();
      if (!has('r52_keya_in') || !has('r52_keyb_in')) {
        sfx.locked(); say(L('Insert BOTH Commander Key A and Linkage-Armed Key B first!', '请先同时插入 A 号钥匙与连杆 B 号钥匙！')); return doneRender();
      }
      if (state.r52HeadingDeg === 150 && state.r52CpaKm === 40) {
        state.flags.add('r52_override_on'); state.overlay = null; sfx.unlock();
        say(L('150° Course · 40 km CPA authorized! Synchronized dual-key turn trips EMERALD BLAST OVERRIDE (wide view updated) & retracts the blast-door pin!', '150° 航向 · 40 km 最近交会距校验通过！双钥同步旋开，绿色防爆解除灯点亮（全景同步更新）！'), true);
      } else {
        sfx.locked();
        say(L('Authorization mismatch! Compute course heading of v=(+20√3 E, −60 N) and perpendicular CPA range (P1·v = 0).', '参数不符！由速度矢量 v=(+20√3 东, −60 北) 算出真航向，并检验 T=01 处 P1·v=0 的最近交会距！'));
      }
      return doneRender();
    }
    if (act === 'r52_tapLockedDoor') { sfx.locked(); say(L('DEFCON pneumatic blast pin is engaged! Authorize 150°/40 km and perform synchronized dual-key turn on the console first.', '防爆门气压插销锁死中！请先在双人控制台输入航向与 CPA 并完成双钥同步解除！')); return doneRender(); }
    if (act === 'r52_spinWheel') {
      state.flags.add('r52_door_unpinned'); sfx.screw();
      say(L('Spun the ribbed steel blast-door handwheel 3 full counter-clockwise turns — locking dogs retracted! Tap again to haul open.', '逆时针旋足三圈防爆钢门手轮，周边锁舌全部退回！再点一次奋力拉开大门。'), true);
      return doneRender();
    }
    if (act === 'r52_haulDoor') {
      state.flags.add('r52_door_open'); sfx.doorOpen();
      say(L('Hauled open the heavy NORAD Sector Four blast door into the sunlit mountain exit shaft — Room 52 escaped!', '拉开厚重的 NORAD 四区防爆钢门，步入阳光通透的出口竖井——第 52 室逃脱成功！'), true);
      finishRoom(); return doneRender();
    }

    // === ROOM 53: The Wilson Cloud Chamber ===
    if (act === 'r53_openGeigerLog') { state.overlay = 'r53GeigerLog'; sfx.zoom(); return doneRender(); }
    if (act === 'r53_takeFuse') { state.flags.add('r53_fuse_taken'); addItem('coilFuse'); return doneRender(); }
    if (act === 'r53_takeBusbar') { state.flags.add('r53_busbar_taken'); addItem('copperBusbar'); return doneRender(); }
    if (act === 'r53_combineBridge') {
      if (has('r53_bridge_built')) { say(L('Fused Helmholtz Power Bridge is already assembled!', '亥姆霍兹励磁桥已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'coilFuse' && state.inv.includes('copperBusbar')) || (state.selected === 'copperBusbar' && state.inv.includes('coilFuse'));
      if (ok) {
        removeItem('coilFuse'); removeItem('copperBusbar'); state.flags.add('r53_bridge_built');
        if (!state.inv.includes('magnetBridge')) state.inv.push('magnetBridge');
        state.overlay = null; sfx.unlock();
        say(L('Clipped Ceramic Coil Fuse onto Copper Terminal Busbar — Fused Helmholtz Power Bridge added to toolbox!', '陶瓷保险丝卡入紫铜汇流排——「亥姆霍兹励磁桥」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Ceramic Coil Fuse & Copper Busbar, hold one in toolbox, and tap above!', '请集齐「陶瓷高压线圈保险丝」与「紫铜励磁汇流排」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r53_clampBridge') {
      if (state.selected === 'magnetBridge') {
        removeItem('magnetBridge'); state.flags.add('r53_bridge_in'); sfx.keyInsert();
        say(L('Clamped Fused Helmholtz Power Bridge onto the brass coil binding posts! Tap again to throw the knife switch.', '亥姆霍兹励磁桥已卡紧在线圈接线柱上！再点一次合闸通电。'), true);
      } else if (state.selected === 'coilFuse' || state.selected === 'copperBusbar') {
        sfx.locked(); say(L('Incomplete bridge! Tap 🔍 on Ceramic Coil Fuse in toolbox and clip onto Copper Busbar first.', '励磁桥尚未组合！先点道具栏「陶瓷高压线圈保险丝」🔍 与紫铜汇流排卡合！'));
      } else {
        state.overlay = 'r53CloudChamber'; sfx.zoom();
        say(L('Helmholtz magnet coils are open-circuit — assemble & clamp the Fused Helmholtz Bridge first!', '亥姆霍兹线圈断路未励磁——请先组装并卡上「亥姆霍兹励磁桥」！'));
      }
      return doneRender();
    }
    if (act === 'r53_throwSwitch') return performPropTurn('r53_bridge_in_prop', () => {
      state.flags.add('r53_chamber_lit'); state.overlay = 'r53CloudChamber'; sfx.unlock();
      say(L('Knife switch thrown! Blue-white arc lamp & inward B-field energized (wide view updated), illuminating Tracks #9, #4, #7, #2!', '刀闸合上！蓝白弧光灯与入纸磁场同时点亮（全景同步更新），清晰显现 #9、#4、#7、#2 四条粒子轨迹！'), true);
    });
    if (act === 'r53_openCloudChamber') { state.overlay = 'r53CloudChamber'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r53Track:')) {
      if (!has('r53_chamber_lit')) return doneRender();
      const idx = Number(act.split(':')[1]);
      state.r53TrackTags[idx] = state.r53TrackTags[idx] >= 4 ? 1 : state.r53TrackTags[idx] + 1;
      sfx.keybeep(idx + 2);
      if (state.r53TrackTags.join(',') === '1,2,3,4') {
        state.flags.add('r53_tracks_classified'); sfx.unlock();
        say(L('All 4 tracks classified: #9=Alpha, #4=Proton, #7=Beta−, #2=Gamma! Order them by increasing Geiger shielding (Paper→Al→Cu→Pb) for the lead safe!', '全部 4 条云室轨迹标定无误：#9=Alpha、#4=Proton、#7=Beta−、#2=Gamma！按盖革屏蔽序开启铅衬保险柜！'), true);
      }
      return doneRender();
    }
    if (act === 'r53_openSafeKeypad') return openKeypad('r53_safe', '9472', 4, ['Lead-Lined Isotope Safe', '铅衬同位素保险柜密码锁'], ['Enter the 4 cloud-chamber Track Numbers in increasing shielding order: Paper → 1mm Al → 5mm Cu → 50mm Pb.', '按屏蔽递增顺序输入 4 个云室轨迹编号：纸 → 1mm 铝 → 5mm 铜 → 50mm 铅。'], ['Pap', 'Al', 'Cu', 'Pb']);
    if (act === 'r53_takeKey') { state.flags.add('r53_key_taken'); addItem('leadExitKey'); return doneRender(); }
    if (act === 'r53_readEmptySafe') { say(L('The lead isotope safe is empty — you already retrieved the Shielded Lab Master Key.', '铅衬同位素保险柜已空，你已经取出核物理实验室总钥匙。')); return doneRender(); }
    if (act === 'r53_insertKey') {
      if (state.selected === 'leadExitKey') {
        removeItem('leadExitKey'); state.flags.add('r53_door_key_in'); sfx.keyInsert();
        say(L('Inserted Shielded Lab Master Key into the lead-clad door cylinder! Tap again to turn & exit.', '核物理实验室总钥匙已插入铅衬钢门锁芯！再点一次旋开逃脱。'), true);
      } else {
        sfx.locked(); say(L('Radiation-shielded lab door is locked — unlock the 9472 isotope safe & hold Shielded Lab Key first!', '辐射屏蔽钢门反锁了——请先开启 9472 保险柜并选中「核物理实验室总钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r53_turnKey') return performPropTurn('r53_dkey_in', () => {
      state.flags.add('r53_door_open'); sfx.doorOpen();
      say(L('Retracted the heavy bolt and stepped out of the 1958 nuclear physics basement — Room 53 escaped!', '旋开重型门栓走出 1958 年大学地下核物理实验室——第 53 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 54: Permafrost Seed Cryo-Vault ===
    if (act === 'r54_readCryoProtocol') return openNote(
      ['Svalbard Permafrost Preservation Protocol', '斯瓦尔巴北极冻土库温控与标本规程'],
      ['CRYO-VAULT 54 · KELVIN & LATIN GRID', '54 号低温库 · 开尔文与四宫格'],
      [
        '1. KELVIN THERMOSTAT THRESHOLDS (K = °C + 273):\n• Chamber 1 (Seed Bay): exactly 18°C below freezing (0°C)\n• Chamber 2 (Buffer Lock): 15°C warmer than Seed Bay\n• Chamber 3 (De-Icer Coil): 39°C above freezing to fracture permafrost rime\n\n2. 4×4 HERITAGE GRAIN SPECIMEN GRID:\n• Place Wheat (W), Rye (R), Barley (B), Oats (O) once in every row, every column, AND every 2×2 aluminum quadrant!\n• Six drawers are bolted fixed in place. Solve to release the Cryo-Override Keycard.\n\n3. BLAST DOOR DE-ICING:\n• Power the De-Icer Cartridge with the 24V Cryo Battery and thaw the door card reader before swiping!',
        '1. 开尔文低温三室标准（K = °C + 273）：\n• 一室（种子库）：冰点（0°C）以下 18°C\n• 二室（缓冲气闸）：比种子库高 15°C\n• 三室（除霜热圈）：冰点以上 39°C 以震裂永冻冰霜\n\n2. 4×4 传世谷物四宫格标本阵：\n• 小麦(W)、黑麦(R)、大麦(B)、燕麦(O) 在每行、每列及每个 2×2 四宫格各恰现一次！\n• 六个螺栓固定抽屉不可变动，填满即弹出低温库门禁卡。\n\n3. 防爆门除霜：\n• 将 24V 电池装入除霜芯并接入墙面除霜盒融化门禁冰霜，方可刷卡逃脱！'
      ]
    );
    if (act === 'r54_takeBattery') { state.flags.add('r54_battery_taken'); addItem('batteryPack'); return doneRender(); }
    if (act === 'r54_openThermostat') { state.overlay = 'r54Thermostat'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r54K:')) {
      if (has('r54_thermo_open')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      state.r54KelvinDials[i] = Math.max(240, Math.min(330, state.r54KelvinDials[i] + d));
      sfx.screw();
      if (state.r54KelvinDials[0] === 255 && state.r54KelvinDials[1] === 270 && state.r54KelvinDials[2] === 312) {
        state.flags.add('r54_thermo_open'); state.overlay = null; sfx.unlock();
        say(L('255 K / 270 K / 312 K calibrated! Thermostat thermal-probe bay opens revealing the Thermal De-Icer Cartridge!', '255 K / 270 K / 312 K 精准校准！温控探头舱弹开，露出电热除霜芯！'), true);
      }
      return doneRender();
    }
    if (act === 'r54_takeCartridge') { state.flags.add('r54_cartridge_taken'); addItem('heatCartridge'); return doneRender(); }
    if (act === 'r54_combineDeicer') {
      if (has('r54_deicer_built')) { say(L('Powered Thermal De-Icer is already assembled!', '通电除霜装置已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'heatCartridge' && state.inv.includes('batteryPack')) || (state.selected === 'batteryPack' && state.inv.includes('heatCartridge'));
      if (ok) {
        removeItem('heatCartridge'); removeItem('batteryPack'); state.flags.add('r54_deicer_built');
        if (!state.inv.includes('poweredDeicer')) state.inv.push('poweredDeicer');
        state.overlay = null; sfx.unlock();
        say(L('Snapped 24V Cryo Lithium Battery into Thermal De-Icer Cartridge — Powered De-Icer added to toolbox!', '24V 耐寒锂电池装入电热除霜芯——「通电除霜装置」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH De-Icer Cartridge & 24V Cryo Battery, hold one in toolbox, and tap above!', '请集齐「电热除霜芯」与「24V耐寒锂电池组」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r54_plugDeicer') {
      if (state.selected === 'poweredDeicer') {
        removeItem('poweredDeicer'); state.flags.add('r54_deicer_in'); sfx.keyInsert();
        say(L('Clamped Powered Thermal De-Icer into the door-frame heater bus! Tap again to flip the amber heating toggle.', '通电除霜装置已卡入除霜接线盒插座！再点一次合闸加热除霜。'), true);
      } else if (state.selected === 'heatCartridge' || state.selected === 'batteryPack') {
        sfx.locked(); say(L('Unpowered cartridge cannot heat! Tap 🔍 on De-Icer Cartridge in toolbox & snap in 24V Cryo Battery first.', '未装电池无法发热！先点道具栏「电热除霜芯」🔍 装入 24V 耐寒锂电池组！'));
      } else {
        sfx.locked(); say(L('Door-seal heater bus socket is empty — assemble & clamp the Powered Thermal De-Icer!', '门框除霜接线盒空着——请先组装并接入「通电除霜装置」！'));
      }
      return doneRender();
    }
    if (act === 'r54_toggleDeicer') return performPropTurn('r54_deicer_in_prop', () => {
      state.flags.add('r54_door_defrosted'); sfx.unlock();
      say(L('Amber de-icer coils glow bright (wide view updated), melting thick permafrost rime off the blast-door card reader!', '琥珀色除霜热圈全功率通电（全景同步更新），防爆门读卡器上的厚霜迅速融化！'), true);
    });
    if (act === 'r54_readHeaterOn') { say(L('Amber thermal de-icer coils humming warmly — the blast-door card reader is completely thawed!', '除霜线圈稳定加热中——右侧防爆门读卡器已彻底解冻！')); return doneRender(); }
    if (act === 'r54_openSeedGrid') { state.overlay = 'r54SeedGrid'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r54Cell:')) {
      if (has('r54_grid_open')) return doneRender();
      const idx = Number(act.split(':')[1]);
      if ([0, 3, 4, 6, 10, 13].includes(idx)) return doneRender();
      state.r54SeedGrid[idx] = state.r54SeedGrid[idx] >= 4 ? 1 : state.r54SeedGrid[idx] + 1;
      sfx.keybeep((idx % 6) + 1);
      const sol = [1, 3, 2, 4, 2, 4, 1, 3, 3, 1, 4, 2, 4, 2, 3, 1];
      if (state.r54SeedGrid.every((v, i) => v === sol[i])) {
        state.flags.add('r54_grid_open'); state.overlay = null; sfx.unlock();
        say(L('WBRO / ROWB / BWOR / ORBW verified! Emerald LEDs flash across the 4×4 seed array — Cryo-Override Keycard ejected!', '4×4 谷物四宫格拉丁方校验通过！翠绿指示灯齐亮，低温库门禁卡已弹出！'), true);
      }
      return doneRender();
    }
    if (act === 'r54_takeKeycard') { state.flags.add('r54_keycard_taken'); addItem('vaultKeycard'); return doneRender(); }
    if (act === 'r54_insertKeycard') {
      if (!has('r54_door_defrosted')) {
        sfx.locked(); say(L('Blast-door card reader is encased in solid permafrost ice! Power & activate the wall de-icer junction first!', '防爆门读卡器被厚重永冻冰霜封死了！请先组装并启动墙面除霜装置！')); return doneRender();
      }
      if (state.selected === 'vaultKeycard') {
        removeItem('vaultKeycard'); state.flags.add('r54_door_card_in'); sfx.keyInsert();
        say(L('Inserted Cryo-Override Keycard into the thawed steel reader! Tap again to release the compression seal.', '低温库门禁卡已插入解冻读卡槽！再点一次解除气密压锁。'), true);
      } else {
        sfx.locked(); say(L('Thawed reader awaits Cryo-Override Keycard — solve the 4×4 seed grid & pick Cryo Keycard first!', '读卡器等待刷卡——请先解开 4×4 谷物标本阵并选中「低温库门禁卡」！'));
      }
      return doneRender();
    }
    if (act === 'r54_openDoor') return performPropTurn('r54_card_in', () => {
      state.flags.add('r54_door_open'); sfx.doorOpen();
      say(L('Pneumatic compression seal hissed open and the Arctic cryo-vault hatch swung out into glacial twilight — Room 54 escaped!', '气密压锁嘶声释放，厚重保温防爆舱门推向极地暮色雪原——第 54 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 55: The Rain-Slicked Casefile ===
    if (act === 'r55_readCaseSummary') return openNote(
      ['1947 Pier 4 Heist Case Dossier', '1947 四号码头劫案卷宗摘要'],
      ['LA NOIR OFFICE 55 · DETECTIVE DESK', '55 号黑色电影侦探事务所'],
      [
        'Case Notes — Pier / Dock 4 Heist (10:00–10:15 PM):\n• Someone tore the top page off my yellow legal pad — faint dry stylus indentations remain on the second sheet. Shade it lightly with a soft 4B charcoal pencil!\n• Cross-check all 5 hard evidence exhibits pinned on the corkboard against the sworn witness affidavits locked inside the oak filing cabinet.',
        '四号码头劫案备忘（晚 10:00–10:15）：\n• 有人撕走了我黄色便签本的首页，但第二页留下了清晰的压痕——用软炭 4B 铅笔斜擦显影！\n• 将软木案情板上的五份硬物证与锁在橡木档案柜里的四份宣誓书逐条核对，揪出说谎者！'
      ]
    );
    if (act === 'r55_takePad') { state.flags.add('r55_pad_taken'); addItem('indentedPad'); return doneRender(); }
    if (act === 'r55_takePencil') { state.flags.add('r55_pencil_taken'); addItem('charcoalPencil'); return doneRender(); }
    if (act === 'r55_combineMemo') {
      if (has('r55_memo_rubbed')) { say(L('Carbon-impression memo is already shaded & readable!', '压痕便签已经用炭笔擦显清晰了！')); return doneRender(); }
      const ok = (state.selected === 'indentedPad' && state.inv.includes('charcoalPencil')) || (state.selected === 'charcoalPencil' && state.inv.includes('indentedPad'));
      if (ok) {
        removeItem('indentedPad'); removeItem('charcoalPencil'); state.flags.add('r55_memo_rubbed');
        if (!state.inv.includes('revealedMemo')) state.inv.push('revealedMemo');
        sfx.unlock();
        say(L('Shaded sideways with 4B charcoal! Hidden memo reads: "SLAT ANGLE = 45° — READ ONLY AMBER LIT BANDS TOP TO BOTTOM — SKIP RED-PINNED DECOYS"!', '4B 软炭铅笔斜擦显影：「百叶窗角度 = 45° — 仅自上而下读取琥珀光带内的数字 — 跳过红图钉诱饵」！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Indented Notepad & 4B Charcoal Pencil, hold one in toolbox, and tap above!', '请集齐「压痕黄色便签纸」与「4B软炭绘图铅笔」，选中其一再点击上方擦显！'));
      }
      return doneRender();
    }
    if (act === 'r55_openBlinds') { state.overlay = 'r55BlindsControl'; sfx.zoom(); return doneRender(); }
    if (act === 'r55_unhookCord') {
      state.flags.add('r55_cord_unhooked'); sfx.keyInsert();
      say(L('Unhooked brass blind cord from the wall cleat! Now tilt the metal slats to exact angle.', '已从黄铜壁钩解开百叶窗拉绳！现可调节叶片倾角。'), true);
      return doneRender();
    }
    if (act.startsWith('r55Slat:')) {
      if (!has('r55_cord_unhooked') || has('r55_blinds_aligned')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r55SlatAngle = Math.max(0, Math.min(90, state.r55SlatAngle + d));
      sfx.screw();
      if (state.r55SlatAngle === 45) {
        state.flags.add('r55_blinds_aligned'); state.overlay = null; sfx.unlock();
        say(L('Venetian blinds locked at 45°! Sharp amber neon bars slice across the cork caseboard (wide view updated) — check the lit digits!', '金属百叶窗定格 45°！锐利的琥珀霓虹光带横切软木案情板（全景同步更新）——前往读取光带数字！'), true);
      }
      return doneRender();
    }
    if (act === 'r55_openCaseBoard') { state.overlay = 'r55CaseBoard'; sfx.zoom(); return doneRender(); }
    if (act === 'r55_openDrawerKeypad') return openKeypad('r55_drawer', '8316', 4, ['Oak Filing Cabinet Drawer Lock', '橡木档案柜顶层密码锁'], ['Read the 4 unpinned digits inside the 45° amber neon bands from top to bottom (skip red-pinned decoys).', '自上而下读取 45° 琥珀光带内无红图钉的 4 位数字（忽略红图钉诱饵）。'], ['1st', '2nd', '3rd', '4th']);
    if (act === 'r55_readAffidavits') return openNote(
      ['Sworn Witness Affidavits & Strongbox Plaque', '四份证人宣誓书与内铁盒铭牌'],
      ['DOCK 4 HEIST · ALIBI CONTRADICTION', '4 号码头劫案 · 不在场证明核对'],
      [
        'SWORN AFFIDAVITS (Pier / Dock 4 Heist Window 10:00–10:15 PM):\n• Victor (#1): Took the 9:45 PM ferry and reached Midtown Hotel completely dry at 10:08 PM.\n• Clara (#4): Stayed inside Midtown Hotel from 9:55 PM and answered the 10:02–10:07 PM phone call.\n• Arthur (#8): Checked in and sat in the Midtown Hotel lobby continuously from 9:30 PM.\n• Hugo (#9): Claims he drove across the Drawbridge out of Dock 4 at 10:05 PM right after rain started at 10:00 PM and reached Midtown at 10:12 PM.\n\nINNER STRONGBOX PLAQUE:\nEnter the 3 Exhibit Numbers that refute the lying witness in CHRONOLOGICAL ORDER of their start times, followed by the Liar\'s Suspect Number!',
        '四份宣誓书（4 号码头劫案时段 22:00–22:15）：\n• 维克多（#1）：乘 9:45 渡轮离开码头，10:08 干爽抵达中城酒店。\n• 克拉拉（#4）：9:55 起待在中城酒店，并接听了 10:02–10:07 的来电。\n• 亚瑟（#8）：9:30 起一直在中城酒店大堂坐着。\n• 雨果（#9）：声称自己在 10:00 开始下雨后，于 10:05 驾车通过吊桥离开 4 号码头，10:12 抵达中城。\n\n内层铁盒铜铭牌：\n按物证「起始时间先后顺序」输入驳倒说谎者的 3 份物证编号，最后接说谎者的嫌疑人编号（共 4 位）！'
      ]
    );
    if (act === 'r55_openStrongboxKeypad') return openKeypad('r55_strongbox', '7539', 4, ['Inner Filing Strongbox', '档案柜内层密码铁盒'], ['Enter [3 refuting Exhibit #s in chronological start order] + [Liar Suspect #].', '依次输入[按起始时间排序的 3 份反证物证编号] + [说谎者编号]。'], ['Ex1', 'Ex2', 'Ex3', 'ID']);
    if (act === 'r55_takeOfficeKey') { state.flags.add('r55_key_taken'); addItem('officeExitKey'); return doneRender(); }
    if (act === 'r55_insertKey') {
      if (state.selected === 'officeExitKey') {
        removeItem('officeExitKey'); state.flags.add('r55_door_key_in'); sfx.keyInsert();
        say(L('Inserted Corridor Office Key into the brass night-latch cylinder! Tap again to turn & exit.', '事务所走廊钥匙已插入黄铜暗锁！再点一次旋开出门。'), true);
      } else {
        sfx.locked(); say(L('Frosted-glass office door is night-latched — crack the strongbox & hold Corridor Office Key first!', '磨砂玻璃走廊门反锁了——请先揭穿说谎者打开铁盒并选中「事务所走廊钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r55_turnKey') return performPropTurn('r55_dkey_in', () => {
      state.flags.add('r55_door_open'); sfx.doorOpen();
      say(L('Turned the night-latch and stepped out into the neon-lit 1947 rainy Los Angeles hallway — Room 55 escaped!', '旋开暗锁步出霓虹闪烁的 1947 年雨夜洛杉矶走廊——第 55 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 56: Studio B Control Room ===
    if (act === 'r56_readEngineerSheet') return openNote(
      ['Studio B 1974 Engineer Track Sheet', 'B 号录音棚 1974 录音师分轨单'],
      ['STUDIO 56 · 8-TRACK ISOLATION', '56 号模拟控制室 · 载波筛选'],
      [
        'Mastering & Lockdown Override Protocol:\n1. On the 8-channel walnut mixing console, solo tracks to inspect each channel\'s visual bus-tag readout (NOISE vs CARRIER) and peak VU gain.\n2. Outboard Rack Lock = the 4 CARRIER channel numbers in ascending order.\n3. Compressor Trigger Threshold = exact SUM of the 4 CARRIER track dB gains.\n4. Repair the stripped Shielded Audio Cable with the Brass TRS Plug inside the rack before patching the door relay!',
        '母带检修与 ON AIR 锁闭解除规程：\n1. 在八通道胡桃木调音台独奏检查各路的总线标记（NOISE 或 CARRIER）与峰值 VU 增益。\n2. 机架压限器柜密码 = 四路 CARRIER 通道号按升序排列。\n3. 压限器触发阈值 = 四路 CARRIER 通道的 dB 增益总和。\n4. 从机架柜取得 6.35mm 插头并修复屏蔽音频线后，按信号流图接通跳线板！'
      ]
    );
    if (act === 'r56_takeCable') { state.flags.add('r56_cable_taken'); addItem('bareCable'); return doneRender(); }
    if (act === 'r56_openConsole') { state.overlay = 'r56MixingConsole'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r56Solo:')) {
      const idx = Number(act.split(':')[1]);
      state.r56SoloCh[idx] = !state.r56SoloCh[idx]; sfx.keybeep(idx + 1);
      const target = [false, true, false, true, false, true, true, false];
      if (state.r56SoloCh.every((v, i) => v === target[i])) {
        state.flags.add('r56_carriers_found'); sfx.unlock();
        say(L('Isolated the 4 CARRIER channels: Ch 2 (+3), Ch 4 (+6), Ch 6 (+5), Ch 7 (+4) → Rack Code 2467 & Summed Gain +18 dB!', '四路 CARRIER 通道筛选精准：Ch2(+3)、Ch4(+6)、Ch6(+5)、Ch7(+4) → 机架密码 2467，总增益 +18 dB！'), true);
      }
      return doneRender();
    }
    if (act === 'r56_openRackKeypad') return openKeypad('r56_rack', '2467', 4, ['Outboard Compressor Rack Lock', '机架压限器柜四位密码锁'], ['Enter the 4 CARRIER channel numbers in ascending order.', '按升序输入四路 CARRIER 载波通道编号。'], ['C1', 'C2', 'C3', 'C4']);
    if (act === 'r56_readSignalDiagram') return openNote(
      ['Outboard Signal-Flow Patch Diagram', '模拟跳线板信号流路由规范'],
      ['STUDIO 56 · 4-CABLE DIRECTED CHAIN', '56 号控制室 · 四线串联约束'],
      [
        'Patch-Bay Signal Constraints (4 cables across 3 intermediate processors):\n1. Signal originates at TAPE OUT and must terminate at LOCK IN.\n2. PREAMP must immediately follow TAPE.\n3. EQ must precede COMP so compression acts on equalized tone.\n4. REVERB and BUS must remain BYPASSED because wet ambience corrupts the trigger tone.\n5. COMP threshold dial must match the summed isolated CARRIER VU gain (+18 dB).',
        '跳线板四线信号流约束（TAPE OUT 与 LOCK IN 之间串联 3 台设备）：\n1. 信号自 TAPE OUT 出发，最终接入 LOCK IN。\n2. PREAMP 必须紧接在 TAPE 之后。\n3. EQ 必须排在 COMP 之前，确保先均衡后压限。\n4. REVERB 与 BUS 必须旁路，避免湿声混响破坏触发纯音。\n5. 压限器阈值须调至四路载波通道的 VU 增益总和（+18 dB）。'
      ]
    );
    if (act === 'r56_takePlug') { state.flags.add('r56_plug_taken'); addItem('trsPlug'); return doneRender(); }
    if (act === 'r56_combineCable') {
      if (has('r56_cable_soldered')) { say(L('Soldered TRS Patch Cable is already repaired!', '6.35mm 跳线已经压接修复完成了！')); return doneRender(); }
      const ok = (state.selected === 'bareCable' && state.inv.includes('trsPlug')) || (state.selected === 'trsPlug' && state.inv.includes('bareCable'));
      if (ok) {
        removeItem('bareCable'); removeItem('trsPlug'); state.flags.add('r56_cable_soldered');
        if (!state.inv.includes('repairedPatchCable')) state.inv.push('repairedPatchCable');
        state.overlay = null; sfx.unlock();
        say(L('Crimped & soldered Brass TRS Plug onto Shielded Audio Cable — Soldered TRS Cable added to toolbox!', '黄铜 6.35mm 插头压接焊牢音频线——「修复6.35mm跳线」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Shielded Audio Cable & Brass TRS Plug, hold one in toolbox, and tap above!', '请集齐「屏蔽音频线」与「黄铜6.35mm音频插头」，选中其一再点击上方压接！'));
      }
      return doneRender();
    }
    if (act === 'r56_wireCable') {
      if (state.selected === 'repairedPatchCable') {
        removeItem('repairedPatchCable'); state.flags.add('r56_cable_wired'); sfx.keyInsert();
        say(L('Plugged Soldered TRS Patch Cable into the TT patch-bay matrix! Tap again to route the 3 processors & dial threshold.', '修复 6.35mm 跳线已插入跳线矩阵板！再点一次串联路由并设定压限阈值。'), true);
      } else if (state.selected === 'bareCable' || state.selected === 'trsPlug') {
        sfx.locked(); say(L('Cable end is stripped bare! Tap 🔍 on Shielded Audio Cable in toolbox and crimp Brass TRS Plug first.', '线头未压接插头！先点道具栏「屏蔽音频线」🔍 压接黄铜 6.35mm 音频插头！'));
      } else {
        state.overlay = 'r56PatchBay'; sfx.zoom();
        say(L('Patch-bay matrix is missing its 4th balanced TRS lead — repair & plug Soldered TRS Cable first!', '跳线板缺少第四根平衡跳线——请先修复并接入「修复6.35mm跳线」！'));
      }
      return doneRender();
    }
    if (act === 'r56_openPatchFromProp') return performPropTurn('r56_cable_in', () => { state.overlay = 'r56PatchBay'; sfx.zoom(); say(L('4th patch lead seated! Route TAPE → 3 processors → LOCK & dial the +18 dB threshold!', '四根跳线齐备！请按信号流图排布三台处理器并将压限阈值调至 +18 dB！')); });
    if (act === 'r56_openPatch') { state.overlay = 'r56PatchBay'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r56Node:')) {
      if (!has('r56_cable_wired') || has('r56_relay_tripped')) return doneRender();
      const nd = act.split(':')[1];
      if (state.r56SignalChain.includes(nd)) state.r56SignalChain = state.r56SignalChain.filter(x => x !== nd);
      else if (state.r56SignalChain.length < 3) state.r56SignalChain.push(nd);
      sfx.keyInsert(); return doneRender();
    }
    if (act === 'r56ClearPatch') { state.r56SignalChain = []; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r56Comp:')) {
      if (!has('r56_cable_wired') || has('r56_relay_tripped')) return doneRender();
      const d = Number(act.split(':')[1]);
      state.r56CompDb = Math.max(6, Math.min(24, state.r56CompDb + d));
      sfx.screw(); return doneRender();
    }
    if (act === 'r56_triggerRelay') {
      if (!has('r56_cable_wired') || has('r56_relay_tripped')) return doneRender();
      if (state.r56SignalChain.join('>') === 'PREAMP>EQ>COMP' && state.r56CompDb === 18) {
        state.flags.add('r56_relay_tripped'); state.overlay = null; sfx.unlock();
        say(L('TAPE→PREAMP→EQ→COMP→LOCK @ +18 dB verified! Red ON AIR lockdown extinguished (wide view updated) & Acoustic Airlock Key tray popped open!', 'TAPE→PREAMP→EQ→COMP→LOCK 与 +18 dB 精准触发！红色 ON AIR 锁闭灯熄灭（全景同步更新），隔音气密门钥匙弹出！'), true);
      } else {
        sfx.locked();
        say(L('Relay did not trip! Verify clean dry chain TAPE → PREAMP → EQ → COMP → LOCK (no REVERB/BUS) and threshold = summed CARRIER gain (+18 dB).', '继电器未吸合！请核对无混响纯干声链路 TAPE → PREAMP → EQ → COMP → LOCK 与四路载波总增益（+18 dB）。'));
      }
      return doneRender();
    }
    if (act === 'r56_takeAirlockKey') { state.flags.add('r56_key_taken'); addItem('airlockStudioKey'); return doneRender(); }
    if (act === 'r56_insertKey') {
      if (state.selected === 'airlockStudioKey') {
        removeItem('airlockStudioKey'); state.flags.add('r56_door_key_in'); sfx.keyInsert();
        say(L('Inserted Acoustic Airlock Key into the soundproof studio deadbolt! Tap again to turn & exit.', '隔音气密门钥匙已插入录音棚门锁！再点一次旋开逃脱。'), true);
      } else {
        sfx.locked(); say(L('Heavy acoustic airlock door is locked — trip the patch-bay relay & hold Acoustic Airlock Key first!', '重型隔音气密门紧锁——请先触发跳线板继电器取得并选中「隔音气密门钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r56_turnKey') return performPropTurn('r56_dkey_in', () => {
      state.flags.add('r56_door_open'); sfx.doorOpen();
      say(L('Dropped the acoustic compression lever and swung open the 1974 Studio B airlock door — Room 56 escaped!', '解除隔音压紧门栓推开 1974 年 B 号模拟录音棚大门——第 56 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 57: Atelier Saint-Honore ===
    if (act === 'r57_openPatternTable') { state.overlay = 'r57PatternTable'; sfx.zoom(); return doneRender(); }
    if (act === 'r57_openMirrorSpec') { state.overlay = 'r57MirrorSpec'; sfx.fabric(); return doneRender(); }
    if (act === 'r57_takeHook') { state.flags.add('r57_hook_taken'); addItem('ivoryHookTip'); return doneRender(); }
    if (act.startsWith('r57Notch:')) {
      const idx = Number(act.split(':')[1]);
      if (state.r57NotchAligned[idx]) return doneRender();
      state.r57NotchAligned[idx] = true; sfx.fabric();
      if (state.r57NotchAligned.every(Boolean)) {
        state.flags.add('r57_patterns_aligned'); sfx.unlock();
        say(L('All 4 French couture pattern notches aligned: Bust 37", Waist 26", Sleeve 24", Shoulder 15" → Sewing Cabinet code 3726!', '四张巴黎高定纸样平衡缺口全部拼接：胸围 37"、腰围 26"、袖长 24"、肩宽 15" → 鎏金缝纫柜密码 3726！'), true);
      }
      return doneRender();
    }
    if (act === 'r57_openCabinetKeypad') return openKeypad('r57_cabinet', '3726', 4, ['Gilded Parisian Sewing Cabinet', '鎏金巴黎缝纫柜密码锁'], ['Enter [Bust in inches][Waist in inches] from the aligned kraft pattern notches.', '输入拼接纸样得出的 [胸围英寸][腰围英寸] 四位密码。'], ['B1', 'B2', 'W1', 'W2']);
    if (act === 'r57_takeHandle') { state.flags.add('r57_handle_taken'); addItem('ebonyHandle'); return doneRender(); }
    if (act === 'r57_readEmptyCabinet') { say(L('Gilded sewing cabinet drawer is empty — you already retrieved the Turned Ebony Ferrule Handle.', '鎏金缝纫柜已空，你已经取出黑檀木旋纹握柄。')); return doneRender(); }
    if (act === 'r57_combineHook') {
      if (has('r57_hook_built')) { say(L('Couture Bust Clasp Tool is already assembled!', '高定胸衣暗扣起子已经组装完成了！')); return doneRender(); }
      const ok = (state.selected === 'ivoryHookTip' && state.inv.includes('ebonyHandle')) || (state.selected === 'ebonyHandle' && state.inv.includes('ivoryHookTip'));
      if (ok) {
        removeItem('ivoryHookTip'); removeItem('ebonyHandle'); state.flags.add('r57_hook_built');
        if (!state.inv.includes('corsetClaspKey')) state.inv.push('corsetClaspKey');
        state.overlay = null; sfx.unlock();
        say(L('Fitted Ivory Hook Blade into Turned Ebony Ferrule Handle — Couture Bust Clasp Tool added to toolbox!', '象牙暗扣钩头榫接黑檀木握柄——「高定胸衣暗扣起子」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Ivory Hook Blade & Ebony Ferrule Handle, hold one in toolbox, and tap above!', '请集齐「象牙暗扣钩头」与「黑檀木旋纹握柄」，选中其一再点击上方拼装！'));
      }
      return doneRender();
    }
    if (act === 'r57_openMannequinDials') { state.overlay = 'r57MannequinDials'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r57Dial:')) {
      if (has('r57_dials_aligned')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      state.r57MetricDials[i] = Math.max(20, Math.min(120, state.r57MetricDials[i] + d));
      sfx.screw();
      if (state.r57MetricDials[0] === 94 && state.r57MetricDials[1] === 66 && state.r57MetricDials[2] === 61 && state.r57MetricDials[3] === 38) {
        state.flags.add('r57_dials_aligned'); state.overlay = null; sfx.unlock();
        say(L('94 · 66 · 61 · 38 cm metric calibration accepted! Hidden bust clasp catch released — now slip your Couture Bust Clasp Tool beneath the velvet bodice!', '94 · 66 · 61 · 38 cm 公制换算精准通过！丝绒胸衣暗扣已松脱——现用「高定胸衣暗扣起子」撬开人台！'), true);
      }
      return doneRender();
    }
    if (act === 'r57_slipHook') {
      if (state.selected === 'corsetClaspKey') {
        removeItem('corsetClaspKey'); state.flags.add('r57_hook_in'); sfx.keyInsert();
        say(L('Slipped Couture Bust Clasp Tool cleanly beneath the velvet corset bone! Tap again to lever open the mahogany bust.', '高定胸衣暗扣起子已探入丝绒胸骨暗缝！再点一次撬开红木人台。'), true);
      } else if (state.selected === 'ivoryHookTip' || state.selected === 'ebonyHandle') {
        sfx.locked(); say(L('Incomplete clasp tool! Tap 🔍 on Ivory Hook Blade in toolbox and fit the Ebony Ferrule Handle first.', '起子尚未拼装！先点道具栏「象牙暗扣钩头」🔍 装上黑檀木旋纹握柄！'));
      } else {
        sfx.locked(); say(L('Concealed brass bust seam awaits the Couture Bust Clasp Tool!', '隐藏黄铜人台胸缝需要组装好的「高定胸衣暗扣起子」！'));
      }
      return doneRender();
    }
    if (act === 'r57_leverClasp') return performPropTurn('r57_hook_in_prop', () => {
      state.flags.add('r57_mannequin_open'); sfx.unlock();
      say(L('Levered the hidden brass clasp open — mahogany couture bust split apart (wide view updated), revealing the Gilded Atelier Salon Key on crimson velvet!', '撬开隐藏铜扣，红木人台沿暗缝优雅开启（全景同步更新），绯红丝绒槽内闪烁着鎏金工坊沙龙钥匙！'), true);
    });
    if (act === 'r57_takeSalonKey') { state.flags.add('r57_key_taken'); addItem('coutureSalonKey'); return doneRender(); }
    if (act === 'r57_readEmptyMannequin') { say(L('Crimson velvet recess inside the split couture mannequin is empty — you already took the Gilded Salon Key.', '红木高定人台暗格已空，你已经取出鎏金工坊沙龙钥匙。')); return doneRender(); }
    if (act === 'r57_insertKey') {
      if (state.selected === 'coutureSalonKey') {
        removeItem('coutureSalonKey'); state.flags.add('r57_door_key_in'); sfx.keyInsert();
        say(L('Inserted Gilded Atelier Salon Key into the ornate bronze French keyhole! Tap again to unbolt & exit.', '鎏金工坊沙龙钥匙已插入雕花铜锁孔！再点一次旋开法式沙龙大门。'), true);
      } else {
        sfx.locked(); say(L('Paneled French salon doors are bolted — split the couture mannequin & hold Gilded Salon Key first!', '法式雕花沙龙大门紧锁——请先撬开红木人台取出并选中「鎏金工坊沙龙钥匙」！'));
      }
      return doneRender();
    }
    if (act === 'r57_turnKey') return performPropTurn('r57_dkey_in', () => {
      state.flags.add('r57_door_open'); sfx.doorOpen();
      say(L('Unbolted the paneled French salon doors onto sunlit Rue Saint-Honore — Room 57 escaped!', '推开法式雕花沙龙大门步入晨光洒落的巴黎圣奥诺雷街——第 57 室逃脱成功！'), true);
      finishRoom();
    });

    // === ROOM 58: La Brigade Copper Kitchen ===
    if (act === 'r58_openRecipeLedger') { state.overlay = 'r58RecipeLedger'; sfx.fabric(); return doneRender(); }
    if (act === 'r58_takeHandle') { state.flags.add('r58_handle_taken'); addItem('brassHandle'); return doneRender(); }
    if (act === 'r58_openPantryKeypad') return openKeypad('r58_pantry', '2075', 4, ['Dry-Store Pantry Safe', '米其林干货储藏密码柜'], ['Scale the 6-cover truffle jus ingredients proportionally to 25 covers and sum all 4 quantities.', '将 6 人份黑松露酱汁四味原料等比放大至 25 人份并求和（4 位数字）。'], ['1K', '100', '10', '1']);
    if (act === 'r58_takeCord') { state.flags.add('r58_cord_taken'); addItem('powerCord'); return doneRender(); }
    if (act === 'r58_readEmptyPantry') { say(L('Dry-store pantry safe is empty — you already retrieved the Waterproof Heater Power Cord.', '干货密码柜已空，你已经取出防水恒温棒电源线。')); return doneRender(); }
    if (act === 'r58_plugCord') {
      if (state.selected === 'powerCord') {
        removeItem('powerCord'); state.flags.add('r58_cord_in'); sfx.keyInsert();
        say(L('Seated Waterproof Heater Power Cord into the stainless sous-vide circulator head! Tap again to program the 3-stage Celsius ramp.', '防水恒温棒电源线已插入慢煮机头！再点一次设定三段摄氏升温曲线。'), true);
      } else {
        state.overlay = 'r58SousVide'; sfx.zoom();
        say(L('Sous-vide immersion bath is cold and unpowered — unlock the 2075 pantry & plug Waterproof Heater Power Cord first!', '低温慢煮水浴槽冰冷断电——请先开启 2075 干货柜并接入「防水恒温棒电源线」！'));
      }
      return doneRender();
    }
    if (act === 'r58_openSousVideFromProp') return performPropTurn('r58_cord_in_prop', () => { state.overlay = 'r58SousVide'; sfx.zoom(); say(L('Circulator powered on! Convert 131°F, 149°F, 185°F to Celsius to melt the 62°C beeswax seal!', '慢煮恒温头通电就绪！请将 131°F、149°F、185°F 换算为摄氏度融化 62°C 蜂蜡筒！')); });
    if (act === 'r58_openSousVide') { state.overlay = 'r58SousVide'; sfx.zoom(); return doneRender(); }
    if (act.startsWith('r58Temp:')) {
      if (!has('r58_cord_in') || has('r58_wax_melted')) return doneRender();
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      state.r58RampTemps[i] = Math.max(40, Math.min(100, state.r58RampTemps[i] + d));
      sfx.screw();
      if (state.r58RampTemps[0] === 55 && state.r58RampTemps[1] === 65 && state.r58RampTemps[2] === 85) {
        state.flags.add('r58_wax_melted'); state.overlay = null; sfx.unlock();
        say(L('55°C · 65°C · 85°C thermal ramp complete! Aromatic steam rises across the Mauviel copper pans (wide view updated) & melts the beeswax seal freeing the Brass Latch Clevis Pin!', '55°C · 65°C · 85°C 三段恒温精准达成！红铜锅下蒸汽袅袅升腾（全景同步更新），蜂蜡筒彻底融化露出黄铜门闩固定销！'), true);
      }
      return doneRender();
    }
    if (act === 'r58_takePin') { state.flags.add('r58_pin_taken'); addItem('latchClevisPin'); return doneRender(); }
    if (act === 'r58_combineLatch') {
      if (has('r58_latch_built')) { say(L('Complete Brass Freezer Handle is already assembled!', '完整黄铜冷库门把手已经拼装完成了！')); return doneRender(); }
      const ok = (state.selected === 'brassHandle' && state.inv.includes('latchClevisPin')) || (state.selected === 'latchClevisPin' && state.inv.includes('brassHandle'));
      if (ok) {
        removeItem('brassHandle'); removeItem('latchClevisPin'); state.flags.add('r58_latch_built');
        if (!state.inv.includes('assembledFreezerLatch')) state.inv.push('assembledFreezerLatch');
        state.overlay = null; sfx.unlock();
        say(L('Locked Brass Latch Clevis Pin through the lever pivot eyelet — Complete Brass Freezer Handle added to toolbox!', '黄铜门闩固定销穿过把手轴孔锁定——「完整黄铜冷库门把手」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Freezer Lever & Latch Clevis Pin, hold one in toolbox, and tap above!', '请集齐「铸铜冷库门把手杆」与「黄铜门闩固定销」，选中其一再点击上方组装！'));
      }
      return doneRender();
    }
    if (act === 'r58_boltHandle') {
      if (state.selected === 'assembledFreezerLatch') {
        removeItem('assembledFreezerLatch'); state.flags.add('r58_door_latch_in'); sfx.keyInsert();
        say(L('Bolted Complete Brass Freezer Handle onto the walk-in cam spindle! Tap again to pull down & crack the frozen rubber gasket.', '完整黄铜冷库门把手已装上凸轮轴！再点一次下压把手撬开冷库大门。'), true);
      } else if (state.selected === 'brassHandle' || state.selected === 'latchClevisPin') {
        sfx.locked(); say(L('Unpinned lever slips off the cam! Tap 🔍 on Freezer Lever in toolbox and lock in the Latch Clevis Pin first.', '缺少固定销的把手一压就脱轴！先点道具栏「铸铜冷库门把手杆」🔍 装入黄铜门闩固定销！'));
      } else {
        sfx.locked(); say(L('Walk-in brass cold-room door is missing its cam lever handle — assemble & bring Complete Freezer Handle!', '重型黄铜冷库门缺少门把手——请组装并选中「完整黄铜冷库门把手」！'));
      }
      return doneRender();
    }
    if (act === 'r58_pullHandle') return performPropTurn('r58_latch_in', () => {
      state.flags.add('r58_door_open'); sfx.doorOpen();
      say(L('Pulled the weighted brass handle down, cracked the cold-room gasket, and stepped out of the three-Michelin-star kitchen — WAVE 6 GRAND FINALE ESCAPED!', '用力压下重型黄铜门把手撬开冷库气密门，步出巴黎米其林三星红铜厨房——第六波全部十室圆满通关！'), true);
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
