/* RealEscape Wave 2 (Rooms 11–18) — 100% Parity with Native SwiftUI RealEscape */
window.RE_WAVE2 = (() => {
  const ROOMS = {
    11: { id: 11, badge: ['ROOM 11', '第 11 室'], stars: '★★★★★', diff: ['Lv.11 Hard+', 'Lv.11 烧脑'], title: ['Kyoto Zen Tea Room', '京都禅意茶室'], sub: ['Chashitsu 11 · Kyoto Pavilion', '11 室 · 京都枯山水茶室'], thumb: 'img/r11_room_main.jpg' },
    12: { id: 12, badge: ['ROOM 12', '第 12 室'], stars: '★★★★★', diff: ['Lv.12 Hard+', 'Lv.12 烧脑'], title: ['Venice Opera Dressing Room', '威尼斯歌剧院化妆间'], sub: ['Loge 12 · Teatro La Fenice', '12 室 · 威尼斯歌剧后台'], thumb: 'img/r12_room_main.jpg' },
    13: { id: 13, badge: ['ROOM 13', '第 13 室'], stars: '★★★★★', diff: ['Lv.13 Hard+', 'Lv.13 烧脑'], title: ['1950s Cinema Projection Booth', '1950年代电影放映室'], sub: ['Booth 13 · Noir 35mm Cinema', '13 室 · 复古 35mm 放映间'], thumb: 'img/r13_room_main.jpg' },
    14: { id: 14, badge: ['ROOM 14', '第 14 室'], stars: '★★★★★', diff: ['Lv.14 Very Hard', 'Lv.14 高难'], title: ['Alpine Cable-Car Control Room', '阿尔卑斯缆车控制室'], sub: ['Summit 14 · 3,200m Cable Station', '14 室 · 阿尔卑斯雪峰中控室'], thumb: 'img/r14_room_dark.jpg' },
    15: { id: 15, badge: ['ROOM 15', '第 15 室'], stars: '★★★★★', diff: ['Lv.15 Very Hard', 'Lv.15 高难'], title: ['Victorian Letterpress Printshop', '维多利亚活字印刷坊'], sub: ['Press 15 · Fleet Street Foundry', '15 室 · 舰队街活字印刷坊'], thumb: 'img/r15_room_main.jpg' },
    16: { id: 16, badge: ['ROOM 16', '第 16 室'], stars: '★★★★★', diff: ['Lv.16 Very Hard', 'Lv.16 高难'], title: ["Sahara Cartographer's Tent", '撒哈拉测绘师帐篷'], sub: ['Camp 16 · Sahara Survey Tent', '16 室 · 撒哈拉探险测绘帐篷'], thumb: 'img/r16_room_main.jpg' },
    17: { id: 17, badge: ['ROOM 17', '第 17 室'], stars: '★★★★★', diff: ['Lv.17 Very Hard', 'Lv.17 高难'], title: ['Deep-Sea Bathysphere Pod', '深海潜水球声呐舱'], sub: ['Pod 17 · Abyssal Sonar Sphere', '17 室 · 深海潜水球声呐舱'], thumb: 'img/r17_room_alarm.jpg' },
    18: { id: 18, badge: ['ROOM 18', '第 18 室'], stars: '★★★★★', diff: ['Lv.18 Expert', 'Lv.18 专家'], title: ['Gothic Cathedral Bell Tower', '哥特教堂钟楼'], sub: ['Belfry 18 · Cathedral Spire', '18 室 · 哥特大教堂钟楼'], thumb: 'img/r18_room_main.jpg' }
  };

  const ITEMS = {
    hibashiTongs:  { name: ['Hibashi Tongs', '铁制火箸'], ico: '🔥', propAsset: 'prop_hibashi_tongs', desc: ['Traditional Japanese forged-iron charcoal tongs from the tokonoma alcove.', '壁龛木架上的传统日式锻铁火箸，用来拨起炭火烧沸铁壶。'] },
    fusumaKey:     { name: ['Fusuma Key', '桧木暗锁匙'], ico: '🗝️', propAsset: 'prop_fusuma_key', desc: ['Traditional iron-and-hinoki sliding door mortise key unlocked from the kaya Go table.', '从榧木围棋桌密码抽屉弹出的传统铁木推拉门暗锁钥匙。'] },
    mirrorWrench:  { name: ['Mirror Wrench', '黄铜镜铰扳手'], ico: '🔧', propAsset: 'prop_mirror_wrench', desc: ['Ornate Venetian antique brass spanner freed from the untangled silk corset.', '解开丝带束腰后取出的威尼斯复古黄铜扳手，用于松开三折镜铰链。'] },
    stageKey:      { name: ['Stage Key', '歌剧舞台金钥匙'], ico: '🔑', propAsset: 'prop_stage_key', desc: ['Baroque gilded gold Venetian opera backstage key from inside the carnival mask.', '从威尼斯面具密码盒取出的巴洛克镀金后台大门钥匙。'] },
    tornReel:      { name: ['Snapped Reel', '断裂 35mm 胶片盘'], ico: '🎞️', propAsset: 'prop_torn_reel', desc: ['Vintage aluminum 35mm reel with 4 snapped strips. Tap 🔍 and splice with Splice Kit!', '四段断裂的 35mm 胶片盘！点 🔍 放大后拿起「胶水剪接器」对齐声轨并按边码粘接！'] },
    spliceKit:     { name: ['Splice Kit', '胶水剪接器'], ico: '✂️', propAsset: 'prop_splice_kit', desc: ['Acetone film cement & steel splicer block. Inspect Snapped Reel to repair!', '丙酮胶片胶水与钢制剪接台。放大断裂胶片盘后拿起本工具即可粘接！'] },
    repairedReel:  { name: ['Spliced Reel', '修复放映胶片盘'], ico: '🎬', propAsset: 'prop_repaired_reel', desc: ['Cleanly spliced 35mm feature reel (K+0048→0096, 16 frames/ft). Mount on projector!', '已按序粘接修复的 35mm 胶片盘（每英尺 16 帧），可装上放映机主轴放映！'] },
    boothKey:      { name: ['Booth Key', '放映室防火门钥匙'], ico: '🗝️', propAsset: 'prop_silver_key', desc: ['Heavy steel fire-door deadbolt key dropped into the projector take-up tray.', '放映机转动后落入收片槽的重型钢制防火门钥匙。'] },
    heatGun:       { name: ['220V Heat Gun', '220V 工业热风枪'], ico: '💨', propAsset: 'prop_heat_gun', desc: ['Vintage red industrial electric heat gun. Plug into live 220V outlet to thaw ice!', '复古红色工业电热风枪。接通 220V 供电后即可吹化大门挂锁坚冰！'] },
    stationKey:    { name: ['Hatch Key', '缆车站舱门钥匙'], ico: '🔑', propAsset: 'prop_padlock_key', desc: ['Heavy brass storm-padlock key unlocked from the Alpine steel utility locker.', '通过摩斯密码 4927 从应急钢柜取出的雪峰舱门挂锁钥匙。'] },
    dryBrayer:     { name: ['Dry Brayer', '干橡胶油墨滚筒'], ico: '🖨️', propAsset: 'prop_dry_brayer', desc: ['Clean pale-rubber letterpress brayer from the KERN typecase. Tap 🔍 to ink!', '打开 KERN 活字柜取出的干橡胶滚筒。点 🔍 放大后拿起「印刷黑墨盒」蘸墨！'] },
    inkTin:        { name: ['Black Ink Tin', '印刷黑墨盒'], ico: '🖤', propAsset: 'prop_ink_tin', desc: ['Glossy black Fleet Street letterpress ink. Inspect Dry Brayer and roll it in ink!', '乌黑发亮的舰队街活字印刷油墨。放大干滚筒后拿起墨盒即可蘸墨！'] },
    inkedBrayer:   { name: ['Inked Brayer', '蘸墨滚筒'], ico: '🎨', propAsset: 'prop_inked_brayer', desc: ['Rubber brayer freshly coated in glossy black ink. Roll over the Albion copper plate!', '已均匀裹满黑油墨的印刷滚筒，可滚涂在阿尔比恩打样机铜版上！'] },
    shopKey:       { name: ['Shop Key', '印刷坊铁门钥匙'], ico: '🔑', propAsset: 'prop_loft_key', desc: ['Heavy Victorian forged-iron carriage door key released by the Albion press.', '拉动印刷机手柄后从配重卡扣弹出的维多利亚锻铁大门钥匙。'] },
    compassNeedle: { name: ['Compass Needle', '磁化罗盘指针'], ico: '🧭', propAsset: 'prop_compass_needle', desc: ['Blued-steel magnetized compass needle from the expedition trunk.', '从探险皮箱取出的蓝钢磁化指针，可装上方位罗盘中心宝石轴。'] },
    campKey:       { name: ['Oasis Key', '绿洲营门钥匙'], ico: '🗝️', propAsset: 'prop_chest_key', desc: ['Antique brass oasis pavilion exit key from the compass pedestal drawer.', '校对三组磁方位角后从罗盘底座抽屉弹出的绿洲营门钥匙。'] },
    shearPin:      { name: ['Shear Pin', '高强钢剪切销'], ico: '🔩', propAsset: 'prop_shear_pin', desc: ['Machined stainless-steel shear pin. Inspect Hatch Wheel and lock through its hub!', '测绘台上的不锈钢剪切销。找到铸铁手轮后放大手轮并插入锁死！'] },
    hatchWheel:    { name: ['Hatch Wheel', '铸铁舱门手轮'], ico: '☸️', propAsset: 'prop_hatch_wheel', desc: ['Heavy cast-iron 4-spoke wheel missing its shear pin. Tap 🔍 and attach Shear Pin!', '重型铸铁水密门手轮（缺中心锁销）。点 🔍 放大后拿起剪切销组装！'] },
    assembledWheel:{ name: ['Pinned Wheel', '装销水密手轮'], ico: '⚙️', propAsset: 'prop_assembled_wheel', desc: ['Complete Pinned Hydraulic Wheel ready to mount onto the bathysphere bulkhead!', '已锁紧剪切销的完整水密手轮，可装上潜水球圆形舱门花键轴旋开！'] },
    louvreCrank:   { name: ['Louvre Crank', '锻铁百叶摇柄'], ico: '🔧', propAsset: 'prop_vent_crank', desc: ['Heavy wrought-iron square-drive crank from the belfry ledge. Opens rose-window louvre.', '钟楼台面上的重型锻铁摇柄，用来摇开玫瑰花窗防风铁百叶。'] },
    counterweight: { name: ['Lead Weight', '八角铅配重块'], ico: '⚖️', propAsset: 'prop_counterweight', desc: ['Cast-lead octagonal counterweight dropped after ringing 4-1-5-3-2. Hook to trapdoor pulley!', '按序敲响五口古钟后落下的八角铅配重块，挂到地窖活板门滑轮钩上！'] }
  };

  const ROOM_IMAGES = {
    11: ['r11_room_main','r11_room_changed','r11_alcove_open','r11_shoji_closed','r11_shoji_open','r11_hearth_idle','r11_hearth_steam','r11_goban_idle','r11_door_closed','r11_door_open'],
    12: ['r12_room_main','r12_room_changed','r12_costume_corner','r12_vanity_idle','r12_vanity_aligned','r12_mask_closed','r12_mask_open','r12_door_closed','r12_door_open'],
    13: ['r13_room_main','r13_room_changed','r13_splicer_bench','r13_projector_idle','r13_projector_running','r13_porthole_dark','r13_porthole_lit','r13_door_closed','r13_door_open'],
    14: ['r14_room_dark','r14_room_lit','r14_gear_wall','r14_panel_dark','r14_panel_powered','r14_window_dark','r14_window_lit','r14_door_closed','r14_door_thawed','r14_door_open'],
    15: ['r15_room_main','r15_room_changed','r15_bench_idle','r15_typecase_closed','r15_typecase_open','r15_press_idle','r15_press_pulled','r15_door_closed','r15_door_open'],
    16: ['r16_room_main','r16_room_changed','r16_field_table','r16_trunk_closed','r16_trunk_open','r16_compass_idle','r16_compass_sunlit','r16_door_closed','r16_door_open'],
    17: ['r17_room_alarm','r17_room_safe','r17_manifold_alarm','r17_manifold_safe','r17_sonar_dark','r17_sonar_live','r17_console_alarm','r17_console_idle','r17_hatch_closed','r17_hatch_open'],
    18: ['r18_room_main','r18_room_changed','r18_shutter_closed','r18_shutter_wall','r18_sundial_idle','r18_sundial_sunlit','r18_ropes_idle','r18_trapdoor_closed','r18_trapdoor_open']
  };

  function initState(state) {
    state.r12RibbonSeq = [];
    state.r12Mirrors = [-30, 15, 30];
    state.r13StripOrder = [2, 0, 3, 1];
    state.r13StripFlipped = [false, true, false, true];
    state.r14BusSwitches = [0, 0, 0, 0, 0, 0];
    state.r15LetterDials = [0, 0, 0, 0];
    state.r16HgA = 0; state.r16HgB = 0; state.r16Elapsed = 0;
    state.r16Azimuths = [0, 0, 0];
    state.r17Valves = [0, 0, 0];
    state.r17SonarCh = 0; state.r17ProbeX = 5; state.r17ProbeY = 5;
    state.r18BellSeq = [];
  }

  function intro(roomId, L) {
    const map = {
      11: L('Kyoto Zen Tea Room — slide the shoji shutter, boil the iron kettle, and count the 9×9 Go atari captures.', '京都禅意茶室——推开障子木窗、拨炭煮沸铁壶，破解 9×9 围棋提子密码。'),
      12: L('Venice Opera Dressing Room — untangle the silk corset, align the 3-wing vanity mirrors, and decode the aria intervals.', '威尼斯歌剧院化妆间——解开束身衣丝带结、校准三折镜光路，并破译乐谱音程密码。'),
      13: L('1950s Cinema Projection Booth — splice the snapped 35mm film reel by Keykode & soundtrack, then compute slate runtimes.', '1950年代电影放映室——按光学声轨与边码剪接修复 35mm 胶片，推算放映秒数密码。'),
      14: L('Alpine Cable-Car Control Room — balance the 220V/110V dual-bus switchboard, decode the Morse beacon, and thaw the hatch.', '阿尔卑斯缆车控制室——配平 220V/110V 双母线配电屏、破译雪峰摩斯灯塔并吹化冰封门锁。'),
      15: L('Victorian Letterpress Printshop — spot the upside-down mirrored lead sorts, ink the Albion press, and compute the 36 PT proof.', '维多利亚活字印刷坊——辨认水平镜像中的倒置铅字、滚墨打样并换算 36 PT 排版字号。'),
      16: L("Sahara Cartographer's Tent — measure exactly 9 minutes on dual hourglasses, decode Egyptian numerals, and adjust for magnetic declination.", '撒哈拉测绘师帐篷——用 7 分与 4 分沙漏精准计时 9 分钟，破译古埃及数字并修正磁偏角。'),
      17: L('Deep-Sea Bathysphere Pod — solve the coupled 3-valve pressure system, trilaterate dual sonar beacons, and assemble the hatch wheel.', '深海潜水球声呐舱——解开三联耦合压力阀、通过三圆交汇定位双声呐信标并装配舱门手轮。'),
      18: L('Gothic Cathedral Bell Tower — open the stained-glass louvre, compute modular sundial angles, and ring the 5 bronze bells by diameter.', '哥特教堂钟楼——摇开玫瑰花窗防风百叶、推算五角日晷模运算，按铜钟口径音高拉响钟绳。')
    };
    return map[roomId] || '';
  }

  function currentPhoto(state, has) {
    const r = state.room, v = state.view;
    if (r === 11) {
      if (v === 'room') return has('r11_shoji_open') ? 'img/r11_room_changed.jpg' : 'img/r11_room_main.jpg';
      if (v === 'alcove') return 'img/r11_alcove_open.jpg';
      if (v === 'shoji') return has('r11_shoji_open') ? 'img/r11_shoji_open.jpg' : 'img/r11_shoji_closed.jpg';
      if (v === 'hearth') return has('r11_hearth_steam') ? 'img/r11_hearth_steam.jpg' : 'img/r11_hearth_idle.jpg';
      if (v === 'goban') return 'img/r11_goban_idle.jpg';
      if (v === 'door') return has('r11_door_open') ? 'img/r11_door_open.jpg' : 'img/r11_door_closed.jpg';
    }
    if (r === 12) {
      if (v === 'room') return has('r12_mirrors_aligned') ? 'img/r12_room_changed.jpg' : 'img/r12_room_main.jpg';
      if (v === 'costume') return 'img/r12_costume_corner.jpg';
      if (v === 'vanity') return has('r12_mirrors_aligned') ? 'img/r12_vanity_aligned.jpg' : 'img/r12_vanity_idle.jpg';
      if (v === 'mask') return has('r12_mirrors_aligned') ? 'img/r12_mask_open.jpg' : 'img/r12_mask_closed.jpg';
      if (v === 'door') return has('r12_door_open') ? 'img/r12_door_open.jpg' : 'img/r12_door_closed.jpg';
    }
    if (r === 13) {
      if (v === 'room') return has('r13_proj_running') ? 'img/r13_room_changed.jpg' : 'img/r13_room_main.jpg';
      if (v === 'bench') return 'img/r13_splicer_bench.jpg';
      if (v === 'projector') return has('r13_proj_running') ? 'img/r13_projector_running.jpg' : 'img/r13_projector_idle.jpg';
      if (v === 'porthole') return has('r13_proj_running') ? 'img/r13_porthole_lit.jpg' : 'img/r13_porthole_dark.jpg';
      if (v === 'door') return has('r13_door_open') ? 'img/r13_door_open.jpg' : 'img/r13_door_closed.jpg';
    }
    if (r === 14) {
      if (v === 'room') return has('r14_power_on') ? 'img/r14_room_lit.jpg' : 'img/r14_room_dark.jpg';
      if (v === 'gear') return 'img/r14_gear_wall.jpg';
      if (v === 'panel') return has('r14_power_on') ? 'img/r14_panel_powered.jpg' : 'img/r14_panel_dark.jpg';
      if (v === 'window') return has('r14_power_on') ? 'img/r14_window_lit.jpg' : 'img/r14_window_dark.jpg';
      if (v === 'door') return has('r14_door_open') ? 'img/r14_door_open.jpg' : (has('r14_door_thawed') ? 'img/r14_door_thawed.jpg' : 'img/r14_door_closed.jpg');
    }
    if (r === 15) {
      if (v === 'room') return has('r15_press_pulled') ? 'img/r15_room_changed.jpg' : 'img/r15_room_main.jpg';
      if (v === 'bench') return 'img/r15_bench_idle.jpg';
      if (v === 'typecase') return has('r15_typecase_open') ? 'img/r15_typecase_open.jpg' : 'img/r15_typecase_closed.jpg';
      if (v === 'press') return has('r15_press_pulled') ? 'img/r15_press_pulled.jpg' : 'img/r15_press_idle.jpg';
      if (v === 'door') return has('r15_door_open') ? 'img/r15_door_open.jpg' : 'img/r15_door_closed.jpg';
    }
    if (r === 16) {
      if (v === 'room') return has('r16_hourglass_solved') ? 'img/r16_room_changed.jpg' : 'img/r16_room_main.jpg';
      if (v === 'table') return 'img/r16_field_table.jpg';
      if (v === 'trunk') return has('r16_hourglass_solved') ? 'img/r16_trunk_open.jpg' : 'img/r16_trunk_closed.jpg';
      if (v === 'compass') return has('r16_hourglass_solved') ? 'img/r16_compass_sunlit.jpg' : 'img/r16_compass_idle.jpg';
      if (v === 'door') return has('r16_door_open') ? 'img/r16_door_open.jpg' : 'img/r16_door_closed.jpg';
    }
    if (r === 17) {
      if (v === 'room') return has('r17_pressure_ok') ? 'img/r17_room_safe.jpg' : 'img/r17_room_alarm.jpg';
      if (v === 'manifold') return has('r17_pressure_ok') ? 'img/r17_manifold_safe.jpg' : 'img/r17_manifold_alarm.jpg';
      if (v === 'sonar') return has('r17_pressure_ok') ? 'img/r17_sonar_live.jpg' : 'img/r17_sonar_dark.jpg';
      if (v === 'console') return has('r17_pressure_ok') ? 'img/r17_console_idle.jpg' : 'img/r17_console_alarm.jpg';
      if (v === 'hatch') return has('r17_hatch_open') ? 'img/r17_hatch_open.jpg' : 'img/r17_hatch_closed.jpg';
    }
    if (r === 18) {
      if (v === 'room') return has('r18_shutter_open') ? 'img/r18_room_changed.jpg' : 'img/r18_room_main.jpg';
      if (v === 'shutter') return has('r18_shutter_open') ? 'img/r18_shutter_wall.jpg' : 'img/r18_shutter_closed.jpg';
      if (v === 'sundial') return has('r18_shutter_open') ? 'img/r18_sundial_sunlit.jpg' : 'img/r18_sundial_idle.jpg';
      if (v === 'ropes') return 'img/r18_ropes_idle.jpg';
      if (v === 'trapdoor') return has('r18_trapdoor_open') ? 'img/r18_trapdoor_open.jpg' : 'img/r18_trapdoor_closed.jpg';
    }
    return null;
  }

  function currentSceneProps(state, has) {
    const r = state.room, v = state.view, p = [];
    if (r === 11) {
      if (v === 'alcove' && !has('r11_tongs_taken')) p.push({ id:'r11_tongs', asset:'prop_hibashi_tongs', x:52, y:83, w:16, h:20, rot:58 });
      if (v === 'hearth' && has('r11_tongs_in') && !has('r11_hearth_steam')) p.push({ id:'r11_tongs_in', asset:'prop_hibashi_tongs', x:50, y:74, w:16, h:22, rot:-22, inserted:true, turnDeg:42 });
      if (v === 'goban' && has('r11_goban_open') && !has('r11_key_taken')) p.push({ id:'r11_fkey', asset:'prop_fusuma_key', x:62, y:62, w:13, h:16, rot:72 });
      if (v === 'door' && has('r11_door_key_in') && !has('r11_door_open')) p.push({ id:'r11_dkey_in', asset:'prop_fusuma_key', x:15.5, y:48, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 12) {
      if (v === 'costume' && has('r12_corset_open') && !has('r12_wrench_taken')) p.push({ id:'r12_wr', asset:'prop_mirror_wrench', x:25, y:56, w:14, h:18, rot:-24 });
      if (v === 'vanity' && has('r12_wrench_in') && !has('r12_vanity_freed')) p.push({ id:'r12_wr_in', asset:'prop_mirror_wrench', x:35, y:44, w:14, h:19, rot:25, inserted:true, turnDeg:90 });
      if (v === 'mask' && has('r12_mask_unlocked') && !has('r12_key_taken')) p.push({ id:'r12_skey', asset:'prop_stage_key', x:65, y:56, w:12, h:16, rot:76 });
      if (v === 'door' && has('r12_door_key_in') && !has('r12_door_open')) p.push({ id:'r12_dkey_in', asset:'prop_stage_key', x:40, y:55, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 13) {
      if (v === 'bench') {
        if (!has('r13_reel_taken')) p.push({ id:'r13_treel', asset:'prop_torn_reel', x:27, y:57, w:18, h:22, rot:-12 });
        if (!has('r13_kit_taken')) p.push({ id:'r13_skit', asset:'prop_splice_kit', x:74, y:62, w:16, h:20, rot:8 });
      }
      if (v === 'projector') {
        if (has('r13_reel_in')) p.push({ id:'r13_reel_in', asset:'prop_repaired_reel', x:47, y:16, w:15, h:22, rot:0, inserted:!has('r13_proj_running'), turnDeg:180 });
        if (has('r13_proj_running') && !has('r13_key_taken')) p.push({ id:'r13_bkey', asset:'prop_silver_key', x:52, y:78, w:11, h:15, rot:78 });
      }
      if (v === 'door' && has('r13_door_key_in') && !has('r13_door_open')) p.push({ id:'r13_dkey_in', asset:'prop_silver_key', x:68, y:72, w:9, h:14, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 14) {
      if (v === 'gear') {
        if (!has('r14_heatgun_taken')) p.push({ id:'r14_hgun', asset:'prop_heat_gun', x:26, y:38, w:17, h:22, rot:14 });
        if (has('r14_locker_open') && !has('r14_key_taken')) p.push({ id:'r14_skey', asset:'prop_padlock_key', x:70, y:56, w:11, h:14, rot:74 });
      }
      if (v === 'door') {
        if (has('r14_heatgun_in') && !has('r14_door_thawed')) p.push({ id:'r14_hgun_in', asset:'prop_heat_gun', x:62, y:56, w:19, h:23, rot:-18, inserted:true, turnDeg:-20 });
        if (has('r14_door_key_in') && !has('r14_door_open')) p.push({ id:'r14_dkey_in', asset:'prop_padlock_key', x:49, y:58, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
      }
    }
    if (r === 15) {
      if (v === 'bench' && !has('r15_ink_taken')) p.push({ id:'r15_ink', asset:'prop_ink_tin', x:74, y:49, w:15, h:20, rot:0 });
      if (v === 'typecase' && has('r15_typecase_open') && !has('r15_brayer_taken')) p.push({ id:'r15_bray', asset:'prop_dry_brayer', x:50, y:54, w:17, h:20, rot:-22 });
      if (v === 'press') {
        if (has('r15_press_inked') && !has('r15_press_pulled')) p.push({ id:'r15_bray_in', asset:'prop_inked_brayer', x:53, y:74, w:16, h:19, rot:-14, inserted:true, turnDeg:38 });
        if (has('r15_press_pulled') && !has('r15_key_taken')) p.push({ id:'r15_skey', asset:'prop_loft_key', x:53, y:76, w:13, h:16, rot:78 });
      }
      if (v === 'door' && has('r15_door_key_in') && !has('r15_door_open')) p.push({ id:'r15_dkey_in', asset:'prop_loft_key', x:65, y:62, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 16) {
      if (v === 'trunk' && has('r16_hourglass_solved') && !has('r16_needle_taken')) p.push({ id:'r16_ndl', asset:'prop_compass_needle', x:52, y:56, w:16, h:18, rot:-28 });
      if (v === 'compass') {
        if (has('r16_needle_in')) p.push({ id:'r16_ndl_in', asset:'prop_compass_needle', x:49, y:34, w:13, h:15, rot:13, inserted:!has('r16_compass_open'), turnDeg:45 });
        if (has('r16_compass_open') && !has('r16_key_taken')) p.push({ id:'r16_ckey', asset:'prop_chest_key', x:57, y:74, w:12, h:15, rot:74 });
      }
      if (v === 'door' && has('r16_door_key_in') && !has('r16_door_open')) p.push({ id:'r16_dkey_in', asset:'prop_chest_key', x:65, y:59, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 17) {
      if (v === 'console') {
        if (!has('r17_pin_taken')) p.push({ id:'r17_pin', asset:'prop_shear_pin', x:26, y:56, w:14, h:16, rot:34 });
        if (has('r17_locker_open') && !has('r17_wheel_taken')) p.push({ id:'r17_whl', asset:'prop_hatch_wheel', x:68, y:56, w:16, h:20, rot:0 });
      }
      if (v === 'hatch' && has('r17_wheel_in') && !has('r17_hatch_open')) p.push({ id:'r17_whl_in', asset:'prop_assembled_wheel', x:50, y:50, w:22, h:30, rot:0, inserted:true, turnDeg:-180 });
    }
    if (r === 18) {
      if (v === 'shutter') {
        if (!has('r18_crank_taken')) p.push({ id:'r18_crk', asset:'prop_vent_crank', x:26, y:74, w:15, h:19, rot:-24 });
        if (has('r18_crank_in')) p.push({ id:'r18_crk_in', asset:'prop_vent_crank', x:50, y:65, w:14, h:19, rot:0, inserted:!has('r18_shutter_open'), turnDeg:180 });
      }
      if (v === 'ropes' && has('r18_bells_solved') && !has('r18_weight_taken')) p.push({ id:'r18_wgt', asset:'prop_counterweight', x:50, y:78, w:13, h:19, rot:0 });
      if (v === 'trapdoor' && has('r18_weight_in') && !has('r18_trapdoor_open')) p.push({ id:'r18_wgt_in', asset:'prop_counterweight', x:50, y:54, w:14, h:20, rot:0, inserted:true, turnDeg:24 });
    }
    return p;
  }

  function renderHits(state, has, h) {
    const r = state.room, v = state.view;
    if (r === 11) {
      if (v === 'room') return [h('zoom:alcove',2,11,35,65), h('zoom:shoji',40,18,22,39), h('zoom:hearth',28,70,26,29), h('zoom:goban',54,64,24,25), h('zoom:door',80,8,20,76)].join('');
      if (v === 'alcove') return !has('r11_tongs_taken') ? h('r11_takeTongs',34,70,36,24,'grab') : '';
      if (v === 'shoji') return !has('r11_shoji_open') ? h('r11_openShoji',16,12,68,72,'action') : h('r11_readShadows',20,8,60,76,'action');
      if (v === 'hearth') {
        if (!has('r11_tongs_in') && !has('r11_hearth_steam')) return h('r11_placeTongs',30,56,40,34,'action');
        if (has('r11_tongs_in') && !has('r11_hearth_steam')) return h('r11_rakeCoals',30,56,40,34,'action');
        return h('r11_readScroll',32,0,36,36,'action');
      }
      if (v === 'goban') return h('r11_inspectGoban',8,4,84,44,'action') + (!has('r11_goban_open') ? h('r11_openGobanLock',48,50,28,26,'action') : (!has('r11_key_taken') ? h('r11_takeFusumaKey',50,50,26,26,'grab') : ''));
      if (v === 'door') {
        if (!has('r11_door_key_in') && !has('r11_door_open')) return h('r11_insertFusumaKey',8,36,18,28,'action');
        if (has('r11_door_key_in') && !has('r11_door_open')) return h('r11_turnFusumaKey',8,36,18,28,'action');
        return h('finishEscape',20,8,50,86,'action');
      }
    }
    if (r === 12) {
      if (v === 'room') return [h('zoom:costume',1,34,26,62), h('zoom:vanity',30,32,28,60), h('zoom:mask',60,26,12,22), h('zoom:door',73,14,25,82)].join('');
      if (v === 'costume') return (!has('r12_corset_open') ? h('r12_openCorset',10,14,38,74,'action') : (!has('r12_wrench_taken') ? h('r12_takeWrench',16,44,24,28,'grab') : '')) + h('r12_readScore',54,18,38,72,'action');
      if (v === 'vanity') {
        if (!has('r12_wrench_in') && !has('r12_vanity_freed')) return h('r12_clampWrench',26,22,48,56,'action');
        if (has('r12_wrench_in') && !has('r12_vanity_freed')) return h('r12_freeHinges',26,22,48,56,'action');
        return h('r12_openMirrors',18,12,64,72,'action');
      }
      if (v === 'mask') {
        if (!has('r12_mirrors_aligned')) return h('r12_tapSealedMask',16,12,66,74,'action');
        return h('r12_readMaskRuler',15,12,32,74,'action') + (!has('r12_mask_unlocked') ? h('r12_openMaskLock',52,20,28,56,'action') : (!has('r12_key_taken') ? h('r12_takeStageKey',54,42,24,28,'grab') : ''));
      }
      if (v === 'door') {
        if (!has('r12_door_key_in') && !has('r12_door_open')) return h('r12_insertStageKey',32,42,18,28,'action');
        if (has('r12_door_key_in') && !has('r12_door_open')) return h('r12_turnStageKey',32,42,18,28,'action');
        return h('finishEscape',30,8,40,86,'action');
      }
    }
    if (r === 13) {
      if (v === 'room') return [h('zoom:bench',1,52,30,46), h('zoom:projector',31,20,25,76), h('zoom:porthole',57,26,15,36), h('zoom:door',75,14,24,82)].join('');
      if (v === 'bench') return (!has('r13_reel_taken') ? h('r13_takeReel',12,40,32,36,'grab') : '') + (!has('r13_kit_taken') ? h('r13_takeKit',56,44,34,38,'grab') : '');
      if (v === 'projector') {
        if (!has('r13_reel_in')) return h('r13_mountReel',32,2,34,42,'action');
        if (!has('r13_proj_running')) return h('r13_igniteArc',32,2,34,42,'action');
        return !has('r13_key_taken') ? h('r13_takeBoothKey',42,66,22,24,'grab') : '';
      }
      if (v === 'porthole') return !has('r13_proj_running') ? h('r13_tapDarkScreen',40,26,36,44,'action') : h('r13_readSlates',44,28,30,38,'action');
      if (v === 'door') {
        if (has('r13_door_open')) return h('finishEscape',26,8,48,86,'action');
        if (!has('r13_guard_open')) return h('r13_openGuard',50,46,24,18,'action');
        if (!has('r13_door_key_in')) return h('r13_insertBoothKey',60,62,18,24,'action');
        return h('r13_turnBoothKey',60,62,18,24,'action');
      }
    }
    if (r === 14) {
      if (v === 'room') return [h('zoom:gear',1,24,29,44), h('zoom:panel',30,32,18,56), h('zoom:window',49,16,32,62), h('zoom:door',82,10,18,86)].join('');
      if (v === 'gear') return (!has('r14_heatgun_taken') ? h('r14_takeHeatGun',12,22,30,32,'grab') : '') + (!has('r14_locker_open') ? h('r14_openLocker',56,16,36,70,'action') : (!has('r14_key_taken') ? h('r14_takeStationKey',60,44,22,24,'grab') : ''));
      if (v === 'panel') return h('r14_openDualBus',12,10,76,82,'action');
      if (v === 'window') return !has('r14_power_on') ? h('r14_tapDeadWindow',20,14,66,70,'action') : h('r14_openMorseWindow',20,14,66,70,'action');
      if (v === 'door') {
        if (has('r14_door_open')) return h('finishEscape',26,12,48,78,'action');
        if (!has('r14_power_on')) return h('r14_tapDeadDoor',32,20,64,62,'action');
        if (!has('r14_heatgun_in') && !has('r14_door_thawed')) return h('r14_plugHeatGun',34,20,62,62,'action');
        if (has('r14_heatgun_in') && !has('r14_door_thawed')) return h('r14_thawIce',34,20,62,62,'action');
        if (!has('r14_door_key_in')) return h('r14_insertStationKey',38,32,24,42,'action');
        return h('r14_turnStationKey',38,32,24,42,'action');
      }
    }
    if (r === 15) {
      if (v === 'room') return [h('zoom:bench',0,54,34,44), h('zoom:typecase',34,34,17,52), h('zoom:press',51,24,26,68), h('zoom:door',79,20,20,66)].join('');
      if (v === 'bench') return h('r15_inspectLeadType',4,8,44,82,'action') + (!has('r15_ink_taken') ? h('r15_takeInk',56,26,36,48,'grab') : '');
      if (v === 'typecase') return !has('r15_typecase_open') ? h('r15_openLetterLock',18,12,64,74,'action') : (!has('r15_brayer_taken') ? h('r15_takeBrayer',34,36,32,36,'grab') : '');
      if (v === 'press') {
        if (!has('r15_press_inked') && !has('r15_press_pulled')) return h('r15_inkPlate',32,60,42,28,'action');
        if (has('r15_press_inked') && !has('r15_press_pulled')) return h('r15_pullPress',24,38,52,48,'action');
        return h('r15_inspectProof',54,12,34,48,'action') + (!has('r15_key_taken') ? h('r15_takeShopKey',40,64,26,24,'grab') : '');
      }
      if (v === 'door') {
        if (has('r15_door_open')) return h('finishEscape',34,6,34,88,'action');
        if (!has('r15_shield_open')) return h('r15_openDoorShield',54,36,22,18,'action');
        if (!has('r15_door_key_in')) return h('r15_insertShopKey',54,52,22,24,'action');
        return h('r15_turnShopKey',54,52,22,24,'action');
      }
    }
    if (r === 16) {
      if (v === 'room') return [h('zoom:table',2,50,29,48), h('zoom:trunk',33,62,21,26), h('zoom:compass',55,36,19,60), h('zoom:door',75,24,23,56)].join('');
      if (v === 'table') return h('r16_openHourglass',14,8,30,68,'action') + h('r16_openRubbing',54,28,40,56,'action');
      if (v === 'trunk') return !has('r16_hourglass_solved') ? h('r16_tapLockedTrunk',16,18,68,66,'action') : (!has('r16_needle_taken') ? h('r16_takeNeedle',34,38,36,36,'grab') : '');
      if (v === 'compass') {
        if (!has('r16_needle_in')) return h('r16_mountNeedle',30,14,38,36,'action');
        if (!has('r16_compass_open')) return h('r16_openAzimuth',30,14,38,36,'action');
        return !has('r16_key_taken') ? h('r16_takeCampKey',44,62,28,28,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r16_door_key_in') && !has('r16_door_open')) return h('r16_insertCampKey',56,46,18,26,'action');
        if (has('r16_door_key_in') && !has('r16_door_open')) return h('r16_turnCampKey',56,46,18,26,'action');
        return h('finishEscape',30,8,40,86,'action');
      }
    }
    if (r === 17) {
      if (v === 'room') return [h('zoom:console',2,27,26,57), h('zoom:manifold',29,26,14,48), h('zoom:sonar',43,28,24,60), h('zoom:hatch',68,22,30,64)].join('');
      if (v === 'manifold') return h('r17_openManifold',12,12,76,78,'action');
      if (v === 'sonar') return !has('r17_pressure_ok') ? h('r17_tapDeadSonar',24,12,52,76,'action') : h('r17_openSonar',24,12,52,76,'action');
      if (v === 'console') return (!has('r17_pin_taken') ? h('r17_takePin',8,38,38,42,'grab') : '') + (!has('r17_locker_open') ? h('r17_openLocker',50,20,42,70,'action') : (!has('r17_wheel_taken') ? h('r17_takeWheel',54,40,28,32,'grab') : ''));
      if (v === 'hatch') {
        if (!has('r17_wheel_in') && !has('r17_hatch_open')) return h('r17_mountWheel',34,28,32,44,'action');
        if (has('r17_wheel_in') && !has('r17_hatch_open')) return h('r17_spinWheel',34,28,32,44,'action');
        return h('finishEscape',24,10,52,80,'action');
      }
    }
    if (r === 18) {
      if (v === 'room') return [h('zoom:shutter',6,12,22,54), h('zoom:sundial',22,64,38,28), h('zoom:ropes',36,12,58,52), h('zoom:trapdoor',62,66,36,30)].join('');
      if (v === 'shutter') {
        let o = !has('r18_crank_taken') ? h('r18_takeCrank',14,62,26,26,'grab') : '';
        if (!has('r18_crank_in') && !has('r18_shutter_open')) o += h('r18_mountCrank',40,52,20,26,'action');
        else if (has('r18_crank_in') && !has('r18_shutter_open')) o += h('r18_turnCrank',40,52,20,26,'action');
        else o += h('r18_readRimAngles',30,6,42,46,'action');
        return o;
      }
      if (v === 'sundial') return !has('r18_shutter_open') ? h('r18_tapDimSundial',24,8,52,84,'action') : h('r18_openSundial',24,8,52,84,'action');
      if (v === 'ropes') return h('r18_openBells',14,12,72,52,'action') + (has('r18_bells_solved') && !has('r18_weight_taken') ? h('r18_takeWeight',38,66,24,24,'grab') : '');
      if (v === 'trapdoor') {
        if (!has('r18_weight_in') && !has('r18_trapdoor_open')) return h('r18_hookWeight',38,36,24,34,'action');
        if (has('r18_weight_in') && !has('r18_trapdoor_open')) return h('r18_releaseCleat',38,36,24,34,'action');
        return h('finishEscape',26,12,48,78,'action');
      }
    }
    return '';
  }

  function getNextHint(state, has, L) {
    const r = state.room;
    if (r === 11) {
      if (!has('r11_tongs_taken')) return { text: L('Zoom into the left tokonoma alcove and pick up the Iron Hibashi Tongs.', '点左侧壁龛放大，拾取锻铁火箸。'), spot: { view:'room', x:19, y:44 } };
      if (!has('r11_shoji_open')) return { text: L('Zoom into the center shoji shutter and slide it open (Pine → Crane → Plum → Bamboo).', '点中央障子窗推开，看投影顺序（松→鹤→梅→竹）。'), spot: { view:'room', x:50, y:36 } };
      if (!has('r11_tongs_in') && !has('r11_hearth_steam')) return { text: L('Zoom into the sunken hearth, pick Hibashi Tongs, and place them in the ash pit.', '点下方地炉放大，选中「铁制火箸」放入炭灰。'), spot: { view:'room', x:41, y:84 } };
      if (!has('r11_hearth_steam')) return { text: L('Tap the Hibashi Tongs again to rake glowing coals and steam the overhead scroll!', '再点一下火箸拨旺炭火烧沸铁壶熏显挂轴！'), spot: { view:'hearth', x:50, y:74 } };
      if (!has('r11_goban_open')) return { text: L('Zoom into the kaya Go table: Pine=7, Crane=4, Plum=5, Bamboo=3 → Enter 7453!', '点围棋盘：松7、鹤4、梅5、竹3 → 侧锁输入 7453！'), spot: { view:'room', x:66, y:76 } };
      if (!has('r11_key_taken')) return { text: L('Take the Hinoki Mortise Key from the opened Go table drawer.', '拾取棋盘抽屉弹出的桧木暗锁匙。'), spot: { view:'goban', x:52, y:78 } };
      if (!has('r11_door_key_in')) return { text: L('Zoom into the far-right cedar fusuma door, pick Fusuma Key, and insert it.', '点最右侧推拉门放大，选中「桧木暗锁匙」插进铁栓槽。'), spot: { view:'room', x:90, y:46 } };
      return { text: L('Tap the inserted Fusuma Key to slide open the tea room door!', '再点一下钥匙滑开障子门逃脱！'), spot: { view:'door', x:50, y:56 } };
    }
    if (r === 12) {
      if (!has('r12_corset_open')) return { text: L('Zoom into the left corset mannequin and untangle silk ribbons top-to-bottom: R1 → L2 → L1 → R2.', '点左侧人台放大，按序解开丝带：R1 → L2 → L1 → R2。'), spot: { view:'room', x:14, y:64 } };
      if (!has('r12_wrench_taken')) return { text: L('Grab the Brass Mirror Wrench freed from the corset (and study the aria score on the right!).', '拾取黄铜镜铰扳手（顺便查看右侧高音谱号乐谱）。'), spot: { view:'costume', x:28, y:58 } };
      if (!has('r12_wrench_in') && !has('r12_vanity_freed')) return { text: L('Zoom into the 3-wing vanity mirror, pick Mirror Wrench, and clamp it onto the hinge.', '点中央三折镜放大，选中「黄铜镜铰扳手」卡住铰链。'), spot: { view:'room', x:44, y:60 } };
      if (!has('r12_vanity_freed')) return { text: L('Tap the clamped Mirror Wrench again to loosen the vanity mirror hinges.', '再点一下扳手拧松三折镜翼铰链。'), spot: { view:'vanity', x:38, y:48 } };
      if (!has('r12_mirrors_aligned')) return { text: L('Set the 3 vanity wings to +30° / 0° / -30° to focus the spotlight onto the wall mask!', '将三面镜翼调至 +30° / 0° / -30° 反射强光到金面具！'), spot: { view:'vanity', x:50, y:48 } };
      if (!has('r12_mask_unlocked')) return { text: L('Zoom into the glowing Venetian mask! Dyad semitones C4-G4(7), D4-F4(3), E4-A4(5), F4-B4(6) → Enter 7356!', '点金面具放大！四组双音半音跨度为 7、3、5、6 → 输入 7356！'), spot: { view:'room', x:66, y:36 } };
      if (!has('r12_key_taken')) return { text: L('Grab the Baroque Stage Key inside the Venetian mask safe.', '拾取面具暗格里的歌剧舞台金钥匙。'), spot: { view:'mask', x:65, y:56 } };
      if (!has('r12_door_key_in')) return { text: L('Zoom into the gilded ivory backstage door, pick Stage Key, and insert it.', '点右侧镀金大门放大，选中「歌剧舞台金钥匙」插进锁孔。'), spot: { view:'room', x:85, y:54 } };
      return { text: L('Tap the inserted Stage Key to unlock the Venetian opera backstage door!', '再点一下钥匙打开歌剧院后台大门！'), spot: { view:'door', x:40, y:55 } };
    }
    if (r === 13) {
      if (!has('r13_reel_taken') || !has('r13_kit_taken')) return { text: L('Zoom into the lower-left rewind bench and collect BOTH Snapped Reel and Splice Kit.', '点左下角接片台放大，拾取「断裂胶片盘」与「胶水剪接器」。'), spot: { view:'room', x:16, y:75 } };
      if (!has('r13_film_repaired')) return { text: L('Tap 🔍 on Snapped Reel, align all optical tracks LEFT in order K+0048→0096, pick Splice Kit, and splice!', '点道具栏「断裂胶片盘」🔍，全翻至左声轨按 K+0048→0096 排序，再选剪接器粘接！'), spot: null };
      if (!has('r13_reel_in')) return { text: L('Zoom into the Simplex projector, pick Spliced Reel, and mount it on the upper spindle.', '点中央放映机放大，选中「修复放映胶片盘」装上主轴。'), spot: { view:'room', x:44, y:52 } };
      if (!has('r13_proj_running')) return { text: L('Tap the mounted reel again to ignite the carbon arc!', '再点一下主轴胶片盘点燃碳弧灯开映！'), spot: { view:'projector', x:47, y:16 } };
      if (!has('r13_key_taken')) return { text: L('Pick up the Fire-Door Booth Key in the projector take-up tray.', '拾取放映机下方收片槽里的防火门钥匙。'), spot: { view:'projector', x:52, y:78 } };
      if (!has('r13_guard_open')) return { text: L('16 fr/ft on porthole slates: (12×16)/24=8, (3×16)/16=3, (9×16)/24=6, (5×16)/16=5 → Enter 8365 on door guard!', '每英尺 16 帧换算观察窗四组片头得 8365！在门锁输入 8365！'), spot: { view:'room', x:86, y:54 } };
      if (!has('r13_door_key_in')) return { text: L('Pick Booth Key in toolbox and insert it into the fire-door keyhole.', '选中「放映室防火门钥匙」插进露出的锁孔。'), spot: { view:'door', x:68, y:72 } };
      return { text: L('Tap the inserted Booth Key to swing open the cinema booth door!', '再点一下钥匙推开放映室防火铁门！'), spot: { view:'door', x:68, y:72 } };
    }
    if (r === 14) {
      if (!has('r14_heatgun_taken')) return { text: L('Zoom into the left steel utility rack and grab the red 220V Heat Gun.', '点左侧钢壁挂架放大，取下 220V 工业热风枪。'), spot: { view:'room', x:16, y:46 } };
      if (!has('r14_power_on')) return { text: L('Zoom into the dual-bus control panel: Bus A = 25+80+115 (220V), Bus B = 15+40+55 (110V)!', '点双母线配电屏放大：Bus A = 25+80+115 (220V)，Bus B = 15+40+55 (110V)！'), spot: { view:'room', x:39, y:58 } };
      if (!has('r14_locker_open')) return { text: L('Window Morse beacon ....- / ----. / ..--- / --... = 4927! Enter 4927 on the left steel locker.', '窗外摩斯灯塔破译为 4927！在左侧应急钢柜输入 4927。'), spot: { view:'room', x:16, y:46 } };
      if (!has('r14_key_taken')) return { text: L('Grab the brass Hatch Key inside the unlocked steel locker.', '拾取应急钢柜里的缆车站舱门钥匙。'), spot: { view:'gear', x:70, y:56 } };
      if (!has('r14_heatgun_in') && !has('r14_door_thawed')) return { text: L('Zoom into the ice-sealed exit hatch, pick 220V Heat Gun, and plug it in.', '点右侧冰封舱门放大，选中「220V 工业热风枪」接电对准冰锁。'), spot: { view:'room', x:90, y:52 } };
      if (!has('r14_door_thawed')) return { text: L('Tap the plugged-in Heat Gun again to melt the glacial ice!', '再点一下热风枪吹化挂锁上的厚冰块！'), spot: { view:'door', x:58, y:56 } };
      if (!has('r14_door_key_in')) return { text: L('Pick Hatch Key in toolbox and insert it into the thawed padlock.', '选中「缆车站舱门钥匙」插进融冰后的挂锁孔。'), spot: { view:'door', x:49, y:58 } };
      return { text: L('Tap the inserted Hatch Key to open the Alpine cable-car hatch!', '再点一下钥匙打开雪山缆车站舱门！'), spot: { view:'door', x:49, y:58 } };
    }
    if (r === 15) {
      if (!has('r15_ink_taken')) return { text: L('Zoom into the left bench — grab Black Ink Tin & spot the 4 upside-down mirrored sorts (K·E·R·N).', '点左侧拼版台——拾取黑墨盒，并辨认镜像铅字中倒置的四个字母 K·E·R·N。'), spot: { view:'room', x:16, y:74 } };
      if (!has('r15_typecase_open')) return { text: L('Zoom into the oak California typecase and dial KERN on the 4-ring cylinder!', '点活字木柜放大，拨出字母密码 KERN！'), spot: { view:'room', x:42, y:58 } };
      if (!has('r15_brayer_taken')) return { text: L('Take the Dry Rubber Brayer from the unlocked typecase drawer.', '拾取活字柜抽屉里的干橡胶滚筒。'), spot: { view:'typecase', x:50, y:54 } };
      if (!has('r15_brayer_inked')) return { text: L('Tap 🔍 on Dry Brayer in toolbox, then pick Black Ink Tin and tap the roller!', '点道具栏「干橡胶滚筒」🔍，再选「印刷黑墨盒」点击滚筒蘸墨！'), spot: null };
      if (!has('r15_press_inked') && !has('r15_press_pulled')) return { text: L('Zoom into the Albion proof press, pick Inked Brayer, and ink the copper bed.', '点阿尔比恩打样机放大，选中「蘸墨滚筒」涂黑铜版。'), spot: { view:'room', x:64, y:58 } };
      if (!has('r15_press_pulled')) return { text: L('Tap the press lever again to print the 36 PT proof & drop the Shop Key!', '再点一下拉动铸铁压印手柄，印出清样并弹出铁门钥匙！'), spot: { view:'press', x:53, y:74 } };
      if (!has('r15_key_taken')) return { text: L('Grab the Shop Key on the press tray (and inspect the 36 PT proof above!).', '拾取印刷机铁门钥匙（并查看上方 36 PT 清样）。'), spot: { view:'press', x:53, y:76 } };
      if (!has('r15_shield_open')) return { text: L('36 PT ÷ lines: ¶=9, §=6, †=4, ‡=3. Remap to † ¶ ‡ § → Enter 4936 on the carriage door!', '36 PT 除以行数得 ¶=9、§=6、†=4、‡=3，按 † ¶ ‡ § 顺序输入 4936！'), spot: { view:'room', x:88, y:54 } };
      if (!has('r15_door_key_in')) return { text: L('Pick Shop Key in toolbox and insert it into the carriage door keyhole.', '选中「印刷坊铁门钥匙」插进露出的锁孔。'), spot: { view:'door', x:65, y:62 } };
      return { text: L('Tap the inserted Shop Key to step out onto Victorian Fleet Street!', '再点一下钥匙步出舰队街活字印刷坊！'), spot: { view:'door', x:65, y:62 } };
    }
    if (r === 16) {
      if (!has('r16_hourglass_solved')) return { text: L('Field table hourglasses: Flip Both → Advance(4m) → Flip B → Advance(7m) → Flip A → Advance(8m) → Flip A → Advance(9m)!', '测绘台双沙漏：双翻→推进(4分)→翻B→推进(7分)→翻A→推进(8分)→翻A→推进(精准9分)！'), spot: { view:'room', x:16, y:72 } };
      if (!has('r16_needle_taken')) return { text: L('Zoom into the unlatched expedition trunk and take the Compass Needle.', '点已解锁的探险皮箱放大，拾取磁化罗盘指针。'), spot: { view:'room', x:43, y:74 } };
      if (!has('r16_needle_in')) return { text: L('Zoom into the sunlit brass azimuth compass, pick Compass Needle, and seat it on the pivot.', '点阳光照亮的黄铜罗盘放大，选中「磁化罗盘指针」装上中心轴。'), spot: { view:'room', x:64, y:64 } };
      if (!has('r16_compass_open')) return { text: L('Egyptian bearings 248°/133°/318° minus +13° E declination → Set vanes to 235° / 120° / 305°!', '古埃及真方位角 248°/133°/318° 减东偏 13° → 设定 235° / 120° / 305°！'), spot: { view:'compass', x:49, y:34 } };
      if (!has('r16_key_taken')) return { text: L('Take the brass Oasis Key from the compass pedestal drawer.', '拾取罗盘底座弹出的绿洲营门钥匙。'), spot: { view:'compass', x:57, y:74 } };
      if (!has('r16_door_key_in')) return { text: L('Zoom into the timber oasis door, pick Oasis Key, and insert it.', '点右侧绿洲木门放大，选中「绿洲营门钥匙」插进锁孔。'), spot: { view:'room', x:86, y:52 } };
      return { text: L('Tap the inserted Oasis Key to step out into the sunlit Sahara oasis!', '再点一下钥匙推开木门步入撒哈拉阳光绿洲！'), spot: { view:'door', x:65, y:59 } };
    }
    if (r === 17) {
      if (!has('r17_pin_taken')) return { text: L('Zoom into the far-left chart console and pick up the Steel Shear Pin.', '点最左侧海图工作台放大，拾取高强钢剪切销。'), spot: { view:'room', x:17, y:56 } };
      if (!has('r17_pressure_ok')) return { text: L('Zoom into the center-left pressure manifold and set valves V1=3, V2=4, V3=2 (all gauges = 15 bar)!', '点中左侧三罐压力阀组放大，调至 V1=3、V2=4、V3=2（三表同达 15 bar）！'), spot: { view:'room', x:35, y:46 } };
      if (!has('r17_locker_open')) return { text: L('CRT sonar trilateration: A=(5,7), B=(4,6) → Enter 5746 on the far-left console steel locker!', '荧光声呐三圆交汇定位 A=(5,7)、B=(4,6) → 在最左侧钢柜输入 5746！'), spot: { view:'room', x:54, y:52 } };
      if (!has('r17_wheel_taken')) return { text: L('Take the Cast-Iron Hatch Wheel from the opened equipment locker.', '拾取设备柜里的重型铸铁舱门手轮。'), spot: { view:'console', x:68, y:56 } };
      if (!has('r17_wheel_pinned')) return { text: L('Tap 🔍 on Hatch Wheel in toolbox, pick Shear Pin, and tap the hub to assemble Pinned Wheel!', '点道具栏「铸铁手轮」🔍，再选「高强钢剪切销」点击轮毂组装成「装销水密手轮」！'), spot: null };
      if (!has('r17_wheel_in')) return { text: L('Zoom into the right circular pressure hatch, pick Pinned Wheel, and mount it.', '点右侧圆形水密舱门放大，选中「装销水密手轮」装上花键轴。'), spot: { view:'room', x:80, y:54 } };
      return { text: L('Tap the mounted Pinned Wheel to spin open the bathysphere hatch!', '再点一下手轮逆时针旋开深海潜水球舱门！'), spot: { view:'hatch', x:50, y:50 } };
    }
    if (r === 18) {
      if (!has('r18_crank_taken')) return { text: L('Zoom into the left stained-glass rose window wall and pick up the Iron Louvre Crank.', '点左侧玫瑰花窗墙放大，拾取石台上的锻铁百叶摇柄。'), spot: { view:'room', x:17, y:38 } };
      if (!has('r18_crank_in') && !has('r18_shutter_open')) return { text: L('Pick Louvre Crank in toolbox and fit it onto the square gearbox under the rose window.', '选中「锻铁百叶摇柄」套上玫瑰花窗下方齿轮箱。'), spot: { view:'shutter', x:50, y:65 } };
      if (!has('r18_shutter_open')) return { text: L('Tap the mounted Louvre Crank again to swing open the stained-glass shutters!', '再点一下摇柄摇开彩绘花窗防风百叶！'), spot: { view:'shutter', x:50, y:65 } };
      if (!has('r18_bells_solved')) return { text: L('Sundial 72°(D) +144°,-72°,+144°,+72° → D-G-E-A-C! By bell diameter, pull ropes 4 → 1 → 5 → 3 → 2!', '日晷模运算得 D-G-E-A-C！按铜钟口径音高拉动钟绳 4 → 1 → 5 → 3 → 2！'), spot: { view:'room', x:62, y:36 } };
      if (!has('r18_weight_taken')) return { text: L('Pick up the Lead Counterweight Block dropped below the bell ropes.', '拾取钟绳下方落出的八角铅配重块。'), spot: { view:'ropes', x:50, y:78 } };
      if (!has('r18_weight_in')) return { text: L('Zoom into the bottom-right oak floor trapdoor, pick Lead Weight, and hook it onto the pulley.', '点右下角橡木活板门放大，选中「八角铅配重块」挂上滑轮铁钩。'), spot: { view:'room', x:80, y:80 } };
      return { text: L('Tap the hooked Lead Weight to release the cleat and hoist the trapdoor open!', '再点一下铅配重块松开卡销拉起活板门逃脱！'), spot: { view:'trapdoor', x:50, y:36 } };
    }
    return null;
  }

  function renderOverlay(ctx) {
    const { state, has, L, ITEMS } = ctx;
    const ov = state.overlay;
    if (!ov) return null;

    // W2.1 Room 11: 9x9 Kaya Go Board SVG
    if (ov === 'r11Goban') {
      const whites = [[1,1],[1,2],[1,3],[2,1],[2,2], [1,8],[1,9],[2,9], [7,1],[7,2],[8,1],[8,2],[9,1],[9,2],[9,3], [8,8],[8,9],[9,8],[9,9]];
      const blacks = [[1,4],[3,1],[3,2], [1,7],[3,9], [6,1],[6,2],[7,3],[9,4], [7,8],[7,9],[9,7]];
      const atari = [[2,3],[2,8],[8,3],[8,7]];
      const pad = 22, step = 29;
      let lines = '';
      for (let i = 0; i < 9; i++) {
        const d = pad + i * step;
        lines += `<line x1="${d}" y1="${pad}" x2="${d}" y2="${pad + 8 * step}" stroke="#3a250d" stroke-width="1.2"/>`;
        lines += `<line x1="${pad}" y1="${d}" x2="${pad + 8 * step}" y2="${d}" stroke="#3a250d" stroke-width="1.2"/>`;
      }
      const stones = [
        ...whites.map(([r,c]) => `<circle cx="${pad+(c-1)*step}" cy="${pad+(r-1)*step}" r="11.5" fill="url(#wStone)" stroke="#444" stroke-width="0.9"/>`),
        ...blacks.map(([r,c]) => `<circle cx="${pad+(c-1)*step}" cy="${pad+(r-1)*step}" r="11.5" fill="url(#bStone)"/>`),
        ...atari.map(([r,c]) => `<circle cx="${pad+(c-1)*step}" cy="${pad+(r-1)*step}" r="7.5" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>`)
      ].join('');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:420px;">
        <div class="modal-hd"><strong>⚫ ${L('Kaya 9×9 Go Board (Goban)','榧木 9×9 围棋盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 276 276" style="width:276px;height:276px;border-radius:10px;border:4px solid #5c3a14;background:linear-gradient(135deg,#deb05f,#be8d3d);">
            <defs>
              <radialGradient id="wStone" cx="35%" cy="30%"><stop offset="0%" stop-color="#fff"/><stop offset="100%" stop-color="#cbc7be"/></radialGradient>
              <radialGradient id="bStone" cx="35%" cy="30%"><stop offset="0%" stop-color="#555"/><stop offset="100%" stop-color="#0a0a0a"/></radialGradient>
            </defs>
            <text x="64" y="114" font-size="16">🌸</text><text x="196" y="114" font-size="16">🎋</text>
            <text x="64" y="174" font-size="16">🌲</text><text x="196" y="174" font-size="16">🦢</text>
            ${lines}
            <circle cx="${pad+4*step}" cy="${pad+4*step}" r="3.2" fill="#2c1b08"/>
            ${stones}
          </svg>
          <div style="font-size:11.5px;color:var(--gold);font-weight:700;">🌸 ${L('Top-L','左上')} · 🎋 ${L('Top-R','右上')} · 🌲 ${L('Bot-L','左下')} · 🦢 ${L('Bot-R','右下')}</div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Each corner White chain sits in atari (1 red dashed liberty left). Count how many White stones Black captures in each crest sector.','四个角落的白棋均仅剩最后一口气（红虚线）。分别数出黑棋落子后各角提掉的白子枚数。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收回视线')}</button>
        </div>
      </div></div>`;
    }

    // W2.2 Room 12: Corset Ribbon Untangling (R1 -> L2 -> L1 -> R2)
    if (ov === 'r12Corset') {
      const pulled = new Set(state.r12RibbonSeq);
      const seg = (x1, y1, x2, y2, col, lbl) => pulled.has(lbl) ? '' :
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#120306" stroke-width="20" stroke-linecap="round"/>` +
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="13" stroke-linecap="round"/>` +
        `<rect x="${x1-15}" y="${y1-10}" width="30" height="20" rx="10" fill="#fff"/>` +
        `<text x="${x1}" y="${y1+4}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#111" font-family="monospace">${lbl}</text>`;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:420px;">
        <div class="modal-hd"><strong>🎀 ${L('Venetian Satin Corset Weave','威尼斯缎面束身衣丝带结')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Trace the over/under ribbon crossings! Pull ONLY the unobstructed topmost strand first.','观察四股丝带的上下压叠关系！每次必须先抽出最上层无遮挡的那一股。')}</div>
          <svg viewBox="0 0 312 214" style="width:312px;height:214px;border-radius:12px;background:linear-gradient(180deg,#570f1a,#30080f);border:1.5px solid rgba(217,173,82,.5);">
            ${seg(248, 174, 68, 88, '#b88533', 'R2')}
            ${seg(64, 54, 244, 144, '#e6bd5c', 'L1')}
            ${seg(64, 174, 244, 54, '#e04d5c', 'L2')}
            ${seg(248, 44, 68, 146, '#fadba0', 'R1')}
          </svg>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;">
            ${['L1','R1','L2','R2'].map(t => {
              const d = pulled.has(t);
              return `<button class="top-btn" style="height:40px;font-family:monospace;font-weight:900;${d?'background:#4ade80;color:#08120c;':''}" data-act="r12Rib:${t}" ${d?'disabled':''}>${d?'✓ ':''}${t}</button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            <button class="btn-secondary" data-act="r12RibReset">${L('Reset Knot','重置丝带')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W2.3 Room 12: 3-Wing Vanity Mirrors (+30 / 0 / -30)
    if (ov === 'r12VanityMirrors') {
      const [aL, aC, aR] = state.r12Mirrors;
      const hitC = aL === 30, hitR = hitC && aC === 0, hitM = hitR && aR === -30;
      const rad1 = (2 * aL) * Math.PI / 180;
      const cPt = hitC ? [185, 42] : [75 + 110 * Math.sin(rad1), 86 - 110 * Math.cos(rad1)];
      let pts = `75,175 75,86 ${cPt[0].toFixed(1)},${cPt[1].toFixed(1)}`;
      if (hitC) {
        const out2 = (120 + 2 * aC) * Math.PI / 180;
        const rPt = hitR ? [295, 86] : [185 + 115 * Math.sin(out2), 42 - 115 * Math.cos(out2)];
        pts += ` ${rPt[0].toFixed(1)},${rPt[1].toFixed(1)}`;
        if (hitR) {
          const out3 = (180 + 2 * (aR + 30)) * Math.PI / 180;
          const mPt = hitM ? [295, 175] : [295 + 100 * Math.sin(out3), 86 - 100 * Math.cos(out3)];
          pts += ` ${mPt[0].toFixed(1)},${mPt[1].toFixed(1)}`;
        }
      }
      const names = [L('Left Wing','左镜翼'), L('Center Mirror','中镜面'), L('Right Wing','右镜翼')];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🪞 ${L('3-Wing Vanity Optical Alignment','三折梳妆镜反射光路校准')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 370 204" style="width:100%;max-width:370px;height:204px;border-radius:12px;background:#140d12;border:1.2px solid rgba(224,184,92,.4);">
            <polyline points="${pts}" fill="none" stroke="#ffdb5c" stroke-width="3" stroke-linecap="round"/>
            <g transform="translate(75,86) rotate(${aL})"><rect x="-29" y="-3" width="58" height="6" rx="2" fill="#38bdf8"/></g>
            <g transform="translate(185,42) rotate(${aC})"><rect x="-34" y="-3" width="68" height="6" rx="2" fill="#38bdf8"/></g>
            <g transform="translate(295,86) rotate(${aR})"><rect x="-29" y="-3" width="58" height="6" rx="2" fill="#38bdf8"/></g>
            <text x="75" y="192" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="800">💡 0° N</text>
            <text x="295" y="192" text-anchor="middle" fill="${hitM?'#4ade80':'#fb923c'}" font-size="10.5" font-weight="800">🎭 MASK</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${[0,1,2].map(i => `<div style="padding:8px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);text-align:center;">
              <div style="font-size:10.5px;color:var(--muted);">${names[i]}</div>
              <div style="font-size:18px;font-weight:900;font-family:monospace;color:var(--gold);margin:4px 0;">${state.r12Mirrors[i]>0?'+':''}${state.r12Mirrors[i]}°</div>
              <div style="display:flex;gap:5px;justify-content:center;">
                <button class="top-btn" data-act="r12Mir:${i}:-15">−15°</button>
                <button class="top-btn" data-act="r12Mir:${i}:15">+15°</button>
              </div>
            </div>`).join('')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W2.4 Room 12: Treble-Clef Aria Score SVG
    if (ov === 'r12AriaScore') {
      const bars = [['I',-2,2],['II',-1,1],['III',0,3],['IV',1,4]];
      let staff = '';
      for (let l = 0; l < 5; l++) staff += `<line x1="14" y1="${62+l*12}" x2="376" y2="${62+l*12}" stroke="#38291a" stroke-width="1.2"/>`;
      for (let b = 1; b < 4; b++) staff += `<line x1="${74+b*75}" y1="62" x2="${74+b*75}" y2="110" stroke="#38291a" stroke-width="1.2"/>`;
      const notes = bars.map(([rom, n1, n2], idx) => {
        const bx = 92 + idx * 75, y1 = 110 - n1 * 6, y2 = 110 - n2 * 6;
        return `<text x="${bx+18}" y="28" text-anchor="middle" font-size="11.5" font-weight="900" fill="#a62424">${rom}</text>` +
          (n1 === -2 ? `<line x1="${bx-11}" y1="${y1}" x2="${bx+11}" y2="${y1}" stroke="#38291a" stroke-width="1.5"/>` : '') +
          `<path d="M ${bx} ${y1-12} Q ${bx+17} ${Math.min(y1,y2)-28} ${bx+34} ${y2-12}" fill="none" stroke="#c72424" stroke-width="2.1"/>` +
          `<ellipse cx="${bx}" cy="${y1}" rx="6.5" ry="4.7" transform="rotate(-16 ${bx} ${y1})" fill="#241a12"/>` +
          `<line x1="${bx+6}" y1="${y1}" x2="${bx+6}" y2="${y1-28}" stroke="#241a12" stroke-width="1.6"/>` +
          `<ellipse cx="${bx+34}" cy="${y2}" rx="6.5" ry="4.7" transform="rotate(-16 ${bx+34} ${y2})" fill="#241a12"/>` +
          `<line x1="${bx+40}" y1="${y2}" x2="${bx+40}" y2="${y2-28}" stroke="#241a12" stroke-width="1.6"/>`;
      }).join('');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🎼 ${L("Prima Donna's Treble Aria",'首席女高音高音谱号手稿')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:12px;border-radius:10px;background:linear-gradient(135deg,#f7f0de,#e3d6bd);text-align:center;">
            <div style="font-size:10px;font-weight:800;letter-spacing:1.6px;color:#614224;margin-bottom:4px;">ATTO II · C MAJOR (NO SHARPS / FLATS)</div>
            <svg viewBox="0 0 390 146" style="width:100%;height:146px;">
              ${staff}
              <text x="20" y="106" font-size="60" fill="#2e2114">𝄞</text>
              ${notes}
            </svg>
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Four crimson-slurred dyad bars on a standard Treble Clef staff (bottom line = E4, middle C4 on ledger line below).','标准高音谱号 C 大调乐谱上的四组红连音双音（下加一线为中央 C4，第一线为 E4）。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Put Down Score','收起乐谱')}</button>
        </div>
      </div></div>`;
    }

    // W2.5 Room 13: 35mm Film Splicer
    if (ov === 'inspectFilmReel') {
      const codes = ['K+0048','K+0064','K+0080','K+0096'];
      const holdKit = state.selected === 'spliceKit';
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:455px;">
        <div class="modal-hd"><strong>🎞️ ${L('35mm Griswold Film Splicer','35mm 电影胶片剪接台')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Flip inverted strips so the cyan optical soundtrack runs unbroken on the LEFT, and sort ascending Keykode (1 FT between cuts).','翻转倒置胶片使青色光学声轨全在左侧，并按边码递增排列（相邻刻度间隔 1 FT）。')}</div>
          <div style="display:flex;flex-direction:column;gap:6px;width:100%;">
            ${[0,1,2,3].map(slot => {
              const code = codes[state.r13StripOrder[slot]], fl = state.r13StripFlipped[slot];
              return `<div style="display:flex;gap:6px;align-items:center;">
                <div style="flex:1;height:38px;display:flex;align-items:center;border-radius:6px;overflow:hidden;background:#242220;border:1px solid rgba(255,255,255,.2);">
                  ${!fl ? '<div style="width:8px;height:100%;background:#38bdf8;"></div>' : ''}
                  <div style="flex:1;display:flex;justify-content:space-between;align-items:center;padding:0 10px;">
                    <strong style="font-family:monospace;color:var(--gold);">🎞 ${code}</strong>
                    <span style="font-size:10px;font-weight:800;color:${fl?'#fb923c':'#4ade80'};">${fl ? L('TRACK RIGHT ⚠','声轨在右 ⚠') : L('TRACK LEFT ✓','左声轨 ✓')}</span>
                  </div>
                  ${fl ? '<div style="width:8px;height:100%;background:#fb923c;"></div>' : ''}
                </div>
                <button class="top-btn" data-act="r13Flip:${slot}">↺</button>
                <button class="top-btn" data-act="r13Swap:${slot}:${slot-1}" ${slot===0?'disabled':''}>↑</button>
                <button class="top-btn" data-act="r13Swap:${slot}:${slot+1}" ${slot===3?'disabled':''}>↓</button>
              </div>`;
            }).join('')}
          </div>
          <div style="font-size:11px;color:#93c5fd;font-weight:700;">📏 ${L('Engraved Splicer Gauge: Each consecutive Keykode mark = exactly 1 FT','钢台刻度：相邻边码刻线间距 = 恰好 1 英尺 (1 FT)')}</div>
          <div style="display:flex;gap:10px;">
            <button class="btn-primary" data-act="r13_spliceFilm">${holdKit ? L('✋ Cement Splice Now!','✋ 立即涂胶粘接！') : L('Cement Splice (Pick Kit)','涂胶粘接（先选剪接器）')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W2.6 Room 13: Projected Slates
    if (ov === 'r13PortholeSlates') {
      const slates = [['SLATE I','12 FT','24 FPS'],['SLATE II','3 FT','16 FPS'],['SLATE III','9 FT','24 FPS'],['SLATE IV','5 FT','16 FPS']];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:440px;">
        <div class="modal-hd"><strong>📽️ ${L('Projected Cinema Test Slates','银幕放映测试片头')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;padding:12px;background:#050505;border-radius:10px;border:1.5px solid rgba(255,255,255,.22);">
            ${slates.map(([t,f,fps]) => `<div style="padding:14px 8px;border-radius:8px;background:linear-gradient(180deg,#efefef,#ccc);color:#111;text-align:center;border:2px solid #000;">
              <div style="font-size:10px;font-weight:800;letter-spacing:1.4px;opacity:.65;">${t}</div>
              <div style="font-size:22px;font-weight:900;font-family:monospace;margin:4px 0;">${f}</div>
              <div style="font-size:12.5px;font-weight:800;font-family:monospace;color:#333;">@ ${fps}</div>
            </div>`).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Convert each slate into exact playback SECONDS using the frames-per-foot rate deduced on the 35mm splicer.','利用 35mm 剪接台推算出的每英尺帧数，换算四组测试片头的精确放映秒数（SEC）。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收回视线')}</button>
        </div>
      </div></div>`;
    }

    // W2.7 Room 14: Dual-Bus Voltmeter Partition (220V / 110V)
    if (ov === 'r14DualBus') {
      const ratings = [15, 25, 40, 55, 80, 115];
      const busA = ratings.reduce((s, v, i) => s + (state.r14BusSwitches[i] === 1 ? v : 0), 0);
      const busB = ratings.reduce((s, v, i) => s + (state.r14BusSwitches[i] === -1 ? v : 0), 0);
      const meter = (lbl, cur, tgt, col) => {
        const ok = cur === tgt, pct = Math.min(100, Math.round(cur * 100 / tgt));
        const c = ok ? '#4ade80' : (cur > tgt ? '#f87171' : col);
        return `<div style="flex:1;padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${ok?'#4ade80':'rgba(255,255,255,.18)'};text-align:center;">
          <div style="font-size:9.5px;font-weight:800;color:var(--muted);">${lbl}</div>
          <div style="font-size:18px;font-weight:900;font-family:monospace;color:${c};margin:4px 0;">${cur}V / ${tgt}V</div>
          <div style="height:8px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden;"><div style="width:${pct}%;height:100%;background:${c};"></div></div>
        </div>`;
      };
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>⚡ ${L('Dual-Bus Alpine Switchboard','雪峰双母线电压配电屏')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Tap each transformer toggle: OFF → BUS A (220V) → BUS B (110V). Balance BOTH buses simultaneously!','点击拨片在「断开 → 母线 A (220V) → 母线 B (110V)」间切换，使双母线同时精确平衡！')}</div>
          <div style="display:flex;gap:12px;width:100%;">${meter('BUS A (HEATER)', busA, 220, '#f5b847')}${meter('BUS B (BEACON)', busB, 110, '#5cc7fa')}</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${ratings.map((v, i) => {
              const st = state.r14BusSwitches[i];
              const bg = st === 1 ? '#f0b848' : (st === -1 ? '#5cc7fa' : 'rgba(255,255,255,.08)');
              const fg = st === 0 ? '#fff' : '#0b0a08';
              const bd = st === 1 ? 'BUS A ▲' : (st === -1 ? 'BUS B ▼' : 'OFF');
              return `<button class="top-btn" style="height:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:${bg};color:${fg};" data-act="r14Bus:${i}">
                <strong style="font-size:16px;font-family:monospace;">${v}V</strong>
                <span style="font-size:9.5px;font-weight:800;opacity:.85;">${bd}</span>
              </button>`;
            }).join('')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W2.8 Room 14: Morse Beacon Window (4927)
    if (ov === 'r14MorseWindow') {
      const groups = ['· · · · —', '— — — — ·', '· · — — —', '— — · · ·'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:445px;">
        <div class="modal-hd"><strong>📡 ${L('Ridge Pylon Morse Beacon','雪峰信号塔摩斯灯标')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:14px 10px;border-radius:12px;background:linear-gradient(180deg,#0d1a2e,#192942);text-align:center;">
            <div style="width:22px;height:22px;border-radius:50%;background:#ef4444;box-shadow:0 0 18px #ef4444;margin:0 auto 12px;"></div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;">
              ${groups.map((g, i) => `<div style="padding:8px 4px;border-radius:8px;background:rgba(239,68,68,.16);border:1px solid rgba(239,68,68,.45);">
                <div style="font-size:9.5px;color:rgba(255,255,255,.55);font-weight:700;">#${i+1}</div>
                <div style="font-size:12.5px;font-weight:900;font-family:monospace;color:#fca5a5;margin-top:3px;">${g}</div>
              </div>`).join('')}
            </div>
          </div>
          <div style="width:100%;padding:10px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(224,184,92,.4);text-align:center;">
            <div style="font-size:10px;letter-spacing:1.4px;color:var(--gold);font-weight:800;">${L('SURVIVING BRASS RADIO BEZEL STAMPS','窗框残留黄铜电报刻度')}</div>
            <div style="font-size:15px;font-weight:900;font-family:monospace;margin-top:4px;">1 = · — — — — &nbsp;&nbsp;&nbsp; 6 = — · · · ·</div>
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Deduce the cyclic 5-pulse International Morse numeral system from 1 & 6 to decode the 4-digit locker code.','根据残留的 1 与 6 规律推导出国际摩斯数字编码，破译 4 位应急钢柜密码。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','离开窗口')}</button>
        </div>
      </div></div>`;
    }

    // W2.9 Room 15: Horizontally Mirrored Lead Type Chase (KERN)
    if (ov === 'r15LeadType') {
      const rows = [['TOKENS',2],['LETTER',1],['PRESS',1],['ALBION',5]];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:440px;">
        <div class="modal-hd"><strong>🔩 ${L('Mirrored Lead-Type Chase','大理石拼版台铅字版')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:14px;border-radius:10px;background:#141619;border:3px solid #595959;display:flex;flex-direction:column;gap:8px;">
            ${rows.map(([w, tIdx], rIdx) => {
              const cells = w.split('').map((ch, cIdx) => {
                const sy = cIdx === tIdx ? -1 : 1;
                return `<div style="width:38px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:linear-gradient(135deg,#474747,#292929);border:1px solid rgba(255,255,255,.24);font-family:Georgia,serif;font-size:20px;font-weight:900;color:#dedede;transform:scale(-1,${sy});">${ch}</div>`;
              }).reverse().join('');
              return `<div style="display:flex;align-items:center;gap:6px;justify-content:center;"><span style="width:18px;font-size:11px;font-family:monospace;color:var(--muted);">${rIdx+1}</span>${cells}</div>`;
            }).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Metal letterpress type is cast horizontally mirrored right-to-left. In each of the 4 rows, exactly ONE sort is physically upside-down!','金属活字天然呈左右镜像倒排。四行铅字中，每行恰好有一枚被上下颠倒放反了！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','移开视线')}</button>
        </div>
      </div></div>`;
    }

    // W2.10 Room 15: 4-Ring Letter Lock (KERN)
    if (ov === 'r15LetterLock') {
      const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:400px;">
        <div class="modal-hd"><strong>🔐 ${L('Typecase Letter Cylinder','活字木柜四环字母锁')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:10px;justify-content:center;">
            ${[0,1,2,3].map(i => `<div style="display:flex;flex-direction:column;gap:6px;align-items:center;">
              <button class="top-btn" style="width:58px;height:32px;color:var(--gold);" data-act="r15Let:${i}:1">▲</button>
              <div style="width:58px;height:56px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:linear-gradient(180deg,#3d2e1a,#241a0f);border:1.8px solid #e0b257;font-family:Georgia,serif;font-size:28px;font-weight:900;color:#fad97a;">${alpha[state.r15LetterDials[i]]}</div>
              <button class="top-btn" style="width:58px;height:32px;color:var(--gold);" data-act="r15Let:${i}:-1">▼</button>
            </div>`).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Dial the 4 upside-down turned sorts from Rows 1–4 of the lead-type chase.','拨出拼版台 1–4 行中被上下放反的四个铅字字母。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W2.11 Room 15: Brayer Inking Combine
    if (ov === 'inspectBrayer') {
      const inked = has('r15_brayer_inked'), holdInk = state.selected === 'inkTin';
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:380px;">
        <div class="modal-hd"><strong>🖨️ ${L('Letterpress Rubber Brayer','印刷橡胶油墨滚筒')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div data-act="r15_coatBrayer" style="width:100%;padding:18px;border-radius:14px;background:rgba(255,255,255,.06);border:2px solid ${holdInk&&!inked?'#4ade80':'rgba(255,255,255,.18)'};text-align:center;cursor:pointer;">
            <img src="img/props/${inked?'prop_inked_brayer':'prop_dry_brayer'}.png" style="width:110px;height:110px;object-fit:contain;" alt=""/>
            <div style="font-size:12px;font-weight:800;margin-top:8px;color:${inked?'#4ade80':'var(--muted)'};">${inked ? L('COATED IN GLOSSY BLACK INK','已均匀裹满铅印黑油墨') : L('Bone-dry pale rubber roller','干净无墨的干橡胶滚筒')}</div>
          </div>
          <div style="font-size:12.5px;text-align:center;color:${holdInk?'var(--gold)':'var(--muted)'};font-weight:${holdInk?700:400};">${holdInk ? L('✋ Holding Black Ink Tin — tap the roller above to coat it!','✋ 已拿起黑墨盒 — 直接点击上方干滚筒蘸墨！') : L('Pick Black Ink Tin from the right toolbox first, then tap the dry roller above.','请先点右侧工具箱选中「印刷黑墨盒」，再点击上方滚筒蘸墨。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W2.12 Room 15: 36 PT Proof Specimen (¶=9, §=6, †=4, ‡=3 -> †¶‡§ = 4936)
    if (ov === 'r15ProofGauge') {
      const cols = [['¶',4],['§',6],['†',9],['‡',12]];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:440px;">
        <div class="modal-hd"><strong>📜 ${L('Fleet Street 36 PT Proof Sheet','舰队街 36 PT 打样清样')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;align-items:center;gap:10px;width:100%;padding:14px;border-radius:10px;background:#f5ede0;border:2px solid #222;color:#1a1510;">
            <div style="display:flex;flex-direction:column;align-items:center;color:#6b4014;">
              <strong style="font-size:12px;font-family:monospace;">36</strong><span style="font-size:9px;font-weight:800;">PT</span>
              <div style="width:4px;height:156px;background:#8c5c1f;margin-top:3px;"></div>
            </div>
            ${cols.map(([sym, cnt]) => {
              const hPx = Math.max(6, Math.floor((156 - (cnt - 1) * 2) / cnt));
              const bars = Array.from({ length: cnt }, () => `<div style="height:${hPx}px;background:#1f1d1a;border-radius:2px;"></div>`).join('');
              return `<div style="flex:1;text-align:center;">
                <div style="font-size:16px;font-weight:900;color:#a61f1f;margin-bottom:4px;">${sym}</div>
                <div style="height:156px;display:flex;flex-direction:column;justify-content:space-between;">${bars}</div>
                <div style="font-size:10px;font-weight:800;font-family:monospace;margin-top:5px;">${cnt} ${L('lines','行')}</div>
              </div>`;
            }).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Each stacked block spans the exact 36 PT brass rule. Divide 36 PT by line count, then match the door shield order!','四组铅字行高之和恰好都等于 36 PT。换算每个符号的磅值，再对照大门铭刻顺序输入！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Put Down Proof','收起清样')}</button>
        </div>
      </div></div>`;
    }

    // W2.13 Room 16: Dual 7m + 4m Hourglass State Machine (Target IX = 9m)
    if (ov === 'r16Hourglass') {
      const hgCol = (lbl, rem, cap) => {
        const tf = Math.round((rem / cap) * 100), bf = 100 - tf;
        return `<div style="padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.16);text-align:center;width:106px;">
          <div style="font-size:11px;font-weight:800;color:var(--gold);margin-bottom:6px;">${lbl}</div>
          <div style="width:68px;height:50px;margin:0 auto;border-radius:6px;background:rgba(255,255,255,.08);display:flex;align-items:flex-end;overflow:hidden;"><div style="width:100%;height:${tf}%;background:#ebbd57;"></div></div>
          <div style="width:16px;height:5px;background:#d1a347;margin:2px auto;"></div>
          <div style="width:68px;height:50px;margin:0 auto;border-radius:6px;background:rgba(255,255,255,.08);display:flex;align-items:flex-end;overflow:hidden;"><div style="width:100%;height:${bf}%;background:#d69e42;"></div></div>
          <div style="font-size:12px;font-weight:800;font-family:monospace;margin-top:6px;">${rem}m / ${cap}m</div>
        </div>`;
      };
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:445px;">
        <div class="modal-hd"><strong>⏳ ${L('Dual Brass Hourglass Rack (Target: IX)','双黄铜沙漏架（目标：IX = 9 分）')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;align-items:center;justify-content:center;gap:14px;width:100%;">
            ${hgCol('7-MIN (A)', state.r16HgA, 7)}
            <div style="text-align:center;min-width:100px;">
              <div style="font-size:10px;font-weight:700;color:var(--muted);">${L('ELAPSED','已计时')}</div>
              <div style="font-size:32px;font-weight:900;font-family:monospace;color:${state.r16Elapsed===9?'#4ade80':'var(--gold)'};">${state.r16Elapsed}m</div>
              <div style="font-size:10px;font-weight:800;color:var(--gold);">TARGET: IX (9m)</div>
            </div>
            ${hgCol('4-MIN (B)', state.r16HgB, 4)}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button class="btn-secondary" data-act="r16Hg:flipA">${L('Flip A (7m)','翻 A(7分)')}</button>
            <button class="btn-secondary" data-act="r16Hg:flipBoth">${L('Flip Both','同时翻转')}</button>
            <button class="btn-secondary" data-act="r16Hg:flipB">${L('Flip B (4m)','翻 B(4分)')}</button>
          </div>
          <div style="display:flex;gap:10px;">
            <button class="btn-primary" data-act="r16Hg:advance">${L('⏳ Advance to Next Empty','⏳ 推进至下一沙漏流尽')}</button>
            <button class="btn-secondary" data-act="r16Hg:reset">${L('Reset','重置')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W2.14 Room 16: Egyptian Base-10 Hieroglyph Limestone Rubbing SVG
    if (ov === 'r16Hieroglyphs') {
      const g1 = `<svg width="5" height="16" viewBox="0 0 5 16"><rect x="1.2" y="1" width="2.5" height="14" fill="#2e2114"/></svg>`;
      const g10 = `<svg width="13" height="16" viewBox="0 0 13 16"><path d="M 1.5 15 L 1.5 6.5 A 5 5 0 0 1 11.5 6.5 L 11.5 15" fill="none" stroke="#2e2114" stroke-width="2.2"/></svg>`;
      const g100 = `<svg width="17" height="17" viewBox="0 0 17 17"><path d="M 14 16 C 14 2, 4 1, 4 6 C 4 12, 11 13, 10 9 C 9.5 7, 7 7, 7 9" fill="none" stroke="#2e2114" stroke-width="2.1"/></svg>`;
      const rep = (s, n) => Array.from({ length: n }, () => s).join('');
      const row = (lbl, h, t, o) => `<div style="margin-top:8px;"><div style="font-size:11.5px;font-weight:800;margin-bottom:4px;">${lbl}</div><div style="display:flex;gap:12px;align-items:center;"><div>${rep(g100,h)}</div><div>${rep(g10,t)}</div><div>${rep(g1,o)}</div></div></div>`;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:450px;">
        <div class="modal-hd"><strong>🪨 ${L('Sahara Limestone Temple Rubbing','撒哈拉石碑象形文字拓片')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:16px;border-radius:10px;background:linear-gradient(135deg,#f0e3c7,#d9c7a6);color:#2e2114;">
            <div style="padding:10px;border-radius:8px;background:rgba(0,0,0,.07);margin-bottom:8px;">
              <div style="font-size:10px;font-weight:800;letter-spacing:1.4px;color:#6b4d29;margin-bottom:5px;">MARGIN FRAGMENT</div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">${g10} <strong>=</strong> <span style="display:inline-flex;gap:2px;">${rep(g1,10)}</span></div>
              <div style="display:flex;align-items:center;gap:8px;">${g100} <strong>=</strong> <span style="display:inline-flex;gap:2px;">${rep(g10,10)}</span></div>
            </div>
            ${row(L('OBELISK (True °)','方尖碑（真北方位）'), 2, 4, 8)}
            ${row(L('OASIS (True °)','绿洲（真北方位）'), 1, 3, 3)}
            ${row(L('SPHINX (True °)','狮身人面像（真北方位）'), 3, 1, 8)}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Decode the ancient base-10 true bearings, then check the sunlit brass compass for magnetic declination.','破译古埃及十进制真北方位角，再结合阳光照亮的黄铜罗盘磁偏角换算。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Put Down Rubbing','收起拓片')}</button>
        </div>
      </div></div>`;
    }

    // W2.15 Room 16: Sunlit Brass Azimuth Lock (+13° E -> 235 / 120 / 305)
    if (ov === 'r16AzimuthLock') {
      const names = [L('OBELISK','方尖碑'), L('OASIS','绿洲'), L('SPHINX','狮身人面像')];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🧭 ${L('Brass Azimuth Sight-Vanes','黄铜方位罗盘瞄准锁')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:12px;align-items:center;width:100%;padding:10px;border-radius:10px;background:rgba(255,255,255,.05);">
            <svg viewBox="0 0 84 84" style="width:76px;height:76px;flex-shrink:0;">
              <circle cx="42" cy="42" r="34" fill="none" stroke="#e6b869" stroke-width="2"/>
              <line x1="42" y1="42" x2="42" y2="12" stroke="#fff" stroke-width="2"/>
              <line x1="42" y1="42" x2="49" y2="13" stroke="#ef4444" stroke-width="2.5"/>
              <text x="42" y="9" text-anchor="middle" fill="#fff" font-size="8" font-weight="800">★0°</text>
              <text x="64" y="20" fill="#fca5a5" font-size="8" font-weight="800">+13°E</text>
            </svg>
            <div style="font-size:11.5px;color:rgba(255,255,255,.82);line-height:1.45;">
              <div style="font-size:10px;font-weight:800;color:var(--gold);margin-bottom:3px;">${L('SUNLIT COMPASS ENGRAVING','阳光显影罗盘刻度')}</div>
              ${L('Magnetic North lies +13° EAST (clockwise) of True North. Adjust each True Bearing to its Magnetic Azimuth.','磁北位于真北顺时针东偏 +13° E。将三组真方位角换算为磁方位角设定。')}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${[0,1,2].map(i => `<div style="padding:8px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);text-align:center;">
              <div style="font-size:10.5px;font-weight:800;color:var(--muted);">${names[i]}</div>
              <div style="font-size:21px;font-weight:900;font-family:monospace;color:var(--gold);margin:5px 0;">${state.r16Azimuths[i]}°</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
                <button class="top-btn" data-act="r16Az:${i}:-5">−5°</button><button class="top-btn" data-act="r16Az:${i}:5">+5°</button>
                <button class="top-btn" data-act="r16Az:${i}:-30">−30°</button><button class="top-btn" data-act="r16Az:${i}:30">+30°</button>
              </div>
            </div>`).join('')}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W2.16 Room 17: Coupled 3-Valve Pressure Manifold (V1=3, V2=4, V3=2 -> 15/15/15)
    if (ov === 'r17Manifold') {
      const [v1, v2, v3] = state.r17Valves;
      const pA = 5 + 2*v1 + v2, pB = 2 + v1 + 2*v2 + v3, pC = 7 + v2 + 2*v3;
      const g = (lbl, val, base) => {
        const col = val === 15 ? '#4ade80' : (val > 15 ? '#f87171' : '#fb923c');
        return `<div style="flex:1;padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid ${col};text-align:center;">
          <div style="font-size:10px;font-weight:800;color:var(--muted);">${lbl}</div>
          <div style="font-size:18px;font-weight:900;font-family:monospace;color:${col};margin:3px 0;">${val} bar</div>
          <div style="font-size:9.5px;font-family:monospace;color:var(--muted);">Base ${base} → 15</div>
        </div>`;
      };
      const specs = [['V1','+2A +1B +0C'],['V2','+1A +2B +1C'],['V3','+0A +1B +2C']];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🎛️ ${L('3-Tank Ballast Pressure Manifold','深海三罐耦合压载阀组')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:10px;width:100%;">${g('TANK A',pA,5)}${g('TANK B',pB,2)}${g('TANK C',pC,7)}</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;">
            ${specs.map(([n, sp], i) => `<div style="padding:9px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);text-align:center;">
              <div style="font-size:12px;font-weight:900;color:#6ee7b7;">${n}</div>
              <div style="font-size:9.5px;font-family:monospace;color:var(--muted);margin-top:2px;">${sp}</div>
              <div style="font-size:24px;font-weight:900;font-family:monospace;margin:5px 0;">${state.r17Valves[i]}</div>
              <div style="display:flex;gap:6px;justify-content:center;">
                <button class="top-btn" style="flex:1;" data-act="r17Val:${i}:-1">−</button>
                <button class="top-btn" style="flex:1;" data-act="r17Val:${i}:1">+</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Equalize ALL THREE ballast gauges simultaneously to 15 bar (GREEN SAFE ZONE).','调节三组耦合阀门转数，使 A、B、C 三座压载罐同时精确达到 15 bar 绿区。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W2.17 Room 17: Interactive 9x9 Dual 3-Circle Sonar Trilateration SVG (A=(5,7), B=(4,6))
    if (ov === 'r17SonarGrid') {
      const isA = state.r17SonarCh === 0;
      const pings = isA ? [[1,4,5],[9,4,5],[2,3,5]] : [[1,2,5],[9,6,5],[4,9,3]];
      const acc = isA ? '#4ade80' : '#fb923c';
      const pad = 24, step = 28;
      let grid = '', labels = '', cells = '';
      for (let i = 0; i < 9; i++) {
        const d = pad + i * step;
        grid += `<line x1="${d}" y1="${pad}" x2="${d}" y2="${pad+8*step}" stroke="${acc}" stroke-opacity="0.2"/>`;
        grid += `<line x1="${pad}" y1="${d}" x2="${pad+8*step}" y2="${d}" stroke="${acc}" stroke-opacity="0.2"/>`;
        labels += `<text x="${d}" y="${pad+8*step+15}" text-anchor="middle" font-size="9" fill="${acc}" font-family="monospace">${i+1}</text>`;
        labels += `<text x="${pad-12}" y="${pad+(8-i)*step+3}" text-anchor="middle" font-size="9" fill="${acc}" font-family="monospace">${i+1}</text>`;
      }
      const circles = pings.map(([x,y,r]) => {
        const cx = pad+(x-1)*step, cy = pad+(9-y)*step;
        return `<circle cx="${cx}" cy="${cy}" r="${r*step}" fill="none" stroke="${acc}" stroke-width="1.8" stroke-dasharray="5 3" stroke-opacity="0.8"/>` +
          `<circle cx="${cx}" cy="${cy}" r="3.5" fill="${acc}"/>`;
      }).join('');
      for (let x = 1; x <= 9; x++) {
        for (let y = 1; y <= 9; y++) {
          const cx = pad+(x-1)*step, cy = pad+(9-y)*step;
          cells += `<rect x="${cx-step/2}" y="${cy-step/2}" width="${step}" height="${step}" fill="transparent" style="cursor:pointer;" data-act="r17Probe:${x}:${y}"/>`;
        }
      }
      const px = pad+(state.r17ProbeX-1)*step, py = pad+(9-state.r17ProbeY)*step;
      const distStr = pings.map(([x,y,r]) => {
        const d = Math.hypot(state.r17ProbeX - x, state.r17ProbeY - y);
        const ok = Math.abs(d - r) < 0.001;
        return `(${x},${y}) r=${r}: ${d.toFixed(1)}${ok?'✓':''}`;
      }).join(' | ');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>📡 ${L('CRT Polar/Grid Sonar Scope','深海荧光声呐三圆定位屏')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:8px;width:100%;">
            <button class="top-btn" style="flex:1;${isA?'background:#4ade80;color:#05140a;font-weight:900;':''}" data-act="r17Ch:0">CH-A (GREEN · XA,YA)</button>
            <button class="top-btn" style="flex:1;${!isA?'background:#fb923c;color:#140905;font-weight:900;':''}" data-act="r17Ch:1">CH-B (AMBER · XB,YB)</button>
          </div>
          <svg viewBox="0 0 272 272" style="width:272px;height:272px;border-radius:10px;background:#05170f;border:1.5px solid ${acc};">
            ${grid}${labels}${circles}
            <circle cx="${px}" cy="${py}" r="7" fill="none" stroke="#fff" stroke-width="2"/>
            ${cells}
          </svg>
          <div style="text-align:center;font-family:monospace;">
            <div style="font-size:12px;font-weight:900;">${L('Probe','探针')} (${state.r17ProbeX}, ${state.r17ProbeY})</div>
            <div style="font-size:10.5px;font-weight:800;color:${acc};margin-top:3px;">${distStr}</div>
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Close Scope','关闭声呐')}</button>
        </div>
      </div></div>`;
    }

    // W2.18 Room 17: Hatch Wheel + Shear Pin Assembly
    if (ov === 'inspectHatchWheel') {
      const pinned = has('r17_wheel_pinned'), holdPin = state.selected === 'shearPin';
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:380px;">
        <div class="modal-hd"><strong>⚙️ ${L('Cast-Iron Hatch Wheel Hub','铸铁舱门手轮组装')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div data-act="r17_pinWheel" style="width:100%;padding:18px;border-radius:14px;background:rgba(255,255,255,.06);border:2px solid ${holdPin&&!pinned?'#4ade80':'rgba(255,255,255,.18)'};text-align:center;cursor:pointer;">
            <img src="img/props/${pinned?'prop_assembled_wheel':'prop_hatch_wheel'}.png" style="width:112px;height:112px;object-fit:contain;" alt=""/>
            <div style="font-size:12px;font-weight:800;margin-top:8px;color:${pinned?'#4ade80':'var(--muted)'};">${pinned ? L('SHEAR PIN LOCKED THROUGH HUB','剪切销已锁穿中心轴孔') : L('Empty splined collar — missing shear pin','中心花键轴孔空缺，缺少剪切销')}</div>
          </div>
          <div style="font-size:12.5px;text-align:center;color:${holdPin?'var(--gold)':'var(--muted)'};font-weight:${holdPin?700:400};">${holdPin ? L('✋ Holding Shear Pin — tap the wheel collar above to lock!','✋ 已拿起高强钢剪切销 — 直接点击上方手轮中心锁紧！') : L('Pick Shear Pin from the right toolbox first, then tap the wheel hub above.','请先点右侧工具箱选中「高强钢剪切销」，再点击上方手轮组装。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W2.19 Room 18: Pentagonal Sunlit Sundial SVG
    if (ov === 'r18Sundial') {
      const nodes = [['C',0],['D',72],['E',144],['G',216],['A',288]];
      const ns = nodes.map(([n, deg]) => {
        const rad = deg * Math.PI / 180;
        const x = 118 + 80 * Math.sin(rad), y = 118 - 80 * Math.cos(rad);
        return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="21" fill="${deg===72?'#ad2924':'#3d473d'}" stroke="#e6bd5c" stroke-width="2"/>` +
          `<text x="${x.toFixed(1)}" y="${(y-1).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="15" font-weight="900" font-family="Georgia,serif">${n}</text>` +
          `<text x="${x.toFixed(1)}" y="${(y+12).toFixed(1)}" text-anchor="middle" fill="#fad673" font-size="9" font-weight="800" font-family="monospace">${deg}°</text></g>`;
      }).join('');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:420px;">
        <div class="modal-hd"><strong>☀️ ${L('Pentagonal Cathedral Sundial','教堂五角石刻日晷')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 236 236" style="width:236px;height:236px;">
            <defs><radialGradient id="sdGrad"><stop offset="0%" stop-color="#e0d6bd"/><stop offset="100%" stop-color="#ada089"/></radialGradient></defs>
            <circle cx="118" cy="118" r="110" fill="url(#sdGrad)" stroke="#705c3d" stroke-width="7"/>
            <line x1="118" y1="118" x2="${(118+76*Math.sin(72*Math.PI/180)).toFixed(1)}" y2="${(118-76*Math.cos(72*Math.PI/180)).toFixed(1)}" stroke="#241a14" stroke-width="6" stroke-linecap="round"/>
            ${ns}
            <circle cx="118" cy="118" r="7" fill="#382e24"/>
          </svg>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('The sunlit iron gnomon shadow points straight at 72° (D). Apply the rose-window rim angles (+144°, −72°, +144°, +72°) modulo 360°!','正午铁晷影针精准指向 72° (D)。结合玫瑰花窗石框带符号角度（+144°、−72°、+144°、+72°）做 360° 模运算！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收回视线')}</button>
        </div>
      </div></div>`;
    }

    // W2.20 Room 18: Five-Bell Acoustic Carillon (4-1-5-3-2)
    if (ov === 'r18BellRopes') {
      const bells = [[1,30,'Med-S','偏小'],[2,48,'Largest','最大'],[3,22,'Smallest','最小'],[4,41,'Med-L','偏大'],[5,35,'Medium','中等']];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🔔 ${L('Five-Bell Belfry Carillon','哥特钟楼五铜钟拉绳阵')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${[0,1,2,3,4].map(i => `<div style="padding:6px;border-radius:999px;background:rgba(255,255,255,.07);text-align:center;font-family:monospace;font-weight:900;font-size:13px;color:${i<state.r18BellSeq.length?'var(--gold)':'rgba(255,255,255,.35)'};">${i<state.r18BellSeq.length ? 'R'+state.r18BellSeq[i] : '—'}</div>`).join('')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:100%;align-items:end;">
            ${bells.map(([rn, sz, en, zh]) => `<button class="top-btn" style="height:150px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;padding:8px 4px;border:1.2px solid rgba(224,184,92,.45);" data-act="r18Bell:${rn}">
              <span style="font-size:${sz}px;line-height:1;">🔔</span>
              <div style="width:4px;height:28px;background:#b89461;"></div>
              <strong style="font-size:13.5px;font-family:monospace;">R${rn}</strong>
              <span style="font-size:9.5px;color:var(--muted);">${L(en, zh)}</span>
            </button>`).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Acoustic physics: Larger bronze bell diameter rings a LOWER pitch (C, D, E, G, A). Pull the 5 ropes in the sundial pitch order!','声学规律：铜钟口径越大音高越低（五声 C·D·E·G·A 对应最大到最小）。按日晷算出的五音顺序拉响钟绳！')}</div>
          <div style="display:flex;gap:10px;">
            <button class="btn-secondary" data-act="r18BellReset">${L('Reset Bells','重置钟序')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }
    return null;
  }

  function selectCombine(ctx, id) {
    const { state, sfx, say, L } = ctx;
    if (state.selected === 'spliceKit' && id === 'tornReel' && state.overlay !== 'inspectFilmReel') {
      state.overlay = 'inspectFilmReel'; sfx.zoom();
      say(L('Inspecting Snapped 35mm Reel — align all optical tracks LEFT in ascending Keykode order, then splice!', '放大断裂 35mm 胶片——将光学声轨全翻至左侧并按边码递增排序后粘接！'));
      return true;
    }
    if (state.selected === 'inkTin' && id === 'dryBrayer' && state.overlay !== 'inspectBrayer') {
      state.overlay = 'inspectBrayer'; sfx.zoom();
      say(L('Inspecting Dry Brayer — tap the roller above with Black Ink Tin to coat it!', '放大干橡胶滚筒——直接点击滚筒蘸满黑色印刷油墨！'));
      return true;
    }
    if (state.selected === 'shearPin' && id === 'hatchWheel' && state.overlay !== 'inspectHatchWheel') {
      state.overlay = 'inspectHatchWheel'; sfx.zoom();
      say(L('Inspecting Hatch Wheel — tap the center collar above with Shear Pin to lock it!', '放大铸铁手轮——直接点击中心轴孔插入剪切销锁死！'));
      return true;
    }
    return false;
  }

  function inspectItem(state, id) {
    if (id === 'tornReel') { state.overlay = 'inspectFilmReel'; return true; }
    if (id === 'dryBrayer') { state.overlay = 'inspectBrayer'; return true; }
    if (id === 'hatchWheel') { state.overlay = 'inspectHatchWheel'; return true; }
    return false;
  }

  function evaluateKeypad(ctx, id) {
    const { state, say, L } = ctx;
    if (id === 'r11_goban') { state.flags.add('r11_goban_open'); say(L('7453 accepted! The recessed kaya Go table drawer glides open revealing the Hinoki Mortise Key!', '7453 正确！榧木棋盘侧边暗屉滑开，露出桧木铁栓门钥！'), true); return true; }
    if (id === 'r12_mask') { state.flags.add('r12_mask_unlocked'); say(L('7356 verified! The gilded Venetian mask safe opens revealing the Baroque Stage Key!', '7356 密码正确！威尼斯金面具暗格打开，露出歌剧舞台金钥匙！'), true); return true; }
    if (id === 'r13_guard') { state.flags.add('r13_guard_open'); say(L('8365 unlocked the brass stopwatch guard — exposing the heavy steel fire-door keyhole!', '8365 秒表密码正确！黄铜锁孔护盖滑开，露出重型防火门锁孔！'), true); return true; }
    if (id === 'r14_locker') { state.flags.add('r14_locker_open'); say(L('4927 decoded! The steel Alpine locker swings open revealing the Cable-Car Hatch Key!', '4927 破译成功！应急钢柜弹开，露出缆车站舱门钥匙！'), true); return true; }
    if (id === 'r15_door') { state.flags.add('r15_shield_open'); say(L("4936 unlocked the printer's-mark shield — exposing the Victorian iron carriage keyhole!", '4936 磅值密码正确！排版符号铜盖弹开，露出维多利亚锻铁锁孔！'), true); return true; }
    if (id === 'r17_locker') { state.flags.add('r17_locker_open'); say(L('5746 trilaterated! The bolted submarine locker opens revealing the Cast-Iron Hatch Wheel!', '5746 声呐定位正确！螺栓工具柜打开，里面放着重型铸铁舱门手轮！'), true); return true; }
    return false;
  }

  function handleAction(ctx, act) {
    const { state, has, sfx, say, L, addItem, removeItem, openNote, openKeypad, performPropTurn, markEscaped, render } = ctx;

    // === ROOM 11 ===
    if (act === 'r11_takeTongs') { state.flags.add('r11_tongs_taken'); addItem('hibashiTongs'); return render(); }
    if (act === 'r11_openShoji') { state.flags.add('r11_shoji_open'); sfx.fabric(); say(L('Slid open the wooden amado shutter — morning sun casts 4 kumiko crest shadows across the sill (wide view updated)!', '推开防风木板窗——朝阳投下四枚家纹光影（全景已同步）！'), true); return render(); }
    if (act === 'r11_readShadows') return openNote(['Kumiko Transom Shadows','组子木格朝阳投影'],['LEFT → RIGHT ACROSS CEDAR SILL','自左向右投影顺序'],['Crisp morning sun projects four carved wooden crests left-to-right across the cedar windowsill:\n\n1. 🌲 PINE (Matsu)\n2. 🦢 CRANE (Tsuru)\n3. 🌸 PLUM (Ume)\n4. 🎋 BAMBOO (Take)','清晨斜阳穿过雕花窗格，在杉木窗台从左到右清晰投下四枚家纹剪影：\n\n1. 🌲 松 (Pine)\n2. 🦢 鹤 (Crane)\n3. 🌸 梅 (Plum)\n4. 🎋 竹 (Bamboo)']);
    if (act === 'r11_placeTongs') {
      if (state.selected === 'hibashiTongs') { removeItem('hibashiTongs'); state.flags.add('r11_tongs_in'); sfx.keyInsert(); say(L('Positioned Iron Hibashi Tongs into the ash hearth! Tap again to rake the glowing coals.', '锻铁火箸已探入地炉灰炭！再点一次拨起备长炭烧沸铁壶。'), true); }
      else { sfx.locked(); say(L('Embers lie buried under cold ash. Pick Hibashi Tongs from your toolbox first.', '炭火深埋灰烬底下，请先点右侧工具箱拿起「铁制火箸」。')); }
      return render();
    }
    if (act === 'r11_rakeCoals') return performPropTurn('r11_tongs_in', () => { state.flags.add('r11_hearth_steam'); sfx.unlock(); say(L('Kettle boils! Dense steam reveals hidden sumi-e Go diagrams on the overhead scroll — tap the scroll!', '铁壶沸腾蒸汽升腾，上方空白挂轴显出围棋提子图——点击挂轴查看！'), true); });
    if (act === 'r11_readScroll') return openNote(['Steamed Washi Hanging Scroll','蒸汽显影和纸挂轴'],['ALUM-INK SUMI-E · AGEHAMA','明矾水墨 · 提子示意'],['Moisture-reactive ink reveals a black stone falling into the sole remaining liberty beside an agehama (captured-stone bowl) seal.\n\nEach crest corner on the 9×9 kaya Go board holds one White group in atari (1 liberty left). Count exact White stones captured in each crest sector.','水蒸气在挂轴上显出墨绘：一枚黑子落入最后一口气，旁边绘有盛放提子的棋盒盖印记。\n\n榧木 9×9 棋盘四个角落各有一块仅剩一气的白棋。分别数出黑棋落子提掉的白子枚数。']);
    if (act === 'r11_inspectGoban') { state.overlay = 'r11Goban'; sfx.zoom(); return render(); }
    if (act === 'r11_openGobanLock') return openKeypad('r11_goban', '7453', 4, ['Kaya Go Table Tumbler','榧木棋盘侧边四轮锁'], ['Enter captured White stone counts in Shoji shadow crest order.','按障子窗台家纹投影顺序，输入各角提掉的白子数量。'], ['🌲','🦢','🌸','🎋']);
    if (act === 'r11_takeFusumaKey') { state.flags.add('r11_key_taken'); addItem('fusumaKey'); return render(); }
    if (act === 'r11_insertFusumaKey') {
      if (state.selected === 'fusumaKey') { removeItem('fusumaKey'); state.flags.add('r11_door_key_in'); sfx.keyInsert(); say(L('Inserted Hinoki Mortise Key into the iron fusuma bolt! Tap again to slide open.', '桧木暗锁匙已插入铁栓凹槽！再点一次滑开障子门！'), true); }
      else { sfx.locked(); say(L('Cedar fusuma door is iron-bolted shut. Pick Fusuma Key from your toolbox first.', '杉木推拉门被铁栓锁住了，请先点右侧工具箱拿起「桧木暗锁匙」。')); }
      return render();
    }
    if (act === 'r11_turnFusumaKey') return performPropTurn('r11_dkey_in', () => { state.flags.add('r11_door_open'); say(L('Slid open the cedar fusuma onto the misty Kyoto moss garden — Room 11 escaped!', '推开杉木障子门步入京都苔藓竹庭——第 11 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 12 ===
    if (act === 'r12_openCorset') { state.overlay = 'r12Corset'; sfx.zoom(); return render(); }
    if (act === 'r12RibReset') { state.r12RibbonSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r12Rib:')) {
      const tag = act.split(':')[1], exp = ['R1','L2','L1','R2'];
      if (state.r12RibbonSeq.includes(tag)) return render();
      if (tag === exp[state.r12RibbonSeq.length]) {
        state.r12RibbonSeq.push(tag); sfx.keybeep(state.r12RibbonSeq.length);
        if (state.r12RibbonSeq.length === 4) {
          state.flags.add('r12_corset_open'); state.overlay = null; sfx.unlock();
          say(L('Silk corset knot unlaced cleanly — a Brass Mirror Wrench drops free!', '丝带结自上而下完美解开，一把黄铜镜铰扳手脱落出来！'), true);
        }
      } else {
        state.r12RibbonSeq = []; sfx.locked();
        say(L('Buried ribbon jammed the weave! Always pull the topmost unobstructed strand first.', '压在底下的丝带卡死了！必须先抽出最表层无压挡的那一股。'));
      }
      return render();
    }
    if (act === 'r12_takeWrench') { state.flags.add('r12_wrench_taken'); addItem('mirrorWrench'); return render(); }
    if (act === 'r12_readScore') { state.overlay = 'r12AriaScore'; sfx.zoom(); return render(); }
    if (act === 'r12_clampWrench') {
      if (state.selected === 'mirrorWrench') { removeItem('mirrorWrench'); state.flags.add('r12_wrench_in'); sfx.keyInsert(); say(L('Clamped Brass Mirror Wrench onto the seized hinge nut! Tap again to loosen.', '黄铜镜铰扳手已卡住螺母！再点一次拧松三折镜铰链。'), true); }
      else { sfx.locked(); say(L('The 3-wing vanity hinges are seized tight! Pick Mirror Wrench first.', '三折镜铜铰链卡死了！请先点右侧工具箱拿起「黄铜镜铰扳手」。')); }
      return render();
    }
    if (act === 'r12_freeHinges') return performPropTurn('r12_wr_in', () => { state.flags.add('r12_vanity_freed'); sfx.unlock(); state.overlay = 'r12VanityMirrors'; say(L('Hinges freed! Angle the 3 vanity wings to bounce the spotlight onto the wall mask.', '铰链已彻底松开！调节三面镜翼把强光反射到威尼斯金面具上。'), true); });
    if (act === 'r12_openMirrors') { state.overlay = 'r12VanityMirrors'; sfx.zoom(); return render(); }
    if (act.startsWith('r12Mir:')) {
      const [, iStr, dStr] = act.split(':');
      const idx = Number(iStr), d = Number(dStr);
      state.r12Mirrors[idx] = Math.max(-45, Math.min(45, state.r12Mirrors[idx] + d));
      sfx.keybeep(idx + 1);
      if (state.r12Mirrors[0] === 30 && state.r12Mirrors[1] === 0 && state.r12Mirrors[2] === -30) {
        state.flags.add('r12_mirrors_aligned'); state.overlay = null; sfx.unlock();
        say(L('Spotlight focused across +30° / 0° / -30° directly onto the Venetian mask — melting its wax seal open (wide view updated)!', '三面镜翼形成 +30° / 0° / -30° 完美反射光路，强光融化威尼斯面具蜡封（全景同步更新）！'), true);
      }
      return render();
    }
    if (act === 'r12_tapSealedMask') { sfx.locked(); say(L('The Venetian wall mask is sealed with crimson wax. Focus the vanity spotlight onto it!', '威尼斯金面具被红火漆封死了，需要用三折镜把强光反射过来融化！')); return render(); }
    if (act === 'r12_readMaskRuler') return openNote(['Mask Chromatic Semitone Caliper','面具内刻半音游标尺'],['TEATRO LA FENICE · 12-SEMITONE OCTAVE','凤凰剧院 · 十二平均律半音尺'],['Engraved inside the gold mask is a two-note slurred caliper spanning a 12-key chromatic octave:\n\nC(0) · C#(1) · D(2) · D#(3) · E(4) · F(5) · F#(6) · G(7) · G#(8) · A(9) · A#(10) · B(11)\n\nMeasure the exact semitone width of each slurred dyad in the C-major treble-clef aria.','金面具内壁刻着一把连音游标尺与十二半音刻度：\n\nC(0) · C#(1) · D(2) · D#(3) · E(4) · F(5) · F#(6) · G(7) · G#(8) · A(9) · A#(10) · B(11)\n\n量出高音谱号 C 大调四组连音双音的精确半音跨度。']);
    if (act === 'r12_openMaskLock') return openKeypad('r12_mask', '7356', 4, ['Venetian Mask Wall Safe','威尼斯面具暗格密码锁'], ['Enter the 4 treble-clef dyad chromatic semitone widths (Bars I–IV).','输入歌剧谱四小节连音双音对应的半音数（I–IV）。'], ['I','II','III','IV']);
    if (act === 'r12_takeStageKey') { state.flags.add('r12_key_taken'); addItem('stageKey'); return render(); }
    if (act === 'r12_insertStageKey') {
      if (state.selected === 'stageKey') { removeItem('stageKey'); state.flags.add('r12_door_key_in'); sfx.keyInsert(); say(L('Inserted Gilded Stage Key into the baroque lock! Tap again to turn & escape.', '歌剧舞台金钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Gilded backstage opera door is locked. Pick Stage Key from your toolbox first.', '歌剧院镀金后台门锁住了，请先点右侧工具箱拿起「歌剧舞台金钥匙」。')); }
      return render();
    }
    if (act === 'r12_turnStageKey') return performPropTurn('r12_dkey_in', () => { state.flags.add('r12_door_open'); say(L('Stepped out into the illuminated Venetian opera wings — Room 12 escaped!', '推开镀金大门步入灯火辉煌的威尼斯歌剧舞台侧幕——第 12 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 13 ===
    if (act === 'r13_takeReel') { state.flags.add('r13_reel_taken'); addItem('tornReel'); return render(); }
    if (act === 'r13_takeKit') { state.flags.add('r13_kit_taken'); addItem('spliceKit'); return render(); }
    if (act.startsWith('r13Flip:')) { const s = Number(act.split(':')[1]); state.r13StripFlipped[s] = !state.r13StripFlipped[s]; sfx.keybeep(s); return render(); }
    if (act.startsWith('r13Swap:')) {
      const [, a, b] = act.split(':').map(Number);
      if (b >= 0 && b < 4) {
        [state.r13StripOrder[a], state.r13StripOrder[b]] = [state.r13StripOrder[b], state.r13StripOrder[a]];
        [state.r13StripFlipped[a], state.r13StripFlipped[b]] = [state.r13StripFlipped[b], state.r13StripFlipped[a]];
        sfx.keybeep(a + 2);
      }
      return render();
    }
    if (act === 'r13_spliceFilm') {
      if (has('r13_film_repaired')) { say(L('35mm feature reel is already spliced!', '35mm 胶片已经粘接好了！')); return render(); }
      if (state.selected !== 'spliceKit') { sfx.locked(); say(L('Pick Splice Kit from the right toolbox first, then tap Cement Splice!', '请先点右侧工具箱选中「胶水剪接器」，再点击粘接！')); return render(); }
      if (state.r13StripOrder.join(',') === '0,1,2,3' && state.r13StripFlipped.every(x => !x)) {
        removeItem('spliceKit'); removeItem('tornReel'); state.flags.add('r13_film_repaired');
        if (!state.inv.includes('repairedReel')) state.inv.push('repairedReel');
        state.overlay = null; sfx.unlock();
        say(L('Cemented K+0048→0064→0080→0096 (16 frames/ft, optical track left)! Spliced Reel added to toolbox.', '完美对齐左声轨与边码（每英尺 16 帧）并粘接完成！「修复放映胶片盘」已入工具箱。'), true);
      } else {
        sfx.locked(); say(L('Misaligned splice! Keep all optical tracks LEFT and sort ascending K+0048→0096.', '胶片未对齐！请确保声轨全在左侧且按 K+0048→0096 递增排序。'));
      }
      return render();
    }
    if (act === 'r13_mountReel') {
      if (state.selected === 'repairedReel') { removeItem('repairedReel'); state.flags.add('r13_reel_in'); sfx.keyInsert(); say(L('Mounted Spliced Reel onto upper spindle! Tap again to ignite carbon arc.', '修复胶片盘已装上主轴！再点一次点燃碳弧灯开映！'), true); }
      else if (state.selected === 'tornReel') { sfx.locked(); say(L('Snapped reel will jam! Tap 🔍 on Snapped Reel & repair it with Splice Kit first.', '断裂胶片会卡死片门！先点道具栏「断裂胶片盘」🔍 用剪接器修补！')); }
      else { sfx.locked(); say(L('Simplex spindle is empty. Pick Spliced Reel from your toolbox first.', '放映机主轴空着，请先点右侧工具箱拿起「修复放映胶片盘」。')); }
      return render();
    }
    if (act === 'r13_igniteArc') return performPropTurn('r13_reel_in', () => { state.flags.add('r13_proj_running'); sfx.unlock(); say(L('Carbon-arc ignited! Beam illuminates the cinema screen (wide view updated) & drops Booth Key into the tray!', '碳弧强光点亮银幕（全景同步更新），防火门钥匙掉进下方收片槽！'), true); });
    if (act === 'r13_takeBoothKey') { state.flags.add('r13_key_taken'); addItem('boothKey'); return render(); }
    if (act === 'r13_tapDarkScreen') { sfx.locked(); say(L('The cinema screen beyond the porthole is dark. Thread & start the 35mm projector first.', '银幕漆黑一片，需要先修复并启动 35mm 放映机。')); return render(); }
    if (act === 'r13_readSlates') { state.overlay = 'r13PortholeSlates'; sfx.zoom(); return render(); }
    if (act === 'r13_openGuard') return openKeypad('r13_guard', '8365', 4, ['Stopwatch Keyhole Guard','秒表黄铜锁孔护盖'], ['Enter exact projection runtime in SECONDS for Slates I–IV (use 16 frames/ft).','结合每英尺 16 帧，换算银幕四组片头的精确放映秒数。'], ['⏱I','⏱II','⏱III','⏱IV']);
    if (act === 'r13_insertBoothKey') {
      if (state.selected === 'boothKey') { removeItem('boothKey'); state.flags.add('r13_door_key_in'); sfx.keyInsert(); say(L('Inserted Booth Key into the steel mortise! Tap again to unlock & escape.', '防火门钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Keyhole guard is open! Pick Booth Key from your toolbox first.', '锁孔护盖已打开！请先点右侧工具箱拿起「放映室防火门钥匙」。')); }
      return render();
    }
    if (act === 'r13_turnBoothKey') return performPropTurn('r13_dkey_in', () => { state.flags.add('r13_door_open'); say(L('Swung open the steel fire door onto the theater balcony — Room 13 escaped!', '推开防火铁门步入复古影院看台——第 13 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 14 ===
    if (act === 'r14_takeHeatGun') { state.flags.add('r14_heatgun_taken'); addItem('heatGun'); return render(); }
    if (act === 'r14_openDualBus') { state.overlay = 'r14DualBus'; sfx.zoom(); return render(); }
    if (act.startsWith('r14Bus:')) {
      const i = Number(act.split(':')[1]);
      const cur = state.r14BusSwitches[i];
      state.r14BusSwitches[i] = cur === 0 ? 1 : (cur === 1 ? -1 : 0);
      sfx.screw();
      const ratings = [15, 25, 40, 55, 80, 115];
      const busA = ratings.reduce((s, v, idx) => s + (state.r14BusSwitches[idx] === 1 ? v : 0), 0);
      const busB = ratings.reduce((s, v, idx) => s + (state.r14BusSwitches[idx] === -1 ? v : 0), 0);
      if (busA === 220 && busB === 110) {
        state.flags.add('r14_power_on'); state.overlay = null; sfx.unlock();
        say(L('220V & 110V DUAL BUSES BALANCED! Cabin lights, 220V door outlet, and crimson ridge beacon are ONLINE!', '220V 与 110V 双母线精准配平！照明、220V 插座与雪峰红灯塔全部通电上线！'), true);
      }
      return render();
    }
    if (act === 'r14_tapDeadWindow') { sfx.locked(); say(L('Mountain ridge beacon is dark. Balance BOTH voltage buses (220V & 110V) first!', '雪峰信号塔熄灭了！先配平配电屏 220V 与 110V 双母线！')); return render(); }
    if (act === 'r14_openMorseWindow') { state.overlay = 'r14MorseWindow'; sfx.uv(); return render(); }
    if (act === 'r14_openLocker') return openKeypad('r14_locker', '4927', 4, ['Alpine Utility Locker','雪山应急钢柜密码锁'], ['Enter the 4-digit International Morse code broadcast by the mountain pylon.','输入雪峰信号塔循环闪烁的 4 位国际摩斯数字密码。'], ['•1','•2','•3','•4']);
    if (act === 'r14_takeStationKey') { state.flags.add('r14_key_taken'); addItem('stationKey'); return render(); }
    if (act === 'r14_tapDeadDoor') { sfx.locked(); say(L('Exit padlock is encased in solid glacier ice — and 220V power is DEAD! Balance the control panel first.', '门锁被厚冰封死且 220V 断电！先配平双母线配电屏！')); return render(); }
    if (act === 'r14_plugHeatGun') {
      if (state.selected === 'heatGun') { removeItem('heatGun'); state.flags.add('r14_heatgun_in'); sfx.keyInsert(); say(L('Plugged 220V Heat Gun into the live outlet! Tap again to blast hot air & melt the ice.', '220V 工业热风枪已接电对准冰锁！再点一次猛吹融冰！'), true); }
      else { sfx.locked(); say(L('220V socket is live, but padlock is trapped in ice! Pick 220V Heat Gun first.', '220V 插座已通电，请先点右侧工具箱拿起「220V 工业热风枪」。')); }
      return render();
    }
    if (act === 'r14_thawIce') return performPropTurn('r14_hgun_in', () => { state.flags.add('r14_door_thawed'); sfx.fabric(); say(L('Glacial ice melted cleanly off the heavy brass storm padlock! Now unlock with Hatch Key.', '滚烫热风吹化坚冰，露出干燥的黄铜挂锁孔！现在可以用舱门钥匙开锁了。'), true); });
    if (act === 'r14_insertStationKey') {
      if (state.selected === 'stationKey') { removeItem('stationKey'); state.flags.add('r14_door_key_in'); sfx.keyInsert(); say(L('Inserted Hatch Key into the thawed storm padlock! Tap again to open the hatch.', '缆车站舱门钥匙已插进挂锁！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Thawed storm padlock requires the Hatch Key from the steel locker.', '融冰后的挂锁需要钢柜里的「缆车站舱门钥匙」。')); }
      return render();
    }
    if (act === 'r14_turnStationKey') return performPropTurn('r14_dkey_in', () => { state.flags.add('r14_door_open'); say(L('Swung open the steel hatch onto the sunlit Swiss Alpine cable-car platform — Room 14 escaped!', '推开钢门步入阳光灿烂的阿尔卑斯缆车站台——第 14 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 15 ===
    if (act === 'r15_inspectLeadType') { state.overlay = 'r15LeadType'; sfx.zoom(); return render(); }
    if (act === 'r15_takeInk') { state.flags.add('r15_ink_taken'); addItem('inkTin'); return render(); }
    if (act === 'r15_openLetterLock') { state.overlay = 'r15LetterLock'; sfx.zoom(); return render(); }
    if (act.startsWith('r15Let:')) {
      const [, iStr, dStr] = act.split(':');
      const idx = Number(iStr), d = Number(dStr);
      state.r15LetterDials[idx] = (state.r15LetterDials[idx] + d + 26) % 26;
      sfx.keybeep(idx);
      if (state.r15LetterDials.join(',') === '10,4,17,13') {
        state.flags.add('r15_typecase_open'); state.overlay = null; sfx.unlock();
        say(L('KERN unlocked the California job typecase! A clean Dry Rubber Brayer lies on the green felt.', 'KERN 解锁加州活字木柜！绿绒抽屉里躺着一根干橡胶油墨滚筒。'), true);
      }
      return render();
    }
    if (act === 'r15_takeBrayer') { state.flags.add('r15_brayer_taken'); addItem('dryBrayer'); return render(); }
    if (act === 'r15_coatBrayer') {
      if (has('r15_brayer_inked')) { say(L('Brayer roller is already inked!', '滚筒已经蘸满油墨啦！')); return render(); }
      if (state.selected === 'inkTin') {
        removeItem('inkTin'); removeItem('dryBrayer'); state.flags.add('r15_brayer_inked');
        if (!state.inv.includes('inkedBrayer')) state.inv.push('inkedBrayer');
        state.overlay = null; sfx.unlock();
        say(L('Coated the rubber roller in glossy black ink! Inked Brayer added to toolbox.', '橡胶滚筒裹满乌黑铅印油墨！「蘸墨滚筒」已入工具箱。'), true);
      } else { sfx.locked(); say(L('Pick Black Ink Tin from the right toolbox first, then tap the dry roller above!', '请先点右侧工具箱选中「印刷黑墨盒」，再点击上方干滚筒！')); }
      return render();
    }
    if (act === 'r15_inkPlate') {
      if (state.selected === 'inkedBrayer') { removeItem('inkedBrayer'); state.flags.add('r15_press_inked'); sfx.keyInsert(); say(L('Rolled black ink across the copper forme! Tap again to pull the Albion lever.', '铜版已均匀滚满油墨！再点一下拉动阿尔比恩压印手柄！'), true); }
      else if (state.selected === 'dryBrayer') { sfx.locked(); say(L('Roller is bone dry! Tap 🔍 on Dry Brayer & coat it with Black Ink Tin first.', '滚筒是干的！先点道具栏「干橡胶滚筒」🔍 用黑墨盒蘸墨！')); }
      else { sfx.locked(); say(L('Copper press forme is dry. Pick Inked Brayer from your toolbox first.', '印刷机铜版无墨，请先点右侧工具箱拿起「蘸墨滚筒」。')); }
      return render();
    }
    if (act === 'r15_pullPress') return performPropTurn('r15_bray_in', () => { state.flags.add('r15_press_pulled'); sfx.unlock(); say(L('Pulled the Albion press! Crisp 36 PT proof printed (wide view updated) & Shop Key dropped!', '拉下铸铁手柄！印出清晰 36 PT 清样（全景已同步）并弹出印刷坊铁门钥匙！'), true); });
    if (act === 'r15_inspectProof') { state.overlay = 'r15ProofGauge'; sfx.zoom(); return render(); }
    if (act === 'r15_takeShopKey') { state.flags.add('r15_key_taken'); addItem('shopKey'); return render(); }
    if (act === 'r15_openDoorShield') return openKeypad('r15_door', '4936', 4, ["Printer's Mark Door Shield",'排版符号黄铜锁盖'], ['Enter calculated point sizes in embossed door order: † ¶ ‡ §','按门锁铭刻顺序 † · ¶ · ‡ · § 输入换算出的铅字磅值。'], ['†','¶','‡','§']);
    if (act === 'r15_insertShopKey') {
      if (state.selected === 'shopKey') { removeItem('shopKey'); state.flags.add('r15_door_key_in'); sfx.keyInsert(); say(L('Inserted Victorian Shop Key! Tap again to turn & open the carriage door.', '印刷坊大铁钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Keyhole shield is open! Pick Shop Key from your toolbox first.', '锁孔护盖已弹开！请先点右侧工具箱拿起「印刷坊铁门钥匙」。')); }
      return render();
    }
    if (act === 'r15_turnShopKey') return performPropTurn('r15_dkey_in', () => { state.flags.add('r15_door_open'); say(L('Stepped onto the cobbled gaslit lane of Victorian Fleet Street — Room 15 escaped!', '推开包铁木门步入维多利亚舰队街鹅卵石小巷——第 15 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 16 ===
    if (act === 'r16_openHourglass') { state.overlay = 'r16Hourglass'; sfx.zoom(); return render(); }
    if (act.startsWith('r16Hg:')) {
      const op = act.split(':')[1];
      if (op === 'flipA') { state.r16HgA = 7 - state.r16HgA; sfx.keybeep(2); }
      if (op === 'flipB') { state.r16HgB = 4 - state.r16HgB; sfx.keybeep(4); }
      if (op === 'flipBoth') { state.r16HgA = 7 - state.r16HgA; state.r16HgB = 4 - state.r16HgB; sfx.screw(); }
      if (op === 'reset') { state.r16HgA = 0; state.r16HgB = 0; state.r16Elapsed = 0; sfx.zoom(); }
      if (op === 'advance') {
        const active = [state.r16HgA, state.r16HgB].filter(x => x > 0);
        if (!active.length) { sfx.locked(); say(L('Both hourglasses are empty — flip at least one glass first!', '两只沙漏都流尽了，请先翻转至少一只沙漏！')); return render(); }
        const dt = Math.min(...active);
        if (state.r16HgA > 0) state.r16HgA -= dt;
        if (state.r16HgB > 0) state.r16HgB -= dt;
        state.r16Elapsed += dt; sfx.fabric();
        if (state.r16Elapsed === 9) {
          state.flags.add('r16_hourglass_solved'); state.overlay = null; sfx.unlock();
          say(L('Exact IX (9 minutes) tripped the escapement! Roof sun-flap opens (wide view updated) & expedition trunk unlatches!', '精准 9 分钟触发配重机关！帐篷顶采光帘拉开（全景同步更新），探险皮箱同步解锁！'), true);
        } else if (state.r16Elapsed > 9) {
          state.r16HgA = 0; state.r16HgB = 0; state.r16Elapsed = 0; sfx.locked();
          say(L('Overshot 9 minutes — escapement reset! Flip an unfinished glass right when the other empties.', '超过 9 分钟触发复位！记住可以在沙漏流尽瞬间翻转另一只未流完的沙漏。'));
        }
      }
      return render();
    }
    if (act === 'r16_openRubbing') { state.overlay = 'r16Hieroglyphs'; sfx.zoom(); return render(); }
    if (act === 'r16_tapLockedTrunk') { sfx.locked(); say(L('Cable-locked to the brass hourglass counterweight! Measure exact IX (9 min) on the field table.', '皮箱钢缆连着沙漏配重开关！先在测绘台用双沙漏精准计出 9 分钟。')); return render(); }
    if (act === 'r16_takeNeedle') { state.flags.add('r16_needle_taken'); addItem('compassNeedle'); return render(); }
    if (act === 'r16_mountNeedle') {
      if (state.selected === 'compassNeedle') { removeItem('compassNeedle'); state.flags.add('r16_needle_in'); sfx.keyInsert(); say(L('Seated Magnetized Compass Needle! Tap the compass to set all 3 magnetic bearings.', '磁化罗盘指针已装入宝石轴！再点罗盘设定三组磁方位角。'), true); }
      else { sfx.locked(); say(L('Azimuth compass is missing its needle! Pick Compass Needle first.', '黄铜方位罗盘缺少磁针！请先点右侧工具箱拿起「磁化罗盘指针」。')); }
      return render();
    }
    if (act === 'r16_openAzimuth') { state.overlay = 'r16AzimuthLock'; sfx.zoom(); return render(); }
    if (act.startsWith('r16Az:')) {
      const [, iStr, dStr] = act.split(':');
      const idx = Number(iStr), d = Number(dStr);
      state.r16Azimuths[idx] = (state.r16Azimuths[idx] + d + 360) % 360;
      sfx.keybeep(idx + 1);
      if (state.r16Azimuths.join(',') === '235,120,305') {
        state.flags.add('r16_compass_open'); state.overlay = null; sfx.unlock();
        say(L('Magnetic bearings 235° · 120° · 305° locked! Compass pedestal drawer pops open revealing the Oasis Key!', '三组磁方位角 235° · 120° · 305° 精准锁定！罗盘底座抽屉弹出绿洲营门钥匙！'), true);
      }
      return render();
    }
    if (act === 'r16_takeCampKey') { state.flags.add('r16_key_taken'); addItem('campKey'); return render(); }
    if (act === 'r16_insertCampKey') {
      if (state.selected === 'campKey') { removeItem('campKey'); state.flags.add('r16_door_key_in'); sfx.keyInsert(); say(L('Inserted Oasis Key into the timber mortise! Tap again to turn & escape.', '绿洲营门钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Oasis timber door is iron-bolted. Pick Oasis Key from your toolbox first.', '绿洲木门反锁了，请先点右侧工具箱拿起「绿洲营门钥匙」。')); }
      return render();
    }
    if (act === 'r16_turnCampKey') return performPropTurn('r16_dkey_in', () => { state.flags.add('r16_door_open'); say(L('Swung open the pavilion door onto the sunlit Sahara oasis palms — Room 16 escaped!', '推开木门步入撒哈拉阳光棕榈绿洲——第 16 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 17 ===
    if (act === 'r17_openManifold') { state.overlay = 'r17Manifold'; sfx.zoom(); return render(); }
    if (act.startsWith('r17Val:')) {
      const [, iStr, dStr] = act.split(':');
      const idx = Number(iStr), d = Number(dStr);
      state.r17Valves[idx] = Math.max(0, Math.min(6, state.r17Valves[idx] + d));
      sfx.screw();
      const [v1, v2, v3] = state.r17Valves;
      if (5 + 2*v1 + v2 === 15 && 2 + v1 + 2*v2 + v3 === 15 && 7 + v2 + 2*v3 === 15) {
        state.flags.add('r17_pressure_ok'); state.overlay = null; sfx.unlock();
        say(L('ALL 3 BALLAST TANKS EQUALIZED AT 15 BAR! Red hull alarm cleared & emerald CRT sonar is LIVE!', '三座压载罐全部稳定在 15 bar 绿区！红色警报解除，深海荧光声呐屏正式上线！'), true);
      }
      return render();
    }
    if (act === 'r17_tapDeadSonar') { sfx.locked(); say(L('CRT sonar is offline under hull-pressure alarm! Equalize all 3 ballast tanks to 15 bar first.', '压力警报期间声呐屏断电！请先将三座压载罐全部平衡至 15 bar。')); return render(); }
    if (act === 'r17_openSonar') { state.overlay = 'r17SonarGrid'; sfx.uv(); return render(); }
    if (act.startsWith('r17Ch:')) { state.r17SonarCh = Number(act.split(':')[1]); sfx.keybeep(state.r17SonarCh); return render(); }
    if (act.startsWith('r17Probe:')) { const [, x, y] = act.split(':').map(Number); state.r17ProbeX = x; state.r17ProbeY = y; sfx.keybeep((x+y)%6); return render(); }
    if (act === 'r17_takePin') { state.flags.add('r17_pin_taken'); addItem('shearPin'); return render(); }
    if (act === 'r17_openLocker') return openKeypad('r17_locker', '5746', 4, ['Bathysphere Equipment Locker','潜水球设备钢柜密码锁'], ['Enter trilaterated sonar coordinates (XA, YA, XB, YB) from Channels A & B.','输入声呐通道 A 与 B 三圆交汇定位出的坐标数字（XA, YA, XB, YB）。'], ['XA','YA','XB','YB']);
    if (act === 'r17_takeWheel') { state.flags.add('r17_wheel_taken'); addItem('hatchWheel'); return render(); }
    if (act === 'r17_pinWheel') {
      if (has('r17_wheel_pinned')) { say(L('Hatch Wheel is already pinned!', '铸铁手轮剪切销已装配完成！')); return render(); }
      if (state.selected === 'shearPin') {
        removeItem('shearPin'); removeItem('hatchWheel'); state.flags.add('r17_wheel_pinned');
        if (!state.inv.includes('assembledWheel')) state.inv.push('assembledWheel');
        state.overlay = null; sfx.unlock();
        say(L('Locked Steel Shear Pin through the wheel hub! Pinned Wheel added to toolbox.', '不锈钢剪切销锁穿轮毂！「装销水密手轮」已收入工具箱。'), true);
      } else { sfx.locked(); say(L('Pick Shear Pin from the right toolbox first, then tap the wheel collar above!', '请先点右侧工具箱选中「高强钢剪切销」，再点击上方手轮锁紧！')); }
      return render();
    }
    if (act === 'r17_mountWheel') {
      if (state.selected === 'assembledWheel') { removeItem('assembledWheel'); state.flags.add('r17_wheel_in'); sfx.keyInsert(); say(L('Mounted Pinned Hydraulic Wheel onto bulkhead spindle! Tap again to spin open.', '装销水密手轮已套上花键轴！再点一次逆时针旋开舱门！'), true); }
      else if (state.selected === 'hatchWheel') { sfx.locked(); say(L('Unpinned wheel slips freely! Tap 🔍 on Hatch Wheel & lock Shear Pin through its hub first.', '缺少剪切销的手轮在花键轴上空转！先点道具栏「铸铁手轮」🔍 装配剪切销！')); }
      else { sfx.locked(); say(L('Hydraulic hatch spindle is missing its wheel. Pick Pinned Wheel first.', '水密舱门花键轴缺少手轮，请先点右侧工具箱拿起「装销水密手轮」。')); }
      return render();
    }
    if (act === 'r17_spinWheel') return performPropTurn('r17_whl_in', () => { state.flags.add('r17_hatch_open'); say(L('Retracted all 6 hydraulic dogs and swung open the bathysphere hatch to the bright docking bell — Room 17 escaped!', '六道液压门栓收回，圆形水密舱门打开通向光明接驳舱——第 17 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 18 ===
    if (act === 'r18_takeCrank') { state.flags.add('r18_crank_taken'); addItem('louvreCrank'); return render(); }
    if (act === 'r18_mountCrank') {
      if (state.selected === 'louvreCrank') { removeItem('louvreCrank'); state.flags.add('r18_crank_in'); sfx.keyInsert(); say(L('Fitted Iron Louvre Crank onto the limestone gearbox! Tap again to crank open the rose window.', '锻铁百叶摇柄已套上方轴！再点一次摇开玫瑰花窗防风百叶。'), true); }
      else { sfx.locked(); say(L('Storm louvre gearbox is missing its crank! Pick Louvre Crank first.', '花窗百叶齿轮箱缺少摇柄！请先点右侧工具箱拿起「锻铁百叶摇柄」。')); }
      return render();
    }
    if (act === 'r18_turnCrank') return performPropTurn('r18_crk_in', () => { state.flags.add('r18_shutter_open'); sfx.unlock(); say(L('Stained-glass noon rays flood the belfry (wide view updated) — check the chiseled window rim & sunlit sundial!', '正午阳光透过玫瑰花窗倾泻而下（全景已同步）——查看石窗刻纹与地面日晷！'), true); });
    if (act === 'r18_readRimAngles') return openNote(['Chiseled Stone Mullion Rim','玫瑰花窗石框刻纹'],['BELFRY 18 · MODULAR SUNDIAL PROGRESSION','18 钟楼 · 日晷圆周角步进'],['Deeply chiseled into the sunlit limestone arch beside a sun-wheel icon:\n\n☀ ➔ +144° · −72° · +144° · +72°\n\nStart at the iron gnomon sunlit shadow medallion on the floor sundial, and step sequentially modulo 360°.','阳光照亮的石灰岩窗框深处刻着太阳轮与四组带符号角度：\n\n☀ ➔ +144° · −72° · +144° · +72°\n\n从地面五角日晷铁针阴影所指的起始音符出发，按圆周 360° 模运算依次步进。']);
    if (act === 'r18_tapDimSundial') { sfx.locked(); say(L('Too dim inside the shuttered belfry to cast a shadow! Crank open the rose-window louvre first.', '铁百叶紧闭投不出日晷影针！先摇开玫瑰花窗防风百叶。')); return render(); }
    if (act === 'r18_openSundial') { state.overlay = 'r18Sundial'; sfx.zoom(); return render(); }
    if (act === 'r18_openBells') { state.overlay = 'r18BellRopes'; sfx.zoom(); return render(); }
    if (act === 'r18BellReset') { state.r18BellSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r18Bell:')) {
      const rn = Number(act.split(':')[1]);
      const pitchIdx = { 1: 4, 2: 0, 3: 5, 4: 1, 5: 2 }[rn] || 0;
      sfx.keybeep(pitchIdx);
      state.r18BellSeq.push(rn);
      if (state.r18BellSeq.length === 5) {
        if (state.r18BellSeq.join('-') === '4-1-5-3-2') {
          state.flags.add('r18_bells_solved'); state.overlay = null; sfx.unlock();
          say(L('D → G → E → A → C resonated through the belfry! The ratchet chute drops a Lead Counterweight Block!', 'D → G → E → A → C 五音共鸣回荡钟楼！棘轮滑槽落下一块八角铅配重块！'), true);
        } else {
          state.r18BellSeq = []; sfx.locked();
          say(L('Discordant chime — ratchet reset! Match larger bronze bells to lower pitches (C=Largest … A=Smallest).', '钟声失谐，棘轮复位！记住铜钟口径越大音高越低（最大=C … 最小=A）。'));
        }
      }
      return render();
    }
    if (act === 'r18_takeWeight') { state.flags.add('r18_weight_taken'); addItem('counterweight'); return render(); }
    if (act === 'r18_hookWeight') {
      if (state.selected === 'counterweight') { removeItem('counterweight'); state.flags.add('r18_weight_in'); sfx.keyInsert(); say(L('Hooked Lead Counterweight onto the overhead pulley cleat! Tap again to release the cleat.', '八角铅配重块已挂上滑轮铁钩！再点一次松开卡销拉起活板门！'), true); }
      else { sfx.locked(); say(L('Oak floor trapdoor is too heavy to lift by hand! Hang Lead Weight on the pulley cleat.', '橡木活板门徒手抬不动！请先挂上「八角铅配重块」。')); }
      return render();
    }
    if (act === 'r18_releaseCleat') return performPropTurn('r18_wgt_in', () => { state.flags.add('r18_trapdoor_open'); say(L('The cast-lead block drops, hoisting the heavy oak trapdoor open onto the sunlit spire stairs — Room 18 escaped!', '重铅坠落拉起厚重橡木活板门通向阳光尖塔旋梯——第 18 室专家级通关！'), true); markEscaped(); });

    return false;
  }

  return { ROOMS, ITEMS, ROOM_IMAGES, initState, intro, currentPhoto, currentSceneProps, renderHits, getNextHint, renderOverlay, selectCombine, inspectItem, evaluateKeypad, handleAction };
})();
