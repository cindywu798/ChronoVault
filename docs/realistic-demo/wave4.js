/* RealEscape Wave 4 (Rooms 29–38 · Act 4: Industrial & Maritime Marvels) — 100% Parity with Native SwiftUI RealEscape */
window.RE_WAVE4 = (() => {
  const ROOMS = {
    29: { id: 29, badge: ['ROOM 29', '第 29 室'], stars: '★★★★★', diff: ['Lv.29 Very Hard', 'Lv.29 高难'], title: ['The Iron Horse Cab', '蒸汽机车驾驶室'], sub: ['Cab 29 · 1924 Pacific 4-6-2', '29 室 · 1924 太平洋型蒸汽机车'], thumb: 'img/r29_room_main.jpg' },
    30: { id: 30, badge: ['ROOM 30', '第 30 室'], stars: '★★★★★', diff: ['Lv.30 Very Hard', 'Lv.30 高难'], title: ['The Airship Control Car', '齐柏林飞艇吊舱控制室'], sub: ['Gondola 30 · 1936 Zeppelin', '30 室 · 1936 齐柏林飞艇吊舱'], thumb: 'img/r30_room_main.jpg' },
    31: { id: 31, badge: ['ROOM 31', '第 31 室'], stars: '★★★★★', diff: ['Lv.31 Very Hard', 'Lv.31 高难'], title: ['The Grand Liner Bridge', '远洋邮轮舰桥驾驶台'], sub: ['Bridge 31 · 1928 North Atlantic', '31 室 · 1928 北大西洋邮轮舰桥'], thumb: 'img/r31_room_main.jpg' },
    32: { id: 32, badge: ['ROOM 32', '第 32 室'], stars: '★★★★★', diff: ['Lv.32 Very Hard', 'Lv.32 高难'], title: ['The Art-Deco Broadcast Booth', '装饰艺术无线电广播室'], sub: ['Studio 32 · 1938 AM Control', '32 室 · 1938 调幅无线电播控室'], thumb: 'img/r32_room_onair.jpg' },
    33: { id: 33, badge: ['ROOM 33', '第 33 室'], stars: '★★★★★', diff: ['Lv.33 Very Hard', 'Lv.33 高难'], title: ['The Subterranean Signal Box', '地下地铁信号控制塔'], sub: ['Tower 33 · 1950s Interlocking', '33 室 · 1950年代地铁联锁塔'], thumb: 'img/r33_room_main.jpg' },
    34: { id: 34, badge: ['ROOM 34', '第 34 室'], stars: '★★★★★', diff: ['Lv.34 Very Hard', 'Lv.34 高难'], title: ['The Hydro Turbine Hall', '水电站水轮机大厅'], sub: ['Gallery 34 · 1941 Dam Plant', '34 室 · 1941 水电站水轮机厅'], thumb: 'img/r34_room_dark.jpg' },
    35: { id: 35, badge: ['ROOM 35', '第 35 室'], stars: '★★★★★', diff: ['Lv.35 Very Hard', 'Lv.35 高难'], title: ['The Fresnel Lantern Crown', '古灯塔菲涅尔透镜室'], sub: ['Crown 35 · 1889 First-Order', '35 室 · 1889 一等菲涅尔灯塔室'], thumb: 'img/r35_room_dark.jpg' },
    36: { id: 36, badge: ['ROOM 36', '第 36 室'], stars: '★★★★★', diff: ['Lv.36 Very Hard', 'Lv.36 高难'], title: ['The Warbird Hangar Cockpit', '复古机库驾驶舱'], sub: ['Hangar 36 · 1944 Recon Craft', '36 室 · 1944 高空侦察机驾驶舱'], thumb: 'img/r36_room_dark.jpg' },
    37: { id: 37, badge: ['ROOM 37', '第 37 室'], stars: '★★★★★', diff: ['Lv.37 Very Hard', 'Lv.37 高难'], title: ['The Victorian Iron Foundry', '维多利亚铸铁工坊'], sub: ['Foundry 37 · 1892 Cupola Works', '37 室 · 1892 维多利亚铸铁坊'], thumb: 'img/r37_room_main.jpg' },
    38: { id: 38, badge: ['ROOM 38', '第 38 室'], stars: '★★★★★', diff: ['Lv.38 Expert', 'Lv.38 专家'], title: ['The Alpine Rack Switchhouse', '瑞士山地齿轮铁路扳道房'], sub: ['Switch 38 · 1912 Abt Cog Rail', '38 室 · 1912 瑞士齿轨扳道房'], thumb: 'img/r38_room_main.jpg' }
  };

  const ITEMS = {
    // Room 29 (4)
    brassTongs:         { name: ['Forged Coal Tongs', '锻铁火钳'], ico: '🥢', propAsset: 'prop_hibashi_tongs', desc: ['Heavy forged locomotive fireman tongs from the coal bunker. Inspect the Cobalt-Glazed Tin Plate to grip it safely for firebox heating.', '煤斗旁的锻铁司炉火钳。点「钴釉铁片」🔍 夹紧后方可安全伸入火箱烘烤显字。'] },
    tinPlate:           { name: ['Cobalt-Glazed Tin Plate', '钴釉铁片'], ico: '🪪', propAsset: 'prop_tin_plate', desc: ['Baldwin workshop plate stamped "COBALT-GLAZE TALLY — LEGIBLE AT 400°F". Tap 🔍 and grip it with Forged Coal Tongs before holding over coals!', '刻有「钴釉铭片——400°F 显影」的铁片。先点 🔍 用锻铁火钳夹持再入炉烘烤！'] },
    tongsWithPlate:     { name: ['Tongs Gripping Plate', '火钳夹持的铁片'], ico: '🔥', propAsset: 'prop_tongs_plate', desc: ['Cobalt-Glazed Tin Plate gripped securely in Forged Coal Tongs. Open the cast-iron firebox damper and heat it over the anthracite coals!', '已用锻铁火钳稳稳夹紧的钴釉铁片，打开火箱炉门伸入炽炭上方烘烤显影！'] },
    detentKey:          { name: ['Quadrant Detent Key', '黄铜节气阀棘齿键'], ico: '🔑', propAsset: 'prop_detent_key', desc: ['Machined brass throttle pawl detent key ejected from the pressurized steam locker. Seat it in the 8-notch brass throttle quadrant.', '锅炉达标后从蒸汽暗盒弹出的黄铜棘齿键，插入 8 档节气阀扇形盘解锁档位拉杆。'] },
    // Room 30 (4)
    valveHandle:        { name: ['Ballast Valve Lever', '硬铝压载水阀柄'], ico: '🔧', propAsset: 'prop_vent_crank', desc: ['Riveted duralumin ballast dump lever from the chart table. Fit onto missing Station B3 spindle to level the Zeppelin.', '海图桌上的硬铝压载水阀柄，装上 B3 号压载站阀轴即可操作全艇配平。'] },
    spokePin:           { name: ['Rudder Spoke Pin', '黄铜舵轮插销'], ico: '📌', propAsset: 'prop_spoke_pin', desc: ['Machined brass rudder wheel spoke pin recovered from the leveled barometer housing. Combine with Rudder Clutch Gear Collar!', '飞艇配平后从气压计盒取出的黄铜舵轮插销，与方向舵离合齿圈拼装成离合钥匙！'] },
    gearCollar:         { name: ['Rudder Gear Collar', '方向舵离合齿圈'], ico: '⚙️', propAsset: 'prop_brass_gear', desc: ['Bronze transverse-bore rudder clutch collar unlocked from the 3-leg barometric drum box. Tap 🔍 and thread Brass Rudder Spoke Pin!', '解开三段气压密码筒取出的方向舵离合齿圈。点 🔍 穿入黄铜舵轮插销即可成型！'] },
    rudderLockKey:      { name: ['Rudder Clutch Key', '方向舵离合钥匙'], ico: '🗝️', propAsset: 'prop_rudder_key', desc: ['Assembled Zeppelin rudder clutch key. Insert into the mahogany rudder wheel central hub and spin hard starboard!', '拼装完成的齐柏林方向舵离合钥匙，插入中央舵轮轴心并打满右舵解锁龙骨走廊舱门！'] },
    // Room 31 (4)
    brassWingnut:       { name: ['Binnacle Wingnut', '黄铜罗经蝶形螺母'], ico: '🔩', propAsset: 'prop_brass_wingnut', desc: ['Solid brass marine binnacle retaining wingnut from the signal flag locker. Combine with the Kelvin Soft-Iron Sphere!', '信号旗柜旁的黄铜罗经蝶形螺母，与开尔文软铁校正球旋紧组装成磁差校正器！'] },
    softIronBall:       { name: ['Kelvin Iron Sphere', '开尔文软铁校正球'], ico: '⚫', propAsset: 'prop_kelvin_ball', desc: ['Painted cast soft-iron quadrantal compensator sphere unlocked from the Chadburn telegraph. Tap 🔍 and fasten the Brass Wingnut!', '敲响车钟顺序后从底座取出的开尔文软铁校正球。点 🔍 旋上黄铜蝶形螺母！'] },
    assembledKelvinBall:{ name: ['Kelvin Compensator', '磁差校正球组件'], ico: '🧭', propAsset: 'prop_kelvin_mounted', desc: ['Assembled Kelvin soft-iron sphere with brass retaining wingnut. Bolt onto the empty starboard binnacle bracket!', '装配螺母完毕的开尔文磁差校正球，装上黄铜罗经箱右舷空支架掀开罗经罩！'] },
    wingDoorKey:        { name: ['Bridge Wing Key', '翼桥水密门钥匙'], ico: '🗝️', propAsset: 'prop_harbor_key', desc: ['Heavy brass North Atlantic watertight bridge-wing door key released by aligning the binnacle pelorus ring.', '校准罗经方位环后弹出的远洋邮轮翼桥水密门黄铜钥匙。'] },
    // Room 32 (4)
    splicingFoil:       { name: ['Splicing Foil', '铝箔磁带接驳条'], ico: '🎞️', propAsset: 'prop_splicing_foil', desc: ['Conductive 45° diagonal aluminum broadcast splicing foil from the editing desk. Flip the torn tape head-in before bonding!', '剪辑台上的 45° 斜切铝箔磁带接驳条。先将倒卷断带首尾翻转再粘接！'] },
    tornTape:           { name: ['Tail-Out Tape Strip', '倒卷断裂醋酸磁带'], ico: '📼', propAsset: 'prop_torn_tape', desc: ['Snapped oxide master tape stamped "◄ TAIL-OUT REEL" with backward cue pulses "5 · 8 · 9". Tap 🔍 to flip head-in & splice with Aluminum Foil!', '印有「◄ TAIL-OUT」倒卷标记与反向脉冲「5 · 8 · 9」的断带。点 🔍 翻转首尾后用铝箔条接驳！'] },
    splicedTape:        { name: ['Spliced Master Tape', '翻转接驳后的母带'], ico: '🔊', propAsset: 'prop_spliced_tape', desc: ['Head-in restored master acetate tape bonded cleanly at 45°. Thread across the chrome dual-reel recorder heads and press PLAY!', '翻转并 45° 接驳完毕的正向母带，装上双盘录音机磁头按播放读取示波器载频！'] },
    interlockPlug:      { name: ['ON-AIR Interlock Plug', '胶木联锁安全插头'], ico: '🔌', propAsset: 'prop_interlock_plug', desc: ['Bakelite broadcast studio electromagnetic interlock plug released once ON-AIR extinguished. Insert & twist 90° on the acoustic door!', 'ON-AIR 熄灭后从控制台弹出的胶木联锁安全插头，插入隔音门插座右旋 90° 断磁开门！'] },
    // Room 33 (3)
    deadmanGrip:        { name: ['Deadman T-Grip', '胶木司机制动握柄'], ico: '🛠️', propAsset: 'prop_deadman_grip', desc: ['Heavy bakelite motorman deadman T-handle from the timetable inspection tray. Twist-lock onto the Steel Deadman Key Shank!', '时刻表巡检盘里的胶木司机制动 T 形握柄，与精钢制动钥匙杆旋锁拼装！'] },
    deadmanShank:       { name: ['Deadman Key Shank', '精钢制动钥匙杆'], ico: '🗡️', propAsset: 'prop_key_blade', desc: ['Machined steel subway deadman lock shank ejected from the Armstrong interlocking frame. Tap 🔍 and lock on the Bakelite T-Grip!', '扳道联锁机框弹出的精钢制动钥匙杆。点 🔍 套上胶木 T 形握柄旋紧组装！'] },
    deadmanBrakeKey:    { name: ['Deadman Master Key', '司机制动总钥匙'], ico: '🔑', propAsset: 'prop_deadman_key', desc: ['Spring-collared motorman deadman brake master key. Insert into the riveted steel signal-tower exit door and depress to turn!', '组装完成的司机制动总钥匙，插入铆接钢门锁芯按压顺时针旋转！'] },
    // Room 34 (3)
    busFuse:            { name: ['Copper Bus Fuse', '重型紫铜母线熔丝'], ico: '⚡', propAsset: 'prop_bus_fuse', desc: ['High-amperage ceramic-and-copper generator bus cartridge fuse unlocked by balancing the 3 turbine penstocks. Snap into the Breaker Lever!', '水轮机三闸配平后从油柜取出的重型紫铜熔断器，卡入绝缘断路器操作柄！'] },
    breakerHandle:      { name: ['Insulated Breaker Lever', '绝缘断路器操作柄'], ico: '🕹️', propAsset: 'prop_breaker_handle', desc: ['Phenolic high-voltage oil-breaker knife lever released by the Westinghouse synchroscope. Tap 🔍 and snap in the Copper Bus Fuse!', '同期表提前角校准后弹出的绝缘断路器操作柄。点 🔍 装入重型紫铜母线熔丝！'] },
    fusedBreakerArm:    { name: ['Fused Breaker Arm', '装熔丝断路器拉杆'], ico: '🔋', propAsset: 'prop_fused_breaker', desc: ['Fully fused high-voltage grid-tie breaker arm. Seat downward in the slate knife-switch jaws and throw UP to SYNCH-CLOSED!', '装妥熔丝的高压断路器拉杆，卡入石板刀闸并向上合闸并网解锁大门！'] },
    // Room 35 (4)
    wickCartridge:      { name: ['Cotton Wick Cartridge', '煤油棉芯灯筒'], ico: '🕯️', propAsset: 'prop_wick_cartridge', desc: ['Multi-ring woven cotton kerosene wick cartridge from the lighthouse oil bench. Bayonet-lock into the Fluted Brass Lamp Chimney!', '灯塔油台上的多层棉芯煤油灯筒，卡入棱纹黄铜灯罩筒组成阿甘德灯头！'] },
    brassChimney:       { name: ['Brass Lamp Chimney', '棱纹黄铜灯罩筒'], ico: '🏮', propAsset: 'prop_brass_chimney', desc: ['Fluted brass Argand draft chimney from the almanac desk. Tap 🔍 and lock the Kerosene Cotton Wick Cartridge inside!', '航海历书桌上的棱纹黄铜灯罩筒。点 🔍 旋入煤油棉芯灯筒拼装完整灯头！'] },
    argandBurner:       { name: ['Assembled Argand Burner', '组装阿甘德灯头'], ico: '🔥', propAsset: 'prop_argand_burner', desc: ['Complete first-order Argand lighthouse burner ready to ignite inside the crystal Fresnel lens focal carriage!', '组装完毕的一等灯塔阿甘德灯头，放入中央菲涅尔水晶透镜焦座并准直光束！'] },
    doggingSpoke:       { name: ['Storm-Hatch Spoke', '铸铁风暴舱盖扳杆'], ico: '🔩', propAsset: 'prop_counter_bar', desc: ['Forged cast-iron dogging spoke retrieved from the weight-box. Insert into the bronze floor storm-hatch wheel boss and spin open!', '发条重锤箱取出的铸铁风暴舱盖扳手杆，插入地板青铜舱盖轮毂逆时针旋开！'] },
    // Room 36 (3)
    magnetoBlade:       { name: ['Magneto Key Blade', '黄铜磁电机钥匙杆'], ico: '🔑', propAsset: 'prop_key_blade', desc: ['Slotted brass twin-engine magneto ignition blade from the mechanic cart. Tap 🔍 and rivet onto the Stamped Steel Ignition Bow!', '机务工具车上的黄铜磁电机钥匙齿杆。点 🔍 与冲压钢点火钥匙柄铆合！'] },
    magnetoBow:         { name: ['Steel Ignition Bow', '冲压钢点火钥匙柄'], ico: '🏷️', propAsset: 'prop_key_bow', desc: ['Stamped steel warbird ignition bow unlocked from the balanced fuel crossfeed map flap. Combine with Brass Magneto Key Blade!', '四油箱配平后从副翼图袋弹出的冲压钢钥匙柄，与黄铜磁电机齿杆铆装成点火钥匙！'] },
    magnetoKey:         { name: ['Aircraft Magneto Key', '航空磁电机点火钥匙'], ico: '✈️', propAsset: 'prop_gold_key', desc: ['Assembled 1944 twin-engine reconnaissance magneto key. Unlock the gyro shield at target heading, seat key & run magneto check!', '拼装完成的 1944 双发侦察机磁电机点火钥匙，校准陀螺仪掀开护盖后插钥试车！'] },
    // Room 37 (5)
    copperIngot:        { name: ['Ingot C (Copper Bar)', 'C号金属锭（红铜）'], ico: '🧱', propAsset: 'prop_copper_ingot', desc: ['Ingot C (445 g / 50 cm³ = 8.90 g/cm³ Copper, melts 1085°C — hard enough >900°C yet melts below 1150°C). Seat inside Graphite Crucible!', 'C 号红铜锭（445g / 50cm³ = 8.90 g/cm³，熔点 1085°C，既高于 900°C 硬度线又能于 1150°C 熔化）。装入石墨坩埚！'] },
    emptyCrucible:      { name: ['Graphite Crucible', '火钳夹持的石墨坩埚'], ico: '🥣', propAsset: 'prop_empty_crucible', desc: ['High-temperature plumbago crucible held in iron pouring tongs. Tap 🔍 and load the deduced metal ingot inside!', '铁钳夹持的耐高温石墨坩埚。点 🔍 放入推算出的合适金属锭即可入炉熔炼！'] },
    loadedCrucible:     { name: ['Loaded Crucible (C)', '装入C号锭的坩埚'], ico: '🔥', propAsset: 'prop_loaded_crucible', desc: ['Graphite crucible loaded with Ingot C (Copper). Lower into the roaring 1150°C cupola hearth to liquefy!', '装入 C 号红铜锭的石墨坩埚，送入 1150°C 鼓风熔炉炭火中熔化为铜液！'] },
    moltenCrucible:     { name: ['Molten Copper Crucible', '满盛熔融铜液的坩埚'], ico: '🌋', propAsset: 'prop_molten_crucible', desc: ['White-orange liquid copper (1085°C) glowing inside the crucible! Pour swiftly into the green-sand key casting flask sprue!', '满盛炽热 1085°C 熔融铜液的坩埚，迅速浇注入型砂钥匙铸箱的浇口！'] },
    castCopperKey:      { name: ['Cast Copper Key', '新铸紫铜工坊钥匙'], ico: '🗝️', propAsset: 'prop_copper_key', desc: ['Hard freshly quenched solid copper warded key cast from the green-sand flask. Insert into the riveted ironworks blast door!', '由型砂铸箱急冷脱模的新铸高硬紫铜工坊钥匙，插入铆接防爆铁门锁芯开门！'] },
    // Room 38 (3)
    pinion16:           { name: ['16-Tooth Brass Pinion', '16齿黄铜正齿轮'], ico: '⚙️', propAsset: 'prop_egg_pinion', desc: ['Precision 16-tooth Swiss Abt-rack brass spur pinion unlocked from the snow-report box. Tap 🔍 and seat the Bronze Cotter Pin in its hub!', '雪深报告箱解锁取出的 16 齿黄铜正齿轮。点 🔍 装入青铜轴键开口销！'] },
    cotterPin:          { name: ['Bronze Cotter Pin', '青铜轴键开口销'], ico: '📌', propAsset: 'prop_shear_pin', desc: ['Tapered bronze shaft keyway cotter pin from the snow-report box. Combine with the 16-Tooth Brass Pinion to transmit torque!', '雪深报告箱取出的青铜轴键开口销，装入 16 齿正齿轮轴孔后方可传递扭矩！'] },
    keyedPinion16:      { name: ['Keyed 16T Pinion', '装键销的16齿齿轮'], ico: '⚙️', propAsset: 'prop_brass_gear', desc: ['Keyed 16-tooth brass spur pinion ready to mount inside the cast-iron two-stage compound semaphore reduction gearbox!', '已装配青铜键销的 16 齿黄铜齿轮，装入两级复合减速齿轮箱驱动臂板信号机！'] }
  };

  const ROOM_IMAGES = {
    29: ['r29_room_main','r29_room_changed','r29_bunker_idle','r29_firebox_closed','r29_firebox_open','r29_manifold_idle','r29_throttle_idle','r29_door_closed','r29_door_open'],
    30: ['r30_room_main','r30_room_leveled','r30_chart_idle','r30_ballast_idle','r30_barometer_closed','r30_barometer_open','r30_rudder_idle','r30_hatch_closed','r30_hatch_open'],
    31: ['r31_room_main','r31_room_cleared','r31_flags_idle','r31_chart_idle','r31_telegraph_closed','r31_telegraph_open','r31_binnacle_idle','r31_door_closed','r31_door_open'],
    32: ['r32_room_onair','r32_room_offair','r32_desk_idle','r32_reel_idle','r32_tubes_idle','r32_console_onair','r32_console_offair','r32_door_closed','r32_door_open'],
    33: ['r33_room_main','r33_room_cleared','r33_timetable_idle','r33_relay_closed','r33_relay_open','r33_mimic_idle','r33_levers_idle','r33_door_closed','r33_door_open'],
    34: ['r34_room_dark','r34_room_lit','r34_flowchart_idle','r34_penstocks_idle','r34_synchro_dark','r34_synchro_lit','r34_breaker_idle','r34_door_closed','r34_door_open'],
    35: ['r35_room_dark','r35_room_lit','r35_bench_idle','r35_almanac_idle','r35_fresnel_dark','r35_fresnel_lit','r35_clockwork_idle','r35_hatch_closed','r35_hatch_open'],
    36: ['r36_room_dark','r36_room_lit','r36_cart_idle','r36_fuel_idle','r36_kneeboard_idle','r36_dash_dark','r36_dash_lit','r36_canopy_closed','r36_canopy_open'],
    37: ['r37_room_main','r37_room_blast','r37_ingots_idle','r37_damper_idle','r37_crucible_idle','r37_mold_closed','r37_mold_open','r37_door_closed','r37_door_open'],
    38: ['r38_room_main','r38_room_cleared','r38_window_idle','r38_logbook_idle','r38_gearbox_idle','r38_semaphore_stop','r38_semaphore_clear','r38_door_closed','r38_door_open']
  };

  function initState(state) {
    state.r29Valves = [false, false, false, false, false];
    state.r29ThrottleSeq = [];
    state.r30Ballast = [false, false, false, false, false];
    state.r30Pressures = [940, 880, 820];
    state.r31TelegraphSeq = [];
    state.r31PelorusDeg = 240;
    state.r32TapeFlipped = false;
    state.r32TuneFreqs = [980, 1430, 1890];
    state.r33Levers = [false, false, false, false, false];
    state.r34Penstocks = [30, 30, 30];
    state.r34SynchroDeg = 360;
    state.r35RailCm = 20;
    state.r35PrismDeg = 30;
    state.r36Crossfeed = [0, 0, 0];
    state.r36GyroDeg = 90;
    state.r36MagSeq = [];
    state.r37DamperSeq = [];
    state.r38GearSlots = [0, 0, 0, 0];
  }

  function intro(roomId, L) {
    const map = {
      29: L('The Iron Horse Cab — heat the cobalt-glazed tin plate over anthracite coals, balance the 5-valve steam manifold, and ratchet the Baldwin throttle quadrant.', '蒸汽机车驾驶室——用锻铁火钳炙烤钴釉铁片显字、调平五阀蒸汽总管压力，并按示功图曲线拉动黄铜八档节气阀。'),
      30: L('The Airship Control Car — level the nose-down Zeppelin with keel ballast moments, solve the piecewise ISA barograph drums, and clutch the rudder wheel.', '齐柏林飞艇吊舱控制室——计算压载水舱力矩配平俯仰、换算分段高度气压解开气压密码筒，并拼装方向舵离合钥匙。'),
      31: L('The Grand Liner Bridge — decode hoisted ICS naval signal flags on the Chadburn telegraph, mount the Kelvin iron sphere, and solve TVMDC compass deviation.', '远洋邮轮舰桥驾驶台——破译国际信号旗敲响黄铜车钟、安装开尔文软铁校正球，并按 TVMDC 磁差公式校准罗经方位环。'),
      32: L('The Art-Deco Broadcast Booth — flip & splice the tail-out acetate master tape, compute AM superheterodyne LO & image frequencies, and extinguish ON-AIR.', '装饰艺术无线电广播室——首尾翻转并接驳倒卷断带、推算超外差收音机本振与镜像频率熄灭 ON-AIR 红灯，拔除隔音门电磁联锁。'),
      33: L('The Subterranean Signal Box — compute triple-line LCM headway convergence for the relay cabinet, route around 600V faults on the Armstrong levers, and assemble the deadman key.', '地下地铁信号控制塔——计算三线发车最小公倍数开启继电器柜、避开 600V 短路区扳动联锁拉杆，并组装司机制动总钥匙。'),
      34: L('The Hydro Turbine Hall — solve the 3-penstock flow conservation equations, compute synchroscope advance-trip angle for the 0.20s breaker lag, and close the grid tie.', '水电站水轮机大厅——联立解出三支高压水闸流量方程启动机组、按滑差与合闸滞后算出同期表提前角，装熔丝合闸并网开门。'),
      35: L('The Fresnel Lantern Crown — assemble the Argand burner, focus the thin-lens mirror & Snell critical-angle prisms, and decode the Trinity House compass flash periods.', '古灯塔菲涅尔透镜室——拼装阿甘德油灯、按薄透镜与斯涅耳全反射临界角校准光束，破译四方位灯塔明暗周期解开风暴舱盖。'),
      36: L('The Warbird Hangar Cockpit — equalize all four wing fuel tanks via metered crossfeed, solve the 20,000 ft wind-triangle heading, and execute the magneto drop check.', '复古机库驾驶舱——通过三路输油阀配平四翼油箱启动航电、推算高空风三角磁航向解锁磁电机护盖，按序试车弹开座舱盖。'),
      37: L('The Victorian Iron Foundry — rank unmarked metal ingots by Archimedes density to fire the 1150°C blast furnace, select the right alloy, and sand-cast a hard foundry key.', '维多利亚铸铁工坊——以阿基米德排水密度排序拉开鼓风炉、甄选熔点与硬度兼备的金属锭入坩埚熔铸，急冷脱模开启防爆铁门。'),
      38: L('The Alpine Rack Switchhouse — subtract geodetic snow-gauge elevation above rail crown, assemble the keyed 16T pinion into the 15:4 compound gearbox, and raise the semaphore.', '瑞士山地齿轮铁路扳道房——换算轨顶绝对雪深解锁齿轮盒、将键销 16 齿齿轮装入两级 15:4 复合减速箱，拉起臂板信号机推门脱险。')
    };
    return map[roomId] || '';
  }

  function currentPhoto(state, has) {
    const r = state.room, v = state.view;
    if (r === 29) {
      if (v === 'room') return has('r29_boiler_solved') ? 'img/r29_room_changed.jpg' : 'img/r29_room_main.jpg';
      if (v === 'bunker') return 'img/r29_bunker_idle.jpg';
      if (v === 'firebox') return has('r29_firebox_open') ? 'img/r29_firebox_open.jpg' : 'img/r29_firebox_closed.jpg';
      if (v === 'manifold') return 'img/r29_manifold_idle.jpg';
      if (v === 'throttle') return 'img/r29_throttle_idle.jpg';
      if (v === 'door') return has('r29_door_open') ? 'img/r29_door_open.jpg' : 'img/r29_door_closed.jpg';
    }
    if (r === 30) {
      if (v === 'room') return has('r30_ballast_trimmed') ? 'img/r30_room_leveled.jpg' : 'img/r30_room_main.jpg';
      if (v === 'chart') return 'img/r30_chart_idle.jpg';
      if (v === 'ballast') return 'img/r30_ballast_idle.jpg';
      if (v === 'barometer') return has('r30_baro_open') ? 'img/r30_barometer_open.jpg' : 'img/r30_barometer_closed.jpg';
      if (v === 'rudder') return 'img/r30_rudder_idle.jpg';
      if (v === 'hatch') return has('r30_hatch_open') ? 'img/r30_hatch_open.jpg' : 'img/r30_hatch_closed.jpg';
    }
    if (r === 31) {
      if (v === 'room') return has('r31_telegraph_solved') ? 'img/r31_room_cleared.jpg' : 'img/r31_room_main.jpg';
      if (v === 'flags') return 'img/r31_flags_idle.jpg';
      if (v === 'chart') return 'img/r31_chart_idle.jpg';
      if (v === 'telegraph') return has('r31_telegraph_solved') ? 'img/r31_telegraph_open.jpg' : 'img/r31_telegraph_closed.jpg';
      if (v === 'binnacle') return 'img/r31_binnacle_idle.jpg';
      if (v === 'door') return has('r31_door_open') ? 'img/r31_door_open.jpg' : 'img/r31_door_closed.jpg';
    }
    if (r === 32) {
      const off = has('r32_off_air');
      if (v === 'room') return off ? 'img/r32_room_offair.jpg' : 'img/r32_room_onair.jpg';
      if (v === 'desk') return 'img/r32_desk_idle.jpg';
      if (v === 'reel') return 'img/r32_reel_idle.jpg';
      if (v === 'tubes') return 'img/r32_tubes_idle.jpg';
      if (v === 'console') return off ? 'img/r32_console_offair.jpg' : 'img/r32_console_onair.jpg';
      if (v === 'door') return has('r32_door_open') ? 'img/r32_door_open.jpg' : 'img/r32_door_closed.jpg';
    }
    if (r === 33) {
      if (v === 'room') return has('r33_route_cleared') ? 'img/r33_room_cleared.jpg' : 'img/r33_room_main.jpg';
      if (v === 'timetable') return 'img/r33_timetable_idle.jpg';
      if (v === 'relay') return has('r33_relay_open') ? 'img/r33_relay_open.jpg' : 'img/r33_relay_closed.jpg';
      if (v === 'mimic') return 'img/r33_mimic_idle.jpg';
      if (v === 'levers') return 'img/r33_levers_idle.jpg';
      if (v === 'door') return has('r33_door_open') ? 'img/r33_door_open.jpg' : 'img/r33_door_closed.jpg';
    }
    if (r === 34) {
      const lit = has('r34_penstocks_solved');
      if (v === 'room') return lit ? 'img/r34_room_lit.jpg' : 'img/r34_room_dark.jpg';
      if (v === 'flowchart') return 'img/r34_flowchart_idle.jpg';
      if (v === 'penstocks') return 'img/r34_penstocks_idle.jpg';
      if (v === 'synchro') return lit ? 'img/r34_synchro_lit.jpg' : 'img/r34_synchro_dark.jpg';
      if (v === 'breaker') return 'img/r34_breaker_idle.jpg';
      if (v === 'door') return has('r34_door_open') ? 'img/r34_door_open.jpg' : 'img/r34_door_closed.jpg';
    }
    if (r === 35) {
      const lit = has('r35_fresnel_lit');
      if (v === 'room') return lit ? 'img/r35_room_lit.jpg' : 'img/r35_room_dark.jpg';
      if (v === 'bench') return 'img/r35_bench_idle.jpg';
      if (v === 'almanac') return 'img/r35_almanac_idle.jpg';
      if (v === 'fresnel') return lit ? 'img/r35_fresnel_lit.jpg' : 'img/r35_fresnel_dark.jpg';
      if (v === 'clockwork') return 'img/r35_clockwork_idle.jpg';
      if (v === 'hatch') return has('r35_hatch_open') ? 'img/r35_hatch_open.jpg' : 'img/r35_hatch_closed.jpg';
    }
    if (r === 36) {
      const lit = has('r36_fuel_balanced');
      if (v === 'room') return lit ? 'img/r36_room_lit.jpg' : 'img/r36_room_dark.jpg';
      if (v === 'cart') return 'img/r36_cart_idle.jpg';
      if (v === 'fuel') return 'img/r36_fuel_idle.jpg';
      if (v === 'kneeboard') return 'img/r36_kneeboard_idle.jpg';
      if (v === 'dash') return lit ? 'img/r36_dash_lit.jpg' : 'img/r36_dash_dark.jpg';
      if (v === 'canopy') return has('r36_canopy_open') ? 'img/r36_canopy_open.jpg' : 'img/r36_canopy_closed.jpg';
    }
    if (r === 37) {
      if (v === 'room') return has('r37_blast_lit') ? 'img/r37_room_blast.jpg' : 'img/r37_room_main.jpg';
      if (v === 'ingots') return 'img/r37_ingots_idle.jpg';
      if (v === 'damper') return 'img/r37_damper_idle.jpg';
      if (v === 'crucible') return 'img/r37_crucible_idle.jpg';
      if (v === 'mold') return has('r37_mold_open') ? 'img/r37_mold_open.jpg' : 'img/r37_mold_closed.jpg';
      if (v === 'door') return has('r37_door_open') ? 'img/r37_door_open.jpg' : 'img/r37_door_closed.jpg';
    }
    if (r === 38) {
      if (v === 'room') return has('r38_semaphore_clear') ? 'img/r38_room_cleared.jpg' : 'img/r38_room_main.jpg';
      if (v === 'window') return 'img/r38_window_idle.jpg';
      if (v === 'logbook') return 'img/r38_logbook_idle.jpg';
      if (v === 'gearbox') return 'img/r38_gearbox_idle.jpg';
      if (v === 'semaphore') return has('r38_semaphore_clear') ? 'img/r38_semaphore_clear.jpg' : 'img/r38_semaphore_stop.jpg';
      if (v === 'door') return has('r38_door_open') ? 'img/r38_door_open.jpg' : 'img/r38_door_closed.jpg';
    }
    return null;
  }

  function currentSceneProps(state, has) {
    const r = state.room, v = state.view, p = [];
    if (r === 29) {
      if (v === 'bunker') {
        if (!has('r29_tongs_taken')) p.push({ id:'r29_tongs', asset:'prop_hibashi_tongs', x:28, y:75, w:17, h:20, rot:-18 });
        if (!has('r29_plate_taken')) p.push({ id:'r29_plate', asset:'prop_tin_plate', x:73, y:75, w:15, h:17, rot:12 });
      }
      if (v === 'firebox' && has('r29_plate_heating') && !has('r29_plate_heated')) p.push({ id:'r29_tongs_in', asset:'prop_tongs_plate', x:50, y:55, w:20, h:22, rot:-14, inserted:true, turnDeg:24 });
      if (v === 'manifold' && has('r29_boiler_solved') && !has('r29_detent_taken')) p.push({ id:'r29_dkey', asset:'prop_detent_key', x:79, y:76, w:13, h:17, rot:64 });
      if (v === 'throttle' && has('r29_detent_in') && !has('r29_throttle_solved')) p.push({ id:'r29_detent_in', asset:'prop_detent_key', x:64.5, y:80.5, w:11, h:15, rot:0, inserted:true, turnDeg:45 });
    }
    if (r === 30) {
      if (v === 'chart' && !has('r30_lever_taken')) p.push({ id:'r30_vhandle', asset:'prop_vent_crank', x:78, y:62, w:16, h:19, rot:-22 });
      if (v === 'ballast' && has('r30_lever_in') && !has('r30_ballast_trimmed')) p.push({ id:'r30_lever_in', asset:'prop_vent_crank', x:12, y:70, w:14, h:17, rot:10, inserted:true, turnDeg:30 });
      if (v === 'barometer' && has('r30_baro_open') && !has('r30_spoke_taken')) p.push({ id:'r30_spin', asset:'prop_spoke_pin', x:50, y:49, w:14, h:17, rot:-32 });
      if (v === 'rudder') {
        if (has('r30_baro_lock_solved') && !has('r30_collar_taken')) p.push({ id:'r30_collar', asset:'prop_brass_gear', x:80, y:21, w:13, h:16, rot:18 });
        if (has('r30_rudder_key_in') && !has('r30_rudder_turned')) p.push({ id:'r30_rkey_in', asset:'prop_rudder_key', x:50, y:50, w:13, h:18, rot:0, inserted:true, turnDeg:120 });
      }
    }
    if (r === 31) {
      if (v === 'flags' && !has('r31_wingnut_taken')) p.push({ id:'r31_wing', asset:'prop_brass_wingnut', x:76, y:84, w:13, h:16, rot:24 });
      if (v === 'telegraph' && has('r31_telegraph_solved') && !has('r31_ball_taken')) p.push({ id:'r31_kball', asset:'prop_kelvin_ball', x:50, y:70, w:11, h:15, rot:0 });
      if (v === 'binnacle') {
        if (has('r31_kelvin_in') && !has('r31_hood_open')) p.push({ id:'r31_kelvin_in', asset:'prop_kelvin_mounted', x:77, y:36, w:16, h:20, rot:0, inserted:true, turnDeg:36 });
        if (has('r31_pelorus_solved') && !has('r31_key_taken')) p.push({ id:'r31_wkey', asset:'prop_harbor_key', x:50, y:85, w:12, h:15, rot:70 });
      }
      if (v === 'door' && has('r31_door_key_in') && !has('r31_door_open')) p.push({ id:'r31_dkey_in', asset:'prop_harbor_key', x:40.3, y:54.3, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 32) {
      if (v === 'desk' && !has('r32_foil_taken')) p.push({ id:'r32_foil', asset:'prop_splicing_foil', x:79, y:69, w:16, h:18, rot:-14 });
      if (v === 'reel') {
        if (!has('r32_tape_taken')) p.push({ id:'r32_torn', asset:'prop_torn_tape', x:50, y:62, w:18, h:19, rot:-10 });
        if (has('r32_tape_threaded') && !has('r32_tape_played')) p.push({ id:'r32_tape_in', asset:'prop_spliced_tape', x:50, y:54, w:18, h:18, rot:0, inserted:true, turnDeg:180 });
      }
      if (v === 'console' && has('r32_off_air') && !has('r32_plug_taken')) p.push({ id:'r32_plug', asset:'prop_interlock_plug', x:62.5, y:85, w:13, h:16, rot:22 });
      if (v === 'door' && has('r32_plug_in') && !has('r32_door_open')) p.push({ id:'r32_plug_in', asset:'prop_interlock_plug', x:60, y:53.5, w:10, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 33) {
      if (v === 'timetable' && !has('r33_grip_taken')) p.push({ id:'r33_grip', asset:'prop_deadman_grip', x:77, y:67, w:15, h:18, rot:-20 });
      if (v === 'levers' && has('r33_route_cleared') && !has('r33_shank_taken')) p.push({ id:'r33_shank', asset:'prop_key_blade', x:50, y:87, w:14, h:16, rot:66 });
      if (v === 'door' && has('r33_door_key_in') && !has('r33_door_open')) p.push({ id:'r33_dkey_in', asset:'prop_deadman_key', x:38.5, y:56, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 34) {
      if (v === 'penstocks' && has('r34_penstocks_solved') && !has('r34_fuse_taken')) p.push({ id:'r34_fuse', asset:'prop_bus_fuse', x:86, y:83, w:15, h:17, rot:-12 });
      if (v === 'synchro' && has('r34_synchro_solved') && !has('r34_handle_taken')) p.push({ id:'r34_bhandle', asset:'prop_breaker_handle', x:66, y:81, w:15, h:18, rot:10 });
      if (v === 'breaker') {
        if (has('r34_breaker_in') && !has('r34_breaker_closed')) p.push({ id:'r34_breaker_in', asset:'prop_fused_breaker', x:50, y:65, w:16, h:22, rot:18, inserted:true, turnDeg:-65 });
        else if (has('r34_breaker_closed')) p.push({ id:'r34_breaker_closed_prop', asset:'prop_fused_breaker', x:50, y:35, w:16, h:22, rot:-57 });
      }
    }
    if (r === 35) {
      if (v === 'bench' && !has('r35_wick_taken')) p.push({ id:'r35_wick', asset:'prop_wick_cartridge', x:64.5, y:60.5, w:15, h:18, rot:-12 });
      if (v === 'almanac' && !has('r35_chimney_taken')) p.push({ id:'r35_chimney', asset:'prop_brass_chimney', x:81.5, y:52, w:15, h:20, rot:8 });
      if (v === 'fresnel' && has('r35_burner_in')) p.push({ id:'r35_burner_in', asset:'prop_argand_burner', x:50, y:61, w:15, h:20, rot:0, inserted:!has('r35_fresnel_lit'), turnDeg:0 });
      if (v === 'clockwork' && has('r35_clockwork_open') && !has('r35_spoke_taken')) p.push({ id:'r35_spoke', asset:'prop_counter_bar', x:58, y:82.5, w:18, h:17, rot:-18 });
      if (v === 'hatch' && has('r35_spoke_in') && !has('r35_hatch_open')) p.push({ id:'r35_spoke_in', asset:'prop_counter_bar', x:50, y:64.5, w:19, h:16, rot:12, inserted:true, turnDeg:-120 });
    }
    if (r === 36) {
      if (v === 'cart' && !has('r36_blade_taken')) p.push({ id:'r36_mblade', asset:'prop_key_blade', x:68, y:68, w:14, h:17, rot:-30 });
      if (v === 'fuel' && has('r36_fuel_balanced') && !has('r36_bow_taken')) p.push({ id:'r36_mbow', asset:'prop_key_bow', x:77, y:72, w:14, h:17, rot:18 });
      if (v === 'dash' && has('r36_magkey_in')) p.push({ id:'r36_mkey_in', asset:'prop_gold_key', x:71, y:75, w:11, h:16, rot:0, inserted:!has('r36_engine_started'), turnDeg:90 });
    }
    if (r === 37) {
      if (v === 'ingots') {
        if (!has('r37_copper_taken')) p.push({ id:'r37_cingot', asset:'prop_copper_ingot', x:61, y:57, w:16, h:17, rot:-10 });
        if (!has('r37_crucible_taken')) p.push({ id:'r37_ecruc', asset:'prop_empty_crucible', x:84, y:54, w:16, h:19, rot:10 });
      }
      if (v === 'crucible' && has('r37_crucible_heating') && !has('r37_molten_taken')) p.push({ id:'r37_lcruc_in', asset:'prop_loaded_crucible', x:50, y:56, w:18, h:20, rot:-8, inserted:true, turnDeg:22 });
      if (v === 'mold') {
        if (has('r37_mold_poured') && !has('r37_mold_open')) p.push({ id:'r37_mcruc_in', asset:'prop_molten_crucible', x:50, y:40, w:18, h:20, rot:-24, inserted:true, turnDeg:-48 });
        if (has('r37_mold_open') && !has('r37_key_taken')) p.push({ id:'r37_ckey', asset:'prop_copper_key', x:52, y:55, w:14, h:17, rot:72 });
      }
      if (v === 'door' && has('r37_door_key_in') && !has('r37_door_open')) p.push({ id:'r37_dkey_in', asset:'prop_copper_key', x:36.1, y:53.7, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 38) {
      if (v === 'window' && has('r38_snowbox_open')) {
        if (!has('r38_pinion_taken')) p.push({ id:'r38_p16', asset:'prop_egg_pinion', x:64, y:70, w:14, h:16, rot:16 });
        if (!has('r38_cotter_taken')) p.push({ id:'r38_cpin', asset:'prop_shear_pin', x:80, y:70, w:14, h:16, rot:-28 });
      }
      if (v === 'gearbox' && has('r38_pinion_in')) p.push({ id:'r38_pinion_in', asset:'prop_brass_gear', x:57.5, y:63.5, w:14, h:16, rot:0, inserted:!has('r38_gearbox_engaged'), turnDeg:180 });
    }
    return p;
  }

  function renderHits(state, has, h) {
    const r = state.room, v = state.view;
    if (r === 29) {
      if (v === 'room') return [h('zoom:bunker',1,18,27,74), h('zoom:manifold',30,12,34,28), h('zoom:firebox',30,50,23,38), h('zoom:throttle',55,41,21,50), h('zoom:door',77,4,20,90)].join('');
      if (v === 'bunker') return h('r29_openIndicatorCard',22,6,28,45,'action') + (!has('r29_tongs_taken') ? h('r29_takeTongs',6,60,44,28,'grab') : '') + (!has('r29_plate_taken') ? h('r29_takePlate',52,60,42,28,'grab') : '');
      if (v === 'firebox') {
        if (!has('r29_firebox_open')) return h('r29_openFirebox',24,12,52,58,'action');
        if (!has('r29_plate_heating') && !has('r29_plate_heated')) return h('r29_holdPlate',28,18,44,52,'action');
        if (has('r29_plate_heating') && !has('r29_plate_heated')) return h('r29_pullHeatedPlate',28,18,44,52,'action');
        return h('r29_readHeatedPlate',20,62,60,24,'action');
      }
      if (v === 'manifold') return h('r29_openManifold',2,8,60,76,'action') + (has('r29_boiler_solved') && !has('r29_detent_taken') ? h('r29_takeDetentKey',64,62,30,26,'grab') : '');
      if (v === 'throttle') {
        if (!has('r29_detent_in') && !has('r29_throttle_solved')) return h('r29_insertDetentKey',34,14,56,78,'action');
        if (has('r29_detent_in') && !has('r29_throttle_solved')) return h('r29_engageThrottle',34,14,56,78,'action');
        return h('r29_openThrottle',34,14,56,78,'action');
      }
      if (v === 'door') {
        if (has('r29_door_open')) return h('finishEscape',30,8,40,80,'action');
        if (!has('r29_throttle_solved')) return h('r29_tapLockedDoor',28,8,44,82,'action');
        return h('r29_openCabDoor',28,8,44,82,'action');
      }
    }
    if (r === 30) {
      if (v === 'room') return [h('zoom:chart',1,66,32,33), h('zoom:ballast',34,51,15,43), h('zoom:barometer',50,49,9,23), h('zoom:rudder',59,44,16,42), h('zoom:hatch',80,18,18,68)].join('');
      if (v === 'chart') return h('r30_readISAPlaque',4,10,56,74,'action') + (!has('r30_lever_taken') ? h('r30_takeLever',62,36,32,54,'grab') : '');
      if (v === 'ballast') {
        if (!has('r30_lever_in') && !has('r30_ballast_trimmed')) return h('r30_fitLever',4,48,28,40,'action');
        if (has('r30_lever_in') && !has('r30_ballast_trimmed')) return h('r30_openBallastFromProp',26,14,70,72,'action');
        return h('r30_openBallast',26,14,70,72,'action');
      }
      if (v === 'barometer') {
        if (!has('r30_ballast_trimmed')) return h('r30_tapTiltedBaro',28,8,44,84,'action');
        if (!has('r30_baro_open')) return h('r30_openBarometer',28,8,44,84,'action');
        return h('r30_readBarograph',32,64,36,26,'action') + (!has('r30_spoke_taken') ? h('r30_takeSpokePin',32,14,36,48,'grab') : '');
      }
      if (v === 'rudder') {
        let o = !has('r30_baro_lock_solved')
          ? h('r30_openBaroLock',66,8,28,28,'action')
          : (!has('r30_collar_taken') ? h('r30_takeCollar',66,8,28,28,'grab') : h('r30_openBaroLock',66,8,28,28,'action'));
        if (!has('r30_rudder_key_in') && !has('r30_rudder_turned')) o += h('r30_insertRudderKey',24,12,40,80,'action');
        else if (has('r30_rudder_key_in') && !has('r30_rudder_turned')) o += h('r30_turnRudderWheel',24,12,40,80,'action');
        else o += h('r30_readRudderClear',24,12,40,80,'action');
        return o;
      }
      if (v === 'hatch') {
        if (has('r30_hatch_open')) return h('finishEscape',34,10,32,80,'action');
        if (!has('r30_rudder_turned')) return h('r30_tapLockedHatch',31,4,38,92,'action');
        return h('r30_openHatch',31,4,38,92,'action');
      }
    }
    if (r === 31) {
      if (v === 'room') return [h('zoom:flags',1,13,15,81), h('zoom:chart',19,51,23,39), h('zoom:telegraph',44,43,14,47), h('zoom:binnacle',60,45,16,45), h('zoom:door',84,16,15,82)].join('');
      if (v === 'flags') return h('r31_inspectHoist',4,8,51,86,'action') + (!has('r31_wingnut_taken') ? h('r31_takeWingnut',58,56,38,38,'grab') : '');
      if (v === 'chart') return h('r31_openSignalBook',6,18,70,68,'action');
      if (v === 'telegraph') {
        if (!has('r31_telegraph_solved')) return h('r31_openTelegraph',32,5,31,45,'action');
        return h('r31_openTelegraph',32,5,31,45,'action') + (!has('r31_ball_taken') ? h('r31_takeKelvinBall',36,54,28,28,'grab') : '');
      }
      if (v === 'binnacle') {
        if (!has('r31_kelvin_in') && !has('r31_hood_open')) return h('r31_mountKelvin',60,18,26,42,'action');
        if (has('r31_kelvin_in') && !has('r31_hood_open')) return h('r31_openBinnacleHood',60,18,26,42,'action');
        if (!has('r31_pelorus_solved')) return h('r31_openBinnacleDial',32,5,36,52,'action');
        return h('r31_openBinnacleDial',32,5,36,52,'action') + (!has('r31_key_taken') ? h('r31_takeWingKey',40,72,20,24,'grab') : '');
      }
      if (v === 'door') {
        if (!has('r31_door_key_in') && !has('r31_door_open')) return h('r31_insertDoorKey',34,40,14,24,'action');
        if (has('r31_door_key_in') && !has('r31_door_open')) return h('r31_turnDoorKey',34,40,14,24,'action');
        return h('finishEscape',36,7,27,82,'action');
      }
    }
    if (r === 32) {
      if (v === 'room') return [h('zoom:desk',0,62,24,38), h('zoom:reel',27,50,14,40), h('zoom:tubes',44,31,12,60), h('zoom:console',59,53,19,38), h('zoom:door',79,11,17,72)].join('');
      if (v === 'desk') return h('r32_readSpliceGuide',5,16,56,49,'action') + (!has('r32_foil_taken') ? h('r32_takeFoil',62,42,34,52,'grab') : '');
      if (v === 'reel') {
        if (!has('r32_tape_taken')) return h('r32_takeTornTape',24,42,52,38,'grab');
        if (!has('r32_tape_threaded') && !has('r32_tape_played')) return h('r32_threadTape',18,11,64,84,'action');
        if (has('r32_tape_threaded') && !has('r32_tape_played')) return h('r32_playTape',18,11,64,84,'action');
        return h('r32_readScope',18,11,64,84,'action');
      }
      if (v === 'tubes') return h('r32_readTubeRack',12,20,76,72,'action');
      if (v === 'console') return h('r32_openConsole',15,11,65,57,'action') + (has('r32_off_air') && !has('r32_plug_taken') ? h('r32_takePlug',51,72,27,25,'grab') : '');
      if (v === 'door') {
        if (!has('r32_plug_in') && !has('r32_door_open')) return h('r32_insertPlug',52,45,14,22,'action');
        if (has('r32_plug_in') && !has('r32_door_open')) return h('r32_twistPlug',52,45,14,22,'action');
        return h('finishEscape',37,21,26,71,'action');
      }
    }
    if (r === 33) {
      if (v === 'room') return [h('zoom:timetable',0,52,25,46), h('zoom:relay',26,31,11,24), h('zoom:mimic',52,17,22,17), h('zoom:levers',58,49,18,38), h('zoom:door',81,24,16,63)].join('');
      if (v === 'timetable') return h('r33_readTimetable',5,10,53,72,'action') + (!has('r33_grip_taken') ? h('r33_takeGrip',60,40,33,52,'grab') : '');
      if (v === 'relay') return !has('r33_relay_open') ? h('r33_openRelayKeypad',32,14,36,72,'action') : h('r33_readFaultDiagram',32,14,36,72,'action');
      if (v === 'mimic') return h('r33_openMimic',8,12,84,76,'action');
      if (v === 'levers') return h('r33_openLeverFrame',22,4,56,68,'action') + (has('r33_route_cleared') && !has('r33_shank_taken') ? h('r33_takeShank',32,76,36,20,'grab') : '');
      if (v === 'door') {
        if (!has('r33_door_key_in') && !has('r33_door_open')) return h('r33_insertDoorKey',33,45,15,21,'action');
        if (has('r33_door_key_in') && !has('r33_door_open')) return h('r33_turnDoorKey',33,45,15,21,'action');
        return h('finishEscape',38,9,23,84,'action');
      }
    }
    if (r === 34) {
      if (v === 'room') return [h('zoom:flowchart',2,51,17,38), h('zoom:penstocks',20,52,20,39), h('zoom:synchro',41,54,18,36), h('zoom:breaker',60,55,18,34), h('zoom:door',79,49,19,38)].join('');
      if (v === 'flowchart') return h('r34_readFlowchart',14,20,74,68,'action');
      if (v === 'penstocks') return h('r34_openPenstocks',4,8,70,80,'action') + (has('r34_penstocks_solved') && !has('r34_fuse_taken') ? h('r34_takeFuse',75,72,23,22,'grab') : '');
      if (v === 'synchro') {
        if (!has('r34_penstocks_solved')) return h('r34_tapDarkSynchro',15,6,71,58,'action');
        return h('r34_openSynchro',15,6,71,58,'action') + (has('r34_synchro_solved') && !has('r34_handle_taken') ? h('r34_takeBreakerHandle',42,67,50,26,'grab') : '');
      }
      if (v === 'breaker') {
        if (!has('r34_breaker_in') && !has('r34_breaker_closed')) return h('r34_seatBreaker',24,10,52,80,'action');
        if (has('r34_breaker_in') && !has('r34_breaker_closed')) return h('r34_throwBreaker',24,10,52,80,'action');
        return h('r34_readGridOnline',24,10,52,80,'action');
      }
      if (v === 'door') {
        if (has('r34_door_open')) return h('finishEscape',27,20,46,69,'action');
        if (!has('r34_breaker_closed')) return h('r34_tapLockedDoor',27,20,46,69,'action');
        return h('r34_openGalleryDoor',27,20,46,69,'action');
      }
    }
    if (r === 35) {
      if (v === 'room') return [h('zoom:bench',1,60,25,38), h('zoom:almanac',26,51,15,33), h('zoom:fresnel',41,16,18,80), h('zoom:clockwork',63,36,13,47), h('zoom:hatch',83,33,16,65)].join('');
      if (v === 'bench') return h('r35_readFocalGauge',14,10,34,58,'action') + (!has('r35_wick_taken') ? h('r35_takeWick',48,41,35,42,'grab') : '');
      if (v === 'almanac') return h('r35_openFlashList',7,22,60,60,'action') + (!has('r35_chimney_taken') ? h('r35_takeChimney',70,28,24,54,'grab') : '');
      if (v === 'fresnel') {
        if (!has('r35_burner_in') && !has('r35_fresnel_lit')) return h('r35_seatBurner',22,12,56,78,'action');
        if (has('r35_burner_in') && !has('r35_fresnel_lit')) return h('r35_openFresnelFromProp',22,12,56,78,'action');
        return h('r35_openFlashList',22,4,56,44,'action') + h('r35_openFresnel',25,50,50,41,'action');
      }
      if (v === 'clockwork') {
        if (!has('r35_clockwork_open')) return h('r35_openClockworkKeypad',20,8,60,64,'action');
        return !has('r35_spoke_taken') ? h('r35_takeSpoke',30,72,50,22,'grab') : '';
      }
      if (v === 'hatch') {
        if (!has('r35_spoke_in') && !has('r35_hatch_open')) return h('r35_insertSpoke',36,42,28,46,'action');
        if (has('r35_spoke_in') && !has('r35_hatch_open')) return h('r35_spinHatchWheel',36,42,28,46,'action');
        return h('finishEscape',38,33,25,64,'action');
      }
    }
    if (r === 36) {
      if (v === 'room') return [h('zoom:cart',1,60,27,39), h('zoom:fuel',29,32,18,33), h('zoom:kneeboard',37,68,19,30), h('zoom:dash',49,36,28,31), h('zoom:canopy',79,6,20,82)].join('');
      if (v === 'cart') return h('r36_readCartNote',8,14,36,54,'action') + (!has('r36_blade_taken') ? h('r36_takeBlade',46,42,46,48,'grab') : '');
      if (v === 'fuel') return h('r36_openFuelCrossfeed',4,12,52,78,'action') + (has('r36_fuel_balanced') && !has('r36_bow_taken') ? h('r36_takeBow',58,54,38,38,'grab') : '');
      if (v === 'kneeboard') return h('r36_readKneeboard',21,6,60,90,'action');
      if (v === 'dash') {
        if (!has('r36_fuel_balanced')) return h('r36_tapDarkDash',14,20,72,72,'action');
        if (state.r36GyroDeg === 48 && !has('r36_magkey_in') && !has('r36_engine_started')) return h('r36_openCockpitDash',14,20,44,58,'action') + h('r36_insertMagKey',60,55,24,38,'action');
        if (has('r36_magkey_in') && !has('r36_engine_started')) return h('r36_openCockpitDash',14,20,44,58,'action') + h('r36_engageDashFromProp',60,55,24,38,'action');
        return h('r36_openCockpitDash',14,20,72,72,'action');
      }
      if (v === 'canopy') {
        if (has('r36_canopy_open')) return h('finishEscape',24,4,62,74,'action');
        if (!has('r36_engine_started')) return h('r36_tapLockedCanopy',22,6,66,78,'action');
        if (!has('r36_canopy_unlatched')) return h('r36_pullCanopyRelease',22,6,66,78,'action');
        return h('r36_rollCanopyAft',22,6,66,78,'action');
      }
    }
    if (r === 37) {
      if (v === 'room') return [h('zoom:ingots',2,22,24,75), h('zoom:damper',27,31,11,42), h('zoom:crucible',39,28,21,47), h('zoom:mold',61,52,17,32), h('zoom:door',81,14,17,82)].join('');
      if (v === 'ingots') return h('r37_openSmeltingChart',14,24,29,44,'action') + (!has('r37_copper_taken') ? h('r37_takeCopperIngot',45,46,29,28,'grab') : '') + (!has('r37_crucible_taken') ? h('r37_takeCrucible',75,44,21,28,'grab') : '');
      if (v === 'damper') return h('r37_openDamperRack',22,12,56,74,'action');
      if (v === 'crucible') {
        if (!has('r37_blast_lit')) return h('r37_tapColdHearth',24,29,52,60,'action');
        if (!has('r37_crucible_heating') && !has('r37_molten_taken')) return h('r37_lowerCrucible',24,29,52,60,'action');
        if (has('r37_crucible_heating') && !has('r37_molten_taken')) return h('r37_liftMolten',24,29,52,60,'action');
        return h('r37_readHotHearth',24,29,52,60,'action');
      }
      if (v === 'mold') {
        let o = h('r37_readMoldPlaque',14,4,72,22,'action');
        if (!has('r37_mold_poured') && !has('r37_mold_open')) o += h('r37_pourMold',22,30,54,62,'action');
        else if (has('r37_mold_poured') && !has('r37_mold_open')) o += h('r37_quenchMold',22,30,54,62,'action');
        else if (!has('r37_key_taken')) o += h('r37_takeCopperKey',34,40,34,30,'grab');
        return o;
      }
      if (v === 'door') {
        if (!has('r37_door_key_in') && !has('r37_door_open')) return h('r37_insertDoorKey',28,42,16,24,'action');
        if (has('r37_door_key_in') && !has('r37_door_open')) return h('r37_turnDoorKey',28,42,16,24,'action');
        return h('finishEscape',27,10,46,82,'action');
      }
    }
    if (r === 38) {
      if (v === 'room') return [h('zoom:window',1,9,17,70), h('zoom:logbook',20,55,22,35), h('zoom:gearbox',43,43,14,48), h('zoom:semaphore',58,23,18,68), h('zoom:door',81,13,17,86)].join('');
      if (v === 'window') {
        let o = h('r38_readSnowGauge',8,4,36,78,'action');
        if (!has('r38_snowbox_open')) o += h('r38_openSnowbox',57,52,29,36,'action');
        else {
          if (!has('r38_pinion_taken')) o += h('r38_takePinion16',55,56,17,28,'grab');
          if (!has('r38_cotter_taken')) o += h('r38_takeCotterPin',73,56,17,28,'grab');
        }
        return o;
      }
      if (v === 'logbook') return h('r38_readLogbook',4,24,86,70,'action');
      if (v === 'gearbox') {
        if (!has('r38_pinion_in') && !has('r38_gearbox_engaged')) return h('r38_openGearbox',10,16,40,74,'action') + h('r38_seatPinion16',51,38,24,48,'action');
        if (has('r38_pinion_in') && !has('r38_gearbox_engaged')) return h('r38_openGearboxFromProp',12,15,74,78,'action');
        return h('r38_openGearbox',12,15,74,78,'action');
      }
      if (v === 'semaphore') {
        if (!has('r38_gearbox_engaged')) return h('r38_tapLockedSemaphore',20,4,64,90,'action');
        if (!has('r38_semaphore_catch')) return h('r38_squeezeCatch',20,4,64,90,'action');
        if (!has('r38_semaphore_clear')) return h('r38_pullSemaphore',20,4,64,90,'action');
        return h('r38_readSemaphoreClear',20,4,64,90,'action');
      }
      if (v === 'door') {
        if (has('r38_door_open')) return h('finishEscape',29,4,42,84,'action');
        if (!has('r38_semaphore_clear')) return h('r38_tapLockedDoor',29,4,42,84,'action');
        return h('r38_openChaletDoor',29,4,42,84,'action');
      }
    }
    return '';
  }

  function getNextHint(state, has, L) {
    const r = state.room;
    if (r === 29) {
      if (!has('r29_tongs_taken') || !has('r29_plate_taken')) return { text: L('Zoom into the left coal bunker — collect Forged Coal Tongs & Cobalt-Glazed Tin Plate, and study the Baldwin Indicator Card!', '点左侧煤斗放大——拾取「锻铁火钳」与「钴釉铁片」，并查看右侧鲍德温示功图！'), spot: { view:'room', x:12, y:68 } };
      if (!has('r29_plate_gripped')) return { text: L('Tap 🔍 on Cobalt-Glazed Tin Plate in your toolbox, pick Forged Coal Tongs, and grip it safely for heating!', '点道具栏「钴釉铁片」🔍，选中「锻铁火钳」点击夹紧铁片！'), spot: null };
      if (!has('r29_firebox_open')) return { text: L('Zoom into the cast-iron firebox and swing open the damper door to expose the blazing coals.', '点中左火箱放大，拉开放风炉门露出炽热无烟煤炭火。'), spot: { view:'room', x:33, y:62 } };
      if (!has('r29_plate_heating') && !has('r29_plate_heated')) return { text: L('Pick Tongs Gripping Plate in toolbox and hold it over the blazing firebox coals.', '选中「火钳夹持的铁片」伸进火箱炽炭上方炙烤。'), spot: { view:'firebox', x:50, y:54 } };
      if (!has('r29_plate_heated')) return { text: L('Tap the heated tongs again to pull out the glowing plate (reveals C=+65, D=+45 & strokes 1/4→3/4→1/2→Full)!', '再点一次火钳取出显影铁片（显出 C=+65、D=+45 与冲程顺序 1/4→3/4→1/2→Full）！'), spot: { view:'firebox', x:50, y:58 } };
      if (!has('r29_boiler_solved')) return { text: L('Target 240−25 = 215 PSI (40 pilot): open Valves A(+95), C(+65), D(+45), & Bleed E(−30) (keep B shut)!', '目标压力 240−25 = 215 PSI（初始 40）：打开 A(+95)、C(+65)、D(+45) 与泄压阀 E(−30)（保持 B 关闭）！'), spot: { view:'room', x:53, y:52 } };
      if (!has('r29_detent_taken')) return { text: L('Collect the Brass Quadrant Detent Key ejected from the pressurized steam locker!', '拾取蒸汽暗盒弹出的「黄铜节气阀棘齿键」！'), spot: { view:'manifold', x:76, y:68 } };
      if (!has('r29_detent_in')) return { text: L('Zoom into the brass throttle quadrant, pick Quadrant Detent Key, and seat it in the pawl slot.', '点右侧节气阀扇形盘放大，选中「黄铜节气阀棘齿键」插入槽口。'), spot: { view:'room', x:70, y:56 } };
      if (!has('r29_throttle_solved')) return { text: L('Follow the 215 PSI line on the Indicator Card for strokes 1/4→3/4→1/2→Full: pull throttle notches 2 → 7 → 4 → 6!', '沿示功图 215 PSI 水平线对应冲程 1/4→3/4→1/2→Full：依次拉动档位 2 → 7 → 4 → 6！'), spot: { view:'throttle', x:50, y:54 } };
      return { text: L('Zoom into the unbolted cab bulkhead door and swing it open into the mountain tunnel!', '点最右侧机车驾驶室钢门放大，推门逃离隧道！'), spot: { view:'room', x:89, y:52 } };
    }
    if (r === 30) {
      if (!has('r30_lever_taken')) return { text: L('Zoom into the left chart table — read the ISA Barometric Plaque (QNH 1016, −12/−10) and collect Duralumin Ballast Lever.', '点左侧海图桌放大——查看 ISA 气压换算铭牌，并拾取「硬铝压载水阀柄」。'), spot: { view:'room', x:11, y:66 } };
      if (!has('r30_lever_in') && !has('r30_ballast_trimmed')) return { text: L('Zoom into the keel ballast rack, pick Ballast Valve Lever, and fit it onto Station B3.', '点压载水阀架放大，选中「硬铝压载水阀柄」套上 B3 阀轴。'), spot: { view:'room', x:31, y:54 } };
      if (!has('r30_ballast_trimmed')) return { text: L('Counteract +175 kg·m nose-down tilt: dump B2(−125), B3(−90), and B5(+40) = −175 kg·m to level at 0.0°!', '抵消 +175 kg·m 机头下沉：排放 B2(−125)、B3(−90)、B5(+40) 得 −175 kg·m 配平至 0.0°！'), spot: { view:'ballast', x:50, y:54 } };
      if (!has('r30_baro_open')) return { text: L('Gondola leveled! Zoom into the barometer housing and open its released gravity catch.', '飞艇已配平！点气压计箱放大，打开松脱的重力锁扣。'), spot: { view:'room', x:50, y:50 } };
      if (!has('r30_spoke_taken')) return { text: L('Read the 3 barograph altitudes (600m, 1200m, 1700m) and grab the Brass Rudder Spoke Pin!', '记下气压记录鼓三段高度（600m、1200m、1700m），拾取「黄铜舵轮插销」！'), spot: { view:'barometer', x:74, y:68 } };
      if (!has('r30_baro_lock_solved')) return { text: L('ISA pressures: 600m→944 hPa, 1200m→876 hPa, 1700m→826 hPa! Dial 944 · 876 · 826 on the rudder lockbox!', '分段气压换算：600m→944、1200m→876、1700m→826 hPa！在舵轮密码箱拨入 944 · 876 · 826！'), spot: { view:'room', x:69, y:58 } };
      if (!has('r30_collar_taken')) return { text: L('Collect the Rudder Clutch Gear Collar from the unlocked pressure box.', '拾取气压箱弹出的「方向舵离合齿圈」。'), spot: { view:'rudder', x:26, y:68 } };
      if (!has('r30_rudder_forged')) return { text: L('Tap 🔍 on Rudder Gear Collar in toolbox, pick Rudder Spoke Pin, and thread them into the Rudder Clutch Key!', '点道具栏「方向舵离合齿圈」🔍，选中「黄铜舵轮插销」拼装成「方向舵离合钥匙」！'), spot: null };
      if (!has('r30_rudder_key_in')) return { text: L('Pick Rudder Clutch Key in toolbox and insert it into the mahogany rudder wheel hub.', '选中「方向舵离合钥匙」插进右侧舵轮中央轴心。'), spot: { view:'rudder', x:70, y:54 } };
      if (!has('r30_rudder_turned')) return { text: L('Tap the seated Rudder Clutch Key again to spin hard starboard & retract the keel hatch dogs!', '再点一次方向舵离合钥匙打满右舵，解除尾部舱门门栓！'), spot: { view:'rudder', x:68, y:54 } };
      return { text: L('Zoom into the aft duralumin catwalk hatch and swing it open to escape!', '点最右侧硬铝尾舱门放大，推门逃离齐柏林吊舱！'), spot: { view:'room', x:89, y:52 } };
    }
    if (r === 31) {
      if (!has('r31_wingnut_taken')) return { text: L('Zoom into the left flag locker — note the 4 hoisted ICS flags + Green/Red pennants & grab Brass Binnacle Wingnut.', '点左侧信号旗柜放大——记下四组旗帜与绿红三角旗，拾取「黄铜罗经蝶形螺母」。'), spot: { view:'room', x:11, y:52 } };
      if (!has('r31_telegraph_solved')) return { text: L('Decode H+Green, F+Red, D+Green, S+Red on the Chadburn telegraph: HALF AHEAD → FULL ASTERN → DEAD SLOW AHEAD → SLOW ASTERN!', '对照海图桌信号手册在车钟依次敲响：HALF AHEAD → FULL ASTERN → DEAD SLOW AHEAD → SLOW ASTERN！'), spot: { view:'room', x:50, y:54 } };
      if (!has('r31_ball_taken')) return { text: L('Collect the Kelvin Soft-Iron Sphere from the unlatched telegraph pedestal!', '拾取车钟底座弹出的「开尔文软铁校正球」！'), spot: { view:'telegraph', x:52, y:72 } };
      if (!has('r31_kelvin_built')) return { text: L('Tap 🔍 on Kelvin Iron Sphere in toolbox, pick Binnacle Wingnut, and assemble the Kelvin Compensator!', '点道具栏「开尔文软铁校正球」🔍，选中「黄铜罗经蝶形螺母」组装磁差校正球！'), spot: null };
      if (!has('r31_kelvin_in') && !has('r31_hood_open')) return { text: L('Zoom into the brass compass binnacle, pick Kelvin Compensator, and bolt it onto the starboard bracket.', '点罗经箱放大，选中「磁差校正球组件」装上右舷空支架。'), spot: { view:'room', x:69, y:58 } };
      if (!has('r31_hood_open')) return { text: L('Tap the bolted Kelvin Compensator again to unlatch the brass hood & expose the Deviation Card!', '再点一次装好的校正球掀开黄铜罗经罩查看自差表！'), spot: { view:'binnacle', x:68, y:52 } };
      if (!has('r31_pelorus_solved')) return { text: L('TVMDC: True 247° + 14°W = Mag 261° (Dev 6°E) → 261° − 6°E = 255°! Dial the pelorus ring to 255°!', 'TVMDC 换算：真航向 247° + 14°W = 磁航向 261°（查表自差 6°E）→ 261° − 6° = 255°！拨至 255°！'), spot: { view:'binnacle', x:50, y:50 } };
      if (!has('r31_key_taken')) return { text: L('Grab the Bridge Wing Brass Key released from the binnacle!', '拾取罗经箱弹出的「翼桥水密门钥匙」！'), spot: { view:'binnacle', x:52, y:72 } };
      if (!has('r31_door_key_in')) return { text: L('Zoom into the watertight bridge wing door, pick Bridge Wing Key, and insert it.', '点右侧翼桥水密门放大，选中「翼桥水密门钥匙」插入锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Bridge Wing Key to open the watertight door onto the Atlantic bridge wing!', '再点一次钥匙旋开水密门踏出大西洋邮轮翼桥！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 32) {
      if (!has('r32_foil_taken')) return { text: L('Zoom into the left splicing desk — read the head-in guide & collect Aluminum Splicing Foil.', '点左侧剪辑台放大——查看倒卷接驳指南，拾取「铝箔磁带接驳条」。'), spot: { view:'room', x:11, y:66 } };
      if (!has('r32_tape_taken')) return { text: L('Zoom into the dual-reel tape recorder and collect the snapped Tail-Out Acetate Tape Strip ("5 · 8 · 9").', '点双盘录音机放大，拾取断裂的「倒卷断裂醋酸磁带」（5 · 8 · 9）。'), spot: { view:'room', x:31, y:56 } };
      if (!has('r32_tape_spliced')) return { text: L('Tap 🔍 on Tail-Out Tape Strip, FLIP it head-in (9 · 8 · 5), then hold Aluminum Splicing Foil and tap to bond!', '点道具栏「倒卷断裂醋酸磁带」🔍，先点击翻转成正向（9 · 8 · 5），再选中「铝箔磁带接驳条」粘接！'), spot: null };
      if (!has('r32_tape_threaded') && !has('r32_tape_played')) return { text: L('Pick Spliced Master Tape in toolbox and thread it onto the dual-reel recorder.', '选中「翻转接驳后的母带」穿装到双盘录音机磁头。'), spot: { view:'reel', x:50, y:54 } };
      if (!has('r32_tape_played')) return { text: L('Tap the threaded tape again to press PLAY — oscilloscope confirms f_RF = 985 kHz!', '再点一次母带按下播放——示波器确认载波频率 f_RF = 985 kHz！'), spot: { view:'reel', x:50, y:52 } };
      if (!has('r32_off_air')) return { text: L('Tube rack IF = 455 kHz: RF = 985, LO = 985+455 = 1440, IMG = 1440+455 = 1895 kHz! Tune the console to 985 / 1440 / 1895!', '电子管架 IF = 455 kHz：RF = 985、LO = 1440、IMG = 1895 kHz！将播控台三旋钮调至 985 / 1440 / 1895！'), spot: { view:'room', x:69, y:58 } };
      if (!has('r32_plug_taken')) return { text: L('ON-AIR extinguished! Grab the Bakelite ON-AIR Interlock Plug from the console relay drawer.', 'ON-AIR 红灯已灭！拾取控制台弹出的「胶木联锁安全插头」。'), spot: { view:'console', x:76, y:70 } };
      if (!has('r32_plug_in')) return { text: L('Zoom into the acoustic booth door, pick ON-AIR Interlock Plug, and insert it into the brass jack.', '点右侧隔音播控门放大，选中「胶木联锁安全插头」插入门框插座。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the inserted Interlock Plug again to twist 90° clockwise & release the door solenoid!', '再点一次联锁插头右旋 90° 解除电磁锁推门逃脱！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 33) {
      if (!has('r33_grip_taken')) return { text: L('Zoom into the left timetable board — note 06:00 start (14/21/18 min headways + 15 min buffer) & grab Deadman T-Grip.', '点左侧发车时刻表放大——记下 06:00 三线周期（14/21/18 分钟 + 15 分钟缓冲），拾取「胶木司机制动握柄」。'), spot: { view:'room', x:11, y:56 } };
      if (!has('r33_relay_open')) return { text: L('LCM(14,21,18) = 126 min → 08:06 + 15 min = 08:21! Enter 0821 on the relay cabinet!', 'LCM(14,21,18) = 126 分钟 → 08:06 加 15 分钟 = 08:21！在继电器柜输入 0821！'), spot: { view:'room', x:31, y:56 } };
      if (!has('r33_route_cleared')) return { text: L('Avoid occupied tracks (N2, S4, Bumper) & 600V faults (C1, N4): set Armstrong levers to R-N-R-N-R & pull Master Release Bar!', '避开占线红灯（N2、S4、车挡）与 600V 故障段（C1、N4）：扳道杆设为 R-N-R-N-R 并拉下主释放杆！'), spot: { view:'room', x:69, y:62 } };
      if (!has('r33_shank_taken')) return { text: L('Route cleared! Grab the Steel Deadman Key Shank ejected from the interlocking frame.', '进路已变绿！拾取联锁框弹出的「精钢制动钥匙杆」。'), spot: { view:'levers', x:76, y:70 } };
      if (!has('r33_deadman_built')) return { text: L('Tap 🔍 on Deadman Key Shank in toolbox, pick Deadman T-Grip, and twist-lock the Deadman Master Key!', '点道具栏「精钢制动钥匙杆」🔍，选中「胶木司机制动握柄」拼装「司机制动总钥匙」！'), spot: null };
      if (!has('r33_door_key_in')) return { text: L('Zoom into the riveted steel stair door, pick Deadman Master Key, and insert it.', '点右侧铆接钢门放大，选中「司机制动总钥匙」插入锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Deadman Master Key to depress & unbolt the signal tower exit!', '再点一次制动总钥匙按压旋开信号塔钢门逃脱！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 34) {
      if (!has('r34_penstocks_solved')) return { text: L('Solve hydraulic flowchart (P1+P2+P3=110, P1−P2=15, P2+2P3=100): dial Penstock Gates to 45 / 30 / 35 m³/s!', '联立水力流程图三方程：解得三支水闸流量 P1=45、P2=30、P3=35 m³/s，调齐后机组启动！'), spot: { view:'room', x:31, y:58 } };
      if (!has('r34_fuse_taken')) return { text: L('Turbine hall energized! Collect the Heavy Copper Bus Fuse from the unlatched penstock oil cabinet.', '水轮机大厅通电点亮！拾取油柜里的「重型紫铜母线熔丝」。'), spot: { view:'penstocks', x:76, y:70 } };
      if (!has('r34_synchro_solved')) return { text: L('Slip Δf = 0.25 Hz = 90°/s × 0.20s lag = 18° advance → 360° − 18° = 342°! Dial the Westinghouse synchroscope to 342°!', '滑差 0.25 Hz 即 90°/s，乘 0.20s 合闸滞后得提前角 18° → 360° − 18° = 342°！同期表调至 342°！'), spot: { view:'room', x:50, y:52 } };
      if (!has('r34_handle_taken')) return { text: L('Collect the Insulated Breaker Lever released beneath the synchroscope!', '拾取同期表下方弹出的「绝缘断路器操作柄」！'), spot: { view:'synchro', x:76, y:70 } };
      if (!has('r34_breaker_built')) return { text: L('Tap 🔍 on Insulated Breaker Lever in toolbox, pick Copper Bus Fuse, and snap them into the Fused Breaker Arm!', '点道具栏「绝缘断路器操作柄」🔍，选中「重型紫铜母线熔丝」拼装「装熔丝断路器拉杆」！'), spot: null };
      if (!has('r34_breaker_in') && !has('r34_breaker_closed')) return { text: L('Zoom into the slate oil-breaker panel, pick Fused Breaker Arm, and seat it in the knife jaws.', '点高压断路器面板放大，选中「装熔丝断路器拉杆」卡入刀闸。'), spot: { view:'room', x:69, y:54 } };
      if (!has('r34_breaker_closed')) return { text: L('Tap the seated Fused Breaker Arm again to throw it UP to SYNCH-CLOSED & unlock the gallery door!', '再点一次断路器拉杆向上合闸并网，解除大厅磁锁！'), spot: { view:'breaker', x:50, y:58 } };
      return { text: L('Zoom into the unlocked dam gallery door and swing it open onto the sunlit spillway!', '点最右侧水电站大门放大，推门步向阳光溢洪道！'), spot: { view:'room', x:89, y:52 } };
    }
    if (r === 35) {
      if (!has('r35_wick_taken')) return { text: L('Zoom into the left oil bench — note f=12cm, u=20cm & collect Kerosene Cotton Wick Cartridge.', '点左侧灯油工作台放大——记下 f=12cm、u=20cm，拾取「煤油棉芯灯筒」。'), spot: { view:'room', x:11, y:66 } };
      if (!has('r35_chimney_taken')) return { text: L('Zoom into the almanac desk — inspect the n=1.50 Optics & Trinity House Light List & grab Brass Lamp Chimney.', '点航海历书桌放大——查看 n=1.50 光学与灯光特征表，拾取「棱纹黄铜灯罩筒」。'), spot: { view:'room', x:31, y:66 } };
      if (!has('r35_argand_built')) return { text: L('Tap 🔍 on Brass Lamp Chimney in toolbox, pick Cotton Wick Cartridge, and lock the Assembled Argand Burner!', '点道具栏「棱纹黄铜灯罩筒」🔍，选中「煤油棉芯灯筒」拼装「组装阿甘德灯头」！'), spot: null };
      if (!has('r35_burner_in') && !has('r35_fresnel_lit')) return { text: L('Zoom into the central Fresnel lens carriage, pick Assembled Argand Burner, and seat it in the focal cradle.', '点中央菲涅尔水晶透镜放大，选中「组装阿甘德灯头」装入灯座。'), spot: { view:'room', x:51, y:48 } };
      if (!has('r35_fresnel_lit')) return { text: L('Thin-lens 1/12−1/20=1/30 → rail v=30 cm; Snell arcsin(1/1.50)=41.81° → prisms 42°! Set 30 cm & 42° and align!', '薄透镜 1/12−1/20=1/30 得 v=30 cm；斯涅耳临界角 arcsin(1/1.50)≈42°！调至 30 cm 与 42° 准直点亮！'), spot: { view:'fresnel', x:50, y:56 } };
      if (!has('r35_clockwork_open')) return { text: L('Compass flashes: N(3/2=Oc 5s→7), E(1/4=Fl 5s→4), S(2/1=Oc 3s→9), W(4/3=Oc 7s→2) → Enter 7492 on clockwork box!', '四方位灯光周期：N(Oc 5s→7)、E(Fl 5s→4)、S(Oc 3s→9)、W(Oc 7s→2) → 发条重锤箱输入 7492！'), spot: { view:'room', x:70, y:58 } };
      if (!has('r35_spoke_taken')) return { text: L('Collect the Cast-Iron Storm-Hatch Spoke from the unlocked clockwork weight-box!', '拾取发条重锤箱里的「铸铁风暴舱盖扳杆」！'), spot: { view:'clockwork', x:52, y:68 } };
      if (!has('r35_spoke_in')) return { text: L('Zoom into the bronze floor storm hatch, pick Storm-Hatch Spoke, and insert it into the wheel boss.', '点右下方地板青铜风暴舱盖放大，选中「铸铁风暴舱盖扳杆」插入轮毂。'), spot: { view:'room', x:89, y:70 } };
      return { text: L('Tap the inserted Dogging Spoke to spin open the storm hatch onto the spiral lighthouse stairs!', '再点一次扳杆逆时针旋开风暴舱盖逃离灯塔！'), spot: { view:'hatch', x:50, y:56 } };
    }
    if (r === 36) {
      if (!has('r36_blade_taken')) return { text: L('Zoom into the left mechanic cart and collect the Brass Magneto Key Blade.', '点左侧机务工具车放大，拾取「黄铜磁电机钥匙杆」。'), spot: { view:'room', x:11, y:68 } };
      if (!has('r36_fuel_balanced')) return { text: L('Total 480 gal → 120 gal/tank! Set Fuel Crossfeed valves A=60, B=30, C=60 & pull boost pump!', '总油量 480 加仑→每箱 120 加仑！三路输油阀调为 A=60、B=30、C=60 并拉下增压泵！'), spot: { view:'room', x:31, y:60 } };
      if (!has('r36_bow_taken')) return { text: L('Avionics powered! Collect the Stamped Steel Ignition Bow from the popped fuel panel map flap.', '航电通电点亮！拾取油路板图袋弹出的「冲压钢点火钥匙柄」。'), spot: { view:'fuel', x:76, y:70 } };
      if (!has('r36_mag_forged')) return { text: L('Tap 🔍 on Magneto Key Blade in toolbox, pick Steel Ignition Bow, and rivet the Aircraft Magneto Key!', '点道具栏「黄铜磁电机钥匙杆」🔍，选中「冲压钢点火钥匙柄」铆装「航空磁电机点火钥匙」！'), spot: null };
      if (state.r36GyroDeg !== 48 && !has('r36_engine_started')) return { text: L('Kneeboard wind triangle: WCA = arcsin(60/120)=30° left → TH 060° − 12°E = 048°! Dial Directional Gyro to 048°!', '风三角解算：偏流修正左偏 30° 得真航向 060°，减东磁差 12°E = 048°！陀螺罗盘调至 048°！'), spot: { view:'room', x:69, y:54 } };
      if (!has('r36_magkey_in') && !has('r36_engine_started')) return { text: L('Magneto shield open! Pick Aircraft Magneto Key in toolbox and insert it into the ignition switch.', '磁电机护盖已开！选中「航空磁电机点火钥匙」插入仪表盘点火开关。'), spot: { view:'dash', x:70, y:62 } };
      if (!has('r36_engine_started')) return { text: L('Run the kneeboard magneto drop check on the cockpit dash: BOTH → L → R → BOTH → START!', '在仪表盘按膝板试车顺序转动磁电机开关：BOTH → L → R → BOTH → START！'), spot: { view:'dash', x:70, y:62 } };
      if (!has('r36_canopy_unlatched')) return { text: L('Zoom into the sliding canopy hatch and pull the red pneumatic emergency release handle.', '点最右侧座舱盖放大，拉下红色气动应急释放手柄。'), spot: { view:'room', x:89, y:44 } };
      return { text: L('Tap the unlatched greenhouse canopy again to roll it fully aft onto the sunlit hangar floor!', '再点一次滑动座舱盖向后推开跳出机库逃脱！'), spot: { view:'canopy', x:50, y:50 } };
    }
    if (r === 37) {
      if (!has('r37_crucible_taken')) return { text: L('Zoom into the left ingot rack — inspect the 1892 Smelting Chart & collect Graphite Crucible in Tongs.', '点左侧金属锭架放大——查看 1892 冶炼表与排水数据，拾取「火钳夹持的石墨坩埚」。'), spot: { view:'room', x:11, y:62 } };
      if (!has('r37_blast_lit')) return { text: L('Archimedes densities: A=7.30(Tin), B=7.90(Iron), C=8.90(Copper), D=11.30(Lead)! Seat damper weights A → B → C → D!', '阿基米德密度：A=7.30(锡)、B=7.90(铁)、C=8.90(铜)、D=11.30(铅)！按 A → B → C → D 挂配重拉开鼓风炉！'), spot: { view:'room', x:31, y:52 } };
      if (!has('r37_copper_taken')) return { text: L('Hardness >900°C & furnace max 1150°C → only Ingot C (Copper, 1085°C) fits! Collect Ingot C from the rack!', '铸锁需熔点 >900°C 且炉温上限 1150°C → 唯独 C 号红铜锭（1085°C）合适！在锭架拾取 C 号锭！'), spot: { view:'ingots', x:78, y:68 } };
      if (!has('r37_crucible_loaded')) return { text: L('Tap 🔍 on Graphite Crucible in toolbox, pick Ingot C (Copper), and load it into the crucible bowl!', '点道具栏「火钳夹持的石墨坩埚」🔍，选中「C号金属锭（红铜）」装入坩埚！'), spot: null };
      if (!has('r37_crucible_heating') && !has('r37_molten_taken')) return { text: L('Zoom into the roaring 1150°C crucible hearth, pick Loaded Crucible (C), and lower it into the coals.', '点中央炽烈 1150°C 坩埚炉膛放大，选中「装入C号锭的坩埚」入炉熔化。'), spot: { view:'room', x:50, y:56 } };
      if (!has('r37_molten_taken')) return { text: L('Tap the glowing hearth crucible again to lift out the Molten Copper Crucible!', '再点一次炉中坩埚取出「满盛熔融铜液的坩埚」！'), spot: { view:'crucible', x:50, y:58 } };
      if (!has('r37_mold_poured') && !has('r37_mold_open')) return { text: L('Zoom into the green-sand key flask, pick Molten Copper Crucible, and pour into the sprue!', '点型砂铸箱放大，选中「满盛熔融铜液的坩埚」浇注进浇口！'), spot: { view:'room', x:69, y:66 } };
      if (!has('r37_mold_open')) return { text: L('Tap the poured sand flask again to quench & crack it open!', '再点一次型砂铸箱急冷开模！'), spot: { view:'mold', x:50, y:56 } };
      if (!has('r37_key_taken')) return { text: L('Collect the Freshly Cast Copper Foundry Key from the opened sand mold!', '拾取型砂模里的「新铸紫铜工坊钥匙」！'), spot: { view:'mold', x:52, y:68 } };
      if (!has('r37_door_key_in')) return { text: L('Zoom into the riveted blast door, pick Cast Copper Key, and insert it.', '点右侧铆接防爆铁门放大，选中「新铸紫铜工坊钥匙」插入锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Cast Copper Key to unbolt the ironworks blast door!', '再点一次紫铜钥匙旋开防爆铁门逃离维多利亚铸铁坊！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 38) {
      if (!has('r38_snowbox_open')) return { text: L('Snow surface = 2450.00 − 1.85 = 2448.15 m; above Rail Crown (2446.50 m) = 1.65 m = 165 cm! Dial 165 on the snow-report box!', '雪面高程 2450.00−1.85 = 2448.15 m，高于轨顶（2446.50 m）1.65 m 即 165 cm！雪深报告箱输入 165！'), spot: { view:'room', x:12, y:46 } };
      if (!has('r38_pinion_taken') || !has('r38_cotter_taken')) return { text: L('Collect BOTH the 16-Tooth Brass Pinion and Bronze Cotter Pin from the opened snow-report box!', '从打开的雪深报告箱同时拾取「16齿黄铜正齿轮」与「青铜轴键开口销」！'), spot: { view:'window', x:49, y:70 } };
      if (!has('r38_pinion_keyed')) return { text: L('Tap 🔍 on 16-Tooth Brass Pinion in toolbox, pick Bronze Cotter Pin, and seat it through the hub keyway!', '点道具栏「16齿黄铜正齿轮」🔍，选中「青铜轴键开口销」装配键销齿轮！'), spot: null };
      if (!has('r38_pinion_in') && !has('r38_gearbox_engaged')) return { text: L('Zoom into the cast-iron gearbox, pick Keyed 16T Pinion, and seat it into the housing!', '点两级铸铁齿轮箱放大，选中「装键销的16齿齿轮」装入箱体！'), spot: { view:'room', x:51, y:58 } };
      if (!has('r38_gearbox_engaged')) return { text: L('165 cm → ratio 15:4! Z1+Z2=40 & Z3+Z4=52: assign Z1=15, Z2=25, Z3=16, Z4=36 and engage the clutch cover!', '165 cm 对应 15:4 减速比！满足 Z1+Z2=40 与 Z3+Z4=52：装入 Z1=15、Z2=25、Z3=16、Z4=36 合上离合盖！'), spot: { view:'gearbox', x:50, y:56 } };
      if (!has('r38_semaphore_catch')) return { text: L('Zoom into the Alpine semaphore lever and squeeze the brass spring catch free of STOP.', '点臂板信号拉杆放大，捏松 STOP 档位的黄铜弹簧握扣。'), spot: { view:'room', x:69, y:54 } };
      if (!has('r38_semaphore_clear')) return { text: L('Pull the released semaphore lever back to 45° CLEAR — raises blade & retracts the chalet door bolt!', '再次拉动信号拉杆至 45° CLEAR 绿灯位，抬起室外臂板并联动退回木门插销！'), spot: { view:'semaphore', x:50, y:50 } };
      return { text: L('Zoom into the unlocked timber chalet door and push out onto the sunlit Jungfrau cog-railway platform!', '点最右侧木门放大，推门踏上阳光明媚的瑞士雪山齿轨站台！'), spot: { view:'room', x:89, y:52 } };
    }
    return null;
  }

  function renderOverlay(ctx) {
    const { state, has, L } = ctx;
    const ov = state.overlay;
    if (!ov) return null;

    // Helper for clean 2-item toolbox combine modal
    const combineBox = (titleEn, titleZh, act, imgAsset, forged, ready, statusDoneEn, statusDoneZh, statusIdleEn, statusIdleZh, readyEn, readyZh, promptEn, promptZh, extraHtml = '') =>
      `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:410px;">
        <div class="modal-hd"><strong>${L(titleEn, titleZh)}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          ${extraHtml}
          <div data-act="${act}" style="width:100%;padding:18px;border-radius:14px;background:rgba(255,255,255,.06);border:2px solid ${ready && !forged ? '#4ade80' : 'rgba(255,255,255,.18)'};text-align:center;cursor:pointer;">
            <img src="img/props/${imgAsset}.png" style="width:108px;height:108px;object-fit:contain;" alt=""/>
            <div style="font-size:12px;font-weight:800;margin-top:8px;color:${forged ? '#4ade80' : 'var(--muted)'};">${forged ? L(statusDoneEn, statusDoneZh) : L(statusIdleEn, statusIdleZh)}</div>
          </div>
          <div style="font-size:12px;text-align:center;color:${ready ? 'var(--gold)' : 'var(--muted)'};font-weight:${ready ? 700 : 400};">${ready ? L(readyEn, readyZh) : L(promptEn, promptZh)}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;

    // ===== ROOM 29 OVERLAYS (4) =====
    // 1. inspectTinPlate
    if (ov === 'inspectTinPlate') {
      const forged = has('r29_plate_gripped');
      const ready = (state.selected === 'brassTongs' && state.inv.includes('tinPlate')) || (state.selected === 'tinPlate' && state.inv.includes('brassTongs'));
      return combineBox(
        '🔥 Cobalt-Glazed Tin Plate & Coal Tongs', '🔥 钴釉铁片与锻铁火钳夹持',
        'r29_combinePlate', forged ? 'prop_tongs_plate' : 'prop_tin_plate', forged, ready,
        'PLATE GRIPPED SAFELY IN FORGED TONGS!', '钴釉铁片已被锻铁火钳稳稳夹紧！',
        'Embossed edge: "COBALT-GLAZE TALLY — LEGIBLE AT 400°F"', '边缘钢印：「钴釉铭片 — 400°F 显影」',
        '✋ Ready — tap the tin plate above to grip it firmly with Forged Coal Tongs!', '✋ 齐备 — 点击上方铁片用锻铁火钳夹紧！',
        'Pick Forged Coal Tongs from your right toolbox first, then tap the tin plate above.', '请先在右侧工具箱选中「锻铁火钳」，再点击上方钴釉铁片夹持。'
      );
    }

    // 2. r29IndicatorCard
    if (ov === 'r29IndicatorCard') {
      const strokeX = [74, 152, 230, 308];
      const curves = [
        { n:1, col:'#94a3b8', pts:'74,142 152,130 230,118 308,108' },
        { n:2, col:'#fde047', pts:'74,60 152,96 230,126 308,148' },
        { n:3, col:'#a8a29e', pts:'74,116 152,102 230,90 308,124' },
        { n:4, col:'#38bdf8', pts:'74,98 152,60 230,86 308,112' },
        { n:5, col:'#a78bfa', pts:'74,128 152,118 230,104 308,92' },
        { n:6, col:'#4ade80', pts:'74,136 152,112 230,82 308,60' },
        { n:7, col:'#fb923c', pts:'74,108 152,82 230,60 308,84' },
        { n:8, col:'#f472b6', pts:'74,40 152,42 230,44 308,46' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>📈 ${L('Baldwin 4-6-2 Indicator Card & Siding Plaque','鲍德温 4-6-2 示功图与隧道避让铭牌')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 12px;border-radius:9px;background:rgba(239,68,68,.13);border:1.4px solid rgba(248,113,113,.55);text-align:center;">
            <div style="font-size:9.5px;font-weight:800;letter-spacing:1.3px;color:#fca5a5;">${L('RIVETED TUNNEL-SIDING PLAQUE','铆接隧道避让线铭牌')}</div>
            <div style="font-family:monospace;font-size:12.5px;font-weight:900;color:#fef2f2;margin-top:2px;">${L('BOILER REDLINE: 240 PSI · SIDING HOLD: 25 PSI BELOW REDLINE','锅炉红线：240 PSI · 隧道停靠保压：低于红线 25 PSI')}</div>
          </div>
          <svg viewBox="0 0 360 184" style="width:100%;max-width:360px;height:184px;border-radius:10px;background:#19140f;border:1.5px solid rgba(229,184,105,.5);">
            <line x1="48" y1="22" x2="48" y2="156" stroke="#a8a29e" stroke-width="1.5"/>
            <line x1="48" y1="156" x2="340" y2="156" stroke="#a8a29e" stroke-width="1.5"/>
            <line x1="48" y1="32" x2="340" y2="32" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5 3"/>
            <text x="44" y="36" text-anchor="end" fill="#f87171" font-size="9" font-weight="900" font-family="monospace">240</text>
            <line x1="48" y1="60" x2="340" y2="60" stroke="#facc15" stroke-width="1.6" stroke-dasharray="4 3"/>
            <text x="44" y="64" text-anchor="end" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">215</text>
            <text x="44" y="106" text-anchor="end" fill="#a8a29e" font-size="8.5" font-family="monospace">170</text>
            <text x="44" y="152" text-anchor="end" fill="#a8a29e" font-size="8.5" font-family="monospace">120</text>
            ${strokeX.map((x, i) => `<line x1="${x}" y1="24" x2="${x}" y2="156" stroke="rgba(255,255,255,.1)" stroke-width="1"/>
              <text x="${x}" y="172" text-anchor="middle" fill="#e7e5e4" font-size="10" font-weight="900" font-family="monospace">${['1/4','1/2','3/4','FULL'][i]}</text>`).join('')}
            ${curves.map(c => `<polyline points="${c.pts}" fill="none" stroke="${c.col}" stroke-width="${[2,4,6,7].includes(c.n)?2.4:1.3}" opacity="${[2,4,6,7].includes(c.n)?0.95:0.55}"/>`).join('')}
            <circle cx="74" cy="60" r="5" fill="#fde047" stroke="#14100c" stroke-width="1.5"/><text x="74" y="51" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">N2</text>
            <circle cx="152" cy="60" r="5" fill="#38bdf8" stroke="#14100c" stroke-width="1.5"/><text x="152" y="51" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-weight="900" font-family="monospace">N4</text>
            <circle cx="230" cy="60" r="5" fill="#fb923c" stroke="#14100c" stroke-width="1.5"/><text x="230" y="51" text-anchor="middle" fill="#fb923c" font-size="9.5" font-weight="900" font-family="monospace">N7</text>
            <circle cx="308" cy="60" r="5" fill="#4ade80" stroke="#14100c" stroke-width="1.5"/><text x="308" y="51" text-anchor="middle" fill="#4ade80" font-size="9.5" font-weight="900" font-family="monospace">N6</text>
            <text x="336" y="45" text-anchor="end" fill="#f472b6" font-size="8.5" font-weight="800" font-family="monospace">N8</text>
            <text x="336" y="95" text-anchor="end" fill="#a78bfa" font-size="8.5" font-weight="800" font-family="monospace">N5</text>
            <text x="336" y="111" text-anchor="end" fill="#94a3b8" font-size="8.5" font-weight="800" font-family="monospace">N1</text>
            <text x="336" y="128" text-anchor="end" fill="#a8a29e" font-size="8.5" font-weight="800" font-family="monospace">N3</text>
          </svg>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Trace your target dome pressure horizontally across the four piston strokes (1/4, 1/2, 3/4, FULL) to read the matching Throttle Notch curves (N1–N8).','沿目标汽包压力水平线向右核对四个活塞冲程（1/4、1/2、3/4、FULL），读取交点对应的节气阀档位曲线（N1–N8）。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收起示功图')}</button>
        </div>
      </div></div>`;
    }

    // 3. r29BoilerManifold
    if (ov === 'r29BoilerManifold') {
      const deltas = [95, 70, 65, 45, -30];
      const psi = 40 + state.r29Valves.reduce((s, on, i) => s + (on ? deltas[i] : 0), 0);
      const heated = has('r29_plate_heated'), solved = has('r29_boiler_solved');
      const ang = -120 + Math.max(0, Math.min(280, psi)) * (240 / 280);
      const specs = [
        { id:'A', tag:'+95 PSI', kind:L('Supply','进汽') },
        { id:'B', tag:'+70 PSI', kind:L('Supply','进汽') },
        { id:'C', tag:heated ? '+65 PSI' : '? (Soot)', kind:L('Supply','进汽') },
        { id:'D', tag:heated ? '+45 PSI' : '? (Soot)', kind:L('Supply','进汽') },
        { id:'E', tag:'−30 PSI', kind:L('Bleed','泄压') }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:475px;">
        <div class="modal-hd"><strong>⚙️ ${L('5-Valve Steam Dome Manifold','五阀蒸汽总管压力表')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 220 156" style="width:220px;height:156px;">
            <circle cx="110" cy="96" r="68" fill="#1d1812" stroke="#d4a046" stroke-width="5"/>
            <circle cx="110" cy="96" r="58" fill="#f5efe0" stroke="#785327" stroke-width="2"/>
            <path d="M 152 60 A 52 52 0 0 1 162 106" fill="none" stroke="#dc2626" stroke-width="6"/>
            <text x="110" y="54" text-anchor="middle" fill="#451a03" font-size="8.5" font-weight="900" font-family="monospace">BALDWIN PSI</text>
            <text x="64" y="128" fill="#451a03" font-size="8.5" font-weight="800" font-family="monospace">40</text>
            <text x="150" y="72" fill="#b91c1c" font-size="8.5" font-weight="900" font-family="monospace">240</text>
            <line x1="110" y1="96" x2="110" y2="48" stroke="${solved?'#16a34a':'#b91c1c'}" stroke-width="3.4" stroke-linecap="round" transform="rotate(${ang.toFixed(1)} 110 96)"/>
            <circle cx="110" cy="96" r="6" fill="#3a230a"/>
            <rect x="64" y="114" width="92" height="22" rx="5" fill="#18120c" stroke="${solved?'#4ade80':'#d4a046'}" stroke-width="1.5"/>
            <text x="110" y="129" text-anchor="middle" fill="${solved?'#4ade80':'#fde047'}" font-size="13" font-weight="900" font-family="monospace">${psi} PSI</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${specs.map((sp, i) => {
              const on = state.r29Valves[i];
              return `<button class="top-btn" style="height:86px;flex-direction:column;justify-content:center;gap:4px;padding:6px 4px;${on?'background:rgba(229,184,105,.24);border-color:var(--gold);':''}" data-act="r29Valve:${i}" ${solved?'disabled':''}>
                <strong style="font-size:15px;color:${on?'#fde047':'#fff'};">${sp.id}</strong>
                <span style="font-size:9px;color:var(--muted);">${sp.kind}</span>
                <span style="font-family:monospace;font-size:10px;font-weight:900;color:${i===4?'#38bdf8':'#fbbf24'};">${sp.tag}</span>
                <span style="font-size:9px;font-weight:800;color:${on?'#4ade80':'#94a3b8'};">${on?L('OPEN','开'):L('SHUT','关')}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ Dome locked at 215 PSI — steam locker unlatched!','✓ 汽包稳压 215 PSI —— 蒸汽暗盒已弹出棘齿键！') : L('Pilot pressure is 40 PSI. Open the exact valve combination matching the tunnel-siding pressure rule.','锅炉底压 40 PSI。按隧道避让铭牌规定开启精确的进汽与泄压阀组合。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 4. r29ThrottleQuadrant
    if (ov === 'r29ThrottleQuadrant') {
      const seq = state.r29ThrottleSeq, solved = has('r29_throttle_solved');
      const lastN = seq.length ? seq[seq.length - 1] : 0;
      const leverAng = lastN ? -56 + (lastN - 1) * 16 : -68;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:470px;">
        <div class="modal-hd"><strong>🚂 ${L('8-Notch Brass Throttle Quadrant','黄铜八档节气阀扇形盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 320 146" style="width:100%;max-width:320px;height:146px;border-radius:10px;background:#1c150e;border:1.5px solid rgba(229,184,105,.5);">
            <path d="M 44 124 A 116 116 0 0 1 276 124" fill="none" stroke="#b48430" stroke-width="14" stroke-linecap="round"/>
            ${[1,2,3,4,5,6,7,8].map(n => {
              const rad = (-146 + (n - 1) * 16) * Math.PI / 180;
              const x = 160 + 116 * Math.cos(rad), y = 124 + 116 * Math.sin(rad);
              const tx = 160 + 94 * Math.cos(rad), ty = 124 + 94 * Math.sin(rad);
              const hit = seq.includes(n);
              return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${hit?'#4ade80':'#1c150e'}" stroke="#fef08a" stroke-width="1.4"/>
                <text x="${tx.toFixed(1)}" y="${(ty+3).toFixed(1)}" text-anchor="middle" fill="${hit?'#4ade80':'#fde68a'}" font-size="10.5" font-weight="900" font-family="monospace">${n}</text>`;
            }).join('')}
            <g transform="rotate(${leverAng} 160 124)">
              <line x1="160" y1="124" x2="160" y2="20" stroke="#e5b869" stroke-width="6" stroke-linecap="round"/>
              <circle cx="160" cy="20" r="9" fill="#991b1b" stroke="#fde047" stroke-width="2"/>
            </g>
            <circle cx="160" cy="124" r="10" fill="#785327" stroke="#fde68a" stroke-width="2"/>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${[1,2,3,4,5,6,7,8].map(n => `<button class="top-btn" style="height:40px;justify-content:center;font-family:monospace;font-weight:900;${seq[seq.length-1]===n?'background:var(--gold);color:#14100c;':''}" data-act="r29Throt:${n}" ${solved?'disabled':''}>${L('Notch','档')} ${n}</button>`).join('')}
          </div>
          <div style="font-family:monospace;font-size:12.5px;color:${solved?'#4ade80':'var(--gold)'};font-weight:800;">
            ${solved ? L('✓ Sequence 2 → 7 → 4 → 6 tripped pneumatic bulkhead release!','✓ 2 → 7 → 4 → 6 棘齿拉动成功！驾驶室气动门栓已弹开！') : `${L('Ratchet Sequence','已拉档位')}: ${seq.length ? seq.join(' → ') : '—'} (${seq.length}/4)`}
          </div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-secondary" data-act="r29ThrotReset">${L('Reset','重置')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // ===== ROOM 30 OVERLAYS (3) =====
    // 5. r30BallastRack
    if (ov === 'r30BallastRack') {
      const moments = [-140, -125, -90, 60, 40];
      const delta = state.r30Ballast.reduce((s, on, i) => s + (on ? moments[i] : 0), 0);
      const net = 175 + delta;
      const tiltDeg = Math.max(-18, Math.min(18, net / 12));
      const solved = has('r30_ballast_trimmed');
      const stations = [
        { id:'B1', arm:'+7m Fwd', kg:'20 kg', dm:'−140' },
        { id:'B2', arm:'+5m Fwd', kg:'25 kg', dm:'−125' },
        { id:'B3', arm:'+3m Fwd', kg:'30 kg', dm:'−90' },
        { id:'B4', arm:'−4m Aft', kg:'15 kg', dm:'+60' },
        { id:'B5', arm:'−2m Aft', kg:'20 kg', dm:'+40' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:475px;">
        <div class="modal-hd"><strong>⚖️ ${L('Zeppelin Keel Ballast Torque Rack','齐柏林龙骨压载水力矩阀架')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 340 132" style="width:100%;max-width:340px;height:132px;border-radius:10px;background:linear-gradient(180deg,#0f172a,#1e293b);border:1.5px solid ${solved?'#4ade80':'rgba(229,184,105,.5)'};">
            <line x1="20" y1="68" x2="320" y2="68" stroke="rgba(255,255,255,.22)" stroke-width="1.4" stroke-dasharray="5 4"/>
            <g transform="rotate(${tiltDeg.toFixed(1)} 170 68)">
              <ellipse cx="170" cy="60" rx="112" ry="26" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
              <rect x="134" y="84" width="60" height="12" rx="4" fill="#64748b" stroke="#e2e8f0" stroke-width="1.4"/>
              <polygon points="62,48 44,34 86,44" fill="#94a3b8"/>
              <polygon points="62,72 44,86 86,76" fill="#94a3b8"/>
              <text x="242" y="64" fill="#0f172a" font-size="9" font-weight="900" font-family="monospace">FWD ►</text>
              <text x="90" y="64" fill="#0f172a" font-size="9" font-weight="900" font-family="monospace">◄ AFT</text>
            </g>
            <text x="170" y="120" text-anchor="middle" fill="${net===0?'#4ade80':'#fbbf24'}" font-size="12" font-weight="900" font-family="monospace">${L('CLINOMETER NET MOMENT','倾斜仪净力矩')}: ${net>0?'+':''}${net} kg·m ${net===0?'(0.0° LEVEL ✓)':''}</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${stations.map((st, i) => {
              const on = state.r30Ballast[i];
              return `<button class="top-btn" style="height:92px;flex-direction:column;justify-content:center;gap:3px;padding:6px 3px;${on?'background:rgba(56,189,248,.22);border-color:#38bdf8;':''}" data-act="r30Bal:${i}" ${solved?'disabled':''}>
                <strong style="font-size:14px;color:${on?'#7dd3fc':'var(--gold)'};">${st.id}</strong>
                <span style="font-size:8.5px;color:#e2e8f0;">${st.arm}</span>
                <span style="font-size:9px;color:var(--muted);">${st.kg}</span>
                <span style="font-family:monospace;font-size:10px;font-weight:900;color:${i<3?'#4ade80':'#fb923c'};">${st.dm}</span>
                <span style="font-size:8.5px;font-weight:800;">${on?L('DUMP','排'):L('HOLD','留')}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Initial nose-down imbalance is +175 kg·m. Select water-ballast stations to dump so net pitching torque reaches 0 kg·m!','初始机头下沉力矩为 +175 kg·m。选择需要排放的压载水舱使净俯仰力矩归零！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 6. r30BarographLock
    if (ov === 'r30BarographLock') {
      const legs = [
        { lbl:L('LEG I · 600 m','航段一 · 600 m') },
        { lbl:L('LEG II · 1200 m','航段二 · 1200 m') },
        { lbl:L('LEG III · 1700 m','航段三 · 1700 m') }
      ];
      const solved = has('r30_baro_lock_solved');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:475px;">
        <div class="modal-hd"><strong>🧭 ${L('3-Leg Barometric Pressure Lock','三段高度气压密码筒')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 12px;border-radius:8px;background:rgba(229,184,105,.12);border:1px solid rgba(229,184,105,.4);text-align:center;font-family:monospace;font-size:11px;color:var(--gold);">
            QNH = 1016 hPa &nbsp;|&nbsp; 0–1000m: −12 hPa/100m &nbsp;|&nbsp; &gt;1000m: −10 hPa/100m
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${legs.map((lg, i) => `<div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${solved?'#4ade80':'rgba(255,255,255,.18)'};text-align:center;">
              <div style="font-size:10px;font-weight:800;color:var(--gold);">${lg.lbl}</div>
              <div style="font-family:monospace;font-size:22px;font-weight:900;color:${solved?'#4ade80':'#fff'};margin:6px 0;">${state.r30Pressures[i]}<span style="font-size:10px;opacity:.75;"> hPa</span></div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:10px;" data-act="r30Pres:${i}:-10" ${solved?'disabled':''}>-10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:10px;" data-act="r30Pres:${i}:-1" ${solved?'disabled':''}>-1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:10px;" data-act="r30Pres:${i}:1" ${solved?'disabled':''}>+1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:10px;" data-act="r30Pres:${i}:10" ${solved?'disabled':''}>+10</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ Pressure drums aligned — Rudder Clutch Gear Collar unlatched!','✓ 三段气压校准成功 —— 方向舵离合齿圈已弹出！') : L('Apply the piecewise ISA lapse-rate rule from the chart table to all 3 barograph altitudes.','按海图桌分段气压递减率算出三段飞行高度对应的 hPa 气压值。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 7. inspectRudderKey
    if (ov === 'inspectRudderKey') {
      const forged = has('r30_rudder_forged');
      const ready = (state.selected === 'spokePin' && state.inv.includes('gearCollar')) || (state.selected === 'gearCollar' && state.inv.includes('spokePin'));
      return combineBox(
        '🗝️ Zeppelin Rudder Clutch Key Assembly', '🗝️ 齐柏林方向舵离合钥匙拼装',
        'r30_combineRudderKey', forged ? 'prop_rudder_key' : 'prop_brass_gear', forged, ready,
        'SPOKE PIN LOCKED THROUGH GEAR COLLAR!', '黄铜舵轮插销已精准穿锁进离合齿圈！',
        'Transverse bore in Rudder Gear Collar — needs Brass Spoke Pin', '方向舵离合齿圈横向通孔空缺——缺少黄铜舵轮插销',
        '✋ Ready — tap the gear collar above to thread the Brass Rudder Spoke Pin!', '✋ 齐备 — 点击上方齿圈穿入黄铜舵轮插销！',
        'Pick Rudder Spoke Pin from your right toolbox first, then tap the gear collar above.', '请先在右侧工具箱选中「黄铜舵轮插销」，再点击上方离合齿圈拼装。'
      );
    }

    // ===== ROOM 31 OVERLAYS (4) =====
    // 8. r31SignalBook
    if (ov === 'r31SignalBook') {
      const flagSvg = (code) => {
        if (code === 'H') return `<svg viewBox="0 0 48 32" style="width:48px;height:32px;border:1px solid #444;"><rect x="0" y="0" width="24" height="32" fill="#f8fafc"/><rect x="24" y="0" width="24" height="32" fill="#dc2626"/></svg>`;
        if (code === 'F') return `<svg viewBox="0 0 48 32" style="width:48px;height:32px;border:1px solid #444;"><rect width="48" height="32" fill="#f8fafc"/><polygon points="24,2 46,16 24,30 2,16" fill="#dc2626"/></svg>`;
        if (code === 'D') return `<svg viewBox="0 0 48 32" style="width:48px;height:32px;border:1px solid #444;"><rect width="48" height="8" fill="#facc15"/><rect y="8" width="48" height="16" fill="#1d4ed8"/><rect y="24" width="48" height="8" fill="#facc15"/></svg>`;
        if (code === 'S') return `<svg viewBox="0 0 48 32" style="width:48px;height:32px;border:1px solid #444;"><rect width="48" height="32" fill="#f8fafc"/><rect x="13" y="8" width="22" height="16" fill="#1d4ed8"/></svg>`;
        if (code === 'P') return `<svg viewBox="0 0 48 32" style="width:48px;height:32px;border:1px solid #444;"><rect width="48" height="32" fill="#1d4ed8"/><rect x="13" y="8" width="22" height="16" fill="#f8fafc"/></svg>`;
        return `<svg viewBox="0 0 48 32" style="width:48px;height:32px;border:1px solid #444;"><rect width="48" height="32" fill="#dc2626"/><polygon points="48,0 48,32 34,16" fill="#0f172a"/></svg>`;
      };
      const penSvg = (col) => `<svg viewBox="0 0 36 18" style="width:34px;height:16px;"><polygon points="0,1 35,9 0,17" fill="${col}" stroke="#e2e8f0" stroke-width="1"/></svg>`;
      const refFlags = [
        ['D', 'Delta', L('Dead Slow','微速')],
        ['F', 'Foxtrot', L('Full','全速')],
        ['H', 'Hotel', L('Half','半速')],
        ['S', 'Sierra', L('Slow','慢速')]
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>📘 ${L('1926 Admiralty Signal Book & North Atlantic Chart','1926 海军信号手册与北大西洋海图')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:9px 10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.3px solid rgba(229,184,105,.4);">
            <div style="font-size:10px;font-weight:800;color:var(--gold);text-align:center;margin-bottom:6px;">${L('HOISTED BRIDGE FLAG ORDER (#1 → #4)','舰桥悬旗信号序列（1 → 4）')}</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
              ${[['H','#16a34a'],['F','#dc2626'],['D','#16a34a'],['S','#dc2626']].map(([c, col], idx) => `<div style="padding:6px;border-radius:8px;background:rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;gap:4px;">
                <span style="font-size:10px;font-weight:900;color:var(--gold);">#${idx+1}</span>
                ${flagSvg(c)}
                ${penSvg(col)}
              </div>`).join('')}
            </div>
          </div>
          <div class="paper-note" style="padding:11px 14px;font-size:12px;">
            <div style="font-size:10px;font-weight:800;letter-spacing:1.2px;color:#785327;margin-bottom:6px;">ADMIRALTY ICS FLAG INDEX · GREEN = AHEAD / RED = ASTERN</div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
              ${refFlags.map(([k, nm, spd]) => `<div style="display:flex;align-items:center;gap:8px;">${flagSvg(k)}<div><strong>${k} — ${nm}</strong><div style="font-size:10.5px;color:#785327;">${L('Initial','首字母')}: ${spd}</div></div></div>`).join('')}
            </div>
            <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #b48430;font-family:monospace;font-size:11.5px;font-weight:900;color:#451a03;">
              🧭 ${L('NORTH ATLANTIC CHART','北大西洋海图')}: TRUE COURSE = 247° &nbsp;|&nbsp; VAR = 14° W (1928)
            </div>
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','合上手册')}</button>
        </div>
      </div></div>`;
    }

    // 9. r31Telegraph
    if (ov === 'r31Telegraph') {
      const cmds = ['FULL AHEAD','HALF AHEAD','SLOW AHEAD','DEAD SLOW AHEAD','STOP','DEAD SLOW ASTERN','SLOW ASTERN','HALF ASTERN','FULL ASTERN'];
      const seq = state.r31TelegraphSeq, solved = has('r31_telegraph_solved');
      const lastCmd = seq.length ? seq[seq.length - 1] : 'STOP';
      const idx = Math.max(0, cmds.indexOf(lastCmd));
      const ang = -72 + idx * 18;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>⚓ ${L('Chadburn Brass Engine-Order Telegraph','查德本黄铜车钟传令器')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 320 144" style="width:100%;max-width:320px;height:144px;border-radius:10px;background:#16130f;border:2px solid #d4a046;">
            <path d="M 38 128 A 122 122 0 0 1 160 6" fill="none" stroke="#15803d" stroke-width="18"/>
            <path d="M 160 6 A 122 122 0 0 1 282 128" fill="none" stroke="#b91c1c" stroke-width="18"/>
            <circle cx="160" cy="128" r="98" fill="#1e1913" stroke="#d4a046" stroke-width="2.5"/>
            <text x="96" y="64" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="900" font-family="monospace">AHEAD</text>
            <text x="224" y="64" text-anchor="middle" fill="#f87171" font-size="11" font-weight="900" font-family="monospace">ASTERN</text>
            <text x="160" y="34" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">STOP</text>
            <g transform="rotate(${ang} 160 128)">
              <line x1="160" y1="128" x2="160" y2="26" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
              <circle cx="160" cy="26" r="7" fill="#d4a046" stroke="#14100c" stroke-width="1.5"/>
            </g>
            <circle cx="160" cy="128" r="10" fill="#d4a046"/>
            <text x="160" y="106" text-anchor="middle" fill="${solved?'#4ade80':'#fde68a'}" font-size="10.5" font-weight="900" font-family="monospace">${solved ? 'BRIDGE ACK ✓' : lastCmd}</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;width:100%;">
            ${cmds.map(c => {
              const isAhead = c.includes('AHEAD'), isAstern = c.includes('ASTERN');
              const tint = isAhead ? 'rgba(22,163,74,.2)' : (isAstern ? 'rgba(220,38,38,.2)' : 'rgba(255,255,255,.08)');
              return `<button class="top-btn" style="height:36px;justify-content:center;font-size:9.5px;font-weight:800;padding:0 4px;background:${tint};" data-act="r31Tel:${c}" ${solved?'disabled':''}>${c}</button>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:11px;color:${solved?'#4ade80':'var(--gold)'};text-align:center;">
            ${solved ? L('✓ Engine room acknowledged — Kelvin Iron Sphere unlatched in pedestal!','✓ 机舱回铃确认 —— 车钟底座弹出开尔文软铁校正球！') : `${L('Rung','已敲车令')} (${seq.length}/4): ${seq.length ? seq.join(' → ') : '—'}`}
          </div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-secondary" data-act="r31TelReset">${L('Reset','重置')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 10. inspectKelvinBall
    if (ov === 'inspectKelvinBall') {
      const forged = has('r31_kelvin_built');
      const ready = (state.selected === 'softIronBall' && state.inv.includes('brassWingnut')) || (state.selected === 'brassWingnut' && state.inv.includes('softIronBall'));
      return combineBox(
        '🧭 Kelvin Soft-Iron Compensator Assembly', '🧭 开尔文软铁磁差校正球组装',
        'r31_combineKelvin', forged ? 'prop_kelvin_mounted' : 'prop_kelvin_ball', forged, ready,
        'BRASS WINGNUT FASTENED ON KELVIN SPHERE!', '黄铜蝶形螺母已旋紧在开尔文校正球螺柱上！',
        'Threaded brass mounting stud — missing Brass Binnacle Wingnut', '校正球底座黄铜螺柱空缺——缺少黄铜罗经蝶形螺母',
        '✋ Ready — tap the soft-iron sphere above to thread the Brass Wingnut!', '✋ 齐备 — 点击上方软铁球旋紧黄铜蝶形螺母！',
        'Pick Binnacle Wingnut from your right toolbox first, then tap the iron sphere above.', '请先在右侧工具箱选中「黄铜罗经蝶形螺母」，再点击上方软铁校正球拼装。'
      );
    }

    // 11. r31BinnacleDial
    if (ov === 'r31BinnacleDial') {
      const deg = state.r31PelorusDeg, solved = has('r31_pelorus_solved');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:470px;">
        <div class="modal-hd"><strong>🧭 ${L('Brass Binnacle Pelorus & Deviation Card','黄铜罗经方位环与自差修正表')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:9px;background:rgba(229,184,105,.12);border:1.3px solid rgba(229,184,105,.45);font-family:monospace;font-size:11px;text-align:center;">
            <div style="color:var(--gold);font-weight:900;">TRUE → VAR → MAG → DEV → COMPASS &nbsp;(WEST ADD · EAST SUBTRACT)</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px;color:#f8fafc;">
              <div style="padding:4px;border-radius:6px;background:rgba(0,0,0,.3);">250°–259°<br/><strong style="color:#7dd3fc;">4° E</strong></div>
              <div style="padding:4px;border-radius:6px;background:rgba(0,0,0,.3);">260°–270°<br/><strong style="color:#7dd3fc;">6° E</strong></div>
              <div style="padding:4px;border-radius:6px;background:rgba(0,0,0,.3);">271°–280°<br/><strong style="color:#7dd3fc;">8° E</strong></div>
            </div>
          </div>
          <svg viewBox="0 0 210 210" style="width:196px;height:196px;">
            <circle cx="105" cy="105" r="94" fill="#171410" stroke="${solved?'#4ade80':'#d4a046'}" stroke-width="5"/>
            <g transform="rotate(${-deg} 105 105)">
              <circle cx="105" cy="105" r="82" fill="#0f172a" stroke="#b48430" stroke-width="2"/>
              <text x="105" y="38" text-anchor="middle" fill="#f87171" font-size="13" font-weight="900">N 000</text>
              <text x="174" y="109" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">E 090</text>
              <text x="105" y="182" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">S 180</text>
              <text x="36" y="109" text-anchor="middle" fill="#fde68a" font-size="12" font-weight="800">W 270</text>
              <polygon points="105,46 112,105 105,164 98,105" fill="#d4a046" opacity="0.45"/>
            </g>
            <polygon points="105,6 98,19 112,19" fill="#ef4444"/>
            <circle cx="105" cy="105" r="32" fill="#171410" stroke="#e5b869" stroke-width="2"/>
            <text x="105" y="111" text-anchor="middle" fill="${solved?'#4ade80':'#fde047'}" font-size="18" font-weight="900" font-family="monospace">${String(deg).padStart(3,'0')}°</text>
          </svg>
          <div style="display:flex;gap:6px;justify-content:center;">
            <button class="top-btn" data-act="r31Pel:-10" ${solved?'disabled':''}>−10°</button>
            <button class="top-btn" data-act="r31Pel:-1" ${solved?'disabled':''}>−1°</button>
            <button class="top-btn" data-act="r31Pel:1" ${solved?'disabled':''}>+1°</button>
            <button class="top-btn" data-act="r31Pel:10" ${solved?'disabled':''}>+10°</button>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ Pelorus locked on 255° — Bridge Wing Brass Key released!','✓ 方位环锁定 255° —— 翼桥水密门黄铜钥匙已弹出！') : L('Apply TVMDC to True Course 247° (VAR 14° W) and rotate the pelorus azimuth ring to the exact Compass Heading!','用 TVMDC 公式由真航向 247°（磁差 14° W）与上方自差表算出罗经航向并拨准方位环！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 32 OVERLAYS (2) =====
    // 12. inspectTapeSplice
    if (ov === 'inspectTapeSplice') {
      const flipped = state.r32TapeFlipped, forged = has('r32_tape_spliced');
      const ready = flipped && ((state.selected === 'splicingFoil' && state.inv.includes('tornTape')) || (state.selected === 'tornTape' && state.inv.includes('splicingFoil')));
      const tapeBanner = `<div style="width:100%;padding:10px 12px;border-radius:10px;background:#1a1510;border:1.4px solid ${flipped?'#4ade80':'#f87171'};text-align:center;">
        <div style="font-size:10px;font-weight:800;letter-spacing:1.3px;color:${flipped?'#4ade80':'#fca5a5'};">${flipped ? L('ORIENTATION: HEAD-IN ► (READY TO SPLICE)','方向：正向 HEAD-IN ►（可 45° 铝箔粘接）') : L('ORIENTATION: ◄ TAIL-OUT REEL (REVERSED!)','方向：◄ TAIL-OUT 倒卷磁带（必须先首尾翻转！）')}</div>
        <div style="font-family:monospace;font-size:20px;font-weight:900;letter-spacing:4px;color:#fde047;margin:6px 0;">${flipped ? '9 · 8 · 5  ►' : '◄  5 · 8 · 9'}</div>
        ${!forged ? `<button class="top-btn" style="margin:0 auto;height:34px;padding:0 14px;" data-act="r32_flipTape">🔄 ${flipped ? L('Flipped Head-In ✓','已翻转为正向 ✓') : L('Flip Acetate Strip End-for-End','首尾翻转醋酸磁带')}</button>` : ''}
      </div>`;
      return combineBox(
        '🎞️ 45° Acetate Tape Flip & Foil Splice', '🎞️ 醋酸磁带首尾翻转与 45° 铝箔接驳',
        'r32_combineTape', forged ? 'prop_spliced_tape' : 'prop_torn_tape', forged, ready,
        '45° DIAGONAL FOIL SPLICE BONDED HEAD-IN!', '正向母带已用 45° 铝箔接驳条牢固粘合！',
        flipped ? 'Head-in ends aligned at 45° — ready for Aluminum Splicing Foil' : 'Must flip TAIL-OUT tape end-for-end BEFORE bonding with foil!',
        flipped ? '正向切口已对齐 45° — 可使用铝箔磁带接驳条粘合' : '倒卷磁带必须先点击上方按钮首尾翻转，再贴铝箔接驳条！',
        '✋ Ready — tap the aligned tape above to bond the Aluminum Splicing Foil!', '✋ 齐备 — 点击上方正向磁带贴上铝箔接驳条！',
        flipped ? 'Pick Splicing Foil from your right toolbox first, then tap the tape above.' : 'First click "Flip Acetate Strip End-for-End" above, then hold Splicing Foil and tap!',
        flipped ? '请先在右侧工具箱选中「铝箔磁带接驳条」，再点击上方磁带粘接。' : '请先点击上方「首尾翻转醋酸磁带」，再选中「铝箔磁带接驳条」粘合！',
        tapeBanner
      );
    }

    // 13. r32SuperhetConsole
    if (ov === 'r32SuperhetConsole') {
      const off = has('r32_off_air');
      const bands = [
        { k:'RF', lbl:L('Carrier f_RF','载波 f_RF'), min:500, max:2100 },
        { k:'LO', lbl:L('Local Osc f_LO','本振 f_LO'), min:500, max:2100 },
        { k:'IMG', lbl:L('Image f_IMG','镜像 f_IMG'), min:500, max:2100 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>📻 ${L('1938 AM Superheterodyne Control Console','1938 调幅超外差播控调谐台')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 12px;border-radius:9px;background:${off?'rgba(22,163,74,.2)':'rgba(220,38,38,.22)'};border:1.5px solid ${off?'#4ade80':'#ef4444'};display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-family:monospace;font-size:13px;color:${off?'#4ade80':'#f87171'};">${off ? '● STUDIO CLEAR · OFF-AIR' : '● ON-AIR · TRANSMITTER LOCKED'}</strong>
            <span style="font-family:monospace;font-size:11px;color:var(--gold);">IF = 455 kHz</span>
          </div>
          <svg viewBox="0 0 340 94" style="width:100%;max-width:340px;height:94px;border-radius:10px;background:#1a130b;border:1.5px solid #d4a046;">
            ${bands.map((b, i) => {
              const y = 20 + i * 28;
              const pct = (state.r32TuneFreqs[i] - 500) / 1600;
              const nx = 56 + pct * 250;
              return `<text x="12" y="${y+4}" fill="#fde68a" font-size="10.5" font-weight="900" font-family="monospace">${b.k}</text>
                <line x1="56" y1="${y}" x2="306" y2="${y}" stroke="#785327" stroke-width="4" stroke-linecap="round"/>
                <line x1="${nx.toFixed(1)}" y1="${y-9}" x2="${nx.toFixed(1)}" y2="${y+9}" stroke="${off?'#4ade80':'#facc15'}" stroke-width="3"/>`;
            }).join('')}
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${bands.map((b, i) => `<div style="padding:8px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.3px solid rgba(255,255,255,.16);text-align:center;">
              <div style="font-size:10px;font-weight:800;color:var(--gold);">${b.lbl}</div>
              <div style="font-family:monospace;font-size:20px;font-weight:900;color:${off?'#4ade80':'#fff'};margin:5px 0;">${state.r32TuneFreqs[i]}<span style="font-size:9.5px;opacity:.75;"> kHz</span></div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r32Tune:${i}:-50" ${off?'disabled':''}>-50</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r32Tune:${i}:-5" ${off?'disabled':''}>-5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r32Tune:${i}:5" ${off?'disabled':''}>+5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r32Tune:${i}:50" ${off?'disabled':''}>+50</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${off ? L('✓ Zero-beat confirmed — ON-AIR extinguished & Interlock Plug released!','✓ 零拍锁定 —— ON-AIR 熄灭，胶木联锁插头已弹出！') : L('Apply the high-side superheterodyne equations from the tube rack (f_LO = f_RF + f_IF; f_IMG = f_LO + f_IF).','按电子管架超外差公式（f_LO = f_RF + f_IF；f_IMG = f_LO + f_IF）调准三组频率旋钮。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 33 OVERLAYS (3) =====
    // 14. r33MimicBoard
    if (ov === 'r33MimicBoard') {
      const faults = has('r33_relay_open'), cleared = has('r33_route_cleared');
      const [l1,l2,l3,l4,l5] = state.r33Levers;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🚇 ${L('Illuminated Subway Track Mimic Board','地下地铁轨道联锁灯光模拟屏')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 360 184" style="width:100%;max-width:360px;height:184px;border-radius:10px;background:#0a111a;border:1.8px solid ${cleared?'#4ade80':'#38bdf8'};">
            <!-- Base track grid: North y=42, Center y=94, South y=144 -->
            <line x1="20" y1="42" x2="340" y2="42" stroke="#334155" stroke-width="5"/>
            <line x1="88" y1="94" x2="340" y2="94" stroke="#334155" stroke-width="5"/>
            <line x1="88" y1="144" x2="270" y2="144" stroke="#334155" stroke-width="5"/>
            <!-- Turnouts L1..L5 -->
            <line x1="56" y1="42" x2="98" y2="144" stroke="${l1?'#4ade80':'#475569'}" stroke-width="4.5"/>
            <line x1="120" y1="144" x2="156" y2="94" stroke="${faults?'#facc15':'#475569'}" stroke-width="4" stroke-dasharray="${faults?'4 3':'none'}"/>
            <line x1="176" y1="144" x2="212" y2="94" stroke="${l3?'#4ade80':'#475569'}" stroke-width="4.5"/>
            <line x1="232" y1="94" x2="268" y2="42" stroke="${faults?'#facc15':'#475569'}" stroke-width="4" stroke-dasharray="${faults?'4 3':'none'}"/>
            <line x1="286" y1="94" x2="328" y2="144" stroke="${l5?'#4ade80':'#475569'}" stroke-width="4.5"/>
            <!-- Red occupancy hazards -->
            <rect x="114" y="34" width="66" height="16" rx="4" fill="#991b1b" stroke="#f87171"/><text x="147" y="45" text-anchor="middle" fill="#fecaca" font-size="8.5" font-weight="900">N2 OCCUPIED</text>
            <rect x="206" y="136" width="66" height="16" rx="4" fill="#991b1b" stroke="#f87171"/><text x="239" y="147" text-anchor="middle" fill="#fecaca" font-size="8.5" font-weight="900">S4 FLOODED</text>
            <rect x="294" y="86" width="56" height="16" rx="4" fill="#991b1b" stroke="#f87171"/><text x="322" y="97" text-anchor="middle" fill="#fecaca" font-size="8.5" font-weight="900">BUMPER</text>
            ${faults ? `<text x="138" y="114" text-anchor="middle" fill="#fde047" font-size="8.5" font-weight="900">⚡ C1 600V</text><text x="256" y="64" text-anchor="middle" fill="#fde047" font-size="8.5" font-weight="900">⚡ N4 600V</text>` : ''}
            <!-- Switch nodes -->
            ${[[56,42,'L1',l1],[120,144,'L2',l2],[176,144,'L3',l3],[232,94,'L4',l4],[286,94,'L5',l5]].map(([x,y,lbl,rev]) => `<circle cx="${x}" cy="${y}" r="11" fill="${rev?'#15803d':'#1e3a8a'}" stroke="#e2e8f0" stroke-width="1.5"/><text x="${x}" y="${y+3.5}" text-anchor="middle" fill="#fff" font-size="9" font-weight="900" font-family="monospace">${lbl}</text>`).join('')}
            <text x="14" y="28" fill="#4ade80" font-size="9.5" font-weight="900" font-family="monospace">IN ►</text>
            <text x="346" y="166" text-anchor="end" fill="#4ade80" font-size="9.5" font-weight="900" font-family="monospace">EXIT OUT ►</text>
          </svg>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${faults ? L('N = Straight (Normal) · R = Diverging (Reverse). Route IN → EXIT OUT avoiding red occupied tracks (N2, S4, Bumper) & 600V faults (C1, N4)!','N = 定位直行 · R = 反位渡线。规划 IN → EXIT OUT 安全路径，避开红灯占线（N2、S4、车挡）与 600V 故障（C1、N4）！') : L('Red occupancy bulbs glow on N2, S4, and East Bumper. Unlock the Relay Cabinet first to uncover hidden 600V third-rail faults!','N2、S4 与东端车挡亮占线红灯。请先破解继电器柜时间锁查看隐藏的 600V 第三轨短路图！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','离开模拟屏')}</button>
        </div>
      </div></div>`;
    }

    // 15. r33LeverFrame
    if (ov === 'r33LeverFrame') {
      const cleared = has('r33_route_cleared');
      const labels = ['L1 (N2/S)','L2 (C1/S)','L3 (S4/Mid)','L4 (N4/Mid)','L5 (Exit)'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:475px;">
        <div class="modal-hd"><strong>🎚️ ${L('5-Lever Armstrong Interlocking Frame','五杆阿姆斯特朗铸铁扳道架')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px;width:100%;">
            ${labels.map((lb, i) => {
              const rev = state.r33Levers[i];
              return `<button class="top-btn" style="height:126px;flex-direction:column;justify-content:space-between;padding:10px 4px;${rev?'background:rgba(220,38,38,.22);border-color:#f87171;':'background:rgba(37,99,235,.18);border-color:#60a5fa;'}" data-act="r33Lev:${i}" ${cleared?'disabled':''}>
                <strong style="font-size:11px;color:var(--gold);">${lb}</strong>
                <div style="width:10px;height:48px;border-radius:5px;background:${rev?'#ef4444':'#3b82f6'};transform:rotate(${rev?18:-18}deg);transition:transform .2s;"></div>
                <strong style="font-family:monospace;font-size:14px;color:#fff;">${rev ? 'R' : 'N'}</strong>
              </button>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:13px;color:${cleared?'#4ade80':'var(--gold)'};font-weight:900;">
            ${L('FRAME STATE','联锁杆位')}: ${state.r33Levers.map(x => x ? 'R' : 'N').join(' · ')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!cleared ? `<button class="btn-primary" data-act="r33_pullMasterBar">⚡ ${L('Pull Master Release Bar','拉下主联锁释放杆')}</button>` : `<div style="color:#4ade80;font-weight:800;font-size:12.5px;">✓ ${L('Route Cleared — Deadman Key Shank ejected!','进路全绿 —— 精钢制动钥匙杆已弹出！')}</div>`}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 16. inspectDeadmanKey
    if (ov === 'inspectDeadmanKey') {
      const forged = has('r33_deadman_built');
      const ready = (state.selected === 'deadmanShank' && state.inv.includes('deadmanGrip')) || (state.selected === 'deadmanGrip' && state.inv.includes('deadmanShank'));
      return combineBox(
        '🔑 Motorman Deadman Brake Key Assembly', '🔑 司机制动总钥匙拼装',
        'r33_combineDeadman', forged ? 'prop_deadman_key' : 'prop_key_blade', forged, ready,
        'SPRING COLLAR TWIST-LOCKED ON DEADMAN KEY!', '胶木 T 形握柄与精钢制动杆已弹簧旋锁成型！',
        'Spring-collar tang on Steel Key Shank — missing Bakelite T-Grip', '精钢制动钥匙杆尾端缺胶木司机制动 T 形握柄',
        '✋ Ready — tap the steel shank above to twist-lock the Bakelite T-Grip!', '✋ 齐备 — 点击上方钥匙杆旋锁胶木 T 形握柄！',
        'Pick Deadman T-Grip from your right toolbox first, then tap the steel shank above.', '请先在右侧工具箱选中「胶木司机制动握柄」，再点击上方钥匙杆组装。'
      );
    }

    // ===== ROOM 34 OVERLAYS (3) =====
    // 17. r34PenstockValves
    if (ov === 'r34PenstockValves') {
      const [p1, p2, p3] = state.r34Penstocks;
      const sum = p1 + p2 + p3, diff = p1 - p2, byp = p2 + 2 * p3;
      const solved = has('r34_penstocks_solved');
      const eqBadge = (lbl, val, tgt) => {
        const ok = val === tgt;
        return `<div style="flex:1;padding:7px 4px;border-radius:8px;background:rgba(255,255,255,.05);border:1.4px solid ${ok?'#4ade80':'rgba(255,255,255,.2)'};text-align:center;font-family:monospace;">
          <div style="font-size:9px;color:var(--muted);">${lbl}</div>
          <strong style="font-size:14px;color:${ok?'#4ade80':'#38bdf8'};">${val}</strong>
          <div style="font-size:9px;color:var(--muted);">/ ${tgt} m³/s</div>
        </div>`;
      };
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:475px;">
        <div class="modal-hd"><strong>💧 ${L('3-Penstock Francis Turbine Handwheels','三支高压水闸流量手轮')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:7px;width:100%;">
            ${eqBadge('P1+P2+P3', sum, 110)}
            ${eqBadge('P1 − P2', diff, 15)}
            ${eqBadge('P2 + 2·P3', byp, 100)}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${['P1','P2','P3'].map((nm, i) => `<div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${solved?'#4ade80':'rgba(56,189,248,.35)'};text-align:center;">
              <div style="font-size:11px;font-weight:900;color:var(--gold);">${nm}</div>
              <div style="font-family:monospace;font-size:22px;font-weight:900;color:#fff;margin:6px 0;">${state.r34Penstocks[i]}<span style="font-size:10px;color:#7dd3fc;"> m³/s</span></div>
              <div style="display:flex;gap:5px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r34Pen:${i}:-5" ${solved?'disabled':''}>−5</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r34Pen:${i}:5" ${solved?'disabled':''}>+5</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ Francis turbine synchronized — gallery lit & Copper Bus Fuse unlatched!','✓ 混流式水轮机平稳启动 —— 大厅通电且紫铜母线熔丝已弹出！') : L('Balance all 3 intake handwheels (step 5 m³/s) to satisfy the bronze hydraulic conservation equations simultaneously.','以 5 m³/s 步进调节三只水闸手轮，同时满足水力流程图的三组流量守恒方程。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 18. r34Synchroscope
    if (ov === 'r34Synchroscope') {
      const deg = state.r34SynchroDeg, solved = has('r34_synchro_solved');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:465px;">
        <div class="modal-hd"><strong>⚡ ${L('Westinghouse 360° Phase Synchroscope','西屋 360° 相位同期表')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;font-family:monospace;font-size:11px;text-align:center;">
            <div style="padding:6px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);"><div style="font-size:9px;color:var(--muted);">GRID BUS</div><strong style="color:#4ade80;">60.00 Hz</strong></div>
            <div style="padding:6px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);"><div style="font-size:9px;color:var(--muted);">GEN #3</div><strong style="color:#fbbf24;">60.25 Hz ↻</strong></div>
            <div style="padding:6px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);"><div style="font-size:9px;color:var(--muted);">BREAKER LAG</div><strong style="color:#38bdf8;">0.20 s</strong></div>
          </div>
          <svg viewBox="0 0 216 216" style="width:200px;height:200px;">
            <circle cx="108" cy="108" r="96" fill="#171717" stroke="${solved?'#4ade80':'#d4a046'}" stroke-width="5"/>
            <circle cx="108" cy="108" r="82" fill="#f8f5ec" stroke="#444" stroke-width="2"/>
            <polygon points="108,26 102,38 114,38" fill="#16a34a"/>
            <text x="108" y="52" text-anchor="middle" fill="#15803d" font-size="10" font-weight="900" font-family="monospace">0° / 360° SYNC</text>
            <text x="156" y="88" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="900" font-family="monospace">FAST ↻</text>
            <text x="60" y="88" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="900" font-family="monospace">↺ SLOW</text>
            <line x1="108" y1="108" x2="108" y2="34" stroke="${solved?'#16a34a':'#dc2626'}" stroke-width="4" stroke-linecap="round" transform="rotate(${deg} 108 108)"/>
            <circle cx="108" cy="108" r="9" fill="#18181b" stroke="#d4a046" stroke-width="2"/>
            <rect x="64" y="138" width="88" height="24" rx="6" fill="#111827" stroke="${solved?'#4ade80':'#d4a046'}"/>
            <text x="108" y="154" text-anchor="middle" fill="${solved?'#4ade80':'#fde047'}" font-size="13.5" font-weight="900" font-family="monospace">${deg}°</text>
          </svg>
          <div style="display:flex;gap:6px;justify-content:center;">
            <button class="top-btn" data-act="r34Sync:-10" ${solved?'disabled':''}>−10°</button>
            <button class="top-btn" data-act="r34Sync:-1" ${solved?'disabled':''}>−1°</button>
            <button class="top-btn" data-act="r34Sync:1" ${solved?'disabled':''}>+1°</button>
            <button class="top-btn" data-act="r34Sync:10" ${solved?'disabled':''}>+10°</button>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ 342° advance-trip locked — Insulated Breaker Lever released!','✓ 342° 提前角锁定 —— 绝缘断路器操作柄已弹出！') : L('Placard: "SET ADVANCE-TRIP RING TO 360° − ADVANCE ANGLE SO CONTACTS CLOSE AT 0°."','石板铭牌：「将提前脱扣环拨至 360° − 滞后转角，使触头于 0° 精准闭合。」')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 19. inspectBreakerArm
    if (ov === 'inspectBreakerArm') {
      const forged = has('r34_breaker_built');
      const ready = (state.selected === 'breakerHandle' && state.inv.includes('busFuse')) || (state.selected === 'busFuse' && state.inv.includes('breakerHandle'));
      return combineBox(
        '🔋 High-Voltage Fused Breaker Arm Assembly', '🔋 高压断路器拉杆与熔丝组装',
        'r34_combineBreaker', forged ? 'prop_fused_breaker' : 'prop_breaker_handle', forged, ready,
        'COPPER BUS FUSE SNAPPED INTO BREAKER JAWS!', '重型紫铜母线熔丝已卡紧在绝缘操作柄弹簧夹内！',
        'Empty brass spring jaws — missing Heavy Copper Bus Fuse', '绝缘断路器操作柄铜夹空缺——缺少重型紫铜母线熔丝',
        '✋ Ready — tap the breaker lever above to snap in the Copper Bus Fuse!', '✋ 齐备 — 点击上方操作柄卡入紫铜母线熔丝！',
        'Pick Copper Bus Fuse from your right toolbox first, then tap the breaker lever above.', '请先在右侧工具箱选中「重型紫铜母线熔丝」，再点击上方操作柄组装。'
      );
    }

    // ===== ROOM 35 OVERLAYS (3) =====
    // 20. inspectArgandBurner
    if (ov === 'inspectArgandBurner') {
      const forged = has('r35_argand_built');
      const ready = (state.selected === 'brassChimney' && state.inv.includes('wickCartridge')) || (state.selected === 'wickCartridge' && state.inv.includes('brassChimney'));
      return combineBox(
        '🏮 First-Order Argand Burner Assembly', '🏮 一等灯塔阿甘德油灯组装',
        'r35_combineArgand', forged ? 'prop_argand_burner' : 'prop_brass_chimney', forged, ready,
        'WICK CARTRIDGE LOCKED IN BRASS CHIMNEY!', '煤油棉芯灯筒已旋锁入棱纹黄铜灯罩筒！',
        'Fluted brass draft chimney — missing Kerosene Cotton Wick Cartridge', '棱纹黄铜灯罩筒空缺——缺少煤油棉芯灯筒',
        '✋ Ready — tap the brass chimney above to lock the Cotton Wick Cartridge!', '✋ 齐备 — 点击上方灯罩筒旋入煤油棉芯灯筒！',
        'Pick Cotton Wick Cartridge from your right toolbox first, then tap the chimney above.', '请先在右侧工具箱选中「煤油棉芯灯筒」，再点击上方黄铜灯罩组装。'
      );
    }

    // 21. r35FresnelOptics
    if (ov === 'r35FresnelOptics') {
      const rail = state.r35RailCm, prism = state.r35PrismDeg, lit = has('r35_fresnel_lit');
      const mirrorX = 48 + (rail - 10) * 1.4;
      const err = Math.abs(rail - 30) * 1.6 + Math.abs(prism - 42) * 1.8;
      const spread = lit ? 0 : Math.min(34, err);
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>🔦 ${L('First-Order Fresnel Lens & TIR Prisms','一等菲涅尔透镜与全反射棱镜校准')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(255,255,255,.05);border:1px solid rgba(229,184,105,.35);display:flex;justify-content:space-around;font-family:monospace;font-size:11px;">
            <span>f = 12 cm</span><span>u = 20 cm</span><span>n = 1.50</span>
          </div>
          <svg viewBox="0 0 340 156" style="width:100%;max-width:340px;height:156px;border-radius:10px;background:#0a101d;border:1.5px solid ${lit?'#fde047':'rgba(229,184,105,.45)'};">
            <path d="M ${mirrorX.toFixed(1)} 42 Q ${(mirrorX-14).toFixed(1)} 78 ${mirrorX.toFixed(1)} 114" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
            <circle cx="136" cy="78" r="10" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/>
            <ellipse cx="192" cy="78" rx="9" ry="30" fill="rgba(186,230,253,.35)" stroke="#7dd3fc" stroke-width="2"/>
            <polygon points="182,24 206,30 192,46" fill="rgba(186,230,253,.45)" stroke="#7dd3fc" stroke-width="1.5" transform="rotate(${(prism-42)*0.8} 192 34)"/>
            <polygon points="182,132 206,126 192,110" fill="rgba(186,230,253,.45)" stroke="#7dd3fc" stroke-width="1.5" transform="rotate(${-(prism-42)*0.8} 192 122)"/>
            <line x1="198" y1="78" x2="332" y2="78" stroke="#fde047" stroke-width="${lit?4:2.2}" opacity="${lit?1:0.75}"/>
            <line x1="198" y1="34" x2="332" y2="${(34 + spread).toFixed(1)}" stroke="#facc15" stroke-width="${lit?3.2:1.8}" opacity="${lit?0.95:0.6}"/>
            <line x1="198" y1="122" x2="332" y2="${(122 - spread).toFixed(1)}" stroke="#facc15" stroke-width="${lit?3.2:1.8}" opacity="${lit?0.95:0.6}"/>
            <text x="170" y="148" text-anchor="middle" fill="${lit?'#4ade80':'#fde68a'}" font-size="10.5" font-weight="900" font-family="monospace">${lit ? L('✓ BEAM COLLIMATED · ROTATING ACROSS N-E-S-W','✓ 金色平行光束已准直 · 扫过四方位窗棂') : `RAIL v = ${rail} cm  |  PRISMS = ±${prism}°`}</text>
          </svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;">
            <div style="padding:8px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);text-align:center;">
              <div style="font-size:10px;color:var(--gold);font-weight:800;">${L('MIRROR RAIL (v)','聚焦镜导轨 (v)')}</div>
              <div style="font-family:monospace;font-size:20px;font-weight:900;margin:4px 0;">${rail} cm</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Rail:-5" ${lit?'disabled':''}>-5</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Rail:-1" ${lit?'disabled':''}>-1</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Rail:1" ${lit?'disabled':''}>+1</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Rail:5" ${lit?'disabled':''}>+5</button>
              </div>
            </div>
            <div style="padding:8px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);text-align:center;">
              <div style="font-size:10px;color:var(--gold);font-weight:800;">${L('TIR PRISMS (θ_c)','全反射棱镜角 (θ_c)')}</div>
              <div style="font-family:monospace;font-size:20px;font-weight:900;margin:4px 0;">${prism}°</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Prism:-5" ${lit?'disabled':''}>-5</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Prism:-1" ${lit?'disabled':''}>-1</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Prism:1" ${lit?'disabled':''}>+1</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r35Prism:5" ${lit?'disabled':''}>+5</button>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            ${!lit ? `<button class="btn-primary" data-act="r35_alignFresnel">✨ ${L('Collimate & Ignite Beam','准直并点亮灯塔光束')}</button>` : `<button class="btn-primary" data-act="r35_openFlashList">🧭 ${L('Inspect Compass Flash Timing','查看四方位闪光周期')}</button>`}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 22. r35FlashList
    if (ov === 'r35FlashList') {
      const lit = has('r35_fresnel_lit');
      const sectors = [
        { dir:'N', on:3, off:2 },
        { dir:'E', on:1, off:4 },
        { dir:'S', on:2, off:1 },
        { dir:'W', on:4, off:3 }
      ];
      const beacons = [['Iso 6s','1'],['Oc 7s','2'],['Iso 4s','3'],['Fl 5s','4'],['Fl 7s','6'],['Oc 5s','7'],['Fl 3s','8'],['Oc 3s','9']];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>📜 ${L('1889 Trinity House Light List & Optics','1889 英国灯塔灯光特征表与光学手册')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:9px 11px;border-radius:10px;background:rgba(255,255,255,.05);border:1.3px solid ${lit?'#fde047':'rgba(255,255,255,.16)'};">
            <div style="font-size:10px;font-weight:800;color:var(--gold);text-align:center;margin-bottom:6px;">${lit ? L('LIVE 1-SEC PENDULUM COMPASS FLASH BARS (N → E → S → W)','1 秒钟摆实测四方位闪光周期条（N → E → S → W）') : L('COMPASS MULLIONS DARK — COLLIMATE FRESNEL BEAM FIRST','四方位窗棂漆黑 —— 请先点亮并准直菲涅尔透镜光束')}</div>
            ${lit ? `<div style="display:flex;flex-direction:column;gap:5px;">
              ${sectors.map(s => `<div style="display:flex;align-items:center;gap:8px;font-family:monospace;font-size:11px;">
                <strong style="width:18px;color:var(--gold);">${s.dir}</strong>
                <div style="display:flex;gap:3px;flex:1;">
                  ${Array.from({length: s.on}, () => `<span style="width:24px;height:14px;border-radius:3px;background:#fde047;border:1px solid #f59e0b;"></span>`).join('')}
                  ${Array.from({length: s.off}, () => `<span style="width:24px;height:14px;border-radius:3px;background:#1e293b;border:1px solid #475569;"></span>`).join('')}
                </div>
                <span style="color:#cbd5e1;font-size:10px;">${s.on}s ${L('ON','亮')} / ${s.off}s ${L('OFF','暗')}</span>
              </div>`).join('')}
            </div>` : ''}
          </div>
          <div class="paper-note" style="padding:11px 14px;font-size:12px;">
            <div style="font-size:10px;font-weight:800;color:#785327;margin-bottom:5px;">ADMIRALTY OPTICS: CROWN FLINT n = 1.50 · θ_c = arcsin(1/n)</div>
            <div style="font-size:11px;margin-bottom:6px;"><strong>Fl</strong>: ${L('light < dark','亮 < 暗')} &nbsp;|&nbsp; <strong>Oc</strong>: ${L('light > dark','亮 > 暗')} &nbsp;|&nbsp; <strong>Iso</strong>: ${L('light = dark','亮 = 暗')} &nbsp;|&nbsp; ${L('Period = ON + OFF','总周期 = 亮 + 暗')}</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;font-family:monospace;font-size:11.5px;text-align:center;">
              ${beacons.map(([k, d]) => `<div style="padding:4px;border-radius:5px;background:rgba(120,83,39,.12);border:1px solid #b48430;">${k} → <strong>${d}</strong></div>`).join('')}
            </div>
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','合上历书')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 36 OVERLAYS (3) =====
    // 23. r36FuelCrossfeed
    if (ov === 'r36FuelCrossfeed') {
      const [a, b, c] = state.r36Crossfeed;
      const t = [180 - a, 90 + a - b, 150 + b - c, 60 + c];
      const names = ['L2 (Out L)', 'L1 (In L)', 'R1 (In R)', 'R2 (Out R)'];
      const solved = has('r36_fuel_balanced');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>⛽ ${L('4-Tank Aircraft Fuel Crossfeed Equalizer','四翼油箱交叉输油配平阀板')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${t.map((vol, i) => {
              const ok = vol === 120, pct = Math.max(0, Math.min(100, (vol / 200) * 100));
              return `<div style="padding:8px 5px;border-radius:9px;background:rgba(255,255,255,.05);border:1.4px solid ${ok?'#4ade80':(vol<0?'#ef4444':'rgba(255,255,255,.2)')};text-align:center;">
                <div style="font-size:9.5px;font-weight:800;color:var(--gold);">${names[i]}</div>
                <div style="height:46px;margin:6px auto;width:28px;border-radius:4px;background:#1e293b;border:1px solid #64748b;display:flex;align-items:flex-end;overflow:hidden;">
                  <div style="width:100%;height:${pct.toFixed(0)}%;background:${ok?'#4ade80':'#f59e0b'};transition:height .2s;"></div>
                </div>
                <strong style="font-family:monospace;font-size:13px;color:${ok?'#4ade80':'#fff'};">${vol} gal</strong>
              </div>`;
            }).join('')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${[['Valve A','L2 → L1'],['Valve B','L1 → R1'],['Valve C','R1 → R2']].map(([nm, dir], i) => `<div style="padding:8px 6px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);text-align:center;">
              <div style="font-size:10.5px;font-weight:900;color:var(--gold);">${nm}</div>
              <div style="font-size:9.5px;font-family:monospace;color:#7dd3fc;">${dir}</div>
              <div style="font-family:monospace;font-size:20px;font-weight:900;margin:4px 0;">${state.r36Crossfeed[i]}<span style="font-size:10px;opacity:.75;"> g</span></div>
              <div style="display:flex;gap:5px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r36Fuel:${i}:-30" ${solved?'disabled':''}>−30</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r36Fuel:${i}:30" ${solved?'disabled':''}>+30</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-primary" data-act="r36_pullBoost">⚡ ${L('Pull Fuel Boost Switch','拉下增压输油总开关')}</button>` : `<div style="color:#4ade80;font-weight:800;font-size:12.5px;">✓ ${L('All 4 tanks balanced at 120 gal — Avionics ONLINE!','四翼油箱均已配平 120 加仑 —— 航电通电上线！')}</div>`}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 24. inspectMagnetoKey
    if (ov === 'inspectMagnetoKey') {
      const forged = has('r36_mag_forged');
      const ready = (state.selected === 'magnetoBlade' && state.inv.includes('magnetoBow')) || (state.selected === 'magnetoBow' && state.inv.includes('magnetoBlade'));
      return combineBox(
        '✈️ Aircraft Magneto Ignition Key Assembly', '✈️ 航空磁电机点火钥匙铆装',
        'r36_combineMagneto', forged ? 'prop_gold_key' : 'prop_key_blade', forged, ready,
        'BRASS RIVET PINNED — MAGNETO KEY READY!', '冲压钢柄已与黄铜齿杆铆装成型！',
        'Slotted brass ignition blade — missing Stamped Steel Ignition Bow', '黄铜磁电机齿杆缺冲压钢点火钥匙柄',
        '✋ Ready — tap the brass blade above to rivet the Steel Ignition Bow!', '✋ 齐备 — 点击上方钥匙杆铆装冲压钢钥匙柄！',
        'Pick Steel Ignition Bow from your right toolbox first, then tap the blade above.', '请先在右侧工具箱选中「冲压钢点火钥匙柄」，再点击上方钥匙杆铆装。'
      );
    }

    // 25. r36CockpitDash
    if (ov === 'r36CockpitDash') {
      const deg = state.r36GyroDeg, shieldOpen = deg === 48, keyIn = has('r36_magkey_in'), started = has('r36_engine_started');
      const holdKey = state.selected === 'magnetoKey';
      const seq = state.r36MagSeq;
      const positions = ['OFF','L','R','BOTH','START'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>✈️ ${L('Directional Gyro & 5-Position Magneto Switch','陀螺航向仪与五档磁电机点火开关')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:12px;align-items:center;justify-content:center;width:100%;">
            <svg viewBox="0 0 180 180" style="width:160px;height:160px;flex-shrink:0;">
              <circle cx="90" cy="90" r="82" fill="#0d1712" stroke="${shieldOpen?'#4ade80':'#d4a046'}" stroke-width="4.5"/>
              <g transform="rotate(${-deg} 90 90)">
                <text x="90" y="30" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="900">N</text>
                <text x="150" y="94" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">E</text>
                <text x="90" y="158" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">S</text>
                <text x="30" y="94" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">W</text>
                <line x1="90" y1="38" x2="90" y2="142" stroke="#22c55e" stroke-width="1.5" opacity=".45"/>
                <line x1="38" y1="90" x2="142" y2="90" stroke="#22c55e" stroke-width="1.5" opacity=".45"/>
              </g>
              <polygon points="90,8 84,20 96,20" fill="#fde047"/>
              <circle cx="90" cy="90" r="28" fill="#09100c" stroke="#4ade80" stroke-width="1.8"/>
              <text x="90" y="95" text-anchor="middle" fill="#4ade80" font-size="16" font-weight="900" font-family="monospace">${String(deg).padStart(3,'0')}°</text>
            </svg>
            <div style="display:flex;flex-direction:column;gap:6px;flex:1;">
              <div style="font-size:10px;font-weight:800;color:var(--gold);text-align:center;">${L('DIRECTIONAL GYRO BUG','航向陀螺刻度')}</div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;">
                <button class="top-btn" style="justify-content:center;" data-act="r36Gyro:-15" ${started?'disabled':''}>−15°</button>
                <button class="top-btn" style="justify-content:center;" data-act="r36Gyro:15" ${started?'disabled':''}>+15°</button>
                <button class="top-btn" style="justify-content:center;" data-act="r36Gyro:-3" ${started?'disabled':''}>−3°</button>
                <button class="top-btn" style="justify-content:center;" data-act="r36Gyro:3" ${started?'disabled':''}>+3°</button>
              </div>
              <div style="font-size:10.5px;text-align:center;font-weight:800;color:${shieldOpen?'#4ade80':'#fbbf24'};">
                ${shieldOpen ? L('🔓 Magneto Shield OPEN!','🔓 磁电机护盖已掀开！') : L('🔒 Set target magnetic heading','🔒 拨准目标磁航向以掀开护盖')}
              </div>
              ${shieldOpen && !keyIn && !started ? `<button class="btn-primary" style="font-size:11px;padding:7px 10px;" data-act="r36_insertMagKey">${holdKey ? L('🔑 Insert Magneto Key','🔑 插入磁电机钥匙') : L('Pick Magneto Key in Toolbox','先选中磁电机点火钥匙')}</button>` : ''}
            </div>
          </div>
          <div style="width:100%;padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.3px solid ${shieldOpen && keyIn ? '#4ade80' : 'rgba(255,255,255,.15)'};">
            <div style="font-size:10px;font-weight:800;color:var(--gold);text-align:center;margin-bottom:6px;">${L('MAGNETO IGNITION SWITCH','磁电机五档点火开关')} · ${started ? L('ENGINE RUNNING ✓','引擎已起动，座舱气压充能完毕 ✓') : `${L('Check','步骤')}: ${seq.length ? seq.join(' → ') : '—'} (${seq.length}/5)`}</div>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;">
              ${positions.map(pos => `<button class="top-btn" style="height:38px;justify-content:center;font-family:monospace;font-weight:900;${seq[seq.length-1]===pos?'background:#22c55e;color:#052e16;':''}" data-act="r36Mag:${pos}" ${(!shieldOpen || !keyIn || started)?'disabled':''}>${pos}</button>`).join('')}
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            ${!started && seq.length ? `<button class="btn-secondary" data-act="r36MagReset">${L('Reset Switch','重置开关')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // ===== ROOM 37 OVERLAYS (3) =====
    // 26. r37SmeltingChart
    if (ov === 'r37SmeltingChart') {
      const taken = has('r37_copper_taken');
      const ingots = [
        { id:'A', m:'584 g', v:'80 cm³' },
        { id:'B', m:'474 g', v:'60 cm³' },
        { id:'C', m:'445 g', v:'50 cm³' },
        { id:'D', m:'452 g', v:'40 cm³' }
      ];
      const metals = [
        [L('Tin','锡'), '7.30 g/cm³', '232°C'],
        [L('Iron','铁'), '7.90 g/cm³', '1538°C'],
        [L('Copper','红铜'), '8.90 g/cm³', '1085°C'],
        [L('Lead','铅'), '11.30 g/cm³', '327°C']
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🔥 ${L('1892 Smelting Chart & Archimedes Tank','1892 维多利亚冶炼表与排水测密槽')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:11px 14px;font-size:12px;">
            <div style="font-size:10px;font-weight:800;letter-spacing:1.3px;color:#785327;margin-bottom:6px;">1892 VICTORIAN CUPOLA SMELTING TABLE · MAX BLAST = 1150°C</div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;font-family:monospace;">
              ${metals.map(([nm, rho, tm]) => `<div style="padding:5px 8px;border-radius:6px;background:rgba(120,83,39,.1);display:flex;justify-content:space-between;"><strong>${nm}</strong><span>${rho} · ${tm}</span></div>`).join('')}
            </div>
          </div>
          <div style="width:100%;">
            <div style="font-size:10px;font-weight:800;color:var(--gold);text-align:center;margin-bottom:6px;">${L('UNMARKED INGOT RACK (ρ = m ÷ V) — TAP TO COLLECT FOR CASTING','无标金属锭（ρ = m ÷ V）—— 点击挑选合适的金属锭入炉熔铸')}</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;">
              ${ingots.map(ig => `<button class="top-btn" style="height:82px;flex-direction:column;justify-content:center;gap:3px;padding:6px 4px;${taken && ig.id==='C'?'border-color:#4ade80;background:rgba(74,222,128,.16);':''}" data-act="r37PickIngot:${ig.id}">
                <strong style="font-size:14px;color:var(--gold);">${L('Ingot','锭')} ${ig.id}</strong>
                <span style="font-family:monospace;font-size:10.5px;color:#fff;">m = ${ig.m}</span>
                <span style="font-family:monospace;font-size:10.5px;color:#7dd3fc;">V = ${ig.v}</span>
              </button>`).join('')}
            </div>
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','返回工坊')}</button>
        </div>
      </div></div>`;
    }

    // 27. r37DamperRack
    if (ov === 'r37DamperRack') {
      const seq = state.r37DamperSeq, lit = has('r37_blast_lit');
      const slots = ['7.3','7.9','8.9','11.3'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:465px;">
        <div class="modal-hd"><strong>⛓️ ${L('Cupola Blast Damper Density Rack','鼓风炉密度配重拉链架')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;width:100%;">
            ${slots.map((s, i) => `<div style="padding:10px 4px;border-radius:9px;background:rgba(255,255,255,.05);border:1.5px solid ${lit?'#4ade80':(seq[i]?'var(--gold)':'rgba(255,255,255,.16)')};text-align:center;font-family:monospace;">
              <div style="font-size:10px;color:var(--muted);">${s} g/cm³</div>
              <strong style="font-size:18px;color:${lit?'#4ade80':(seq[i]?'#fde047':'rgba(255,255,255,.3)')};">${lit ? ['A','B','C','D'][i] : (seq[i] || '—')}</strong>
            </div>`).join('')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;">
            ${['A','B','C','D'].map(ig => {
              const picked = seq.includes(ig);
              return `<button class="top-btn" style="height:56px;flex-direction:column;justify-content:center;${picked||lit?'border-color:#4ade80;background:rgba(74,222,128,.16);':''}" data-act="r37Damper:${ig}" ${picked||lit?'disabled':''}>
                <strong style="font-size:16px;color:var(--gold);">${ig}</strong>
                <span style="font-size:9.5px;color:var(--muted);">${L('Hang','挂砝码')}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:${lit?'#4ade80':'var(--muted)'};text-align:center;font-weight:${lit?800:400};">
            ${lit ? L('✓ Damper chain raised — cupola blast roaring at 1150°C!','✓ 鼓风炉风门拉开 —— 炉温飙升至 1150°C！') : L('Seat test ingots A–D in ascending Archimedes density order (7.3 → 7.9 → 8.9 → 11.3 g/cm³) to open the blast damper!','按阿基米德密度由小到大（7.3 → 7.9 → 8.9 → 11.3 g/cm³）依次挂上 A–D 试块拉开鼓风风门！')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!lit ? `<button class="btn-secondary" data-act="r37DamperReset">${L('Reset','重置')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 28. inspectCrucible
    if (ov === 'inspectCrucible') {
      const forged = has('r37_crucible_loaded');
      const ready = (state.selected === 'emptyCrucible' && state.inv.includes('copperIngot')) || (state.selected === 'copperIngot' && state.inv.includes('emptyCrucible'));
      return combineBox(
        '🥣 Graphite Crucible Loading', '🥣 石墨坩埚装锭准备',
        'r37_combineCrucible', forged ? 'prop_loaded_crucible' : 'prop_empty_crucible', forged, ready,
        'INGOT C (COPPER) SEATED INSIDE CRUCIBLE!', 'C 号红铜锭已稳妥装入石墨坩埚！',
        'Empty plumbago crucible in tongs — load the chosen melting ingot', '空石墨坩埚——请装入筛选出的合适金属锭入炉熔化',
        '✋ Ready — tap the crucible bowl above to load Ingot C (Copper)!', '✋ 齐备 — 点击上方坩埚装入 C 号红铜锭！',
        'Pick Ingot C (Copper) from your right toolbox first, then tap the crucible above.', '请先在右侧工具箱选中「C号金属锭（红铜）」，再点击上方坩埚装料。'
      );
    }

    // ===== ROOM 38 OVERLAYS (2) =====
    // 29. inspectPinion16
    if (ov === 'inspectPinion16') {
      const forged = has('r38_pinion_keyed');
      const ready = (state.selected === 'pinion16' && state.inv.includes('cotterPin')) || (state.selected === 'cotterPin' && state.inv.includes('pinion16'));
      return combineBox(
        '⚙️ 16-Tooth Brass Spur Pinion Keyway', '⚙️ 16齿黄铜正齿轮键销装配',
        'r38_combinePinion', forged ? 'prop_brass_gear' : 'prop_egg_pinion', forged, ready,
        'BRONZE COTTER PIN SEATED IN HUB KEYWAY!', '青铜轴键开口销已锁入 16 齿齿轮轴孔！',
        'Empty hub keyway on 16T Spur Pinion — missing Bronze Cotter Pin', '16 齿正齿轮轴孔键槽空缺——缺少青铜轴键开口销',
        '✋ Ready — tap the 16T pinion above to seat the Bronze Cotter Pin!', '✋ 齐备 — 点击上方 16 齿齿轮装入青铜开口销！',
        'Pick Bronze Cotter Pin from your right toolbox first, then tap the 16T pinion above.', '请先在右侧工具箱选中「青铜轴键开口销」，再点击上方 16 齿齿轮装配。'
      );
    }

    // 30. r38Gearbox
    if (ov === 'r38Gearbox') {
      const [z1, z2, z3, z4] = state.r38GearSlots;
      const engaged = has('r38_gearbox_engaged'), p16In = has('r38_pinion_in');
      const holdP16 = state.selected === 'keyedPinion16';
      const s1 = z1 + z2, s2 = z3 + z4;
      const ratioStr = (z1 && z2 && z3 && z4) ? ((z2 / z1) * (z4 / z3)).toFixed(2) + ':1' : '—';
      const gears = [15, 16, 24, 25, 28, 36];
      const slotNames = ['Z1 (In 1)', 'Z2 (Out 1)', 'Z3 (In 2)', 'Z4 (Out 2)'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>⚙️ ${L('Two-Stage 4-Gear Compound Rack Gearbox','两级四齿轮复合减速齿轮箱')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 340 124" style="width:100%;max-width:340px;height:124px;border-radius:10px;background:#161920;border:1.5px solid ${engaged?'#4ade80':'#d4a046'};">
            <rect x="12" y="12" width="146" height="84" rx="8" fill="rgba(255,255,255,.04)" stroke="${s1===40?'#4ade80':'#64748b'}" stroke-dasharray="4 3"/>
            <rect x="182" y="12" width="146" height="84" rx="8" fill="rgba(255,255,255,.04)" stroke="${s2===52?'#4ade80':'#64748b'}" stroke-dasharray="4 3"/>
            <text x="85" y="26" text-anchor="middle" fill="${s1===40?'#4ade80':'#fde68a'}" font-size="9.5" font-weight="900" font-family="monospace">STAGE 1: Z1+Z2 = ${s1||'?'}/40T</text>
            <text x="255" y="26" text-anchor="middle" fill="${s2===52?'#4ade80':'#fde68a'}" font-size="9.5" font-weight="900" font-family="monospace">STAGE 2: Z3+Z4 = ${s2||'?'}/52T</text>
            ${[[56,64,z1,'Z1'],[116,64,z2,'Z2'],[222,64,z3,'Z3'],[286,64,z4,'Z4']].map(([cx,cy,t,lb]) => {
              const rad = t ? Math.max(14, Math.min(26, 8 + t * 0.48)) : 18;
              return `<circle cx="${cx}" cy="${cy}" r="${rad.toFixed(1)}" fill="${t?'rgba(212,160,70,.28)':'rgba(255,255,255,.05)'}" stroke="${t?'#e5b869':'#475569'}" stroke-width="2.5" stroke-dasharray="${t?'5 3':'2 3'}"/>
                <text x="${cx}" y="${cy+4}" text-anchor="middle" fill="${t?'#fef08a':'#64748b'}" font-size="11" font-weight="900" font-family="monospace">${t?t+'T':lb}</text>`;
            }).join('')}
            <text x="170" y="114" text-anchor="middle" fill="${engaged?'#4ade80':'#7dd3fc'}" font-size="10.5" font-weight="900" font-family="monospace">(Z2/Z1) × (Z4/Z3) = ${ratioStr}</text>
          </svg>
          ${!p16In && !engaged ? `<button class="top-btn" style="width:100%;justify-content:center;border-color:${holdP16?'#4ade80':'#fbbf24'};color:${holdP16?'#4ade80':'#fde68a'};" data-act="r38_seatPinion16">${holdP16 ? L('⚙️ Seat Keyed 16T Pinion into Gearbox Tray','⚙️ 装入已配键销的 16 齿黄铜齿轮') : L('⚠ 16T Pinion missing — assemble & hold Keyed 16T Pinion first','⚠ 缺少 16T 齿轮 —— 请先拼装并拿起「装键销的16齿齿轮」')}</button>` : ''}
          <div style="display:flex;flex-direction:column;gap:5px;width:100%;">
            ${slotNames.map((sn, slot) => `<div style="display:flex;align-items:center;gap:5px;">
              <strong style="width:68px;font-size:10.5px;color:var(--gold);font-family:monospace;">${sn}</strong>
              <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;flex:1;">
                ${gears.map(t => {
                  const sel = state.r38GearSlots[slot] === t;
                  const locked16 = (t === 16 && !p16In);
                  return `<button class="top-btn" style="height:30px;padding:0;justify-content:center;font-family:monospace;font-size:10.5px;font-weight:900;${sel?'background:var(--gold);color:#14100c;':''}${locked16?'opacity:.38;':''}" data-act="r38Gear:${slot}:${t}" ${engaged?'disabled':''}>${t}T</button>`;
                }).join('')}
              </div>
            </div>`).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!engaged ? `<button class="btn-primary" data-act="r38_engageGearbox">⚙️ ${L('Engage Clutch Cover','合上离合齿轮盖')}</button>` : `<div style="color:#4ade80;font-weight:800;font-size:12.5px;">✓ ${L('15:4 Reduction Drive Meshed — Semaphore Unlocked!','15:4 复合减速齿轮啮合 —— 臂板信号拉杆已解锁！')}</div>`}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    return null;
  }

  function selectCombine(ctx, id) {
    const { state, sfx, say, L } = ctx;
    const pairs = [
      ['brassTongs', 'tinPlate', 'inspectTinPlate', 'Inspecting Tin Plate — tap directly with Forged Coal Tongs to grip!', '放大钴釉铁片——点击铁片用锻铁火钳夹紧！'],
      ['spokePin', 'gearCollar', 'inspectRudderKey', 'Inspecting Rudder Gear Collar — tap directly with Brass Spoke Pin to assemble!', '放大方向舵离合齿圈——点击齿圈穿入黄铜插销！'],
      ['softIronBall', 'brassWingnut', 'inspectKelvinBall', 'Inspecting Kelvin Iron Sphere — tap directly with Brass Wingnut to fasten!', '放大开尔文软铁校正球——点击旋上黄铜蝶形螺母！'],
      ['tornTape', 'splicingFoil', 'inspectTapeSplice', 'Inspecting Tail-Out Tape — flip head-in first, then bond with Aluminum Foil!', '放大倒卷断带——先首尾翻转，再贴上铝箔接驳条！'],
      ['deadmanShank', 'deadmanGrip', 'inspectDeadmanKey', 'Inspecting Deadman Key Shank — tap directly with Bakelite T-Grip to twist-lock!', '放大精钢制动钥匙杆——点击旋锁胶木 T 形握柄！'],
      ['breakerHandle', 'busFuse', 'inspectBreakerArm', 'Inspecting Insulated Breaker Lever — tap directly with Copper Bus Fuse to snap in!', '放大绝缘断路器操作柄——点击卡入重型紫铜母线熔丝！'],
      ['brassChimney', 'wickCartridge', 'inspectArgandBurner', 'Inspecting Brass Lamp Chimney — tap directly with Cotton Wick Cartridge to lock!', '放大棱纹黄铜灯罩筒——点击旋入煤油棉芯灯筒！'],
      ['magnetoBlade', 'magnetoBow', 'inspectMagnetoKey', 'Inspecting Magneto Key Blade — tap directly with Steel Ignition Bow to rivet!', '放大黄铜磁电机齿杆——点击铆装冲压钢钥匙柄！'],
      ['emptyCrucible', 'copperIngot', 'inspectCrucible', 'Inspecting Graphite Crucible — tap directly with Ingot C (Copper) to load!', '放大石墨坩埚——点击装入 C 号红铜锭！'],
      ['pinion16', 'cotterPin', 'inspectPinion16', 'Inspecting 16T Spur Pinion — tap directly with Bronze Cotter Pin to key hub!', '放大 16 齿黄铜齿轮——点击装入青铜轴键开口销！']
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
      brassTongs: 'inspectTinPlate', tinPlate: 'inspectTinPlate',
      spokePin: 'inspectRudderKey', gearCollar: 'inspectRudderKey',
      softIronBall: 'inspectKelvinBall', brassWingnut: 'inspectKelvinBall',
      tornTape: 'inspectTapeSplice', splicingFoil: 'inspectTapeSplice',
      deadmanShank: 'inspectDeadmanKey', deadmanGrip: 'inspectDeadmanKey',
      breakerHandle: 'inspectBreakerArm', busFuse: 'inspectBreakerArm',
      brassChimney: 'inspectArgandBurner', wickCartridge: 'inspectArgandBurner',
      magnetoBlade: 'inspectMagnetoKey', magnetoBow: 'inspectMagnetoKey',
      emptyCrucible: 'inspectCrucible', copperIngot: 'inspectCrucible',
      pinion16: 'inspectPinion16', cotterPin: 'inspectPinion16'
    };
    if (map[id]) { state.overlay = map[id]; return true; }
    return false;
  }

  function evaluateKeypad(ctx, id) {
    const { state, say, L } = ctx;
    if (id === 'r33_relay') {
      state.flags.add('r33_relay_open');
      say(L('08:21 accepted! The steel relay cabinet springs open revealing the 600V Third-Rail Fault Diagram!', '08:21 密码正确！继电器钢柜弹开，露出 600V 第三轨短路故障图！'), true);
      return true;
    }
    if (id === 'r35_clockwork') {
      state.flags.add('r35_clockwork_open');
      say(L('7492 verified! The clockwork weight-box unlatches revealing the Cast-Iron Storm-Hatch Spoke!', '7492 验证通过！发条重锤箱弹开，露出铸铁风暴舱盖扳手杆！'), true);
      return true;
    }
    if (id === 'r38_snowbox') {
      state.flags.add('r38_snowbox_open');
      say(L('165 cm snowpack confirmed! The snow-report box clicks open revealing the 16-Tooth Brass Pinion & Bronze Cotter Pin!', '165 cm 雪深核验通过！雪深报告箱弹出 16 齿黄铜正齿轮与青铜轴键开口销！'), true);
      return true;
    }
    return false;
  }

  function handleAction(ctx, act) {
    const { state, has, sfx, say, L, addItem, removeItem, openNote, openKeypad, performPropTurn, markEscaped, render } = ctx;

    // === ROOM 29 ===
    if (act === 'r29_takeTongs') { state.flags.add('r29_tongs_taken'); addItem('brassTongs'); return render(); }
    if (act === 'r29_takePlate') { state.flags.add('r29_plate_taken'); addItem('tinPlate'); return render(); }
    if (act === 'r29_openIndicatorCard') { state.overlay = 'r29IndicatorCard'; sfx.fabric(); return render(); }
    if (act === 'r29_combinePlate') {
      if (has('r29_plate_gripped')) { say(L('Cobalt-Glazed Tin Plate is already gripped in Forged Coal Tongs!', '钴釉铁片已经夹在锻铁火钳上了！')); return render(); }
      const ok = (state.selected === 'brassTongs' && state.inv.includes('tinPlate')) || (state.selected === 'tinPlate' && state.inv.includes('brassTongs'));
      if (ok) {
        removeItem('brassTongs'); removeItem('tinPlate'); state.flags.add('r29_plate_gripped');
        if (!state.inv.includes('tongsWithPlate')) state.inv.push('tongsWithPlate');
        state.overlay = null; sfx.unlock();
        say(L('Gripped Cobalt-Glazed Tin Plate firmly in Forged Coal Tongs — ready to heat over the firebox coals!', '锻铁火钳已稳稳夹住钴釉铁片——现可安全伸入火箱烘烤显影！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Forged Coal Tongs & Cobalt-Glazed Tin Plate, hold one in toolbox, and tap above!', '请集齐「锻铁火钳」与「钴釉铁片」，选中其一再点击上方铁片夹持！'));
      }
      return render();
    }
    if (act === 'r29_openFirebox') { state.flags.add('r29_firebox_open'); sfx.rug(); say(L('Swung open the cast-iron firebox damper — blazing 400°F+ anthracite coals roar inside!', '拉开发红的铸铁火箱炉门——炽烈无烟煤炭火熊熊燃烧！'), true); return render(); }
    if (act === 'r29_holdPlate') {
      if (state.selected === 'tongsWithPlate') {
        removeItem('tongsWithPlate'); state.flags.add('r29_plate_heating'); sfx.keyInsert();
        say(L('Held Tongs Gripping Tin Plate over the glowing anthracite coals! Tap again to pull it out.', '火钳夹着钴釉铁片伸入炭火上方炙烤！再点一次取出读数。'), true);
      } else if (state.selected === 'tinPlate') {
        sfx.locked(); say(L('Far too hot to hold bare-handed! Tap 🔍 on Tin Plate in toolbox and grip it with Forged Coal Tongs first.', '火箱炽热不能徒手拿铁片！先点道具栏「钴釉铁片」🔍 用锻铁火钳夹紧！'));
      } else {
        sfx.locked(); say(L('Blazing anthracite hearth awaits a gripped tin plate. Combine Coal Tongs + Tin Plate first!', '炽热炭火正旺——请先将「锻铁火钳」与「钴釉铁片」组合后伸入炙烤！'));
      }
      return render();
    }
    if (act === 'r29_pullHeatedPlate') return performPropTurn('r29_tongs_in', () => {
      state.flags.add('r29_plate_heated'); sfx.unlock();
      openNote(['Heated Cobalt-Glaze Reveal','炽烤显影后的钴釉铁片'],['BALDWIN 4-6-2 · 400°F THERMO-TALLY','鲍德温 4-6-2 · 高温热敏显字'],['Amber thermal glaze turns translucent on the hearth rim, revealing blackened manifold ratings & exhaust stroke order:\n\n• Valve C = +65 PSI\n• Valve D = +45 PSI\n\n• Stroke Sequence @ Target Dome Pressure:\n  1/4  →  3/4  →  1/2  →  FULL','高温使铁片釉面化为半透明琥珀色，浮现出熏黑阀门的额定气压与排气冲程顺序：\n\n• 阀门 C = +65 PSI\n• 阀门 D = +45 PSI\n\n• 目标汽压下的活塞冲程顺序：\n  1/4  →  3/4  →  1/2  →  FULL']);
    });
    if (act === 'r29_readHeatedPlate') return openNote(['Heated Cobalt-Glaze Reveal','炽烤显影后的钴釉铁片'],['BALDWIN 4-6-2 · 400°F THERMO-TALLY','鲍德温 4-6-2 · 高温热敏显字'],['Revealed ratings on the cooled tin plate:\n\n• Valve C = +65 PSI\n• Valve D = +45 PSI\n\n• Stroke Sequence @ Target Dome Pressure:\n  1/4  →  3/4  →  1/2  →  FULL','铁片上清晰显影的记录：\n\n• 阀门 C = +65 PSI\n• 阀门 D = +45 PSI\n\n• 目标汽压下的活塞冲程顺序：\n  1/4  →  3/4  →  1/2  →  FULL']);
    if (act === 'r29_openManifold') { state.overlay = 'r29BoilerManifold'; sfx.zoom(); return render(); }
    if (act.startsWith('r29Valve:')) {
      const idx = Number(act.split(':')[1]);
      if (has('r29_boiler_solved')) return render();
      state.r29Valves[idx] = !state.r29Valves[idx]; sfx.screw();
      const [a, b, c, d, e] = state.r29Valves;
      if (a && !b && c && d && e) {
        state.flags.add('r29_boiler_solved'); state.overlay = null; sfx.unlock();
        say(L('215 PSI EXACT (40 + 95 + 65 + 45 − 30)! Cab pressurizes (wide view updated) & steam locker pops open with the Quadrant Detent Key!', '精确稳压 215 PSI（40+95+65+45−30）！驾驶室增压（全景已更新），蒸汽暗盒弹出黄铜节气阀棘齿键！'), true);
      }
      return render();
    }
    if (act === 'r29_takeDetentKey') { state.flags.add('r29_detent_taken'); addItem('detentKey'); return render(); }
    if (act === 'r29_insertDetentKey') {
      if (state.selected === 'detentKey') {
        removeItem('detentKey'); state.flags.add('r29_detent_in'); sfx.keyInsert();
        say(L('Seated Brass Quadrant Detent Key in the throttle pawl slot! Tap again to ratchet notches 1–8.', '黄铜节气阀棘齿键已插入卡槽！再点一次拉动八档节气阀扇形盘。'), true);
      } else {
        sfx.locked(); say(L('Throttle quadrant pawl slot is empty! Balance the boiler to 215 PSI and collect the Quadrant Detent Key.', '节气阀扇形盘缺少棘齿键！请先调平锅炉 215 PSI 取出黄铜节气阀棘齿键。'));
      }
      return render();
    }
    if (act === 'r29_engageThrottle') return performPropTurn('r29_detent_in', () => { state.overlay = 'r29ThrottleQuadrant'; sfx.zoom(); say(L('Detent pawl engaged! Pull the 4 throttle notches matching the 215 PSI Indicator Card curves.', '棘齿已啮合！按示功图 215 PSI 曲线依次拉动 4 个节气阀档位。')); });
    if (act === 'r29_openThrottle') { state.overlay = 'r29ThrottleQuadrant'; sfx.zoom(); return render(); }
    if (act === 'r29ThrotReset') { state.r29ThrottleSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r29Throt:')) {
      const n = Number(act.split(':')[1]);
      if (has('r29_throttle_solved')) return render();
      state.r29ThrottleSeq.push(n); sfx.keybeep(n);
      if (state.r29ThrottleSeq.length === 4) {
        if (state.r29ThrottleSeq.join(',') === '2,7,4,6') {
          state.flags.add('r29_throttle_solved'); state.overlay = null; sfx.unlock();
          say(L('Notches 2 → 7 → 4 → 6 tripped the pneumatic cab bulkhead lock! Head to the steel cab door to escape.', '2 → 7 → 4 → 6 档位顺序正确！气动驾驶室钢门已解锁，前往推门逃生！'), true);
        } else {
          state.r29ThrottleSeq = []; sfx.locked();
          say(L('Wrong notch sequence — quadrant reset! Cross-reference strokes 1/4, 3/4, 1/2, FULL along the 215 PSI line.', '档位顺序错误已复位！沿示功图 215 PSI 水平线对应冲程 1/4、3/4、1/2、FULL。'));
        }
      }
      return render();
    }
    if (act === 'r29_tapLockedDoor') { sfx.locked(); say(L('Pneumatic steel cab bulkhead is bolted shut! Ratchet the brass throttle quadrant through the Indicator Card sequence first.', '气动驾驶室钢门紧锁！先插入棘齿键并按示功图拉动节气阀档位。')); return render(); }
    if (act === 'r29_openCabDoor') { state.flags.add('r29_door_open'); sfx.doorOpen(); say(L('Swung open the riveted locomotive cab door onto the mist-lit mountain pass — Room 29 escaped!', '推开铆接蒸汽机车驾驶室钢门步入薄雾山谷——第 29 室逃脱成功！'), true); markEscaped(); return render(); }

    // === ROOM 30 ===
    if (act === 'r30_readISAPlaque') return openNote(['Brass ISA Aneroid Plaque','海图桌 ISA 分段气压铭牌'],['ZEPPELIN GONDOLA 30 · LAPSE RATES','30 号齐柏林吊舱 · 高度气压递减率'],['Standard Atmospheric Calibration:\n\n• Sea-Level QNH = 1016 hPa\n• 0 m – 1000 m:  −12 hPa per 100 m\n• Above 1000 m:  −10 hPa per 100 m\n\nCompute exact pressures for all three barograph flight legs once the gondola clinometer levels to 0.0°.','标准大气压换算铭牌：\n\n• 海平面修正气压 QNH = 1016 hPa\n• 0 m – 1000 m：每升高 100 m 下降 12 hPa\n• 1000 m 以上：每升高 100 m 下降 10 hPa\n\n待吊舱配平至 0.0° 打开气压计盒后，换算三段飞行高度的精确气压值。']);
    if (act === 'r30_takeLever') { state.flags.add('r30_lever_taken'); addItem('valveHandle'); return render(); }
    if (act === 'r30_fitLever') {
      if (state.selected === 'valveHandle') {
        removeItem('valveHandle'); state.flags.add('r30_lever_in'); sfx.keyInsert();
        say(L('Fitted Duralumin Ballast Lever onto Station B3 spindle! Tap again to balance the keel ballast rack.', '硬铝压载水阀柄已套上 B3 阀轴！再点一次操作压载配平架。'), true);
      } else {
        sfx.locked(); say(L('Station B3 ballast spindle is missing its dump lever! Collect the Ballast Valve Lever from the chart table.', 'B3 压载站缺少手柄！先在海图桌拾取「硬铝压载水阀柄」。'));
      }
      return render();
    }
    if (act === 'r30_openBallastFromProp') return performPropTurn('r30_lever_in', () => { state.overlay = 'r30BallastRack'; sfx.zoom(); say(L('Ballast rack ready! Dump water stations to cancel the +175 kg·m nose-down pitching moment.', '压载水阀架就绪！选择排放水舱抵消 +175 kg·m 机头下沉力矩。')); });
    if (act === 'r30_openBallast') { state.overlay = 'r30BallastRack'; sfx.zoom(); return render(); }
    if (act.startsWith('r30Bal:')) {
      const idx = Number(act.split(':')[1]);
      if (has('r30_ballast_trimmed')) return render();
      if (!has('r30_lever_in')) { sfx.locked(); say(L('Fit the Ballast Valve Lever onto Station B3 first!', '请先装上硬铝压载水阀柄！')); return render(); }
      state.r30Ballast[idx] = !state.r30Ballast[idx]; sfx.screw();
      const [b1, b2, b3, b4, b5] = state.r30Ballast;
      if (!b1 && b2 && b3 && !b4 && b5) {
        state.flags.add('r30_ballast_trimmed'); state.overlay = null; sfx.unlock();
        say(L('−125 − 90 + 40 = −175 kg·m! Zeppelin clinometer snaps to 0.0° LEVEL (wide view updated) & barometer gravity-catch releases!', '−125 − 90 + 40 = −175 kg·m！齐柏林飞艇恢复 0.0° 水平（全景同步更新），气压计重力锁扣松脱！'), true);
      }
      return render();
    }
    if (act === 'r30_tapTiltedBaro') { sfx.locked(); say(L('Gravity safety catch jams the barometer box while the gondola pitches nose-down! Level the ballast rack first.', '飞艇前倾导致重力安全扣锁死气压计盒！请先配平压载水舱。')); return render(); }
    if (act === 'r30_openBarometer') { state.flags.add('r30_baro_open'); sfx.unlock(); say(L('Swung open the leveled barometer housing — barograph drum & Brass Rudder Spoke Pin exposed inside!', '打开配平后的气压计盒——露出三段气压记录鼓与黄铜舵轮插销！'), true); return render(); }
    if (act === 'r30_readBarograph') return openNote(['Barograph Ink Drum','气压自记仪墨水滚筒'],['ATLANTIC CROSSING · 3 FLIGHT LEGS','大西洋航程 · 三段巡航高度'],['Purple ink traces three steady cruise altitudes across the brass drum:\n\n• Leg I:   600 m\n• Leg II:  1200 m\n• Leg III: 1700 m\n\nConvert each altitude to hPa using the chart table ISA plaque and dial the rudder lockbox!','滚筒纸带上清晰绘制着三段平稳巡航高度：\n\n• 航段一：600 m\n• 航段二：1200 m\n• 航段三：1700 m\n\n结合海图桌 ISA 分段递减铭牌换算为 hPa 气压，输入方向舵密码箱！']);
    if (act === 'r30_takeSpokePin') { state.flags.add('r30_spoke_taken'); addItem('spokePin'); return render(); }
    if (act === 'r30_openBaroLock') { state.overlay = 'r30BarographLock'; sfx.zoom(); return render(); }
    if (act.startsWith('r30Pres:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r30_baro_lock_solved')) return render();
      state.r30Pressures[i] = Math.max(780, Math.min(1020, state.r30Pressures[i] + d));
      sfx.keybeep(i + 1);
      if (state.r30Pressures[0] === 944 && state.r30Pressures[1] === 876 && state.r30Pressures[2] === 826) {
        state.flags.add('r30_baro_lock_solved'); state.overlay = null; sfx.unlock();
        say(L('944 · 876 · 826 hPa verified! Pressure lockbox springs open revealing the Rudder Clutch Gear Collar!', '944 · 876 · 826 hPa 精准通过！气压密码箱弹开，露出方向舵离合齿圈！'), true);
      }
      return render();
    }
    if (act === 'r30_takeCollar') { state.flags.add('r30_collar_taken'); addItem('gearCollar'); return render(); }
    if (act === 'r30_combineRudderKey') {
      if (has('r30_rudder_forged')) { say(L('Rudder Clutch Key is already assembled!', '方向舵离合钥匙已经拼装完成了！')); return render(); }
      const ok = (state.selected === 'spokePin' && state.inv.includes('gearCollar')) || (state.selected === 'gearCollar' && state.inv.includes('spokePin'));
      if (ok) {
        removeItem('spokePin'); removeItem('gearCollar'); state.flags.add('r30_rudder_forged');
        if (!state.inv.includes('rudderLockKey')) state.inv.push('rudderLockKey');
        state.overlay = null; sfx.unlock();
        say(L('Threaded Brass Spoke Pin through Rudder Gear Collar — Assembled Rudder Clutch Key added to toolbox!', '黄铜舵轮插销成功穿锁进离合齿圈——「方向舵离合钥匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Rudder Spoke Pin & Rudder Gear Collar, hold one in toolbox, and tap above!', '请集齐「黄铜舵轮插销」与「方向舵离合齿圈」，选中其一再点击上方拼装！'));
      }
      return render();
    }
    if (act === 'r30_insertRudderKey') {
      if (state.selected === 'rudderLockKey') {
        removeItem('rudderLockKey'); state.flags.add('r30_rudder_key_in'); sfx.keyInsert();
        say(L('Seated Assembled Rudder Clutch Key in the central mahogany hub! Tap again to spin hard starboard.', '方向舵离合钥匙已插入舵轮轴心！再点一次打满右舵解锁尾舱门！'), true);
      } else if (state.selected === 'spokePin' || state.selected === 'gearCollar') {
        sfx.locked(); say(L('Incomplete rudder key! Tap 🔍 on Rudder Gear Collar in toolbox & thread the Brass Spoke Pin first.', '离合钥匙尚未拼装！先点道具栏「方向舵离合齿圈」🔍 穿入黄铜舵轮插销！'));
      } else {
        sfx.locked(); say(L('Mahogany rudder wheel hub requires the Assembled Rudder Clutch Key.', '舵轮中央离合锁孔需要拼装完整的「方向舵离合钥匙」。'));
      }
      return render();
    }
    if (act === 'r30_turnRudderWheel') return performPropTurn('r30_rkey_in', () => {
      state.flags.add('r30_rudder_turned'); sfx.unlock();
      say(L('Spun rudder wheel hard starboard — linkage cables retract the aft keel-corridor hatch dogs!', '打满右舵，机械连杆哗啦拉开了尾部龙骨走廊舱门门栓！'), true);
    });
    if (act === 'r30_readRudderClear') { say(L('Rudder wheel locked starboard — aft duralumin keel hatch is unlatched!', '方向舵已锁定右满舵——尾部硬铝舱门已解锁！')); return render(); }
    if (act === 'r30_tapLockedHatch') { sfx.locked(); say(L('Aft keel-corridor hatch dogs are engaged! Unlock & turn the mahogany rudder wheel clutch first.', '尾部龙骨舱门门栓紧扣！请先拼装并旋动方向舵离合钥匙。')); return render(); }
    if (act === 'r30_openHatch') { state.flags.add('r30_hatch_open'); sfx.doorOpen(); say(L('Swung open the duralumin keel catwalk hatch above the twilight Atlantic clouds — Room 30 escaped!', '推开硬铝龙骨走廊舱门步入暮色云海之上——第 30 室逃脱成功！'), true); markEscaped(); return render(); }

    // === ROOM 31 ===
    if (act === 'r31_inspectHoist') return openNote(['Hoisted ICS Signal Flags','悬旗信号旗组'],['BRIDGE RAIL · 4 PAIRS (#1 → #4)','舰桥旗绳 · 四组旗帜（1 → 4）'],['Four International Code of Signals flags flutter beside colored direction pennants:\n\n1. White / Red vertical halves  +  GREEN pennant\n2. White with Red diamond       +  RED pennant\n3. Yellow-Blue-Yellow stripes   +  GREEN pennant\n4. White with Blue square       +  RED pennant\n\nLook up each flag initial & pennant direction in the 1926 Admiralty Signal Book on the chart desk!','四面国际信号旗搭配绿/红方向三角旗迎风飘扬：\n\n1. 左白右红竖分旗 + 绿色三角旗\n2. 白底红菱形旗   + 红色三角旗\n3. 黄蓝黄横条旗   + 绿色三角旗\n4. 白底蓝方心旗   + 红色三角旗\n\n前往海图桌翻阅《1926 海军信号手册》破译四步车钟指令！']);
    if (act === 'r31_takeWingnut') { state.flags.add('r31_wingnut_taken'); addItem('brassWingnut'); return render(); }
    if (act === 'r31_openSignalBook') { state.overlay = 'r31SignalBook'; sfx.fabric(); return render(); }
    if (act === 'r31_openTelegraph') { state.overlay = 'r31Telegraph'; sfx.zoom(); return render(); }
    if (act === 'r31TelReset') { state.r31TelegraphSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r31Tel:')) {
      const cmd = act.slice(7);
      if (has('r31_telegraph_solved')) return render();
      state.r31TelegraphSeq.push(cmd); sfx.keybeep(state.r31TelegraphSeq.length + 2);
      if (state.r31TelegraphSeq.length === 4) {
        if (state.r31TelegraphSeq.join('|') === 'HALF AHEAD|FULL ASTERN|DEAD SLOW AHEAD|SLOW ASTERN') {
          state.flags.add('r31_telegraph_solved'); state.overlay = null; sfx.unlock();
          say(L('HALF AHEAD → FULL ASTERN → DEAD SLOW AHEAD → SLOW ASTERN acknowledged (wide view updated)! Telegraph pedestal pops open with Kelvin Soft-Iron Sphere!', '四步车令精准敲响，机舱绿灯回铃（全景同步更新）！底座弹出开尔文软铁校正球！'), true);
        } else {
          state.r31TelegraphSeq = []; sfx.locked();
          say(L('Engine room rejected order — telegraph reset! Pair each hoisted ICS flag initial with Green (Ahead) / Red (Astern).', '机舱拒绝指令，车钟复位！将四面旗帜首字母分别对应绿（AHEAD）与红（ASTERN）。'));
        }
      }
      return render();
    }
    if (act === 'r31_takeKelvinBall') { state.flags.add('r31_ball_taken'); addItem('softIronBall'); return render(); }
    if (act === 'r31_combineKelvin') {
      if (has('r31_kelvin_built')) { say(L('Mounted Kelvin Compensator is already assembled!', '开尔文磁差校正球组件已经拼装好了！')); return render(); }
      const ok = (state.selected === 'softIronBall' && state.inv.includes('brassWingnut')) || (state.selected === 'brassWingnut' && state.inv.includes('softIronBall'));
      if (ok) {
        removeItem('softIronBall'); removeItem('brassWingnut'); state.flags.add('r31_kelvin_built');
        if (!state.inv.includes('assembledKelvinBall')) state.inv.push('assembledKelvinBall');
        state.overlay = null; sfx.unlock();
        say(L('Fastened Brass Wingnut onto Kelvin Soft-Iron Sphere — Mounted Kelvin Compensator added to toolbox!', '黄铜蝶形螺母已旋紧在软铁球上——「磁差校正球组件」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Kelvin Iron Sphere & Binnacle Wingnut, hold one in toolbox, and tap above!', '请集齐「开尔文软铁校正球」与「黄铜罗经蝶形螺母」，选中其一再点击上方组装！'));
      }
      return render();
    }
    if (act === 'r31_mountKelvin') {
      if (state.selected === 'assembledKelvinBall') {
        removeItem('assembledKelvinBall'); state.flags.add('r31_kelvin_in'); sfx.keyInsert();
        say(L('Bolted Mounted Kelvin Compensator onto the empty starboard bracket! Tap again to swing open the brass binnacle hood.', '磁差校正球组件已装上右舷支架！再点一次掀开黄铜罗经罩。'), true);
      } else if (state.selected === 'softIronBall' || state.selected === 'brassWingnut') {
        sfx.locked(); say(L('Missing wingnut lock! Tap 🔍 on Kelvin Iron Sphere in toolbox and fasten the Brass Wingnut first.', '校正球尚未装配螺母！先点道具栏「开尔文软铁校正球」🔍 旋上黄铜蝶形螺母！'));
      } else {
        sfx.locked(); say(L('Starboard binnacle compensator arm is empty! Assemble and bolt the Mounted Kelvin Compensator first.', '罗经箱右舷校正臂空着！请先组装并装上「磁差校正球组件」。'));
      }
      return render();
    }
    if (act === 'r31_openBinnacleHood') return performPropTurn('r31_kelvin_in', () => {
      state.flags.add('r31_hood_open'); state.overlay = 'r31BinnacleDial'; sfx.unlock();
      say(L('Brass binnacle hood swung open — Deviation Card & 360° Pelorus Azimuth Ring exposed!', '黄铜罗经罩豁然掀开——露出自差修正表与 360° 方位环！'), true);
    });
    if (act === 'r31_openBinnacleDial') { state.overlay = 'r31BinnacleDial'; sfx.zoom(); return render(); }
    if (act.startsWith('r31Pel:')) {
      if (has('r31_pelorus_solved')) return render();
      state.r31PelorusDeg = ((state.r31PelorusDeg + Number(act.split(':')[1])) % 360 + 360) % 360;
      sfx.screw();
      if (state.r31PelorusDeg === 255) {
        state.flags.add('r31_pelorus_solved'); state.overlay = null; sfx.unlock();
        say(L('255° COMPASS HEADING LOCKED (247° + 14°W − 6°E)! Binnacle tray ejects the Bridge Wing Brass Key!', '罗经航向 255° 精准锁定（247°+14°W−6°E）！罗经底座弹出翼桥水密门黄铜钥匙！'), true);
      }
      return render();
    }
    if (act === 'r31_takeWingKey') { state.flags.add('r31_key_taken'); addItem('wingDoorKey'); return render(); }
    if (act === 'r31_insertDoorKey') {
      if (state.selected === 'wingDoorKey') {
        removeItem('wingDoorKey'); state.flags.add('r31_door_key_in'); sfx.keyInsert();
        say(L('Inserted Bridge Wing Brass Key into the teak watertight door! Tap again to turn & escape.', '翼桥水密门钥匙已插进锁孔！再点一次转动开门！'), true);
      } else {
        sfx.locked(); say(L('Teak watertight bridge wing door is dogged shut. Pick Bridge Wing Key from your toolbox first.', '柚木水密门锁死了，请先点右侧工具箱拿起「翼桥水密门钥匙」。'));
      }
      return render();
    }
    if (act === 'r31_turnDoorKey') return performPropTurn('r31_dkey_in', () => {
      state.flags.add('r31_door_open'); sfx.doorOpen();
      say(L('Swung open the watertight bridge door onto the misty North Atlantic deck — Room 31 escaped!', '推开舰桥水密门迎来北大西洋海风——第 31 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 32 ===
    if (act === 'r32_readSpliceGuide') return openNote(['45° Guillotine Splicing Guide','45° 斜切磁带接驳指南'],['STUDIO 32 · TAPE ARCHIVE NOTE','32 号播音室 · 磁带倒卷说明'],['Master reels archived TAIL-OUT (◄) wind backwards onto the supply hub so magnetic cue pulses read in reverse order.\n\nBefore bonding with conductive Aluminum Splicing Foil at 45°, always FLIP a tail-out acetate strip end-for-end into HEAD-IN (►) orientation!','以倒卷（◄ TAIL-OUT）方式存档的母带脉冲序列与播放方向完全相反。\n\n在用 45° 铝箔条粘接之前，必须先将倒卷醋酸断带首尾翻转成正向（► HEAD-IN），方可在录音机磁头上正确读出载频！']);
    if (act === 'r32_takeFoil') { state.flags.add('r32_foil_taken'); addItem('splicingFoil'); return render(); }
    if (act === 'r32_takeTornTape') { state.flags.add('r32_tape_taken'); addItem('tornTape'); return render(); }
    if (act === 'r32_flipTape') {
      state.r32TapeFlipped = true; sfx.fabric();
      say(L('Flipped tail-out acetate strip end-for-end into HEAD-IN orientation (9 · 8 · 5 ►)! Now hold Aluminum Splicing Foil and tap to bond!', '已将倒卷醋酸断带首尾翻转为正向（9 · 8 · 5 ►）！现可选中「铝箔磁带接驳条」点击粘合！'), true);
      return render();
    }
    if (act === 'r32_combineTape') {
      if (has('r32_tape_spliced')) { say(L('Master tape is already spliced head-in!', '母带已经正向接驳完毕！')); return render(); }
      if (!state.r32TapeFlipped) {
        sfx.locked(); say(L('Tape is still TAIL-OUT (◄ 5 · 8 · 9)! Flip the acetate strip end-for-end BEFORE bonding with Aluminum Foil.', '磁带仍处于倒卷状态（◄ 5 · 8 · 9）！请先点击上方按钮首尾翻转，再用铝箔条粘接！'));
        return render();
      }
      const ok = (state.selected === 'splicingFoil' && state.inv.includes('tornTape')) || (state.selected === 'tornTape' && state.inv.includes('splicingFoil'));
      if (ok) {
        removeItem('tornTape'); removeItem('splicingFoil'); state.flags.add('r32_tape_spliced');
        if (!state.inv.includes('splicedTape')) state.inv.push('splicedTape');
        state.overlay = null; sfx.unlock();
        say(L('Bonded 45° foil splice cleanly — Reversed & Spliced Master Tape added to toolbox!', '45° 铝箔接驳完成 —— 「翻转接驳后的母带」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Tail-Out Tape Strip & Aluminum Splicing Foil, hold one in toolbox, and tap above!', '请集齐「倒卷断裂醋酸磁带」与「铝箔磁带接驳条」，选中其一再点击上方粘接！'));
      }
      return render();
    }
    if (act === 'r32_threadTape') {
      if (state.selected === 'splicedTape') {
        removeItem('splicedTape'); state.flags.add('r32_tape_threaded'); sfx.keyInsert();
        say(L('Threaded Spliced Master Tape across magnetic playback heads & pinch roller! Tap again to press PLAY.', '正向母带已穿装过双盘录音机磁头与压带轮！再点一次按下播放键。'), true);
      } else if (state.selected === 'tornTape') {
        sfx.locked(); say(L('Snapped tail-out tape cannot thread! Tap 🔍 on Torn Tape, flip it head-in, and splice with Aluminum Foil first.', '断带无法穿机！先点道具栏「倒卷断裂醋酸磁带」🔍 翻转并用铝箔条接驳！'));
      } else {
        sfx.locked(); say(L('Chrome dual-reel recorder is empty. Splice & pick Spliced Master Tape first!', '双盘录音机空着，请先翻转接驳并拿起「翻转接驳后的母带」！'));
      }
      return render();
    }
    if (act === 'r32_playTape') return performPropTurn('r32_tape_in', () => {
      state.flags.add('r32_tape_played'); sfx.unlock();
      openNote(['Oscilloscope Playback Readout','双盘机示波器载频读数'],['MASTER TAPE · HEAD-IN CARRIER','正向母带 · 发射机主载波'],['The restored master tape glides smoothly past the playback head. Green phosphor oscilloscope locks onto the station carrier:\n\n  f_RF  =  985 kHz\n\nCheck the glowing vacuum-tube rack for the IF crystal & superheterodyne mixing equations!','修复后的正向母带平稳滑过磁头，绿色示波器清晰锁定电台主载波频率：\n\n  f_RF  =  985 kHz\n\n前往查看发光电子管架的晶振中频（IF）与超外差混频公式！']);
    });
    if (act === 'r32_readScope') return openNote(['Oscilloscope Playback Readout','双盘机示波器载频读数'],['MASTER TAPE · HEAD-IN CARRIER','正向母带 · 发射机主载波'],['Restored master tape playback locks green oscilloscope carrier at:\n\n  f_RF  =  985 kHz','正向母带在绿色示波器上锁定的主载波频率为：\n\n  f_RF  =  985 kHz']);
    if (act === 'r32_readTubeRack') return openNote(['Vacuum-Tube Rack & FCC Schematic','发光电子管架与超外差原理铭牌'],['QUARTZ CRYSTAL · HIGH-SIDE SUPERHET','石英中频晶振 · 高本振超外差'],['Mounted beside the glowing 6L6 vacuum tubes is a precision quartz crystal engraved:\n\n  IF  =  455 kHz\n\nRiveted FCC Receiver Equations:\n• Local Oscillator:  f_LO  =  f_RF  +  f_IF\n• Image Rejection:   f_IMG =  f_LO  +  f_IF\n\nDial RF, LO, and IMG on the Art-Deco console to zero-beat & extinguish ON-AIR!','发亮电子管旁装着一颗精密石英晶振，铭刻：\n\n  IF  =  455 kHz\n\n铆接超外差接收机方程：\n• 本振频率：f_LO  =  f_RF  +  f_IF\n• 镜像抑制：f_IMG =  f_LO  +  f_IF\n\n在播控台调准 RF、LO、IMG 三频即可零拍熄灭 ON-AIR 红灯！']);
    if (act === 'r32_openConsole') { state.overlay = 'r32SuperhetConsole'; sfx.zoom(); return render(); }
    if (act.startsWith('r32Tune:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r32_off_air')) return render();
      state.r32TuneFreqs[i] = Math.max(500, Math.min(2100, state.r32TuneFreqs[i] + d));
      sfx.keybeep(i + 2);
      if (state.r32TuneFreqs[0] === 985 && state.r32TuneFreqs[1] === 1440 && state.r32TuneFreqs[2] === 1895) {
        state.flags.add('r32_off_air'); state.overlay = null; sfx.unlock();
        say(L('985 / 1440 / 1895 kHz ZERO-BEAT! Crimson ON-AIR sign extinguishes (wide view updated) & relay drawer pops out the Interlock Plug!', '985 / 1440 / 1895 kHz 精准零拍！ON-AIR 红灯熄灭（全景同步更新），继电器抽屉弹出胶木联锁安全插头！'), true);
      }
      return render();
    }
    if (act === 'r32_takePlug') { state.flags.add('r32_plug_taken'); addItem('interlockPlug'); return render(); }
    if (act === 'r32_insertPlug') {
      if (state.selected === 'interlockPlug') {
        removeItem('interlockPlug'); state.flags.add('r32_plug_in'); sfx.keyInsert();
        say(L('Inserted Bakelite ON-AIR Interlock Plug into the acoustic door jack! Tap again to twist 90° clockwise.', '胶木联锁安全插头已插入隔音门插座！再点一次右旋 90° 断磁开门！'), true);
      } else {
        sfx.locked(); say(L('Electromagnetic booth door seal requires the Bakelite ON-AIR Interlock Plug.', '隔音播控门电磁锁需要「胶木联锁安全插头」，请先熄灭 ON-AIR 并取出插头。'));
      }
      return render();
    }
    if (act === 'r32_twistPlug') return performPropTurn('r32_plug_in', () => {
      state.flags.add('r32_door_open'); sfx.doorOpen();
      say(L('Twisted interlock plug 90° — heavy Art-Deco acoustic door swings open onto the broadcasting corridor — Room 32 escaped!', '右旋 90° 解除电磁锁，厚重装饰艺术隔音门应声开启——第 32 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 33 ===
    if (act === 'r33_readTimetable') return openNote(['Central Junction Dispatch Timetable','中央枢纽站发车时刻表'],['SUBWAY TOWER 33 · HEADWAY SCHEDULE','33 号地铁联锁塔 · 三线发车周期'],['All three lines depart Central Junction together at 06:00:\n\n• Red Line:   every 14 minutes\n• Blue Line:  every 21 minutes\n• Amber Line: every 18 minutes\n\nBrass rule stamped above Relay Flip-Clock:\n"MAINTENANCE LOCKOUT PERMITTED 15 MIN AFTER FIRST TRIPLE-LINE CONVERGENCE"','三条地铁线于 06:00 同时自中央枢纽站发车：\n\n• 红线：每 14 分钟一班\n• 蓝线：每 21 分钟一班\n• 琥珀线：每 18 分钟一班\n\n继电器柜翻页钟上方铜牌规定：\n「须在三线首次同时交汇后顺延 15 分钟安全缓冲方可开启检修锁。」']);
    if (act === 'r33_takeGrip') { state.flags.add('r33_grip_taken'); addItem('deadmanGrip'); return render(); }
    if (act === 'r33_openRelayKeypad') return openKeypad('r33_relay', '0821', 4, ['Relay Cabinet Flip-Clock Lock','继电器柜四位检修时间锁'], ['Enter 24h maintenance lockout time (HHMM): 06:00 + LCM(14,21,18) + 15 min buffer.','输入 24 小时制检修时间（HHMM）：06:00 + 三线最小公倍数 + 15 分钟缓冲。'], ['H','H','M','M']);
    if (act === 'r33_readFaultDiagram') return openNote(['600V Third-Rail Fault Diagram','600V 第三轨短路故障图'],['RELAY CABINET · ENERGIZED HAZARDS','继电器柜内部 · 带电故障区段'],['Red-ink emergency bulletin pinned inside the unlocked relay cabinet:\n\n⚡ ENERGIZED 600V SHORT-CIRCUITS:\n• Crossover C1 (South → Center via L2 Reverse)\n• North Rail N4 (Center → North via L4 Reverse)\n\nCross-reference with the Mimic Board occupancy lamps (N2, S4, East Bumper) to route L1–L5 cleanly!','继电器柜内红笔标注的紧急高压故障区段：\n\n⚡ 600V 第三轨带电短路禁行区：\n• 渡线 C1（L2 反位通往中轨）\n• 北轨 N4（L4 反位通往北轨）\n\n结合模拟屏红灯占线区（N2、S4、东端车挡），为 L1–L5 规划唯一安全路径！']);
    if (act === 'r33_openMimic') { state.overlay = 'r33MimicBoard'; sfx.zoom(); return render(); }
    if (act === 'r33_openLeverFrame') { state.overlay = 'r33LeverFrame'; sfx.zoom(); return render(); }
    if (act.startsWith('r33Lev:')) {
      const i = Number(act.split(':')[1]);
      if (has('r33_route_cleared')) return render();
      state.r33Levers[i] = !state.r33Levers[i]; sfx.screw();
      return render();
    }
    if (act === 'r33_pullMasterBar') {
      if (has('r33_route_cleared')) return render();
      const [l1, l2, l3, l4, l5] = state.r33Levers;
      if (l1 && !l2 && l3 && !l4 && l5) {
        state.flags.add('r33_route_cleared'); state.overlay = null; sfx.unlock();
        say(L('R · N · R · N · R route verified! Continuous emerald lights span the mimic board (wide view updated) & key trap ejects Deadman Key Shank!', 'R · N · R · N · R 唯一安全进路确认！轨道模拟屏全绿（全景同步更新），联锁盒弹出精钢制动钥匙杆！'), true);
      } else {
        sfx.locked();
        say(L('Interlocking tripped — route collides with an occupied track or 600V short! Check Mimic Board & Relay Cabinet faults.', '联锁跳闸——路径撞上了红灯占线或 600V 短路区！核对模拟屏与继电器柜故障图。'));
      }
      return render();
    }
    if (act === 'r33_takeShank') { state.flags.add('r33_shank_taken'); addItem('deadmanShank'); return render(); }
    if (act === 'r33_combineDeadman') {
      if (has('r33_deadman_built')) { say(L('Deadman Brake Master Key is already assembled!', '司机制动总钥匙已经组装好了！')); return render(); }
      const ok = (state.selected === 'deadmanShank' && state.inv.includes('deadmanGrip')) || (state.selected === 'deadmanGrip' && state.inv.includes('deadmanShank'));
      if (ok) {
        removeItem('deadmanShank'); removeItem('deadmanGrip'); state.flags.add('r33_deadman_built');
        if (!state.inv.includes('deadmanBrakeKey')) state.inv.push('deadmanBrakeKey');
        state.overlay = null; sfx.unlock();
        say(L('Twist-locked Bakelite T-Grip onto Steel Shank — Deadman Brake Master Key added to toolbox!', '胶木 T 形握柄与精钢钥匙杆旋锁完成——「司机制动总钥匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Deadman Key Shank & Deadman T-Grip, hold one in toolbox, and tap above!', '请集齐「精钢制动钥匙杆」与「胶木司机制动握柄」，选中其一再点击上方组装！'));
      }
      return render();
    }
    if (act === 'r33_insertDoorKey') {
      if (state.selected === 'deadmanBrakeKey') {
        removeItem('deadmanBrakeKey'); state.flags.add('r33_door_key_in'); sfx.keyInsert();
        say(L('Inserted Deadman Brake Master Key into the spring-loaded steel door cylinder! Tap again to depress & turn.', '司机制动总钥匙已插进弹簧钢门锁芯！再点一次按压旋开！'), true);
      } else if (state.selected === 'deadmanShank' || state.selected === 'deadmanGrip') {
        sfx.locked(); say(L('Cannot turn spring plunger without assembled T-Grip! Tap 🔍 on Deadman Key Shank in toolbox first.', '缺少握柄无法下压弹簧锁芯！先点道具栏「精钢制动钥匙杆」🔍 旋上胶木握柄！'));
      } else {
        sfx.locked(); say(L('Riveted steel tower exit requires the Deadman Brake Master Key.', '铆接信号塔钢门需要组装完整的「司机制动总钥匙」。'));
      }
      return render();
    }
    if (act === 'r33_turnDoorKey') return performPropTurn('r33_dkey_in', () => {
      state.flags.add('r33_door_open'); sfx.doorOpen();
      say(L('Depressed deadman plunger & swung open the steel signal-tower door onto the tiled subway platform — Room 33 escaped!', '按压旋开铆接钢门步出釉面砖地铁站台——第 33 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 34 ===
    if (act === 'r34_readFlowchart') return openNote(['Bronze Hydraulic Balancing Plaque','青铜水轮机流量守恒铭牌'],['DAM GALLERY 34 · FRANCIS TURBINE','34 号水电站 · 三支压力钢管方程'],['Engraved on the poured-concrete turbine pedestal:\n\n1. Total Tailrace Capacity:   P1 + P2 + P3 = 110 m³/s\n2. Cavitation Balance:        P1 − P2      =  15 m³/s\n3. Surge Bypass Limit:        P2 + 2·P3    = 100 m³/s\n\nSolve uniquely for intake handwheels P1, P2, and P3 (stepped in 5 m³/s) to spin up Generator #3!','水轮机基座青铜铭牌刻着三组水力平衡方程：\n\n1. 尾水总流量：  P1 + P2 + P3 = 110 m³/s\n2. 气蚀压差平衡：P1 − P2      =  15 m³/s\n3. 调压井溢流限：P2 + 2·P3    = 100 m³/s\n\n联立解出 P1、P2、P3 并在手轮盘调准，即可启动 3 号机组通电！']);
    if (act === 'r34_openPenstocks') { state.overlay = 'r34PenstockValves'; sfx.zoom(); return render(); }
    if (act.startsWith('r34Pen:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r34_penstocks_solved')) return render();
      state.r34Penstocks[i] = Math.max(5, Math.min(80, state.r34Penstocks[i] + d));
      sfx.screw();
      const [p1, p2, p3] = state.r34Penstocks;
      if (p1 === 45 && p2 === 30 && p3 === 35) {
        state.flags.add('r34_penstocks_solved'); state.overlay = null; sfx.unlock();
        say(L('45 / 30 / 35 m³/s BALANCED! Francis turbine roars to life, hall bus lights blaze (wide view updated), & Copper Bus Fuse pops out!', '45 / 30 / 35 m³/s 精准配平！混流式水轮机轰鸣启动，大厅灯光大亮（全景已更新），油柜弹出重型紫铜母线熔丝！'), true);
      }
      return render();
    }
    if (act === 'r34_takeFuse') { state.flags.add('r34_fuse_taken'); addItem('busFuse'); return render(); }
    if (act === 'r34_tapDarkSynchro') { sfx.locked(); say(L('Westinghouse synchroscope is dark & unpowered! Balance the 3 penstock intake handwheels first.', '西屋同期表尚未通电！请先解开三支压力水闸流量方程启动水轮机。')); return render(); }
    if (act === 'r34_openSynchro') { state.overlay = 'r34Synchroscope'; sfx.zoom(); return render(); }
    if (act.startsWith('r34Sync:')) {
      if (has('r34_synchro_solved')) return render();
      state.r34SynchroDeg = Math.max(300, Math.min(360, state.r34SynchroDeg + Number(act.split(':')[1])));
      sfx.keybeep(Math.abs(state.r34SynchroDeg) % 8);
      if (state.r34SynchroDeg === 342) {
        state.flags.add('r34_synchro_solved'); state.overlay = null; sfx.unlock();
        say(L('342° ADVANCE-TRIP VERIFIED (360° − 0.25×360×0.20 = 342°)! Synch solenoid unlatches the Insulated Breaker Lever!', '342° 提前角校准成功（360° − 18° = 342°）！同期表下方弹出绝缘断路器操作柄！'), true);
      }
      return render();
    }
    if (act === 'r34_takeBreakerHandle') { state.flags.add('r34_handle_taken'); addItem('breakerHandle'); return render(); }
    if (act === 'r34_combineBreaker') {
      if (has('r34_breaker_built')) { say(L('Fused High-Voltage Breaker Arm is already assembled!', '装入熔丝的高压断路器拉杆已经组装完毕！')); return render(); }
      const ok = (state.selected === 'breakerHandle' && state.inv.includes('busFuse')) || (state.selected === 'busFuse' && state.inv.includes('breakerHandle'));
      if (ok) {
        removeItem('breakerHandle'); removeItem('busFuse'); state.flags.add('r34_breaker_built');
        if (!state.inv.includes('fusedBreakerArm')) state.inv.push('fusedBreakerArm');
        state.overlay = null; sfx.unlock();
        say(L('Snapped Copper Bus Fuse firmly into Insulated Breaker Lever — Fused Breaker Arm added to toolbox!', '重型紫铜母线熔丝稳稳卡入绝缘操作柄——「装熔丝断路器拉杆」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Insulated Breaker Lever & Copper Bus Fuse, hold one in toolbox, and tap above!', '请集齐「绝缘断路器操作柄」与「重型紫铜母线熔丝」，选中其一再点击上方组装！'));
      }
      return render();
    }
    if (act === 'r34_seatBreaker') {
      if (state.selected === 'fusedBreakerArm') {
        removeItem('fusedBreakerArm'); state.flags.add('r34_breaker_in'); sfx.keyInsert();
        say(L('Seated Fused High-Voltage Breaker Arm downward in the open slate knife-switch jaws! Tap again to throw UP to SYNCH-CLOSED.', '装熔丝高压断路器拉杆已卡入刀闸下端！再点一次向上推合闸并网！'), true);
      } else if (state.selected === 'breakerHandle' || state.selected === 'busFuse') {
        sfx.locked(); say(L('Missing bus fuse in lever jaws! Tap 🔍 on Insulated Breaker Lever in toolbox and snap in the Copper Bus Fuse first.', '断路器操作柄未装熔丝！先点道具栏「绝缘断路器操作柄」🔍 卡入紫铜熔丝！'));
      } else {
        sfx.locked(); say(L('Open oil-breaker knife switch requires the Fused High-Voltage Breaker Arm.', '高压石板刀闸缺少完整组装的「装熔丝断路器拉杆」。'));
      }
      return render();
    }
    if (act === 'r34_throwBreaker') return performPropTurn('r34_breaker_in', () => {
      state.flags.add('r34_breaker_closed'); sfx.unlock();
      say(L('Threw Fused Breaker Arm UP to SYNCH-CLOSED — grid tie locked in phase & steel dam gallery door unbolted!', '拉杆合闸并网成功——电力相位同步锁入，水电站大门磁锁已解除！'), true);
    });
    if (act === 'r34_readGridOnline') { say(L('Generator #3 tied cleanly to Grid Bus — steel dam gallery door is unlocked!', '3 号水轮机组已并网发电——右侧大坝长廊钢门已解锁！')); return render(); }
    if (act === 'r34_tapLockedDoor') { sfx.locked(); say(L('Magnetic gallery door interlock stays locked until Generator #3 closes its fused oil-breaker onto the grid!', '机组尚未合闸并网，水电站大门电磁锁紧闭！先完成并网合闸。')); return render(); }
    if (act === 'r34_openGalleryDoor') { state.flags.add('r34_door_open'); sfx.doorOpen(); say(L('Swung open the monumental concrete dam gallery door onto the sunlit spillway — Room 34 escaped!', '推开宏伟水电站钢门踏上阳光灿烂的大坝溢洪道——第 34 室逃脱成功！'), true); markEscaped(); return render(); }

    // === ROOM 35 ===
    if (act === 'r35_readFocalGauge') return openNote(['Brass Fresnel Focal Gauge','黄铜菲涅尔焦距标尺'],['LANTERN CROWN 35 · THIN-LENS LAW','35 号古灯塔 · 薄透镜成像定律'],['Engraved along the oil bench caliper bar:\n\n• Primary Bullseye Focal Length:  f = 12 cm\n• Fixed Argand Burner Distance:   u = 20 cm\n• Thin-Lens Focusing Equation:    1/u + 1/v = 1/f\n\nSolve for focusing mirror rail position v (cm), and consult the Almanac Desk for the Crown Flint prism TIR angle!','灯油工作台黄铜焦距尺铭刻：\n\n• 主牛眼透镜焦距：f = 12 cm\n• 阿甘德灯座物距：u = 20 cm\n• 薄透镜成像公式：1/u + 1/v = 1/f\n\n解出聚焦镜导轨刻度 v（cm），再到历书桌查阅冕牌火石玻璃全反射临界角！']);
    if (act === 'r35_takeWick') { state.flags.add('r35_wick_taken'); addItem('wickCartridge'); return render(); }
    if (act === 'r35_openFlashList') { state.overlay = 'r35FlashList'; sfx.fabric(); return render(); }
    if (act === 'r35_takeChimney') { state.flags.add('r35_chimney_taken'); addItem('brassChimney'); return render(); }
    if (act === 'r35_combineArgand') {
      if (has('r35_argand_built')) { say(L('Assembled Argand Burner is already ready!', '阿甘德油灯头已经拼装好了！')); return render(); }
      const ok = (state.selected === 'brassChimney' && state.inv.includes('wickCartridge')) || (state.selected === 'wickCartridge' && state.inv.includes('brassChimney'));
      if (ok) {
        removeItem('brassChimney'); removeItem('wickCartridge'); state.flags.add('r35_argand_built');
        if (!state.inv.includes('argandBurner')) state.inv.push('argandBurner');
        state.overlay = null; sfx.unlock();
        say(L('Bayonet-locked Cotton Wick Cartridge into Fluted Brass Chimney — Assembled Argand Burner added to toolbox!', '煤油棉芯灯筒已卡锁入黄铜灯罩——「组装阿甘德灯头」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Brass Lamp Chimney & Cotton Wick Cartridge, hold one in toolbox, and tap above!', '请集齐「棱纹黄铜灯罩筒」与「煤油棉芯灯筒」，选中其一再点击上方拼装！'));
      }
      return render();
    }
    if (act === 'r35_seatBurner') {
      if (state.selected === 'argandBurner') {
        removeItem('argandBurner'); state.flags.add('r35_burner_in'); sfx.keyInsert();
        say(L('Seated & lit Assembled Argand Burner in the central Fresnel cradle! Tap again to align rail v & TIR prisms.', '组装阿甘德灯头已坐入菲涅尔透镜焦座点亮！再点一次校准聚焦导轨与全反射棱镜。'), true);
      } else if (state.selected === 'wickCartridge' || state.selected === 'brassChimney') {
        sfx.locked(); say(L('Incomplete burner! Tap 🔍 on Brass Lamp Chimney in toolbox and lock in the Cotton Wick Cartridge first.', '油灯头尚未组装！先点道具栏「棱纹黄铜灯罩筒」🔍 旋入煤油棉芯灯筒！'));
      } else {
        sfx.locked(); say(L('First-order Fresnel lens cradle is empty! Assemble and seat the Argand Burner first.', '中央一等菲涅尔透镜焦座空着！请先组装并放入「组装阿甘德灯头」。'));
      }
      return render();
    }
    if (act === 'r35_openFresnelFromProp') return performPropTurn('r35_burner_in', () => { state.overlay = 'r35FresnelOptics'; sfx.zoom(); say(L('Argand flame flickers inside crystal rings! Dial focusing rail v & catadioptric prisms θ_c to collimate.', '阿甘德灯焰在水晶环中燃起！校准镜轨 v 与全反射棱镜临界角 θ_c 聚束。')); });
    if (act === 'r35_openFresnel') { state.overlay = 'r35FresnelOptics'; sfx.zoom(); return render(); }
    if (act.startsWith('r35Rail:')) {
      if (has('r35_fresnel_lit')) return render();
      state.r35RailCm = Math.max(10, Math.min(44, state.r35RailCm + Number(act.split(':')[1])));
      sfx.screw(); return render();
    }
    if (act.startsWith('r35Prism:')) {
      if (has('r35_fresnel_lit')) return render();
      state.r35PrismDeg = Math.max(20, Math.min(60, state.r35PrismDeg + Number(act.split(':')[1])));
      sfx.keybeep(state.r35PrismDeg % 8); return render();
    }
    if (act === 'r35_alignFresnel') {
      if (has('r35_fresnel_lit')) return render();
      if (has('r35_burner_in') && state.r35RailCm === 30 && state.r35PrismDeg === 42) {
        state.flags.add('r35_fresnel_lit'); state.overlay = 'r35FlashList'; sfx.unlock();
        say(L('v = 30 cm & θ_c = 42° COLLIMATED! Blazing golden Fresnel beam sweeps the lantern room (wide view updated) — time N·E·S·W flashes!', 'v = 30 cm 与 θ_c = 42° 完美准直！炽亮金色灯塔光束划破暗夜（全景同步更新）——核对四方位明暗周期！'), true);
      } else {
        sfx.locked();
        say(L('Beam scatters! Check thin-lens 1/20 + 1/v = 1/12 and Snell critical angle arcsin(1/1.50) rounded to nearest degree.', '光束发散未准直！核对薄透镜方程 1/20 + 1/v = 1/12 与斯涅耳临界角 arcsin(1/1.50) 取整。'));
      }
      return render();
    }
    if (act === 'r35_openClockworkKeypad') return openKeypad('r35_clockwork', '7492', 4, ['Clockwork Weight-Box Lock','发条重锤箱四方位密码锁'], ['Decode rotating Fresnel compass flashes (N · E · S · W) against the 1889 Trinity House Light List.','对照 1889 灯光特征表破译 N · E · S · W 四方位闪光周期对应数字。'], ['N','E','S','W']);
    if (act === 'r35_takeSpoke') { state.flags.add('r35_spoke_taken'); addItem('doggingSpoke'); return render(); }
    if (act === 'r35_insertSpoke') {
      if (state.selected === 'doggingSpoke') {
        removeItem('doggingSpoke'); state.flags.add('r35_spoke_in'); sfx.keyInsert();
        say(L('Inserted Cast-Iron Storm-Hatch Spoke into the bronze wheel boss! Tap again to spin open.', '铸铁风暴舱盖扳杆已插入青铜轮毂！再点一次逆时针旋开！'), true);
      } else {
        sfx.locked(); say(L('Rusted bronze floor storm hatch needs leverage! Unlock the clockwork weight-box for the Storm-Hatch Spoke.', '地板青铜风暴舱盖锈紧拧不动！先解锁发条重锤箱取出「铸铁风暴舱盖扳杆」。'));
      }
      return render();
    }
    if (act === 'r35_spinHatchWheel') return performPropTurn('r35_spoke_in', () => {
      state.flags.add('r35_hatch_open'); sfx.doorOpen();
      say(L('Spun dogging wheel counterclockwise & lifted the bronze storm hatch onto the spiral stone lighthouse stairs — Room 35 escaped!', '逆时针旋退六道舱栓掀开青铜风暴盖，步下旋转石梯——第 35 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 36 ===
    if (act === 'r36_takeBlade') { state.flags.add('r36_blade_taken'); addItem('magnetoBlade'); return render(); }
    if (act === 'r36_readCartNote') { say(L('Mechanic cart is empty — you already took the Brass Magneto Key Blade.', '机务工具车已空，你已经拿走了黄铜磁电机钥匙杆。')); return render(); }
    if (act === 'r36_openFuelCrossfeed') { state.overlay = 'r36FuelCrossfeed'; sfx.zoom(); return render(); }
    if (act.startsWith('r36Fuel:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r36_fuel_balanced')) return render();
      state.r36Crossfeed[i] = Math.max(0, Math.min(120, state.r36Crossfeed[i] + d));
      sfx.screw(); return render();
    }
    if (act === 'r36_pullBoost') {
      if (has('r36_fuel_balanced')) return render();
      const [a, b, c] = state.r36Crossfeed;
      if (a === 60 && b === 30 && c === 60) {
        state.flags.add('r36_fuel_balanced'); state.overlay = null; sfx.unlock();
        say(L('60 / 30 / 60 gal EQUALIZED (120 gal × 4 tanks)! Emerald phosphor avionics power up (wide view updated) & map flap pops out Steel Ignition Bow!', '60 / 30 / 60 加仑完美配平（四箱各 120 加仑）！翠绿荧光航电全亮（全景已更新），图袋弹出冲压钢点火钥匙柄！'), true);
      } else {
        sfx.locked();
        say(L('Wing tank imbalance persists! Equalize all 4 tanks (180+90+150+60 = 480 gal) to 120 gal each before boosting.', '四翼油箱仍未配平！将总油量 480 加仑通过单向输油阀均分至每箱 120 加仑后再拉增压开关。'));
      }
      return render();
    }
    if (act === 'r36_takeBow') { state.flags.add('r36_bow_taken'); addItem('magnetoBow'); return render(); }
    if (act === 'r36_readKneeboard') return openNote(["Pilot's Recon Kneeboard",'飞行员高空侦察膝板'],['20,000 FT VECTOR DISPATCH & CHECKLIST','两万英尺航向解算与试车单'],['RECON NAVIGATION DISPATCH:\n• Desired True Course (TC): 090° (Due East)\n• True Airspeed (TAS):      120 kt\n• Wind from 360° (North):    60 kt\n• Sectional Variation:       12° E  (East is Least — Subtract)\n• Crab Angle WCA = arcsin(V_wind / TAS)\n\nMAGNETO DROP CHECKLIST:\nPRIME BOTH → CHECK L → CHECK R → RESTORE BOTH → ENGAGE START','高空侦察航迹简报：\n• 目标真航迹（TC）：090°（正东）\n• 真空速（TAS）：   120 节\n• 北风风向 360°：   60 节（向南吹偏）\n• 磁差（VAR）：     12° E（东减西加）\n• 偏流修正角 WCA = arcsin(风速 ÷ 空速)\n\n双磁电机试车规程：\nBOTH → L → R → BOTH → START']);
    if (act === 'r36_combineMagneto') {
      if (has('r36_mag_forged')) { say(L('Aircraft Magneto Ignition Key is already riveted!', '航空磁电机点火钥匙已经铆装完毕！')); return render(); }
      const ok = (state.selected === 'magnetoBlade' && state.inv.includes('magnetoBow')) || (state.selected === 'magnetoBow' && state.inv.includes('magnetoBlade'));
      if (ok) {
        removeItem('magnetoBlade'); removeItem('magnetoBow'); state.flags.add('r36_mag_forged');
        if (!state.inv.includes('magnetoKey')) state.inv.push('magnetoKey');
        state.overlay = null; sfx.unlock();
        say(L('Riveted Steel Ignition Bow onto Brass Magneto Blade — Aircraft Magneto Ignition Key added to toolbox!', '冲压钢钥匙柄与黄铜齿杆铆合完毕——「航空磁电机点火钥匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Magneto Key Blade & Steel Ignition Bow, hold one in toolbox, and tap above!', '请集齐「黄铜磁电机钥匙杆」与「冲压钢点火钥匙柄」，选中其一再点击上方铆装！'));
      }
      return render();
    }
    if (act === 'r36_tapDarkDash') { sfx.locked(); say(L('Cockpit avionics are dead under wing fuel imbalance! Equalize all 4 fuel tanks on the crossfeed manifold first.', '油箱失衡导致驾驶舱断电！请先在输油阀板配平四翼油箱。')); return render(); }
    if (act === 'r36_openCockpitDash') { state.overlay = 'r36CockpitDash'; sfx.zoom(); return render(); }
    if (act.startsWith('r36Gyro:')) {
      if (has('r36_engine_started')) return render();
      state.r36GyroDeg = ((state.r36GyroDeg + Number(act.split(':')[1])) % 360 + 360) % 360;
      sfx.screw();
      if (state.r36GyroDeg === 48) {
        sfx.unlock();
        say(L('048° MAGNETIC HEADING LOCKED (090° − 30° WCA − 12° E)! Brass magneto shield flips open — insert Aircraft Magneto Key!', '磁航向 048° 精准锁定（090°−30°−12°E）！黄铜磁电机护盖弹开——插入航空磁电机点火钥匙！'), true);
      }
      return render();
    }
    if (act === 'r36_insertMagKey') {
      if (state.r36GyroDeg !== 48) { sfx.locked(); say(L('Magneto key shield is locked until Directional Gyro is set to target magnetic heading!', '航向陀螺未校准前磁电机护盖紧锁！')); return render(); }
      if (state.selected === 'magnetoKey') {
        removeItem('magnetoKey'); state.flags.add('r36_magkey_in'); sfx.keyInsert();
        say(L('Seated Aircraft Magneto Ignition Key at OFF! Cycle BOTH → L → R → BOTH → START to fire engines!', '航空磁电机点火钥匙已插至 OFF 位！按试车规程依次旋转 BOTH → L → R → BOTH → START！'), true);
      } else if (state.selected === 'magnetoBlade' || state.selected === 'magnetoBow') {
        sfx.locked(); say(L('Incomplete magneto key! Tap 🔍 on Magneto Key Blade in toolbox and rivet the Steel Ignition Bow first.', '磁电机钥匙尚未铆装！先点道具栏「黄铜磁电机钥匙杆」🔍 装上冲压钢钥匙柄！'));
      } else {
        sfx.locked(); say(L('Pick Aircraft Magneto Key from your right toolbox first to insert into the ignition switch!', '请先在右侧工具箱选中「航空磁电机点火钥匙」再插入点火开关！'));
      }
      return render();
    }
    if (act === 'r36_engageDashFromProp') return performPropTurn('r36_mkey_in', () => { state.overlay = 'r36CockpitDash'; sfx.zoom(); say(L('Magneto key seated — execute the 5-step kneeboard run-up sequence!', '点火钥匙就绪——按膝板试车规程操作五档磁电机开关！')); });
    if (act === 'r36MagReset') { state.r36MagSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r36Mag:')) {
      const pos = act.split(':')[1];
      if (has('r36_engine_started')) return render();
      if (state.r36GyroDeg !== 48 || !has('r36_magkey_in')) { sfx.locked(); say(L('Set Gyro to 048° and insert the Magneto Key first!', '请先将陀螺调至 048° 并插入磁电机钥匙！')); return render(); }
      state.r36MagSeq.push(pos); sfx.keybeep(state.r36MagSeq.length + 1);
      if (state.r36MagSeq.length === 5) {
        if (state.r36MagSeq.join(',') === 'BOTH,L,R,BOTH,START') {
          state.flags.add('r36_engine_started'); state.overlay = null; sfx.unlock();
          say(L('BOTH → L → R → BOTH → START! Twin radial engines roar & pneumatic canopy accumulator pressurizes — release the canopy!', 'BOTH → L → R → BOTH → START 完美试车！双发星形引擎轰鸣，座舱盖气动释放器已充压！'), true);
        } else {
          state.r36MagSeq = []; sfx.locked();
          say(L('Magneto run-up aborted — sequence reset! Follow the kneeboard placard: BOTH → L → R → BOTH → START.', '试车序列错误已复位！核对膝板五步试车规程。'));
        }
      }
      return render();
    }
    if (act === 'r36_tapLockedCanopy') { sfx.locked(); say(L('Sliding greenhouse canopy is pneumatically locked! Complete the fuel crossfeed, gyro heading, & magneto run-up first.', '滑动座舱盖气动锁死！请先配平油箱、校准磁航向并完成双磁电机试车。')); return render(); }
    if (act === 'r36_pullCanopyRelease') { state.flags.add('r36_canopy_unlatched'); sfx.keyInsert(); say(L('Pulled the red pneumatic emergency canopy release handle! Tap again to roll the greenhouse canopy aft.', '已拉下红色气动应急释放手柄！再点一次向后滑开座舱盖！'), true); return render(); }
    if (act === 'r36_rollCanopyAft') { state.flags.add('r36_canopy_open'); sfx.doorOpen(); say(L('Rolled the aluminum greenhouse canopy fully aft onto the sunlit 1944 hangar floor — Room 36 escaped!', '玻璃座舱盖轰然向后滑开，跃下阳光洒落的 1944 机库——第 36 室逃脱成功！'), true); markEscaped(); return render(); }

    // === ROOM 37 ===
    if (act === 'r37_takeCrucible') { state.flags.add('r37_crucible_taken'); addItem('emptyCrucible'); return render(); }
    if (act === 'r37_openSmeltingChart') { state.overlay = 'r37SmeltingChart'; sfx.fabric(); return render(); }
    if (act === 'r37_takeCopperIngot') { state.flags.add('r37_copper_taken'); addItem('copperIngot'); return render(); }
    if (act.startsWith('r37PickIngot:')) {
      const ig = act.split(':')[1];
      if (ig === 'C') {
        if (!has('r37_copper_taken')) { state.flags.add('r37_copper_taken'); addItem('copperIngot'); }
        state.overlay = null;
        say(L('Selected Ingot C (8.90 g/cm³ Copper, melts 1085°C — hard >900°C yet melts under 1150°C)! Load it into the Graphite Crucible.', '选定 C 号红铜锭（密度 8.90，熔点 1085°C——既满足 >900°C 硬度又低于 1150°C 炉温）！装入石墨坩埚熔炼！'), true);
      } else if (ig === 'B') {
        sfx.locked(); say(L('Ingot B is Iron (7.90 g/cm³, melts 1538°C) — even the 1150°C cupola blast cannot melt it!', 'B 号锭为铁（7.90 g/cm³，熔点 1538°C）——1150°C 鼓风炉根本熔化不了！'));
      } else {
        sfx.locked(); say(L(`Ingot ${ig} (${ig==='A'?'Tin 232°C':'Lead 327°C'}) is far too soft — mold placard requires metal melting > 900°C!`, `${ig} 号锭（${ig==='A'?'锡 232°C':'铅 327°C'}）质地太软——铸箱铭牌要求硬度熔点 > 900°C！`));
      }
      return render();
    }
    if (act === 'r37_openDamperRack') { state.overlay = 'r37DamperRack'; sfx.zoom(); return render(); }
    if (act === 'r37DamperReset') { state.r37DamperSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r37Damper:')) {
      const ig = act.split(':')[1];
      if (has('r37_blast_lit') || state.r37DamperSeq.includes(ig)) return render();
      state.r37DamperSeq.push(ig); sfx.screw();
      if (state.r37DamperSeq.length === 4) {
        if (state.r37DamperSeq.join(',') === 'A,B,C,D') {
          state.flags.add('r37_blast_lit'); state.overlay = null; sfx.unlock();
          say(L('A (7.3) → B (7.9) → C (8.9) → D (11.3) balanced! Blast damper chain rises — cupola surges to 1150°C (wide view updated)!', 'A(7.3) → B(7.9) → C(8.9) → D(11.3) 密度排序正确！鼓风炉链条拉起，炉膛飙升至 1150°C（全景已更新）！'), true);
        } else {
          state.r37DamperSeq = []; sfx.locked();
          say(L('Counterweight rack tripped — reset! Don\'t sort by dry mass alone; compute Archimedes density ρ = m ÷ V!', '配重架失衡复位！切勿按干重排序，请用阿基米德排水密度 ρ = m ÷ V 从小到大挂装！'));
        }
      }
      return render();
    }
    if (act === 'r37_combineCrucible') {
      if (has('r37_crucible_loaded')) { say(L('Graphite Crucible is already loaded with Ingot C!', '石墨坩埚已经装好 C 号红铜锭了！')); return render(); }
      const ok = (state.selected === 'emptyCrucible' && state.inv.includes('copperIngot')) || (state.selected === 'copperIngot' && state.inv.includes('emptyCrucible'));
      if (ok) {
        removeItem('emptyCrucible'); removeItem('copperIngot'); state.flags.add('r37_crucible_loaded');
        if (!state.inv.includes('loadedCrucible')) state.inv.push('loadedCrucible');
        state.overlay = null; sfx.unlock();
        say(L('Seated Ingot C (Copper) inside Graphite Crucible — ready to lower into the 1150°C cupola hearth!', 'C 号红铜锭已装入石墨坩埚——现可送入 1150°C 鼓风炉熔化！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Graphite Crucible & Ingot C (Copper), hold one in toolbox, and tap above!', '请集齐「火钳夹持的石墨坩埚」与「C号金属锭（红铜）」，选中其一再点击上方装料！'));
      }
      return render();
    }
    if (act === 'r37_tapColdHearth') { sfx.locked(); say(L('Cupola hearth smolders at only 500°C! Solve the Archimedes density damper rack to surge blast heat to 1150°C first.', '炉温仅 500°C 无法熔铜！请先解开阿基米德密度配重架拉开鼓风门升至 1150°C。')); return render(); }
    if (act === 'r37_lowerCrucible') {
      if (state.selected === 'loadedCrucible') {
        removeItem('loadedCrucible'); state.flags.add('r37_crucible_heating'); sfx.keyInsert();
        say(L('Lowered Loaded Crucible into the 1150°C white-orange coals — copper glows liquid! Tap again to lift it out.', '装入红铜锭的坩埚已送入 1150°C 炉炭——铜锭迅疾化作炽红铜液！再点一次取出。'), true);
      } else if (state.selected === 'emptyCrucible' || state.selected === 'copperIngot') {
        sfx.locked(); say(L('Load Ingot C into the Graphite Crucible first via 🔍 in your toolbox!', '请先点道具栏「火钳夹持的石墨坩埚」🔍 装入 C 号红铜锭！'));
      } else {
        sfx.locked(); say(L('1150°C blast hearth awaits a Loaded Crucible (Ingot C).', '1150°C 炽烈炉膛待命，请先选中「装入C号锭的坩埚」。'));
      }
      return render();
    }
    if (act === 'r37_liftMolten') return performPropTurn('r37_lcruc_in', () => {
      state.flags.add('r37_molten_taken'); sfx.unlock();
      if (!state.inv.includes('moltenCrucible')) state.inv.push('moltenCrucible');
      say(L('Lifted glowing Molten Copper Crucible (1085°C) out of the hearth! Pour it into the green-sand key flask.', '取出满盛 1085°C 炽热铜液的坩埚！立刻前往型砂钥匙铸箱浇注！'), true);
    });
    if (act === 'r37_readHotHearth') { say(L('Cupola blast hearth roars at 1150°C — molten copper already lifted!', '鼓风炉炭火正旺——熔融铜液已顺利取出！')); return render(); }
    if (act === 'r37_readMoldPlaque') return openNote(['Green-Sand Flask Placard','型砂钥匙铸箱铜牌'],['FOUNDRY 37 · WARDED BOLT TORQUE','37 号铸铁坊 · 锁芯材质要求'],['Brass pattern-maker plaque nailed beside the wooden cope-and-drag key mold:\n\n"WARDED BLAST-DOOR BOLT TORQUE REQUIRES HARD METAL (MELTING POINT > 900°C)"\n\nCross-reference with the 1150°C cupola blast ceiling on the 1892 Smelting Chart!','型砂钥匙铸箱旁钉着一块模型师黄铜铭牌：\n\n「防爆铁门重型锁舌扭矩极大，铸造钥匙须采用高硬金属（熔点 > 900°C）。」\n\n结合 1150°C 鼓风炉最高炉温，在 1892 冶炼表中甄选唯一合适的金属锭！']);
    if (act === 'r37_pourMold') {
      if (state.selected === 'moltenCrucible') {
        removeItem('moltenCrucible'); state.flags.add('r37_mold_poured'); sfx.keyInsert();
        say(L('Poured white-orange molten copper cleanly into the key flask sprue! Tap again to quench & split the sand mold.', '炽热铜液稳稳浇注入型砂浇口！再点一次急冷开模取出钥匙！'), true);
      } else {
        sfx.locked(); say(L('Two-part green-sand key mold awaits molten copper! Melt Ingot C in the 1150°C crucible hearth first.', '两瓣型砂钥匙铸箱等待浇注熔融铜液！请先在 1150°C 熔炉熔化 C 号红铜锭。'));
      }
      return render();
    }
    if (act === 'r37_quenchMold') return performPropTurn('r37_mcruc_in', () => {
      state.flags.add('r37_mold_open'); sfx.unlock();
      say(L('Quenched & cracked open the green-sand flask — a gleaming Freshly Cast Copper Foundry Key rests inside!', '急冷水汽腾起，劈开型砂箱露出闪亮的新铸紫铜工坊钥匙！'), true);
    });
    if (act === 'r37_takeCopperKey') { state.flags.add('r37_key_taken'); addItem('castCopperKey'); return render(); }
    if (act === 'r37_insertDoorKey') {
      if (state.selected === 'castCopperKey') {
        removeItem('castCopperKey'); state.flags.add('r37_door_key_in'); sfx.keyInsert();
        say(L('Inserted Freshly Cast Copper Foundry Key into the riveted ironworks lock! Tap again to turn & escape.', '新铸紫铜工坊钥匙已插入防爆铁门锁芯！再点一次转动开门！'), true);
      } else {
        sfx.locked(); say(L('Heavy riveted ironworks blast door is bolted shut. Cast & pick the Cast Copper Key first!', '铆接防爆铁门反锁了！请先熔铸并拿起「新铸紫铜工坊钥匙」。'));
      }
      return render();
    }
    if (act === 'r37_turnDoorKey') return performPropTurn('r37_dkey_in', () => {
      state.flags.add('r37_door_open'); sfx.doorOpen();
      say(L('Hard cast copper key withdrew the heavy iron bolt onto the cobbled Victorian foundry yard — Room 37 escaped!', '坚硬紫铜钥匙顺利拨开重型铁栓，推门步入维多利亚鹅卵石院落——第 37 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 38 ===
    if (act === 'r38_readSnowGauge') return openNote(['Alpine Geodetic Snow-Gauge Survey','阿尔卑斯高程雪深测量读数'],['SWITCHHOUSE 38 · 2450 m ASL','38 号齿轨扳道房 · 轨顶绝对雪深'],['Observed through the frosted bay window:\n\n• Snow-Depth Pole Top Cap:   2450.00 m ASL\n• Pole Exposed Above Snow:      1.85 m\n• Granite Sill Benchmark:\n  RAIL CROWN = 2446.50 m ASL\n  POLE BASE  = RAIL CROWN − 0.50 m\n\nEnter snowpack depth in CENTIMETERS strictly above the RAIL CROWN on the 3-digit snow-report box!','透过结霜凸窗读取窗外红白雪尺与花岗岩水准点：\n\n• 雪尺顶端高程：   2450.00 m ASL\n• 雪面以上裸露段：    1.85 m\n• 花岗岩水准基准铭牌：\n  轨顶高程（RAIL CROWN）= 2446.50 m ASL\n  雪尺底座高程 = 轨顶 − 0.50 m\n\n将「严格高于轨顶（RAIL CROWN）的雪深厘米数（cm）」输入下方三位雪深报告箱！']);
    if (act === 'r38_openSnowbox') return openKeypad('r38_snowbox', '165', 3, ['Snow-Report Dial Box (cm)','雪深报告三位密码盒（cm）'], ['Enter snowpack depth in cm strictly ABOVE the Rail Crown (2446.50 m ASL).','输入严格高于轨顶（2446.50 m ASL）的积雪深度厘米数（cm）。'], ['c','m','↑']);
    if (act === 'r38_takePinion16') { state.flags.add('r38_pinion_taken'); addItem('pinion16'); return render(); }
    if (act === 'r38_takeCotterPin') { state.flags.add('r38_cotter_taken'); addItem('cotterPin'); return render(); }
    if (act === 'r38_readLogbook') return openNote(['Swiss Federal Railway Winter Gear Table','瑞士联邦铁路冬季齿轨减速比表'],['ABT COG-RAIL · 1912 SWITCHHOUSE','阿布特齿轨 · 1912 扳道房日志'],['Required Semaphore Reduction Ratio by Snowpack Depth over Rail Crown:\n\n• < 100 cm      →  2 : 1\n• 100 – 149 cm  →  3 : 1\n• 150 – 199 cm  →  15 : 4  (3.75 : 1)\n• ≥ 200 cm      →  Track Closed\n\nTwo-Stage Compound Gearbox Constraints:\n• Stage 1 center distance: Z1 + Z2 = 40 teeth\n• Stage 2 center distance: Z3 + Z4 = 52 teeth\n• Reduction ratio: (Z2 / Z1) × (Z4 / Z3)','按轨顶雪深查取所需臂板减速比：\n\n• < 100 cm      →  2 : 1\n• 100 – 149 cm  →  3 : 1\n• 150 – 199 cm  →  15 : 4（3.75 : 1）\n• ≥ 200 cm      →  封线停运\n\n两级复合减速齿轮箱约束：\n• 第一级中心距：Z1 + Z2 = 40 齿\n• 第二级中心距：Z3 + Z4 = 52 齿\n• 减速比公式：(Z2 / Z1) × (Z4 / Z3)']);
    if (act === 'r38_combinePinion') {
      if (has('r38_pinion_keyed')) { say(L('Keyed 16-Tooth Brass Pinion is already assembled!', '装配键销的 16 齿齿轮已经组装好了！')); return render(); }
      const ok = (state.selected === 'pinion16' && state.inv.includes('cotterPin')) || (state.selected === 'cotterPin' && state.inv.includes('pinion16'));
      if (ok) {
        removeItem('pinion16'); removeItem('cotterPin'); state.flags.add('r38_pinion_keyed');
        if (!state.inv.includes('keyedPinion16')) state.inv.push('keyedPinion16');
        state.overlay = null; sfx.unlock();
        say(L('Seated Bronze Cotter Pin cleanly through 16T hub keyway — Keyed 16T Pinion added to toolbox!', '青铜开口销稳稳锁入 16 齿正齿轮轴孔——「装键销的16齿齿轮」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH 16-Tooth Brass Pinion & Bronze Cotter Pin, hold one in toolbox, and tap above!', '请集齐「16齿黄铜正齿轮」与「青铜轴键开口销」，选中其一再点击上方装配！'));
      }
      return render();
    }
    if (act === 'r38_seatPinion16') {
      if (state.selected === 'keyedPinion16') {
        removeItem('keyedPinion16'); state.flags.add('r38_pinion_in'); sfx.keyInsert();
        say(L('Seated Keyed 16-Tooth Brass Pinion into the gearbox! Tap again to mesh all four gears to 15:4.', '装键销的 16 齿齿轮已放进铸铁齿轮箱！再点一次排布四枚齿轮啮合 15:4 减速比。'), true);
      } else if (state.selected === 'pinion16' || state.selected === 'cotterPin') {
        sfx.locked(); say(L('Pinion spins freely without its keyway cotter pin! Tap 🔍 on 16-Tooth Pinion in toolbox and attach Bronze Cotter Pin first.', '未装开口销的齿轮会打滑空转！先点道具栏「16齿黄铜正齿轮」🔍 装入青铜开口销！'));
      } else {
        sfx.locked(); say(L('16-tooth pinion tray is empty — unlock the snow-report box & assemble Keyed 16T Pinion first!', '缺少关键的 16 齿齿轮——请先解锁雪深报告箱并拼装「装键销的16齿齿轮」！'));
      }
      return render();
    }
    if (act === 'r38_openGearboxFromProp') return performPropTurn('r38_pinion_in', () => { state.overlay = 'r38Gearbox'; sfx.zoom(); say(L('All 6 distinct spur gears available (15, 16, 24, 25, 28, 36T)! Solve Z1+Z2=40, Z3+Z4=52, ratio 15:4.', '六枚黄铜齿轮齐备（15、16、24、25、28、36T）！配齐 Z1+Z2=40、Z3+Z4=52 且减速比 15:4。')); });
    if (act === 'r38_openGearbox') { state.overlay = 'r38Gearbox'; sfx.zoom(); return render(); }
    if (act.startsWith('r38Gear:')) {
      const [, slotStr, teethStr] = act.split(':');
      const slot = Number(slotStr), teeth = Number(teethStr);
      if (has('r38_gearbox_engaged')) return render();
      if (teeth === 16 && !has('r38_pinion_in')) {
        if (state.selected === 'keyedPinion16') {
          removeItem('keyedPinion16'); state.flags.add('r38_pinion_in'); sfx.keyInsert();
        } else {
          sfx.locked(); say(L('16T Pinion not seated yet! Hold Keyed 16T Pinion from your toolbox and tap above.', '16T 齿轮尚未放入齿轮箱！请先拼装并拿起「装键销的16齿齿轮」。'));
          return render();
        }
      }
      for (let i = 0; i < 4; i++) if (state.r38GearSlots[i] === teeth) state.r38GearSlots[i] = 0;
      state.r38GearSlots[slot] = teeth; sfx.screw();
      return render();
    }
    if (act === 'r38_engageGearbox') {
      if (has('r38_gearbox_engaged')) return render();
      const [z1, z2, z3, z4] = state.r38GearSlots;
      if (z1 === 15 && z2 === 25 && z3 === 16 && z4 === 36) {
        state.flags.add('r38_gearbox_engaged'); state.overlay = null; sfx.unlock();
        say(L('15T→25T & 16T→36T MESHED (40T / 52T, exact 15:4 reduction)! Clutch cover locks onto the Alpine semaphore drive!', '15T→25T 与 16T→36T 精准啮合（40T / 52T，精确 15:4 减速比）！离合盖锁合，臂板信号拉杆已联动！'), true);
      } else {
        sfx.locked();
        say(L('Clutch refuses to close! Verify Z1+Z2=40, Z3+Z4=52, and (Z2/Z1)×(Z4/Z3) = 15/4 (3.75:1).', '离合盖无法合拢！核对 Z1+Z2=40、Z3+Z4=52 且 (Z2/Z1)×(Z4/Z3) = 15/4（3.75:1）。'));
      }
      return render();
    }
    if (act === 'r38_tapLockedSemaphore') { sfx.locked(); say(L('Semaphore drive rod is disconnected! Engage the 15:4 compound reduction gearbox first.', '臂板信号传动杆空挂未啮合！请先配齐 15:4 复合减速齿轮箱。')); return render(); }
    if (act === 'r38_squeezeCatch') { state.flags.add('r38_semaphore_catch'); sfx.keyInsert(); say(L('Squeezed the brass quadrant spring grip free of vertical STOP! Tap again to pull back to 45° CLEAR.', '捏松 STOP 档位黄铜弹簧握扣！再点一次向后拉至 45° CLEAR 放行位！'), true); return render(); }
    if (act === 'r38_pullSemaphore') { state.flags.add('r38_semaphore_clear'); sfx.unlock(); say(L('Pulled Alpine semaphore to 45° CLEAR! Arm rises outside snowy window (wide view updated) & linked rod bolt retracts on the chalet door!', '臂板信号拉至 45° CLEAR！窗外红白臂板高高升起（全景同步更新），联动铁杆退回了木门插销！'), true); return render(); }
    if (act === 'r38_readSemaphoreClear') { say(L('Semaphore blade stands at 45° CLEAR — timber chalet door is unbolted!', '室外信号臂板已抬至 45° CLEAR 绿灯放行位——右侧木门已解锁！')); return render(); }
    if (act === 'r38_tapLockedDoor') { sfx.locked(); say(L('Linked iron safety rod bolts the timber chalet door while the semaphore stands at STOP! Raise semaphore to 45° CLEAR first.', '臂板处于 STOP 位时联动铁栓锁死木门！请先啮合齿轮箱并将信号拉杆拉至 45° CLEAR。')); return render(); }
    if (act === 'r38_openChaletDoor') { state.flags.add('r38_door_open'); sfx.doorOpen(); say(L('Pushed heavy timber switchhouse door open onto the sunlit Jungfrau cog-railway platform — ACT 4 FINALE ESCAPED!', '推开厚重木石扳道房大门，步入雪峰阳光照耀的瑞士少女峰齿轨站台——第四幕全 10 室通关！'), true); markEscaped(); return render(); }

    return false;
  }

  return { ROOMS, ITEMS, ROOM_IMAGES, initState, intro, currentPhoto, currentSceneProps, renderHits, getNextHint, renderOverlay, selectCombine, inspectItem, evaluateKeypad, handleAction };
})();
