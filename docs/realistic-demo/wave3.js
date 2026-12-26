/* RealEscape Wave 3 (Rooms 19–28) — 100% Parity with Native SwiftUI RealEscape */
window.RE_WAVE3 = (() => {
  const ROOMS = {
    19: { id: 19, badge: ['ROOM 19', '第 19 室'], stars: '★★★★★', diff: ['Lv.19 Expert', 'Lv.19 专家'], title: ['Analog Photo Darkroom', '胶片暗房'], sub: ['Darkroom 19 · 1970s Silver-Halide Lab', '19 室 · 1970年代胶片冲洗暗房'], thumb: 'img/r19_room_white.jpg' },
    20: { id: 20, badge: ['ROOM 20', '第 20 室'], stars: '★★★★★', diff: ['Lv.20 Expert+', 'Lv.20 专家+'], title: ['Orbital Airlock Chamber', '轨道空间站气闸舱'], sub: ['Airlock 20 · Low-Earth-Orbit Station', '20 室 · 低轨道空间站气闸舱'], thumb: 'img/r20_room_alarm.jpg' },
    21: { id: 21, badge: ['ROOM 21', '第 21 室'], stars: '★★★★★', diff: ['Lv.21 Expert+', 'Lv.21 专家+'], title: ['Florentine Violin Luthier Workshop', '佛罗伦萨小提琴制琴工坊'], sub: ['Bottega 21 · 17th-C. Florence Atelier', '21 室 · 17世纪佛罗伦萨制琴工坊'], thumb: 'img/r21_room_main.jpg' },
    22: { id: 22, badge: ['ROOM 22', '第 22 室'], stars: '★★★★★', diff: ['Lv.22 Expert+', 'Lv.22 专家+'], title: ['Royal Apothecary Poison Archive', '皇家药剂毒物档案室'], sub: ['Archive 22 · 1742 Habsburg Court', '22 室 · 1742 哈布斯堡毒物档案室'], thumb: 'img/r22_room_main.jpg' },
    23: { id: 23, badge: ['ROOM 23', '第 23 室'], stars: '★★★★★', diff: ['Lv.23 Master', 'Lv.23 大师'], title: ['Vienna Grand Piano Salon', '维也纳三角钢琴沙龙'], sub: ['Salon 23 · 1890s Bösendorfer Hall', '23 室 · 1890年代维也纳音乐沙龙'], thumb: 'img/r23_room_main.jpg' },
    24: { id: 24, badge: ['ROOM 24', '第 24 室'], stars: '★★★★★', diff: ['Lv.24 Master', 'Lv.24 大师'], title: ['Baroque Marble Restoration Studio', '巴洛克大理石修复工作室'], sub: ['Studio 24 · Roman Conservation Atelier', '24 室 · 罗马大理石雕塑修复坊'], thumb: 'img/r24_room_main.jpg' },
    25: { id: 25, badge: ['ROOM 25', '第 25 室'], stars: '★★★★★', diff: ['Lv.25 Master', 'Lv.25 大师'], title: ['Imperial Goldsmith Fabergé Studio', '帝国金匠法贝热工坊'], sub: ['Atelier 25 · 1902 St. Petersburg', '25 室 · 1902 圣彼得堡帝国工坊'], thumb: 'img/r25_room_main.jpg' },
    26: { id: 26, badge: ['ROOM 26', '第 26 室'], stars: '★★★★★', diff: ['Lv.26 Master+', 'Lv.26 大师+'], title: ['Venetian Murano Glassblowing Studio', '威尼斯穆拉诺玻璃吹制工坊'], sub: ['Fornace 26 · Murano Lagoon Glassworks', '26 室 · 威尼斯穆拉诺玻璃吹制工坊'], thumb: 'img/r26_room_hot.jpg' },
    27: { id: 27, badge: ['ROOM 27', '第 27 室'], stars: '★★★★★', diff: ['Lv.27 Master+', 'Lv.27 大师+'], title: ['Oxford Rare Manuscripts Scriptorium', '牛津古籍抄本室'], sub: ['Scriptorium 27 · 15th-C. Chained Library', '27 室 · 15世纪牛津链锁古籍室'], thumb: 'img/r27_room_main.jpg' },
    28: { id: 28, badge: ['ROOM 28', '第 28 室'], stars: '★★★★★', diff: ['Lv.28 Grandmaster', 'Lv.28 宗师'], title: ['Dutch Maritime Cartography Hall', '荷兰航海制图厅'], sub: ['Grand Hall 28 · 1660s VOC Amsterdam', '28 室 · 1660年代阿姆斯特丹航海大厅'], thumb: 'img/r28_room_main.jpg' }
  };

  const ITEMS = {
    // Room 19
    blankPaper:     { name: ['Photo Paper', '未曝光银盐相纸'], ico: '📄', propAsset: 'prop_blank_paper', desc: ['Light-sensitive unexposed silver-halide paper from the Ilford box. Handle strictly under Red Safelight and place on the enlarger easel!', '从防光相纸盒取出的未曝光银盐相纸，仅可在红光安全灯下放上放大机底板曝光！'] },
    exposedPaper:   { name: ['Exposed Print', '潜影已曝光相纸'], ico: '🖼️', propAsset: 'prop_exposed_paper', desc: ['Latent exposed print (v=150mm, f/8 @ 16s). Process sequentially through Developer → Stop → Fixer under Red Safelight!', '已按 v=150mm、f/8、16秒精准曝光的潜影相纸。红光下依次送入显影→停显→定影药盘！'] },
    // Room 20
    blueKey:        { name: ['Blue Airlock Key', '指挥官蓝钥匙'], ico: '🔑', propAsset: 'prop_blue_key', desc: ['Anodized titanium Commander Blue Airlock Key from the EVA suit locker. Pair with Gold Key on the bulkhead hatch.', '宇航服柜取出的指挥官蓝色钛合金气闸钥匙，需与工程师金钥匙同插舱门双锁孔。'] },
    goldKey:        { name: ['Gold Override Key', '工程师金钥匙'], ico: '🗝️', propAsset: 'prop_gold_key', desc: ['Engineer Gold Override Key unlatched from the cupola mag-vault once cabin pressure reached 100 kPa equilibrium.', '气压配平 100 kPa 后从观地穹顶磁锁弹出的工程师金色覆写钥匙。'] },
    // Room 21
    brassCaliper:   { name: ['Brass Caliper', '黄铜游标卡尺'], ico: '📏', propAsset: 'prop_brass_caliper', desc: ['Florentine brass vernier caliper from the luthier bench. Measure the F-hole length & bridge width of Violins I–IV.', '佛罗伦萨制琴工作台上的黄铜游标卡尺，用于精确量取悬挂提琴 I–IV 的 F 孔尺寸。'] },
    luthierKey:     { name: ['Workshop Key', '佛罗伦萨工坊钥匙'], ico: '🗝️', propAsset: 'prop_atelier_key', desc: ['Baroque wrought-iron workshop key unlocked from the 4-string pegbox brass vault.', '按四弦音高排定顺序并拨出 5437 后从琴头座铜盒取出的工坊大门钥匙。'] },
    // Room 22
    litmusKit:      { name: ['Litmus Vial', '黄铜石蕊试纸筒'], ico: '🧪', propAsset: 'prop_litmus_vial', desc: ['Universal pH litmus strip vial engraved with an Acid → Base arc (Red → Yellow → Green → Violet). Dip into the 4 clear poison phials!', '刻有酸碱色谱弧（红→黄→绿→紫）的黄铜石蕊试纸筒，浸入四支剧毒透明瓶测酸碱性！'] },
    archiveKey:     { name: ['Archive Key', '铅鞘档案钥匙'], ico: '🗝️', propAsset: 'prop_cellar_key', desc: ['Lead-cased Habsburg court archive key recovered from inside the wax-sealed iron poison cabinet.', '破解 7594 并开启红蜡铅封毒物铁柜后取出的皇家档案门钥匙。'] },
    // Room 23
    tuningHook:     { name: ['Soundboard Hook', '黄铜音板钩匙'], ico: '🪝', propAsset: 'prop_tuning_hook', desc: ['Slender curved Viennese brass soundboard latch hook from the marble fireplace mantel.', '大理石壁炉台上的细长黄铜音板钩匙，可穿过钢琴低音弦拉开隐藏音板暗扣。'] },
    salonKey:       { name: ['Gilded Salon Key', '沙龙镀金钥匙'], ico: '🔑', propAsset: 'prop_stage_key', desc: ['Rococo gilded grand salon door key retrieved from the Bösendorfer spruce soundboard niche.', '从贝森朵夫三角钢琴音板暗格取出的洛可可镀金大门钥匙。'] },
    // Room 24
    counterBar:     { name: ['6 kg Bronze Bar', '6公斤青铜配重块'], ico: '⚖️', propAsset: 'prop_counter_bar', desc: ['Solid bronze counterweight bar stamped "6 kg". Hook onto the exact torque lever notch inside the pedestal!', '刻有「6 kg」钢印的实心青铜配重块，挂到洞石底座内对应倍数的力矩杠杆刻度槽！'] },
    studioKey:      { name: ['Atelier Key', '巴洛克工坊钥匙'], ico: '🗝️', propAsset: 'prop_gate_key', desc: ['Wrought-iron Roman restoration studio exit key revealed beneath the lifted Carrara marble bust.', '以 6kg 挂 3× 力臂翘起 18kg 大理石雕像后露出的巴洛克工坊大门钥匙。'] },
    // Room 25
    eggPinion:      { name: ['Gold Pinion', '微型纯金小齿轮'], ico: '⚙️', propAsset: 'prop_egg_pinion', desc: ['Precision 24K gold clockwork pinion gear from the jeweler bench. Inspect Ruby Key Stem to assemble!', '珠宝工作台上的微型 24K 纯金小齿轮。点「红宝石发条柄杆」🔍 即可拼装发条齿轮钥！'] },
    eggStem:        { name: ['Ruby Key Stem', '红宝石发条柄杆'], ico: '🔧', propAsset: 'prop_egg_stem', desc: ['Ruby-crowned winding key stem missing its gold pinion gear. Tap 🔍 and attach Gold Pinion!', '缺小齿轮的红宝石发条柄杆。点 🔍 放大后拿起「微型纯金小齿轮」组装！'] },
    eggGearKey:     { name: ['Fabergé Gear-Key', '法贝热发条齿轮钥'], ico: '👑', propAsset: 'prop_egg_gear_key', desc: ['Assembled Fabergé clockwork gear-key ready to wind the Ruby Guilloché Imperial Egg!', '组装完成的法贝热精密发条齿轮钥，可插入红宝石珐琅彩蛋顶孔上弦绽放！'] },
    fabergeKey:     { name: ['Imperial Key', '帝国沙龙金钥匙'], ico: '🗝️', propAsset: 'prop_faberge_key', desc: ['Romanov gilded mahogany salon master key unlocked from the 0–24K velvet wall safe.', '按 R20→L15→R14→L9 打开 24K 转轮丝绒保险箱取出的帝国沙龙总钥匙。'] },
    // Room 26
    blowpipe:       { name: ['Iron Blowpipe', '长铁玻璃吹管钩'], ico: '🦯', propAsset: 'prop_blowpipe', desc: ['Long forged-iron Venetian Murano glassblowing pipe with hooked tip. Reach into the cooled brick furnace flue!', '长柄威尼斯穆拉诺锻铁玻璃吹管钩，退火窑冷却后可探入熔炉烟道钩出钥匙。'] },
    canalKey:       { name: ['Canal Key', '锻铁运河钥匙'], ico: '🔑', propAsset: 'prop_loft_key', desc: ['Heavy wrought-iron Murano canal warehouse door key hooked out of the cooled brick furnace.', '用长铁吹管从冷却后的砖砌熔炉烟道深处钩出的穆拉诺运河大门钥匙。'] },
    // Room 27
    claspPin:       { name: ['Iron Clasp Pin', '锻铁链锁拔销'], ico: '📌', propAsset: 'prop_clasp_pin', desc: ['Medieval forged-iron release pin from the scholar desk. Fits the iron chain-hasp bore on the Chained Folio.', '抄本室书桌上的中世纪锻铁链锁拔销，用于拔开中央羊皮纸巨典的铁链锁扣。'] },
    scriptoriumKey: { name: ['Scriptorium Key', '哥特抄本室钥匙'], ico: '🗝️', propAsset: 'prop_fusuma_key', desc: ['Gothic warded oak archive door key unlocked from the VEIL 4-ring brass reliquary.', '拨出 VEIL 打开四环圣物密码匣后取出的哥特橡木大门铁钥匙。'] },
    // Room 28
    sextantArm:     { name: ['Sextant Arm', '黄铜六分仪游标臂'], ico: '📐', propAsset: 'prop_sextant_arm', desc: ['Precision brass vernier index arm from the Blaeu chart table. Mount on the harbor window sextant!', '布劳海图桌上的黄铜六分仪游标臂，装上临港窗口的航海六分仪测春分正午太阳高度！'] },
    harborKey:      { name: ['VOC Harbor Key', '航海大厅总钥匙'], ico: '🔑', propAsset: 'prop_harbor_key', desc: ['Amsterdam VOC Cartography Hall master key freed from the 60°N 31°W brass map-tube cryptex.', '破解 60°N 31°W (6031) 旋开黄铜海图密码筒取出的荷兰航海大厅总钥匙。'] }
  };

  const ROOM_IMAGES = {
    19: ['r19_room_white','r19_room_red','r19_bench_white','r19_bench_red','r19_enlarger_white','r19_enlarger_red','r19_trays_white','r19_trays_red','r19_door_closed','r19_door_open'],
    20: ['r20_room_alarm','r20_room_safe','r20_locker_alarm','r20_locker_safe','r20_gas_alarm','r20_gas_safe','r20_cupola_alarm','r20_cupola_safe','r20_airlock_closed','r20_airlock_open'],
    21: ['r21_room_main','r21_room_changed','r21_bench_clamped','r21_bench_open','r21_rack_idle','r21_pegbox_idle','r21_pegbox_open','r21_door_closed','r21_door_open'],
    22: ['r22_room_main','r22_room_changed','r22_table_idle','r22_table_litmus','r22_ledger_idle','r22_leadcab_closed','r22_leadcab_open','r22_door_closed','r22_door_open'],
    23: ['r23_room_main','r23_room_changed','r23_mantel_idle','r23_mantel_active','r23_keyboard_idle','r23_soundboard_idle','r23_soundboard_open','r23_door_closed','r23_door_open'],
    24: ['r24_room_main','r24_room_uv','r24_statue_day','r24_statue_uv','r24_dividers_idle','r24_pedestal_locked','r24_pedestal_open','r24_door_closed','r24_door_open'],
    25: ['r25_room_main','r25_room_changed','r25_bench_idle','r25_egg_closed','r25_egg_open','r25_safe_closed','r25_safe_open','r25_door_closed','r25_door_open'],
    26: ['r26_room_hot','r26_room_cool','r26_kiln_hot','r26_kiln_cool','r26_prisms_idle','r26_prisms_lit','r26_furnace_idle','r26_door_closed','r26_door_open'],
    27: ['r27_room_main','r27_room_changed','r27_codex_chained','r27_codex_open','r27_desk_wheel','r27_reliquary_closed','r27_reliquary_open','r27_door_closed','r27_door_open'],
    28: ['r28_room_main','r28_room_changed','r28_chart_idle','r28_window_closed','r28_window_open','r28_maptube_closed','r28_maptube_open','r28_door_closed','r28_door_open']
  };

  function initState(state) {
    state.r19EnlargerV = 100;
    state.r19EnlargerF = 'f/4';
    state.r19EnlargerT = 4;
    state.r19TrayStep = 0;
    state.r20Bits = [0, 0, 0, 0];
    state.r20Gas = [0, 0, 0];
    state.r21ClampSeq = [];
    state.r21CaliperViolin = 0;
    state.r21PegSeq = [];
    state.r22Dipped = [false, false, false, false];
    state.r23BpmIdx = 0;
    state.r23PianoSeq = [];
    state.r24Span = 8;
    state.r24LeverNotch = 0;
    state.r25DialPos = 0;
    state.r25DialStops = [];
    state.r26Cams = [1, 1, 1];
    state.r26Prisms = [true, true, true];
    state.r27Shift = 0;
    state.r27LockDials = [0, 0, 0, 0];
    state.r28SextantDeg = 10;
  }

  function intro(roomId, L) {
    const map = {
      19: L('Analog Photo Darkroom — switch between White Light & Red Safelight, focus the 50mm thin-lens enlarger, and develop your print.', '胶片暗房——交替使用白光与红光安全灯分辨色彩与滤除干扰字迹，调焦曝光并三盘冲洗出暗门密码。'),
      20: L('Orbital Airlock Chamber — solve the 4-gate IEEE Boolean board, balance O₂/N₂/He partial pressures to 100 kPa, and turn dual keys.', '轨道空间站气闸舱——解开四门布尔逻辑电路板、配平 O₂/N₂/He 三气路 100 kPa 气压，双钥开启气闸门。'),
      21: L('Florentine Violin Luthier Workshop — release the 3 glue clamps in safe order, measure F-hole ratios, and rank strings by Mersenne pitch.', '佛罗伦萨小提琴制琴工坊——按序松开三组木胶夹、用游标卡尺量取 F 孔比值，并按梅森定律排定四弦音高。'),
      22: L('Royal Apothecary Poison Archive — run litmus pH tests on 4 clear poisons, convert 1742 Latin drams to scruples, and unseal the lead vault.', '皇家药剂毒物档案室——用石蕊试纸测定四瓶剧毒酸碱色谱，将 1742 拉丁药典打兰换算为斯克鲁普，开启毒物铁柜。'),
      23: L('Vienna Grand Piano Salon — calibrate the Maelzel metronome for a 3/4 waltz, walk chromatic semitones on the Bösendorfer, and open the harp.', '维也纳三角钢琴沙龙——推算 3/4 拍华尔兹梅尔采尔节拍数、在无标注贝森朵夫琴键走半音步进，拉开音板暗锁。'),
      24: L('Baroque Marble Restoration Studio — scan fluorescent cracks under blackout UV, scale with 3-leg Golden Dividers, and balance the 1:3 lever.', '巴洛克大理石修复工作室——拉帘开启紫外灯测裂纹长度、用三脚黄金比例规缩尺，再以 1:3 杠杆配重抬起雕像。'),
      25: L('Imperial Goldsmith Fabergé Studio — assemble the clockwork gear-key, bloom the Ruby Egg, and calculate 24K gold alloy purity for the velvet safe.', '帝国金匠法贝热工坊——拼装发条齿轮钥绽放红宝石彩蛋，计算四组皇家熔金加权 K 数拨开 24K 丝绒保险箱。'),
      26: L('Venetian Murano Glassblowing Studio — program the 3-stage annealing curve to cool the kiln, hook the canal key, and sum additive RGB prisms.', '威尼斯穆拉诺玻璃吹制工坊——按退火曲线斜率设定三段冷却时长、伸铁吹管钩取钥匙，并叠加三原色棱镜求密码。'),
      27: L('Oxford Rare Manuscripts Scriptorium — unchain the giant illuminated folio, align the concentric Caesar disk, and unlock the reliquary.', '牛津古籍抄本室——拔销解开铁链羊皮巨典、按红蜡印章校准黄铜同心凯撒密码盘，破解四环字母圣物匣。'),
      28: L('Dutch Maritime Cartography Hall — sight the equinox sun on the marine sextant, read 14:20 GMT, and compute 60°N dead-reckoning coordinates.', '荷兰航海制图厅——装上六分仪游标臂测春分正午太阳高度、结合 14:20 格林威治天文钟与 60°N 球面航迹推算终极坐标。')
    };
    return map[roomId] || '';
  }

  function currentPhoto(state, has) {
    const r = state.room, v = state.view;
    if (r === 19) {
      const red = has('r19_red_light');
      if (v === 'room') return red ? 'img/r19_room_red.jpg' : 'img/r19_room_white.jpg';
      if (v === 'bench') return red ? 'img/r19_bench_red.jpg' : 'img/r19_bench_white.jpg';
      if (v === 'enlarger') return red ? 'img/r19_enlarger_red.jpg' : 'img/r19_enlarger_white.jpg';
      if (v === 'trays') return red ? 'img/r19_trays_red.jpg' : 'img/r19_trays_white.jpg';
      if (v === 'door') return has('r19_door_open') ? 'img/r19_door_open.jpg' : 'img/r19_door_closed.jpg';
    }
    if (r === 20) {
      const safe = has('r20_gas_balanced');
      if (v === 'room') return safe ? 'img/r20_room_safe.jpg' : 'img/r20_room_alarm.jpg';
      if (v === 'locker') return safe ? 'img/r20_locker_safe.jpg' : 'img/r20_locker_alarm.jpg';
      if (v === 'gas') return safe ? 'img/r20_gas_safe.jpg' : 'img/r20_gas_alarm.jpg';
      if (v === 'cupola') return safe ? 'img/r20_cupola_safe.jpg' : 'img/r20_cupola_alarm.jpg';
      if (v === 'airlock') return has('r20_airlock_open') ? 'img/r20_airlock_open.jpg' : 'img/r20_airlock_closed.jpg';
    }
    if (r === 21) {
      if (v === 'room') return has('r21_bench_open') ? 'img/r21_room_changed.jpg' : 'img/r21_room_main.jpg';
      if (v === 'bench') return has('r21_bench_open') ? 'img/r21_bench_open.jpg' : 'img/r21_bench_clamped.jpg';
      if (v === 'rack') return 'img/r21_rack_idle.jpg';
      if (v === 'pegbox') return has('r21_pegbox_open') ? 'img/r21_pegbox_open.jpg' : 'img/r21_pegbox_idle.jpg';
      if (v === 'door') return has('r21_door_open') ? 'img/r21_door_open.jpg' : 'img/r21_door_closed.jpg';
    }
    if (r === 22) {
      if (v === 'room') return has('r22_cab_open') ? 'img/r22_room_changed.jpg' : 'img/r22_room_main.jpg';
      if (v === 'table') return has('r22_litmus_done') ? 'img/r22_table_litmus.jpg' : 'img/r22_table_idle.jpg';
      if (v === 'ledger') return 'img/r22_ledger_idle.jpg';
      if (v === 'leadcab') return has('r22_cab_open') ? 'img/r22_leadcab_open.jpg' : 'img/r22_leadcab_closed.jpg';
      if (v === 'door') return has('r22_door_open') ? 'img/r22_door_open.jpg' : 'img/r22_door_closed.jpg';
    }
    if (r === 23) {
      if (v === 'room') return has('r23_lid_open') ? 'img/r23_room_changed.jpg' : 'img/r23_room_main.jpg';
      if (v === 'mantel') return has('r23_metro_solved') ? 'img/r23_mantel_active.jpg' : 'img/r23_mantel_idle.jpg';
      if (v === 'keyboard') return 'img/r23_keyboard_idle.jpg';
      if (v === 'soundboard') return has('r23_soundboard_open') ? 'img/r23_soundboard_open.jpg' : 'img/r23_soundboard_idle.jpg';
      if (v === 'door') return has('r23_door_open') ? 'img/r23_door_open.jpg' : 'img/r23_door_closed.jpg';
    }
    if (r === 24) {
      if (v === 'room') return has('r24_uv_on') ? 'img/r24_room_uv.jpg' : 'img/r24_room_main.jpg';
      if (v === 'statue') return has('r24_uv_on') ? 'img/r24_statue_uv.jpg' : 'img/r24_statue_day.jpg';
      if (v === 'dividers') return 'img/r24_dividers_idle.jpg';
      if (v === 'pedestal') return has('r24_ped_open') ? 'img/r24_pedestal_open.jpg' : 'img/r24_pedestal_locked.jpg';
      if (v === 'door') return has('r24_door_open') ? 'img/r24_door_open.jpg' : 'img/r24_door_closed.jpg';
    }
    if (r === 25) {
      if (v === 'room') return has('r25_egg_open') ? 'img/r25_room_changed.jpg' : 'img/r25_room_main.jpg';
      if (v === 'bench') return 'img/r25_bench_idle.jpg';
      if (v === 'egg') return has('r25_egg_open') ? 'img/r25_egg_open.jpg' : 'img/r25_egg_closed.jpg';
      if (v === 'safe') return has('r25_safe_open') ? 'img/r25_safe_open.jpg' : 'img/r25_safe_closed.jpg';
      if (v === 'door') return has('r25_door_open') ? 'img/r25_door_open.jpg' : 'img/r25_door_closed.jpg';
    }
    if (r === 26) {
      const cool = has('r26_kiln_cool');
      if (v === 'room') return cool ? 'img/r26_room_cool.jpg' : 'img/r26_room_hot.jpg';
      if (v === 'kiln') return cool ? 'img/r26_kiln_cool.jpg' : 'img/r26_kiln_hot.jpg';
      if (v === 'prisms') return cool ? 'img/r26_prisms_lit.jpg' : 'img/r26_prisms_idle.jpg';
      if (v === 'furnace') return 'img/r26_furnace_idle.jpg';
      if (v === 'door') return has('r26_door_open') ? 'img/r26_door_open.jpg' : 'img/r26_door_closed.jpg';
    }
    if (r === 27) {
      if (v === 'room') return has('r27_codex_open') ? 'img/r27_room_changed.jpg' : 'img/r27_room_main.jpg';
      if (v === 'codex') return has('r27_codex_open') ? 'img/r27_codex_open.jpg' : 'img/r27_codex_chained.jpg';
      if (v === 'wheel') return 'img/r27_desk_wheel.jpg';
      if (v === 'reliquary') return has('r27_reliquary_open') ? 'img/r27_reliquary_open.jpg' : 'img/r27_reliquary_closed.jpg';
      if (v === 'door') return has('r27_door_open') ? 'img/r27_door_open.jpg' : 'img/r27_door_closed.jpg';
    }
    if (r === 28) {
      if (v === 'room') return has('r28_window_open') ? 'img/r28_room_changed.jpg' : 'img/r28_room_main.jpg';
      if (v === 'chart') return 'img/r28_chart_idle.jpg';
      if (v === 'window') return has('r28_window_open') ? 'img/r28_window_open.jpg' : 'img/r28_window_closed.jpg';
      if (v === 'maptube') return has('r28_tube_open') ? 'img/r28_maptube_open.jpg' : 'img/r28_maptube_closed.jpg';
      if (v === 'door') return has('r28_door_open') ? 'img/r28_door_open.jpg' : 'img/r28_door_closed.jpg';
    }
    return null;
  }

  function currentSceneProps(state, has) {
    const r = state.room, v = state.view, p = [];
    if (r === 19) {
      if (v === 'bench' && has('r19_red_light') && !has('r19_paper_taken')) p.push({ id:'r19_bpaper', asset:'prop_blank_paper', x:69, y:82, w:20, h:14, rot:-4 });
      if (v === 'enlarger' && has('r19_paper_in') && !has('r19_paper_exposed')) p.push({ id:'r19_epaper_in', asset:'prop_blank_paper', x:49, y:80, w:22, h:13, rot:0, inserted:true, turnDeg:0 });
      if (v === 'trays' && has('r19_print_in_trays')) {
        const tx = has('r19_print_fixed') ? 79 : (state.r19TrayStep >= 2 ? 50 : 21);
        p.push({ id:'r19_tprint', asset:'prop_exposed_paper', x:tx, y:61, w:15, h:18, rot:has('r19_print_fixed') ? 4 : -4, inserted:!has('r19_print_fixed'), turnDeg:8 });
      }
    }
    if (r === 20) {
      if (v === 'locker' && !has('r20_blue_taken')) p.push({ id:'r20_bkey', asset:'prop_blue_key', x:71, y:66, w:12, h:16, rot:72 });
      if (v === 'cupola' && has('r20_gas_balanced') && !has('r20_gold_taken')) p.push({ id:'r20_gkey', asset:'prop_gold_key', x:68, y:80, w:12, h:16, rot:76 });
      if (v === 'airlock' && !has('r20_airlock_open')) {
        if (has('r20_blue_in')) p.push({ id:'r20_bkey_in', asset:'prop_blue_key', x:35, y:50, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
        if (has('r20_gold_in')) p.push({ id:'r20_gkey_in', asset:'prop_gold_key', x:65, y:50, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
      }
    }
    if (r === 21) {
      if (v === 'bench' && !has('r21_caliper_taken')) p.push({ id:'r21_cal', asset:'prop_brass_caliper', x:63, y:59, w:22, h:24, rot:20 });
      if (v === 'rack' && has('r21_caliper_mounted')) p.push({ id:'r21_cal_in', asset:'prop_brass_caliper', x:50, y:68, w:16, h:18, rot:12, inserted:true, turnDeg:10 });
      if (v === 'pegbox' && has('r21_pegbox_open') && !has('r21_key_taken')) p.push({ id:'r21_lkey', asset:'prop_atelier_key', x:72, y:57, w:14, h:18, rot:78 });
      if (v === 'door' && has('r21_door_key_in') && !has('r21_door_open')) p.push({ id:'r21_dkey_in', asset:'prop_atelier_key', x:30, y:52, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 22) {
      if (v === 'table') {
        if (!has('r22_litmus_taken')) p.push({ id:'r22_lit', asset:'prop_litmus_vial', x:12, y:74, w:13, h:19, rot:-10 });
        if (has('r22_litmus_in') && !has('r22_litmus_done')) p.push({ id:'r22_lit_in', asset:'prop_litmus_vial', x:50, y:28, w:13, h:19, rot:24, inserted:true, turnDeg:38 });
      }
      if (v === 'leadcab' && has('r22_cab_open') && !has('r22_key_taken')) p.push({ id:'r22_akey', asset:'prop_cellar_key', x:50, y:60, w:13, h:17, rot:84 });
      if (v === 'door' && has('r22_door_key_in') && !has('r22_door_open')) p.push({ id:'r22_dkey_in', asset:'prop_cellar_key', x:37, y:70, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 23) {
      if (v === 'mantel' && !has('r23_hook_taken')) p.push({ id:'r23_hk', asset:'prop_tuning_hook', x:65, y:67, w:16, h:18, rot:-18 });
      if (v === 'soundboard') {
        if (has('r23_hook_in') && !has('r23_soundboard_open')) p.push({ id:'r23_hook_in', asset:'prop_tuning_hook', x:50, y:53, w:16, h:20, rot:-26, inserted:true, turnDeg:42 });
        if (has('r23_soundboard_open') && !has('r23_key_taken')) p.push({ id:'r23_skey', asset:'prop_stage_key', x:50, y:47, w:12, h:16, rot:74 });
      }
      if (v === 'door' && has('r23_door_key_in') && !has('r23_door_open')) p.push({ id:'r23_dkey_in', asset:'prop_stage_key', x:48, y:43, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 24) {
      if (v === 'dividers' && !has('r24_bar_taken')) p.push({ id:'r24_bar', asset:'prop_counter_bar', x:79, y:76, w:16, h:18, rot:-16 });
      if (v === 'pedestal') {
        if (has('r24_bar_in') && !has('r24_ped_open')) p.push({ id:'r24_bar_in', asset:'prop_counter_bar', x:85, y:41, w:14, h:16, rot:-18, inserted:true, turnDeg:22 });
        if (has('r24_ped_open') && !has('r24_key_taken')) p.push({ id:'r24_skey', asset:'prop_gate_key', x:71, y:83, w:12, h:16, rot:72 });
      }
      if (v === 'door' && has('r24_door_key_in') && !has('r24_door_open')) p.push({ id:'r24_dkey_in', asset:'prop_gate_key', x:45.5, y:60.5, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 25) {
      if (v === 'bench') {
        if (!has('r25_pinion_taken')) p.push({ id:'r25_pin', asset:'prop_egg_pinion', x:55.5, y:57.5, w:13, h:16, rot:14 });
        if (!has('r25_stem_taken')) p.push({ id:'r25_stm', asset:'prop_egg_stem', x:80.5, y:46, w:15, h:18, rot:-22 });
      }
      if (v === 'egg' && has('r25_egg_key_in') && !has('r25_egg_open')) p.push({ id:'r25_ekey_in', asset:'prop_egg_gear_key', x:50, y:78.5, w:12, h:18, rot:0, inserted:true, turnDeg:180 });
      if (v === 'safe' && has('r25_safe_open') && !has('r25_key_taken')) p.push({ id:'r25_fkey', asset:'prop_faberge_key', x:50, y:67, w:12, h:16, rot:74 });
      if (v === 'door' && has('r25_door_key_in') && !has('r25_door_open')) p.push({ id:'r25_dkey_in', asset:'prop_faberge_key', x:39.8, y:58.2, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 26) {
      if (v === 'kiln' && !has('r26_pipe_taken')) p.push({ id:'r26_pipe', asset:'prop_blowpipe', x:74.5, y:69, w:22, h:22, rot:48 });
      if (v === 'furnace') {
        if (has('r26_pipe_in') && !has('r26_flue_pulled')) p.push({ id:'r26_pipe_in', asset:'prop_blowpipe', x:50, y:58, w:20, h:22, rot:-20, inserted:true, turnDeg:28 });
        if (has('r26_flue_pulled') && !has('r26_key_taken')) p.push({ id:'r26_ckey', asset:'prop_loft_key', x:50, y:64, w:12, h:16, rot:76 });
      }
      if (v === 'door' && has('r26_door_key_in') && !has('r26_door_open')) p.push({ id:'r26_dkey_in', asset:'prop_loft_key', x:52.9, y:60.3, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 27) {
      if (v === 'wheel' && !has('r27_pin_taken')) p.push({ id:'r27_pin', asset:'prop_clasp_pin', x:75, y:53.5, w:14, h:17, rot:-18 });
      if (v === 'codex' && has('r27_pin_in') && !has('r27_codex_open')) p.push({ id:'r27_pin_in', asset:'prop_clasp_pin', x:89, y:59, w:13, h:17, rot:0, inserted:true, turnDeg:90 });
      if (v === 'reliquary' && has('r27_reliquary_open') && !has('r27_key_taken')) p.push({ id:'r27_skey', asset:'prop_fusuma_key', x:50, y:41, w:12, h:15, rot:76 });
      if (v === 'door' && has('r27_door_key_in') && !has('r27_door_open')) p.push({ id:'r27_dkey_in', asset:'prop_fusuma_key', x:43.5, y:51.8, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    if (r === 28) {
      if (v === 'chart' && !has('r28_arm_taken')) p.push({ id:'r28_arm', asset:'prop_sextant_arm', x:79.5, y:76.5, w:16, h:19, rot:-22 });
      if (v === 'window' && has('r28_arm_in') && !has('r28_window_open')) p.push({ id:'r28_arm_in', asset:'prop_sextant_arm', x:50, y:65, w:16, h:20, rot:14, inserted:true, turnDeg:-48 });
      if (v === 'maptube' && has('r28_tube_open') && !has('r28_key_taken')) p.push({ id:'r28_hkey', asset:'prop_harbor_key', x:74.5, y:57, w:13, h:17, rot:72 });
      if (v === 'door' && has('r28_door_key_in') && !has('r28_door_open')) p.push({ id:'r28_dkey_in', asset:'prop_harbor_key', x:46.6, y:50.5, w:9, h:15, rot:0, inserted:true, turnDeg:90 });
    }
    return p;
  }

  function renderHits(state, has, h) {
    const r = state.room, v = state.view;
    if (r === 19) {
      if (v === 'room') return [h('zoom:bench',1,36,26,62), h('zoom:enlarger',28,20,17,66), h('zoom:trays',46,46,32,46), h('zoom:door',79,14,20,85)].join('');
      if (v === 'bench') return h('r19_openLightBoard',6,8,44,72,'action') + (!has('r19_paper_taken') ? h('r19_takePaper',50,46,44,50,'grab') : '');
      if (v === 'enlarger') {
        if (!has('r19_paper_in') && !has('r19_paper_exposed')) return h('r19_placePaper',24,66,52,28,'action') + h('r19_openEnlarger',26,6,48,58,'action');
        return h('r19_openEnlarger',22,6,56,88,'action');
      }
      if (v === 'trays') {
        if (!has('r19_print_in_trays')) return h('r19_placeExposed',4,36,92,50,'action');
        return h('r19_openTrays',4,36,92,50,'action');
      }
      if (v === 'door') {
        if (has('r19_door_open')) return h('finishEscape',28,8,32,88,'action');
        if (!has('r19_door_unlocked')) return h('r19_openDoorLock',28,28,38,44,'action');
        if (!has('r19_door_unlatched')) return h('r19_pullPin',28,24,38,52,'action');
        return h('r19_rotateDrum',24,14,44,74,'action');
      }
    }
    if (r === 20) {
      if (v === 'room') return [h('zoom:locker',5,14,24,70), h('zoom:gas',30,26,19,46), h('zoom:cupola',50,25,22,54), h('zoom:airlock',73,19,25,60)].join('');
      if (v === 'locker') return h('r20_openLogicBoard',8,13,42,75,'action') + (!has('r20_blue_taken') ? h('r20_takeBlueKey',53,48,35,35,'grab') : '');
      if (v === 'gas') return !has('r20_logic_solved') ? h('r20_tapOfflineGas',16,14,66,82,'action') : h('r20_openGasPanel',16,14,66,82,'action');
      if (v === 'cupola') return h('r20_readSpec',12,14,42,54,'action') + (!has('r20_gas_balanced') ? h('r20_tapLockedVault',51,63,36,35,'action') : (!has('r20_gold_taken') ? h('r20_takeGoldKey',51,63,36,35,'grab') : ''));
      if (v === 'airlock') {
        if (has('r20_airlock_open')) return h('finishEscape',28,12,44,76,'action');
        if (has('r20_blue_in') && has('r20_gold_in')) return h('r20_turnDualKeys',26,34,48,34,'action');
        return (!has('r20_blue_in') ? h('r20_insertBlueKey',25,36,20,28,'action') : '') + (!has('r20_gold_in') ? h('r20_insertGoldKey',55,36,20,28,'action') : '');
      }
    }
    if (r === 21) {
      if (v === 'room') return [h('zoom:bench',1,49,39,49), h('zoom:rack',30,22,25,27), h('zoom:pegbox',48,52,27,39), h('zoom:door',75,14,22,71)].join('');
      if (v === 'bench') return (!has('r21_bench_open') ? h('r21_openClamps',12,6,48,84,'action') : h('r21_readInlay',12,10,30,80,'action')) + (!has('r21_caliper_taken') ? h('r21_takeCaliper',42,39,43,42,'grab') : '');
      if (v === 'rack') return !has('r21_caliper_mounted') ? h('r21_mountCaliper',8,7,84,87,'action') : h('r21_openCaliper',8,7,84,87,'action');
      if (v === 'pegbox') {
        if (!has('r21_pegs_tuned')) return h('r21_openPegbox',5,18,46,67,'action');
        if (!has('r21_pegbox_open')) return h('r21_openPegbox',5,18,46,67,'action') + h('r21_openPegLock',52,27,44,56,'action');
        return !has('r21_key_taken') ? h('r21_takeKey',52,41,39,27,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r21_door_key_in') && !has('r21_door_open')) return h('r21_insertKey',23,38,16,28,'action');
        if (has('r21_door_key_in') && !has('r21_door_open')) return h('r21_turnKey',23,38,16,28,'action');
        return h('finishEscape',26,4,44,90,'action');
      }
    }
    if (r === 22) {
      if (v === 'room') return [h('zoom:table',8,52,24,39), h('zoom:ledger',32,48,22,49), h('zoom:leadcab',56,41,15,41), h('zoom:door',75,18,23,72)].join('');
      if (v === 'table') {
        let o = !has('r22_litmus_taken') ? h('r22_takeLitmus',4,56,16,32,'grab') : '';
        if (!has('r22_litmus_in') && !has('r22_litmus_done')) o += h('r22_placeLitmus',22,22,70,66,'action');
        else if (has('r22_litmus_in') && !has('r22_litmus_done')) o += h('r22_dipPhials',22,22,70,66,'action');
        else o += h('r22_openLitmus',22,22,70,66,'action');
        return o;
      }
      if (v === 'ledger') return h('r22_openLedger',4,8,78,80,'action');
      if (v === 'leadcab') {
        if (!has('r22_cab_unlocked')) return h('r22_openCabLock',27,10,56,82,'action');
        if (!has('r22_cab_open')) return h('r22_crackSeal',27,10,56,82,'action');
        return !has('r22_key_taken') ? h('r22_takeKey',34,48,32,26,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r22_door_key_in') && !has('r22_door_open')) return h('r22_insertKey',27,56,20,28,'action');
        if (has('r22_door_key_in') && !has('r22_door_open')) return h('r22_turnKey',27,56,20,28,'action');
        return h('finishEscape',26,4,46,90,'action');
      }
    }
    if (r === 23) {
      if (v === 'room') return [h('zoom:mantel',6,36,21,56), h('zoom:keyboard',32,58,20,36), h('zoom:soundboard',52,52,20,36), h('zoom:door',78,7,18,82)].join('');
      if (v === 'mantel') return h('r23_openMetronome',18,7,30,81,'action') + (!has('r23_hook_taken') ? h('r23_takeHook',49,58,33,24,'grab') : '');
      if (v === 'keyboard') return h('r23_openPiano',8,33,85,53,'action');
      if (v === 'soundboard') {
        if (!has('r23_lid_open')) return h('r23_tapClosedLid',16,16,68,70,'action');
        if (!has('r23_hook_in') && !has('r23_soundboard_open')) return h('r23_threadHook',34,32,32,38,'action');
        if (has('r23_hook_in') && !has('r23_soundboard_open')) return h('r23_pullLatch',34,32,32,38,'action');
        return !has('r23_key_taken') ? h('r23_takeKey',34,36,32,22,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r23_door_key_in') && !has('r23_door_open')) return h('r23_insertKey',38,30,18,24,'action');
        if (has('r23_door_key_in') && !has('r23_door_open')) return h('r23_turnKey',38,30,18,24,'action');
        return h('finishEscape',22,4,56,88,'action');
      }
    }
    if (r === 24) {
      if (v === 'room') return [h('zoom:statue',4,22,18,70), h('zoom:dividers',22,48,29,46), h('zoom:pedestal',53,36,19,58), h('zoom:door',72,10,26,72)].join('');
      if (v === 'statue') {
        if (!has('r24_hood_down')) return h('r24_drawHood',6,10,82,82,'action');
        if (!has('r24_uv_on')) return h('r24_igniteUV',6,10,82,82,'action');
        return h('r24_inspectUV',6,10,82,82,'action');
      }
      if (v === 'dividers') return h('r24_openDividers',8,16,56,76,'action') + (!has('r24_bar_taken') ? h('r24_takeBar',66,58,28,34,'grab') : '');
      if (v === 'pedestal') {
        if (!has('r24_ped_unlocked')) return h('r24_openPedLock',14,22,42,48,'action');
        if (!has('r24_bar_in') && !has('r24_ped_open')) return h('r24_openLever',50,26,46,44,'action');
        if (has('r24_bar_in') && !has('r24_ped_open')) return h('r24_liftBust',50,26,46,44,'action');
        return !has('r24_key_taken') ? h('r24_takeKey',58,66,26,28,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r24_door_key_in') && !has('r24_door_open')) return h('r24_insertKey',38,48,16,24,'action');
        if (has('r24_door_key_in') && !has('r24_door_open')) return h('r24_turnKey',38,48,16,24,'action');
        return h('finishEscape',24,12,52,82,'action');
      }
    }
    if (r === 25) {
      if (v === 'room') return [h('zoom:bench',1,52,31,46), h('zoom:egg',35,29,13,61), h('zoom:safe',54,27,15,51), h('zoom:door',74,10,24,77)].join('');
      if (v === 'bench') return h('r25_readAssay',6,46,35,48,'action') + (!has('r25_pinion_taken') ? h('r25_takePinion',42,40,25,34,'grab') : '') + (!has('r25_stem_taken') ? h('r25_takeStem',68,30,27,34,'grab') : '');
      if (v === 'egg') {
        if (!has('r25_egg_key_in') && !has('r25_egg_open')) return h('r25_insertEggKey',34,6,32,90,'action');
        if (has('r25_egg_key_in') && !has('r25_egg_open')) return h('r25_windEgg',34,6,32,90,'action');
        return h('r25_readEggOrder',34,6,32,90,'action');
      }
      if (v === 'safe') {
        if (!has('r25_egg_open')) return h('r25_tapHiddenSafe',24,16,52,68,'action');
        if (!has('r25_safe_open')) return h('r25_openSafeWheel',24,16,52,68,'action');
        return !has('r25_key_taken') ? h('r25_takeKey',32,52,36,28,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r25_door_key_in') && !has('r25_door_open')) return h('r25_insertKey',34,45,14,24,'action');
        if (has('r25_door_key_in') && !has('r25_door_open')) return h('r25_turnKey',34,45,14,24,'action');
        return h('finishEscape',34,16,32,74,'action');
      }
    }
    if (r === 26) {
      if (v === 'room') return [h('zoom:kiln',1,23,25,67), h('zoom:prisms',28,48,25,44), h('zoom:furnace',53,31,21,45), h('zoom:door',76,18,22,64)].join('');
      if (v === 'kiln') return h('r26_openKiln',10,14,38,58,'action') + (!has('r26_pipe_taken') ? h('r26_takePipe',50,56,48,36,'grab') : '');
      if (v === 'prisms') return !has('r26_kiln_cool') ? h('r26_tapDarkPrisms',12,18,76,68,'action') : h('r26_openPrisms',12,18,76,68,'action');
      if (v === 'furnace') {
        if (!has('r26_kiln_cool')) return h('r26_tapHotFurnace',24,24,52,52,'action');
        if (!has('r26_pipe_in') && !has('r26_flue_pulled')) return h('r26_insertPipe',24,24,52,52,'action');
        if (has('r26_pipe_in') && !has('r26_flue_pulled')) return h('r26_drawKey',24,24,52,52,'action');
        return !has('r26_key_taken') ? h('r26_takeKey',32,54,36,20,'grab') : '';
      }
      if (v === 'door') {
        if (has('r26_door_open')) return h('finishEscape',30,10,40,82,'action');
        if (!has('r26_shield_open')) return h('r26_openDoorShield',50,36,18,18,'action');
        if (!has('r26_door_key_in')) return h('r26_insertKey',47,53,12,16,'action');
        return h('r26_turnKey',47,53,12,16,'action');
      }
    }
    if (r === 27) {
      if (v === 'room') return [h('zoom:codex',7,44,22,50), h('zoom:wheel',31,50,26,46), h('zoom:reliquary',57,18,14,42), h('zoom:door',73,10,24,76)].join('');
      if (v === 'codex') {
        if (!has('r27_pin_in') && !has('r27_codex_open')) return h('r27_insertPin',14,12,82,78,'action');
        if (has('r27_pin_in') && !has('r27_codex_open')) return h('r27_openCodex',14,12,82,78,'action');
        return h('r27_readCodex',14,12,82,78,'action');
      }
      if (v === 'wheel') return h('r27_openWheel',8,22,44,60,'action') + h('r27_readSeal',60,4,34,30,'action') + (!has('r27_pin_taken') ? h('r27_takePin',58,38,34,34,'grab') : '');
      if (v === 'reliquary') {
        if (!has('r27_reliquary_open')) return h('r27_openReliquary',28,22,44,62,'action');
        return !has('r27_key_taken') ? h('r27_takeKey',32,28,36,22,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r27_door_key_in') && !has('r27_door_open')) return h('r27_insertKey',38,41,12,20,'action');
        if (has('r27_door_key_in') && !has('r27_door_open')) return h('r27_turnKey',38,41,12,20,'action');
        return h('finishEscape',32,8,36,82,'action');
      }
    }
    if (r === 28) {
      if (v === 'room') return [h('zoom:chart',1,66,45,33), h('zoom:window',27,4,18,61), h('zoom:maptube',49,48,25,41), h('zoom:door',76,26,23,64)].join('');
      if (v === 'chart') return h('r28_openChart',6,10,52,82,'action') + (!has('r28_arm_taken') ? h('r28_takeArm',65,55,30,40,'grab') : '');
      if (v === 'window') {
        if (!has('r28_arm_in') && !has('r28_window_open')) return h('r28_mountArm',30,36,40,56,'action');
        if (has('r28_arm_in') && !has('r28_window_open')) return h('r28_openShutters',30,36,40,56,'action');
        return h('r28_openSextant',30,36,40,56,'action');
      }
      if (v === 'maptube') {
        if (!has('r28_tube_unlocked')) return h('r28_openTubeLock',26,22,46,46,'action');
        if (!has('r28_tube_open')) return h('r28_twistCap',66,30,24,48,'action');
        return !has('r28_key_taken') ? h('r28_takeKey',62,34,24,44,'grab') : '';
      }
      if (v === 'door') {
        if (!has('r28_door_key_in') && !has('r28_door_open')) return h('r28_insertKey',40,34,16,34,'action');
        if (has('r28_door_key_in') && !has('r28_door_open')) return h('r28_turnKey',40,34,16,34,'action');
        return h('finishEscape',32,16,36,74,'action');
      }
    }
    return '';
  }

  function getNextHint(state, has, L) {
    const r = state.room;
    if (r === 19) {
      if (!has('r19_red_light') && !has('r19_print_fixed')) return { text: L('Zoom into the left reagent bench, note the 4 flask band colors (A=Red, B=Blue, C=Green, D=Yellow), then flip the switch to RED SAFELIGHT!', '点左侧试剂工作台，记住白光下四瓶色带（A红、B蓝、C绿、D黄），然后切至红光安全灯！'), spot: { view:'room', x:15, y:58 } };
      if (!has('r19_paper_taken')) return { text: L('Under Red Safelight, grab Unexposed Photo Paper from the Ilford box on the right of the bench (and note cyan f/4 @ 4s → f/8).', '红光安全灯下，拾取工作台右侧相纸盒里的「未曝光银盐相纸」（并记下青字 f/4 @ 4s → f/8）。'), spot: { view:'bench', x:74, y:68 } };
      if (!has('r19_paper_in') && !has('r19_paper_exposed')) return { text: L('Zoom into the Beseler enlarger, pick Photo Paper in toolbox, and place it on the easel under Red Safelight.', '点中央放大机放大，选中「未曝光银盐相纸」放到红光下的底板框上。'), spot: { view:'room', x:40, y:54 } };
      if (!has('r19_paper_exposed')) return { text: L('Tap the enlarger: thin lens 1/50=1/75+1/v → v=150mm; f/4→f/8 cuts light 4× → 16s! Set v=150mm, f/8, 16s & expose!', '点放大机：薄透镜 1/50=1/75+1/v 得 v=150mm；光圈 f/4→f/8 降 2 档耗时 ×4 得 16s！设 150mm、f/8、16s 曝光！'), spot: { view:'enlarger', x:50, y:46 } };
      if (!has('r19_print_in_trays')) return { text: L('Zoom into the 3 chemical trays, pick Exposed Print in toolbox, and submerge it under Red Safelight.', '点右侧三联药盘放大，选中「潜影已曝光相纸」放入药盘。'), spot: { view:'room', x:64, y:62 } };
      if (!has('r19_print_fixed')) return { text: L('Process the print strictly in order: Tray 1 Developer → Tray 2 Stop Bath → Tray 3 Fixer (reveals A=6, B=2, C=9, D=4)!', '严格按序冲洗：1号显影液 → 2号停显液 → 3号定影液（永久显出 A=6, B=2, C=9, D=4）！'), spot: { view:'trays', x:50, y:56 } };
      if (!has('r19_door_unlocked')) return { text: L('Map door gems 🟢🔴🟡🔵 to White-Light flask colors (Green=C=9, Red=A=6, Yellow=D=4, Blue=B=2) → Enter 9642!', '对照白光瓶色与门锁宝石 🟢🔴🟡🔵（绿C=9、红A=6、黄D=4、蓝B=2）→ 暗门输入 9642！'), spot: { view:'room', x:88, y:52 } };
      if (!has('r19_door_unlatched')) return { text: L('Tap the unlocked interlock pin on the darkroom door to draw it open.', '点击暗门上已解锁的安全插销将其拔开。'), spot: { view:'door', x:50, y:50 } };
      return { text: L('Tap the revolving light-trap drum again to rotate open into the bright studio!', '再点一次旋转遮光暗门步入明亮影棚逃脱！'), spot: { view:'door', x:50, y:50 } };
    }
    if (r === 20) {
      if (!has('r20_blue_taken')) return { text: L('Zoom into the left EVA suit locker and collect the Commander Blue Airlock Key.', '点左侧宇航服柜放大，拾取指挥官蓝色气闸钥匙。'), spot: { view:'room', x:14, y:56 } };
      if (!has('r20_logic_solved')) return { text: L('Solve the 4-gate IEEE Boolean board (G4=XOR(OR(B,C),C)=1 → C=0,B=1 → A=0,D=1): set switches 0-1-0-1!', '解开四门布尔电路板（G4=1 得 C=0,B=1，推得 A=0,D=1）：将开关拨为 0-1-0-1！'), spot: { view:'locker', x:68, y:52 } };
      if (!has('r20_gas_balanced')) return { text: L('Cupola spec: 21 kPa O₂, 75 kPa N₂, 4 kPa He (100 kPa). Dial Gas Panel cylinders to 3-2-5!', '穹顶指标：21 O₂ / 75 N₂ / 4 He (100 kPa)。气路面板三阀调至 3-2-5！'), spot: { view:'room', x:38, y:56 } };
      if (!has('r20_gold_taken')) return { text: L('Cabin safe! Zoom into the cupola window and grab the Engineer Gold Override Key from the unlatched mag-vault.', '气压恢复安全！点观地穹顶窗放大，拾取解锁磁舱里的工程师金色覆写钥匙。'), spot: { view:'room', x:62, y:52 } };
      if (!has('r20_blue_in') || !has('r20_gold_in')) return { text: L('Zoom into the circular bulkhead airlock and insert BOTH Blue Airlock Key and Gold Override Key.', '点右侧圆形气闸舱门放大，分别选中蓝钥匙与金钥匙插进左右双锁孔。'), spot: { view:'room', x:86, y:52 } };
      return { text: L('Tap the twin seated keys to turn them simultaneously and open the orbital airlock!', '点击已插好的双钥匙同步转动，打开空间站气闸逃脱！'), spot: { view:'airlock', x:50, y:52 } };
    }
    if (r === 21) {
      if (!has('r21_caliper_taken')) return { text: L('Zoom into the left spruce workbench and pick up the Brass Vernier Caliper.', '点左侧云杉工作台放大，拾取黄铜游标卡尺。'), spot: { view:'room', x:16, y:64 } };
      if (!has('r21_bench_open')) return { text: L('Release the 3 wood-glue spool clamps in safe tension-relief order: Center → Left → Right!', '按均衡卸力顺序松开三组木胶夹：中 → 左 → 右（Center → Left → Right）！'), spot: { view:'bench', x:38, y:52 } };
      if (!has('r21_caliper_mounted')) return { text: L('Zoom into the suspended violin rack, pick Brass Caliper, and measure F-holes (I:75/25=3, II:80/16=5, III:84/12=7, IV:72/18=4).', '点悬挂提琴架放大，选中「黄铜游标卡尺」量取四琴 F 孔长宽比（I=3, II=5, III=7, IV=4）。'), spot: { view:'room', x:42, y:44 } };
      if (!has('r21_pegs_tuned')) return { text: L('Zoom into the 4-string pegbox and pluck strings lowest-to-highest pitch (Mersenne f∝√T/d): II(G) → IV(D) → I(A) → III(E)!', '点四弦琴头座放大，按梅森定律由低到高拨响琴弦：II(G) → IV(D) → I(A) → III(E)！'), spot: { view:'room', x:66, y:56 } };
      if (!has('r21_pegbox_open')) return { text: L('Map F-hole ratios in pitch order II, IV, I, III → Enter 5437 on the pegbox brass vault!', '按音高顺序 II、IV、I、III 填入 F 孔比值 → 琴头座铜锁输入 5437！'), spot: { view:'pegbox', x:50, y:70 } };
      if (!has('r21_key_taken')) return { text: L('Grab the Florentine Workshop Key from the opened pegbox vault.', '拾取琴头座暗格里的佛罗伦萨工坊钥匙。'), spot: { view:'pegbox', x:54, y:74 } };
      if (!has('r21_door_key_in')) return { text: L('Zoom into the carved walnut door, pick Workshop Key, and insert it.', '点右侧雕花胡桃木门放大，选中「佛罗伦萨工坊钥匙」插入锁孔。'), spot: { view:'room', x:88, y:52 } };
      return { text: L('Tap the inserted Workshop Key to open the Florentine atelier door!', '再点一下钥匙推开佛罗伦萨制琴工坊大门！'), spot: { view:'door', x:62, y:58 } };
    }
    if (r === 22) {
      if (!has('r22_litmus_taken')) return { text: L('Zoom into the left apothecary slab and collect the Brass Litmus Strip Vial.', '点左侧药剂石台放大，拾取黄铜石蕊试纸筒。'), spot: { view:'room', x:15, y:64 } };
      if (!has('r22_litmus_in') && !has('r22_litmus_done')) return { text: L('Pick Litmus Vial in toolbox and place it at the 4 clear crystal poison phials.', '选中「黄铜石蕊试纸筒」放到右侧四支透明毒药水晶瓶旁。'), spot: { view:'table', x:64, y:52 } };
      if (!has('r22_litmus_done')) return { text: L('Tap the phial rack to dip all 4 strips! pH order Red→Yellow→Green→Violet: Belladonna, Hemlock, Arsenic, Aconite.', '点击瓶架依次浸入四根试纸！酸碱顺序红→黄→绿→紫：颠茄、毒芹、砒霜、乌头。'), spot: { view:'table', x:64, y:52 } };
      if (!has('r22_cab_unlocked')) return { text: L('1742 Latin ledger (1ʒ = 3℈): Belladonna=7, Hemlock=5, Arsenic=9, Aconite=4 → Enter 7594 on the lead cabinet!', '1742 拉丁药典（1ʒ = 3℈）：颠茄7、毒芹5、砒霜9、乌头4 → 防毒铁柜输入 7594！'), spot: { view:'room', x:65, y:54 } };
      if (!has('r22_cab_open')) return { text: L('Tap the unlocked lead cabinet again to crack the crimson royal wax seal open!', '再点一下防毒铁柜撬断红蜡封打开柜门！'), spot: { view:'leadcab', x:50, y:52 } };
      if (!has('r22_key_taken')) return { text: L('Collect the Lead-Cased Archive Key inside the unsealed poison cabinet.', '拾取铁柜里的铅鞘档案钥匙。'), spot: { view:'leadcab', x:52, y:66 } };
      if (!has('r22_door_key_in')) return { text: L('Zoom into the iron-banded archive door, pick Archive Key, and insert it.', '点右侧包铁档案门放大，选中「铅鞘档案钥匙」插入锁孔。'), spot: { view:'room', x:88, y:52 } };
      return { text: L('Tap the inserted Archive Key to exit the Habsburg poison archive!', '再点一下钥匙打开皇家药剂毒物档案室大门！'), spot: { view:'door', x:60, y:58 } };
    }
    if (r === 23) {
      if (!has('r23_hook_taken')) return { text: L('Zoom into the left marble mantel and grab the Brass Soundboard Hook.', '点左侧壁炉台放大，拾取黄铜音板钩匙。'), spot: { view:'room', x:14, y:54 } };
      if (!has('r23_metro_solved')) return { text: L('3/4 Waltz: 20 measures × 3 = 60 beats in 45s → 80 BPM! Set the Maelzel metronome to 80 BPM & release!', '3/4 拍华尔兹 20 小节=60 拍耗时 45 秒 → 80 BPM！将节拍器滑块调至 80 并释放！'), spot: { view:'mantel', x:64, y:50 } };
      if (!has('r23_lid_open')) return { text: L('Zoom into the Bösendorfer keyboard! Start at pearl-dotted E and walk +4, −3, +6, −5 semitones: E → G# → F → B → F#!', '点钢琴键盘放大！从带珍珠点的 E 键起按 +4、−3、+6、−5 半音依次弹奏：E → G# → F → B → F#！'), spot: { view:'room', x:41, y:66 } };
      if (!has('r23_hook_in') && !has('r23_soundboard_open')) return { text: L('Zoom into the opened golden piano soundboard, pick Soundboard Hook, and thread it into the latch.', '点掀开的钢琴音板放大，选中「黄铜音板钩匙」穿过琴弦钩住暗扣。'), spot: { view:'room', x:63, y:38 } };
      if (!has('r23_soundboard_open')) return { text: L('Tap the threaded Soundboard Hook again to pull open the spruce niche!', '再点一下黄铜钩匙拉开音板暗格！'), spot: { view:'soundboard', x:50, y:54 } };
      if (!has('r23_key_taken')) return { text: L('Grab the Gilded Salon Key resting on green felt inside the soundboard.', '拾取音板暗格里的维也纳沙龙镀金钥匙。'), spot: { view:'soundboard', x:52, y:64 } };
      if (!has('r23_door_key_in')) return { text: L('Zoom into the gilded double salon doors, pick Gilded Salon Key, and insert it.', '点右侧镀金双开门放大，选中「沙龙镀金钥匙」插入锁孔。'), spot: { view:'room', x:88, y:52 } };
      return { text: L('Tap the inserted Salon Key to swing open the Viennese music salon doors!', '再点一下钥匙推开维也纳音乐沙龙双开门！'), spot: { view:'door', x:50, y:56 } };
    }
    if (r === 24) {
      if (!has('r24_bar_taken')) return { text: L('Zoom into the marble drafting slab and collect the 6 kg Bronze Counterweight Bar.', '点中左侧大理石绘图台放大，拾取 6 公斤青铜配重块。'), spot: { view:'room', x:43, y:68 } };
      if (!has('r24_hood_down')) return { text: L('Zoom into the Carrara marble statue (note 18 kg stamp) and lower the velvet blackout hood.', '点左侧大理石雕像放大（留意底座 18 kg 钢印），拉下遮光黑绒帘。'), spot: { view:'room', x:17, y:50 } };
      if (!has('r24_uv_on')) return { text: L('Tap the shaded statue bay again to ignite the UV lamp (reveals cracks 8, 3, 13, 5 top-to-bottom)!', '再点一下开启紫外检测灯，显出由上而下的荧光裂纹长度 8、3、13、5！'), spot: { view:'statue', x:50, y:48 } };
      if (!has('r24_ped_unlocked')) return { text: L('Use the 3-leg Golden Dividers (L/1.618): 8→5, 3→2, 13→8, 5→3 → Enter 5283 on the pedestal!', '用三脚黄金比例规（L÷1.618）：8→5、3→2、13→8、5→3 → 洞石底座输入 5283！'), spot: { view:'room', x:66, y:60 } };
      if (!has('r24_bar_in') && !has('r24_ped_open')) return { text: L('Tap the unlocked pedestal lever, pick 6 kg Bronze Bar in toolbox, and hook it at the 3× notch (6×3=18 kg)!', '点开底座杠杆舱，选中「6公斤青铜配重块」挂在 3× 刻度槽（6×3=18 kg）！'), spot: { view:'pedestal', x:50, y:54 } };
      if (!has('r24_ped_open')) return { text: L('Tap the hooked 6 kg Bronze Bar again to lift the 18 kg marble bust cleanly!', '再点一下挂好的配重杠杆平稳抬起大理石雕像！'), spot: { view:'pedestal', x:60, y:60 } };
      if (!has('r24_key_taken')) return { text: L('Collect the Baroque Atelier Key revealed beneath the lifted pedestal.', '拾取底座下方露出的巴洛克工坊钥匙。'), spot: { view:'pedestal', x:50, y:64 } };
      if (!has('r24_door_key_in')) return { text: L('Zoom into the arched travertine doors, pick Atelier Key, and insert it.', '点右侧拱形洞石门放大，选中「巴洛克工坊钥匙」插入锁孔。'), spot: { view:'room', x:88, y:52 } };
      return { text: L('Tap the inserted Atelier Key to step out onto the sunlit Roman piazza!', '再点一下钥匙推开工坊大门步入罗马阳光广场！'), spot: { view:'door', x:52, y:58 } };
    }
    if (r === 25) {
      if (!has('r25_pinion_taken') || !has('r25_stem_taken')) return { text: L('Zoom into the left jeweler bench and collect BOTH Gold Pinion and Ruby Key Stem (and read the 4 alloy slips!).', '点左侧珠宝工作台放大，拾取「微型纯金小齿轮」与「红宝石发条柄杆」（并查看四张熔金配方单）。'), spot: { view:'room', x:16, y:64 } };
      if (!has('r25_key_forged')) return { text: L('Tap 🔍 on Ruby Key Stem in toolbox, pick Gold Pinion, and tap the arbor to assemble Fabergé Gear-Key!', '点道具栏「红宝石发条柄杆」🔍，再选「微型纯金小齿轮」点击组装成「法贝热发条齿轮钥」！'), spot: null };
      if (!has('r25_egg_key_in') && !has('r25_egg_open')) return { text: L('Zoom into the Ruby Guilloché Egg, pick Fabergé Gear-Key, and insert it into the top finial.', '点红宝石珐琅彩蛋放大，选中「法贝热发条齿轮钥」插进顶部孔槽。'), spot: { view:'room', x:42, y:56 } };
      if (!has('r25_egg_open')) return { text: L('Tap the inserted Gear-Key to wind & bloom the Ruby Egg (reveals R-L-R-L order & hidden wall safe)!', '再点一下上弦绽放红宝石彩蛋（显出 R-L-R-L 顺序并推开隐藏保险箱壁板）！'), spot: { view:'egg', x:50, y:36 } };
      if (!has('r25_safe_open')) return { text: L('Weighted gold purity: Crown=20K, Scepter=15K, Orb=14K, Chalice=9K! Dial safe wheel: R20 → L15 → R14 → L9!', '加权含金量：皇冠 20K、权杖 15K、宝球 14K、圣杯 9K！在保险箱转轮依次锁入 R20 → L15 → R14 → L9！'), spot: { view:'room', x:65, y:52 } };
      if (!has('r25_key_taken')) return { text: L('Grab the Imperial Salon Master Key from the opened velvet safe.', '拾取丝绒保险箱里的帝国沙龙金钥匙。'), spot: { view:'safe', x:52, y:64 } };
      if (!has('r25_door_key_in')) return { text: L('Zoom into the gilded mahogany door, pick Imperial Key, and insert it.', '点右侧镀金红木门放大，选中「帝国沙龙金钥匙」插入锁孔。'), spot: { view:'room', x:88, y:52 } };
      return { text: L('Tap the inserted Imperial Key to exit the St. Petersburg Fabergé atelier!', '再点一下钥匙推开圣彼得堡帝国金匠工坊大门！'), spot: { view:'door', x:62, y:56 } };
    }
    if (r === 26) {
      if (!has('r26_pipe_taken')) return { text: L('Zoom into the left annealing kiln bench and pick up the Iron Blowpipe.', '点左侧退火窑台面放大，拾取长铁玻璃吹管钩。'), spot: { view:'room', x:15, y:58 } };
      if (!has('r26_kiln_cool')) return { text: L('Annealing ramps: (520−440)/20=4h, (440−260)/60=3h, (260−60)/100=2h! Set kiln cams 4-3-2 & pull vent!', '退火降温时长：(520−440)/20=4h、(440−260)/60=3h、(260−60)/100=2h！调至 4-3-2 拉下排气杆！'), spot: { view:'kiln', x:64, y:50 } };
      if (!has('r26_pipe_in') && !has('r26_flue_pulled')) return { text: L('Zoom into the cooled brick furnace flue, pick Iron Blowpipe, and reach inside.', '点冷却后的砖砌熔炉烟道放大，选中「长铁玻璃吹管钩」伸入烟道。'), spot: { view:'room', x:64, y:60 } };
      if (!has('r26_flue_pulled')) return { text: L('Tap the extended Blowpipe again to hook out the Wrought-Iron Canal Key!', '再点一下长铁吹管把运河大门钥匙钩出来！'), spot: { view:'furnace', x:54, y:58 } };
      if (!has('r26_key_taken')) return { text: L('Pick up the Wrought-Iron Canal Key resting on the furnace hearth.', '拾取炉台上的锻铁运河钥匙。'), spot: { view:'furnace', x:50, y:72 } };
      if (!has('r26_shield_open')) return { text: L('Sunlit RGB prisms (R=3, G=5, B=1): Cyan(G+B)=6, White(R+G+B)=9, Magenta(R+B)=4, Yellow(R+G)=8 → Enter 6948 on door!', '三原色光叠加（R=3, G=5, B=1）：青6、白9、品红4、黄8 → 大门彩玻锁盖输入 6948！'), spot: { view:'room', x:88, y:52 } };
      if (!has('r26_door_key_in')) return { text: L('Pick Canal Key in toolbox and insert it into the exposed keyhole.', '选中「锻铁运河钥匙」插进露出的锁孔。'), spot: { view:'door', x:62, y:60 } };
      return { text: L('Tap the inserted Canal Key to open the warehouse door onto the Venetian canal!', '再点一下钥匙推开木门步向威尼斯穆拉诺运河！'), spot: { view:'door', x:62, y:60 } };
    }
    if (r === 27) {
      if (!has('r27_pin_taken')) return { text: L('Zoom into the scholar desk, grab the Forged Iron Clasp Pin, and inspect the crimson VII wheel wax seal.', '点抄本室书桌放大，拾取锻铁链锁拔销，并查看红蜡 VII 转盘印章。'), spot: { view:'room', x:43, y:62 } };
      if (!has('r27_pin_in') && !has('r27_codex_open')) return { text: L('Zoom into the iron-chained folio, pick Iron Clasp Pin, and insert it into the chain hasp.', '点中央铁链羊皮巨典放大，选中「锻铁链锁拔销」插进铁链锁孔。'), spot: { view:'room', x:17, y:60 } };
      if (!has('r27_codex_open')) return { text: L('Tap the inserted Clasp Pin again to release the chain & open the folio (drop-caps: C-L-P-S)!', '再点一下拔销松开铁链翻开巨典（镀金首字母：C-L-P-S）！'), spot: { view:'codex', x:52, y:54 } };
      if (!has('r27_reliquary_open')) return { text: L('Set the desk Caesar wheel to shift +7 (Outer A↔Inner H): C→V, L→E, P→I, S→L → Dial VEIL on the reliquary!', '书桌凯撒密码盘调至偏移 +7（外A对内H）：C→V、L→E、P→I、S→L → 圣物匣拨出 VEIL！'), spot: { view:'room', x:66, y:54 } };
      if (!has('r27_key_taken')) return { text: L('Collect the Gothic Scriptorium Key inside the unlocked reliquary.', '拾取打开圣物匣里的哥特抄本室钥匙。'), spot: { view:'reliquary', x:52, y:64 } };
      if (!has('r27_door_key_in')) return { text: L('Zoom into the Gothic oak door, pick Scriptorium Key, and insert it.', '点右侧哥特橡木门放大，选中「哥特抄本室钥匙」插入锁孔。'), spot: { view:'room', x:88, y:52 } };
      return { text: L('Tap the inserted Scriptorium Key to step out into the sunlit Oxford cloister!', '再点一下钥匙推开橡木大门步入牛津阳光回廊！'), spot: { view:'door', x:62, y:58 } };
    }
    if (r === 28) {
      if (!has('r28_arm_taken')) return { text: L('Zoom into the Blaeu chart table — collect Sextant Arm and study the 14:20 GMT clock & course log!', '点左侧布劳海图桌放大——拾取「黄铜六分仪游标臂」，并查看 14:20 GMT 天文钟与航行日志！'), spot: { view:'room', x:16, y:64 } };
      if (!has('r28_arm_in') && !has('r28_window_open')) return { text: L('Zoom into the harbor window, pick Sextant Arm, and mount it on the marine sextant.', '点临港铅框窗放大，选中「黄铜六分仪游标臂」装上六分仪。'), spot: { view:'room', x:43, y:44 } };
      if (!has('r28_window_open')) return { text: L('Tap the mounted Sextant Arm again to throw open the harbor shutters & sight the equinox sun!', '再点一下推开港口百叶窗并用六分仪观测春分正午太阳！'), spot: { view:'window', x:50, y:56 } };
      if (!has('r28_sextant_read')) return { text: L('Dial the sextant vernier to 35° so the equinox sun kisses the sea horizon (Start Lat = 90°−35° = 55°N)!', '拨动六分仪游标至 35° 使春分太阳下缘贴齐海平线（出发纬度 = 90°−35° = 55°N）！'), spot: { view:'window', x:50, y:50 } };
      if (!has('r28_tube_unlocked')) return { text: L('Start 55°N 35°W (14:20 GMT). Leg 1: +300NM N (+5°→60°N). Leg 2: 120NM E @ 60°N (30NM/° → −4°W→31°W) → Enter 6031!', '起点 55°N 35°W。航段一北行 300 海里 (+5°→60°N)；航段二沿 60°N 东行 120 海里 (30海里/度→31°W) → 海图筒输入 6031！'), spot: { view:'room', x:66, y:62 } };
      if (!has('r28_tube_open')) return { text: L('Tap the aligned brass map-tube cryptex again to twist off its embossed end-cap!', '再点一下海图密码筒旋开黄铜端盖！'), spot: { view:'maptube', x:50, y:52 } };
      if (!has('r28_key_taken')) return { text: L('Collect the VOC Harbor-Hall Master Key inside the opened map tube.', '拾取海图筒里的航海大厅黄铜总钥匙。'), spot: { view:'maptube', x:52, y:66 } };
      if (!has('r28_door_key_in')) return { text: L('Zoom into the Amsterdam harbor doors, pick VOC Harbor Key, and insert it.', '点右侧阿姆斯特丹港口大门放大，选中「航海大厅总钥匙」插入锁孔。'), spot: { view:'room', x:88, y:52 } };
      return { text: L('Tap the inserted VOC Harbor Key to open the grand doors onto the sunlit Amsterdam canal quay!', '再点一下钥匙推开航海大厅双开门，迎来宗师级大结局通关！'), spot: { view:'door', x:50, y:58 } };
    }
    return null;
  }

  function renderOverlay(ctx) {
    const { state, has, L } = ctx;
    const ov = state.overlay;
    if (!ov) return null;

    // W3.1 Room 19: White Light vs Red Safelight Chromatic Separation Board
    if (ov === 'r19LightBoard') {
      const red = has('r19_red_light');
      const flasks = [
        { k:'A', col:'#ef4444', en:'Red', zh:'红' },
        { k:'B', col:'#3b82f6', en:'Blue', zh:'蓝' },
        { k:'C', col:'#22c55e', en:'Green', zh:'绿' },
        { k:'D', col:'#facc15', en:'Yellow', zh:'黄' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>${red ? '🔴' : '💡'} ${L('Darkroom Safelight & Reagent Bench','暗房光源切换与四色试剂瓶')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:8px;width:100%;">
            <button class="top-btn" style="flex:1;height:38px;justify-content:center;font-weight:800;${!red?'background:#f8fafc;color:#111;border-color:#fff;':''}" data-act="r19SetLight:white">💡 ${L('WHITE LIGHT','白光工作灯')}</button>
            <button class="top-btn" style="flex:1;height:38px;justify-content:center;font-weight:800;${red?'background:#b91c1c;color:#fff;border-color:#f87171;':''}" data-act="r19SetLight:red">🔴 ${L('RED SAFELIGHT','红光安全灯')}</button>
          </div>
          <div style="width:100%;padding:12px;border-radius:10px;background:${red?'linear-gradient(180deg,#450a0a,#2a0606)':'linear-gradient(180deg,#f5f2ea,#e5e0d5)'};border:1.5px solid ${red?'#dc2626':'#a8a29e'};position:relative;overflow:hidden;text-align:center;">
            <div style="font-size:9.5px;font-weight:800;letter-spacing:1.4px;color:${red?'#fca5a5':'#57534e'};margin-bottom:6px;">${L('RECIPROCITY WALL CHART','曝光倒易律墙贴')}</div>
            <div style="font-family:monospace;font-size:21px;font-weight:900;letter-spacing:1.5px;color:${red?'#090505':'#0e7490'};position:relative;z-index:2;padding:6px 0;">
              ${red ? 'f/4 @ 4s  →  f/8' : 'f/4 @ 4s  →  f/8'}
            </div>
            ${!red ? `<div style="position:absolute;inset:20px 8px 8px 8px;z-index:3;pointer-events:none;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;font-family:monospace;font-size:18px;font-weight:900;color:rgba(220,38,38,0.88);transform:rotate(-2deg);letter-spacing:2px;">f/2·8#9s×f/16·32s#f/4@88s/f/11</div>` : ''}
            <div style="font-size:10.5px;color:${red?'#fecaca':'#7f1d1d'};margin-top:4px;position:relative;z-index:4;">${red ? L('Red decoy ink vanished cleanly under crimson safelight!','红光安全灯下，红色干扰笔迹完全隐形，露出纯黑青色曝光基准！') : L('Cluttered with overlapping red decoy ink — switch to Red Safelight to filter it out!','白色灯光下红色干扰字迹与青字重叠——切至红光安全灯滤除红色干扰！')}</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;">
            ${flasks.map(f => `<div style="padding:10px 6px;border-radius:10px;background:${red?'rgba(127,29,29,0.35)':'rgba(255,255,255,0.06)'};border:1px solid ${red?'rgba(248,113,113,0.3)':'rgba(255,255,255,0.16)'};text-align:center;">
              <div style="font-size:15px;font-weight:900;font-family:monospace;color:${red?'#fca5a5':'var(--gold)'};">${f.k}</div>
              <div style="width:36px;height:44px;margin:6px auto;border-radius:8px 8px 14px 14px;background:${red?'#5c1212':'rgba(255,255,255,0.12)'};border:1.5px solid rgba(255,255,255,0.35);display:flex;align-items:center;justify-content:center;">
                <div style="width:100%;height:14px;background:${red?'#7f1d1d':f.col};"></div>
              </div>
              <div style="font-size:10.5px;font-weight:700;color:${red?'#f87171':'#e5e7eb'};">${red ? L('Monochrome','红光单色') : L(f.en, f.zh)}</div>
            </div>`).join('')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','返回工作台')}</button>
        </div>
      </div></div>`;
    }

    // W3.2 Room 19: Beseler 50mm Thin-Lens & Reciprocity Enlarger (v=150mm, f/8, 16s)
    if (ov === 'r19Enlarger') {
      const red = has('r19_red_light'), hasPaper = has('r19_paper_in'), done = has('r19_paper_exposed');
      const v = state.r19EnlargerV, f = state.r19EnlargerF, t = state.r19EnlargerT;
      const blurPx = Math.min(8, Math.abs(v - 150) / 8).toFixed(1);
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>📷 ${L('Beseler 50mm Vertical Enlarger','Beseler 50mm 垂直胶片放大机')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(229,184,105,.35);display:flex;justify-content:space-between;font-family:monospace;font-size:12px;">
            <span><strong>f</strong> = 50 mm</span>
            <span><strong>u</strong> = 75 mm</span>
            <span style="color:${red?'#f87171':'#fde047'};font-weight:800;">${red ? L('RED SAFE ✓','红光安全 ✓') : L('WHITE LIGHT ⚠','白光危险 ⚠')}</span>
          </div>
          <div style="width:100%;height:70px;border-radius:10px;background:${red?'#240606':'#18181b'};border:1.5px solid rgba(255,255,255,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;">
            <div style="font-family:monospace;font-size:15px;font-weight:900;letter-spacing:4px;color:${red?'#fca5a5':'#e5e7eb'};filter:blur(${blurPx}px);transition:filter .15s;">[ A · B · C · D ]</div>
            <div style="font-size:10px;color:var(--muted);">${hasPaper ? L('Silver-halide paper seated under easel blades ✓','银盐相纸已压入底板框 ✓') : (done ? L('Exposed print collected!','潜影相纸已曝光取出！') : L('Easel empty — place Photo Paper on the easel first','底板框空着——请先放入未曝光银盐相纸'))}</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;">
            <div style="padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);text-align:center;">
              <div style="font-size:10px;color:var(--muted);font-weight:800;">${L('BELLOWS HEIGHT (v)','皮腔像距 (v)')}</div>
              <div style="font-size:20px;font-weight:900;font-family:monospace;color:var(--gold);margin:4px 0;">${v} mm</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19V:-25">-25</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19V:-10">-10</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19V:10">+10</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19V:25">+25</button>
              </div>
            </div>
            <div style="padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.15);text-align:center;">
              <div style="font-size:10px;color:var(--muted);font-weight:800;">${L('EXPOSURE TIMER (t)','曝光时长 (t)')}</div>
              <div style="font-size:20px;font-weight:900;font-family:monospace;color:var(--gold);margin:4px 0;">${t} s</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19T:-4">-4</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19T:-1">-1</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19T:1">+1</button>
                <button class="top-btn" style="padding:0;justify-content:center;" data-act="r19T:4">+4</button>
              </div>
            </div>
          </div>
          <div style="width:100%;">
            <div style="font-size:10px;color:var(--muted);font-weight:800;text-align:center;margin-bottom:5px;">${L('LENS APERTURE (f-STOP)','镜头光圈档位')}</div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
              ${['f/4','f/5.6','f/8','f/11'].map(ap => `<button class="top-btn" style="height:34px;justify-content:center;font-family:monospace;font-weight:900;${f===ap?'background:var(--gold);color:#14100c;':''}" data-act="r19F:${ap}">${ap}</button>`).join('')}
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            <button class="btn-primary" data-act="r19_expose">⚡ ${L('Flash Expose Print','闪光曝光相纸')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W3.3 Room 19: 3-Tray Chemical Sink (Developer -> Stop -> Fixer)
    if (ov === 'r19Trays') {
      const step = state.r19TrayStep, fixed = has('r19_print_fixed');
      const trays = [
        { id:1, en:'1. Developer', zh:'1. 显影液', subEn:'Emerges silver image', subZh:'还原潜影银粒' },
        { id:2, en:'2. Stop Bath', zh:'2. 停显液', subEn:'Neutralizes alkali', subZh:'酸浴中和停显' },
        { id:3, en:'3. Fixer', zh:'3. 定影液', subEn:'Locks light-safe', subZh:'定影永久耐光' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🧪 ${L('3-Tray Stainless Chemical Sink','不锈钢三联显影定影药盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${trays.map(tr => {
              const done = step >= tr.id;
              return `<button class="top-btn" style="height:82px;flex-direction:column;justify-content:center;gap:4px;padding:8px;${done?'background:rgba(74,222,128,0.18);border-color:#4ade80;':''}" data-act="r19Tray:${tr.id}">
                <strong style="font-size:12px;color:${done?'#4ade80':'var(--gold)'};">${done?'✓ ':''}${L(tr.en, tr.zh)}</strong>
                <span style="font-size:10px;color:var(--muted);">${L(tr.subEn, tr.subZh)}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="width:100%;padding:16px;border-radius:10px;background:${fixed?'#f4f1ea':'#1f1b18'};border:2px solid ${fixed?'#4ade80':'rgba(255,255,255,.2)'};text-align:center;color:${fixed?'#141210':'#d6d3d1'};">
            <div style="font-size:10px;font-weight:800;letter-spacing:1.4px;opacity:.65;margin-bottom:6px;">${fixed ? L('FIXED PERMANENT B&W CONTACT PRINT','定影完成 · 永久黑白接触印相') : (step >= 1 ? L('DEVELOPING PRINT (STILL LIGHT-SENSITIVE!)','显影中（未定影前仍怕白光！）') : L('LATENT EXPOSED PAPER — TAP TRAYS IN ORDER','潜影相纸待冲洗——按正确化学顺序浸盘'))}</div>
            ${fixed ? `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;font-family:monospace;font-size:20px;font-weight:900;">
              <div style="padding:8px;border-radius:6px;background:#e7e2d7;border:1.5px solid #222;">A = 6</div>
              <div style="padding:8px;border-radius:6px;background:#e7e2d7;border:1.5px solid #222;">B = 2</div>
              <div style="padding:8px;border-radius:6px;background:#e7e2d7;border:1.5px solid #222;">C = 9</div>
              <div style="padding:8px;border-radius:6px;background:#e7e2d7;border:1.5px solid #222;">D = 4</div>
            </div>` : (step >= 1 ? `<div style="font-family:monospace;font-size:18px;font-weight:900;opacity:0.42;letter-spacing:6px;">A·? &nbsp; B·? &nbsp; C·? &nbsp; D·?</div>` : `<div style="font-size:12px;color:var(--muted);">${L('Submerge with bamboo tongs: Developer → Stop Bath → Fixer.','用竹镊依次浸入：显影液 → 停显液 → 定影液。')}</div>`)}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收回视线')}</button>
        </div>
      </div></div>`;
    }

    // W3.4 Room 20: 4-Gate IEEE Boolean Logic Board (0101)
    if (ov === 'r20LogicBoard') {
      const [A, B, C, D] = state.r20Bits;
      const G1 = A ^ B, G2 = B | C, G3 = G1 & D, G4 = G2 ^ C;
      const wc = v => v ? '#4ade80' : '#64748b';
      const xorPath = (x, y) => `<path d="M ${x-6} ${y-14} Q ${x+2} ${y} ${x-6} ${y+14}" fill="none" stroke="#cbd5e1" stroke-width="2.2"/><path d="M ${x} ${y-14} Q ${x+8} ${y} ${x} ${y+14} L ${x+16} ${y+14} Q ${x+34} ${y+12} ${x+42} ${y} Q ${x+34} ${y-12} ${x+16} ${y-14} Z" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/>`;
      const orPath = (x, y) => `<path d="M ${x} ${y-14} Q ${x+8} ${y} ${x} ${y+14} L ${x+16} ${y+14} Q ${x+34} ${y+12} ${x+42} ${y} Q ${x+34} ${y-12} ${x+16} ${y-14} Z" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/>`;
      const andPath = (x, y) => `<path d="M ${x} ${y-14} L ${x+20} ${y-14} A 14 14 0 0 1 ${x+20} ${y+14} L ${x} ${y+14} Z" fill="#1e293b" stroke="#e2e8f0" stroke-width="2"/>`;
      const led = (x, y, on, lbl) => `<circle cx="${x}" cy="${y}" r="8" fill="${on?'#22c55e':'#7f1d1d'}" stroke="${on?'#bbf7d0':'#f87171'}" stroke-width="1.8"/><text x="${x}" y="${y-12}" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-weight="800" font-family="monospace">${lbl}</text>`;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:470px;">
        <div class="modal-hd"><strong>🔌 ${L('IEEE Avionics Boolean Logic Board','空间站布尔逻辑电路板')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 368 206" style="width:100%;max-width:368px;height:206px;border-radius:12px;background:#09141d;border:1.5px solid rgba(56,189,248,.4);">
            <text x="16" y="40" fill="${wc(A)}" font-size="13" font-weight="900" font-family="monospace">A=${A}</text>
            <text x="16" y="84" fill="${wc(B)}" font-size="13" font-weight="900" font-family="monospace">B=${B}</text>
            <text x="16" y="130" fill="${wc(C)}" font-size="13" font-weight="900" font-family="monospace">C=${C}</text>
            <text x="16" y="178" fill="${wc(D)}" font-size="13" font-weight="900" font-family="monospace">D=${D}</text>
            <polyline points="48,36 106,36 106,46 122,46" fill="none" stroke="${wc(A)}" stroke-width="2.4"/>
            <polyline points="48,80 92,80 92,62 122,62" fill="none" stroke="${wc(B)}" stroke-width="2.4"/>
            <polyline points="92,80 92,108 122,108" fill="none" stroke="${wc(B)}" stroke-width="2.4"/>
            <polyline points="48,126 122,126" fill="none" stroke="${wc(C)}" stroke-width="2.4"/>
            <polyline points="82,126 82,160 232,160 232,158 248,158" fill="none" stroke="${wc(C)}" stroke-width="2.4"/>
            <polyline points="164,54 202,54 202,68 248,68" fill="none" stroke="${wc(G1)}" stroke-width="2.4"/>
            <polyline points="48,174 216,174 216,84 248,84" fill="none" stroke="${wc(D)}" stroke-width="2.4"/>
            <polyline points="164,117 202,117 202,142 248,142" fill="none" stroke="${wc(G2)}" stroke-width="2.4"/>
            <line x1="286" y1="76" x2="334" y2="76" stroke="${wc(G3)}" stroke-width="2.4"/>
            <line x1="290" y1="150" x2="334" y2="150" stroke="${wc(G4)}" stroke-width="2.4"/>
            ${xorPath(122, 54)}${orPath(122, 117)}${andPath(248, 76)}${xorPath(248, 150)}
            ${led(186, 54, G1, 'G1')}${led(186, 117, G2, 'G2')}${led(338, 76, G3, 'G3')}${led(338, 150, G4, 'G4')}
          </svg>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;">
            ${['A','B','C','D'].map((nm, i) => `<button class="top-btn" style="height:48px;flex-direction:column;justify-content:center;gap:2px;font-family:monospace;${state.r20Bits[i]?'background:#22c55e;color:#052e16;border-color:#86efac;':''}" data-act="r20Bit:${i}">
              <strong style="font-size:15px;">${nm} = ${state.r20Bits[i]}</strong>
              <span style="font-size:9px;font-weight:800;">${state.r20Bits[i]?'HIGH (1)':'LOW (0)'}</span>
            </button>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Illuminate ALL 4 status LEDs (G1–G4) simultaneously to boot the life-support gas panel.','拨动 A、B、C、D 四个二进制开关，使四枚逻辑门指示灯 G1–G4 同时全绿启动气路面板。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W3.5 Room 20: 3-Axis Dalton Gas Balance (3-2-5 -> 21 O2, 75 N2, 4 He = 100 kPa)
    if (ov === 'r20GasPanel') {
      const [v1, v2, v3] = state.r20Gas;
      const o2 = 4*v1 + 2*v2 + v3, n2 = 15*v3, he = 2*v2, tot = o2 + n2 + he;
      const box = (lbl, val, tgt) => {
        const col = val === tgt ? '#4ade80' : (val > tgt ? '#f87171' : '#38bdf8');
        return `<div style="flex:1;padding:8px 4px;border-radius:9px;background:rgba(255,255,255,.05);border:1.4px solid ${col};text-align:center;">
          <div style="font-size:9.5px;font-weight:800;color:var(--muted);">${lbl}</div>
          <div style="font-size:16px;font-weight:900;font-family:monospace;color:${col};margin-top:2px;">${val}</div>
          <div style="font-size:9px;color:var(--muted);">/ ${tgt} kPa</div>
        </div>`;
      };
      const specs = [
        ['CYL-1', L('Pure O₂','纯氧瓶'), '+4 O₂ / turn'],
        ['CYL-2', L('Heliox','氦氧 50/50'), '+2 O₂ +2 He'],
        ['CYL-3', L('Nitrox','氮氧 1:15'), '+1 O₂ +15 N₂']
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:465px;">
        <div class="modal-hd"><strong>💨 ${L('Dalton Life-Support Gas Manifold','三气路道尔顿分压平衡面板')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:7px;width:100%;">${box('O₂',o2,21)}${box('N₂',n2,75)}${box('He',he,4)}${box('TOTAL',tot,100)}</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${specs.map(([id, nm, rate], i) => `<div style="padding:9px 6px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);text-align:center;">
              <div style="font-size:11px;font-weight:900;color:var(--gold);">${id}</div>
              <div style="font-size:10px;color:#e2e8f0;font-weight:700;">${nm}</div>
              <div style="font-size:9px;font-family:monospace;color:#7dd3fc;margin-top:2px;">${rate}</div>
              <div style="font-size:24px;font-weight:900;font-family:monospace;margin:5px 0;">${state.r20Gas[i]}</div>
              <div style="display:flex;gap:5px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r20Gas:${i}:-1">−</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r20Gas:${i}:1">+</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Match the Cupola EVA atmospheric spec: 21 kPa O₂, 75 kPa N₂, 4 kPa He (100 kPa Total).','对照观地穹顶气压规范：O₂ 21 kPa、N₂ 75 kPa、He 4 kPa（总压 100 kPa）。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W3.6 Room 21: 3-Clamp Wood-Glue Tension Relief (Center -> Left -> Right)
    if (ov === 'r21Clamps') {
      const done = new Set(state.r21ClampSeq);
      const clamps = [
        { k:'Left', en:'LEFT BOUT', zh:'左琴翼夹', load:'25%', x:62 },
        { k:'Center', en:'CENTER BRIDGE', zh:'中央琴码主夹', load:'50% ★', x:165 },
        { k:'Right', en:'RIGHT BOUT', zh:'右琴翼夹', load:'25%', x:268 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:445px;">
        <div class="modal-hd"><strong>🎻 ${L('Spruce Violin Spool Clamps','云杉琴板三组木胶夹')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 330 140" style="width:100%;max-width:330px;height:140px;border-radius:10px;background:#26180d;border:1.5px solid rgba(229,184,105,.4);">
            <path d="M 38 70 C 38 28, 108 22, 134 50 C 150 62, 180 62, 196 50 C 222 22, 292 28, 292 70 C 292 112, 222 118, 196 90 C 180 78, 150 78, 134 90 C 108 118, 38 112, 38 70 Z" fill="#b4692c" stroke="#f5d08a" stroke-width="2"/>
            ${clamps.map(c => `<g opacity="${done.has(c.k)?0.25:1}">
              <circle cx="${c.x}" cy="70" r="22" fill="#d4a046" stroke="#3a210a" stroke-width="2.5"/>
              <text x="${c.x}" y="67" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1f1206">${c.k.toUpperCase()}</text>
              <text x="${c.x}" y="80" text-anchor="middle" font-size="9" font-weight="800" fill="#7c2d12">${c.load}</text>
            </g>`).join('')}
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${clamps.map(c => `<button class="top-btn" style="height:46px;flex-direction:column;justify-content:center;${done.has(c.k)?'background:#4ade80;color:#052e16;':''}" data-act="r21Clamp:${c.k}" ${done.has(c.k)?'disabled':''}>
              <strong style="font-size:12px;">${done.has(c.k)?'✓ ':''}${L(c.en, c.zh)}</strong>
              <span style="font-size:9.5px;opacity:.8;">${L('Load','受力')} ${c.load}</span>
            </button>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Relieve the highest central arch load first, then balance outer bouts left-to-right to avoid cracking the spruce seam!','先松开受力最重的中央琴码主夹，再从左至右依次均衡卸力，以免云杉接缝崩裂！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W3.7 Room 21: Brass Vernier Caliper F-Hole Readout (I:75/25=3, II:80/16=5, III:84/12=7, IV:72/18=4)
    if (ov === 'r21Caliper') {
      const violins = [
        { rom:'I',   Lmm:75, Wmm:25 },
        { rom:'II',  Lmm:80, Wmm:16 },
        { rom:'III', Lmm:84, Wmm:12 },
        { rom:'IV',  Lmm:72, Wmm:18 }
      ];
      const cur = violins[state.r21CaliperViolin];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:450px;">
        <div class="modal-hd"><strong>📏 ${L('Florentine Brass Vernier Caliper','佛罗伦萨黄铜游标卡尺测量')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${violins.map((v, i) => `<button class="top-btn" style="height:36px;justify-content:center;font-weight:900;${state.r21CaliperViolin===i?'background:var(--gold);color:#14100c;':''}" data-act="r21CalV:${i}">${L('Violin','提琴')} ${v.rom}</button>`).join('')}
          </div>
          <svg viewBox="0 0 320 148" style="width:100%;max-width:320px;height:148px;border-radius:10px;background:linear-gradient(135deg,#3d220e,#241207);border:1.5px solid rgba(229,184,105,.45);">
            <path d="M 118 28 C 102 28, 96 48, 108 64 C 118 78, 100 108, 88 118" fill="none" stroke="#120803" stroke-width="8" stroke-linecap="round"/>
            <circle cx="118" cy="28" r="7" fill="#120803"/><circle cx="88" cy="118" r="8" fill="#120803"/>
            <line x1="60" y1="22" x2="60" y2="124" stroke="#facc15" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="48" y="76" text-anchor="end" fill="#fde047" font-size="13" font-weight="900" font-family="monospace">↕ ${cur.Lmm}mm</text>
            <path d="M 196 28 C 212 28, 218 48, 206 64 C 196 78, 214 108, 226 118" fill="none" stroke="#120803" stroke-width="8" stroke-linecap="round"/>
            <circle cx="196" cy="28" r="7" fill="#120803"/><circle cx="226" cy="118" r="8" fill="#120803"/>
            <line x1="112" y1="74" x2="202" y2="74" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="157" y="66" text-anchor="middle" fill="#7dd3fc" font-size="13" font-weight="900" font-family="monospace">↔ ${cur.Wmm}mm</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;width:100%;font-family:monospace;font-size:11.5px;">
            ${violins.map(v => `<div style="padding:6px 10px;border-radius:7px;background:rgba(255,255,255,.05);display:flex;justify-content:space-between;"><strong style="color:var(--gold);">${v.rom}</strong><span>↕ ${v.Lmm} / ↔ ${v.Wmm} mm</span></div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Apply the Cremonese workbench inlay proportion (↕ ÷ ↔) to each violin.','结合工作台暗刻的克雷莫纳比例符号（↕ ÷ ↔）换算四把提琴的整数比值。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收回卡尺')}</button>
        </div>
      </div></div>`;
    }

    // W3.8 Room 21: 4-String Mersenne Pitch Order (II -> IV -> I -> III)
    if (ov === 'r21Pegbox') {
      const strings = [
        { id:1, rom:'I',   d:'0.60 mm', t:'9 kg',  w:2.6 },
        { id:2, rom:'II',  d:'0.80 mm', t:'4 kg',  w:4.2 },
        { id:3, rom:'III', d:'0.50 mm', t:'16 kg', w:1.7 },
        { id:4, rom:'IV',  d:'0.75 mm', t:'9 kg',  w:3.5 }
      ];
      const tuned = has('r21_pegs_tuned');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🎼 ${L('4-String Ebony Pegbox Cradle','四弦乌木调音琴头座')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 12px;border-radius:8px;background:rgba(229,184,105,.12);border:1px solid rgba(229,184,105,.4);text-align:center;font-family:monospace;font-size:12px;font-weight:900;color:var(--gold);">
            🎻 ${L('VIOLIN TUNING (LOW → HIGH):  G  →  D  →  A  →  E','标准小提琴音高（低 → 高）：G  →  D  →  A  →  E')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;">
            ${strings.map(s => {
              const picked = state.r21PegSeq.includes(s.id);
              return `<button class="top-btn" style="height:126px;flex-direction:column;justify-content:space-between;padding:10px 6px;${picked||tuned?'border-color:#4ade80;background:rgba(74,222,128,0.14);':''}" data-act="r21Peg:${s.id}" ${tuned?'disabled':''}>
                <strong style="font-size:15px;color:var(--gold);">${s.rom}</strong>
                <div style="width:${s.w}px;height:40px;background:linear-gradient(180deg,#f8fafc,#94a3b8);border-radius:2px;"></div>
                <div style="font-family:monospace;font-size:10.5px;line-height:1.35;text-align:center;">
                  <div>d = ${s.d}</div>
                  <div style="color:#7dd3fc;">T = ${s.t}</div>
                </div>
              </button>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:12px;color:var(--gold);">
            ${tuned ? L('✓ Tuned Order: II (G) → IV (D) → I (A) → III (E)','✓ 音高排序完成：II (G) → IV (D) → I (A) → III (E)') : `${L('Plucked','已拨弦')}: ${state.r21PegSeq.length ? state.r21PegSeq.map(x => ['','I','II','III','IV'][x]).join(' → ') : '—'}`}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L("Mersenne's Law (f ∝ √T / d): Pluck all 4 uniform-density strings from LOWEST pitch to HIGHEST pitch.",'梅森弦振定律（f ∝ √T / d）：按由低到高的音高顺序依次拨响四根琴弦。')}</div>
          <div style="display:flex;gap:10px;">
            ${!tuned ? `<button class="btn-secondary" data-act="r21PegReset">${L('Reset','重置')}</button>` : `<button class="btn-primary" data-act="r21_openPegLock">🔐 ${L('Open 4-Dial Brass Vault','打开四轮铜锁')}</button>`}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W3.9 Room 22: Universal Litmus pH Dip Lab
    if (ov === 'r22LitmusLab') {
      const phials = [
        { en:'Belladonna', zh:'颠茄', col:'#dc2626', pH:L('Crimson Red (Strong Acid)','深红（强酸）') },
        { en:'Aconite',    zh:'乌头', col:'#7c3aed', pH:L('Deep Violet (Strong Base)','深紫（强碱）') },
        { en:'Hemlock',    zh:'毒芹', col:'#eab308', pH:L('Amber Yellow (Weak Acid)','琥珀黄（弱酸）') },
        { en:'Arsenic',    zh:'砒霜', col:'#16a34a', pH:L('Emerald Green (Neutral)','翠绿（中性）') }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>🧪 ${L('Royal Poison Litmus pH Rack','剧毒水晶瓶石蕊酸碱滴定')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(229,184,105,.35);text-align:center;">
            <div style="font-size:10px;font-weight:800;color:var(--gold);margin-bottom:5px;">${L('VIAL CHROMATIC ARC: STRONG ACID → STRONG BASE','试纸筒色谱弧：强酸 → 强碱')}</div>
            <div style="height:10px;border-radius:999px;background:linear-gradient(90deg,#dc2626,#eab308,#16a34a,#7c3aed);"></div>
            <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-top:4px;font-weight:700;"><span>🔴 ${L('Red','红')}</span><span>🟡 ${L('Yellow','黄')}</span><span>🟢 ${L('Green','绿')}</span><span>🟣 ${L('Violet','紫')}</span></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;">
            ${phials.map((ph, i) => {
              const dipped = state.r22Dipped[i] || has('r22_litmus_done');
              return `<button class="top-btn" style="height:132px;flex-direction:column;justify-content:space-between;padding:10px 5px;${dipped?`border-color:${ph.col};background:rgba(255,255,255,.08);`:''}" data-act="r22Dip:${i}">
                <strong style="font-size:11px;color:#fff;">${L(ph.en, ph.zh)}</strong>
                <div style="width:16px;height:56px;border-radius:4px;background:${dipped?ph.col:'#e7e5e4'};border:1.5px solid rgba(255,255,255,.45);transition:background .25s;"></div>
                <span style="font-size:9px;text-align:center;line-height:1.25;color:${dipped?'#f8fafc':'var(--muted)'};">${dipped ? ph.pH : L('Tap to Dip','点击浸纸')}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Tap each crystal stopper to dip a universal litmus strip and order the 4 poisons from Acid → Base.','点击四支水晶瓶依次浸入石蕊试纸，按由强酸到强碱的色谱排出顺序。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','离开药台')}</button>
        </div>
      </div></div>`;
    }

    // W3.10 Room 22: 1742 Latin Pharmacopoeia & Nested Brass Cups (1ʒ = 3℈)
    if (ov === 'r22Pharmacopoeia') {
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>📜 ${L('1742 Latin Pharmacopoeia & Weights','1742 拉丁药典与嵌套黄铜砝码')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:12px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid rgba(229,184,105,.45);display:flex;align-items:center;justify-content:space-around;">
            <div style="text-align:center;">
              <div style="width:62px;height:44px;border-radius:4px 4px 12px 12px;background:linear-gradient(135deg,#e5b869,#9a6f28);color:#1a1004;font-size:24px;font-weight:900;display:flex;align-items:center;justify-content:center;margin:0 auto;">ʒ</div>
              <div style="font-size:10px;color:var(--gold);font-weight:800;margin-top:4px;">1 DRAM (ʒ)</div>
            </div>
            <div style="font-size:22px;font-weight:900;color:var(--gold);">=</div>
            <div style="display:flex;gap:6px;align-items:flex-end;">
              ${[1,2,3].map(() => `<div style="width:32px;height:32px;border-radius:3px 3px 8px 8px;background:linear-gradient(135deg,#f3d189,#b08434);color:#1a1004;font-size:16px;font-weight:900;display:flex;align-items:center;justify-content:center;">℈</div>`).join('')}
            </div>
          </div>
          <div class="paper-note" style="font-size:13.5px;">
            <div style="font-size:10.5px;font-weight:800;letter-spacing:1.4px;color:#785327;margin-bottom:8px;">PHARMACOPOEIA AUSTRIACA · ANNO MDCCXLII</div>
            <div style="display:grid;grid-template-columns:1fr auto;gap:8px 16px;font-family:Georgia,serif;">
              <strong>Aconitum (${L('Aconite','乌头')})</strong><span style="font-family:monospace;font-weight:900;font-size:16px;">ʒi &nbsp;℈i</span>
              <strong>Arsenicum (${L('Arsenic','砒霜')})</strong><span style="font-family:monospace;font-weight:900;font-size:16px;">ʒiii</span>
              <strong>Belladonna (${L('Belladonna','颠茄')})</strong><span style="font-family:monospace;font-weight:900;font-size:16px;">ʒii &nbsp;℈i</span>
              <strong>Cicuta (${L('Hemlock','毒芹')})</strong><span style="font-family:monospace;font-weight:900;font-size:16px;">ʒi &nbsp;℈ii</span>
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Three nested brass scruple cups (℈) stack flush inside one dram cup (ʒ). Convert each dosage to total ℈ for the lead cabinet lock!','三枚黄铜「℈」杯恰好严丝合缝叠入一枚「ʒ」杯（1ʒ = 3℈）。把四味毒药换算为总 ℈ 数输入铁柜！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Close Ledger','合上药典')}</button>
        </div>
      </div></div>`;
    }

    // W3.11 Room 23: Maelzel Pyramid Metronome (3/4 Waltz, 20 measures = 45s -> 80 BPM)
    if (ov === 'r23Metronome') {
      const notches = [60, 63, 66, 69, 72, 76, 80, 84, 88, 92, 96, 100, 120];
      const bpm = notches[state.r23BpmIdx], solved = has('r23_metro_solved');
      const weightY = 36 + (state.r23BpmIdx / (notches.length - 1)) * 102;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:440px;">
        <div class="modal-hd"><strong>⏱️ ${L('Rosewood Maelzel Metronome','红木梅尔采尔金字塔节拍器')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:9px 12px;border-radius:9px;background:rgba(229,184,105,.12);border:1px solid rgba(229,184,105,.45);text-align:center;">
            <div style="font-size:9.5px;font-weight:800;letter-spacing:1.4px;color:var(--gold);">${L('GILDED MARBLE MANTEL PLAQUE','壁炉镀金铭牌')}</div>
            <div style="font-size:14.5px;font-weight:900;font-family:monospace;margin-top:3px;">3/4 WALTZ — 20 MEASURES = 45 SECONDS</div>
          </div>
          <svg viewBox="0 0 220 176" style="width:220px;height:176px;">
            <polygon points="110,12 186,166 34,166" fill="#4a2315" stroke="#d4a046" stroke-width="3"/>
            <rect x="88" y="28" width="44" height="122" rx="4" fill="#e8dcc0" stroke="#785327" stroke-width="1.5"/>
            <line x1="110" y1="22" x2="110" y2="156" stroke="#b89448" stroke-width="4" transform="rotate(${solved?14:0} 110 156)"/>
            <polygon points="97,${weightY.toFixed(1)} 123,${weightY.toFixed(1)} 118,${(weightY+14).toFixed(1)} 102,${(weightY+14).toFixed(1)}" fill="#e5b869" stroke="#3a230a" stroke-width="1.5" transform="rotate(${solved?14:0} 110 156)"/>
            <text x="110" y="162" text-anchor="middle" fill="#fde047" font-size="11" font-weight="900" font-family="monospace">${bpm} BPM</text>
          </svg>
          ${solved ? `<div class="paper-note" style="text-align:center;padding:12px;">
            <div style="font-size:10px;font-weight:800;letter-spacing:1.4px;color:#785327;">${L('UNLOCKED METRONOME BASE IVORY SLIP','节拍器底座弹出的象牙音程条')}</div>
            <div style="font-family:monospace;font-size:22px;font-weight:900;color:#7f1d1d;margin-top:4px;letter-spacing:3px;">+4 , −3 , +6 , −5</div>
          </div>` : `<div style="display:flex;align-items:center;gap:10px;">
            <button class="top-btn" style="height:38px;padding:0 14px;" data-act="r23Bpm:-1">▲ ${L('Slower (−)','上移变慢')}</button>
            <strong style="font-family:monospace;font-size:20px;color:var(--gold);min-width:86px;text-align:center;">${bpm} BPM</strong>
            <button class="top-btn" style="height:38px;padding:0 14px;" data-act="r23Bpm:1">▼ ${L('Faster (+)','下移变快')}</button>
          </div>`}
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-primary" data-act="r23_releaseMetro">🎵 ${L('Release Pendulum','释放节拍摆锤')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W3.12 Room 23: Playable 12-Key Bösendorfer Piano (Pearl dot on E, NO labels! E -> G# -> F -> B -> F#)
    if (ov === 'r23Piano') {
      const whites = [0, 2, 4, 5, 7, 9, 11];
      const blacks = [[1, 9.8], [3, 24.1], [6, 52.6], [8, 66.9], [10, 81.2]];
      const lastK = state.r23PianoSeq.length ? state.r23PianoSeq[state.r23PianoSeq.length - 1] : -1;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:465px;">
        <div class="modal-hd"><strong>🎹 ${L('Bösendorfer Concert Grand Keyboard','贝森朵夫音乐会三角钢琴键盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:8px;justify-content:center;width:100%;">
            ${[0,1,2,3,4].map(i => `<div style="width:42px;height:28px;border-radius:999px;background:${i<state.r23PianoSeq.length?'rgba(229,184,105,.25)':'rgba(255,255,255,.06)'};border:1.5px solid ${i<state.r23PianoSeq.length?'var(--gold)':'rgba(255,255,255,.15)'};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:var(--gold);">${i<state.r23PianoSeq.length?'♪':i+1}</div>`).join('')}
          </div>
          ${has('r23_metro_solved') ? `<div style="font-family:monospace;font-size:13px;font-weight:900;color:#fde047;background:rgba(229,184,105,.12);padding:5px 14px;border-radius:999px;border:1px solid rgba(229,184,105,.35);">● → +4 , −3 , +6 , −5</div>` : ''}
          <div style="position:relative;width:100%;height:152px;border-radius:8px;overflow:hidden;border:3px solid #3a2612;background:#111;display:flex;">
            ${whites.map(k => `<button data-act="r23Key:${k}" style="flex:1;height:100%;background:${lastK===k?'linear-gradient(180deg,#fef08a,#fde047)':'linear-gradient(180deg,#fffef9,#e7e2d5)'};border-right:1.5px solid #333;position:relative;display:flex;align-items:flex-end;justify-content:center;padding-bottom:14px;">
              ${k === 4 ? `<span style="width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#d6d3d1 55%,#94a3b8);border:1.5px solid #a8a29e;box-shadow:0 0 6px rgba(255,255,255,.9);"></span>` : ''}
            </button>`).join('')}
            ${blacks.map(([k, left]) => `<button data-act="r23Key:${k}" style="position:absolute;top:0;left:${left}%;width:9.2%;height:60%;z-index:4;border-radius:0 0 6px 6px;background:${lastK===k?'linear-gradient(180deg,#ca8a04,#854d0e)':'linear-gradient(180deg,#2e2a27,#0c0a09)'};border:1.5px solid #000;box-shadow:0 5px 8px rgba(0,0,0,.65);"></button>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Begin on the mother-of-pearl inlaid key (●) and step chromatically across EVERY adjacent white & black key!','从镶嵌珍珠母贝圆点（●）的白键出发，将相邻黑白键均计为 1 个半音依次步进弹奏！')}</div>
          <div style="display:flex;gap:10px;">
            <button class="btn-secondary" data-act="r23PianoReset">${L('Reset Notes','重弹旋律')}</button>
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W3.13 Room 24: Blackout UV Conservation Report (18 kg, cracks 8, 3, 13, 5)
    if (ov === 'r24UVReport') {
      const cracks = [
        { pos:L('1. Crown','1. 顶冠'), val:8, y:36, w:80 },
        { pos:L('2. Shoulder','2. 肩部'), val:3, y:68, w:30 },
        { pos:L('3. Ribs','3. 肋骨'), val:13, y:100, w:130 },
        { pos:L('4. Hip','4. 胯部'), val:5, y:132, w:50 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:445px;">
        <div class="modal-hd"><strong>🟣 ${L('Conservation UV Fracture Scan','遮光紫外荧光裂纹扫描')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 330 176" style="width:100%;max-width:330px;height:176px;border-radius:12px;background:radial-gradient(circle,#261242,#0d0618);border:1.5px solid #a855f7;">
            ${cracks.map(c => `<text x="16" y="${c.y+4}" fill="#e9d5ff" font-size="11.5" font-weight="800">${c.pos}</text>
              <line x1="110" y1="${c.y}" x2="${110+c.w*1.3}" y2="${c.y}" stroke="#c084fc" stroke-width="4.5" stroke-linecap="round"/>
              <line x1="110" y1="${c.y}" x2="${110+c.w*1.3}" y2="${c.y}" stroke="#f5d0fe" stroke-width="1.6" stroke-dasharray="5 3"/>
              <text x="314" y="${c.y+4}" text-anchor="end" fill="#4ade80" font-size="14" font-weight="900" font-family="monospace">L = ${c.val}</text>`).join('')}
            <rect x="75" y="148" width="180" height="22" rx="6" fill="rgba(255,255,255,.08)" stroke="#c084fc" stroke-width="1"/>
            <text x="165" y="163" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900" font-family="monospace">${L('PLINTH STAMP: 18 kg','底座凿刻重量：18 kg')}</text>
          </svg>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Top-to-bottom fluorescent resin spans: 8, 3, 13, 5. Measure each span on the 3-legged brass dividers!','紫外灯下自上而下显出四道荧光修补裂纹长度：8、3、13、5。用三脚黄铜比例规逐一缩尺换算！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收起扫描')}</button>
        </div>
      </div></div>`;
    }

    // W3.14 Room 24: Interactive 3-Legged Golden-Ratio Dividers (L / 1.618 -> 5, 2, 8, 3)
    if (ov === 'r24Dividers') {
      const Lval = state.r24Span;
      const gVal = Lval / 1.6180339887;
      const rounded = Math.round(gVal);
      const x0 = 24, step = 20.8;
      const xR = x0 + Lval * step, xM = x0 + gVal * step;
      let ticks = '';
      for (let i = 0; i <= 15; i++) {
        const tx = x0 + i * step;
        const hi = i === rounded;
        ticks += `<line x1="${tx.toFixed(1)}" y1="138" x2="${tx.toFixed(1)}" y2="${hi?154:148}" stroke="${hi?'#fde047':'#57534e'}" stroke-width="${hi?2.5:1.2}"/>` +
          `<text x="${tx.toFixed(1)}" y="166" text-anchor="middle" font-size="${hi?11:9}" font-weight="${hi?900:700}" fill="${hi?'#fde047':'#a8a29e'}" font-family="monospace">${i}</text>`;
      }
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:465px;">
        <div class="modal-hd"><strong>📐 ${L('3-Legged Brass Golden Dividers','三脚黄铜黄金比例规')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 360 176" style="width:100%;max-width:360px;height:176px;border-radius:10px;background:#1c1917;border:1.5px solid rgba(229,184,105,.45);">
            <line x1="20" y1="138" x2="340" y2="138" stroke="#a8a29e" stroke-width="2"/>
            ${ticks}
            <line x1="${x0}" y1="136" x2="${((x0+xR)/2).toFixed(1)}" y2="26" stroke="#d4a046" stroke-width="5" stroke-linecap="round"/>
            <line x1="${xR.toFixed(1)}" y1="136" x2="${((x0+xR)/2).toFixed(1)}" y2="26" stroke="#d4a046" stroke-width="5" stroke-linecap="round"/>
            <line x1="${xM.toFixed(1)}" y1="136" x2="${((x0+xR)*0.382+x0*0.236).toFixed(1)}" y2="62" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="${((x0+xR)*0.382+x0*0.236).toFixed(1)}" y1="62" x2="${(x0+(xR-x0)*0.78).toFixed(1)}" y2="80" stroke="#b48430" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="${((x0+xR)/2).toFixed(1)}" cy="26" r="6" fill="#fef08a" stroke="#422006" stroke-width="2"/>
            <circle cx="${xM.toFixed(1)}" cy="136" r="5" fill="#4ade80"/>
            <text x="${xM.toFixed(1)}" y="124" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="900" font-family="monospace">φ≈${gVal.toFixed(2)} → ${rounded}</text>
          </svg>
          <div style="display:flex;align-items:center;gap:12px;">
            <button class="top-btn" style="height:36px;padding:0 14px;" data-act="r24Span:-1">− 1</button>
            <strong style="font-family:monospace;font-size:18px;color:var(--gold);">L = ${Lval} &nbsp;→&nbsp; <span style="color:#4ade80;">${rounded}</span></strong>
            <button class="top-btn" style="height:36px;padding:0 14px;" data-act="r24Span:1">+ 1</button>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Set the outer brass legs to each UV crack span (0–15) and read the integer notch pointed to by the middle golden leg (L / φ).','将外侧双脚张开至每条紫外裂纹的长度（0–15），读取中央黄金指针所指的整数刻度（L ÷ φ）。')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收起比例规')}</button>
        </div>
      </div></div>`;
    }

    // W3.15 Room 24: 1:3 Torque Balance Lever (6 kg @ 3x = 18 kg)
    if (ov === 'r24TorqueLever') {
      const holdBar = state.selected === 'counterBar';
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:455px;">
        <div class="modal-hd"><strong>⚖️ ${L('Pedestal 1:3 Torque Counterweight Lever','洞石底座力矩平衡杠杆舱')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:14px 12px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid rgba(229,184,105,.4);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <div style="padding:8px 12px;border-radius:8px;background:#3f3f46;border:1.5px solid #e4e4e7;text-align:center;">
                <div style="font-size:10px;color:var(--muted);">1× SHAFT</div>
                <strong style="font-family:monospace;font-size:16px;color:#fff;">🗿 18 kg</strong>
              </div>
              <div style="font-size:18px;color:var(--gold);">▲ ${L('Fulcrum','支点')}</div>
              <div style="font-size:11px;color:${holdBar?'#4ade80':'var(--muted)'};font-weight:700;">${holdBar ? L('✋ Holding 6 kg Bar!','✋ 已拿起 6 kg 配重块！') : L('Pick 6 kg Bar in toolbox','先选右侧 6 kg 配重块')}</div>
            </div>
            <div style="height:6px;border-radius:3px;background:var(--gold);margin:8px 0 12px;"></div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
              ${[1,2,3,4].map(n => `<button class="top-btn" style="height:54px;flex-direction:column;justify-content:center;gap:2px;${holdBar?'border-color:var(--gold);':''}" data-act="r24Notch:${n}">
                <strong style="font-size:16px;font-family:monospace;color:var(--gold);">${n}×</strong>
                <span style="font-size:9.5px;color:var(--muted);">${L('Hook Here','挂此处')}</span>
              </button>`).join('')}
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Pick the 6 kg Bronze Counterweight Bar from your right toolbox and hook it on the exact lever-arm notch balancing the 18 kg marble bust!','先从右侧工具箱选中「6公斤青铜配重块」，挂到刚好平衡 18 公斤大理石躯干的力臂倍数槽！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W3.16 Room 25: Toolbox Combine Ruby Key Stem + Gold Pinion -> Fabergé Gear-Key
    if (ov === 'inspectEggKey') {
      const forged = has('r25_key_forged');
      const ready = (state.selected === 'eggPinion' && state.inv.includes('eggStem')) || (state.selected === 'eggStem' && state.inv.includes('eggPinion'));
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:390px;">
        <div class="modal-hd"><strong>👑 ${L('Fabergé Clockwork Gear-Key Assembly','法贝热发条齿轮钥拼装')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div data-act="r25_forgeEggKey" style="width:100%;padding:18px;border-radius:14px;background:rgba(255,255,255,.06);border:2px solid ${ready&&!forged?'#4ade80':'rgba(255,255,255,.18)'};text-align:center;cursor:pointer;">
            <img src="img/props/${forged?'prop_egg_gear_key':'prop_egg_stem'}.png" style="width:112px;height:112px;object-fit:contain;" alt=""/>
            <div style="font-size:12px;font-weight:800;margin-top:8px;color:${forged?'#4ade80':'var(--muted)'};">${forged ? L('PINION LOCKED ON RUBY ARBOR!','纯金小齿轮已锁入红宝石方轴！') : L('Square ruby arbor — missing Gold Micro-Pinion Gear','红宝石柄杆方轴空缺——缺少微型纯金小齿轮')}</div>
          </div>
          <div style="font-size:12px;text-align:center;color:${ready?'var(--gold)':'var(--muted)'};font-weight:${ready?700:400};">${ready ? L('✋ Ready — tap the ruby arbor above to lock the Gold Pinion!','✋ 零件齐备 — 直接点击上方柄杆装上纯金小齿轮！') : L('Pick Gold Pinion from the right toolbox first, then tap the ruby stem above.','请先点右侧工具箱选中「微型纯金小齿轮」，再点击上方红宝石柄杆拼装。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W3.17 Room 25: 24K Gold Alloy Assay Slips (20K, 15K, 14K, 9K)
    if (ov === 'r25AssaySlips') {
      const melts = [
        { ico:'👑', en:'Crown',   zh:'皇冠', f:'20g × 24K  +  10g × 12K' },
        { ico:'⚜️', en:'Scepter', zh:'权杖', f:'30g × 18K  +  15g × 9K' },
        { ico:'🌐', en:'Orb',     zh:'宝球', f:'10g × 24K  +  20g × 9K' },
        { ico:'🏆', en:'Chalice', zh:'圣杯', f:'15g × 24K  +  25g Pure Copper (0K)' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>📜 ${L('Imperial 24K Gold Alloy Assay Slips','帝国 24K 黄金合金熔炼单')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:14px 16px;">
            <div style="font-size:10px;font-weight:800;letter-spacing:1.4px;color:#785327;margin-bottom:8px;">HOUSE OF FABERGÉ · ST. PETERSBURG 1902 · PURE GOLD = 24K</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${melts.map(m => `<div style="padding:8px 10px;border-radius:6px;background:rgba(120,83,39,.09);border-left:3px solid #9a6f28;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong style="font-size:13.5px;">${m.ico} ${L(m.en, m.zh)}</strong>
                <span style="font-family:monospace;font-size:12.5px;font-weight:800;color:#451a03;">${m.f}</span>
              </div>`).join('')}
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Compute weighted-average karat purity K = (w₁K₁ + w₂K₂) / (w₁ + w₂) for each royal melt!','按质量加权公式 K = (w₁K₁ + w₂K₂) ÷ (w₁ + w₂) 计算四件皇家熔金的精确 K 数！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收起配方单')}</button>
        </div>
      </div></div>`;
    }

    // W3.18 Room 25: 0–24K Brass Velvet Safe Wheel (R20 -> L15 -> R14 -> L9)
    if (ov === 'r25SafeWheel') {
      const pos = state.r25DialPos, stops = state.r25DialStops;
      const rot = -(pos * (360 / 25));
      let ticks = '';
      for (let k = 0; k <= 24; k++) {
        const ang = (k / 25) * 2 * Math.PI - Math.PI / 2;
        const x1 = 110 + 78 * Math.cos(ang), y1 = 110 + 78 * Math.sin(ang);
        const x2 = 110 + 90 * Math.cos(ang), y2 = 110 + 90 * Math.sin(ang);
        const tx = 110 + 66 * Math.cos(ang), ty = 110 + 66 * Math.sin(ang);
        ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${k%5===0?'#fef08a':'#b48430'}" stroke-width="${k%5===0?2.2:1.2}"/>`;
        if (k % 2 === 0 || k === 9 || k === 15) ticks += `<text x="${tx.toFixed(1)}" y="${(ty+3).toFixed(1)}" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="800" font-family="monospace">${k}</text>`;
      }
      const labels = ['👑 R','⚜️ L','🌐 R','🏆 L'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:455px;">
        <div class="modal-hd"><strong>🔐 ${L('0–24K Imperial Velvet Safe Wheel','0–24K 帝国丝绒保险箱转轮')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${[0,1,2,3].map(i => `<div style="padding:6px 4px;border-radius:8px;background:rgba(255,255,255,.06);border:1.4px solid ${stops[i]?'var(--gold)':'rgba(255,255,255,.15)'};text-align:center;font-family:monospace;">
              <div style="font-size:10px;color:var(--muted);">${labels[i]}</div>
              <strong style="font-size:14px;color:${stops[i]?'#4ade80':'rgba(255,255,255,.35)'};">${stops[i] || '—'}</strong>
            </div>`).join('')}
          </div>
          <svg viewBox="0 0 220 220" style="width:206px;height:206px;">
            <polygon points="110,6 103,18 117,18" fill="#ef4444"/>
            <g transform="rotate(${rot.toFixed(1)} 110 110)">
              <circle cx="110" cy="110" r="92" fill="#291d0e" stroke="#d4a046" stroke-width="5"/>
              ${ticks}
            </g>
            <circle cx="110" cy="110" r="36" fill="#171109" stroke="#e5b869" stroke-width="2.5"/>
            <text x="110" y="116" text-anchor="middle" fill="#fde047" font-size="20" font-weight="900" font-family="monospace">${pos}K</text>
          </svg>
          <div style="display:flex;gap:6px;justify-content:center;">
            <button class="top-btn" data-act="r25Pos:-5">−5K</button>
            <button class="top-btn" data-act="r25Pos:-1">−1K</button>
            <button class="top-btn" data-act="r25Pos:1">+1K</button>
            <button class="top-btn" data-act="r25Pos:5">+5K</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button class="btn-primary" data-act="r25Lock:R">↻ ${L(`Lock R-${pos}K`, `右旋锁入 R-${pos}K`)}</button>
            <button class="btn-primary" style="background:linear-gradient(180deg,#7dd3fc,#0284c7);color:#081624;" data-act="r25Lock:L">↺ ${L(`Lock L-${pos}K`, `左旋锁入 L-${pos}K`)}</button>
            <button class="btn-secondary" data-act="r25Reset">${L('Reset','重置')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W3.19 Room 26: Annealing Curve & 3-Stage Kiln Cam Controller (4-3-2)
    if (ov === 'r26KilnModal') {
      const cool = has('r26_kiln_cool');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:465px;">
        <div class="modal-hd"><strong>🔥 ${L('Murano Annealing Lehr Cam Controller','穆拉诺退火窑三段凸轮控制器')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 340 132" style="width:100%;max-width:340px;height:132px;border-radius:10px;background:#1c1410;border:1.5px solid rgba(251,146,60,.45);">
            <polyline points="34,22 146,38 230,74 304,112" fill="none" stroke="#fb923c" stroke-width="3" stroke-linecap="round"/>
            <circle cx="34" cy="22" r="4.5" fill="#fde047"/><text x="38" y="16" fill="#fde047" font-size="10" font-weight="900" font-family="monospace">520°C</text>
            <circle cx="146" cy="38" r="4.5" fill="#fb923c"/><text x="148" y="31" fill="#fed7aa" font-size="10" font-weight="900" font-family="monospace">440°C</text>
            <circle cx="230" cy="74" r="4.5" fill="#f97316"/><text x="234" y="68" fill="#fed7aa" font-size="10" font-weight="900" font-family="monospace">260°C</text>
            <circle cx="304" cy="112" r="4.5" fill="#4ade80"/><text x="296" y="126" text-anchor="end" fill="#4ade80" font-size="10" font-weight="900" font-family="monospace">60°C SAFE</text>
            <text x="90" y="50" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800" font-family="monospace">S1: −20°C/hr</text>
            <text x="184" y="80" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800" font-family="monospace">S2: −60°C/hr</text>
            <text x="256" y="110" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="800" font-family="monospace">S3: −100°C/hr</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${[0,1,2].map(i => `<div style="padding:8px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.16);text-align:center;">
              <div style="font-size:10px;font-weight:800;color:var(--gold);">${L(`STAGE ${i+1}`,`第 ${i+1} 阶段`)}</div>
              <div style="font-size:22px;font-weight:900;font-family:monospace;margin:4px 0;">${state.r26Cams[i]} h</div>
              <div style="display:flex;gap:5px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r26Cam:${i}:-1" ${cool?'disabled':''}>−</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r26Cam:${i}:1" ${cool?'disabled':''}>+</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="display:flex;gap:10px;">
            ${!cool ? `<button class="btn-primary" data-act="r26_pullVent">❄️ ${L('Pull Annealing Vent Lever','拉下退火冷却排气杆')}</button>` : `<div style="color:#4ade80;font-weight:800;font-size:13px;">✓ ${L('Kiln cooled to 60°C — Furnace & Prisms OPEN!','退火窑已降至 60°C —— 熔炉与棱镜窗开启！')}</div>`}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // W3.20 Room 26: Interactive Additive RGB Murano Prisms (R=3, G=5, B=1 -> Cyan 6, White 9, Mag 4, Yel 8)
    if (ov === 'r26PrismsModal') {
      const [onR, onG, onB] = state.r26Prisms;
      const mixName = (onR && onG && onB) ? L('PURE WHITE (R+G+B)','纯白光 (R+G+B)')
        : (onG && onB) ? L('CYAN (G+B)','青光 (G+B)')
        : (onR && onB) ? L('MAGENTA (R+B)','品红光 (R+B)')
        : (onR && onG) ? L('YELLOW (R+G)','黄光 (R+G)')
        : onR ? L('RED (R)','红光 (R)')
        : onG ? L('GREEN (G)','绿光 (G)')
        : onB ? L('BLUE (B)','蓝光 (B)')
        : L('ALL SHUTTERS CLOSED','所有滤镜关闭');
      const mixBg = `rgb(${onR?255:24},${onG?255:24},${onB?255:24})`;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:455px;">
        <div class="modal-hd"><strong>🌈 ${L('Sunlit Additive RGB Murano Prisms','临海彩玻三原色加法棱镜')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 280 198" style="width:280px;height:198px;border-radius:12px;background:#09090b;border:1.5px solid rgba(255,255,255,.22);">
            ${onR ? `<circle cx="140" cy="74" r="56" fill="#ff2a2a" style="mix-blend-mode:screen;"/><text x="140" y="42" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="monospace">R = 3</text>` : ''}
            ${onG ? `<circle cx="102" cy="130" r="56" fill="#22ee44" style="mix-blend-mode:screen;"/><text x="72" y="148" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="monospace">G = 5</text>` : ''}
            ${onB ? `<circle cx="178" cy="130" r="56" fill="#2b6cff" style="mix-blend-mode:screen;"/><text x="208" y="148" text-anchor="middle" fill="#fff" font-size="14" font-weight="900" font-family="monospace">B = 1</text>` : ''}
          </svg>
          <div style="display:flex;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);">
            <span style="width:16px;height:16px;border-radius:50%;background:${mixBg};border:1px solid #fff;"></span>
            <strong style="font-size:12px;font-family:monospace;">${mixName}</strong>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            <button class="top-btn" style="height:38px;justify-content:center;font-weight:800;${onR?'background:#dc2626;color:#fff;':''}" data-act="r26Pr:0">🔴 R = 3</button>
            <button class="top-btn" style="height:38px;justify-content:center;font-weight:800;${onG?'background:#16a34a;color:#fff;':''}" data-act="r26Pr:1">🟢 G = 5</button>
            <button class="top-btn" style="height:38px;justify-content:center;font-weight:800;${onB?'background:#2563eb;color:#fff;':''}" data-act="r26Pr:2">🔵 B = 1</button>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Toggle the sunlit primary glass beams to observe additive RGB mixing, then sum primaries for the Door Mosaic tiles!','切换三原色玻璃滤镜观察光束加法混色规律，并将大门马赛克四色换算为数字之和！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','离开彩窗')}</button>
        </div>
      </div></div>`;
    }

    // W3.21 Room 27: Illuminated Latin Folio Pages (Acrostic C-L-P-S)
    if (ov === 'r27CodexPages') {
      const lines = [
        ['C', 'ustodes silentii servabant arcana.'],
        ['L', 'umen antiquum per tenebras fulget.'],
        ['P', 'ergamena celat verba magistri.'],
        ['S', 'igillum septimum frangit catenam.']
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:455px;">
        <div class="modal-hd"><strong>📖 ${L('Illuminated Oxford Vellum Folio','牛津金箔彩绘羊皮巨典')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div class="paper-note" style="padding:18px 20px;">
            <div style="font-size:10px;font-weight:800;letter-spacing:1.6px;color:#785327;margin-bottom:10px;">CODEX BODLEIANUS · FOLIO XIV</div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${lines.map(([cap, rest]) => `<div style="display:flex;align-items:baseline;gap:2px;font-size:15px;">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:6px;background:linear-gradient(135deg,#b91c1c,#7f1d1d);color:#fde047;border:1.5px solid #d4a046;font-size:20px;font-weight:900;margin-right:6px;flex-shrink:0;">${cap}</span>
                <span>${rest}</span>
              </div>`).join('')}
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Four gilded historiated drop-caps gleam along the margin. Decode them using the scholar desk concentric brass cipher wheel!','页边四枚红底金箔首字母熠熠生辉。配合书桌上的红蜡印章与黄铜同心凯撒盘破译！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','合上目光')}</button>
        </div>
      </div></div>`;
    }

    // W3.22 Room 27: Concentric Brass Caesar Cipher Disk (shift 0..25, +7: C->V, L->E, P->I, S->L -> VEIL)
    if (ov === 'r27CaesarWheel') {
      const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const sh = state.r27Shift;
      let spokes = '';
      for (let i = 0; i < 26; i++) {
        const ang = (i / 26) * 2 * Math.PI - Math.PI / 2;
        const ox = 130 + 106 * Math.cos(ang), oy = 130 + 106 * Math.sin(ang);
        const ix = 130 + 74 * Math.cos(ang), iy = 130 + 74 * Math.sin(ang);
        const inCh = alpha[(i + sh) % 26];
        const isTop = i === 0;
        spokes += `<text x="${ox.toFixed(1)}" y="${(oy+3.5).toFixed(1)}" text-anchor="middle" fill="${isTop?'#4ade80':'#fde68a'}" font-size="10.5" font-weight="900" font-family="monospace">${alpha[i]}</text>` +
          `<text x="${ix.toFixed(1)}" y="${(iy+3.5).toFixed(1)}" text-anchor="middle" fill="${isTop?'#f87171':'#cbd5e1'}" font-size="9.5" font-weight="800" font-family="monospace">${inCh}</text>`;
      }
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:460px;">
        <div class="modal-hd"><strong>⚙️ ${L('Concentric Brass Caesar Cipher Disk','黄铜同心凯撒密码盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 260 260" style="width:242px;height:242px;">
            <circle cx="130" cy="130" r="122" fill="#2e2112" stroke="#d4a046" stroke-width="4"/>
            <circle cx="130" cy="130" r="90" fill="#1b2430" stroke="#94a3b8" stroke-width="2.5"/>
            <circle cx="130" cy="130" r="56" fill="#14110e" stroke="#d4a046" stroke-width="2"/>
            <polygon points="130,3 125,11 135,11" fill="#4ade80"/>
            ${spokes}
            <text x="130" y="124" text-anchor="middle" fill="var(--gold)" font-size="12" font-weight="900" font-family="monospace">SHIFT +${sh}</text>
            <text x="130" y="142" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-weight="800" font-family="monospace">OUT A ↔ IN ${alpha[sh]}</text>
          </svg>
          <div style="display:flex;gap:8px;justify-content:center;">
            <button class="top-btn" data-act="r27Sh:-5">−5</button>
            <button class="top-btn" data-act="r27Sh:-1">−1</button>
            <button class="top-btn" data-act="r27Sh:1">+1</button>
            <button class="top-btn" data-act="r27Sh:5">+5</button>
            <button class="top-btn" data-act="r27ShReset">0</button>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Outer Gold = Plaintext · Inner Silver = Ciphertext. Align the disk to the crimson wax seal numeral and decrypt Inner → Outer!','外圈金字 = 明文 · 内圈银字 = 密文。按红蜡印章罗马数字拨转偏移，从内圈密文直读外圈明文！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','离开书桌')}</button>
        </div>
      </div></div>`;
    }

    // W3.23 Room 27: 4-Ring Reliquary Letter Lock (VEIL)
    if (ov === 'r27LetterLock') {
      const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:410px;">
        <div class="modal-hd"><strong>🔐 ${L('4-Ring Brass Reliquary Lockbox','圣物匣四环黄铜字母锁')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:10px;justify-content:center;">
            ${[0,1,2,3].map(i => `<div style="display:flex;flex-direction:column;gap:6px;align-items:center;">
              <button class="top-btn" style="width:58px;height:32px;justify-content:center;color:var(--gold);" data-act="r27Let:${i}:1">▲</button>
              <div style="width:58px;height:56px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:linear-gradient(180deg,#3d2e1a,#241a0f);border:1.8px solid #e0b257;font-family:Georgia,serif;font-size:28px;font-weight:900;color:#fad97a;">${alpha[state.r27LockDials[i]]}</div>
              <button class="top-btn" style="width:58px;height:32px;justify-content:center;color:var(--gold);" data-act="r27Let:${i}:-1">▼</button>
            </div>`).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);text-align:center;">${L('Dial the 4-letter decrypted English word from the Chained Folio drop-caps.','拨出经凯撒密码盘破译后的 4 位英文明文密码。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // W3.24 Room 28: Blaeu Atlantic Chart & 14:20 GMT Chronometer
    if (ov === 'r28BlaeuChart') {
      const hrAng = ((14 % 12) + 20 / 60) * 30;
      const minAng = 20 * 6;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:475px;">
        <div class="modal-hd"><strong>🧭 ${L('VOC Blaeu Chart & 14:20 GMT Chronometer','布劳海图与格林威治精密天文钟')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:flex;gap:12px;align-items:center;width:100%;padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid rgba(229,184,105,.45);">
            <svg viewBox="0 0 116 116" style="width:104px;height:104px;flex-shrink:0;">
              <circle cx="58" cy="58" r="52" fill="#f7efdc" stroke="#b88935" stroke-width="6"/>
              <text x="58" y="21" text-anchor="middle" fill="#2c1d0d" font-size="9.5" font-weight="900">12</text>
              <text x="95" y="61" text-anchor="middle" fill="#2c1d0d" font-size="9.5" font-weight="900">3</text>
              <text x="58" y="102" text-anchor="middle" fill="#2c1d0d" font-size="9.5" font-weight="900">6</text>
              <text x="21" y="61" text-anchor="middle" fill="#2c1d0d" font-size="9.5" font-weight="900">9</text>
              <line x1="58" y1="58" x2="58" y2="30" stroke="#1e1b18" stroke-width="3.4" stroke-linecap="round" transform="rotate(${hrAng.toFixed(1)} 58 58)"/>
              <line x1="58" y1="58" x2="58" y2="20" stroke="#7f1d1d" stroke-width="2.2" stroke-linecap="round" transform="rotate(${minAng} 58 58)"/>
              <circle cx="58" cy="58" r="3.8" fill="#b88935"/>
            </svg>
            <div style="font-size:12px;line-height:1.5;">
              <div style="font-size:10px;font-weight:800;letter-spacing:1.2px;color:var(--gold);">${L('GIMBALED SHIP CHRONOMETER','万向船用格林威治天文钟')}</div>
              <div style="font-family:monospace;font-size:16px;font-weight:900;color:#fde047;">14:20 GMT <span style="font-size:11px;color:#cbd5e1;">@ Local Noon 12:00</span></div>
              <div style="font-size:11px;color:var(--muted);">${L('Bezel: 24h = 360° (15°/hr, 4 min/deg · GMT ahead = West).','表圈铭刻：24h = 360°（每小时 15°，每 4 分钟 1°；GMT 晚于当地正午为西经）。')}</div>
            </div>
          </div>
          <div class="paper-note" style="padding:13px 16px;font-size:12.5px;">
            <div style="display:flex;justify-content:space-between;font-size:10px;font-weight:800;color:#785327;margin-bottom:6px;">
              <span>VOC ATLANTIC COURSE LOG</span><span>☉ EQUINOX δ = 0°</span>
            </div>
            <strong>${L('Spherical Scale Bar','球面海图比例尺')}:</strong><br/>
            • 1° Latitude = <strong>60 NM</strong> &nbsp;|&nbsp; 1° Longitude @ 60°N = <strong>30 NM</strong> (cos 60° = 0.5)<br/>
            <strong>${L('Voyage Legs from Sighted Start Position','从观测起点出发的航程记录')}:</strong><br/>
            • <strong>Leg 1</strong>: Due <strong>NORTH</strong> — <strong>30 h @ 10 knots</strong><br/>
            • <strong>Leg 2</strong>: Due <strong>EAST</strong> — <strong>15 h @ 8 knots</strong> (along 60°N)
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收起海图')}</button>
        </div>
      </div></div>`;
    }

    // W3.25 Room 28: Interactive Marine Sextant Sight (Equinox 35° Altitude -> Start Lat 55°N)
    if (ov === 'r28Sextant') {
      const deg = state.r28SextantDeg;
      const locked = deg === 35;
      const sunCenterY = 96 + (deg - 35) * 2.2;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:455px;">
        <div class="modal-hd"><strong>☀️ ${L('Brass Marine Sextant Horizon Sight','黄铜航海六分仪地平观测')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 320 184" style="width:100%;max-width:320px;height:184px;border-radius:12px;background:#0c192c;border:2px solid ${locked?'#4ade80':'#d4a046'};">
            <defs><clipPath id="sexLeft"><rect x="0" y="0" width="160" height="184"/></clipPath><clipPath id="sexRight"><rect x="160" y="0" width="160" height="184"/></clipPath></defs>
            <g clip-path="url(#sexLeft)">
              <rect x="0" y="0" width="160" height="112" fill="#38bdf8" fill-opacity="0.32"/>
              <rect x="0" y="112" width="160" height="72" fill="#0f3d5e"/>
            </g>
            <g clip-path="url(#sexRight)">
              <rect x="160" y="0" width="160" height="184" fill="#172554" fill-opacity="0.55"/>
              <circle cx="222" cy="${sunCenterY.toFixed(1)}" r="16" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
            </g>
            <line x1="0" y1="112" x2="320" y2="112" stroke="${locked?'#4ade80':'#e2e8f0'}" stroke-width="2" stroke-dasharray="${locked?'none':'5 3'}"/>
            <line x1="160" y1="0" x2="160" y2="184" stroke="#d4a046" stroke-width="2"/>
            <text x="16" y="22" fill="#bae6fd" font-size="10" font-weight="800" font-family="monospace">${L('HORIZON MIRROR','地平视场')}</text>
            <text x="304" y="22" text-anchor="end" fill="#fde047" font-size="10" font-weight="800" font-family="monospace">${L('REFLECTED SUN ☉','反射春分太阳 ☉')}</text>
            <text x="160" y="172" text-anchor="middle" fill="${locked?'#4ade80':'#fde047'}" font-size="12.5" font-weight="900" font-family="monospace">${locked ? L('✓ TANGENT LOCKED · ALTITUDE = 35°','✓ 日缘切齐海平线 · 高度角 = 35°') : `VERNIER: ${deg}°`}</text>
          </svg>
          <div style="display:flex;align-items:center;gap:8px;">
            <button class="top-btn" data-act="r28Sex:-5">−5°</button>
            <button class="top-btn" data-act="r28Sex:-1">−1°</button>
            <strong style="font-family:monospace;font-size:20px;color:${locked?'#4ade80':'var(--gold)'};min-width:60px;text-align:center;">${deg}°</strong>
            <button class="top-btn" data-act="r28Sex:1">+1°</button>
            <button class="top-btn" data-act="r28Sex:5">+5°</button>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${L('Lower the Vernal Equinox noon sun (☉ δ=0°) until its lower rim kisses the sea horizon line. Start Lat = 90° − Altitude!','拨动游标臂降下春分正午太阳，使太阳下缘精准贴齐海平线。出发纬度 = 90° − 太阳高度角！')}</div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','放下六分仪')}</button>
        </div>
      </div></div>`;
    }

    return null;
  }

  function selectCombine(ctx, id) {
    const { state, sfx, say, L } = ctx;
    if (((state.selected === 'eggPinion' && id === 'eggStem') || (state.selected === 'eggStem' && id === 'eggPinion')) && state.overlay !== 'inspectEggKey') {
      state.overlay = 'inspectEggKey'; sfx.zoom();
      say(L('Inspecting Ruby Key Stem — tap the square arbor above with Gold Pinion to assemble Fabergé Gear-Key!', '放大红宝石发条柄杆——直接点击上方方轴装上纯金小齿轮！'));
      return true;
    }
    return false;
  }

  function inspectItem(state, id) {
    if (id === 'eggStem' || id === 'eggPinion') { state.overlay = 'inspectEggKey'; return true; }
    return false;
  }

  function evaluateKeypad(ctx, id) {
    const { state, say, L } = ctx;
    if (id === 'r19_door') { state.flags.add('r19_door_unlocked'); say(L('9642 accepted! Green solenoid unlatches the interlock pin — tap the door to draw the pin!', '9642 正确！安全联锁电磁阀亮绿灯——点击暗门拔开安全插销！'), true); return true; }
    if (id === 'r21_pegbox') { state.flags.add('r21_pegbox_open'); say(L('5437 verified! The ebony pegbox brass vault springs open revealing the Florentine Workshop Key!', '5437 密码正确！乌木琴头座铜匣弹开，露出佛罗伦萨工坊钥匙！'), true); return true; }
    if (id === 'r22_leadcab') { state.flags.add('r22_cab_unlocked'); say(L('7594 unlocked the scruple tumblers! Tap the lead cabinet again to crack the crimson royal wax seal.', '7594 破解成功！黄铜锁芯已脱扣，再点一下铁柜撬断皇家红蜡封！'), true); return true; }
    if (id === 'r24_pedestal') { state.flags.add('r24_ped_unlocked'); say(L('5283 golden-ratio code accepted! The travertine lever bay opens — tap to balance the 1:3 counterweight!', '5283 黄金比例密码正确！洞石底座杠杆舱已开——点击配平 1:3 杠杆！'), true); return true; }
    if (id === 'r26_door') { state.flags.add('r26_shield_open'); say(L('6948 RGB sum verified! The Murano glass mosaic shield slides aside exposing the wrought-iron keyhole!', '6948 三原色和正确！穆拉诺彩玻护盖滑开，露出锻铁大门锁孔！'), true); return true; }
    if (id === 'r28_maptube') { state.flags.add('r28_tube_unlocked'); say(L('60°N 31°W (6031) aligned! The brass cryptex seam pops 1 cm ajar — tap again to twist off the end-cap!', '60°N 31°W (6031) 对齐！黄铜密码海图筒弹出缝隙——再点一下旋开端盖！'), true); return true; }
    return false;
  }

  function handleAction(ctx, act) {
    const { state, has, sfx, say, L, addItem, removeItem, openNote, openKeypad, performPropTurn, markEscaped, render } = ctx;

    // === ROOM 19 ===
    if (act === 'r19_openLightBoard') { state.overlay = 'r19LightBoard'; sfx.zoom(); return render(); }
    if (act.startsWith('r19SetLight:')) {
      const mode = act.split(':')[1];
      if (mode === 'red') {
        state.flags.add('r19_red_light'); sfx.uv();
        say(L('Switched to RED SAFELIGHT — red decoy strokes vanish, isolating cyan "f/4 @ 4s → f/8" (photo paper now safe)!', '已切至红光安全灯——红色干扰字迹消失，露出青色「f/4 @ 4s → f/8」（可安全取出相纸）！'), true);
      } else {
        state.flags.delete('r19_red_light'); sfx.keybeep(4);
        say(L('Switched to WHITE LIGHT — reagent flasks clearly display colors A(Red), B(Blue), C(Green), D(Yellow)!', '已切回白光工作灯——四只试剂瓶色带清晰可见：A红、B蓝、C绿、D黄！'), true);
      }
      return render();
    }
    if (act === 'r19_takePaper') {
      if (!has('r19_red_light')) { sfx.locked(); say(L('White light will fog silver-halide photo paper! Switch the bench lamp to RED SAFELIGHT first.', '白光会瞬间让银盐相纸走光报废！先在工作台切至红光安全灯。')); return render(); }
      state.flags.add('r19_paper_taken'); addItem('blankPaper'); return render();
    }
    if (act === 'r19_placePaper') {
      if (!has('r19_red_light')) { sfx.locked(); say(L('Never uncover photo paper under white light! Switch to RED SAFELIGHT first.', '严禁在白光下取出相纸！先切至红光安全灯。')); return render(); }
      if (state.selected === 'blankPaper') {
        removeItem('blankPaper'); state.flags.add('r19_paper_in'); sfx.keyInsert();
        say(L('Seated silver-halide paper on the enlarger easel! Tap the enlarger to set focus (v), f-stop, & timer.', '未曝光相纸已压入放大机底板！点击放大机校准像距 v、光圈与曝光秒数。'), true);
      } else {
        sfx.locked(); say(L('Enlarger easel is empty. Pick Photo Paper from your toolbox first (or tap upper enlarger to inspect lens f=50mm, u=75mm).', '放大机底板框空着。请先拿起「未曝光银盐相纸」（或点上方机头查看 f=50mm, u=75mm）。'));
      }
      return render();
    }
    if (act === 'r19_openEnlarger') { state.overlay = 'r19Enlarger'; sfx.zoom(); return render(); }
    if (act.startsWith('r19V:')) { state.r19EnlargerV = Math.max(50, Math.min(200, state.r19EnlargerV + Number(act.split(':')[1]))); sfx.screw(); return render(); }
    if (act.startsWith('r19T:')) { state.r19EnlargerT = Math.max(2, Math.min(32, state.r19EnlargerT + Number(act.split(':')[1]))); sfx.keybeep(2); return render(); }
    if (act.startsWith('r19F:')) { state.r19EnlargerF = act.split(':')[1]; sfx.keybeep(4); return render(); }
    if (act === 'r19_expose') {
      if (has('r19_paper_exposed')) { say(L('Latent exposed print already collected!', '潜影相纸已曝光取出！')); return render(); }
      if (!has('r19_red_light')) { sfx.locked(); say(L('Switch to RED SAFELIGHT before flashing the enlarger!', '曝光前必须先切至红光安全灯！')); return render(); }
      if (!has('r19_paper_in')) { sfx.locked(); say(L('Place Unexposed Photo Paper onto the enlarger easel first!', '请先将未曝光相纸放到放大机底板框上！')); return render(); }
      if (state.r19EnlargerV === 150 && state.r19EnlargerF === 'f/8' && state.r19EnlargerT === 16) {
        state.flags.add('r19_paper_exposed'); state.overlay = null;
        if (!state.inv.includes('exposedPaper')) state.inv.push('exposedPaper');
        sfx.unlock();
        say(L('Razor-sharp exposure at v=150mm, f/8 @ 16s! Latent Exposed Print added to toolbox — develop in the 3 chemical trays!', 'v=150mm、f/8、16秒完美曝光！「潜影已曝光相纸」已收入工具箱——送入三联药盘冲洗！'), true);
      } else {
        sfx.locked();
        const hint = state.r19EnlargerV !== 150
          ? L('Projection is blurred! Solve thin-lens 1/50 = 1/75 + 1/v for bellows height v.', '画面失焦模糊！用薄透镜公式 1/50 = 1/75 + 1/v 算出精确像距 v。')
          : L('Focus is sharp, but aperture/reciprocity exposure is off! Check cyan chart (f/4 @ 4s → f/8).', '对焦已清晰，但光圈或曝光时长有误！核对红光下的青字倒易律（f/4 @ 4s → f/8）。');
        say(hint);
      }
      return render();
    }
    if (act === 'r19_placeExposed') {
      if (!has('r19_red_light')) { sfx.locked(); say(L('Unfixed print will fog under white light! Switch to RED SAFELIGHT first.', '未定影相纸怕白光！请先切至红光安全灯。')); return render(); }
      if (state.selected === 'exposedPaper') {
        removeItem('exposedPaper'); state.flags.add('r19_print_in_trays'); state.overlay = 'r19Trays'; sfx.keyInsert();
        say(L('Lowered Exposed Print into the chemical sink — process strictly Developer → Stop Bath → Fixer!', '已将潜影相纸送入药盘——按 显影 → 停显 → 定影 顺序依次冲洗！'), true);
      } else {
        sfx.locked(); say(L('Stainless chemical trays await a Latent Exposed Print. Expose paper on the enlarger first.', '三联药盘待命。请先在放大机曝光并拿起「潜影已曝光相纸」。'));
      }
      return render();
    }
    if (act === 'r19_openTrays') { state.overlay = 'r19Trays'; sfx.zoom(); return render(); }
    if (act.startsWith('r19Tray:')) {
      const id = Number(act.split(':')[1]);
      if (has('r19_print_fixed')) { say(L('Print is permanently fixed (A=6, B=2, C=9, D=4)!', '相纸已完成定影（A=6, B=2, C=9, D=4）！')); return render(); }
      if (!has('r19_red_light')) { sfx.locked(); say(L('Switch back to RED SAFELIGHT until Fixer locks the print!', '定影完成前必须保持红光安全灯！')); return render(); }
      if (id === state.r19TrayStep + 1) {
        state.r19TrayStep = id; sfx.fabric();
        if (id === 1) say(L('Tray 1 Developer: dark silver halide grains emerge — transfer to Stop Bath next!', '1号显影液：潜影银粒浮现——下一步转入停显液！'), true);
        if (id === 2) say(L('Tray 2 Stop Bath: development halted cleanly — transfer to Fixer next!', '2号停显液：中和显影——下一步转入定影液锁定图像！'), true);
        if (id === 3) {
          state.flags.add('r19_print_fixed'); sfx.unlock();
          say(L('Tray 3 Fixer locked permanent B&W print: A=6, B=2, C=9, D=4 (now safe under White Light)!', '3号定影液定影完成！永久清晰显出 A=6、B=2、C=9、D=4（现可切白光核对瓶色）！'), true);
        }
      } else if (id <= state.r19TrayStep) {
        say(L('Already processed in this tray — move to the next chemical bath!', '该药盘步骤已完成，请移至下一药盘！'));
      } else {
        sfx.locked();
        say(L('Wrong darkroom bath order! Follow strictly: 1. Developer → 2. Stop Bath → 3. Fixer.', '冲洗顺序错误！必须严格按 1.显影液 → 2.停显液 → 3.定影液 顺序操作。'));
      }
      return render();
    }
    if (act === 'r19_openDoorLock') return openKeypad('r19_door', '9642', 4, ['Darkroom Interlock Keypad','暗房联锁密码锁'], ['Match fixed print digits (A=6, B=2, C=9, D=4) to White-Light flask colors!','将定影照片数字（A=6, B=2, C=9, D=4）对照白光下的试剂瓶色带输入！'], ['🟢','🔴','🟡','🔵']);
    if (act === 'r19_pullPin') { state.flags.add('r19_door_unlatched'); sfx.keyInsert(); say(L('Pulled the steel interlock safety pin! Tap the revolving light-trap drum again to rotate open.', '安全联锁插销已拔开！再点一次推转旋转遮光暗门！'), true); return render(); }
    if (act === 'r19_rotateDrum') { state.flags.add('r19_door_open'); say(L('Rotated the revolving darkroom drum open into the sunlit photo studio — Room 19 escaped!', '推开旋转遮光暗门步入明亮影棚——第 19 室逃脱成功！'), true); markEscaped(); return render(); }

    // === ROOM 20 ===
    if (act === 'r20_takeBlueKey') { state.flags.add('r20_blue_taken'); addItem('blueKey'); return render(); }
    if (act === 'r20_openLogicBoard') { state.overlay = 'r20LogicBoard'; sfx.zoom(); return render(); }
    if (act.startsWith('r20Bit:')) {
      const i = Number(act.split(':')[1]);
      state.r20Bits[i] = state.r20Bits[i] ? 0 : 1;
      sfx.keybeep(i + 1);
      const [A, B, C, D] = state.r20Bits;
      const G1 = A ^ B, G2 = B | C, G3 = G1 & D, G4 = G2 ^ C;
      if (G1 && G2 && G3 && G4) {
        state.flags.add('r20_logic_solved'); state.overlay = null; sfx.unlock();
        say(L('0101 VERIFIED! All 4 IEEE logic LEDs green — life-support Dalton gas manifold is now ONLINE!', '0101 验证通过！四枚逻辑门指示灯全绿，三气路气压平衡面板已通电上线！'), true);
      }
      return render();
    }
    if (act === 'r20_tapOfflineGas') { sfx.locked(); say(L('Gas manifold is offline! Solve the 4-gate IEEE Boolean logic board in the left EVA locker first.', '三气路面板离线！请先解开左侧宇航服柜内的四门布尔逻辑电路板。')); return render(); }
    if (act === 'r20_openGasPanel') { state.overlay = 'r20GasPanel'; sfx.zoom(); return render(); }
    if (act.startsWith('r20Gas:')) {
      const [, iStr, dStr] = act.split(':');
      const idx = Number(iStr), d = Number(dStr);
      state.r20Gas[idx] = Math.max(0, Math.min(6, state.r20Gas[idx] + d));
      sfx.screw();
      const [v1, v2, v3] = state.r20Gas;
      if (4*v1 + 2*v2 + v3 === 21 && 15*v3 === 75 && 2*v2 === 4) {
        state.flags.add('r20_gas_balanced'); state.overlay = null; sfx.unlock();
        say(L('3-2-5 EQUILIBRIUM (21 O₂ / 75 N₂ / 4 He = 100 kPa)! Decompression alarm cleared & Cupola mag-vault UNLATCHED!', '3-2-5 完美配平（21 O₂ / 75 N₂ / 4 He = 100 kPa）！警报解除，观地穹顶磁锁弹开！'), true);
      }
      return render();
    }
    if (act === 'r20_readSpec') return openNote(['Cupola EVA Atmospheric Spec','观地穹顶舱室气压规范'],['ORBITAL STATION AIRLOCK 20 · SEA-LEVEL TARGET','空间站 20 号气闸舱 · 平衡目标'],['Required Cabin Equilibrium: 100 kPa Total\n\n• Oxygen (O₂):  21%  →  21 kPa\n• Nitrogen (N₂): 75%  →  75 kPa\n• Helium (He):   4%   →   4 kPa\n\nCupola magnetic key vault releases automatically once all three partial pressures lock at 100 kPa.','标准常压配比：总压 100 kPa\n\n• 氧气 (O₂)：21% → 21 kPa\n• 氮气 (N₂)：75% → 75 kPa\n• 氦气 (He)：4% → 4 kPa\n\n三组分压全部锁定 100 kPa 后，穹顶下方磁力钥匙舱将自动弹开。']);
    if (act === 'r20_tapLockedVault') { sfx.locked(); say(L('Cupola mag-vault is locked under decompression alarm! Balance cabin gases to 21 O₂ / 75 N₂ / 4 He (100 kPa).', '减压警报期间穹顶磁锁紧闭！先将气路面板调至 21 O₂ / 75 N₂ / 4 He (100 kPa)。')); return render(); }
    if (act === 'r20_takeGoldKey') { state.flags.add('r20_gold_taken'); addItem('goldKey'); return render(); }
    if (act === 'r20_insertBlueKey') {
      if (state.selected === 'blueKey') { removeItem('blueKey'); state.flags.add('r20_blue_in'); sfx.keyInsert(); say(L(has('r20_gold_in') ? 'Both keys seated! Tap airlock again to turn simultaneously & open!' : 'Seated Commander Blue Key! Now insert Engineer Gold Override Key in the right slot.', has('r20_gold_in') ? '双钥匙均已插妥！再点一下同步旋开气闸舱门！' : '指挥官蓝钥匙已插好！再将工程师金钥匙插进右侧锁孔。'), true); }
      else if (state.selected === 'goldKey' && !has('r20_gold_in')) { removeItem('goldKey'); state.flags.add('r20_gold_in'); sfx.keyInsert(); say(L('Seated Engineer Gold Key in right slot! Now insert Blue Airlock Key.', '工程师金钥匙已插进右侧锁孔！再插入指挥官蓝钥匙。'), true); }
      else { sfx.locked(); say(L('Left anodized slot takes Commander Blue Airlock Key. Pick it from your toolbox!', '左侧蓝槽需要「指挥官蓝钥匙」，请先点右侧工具箱拿起。')); }
      return render();
    }
    if (act === 'r20_insertGoldKey') {
      if (state.selected === 'goldKey') { removeItem('goldKey'); state.flags.add('r20_gold_in'); sfx.keyInsert(); say(L(has('r20_blue_in') ? 'Both keys seated! Tap airlock again to turn simultaneously & open!' : 'Seated Engineer Gold Key! Now insert Commander Blue Airlock Key in the left slot.', has('r20_blue_in') ? '双钥匙均已插妥！再点一下同步旋开气闸舱门！' : '工程师金钥匙已插好！再将指挥官蓝钥匙插进左侧锁孔。'), true); }
      else if (state.selected === 'blueKey' && !has('r20_blue_in')) { removeItem('blueKey'); state.flags.add('r20_blue_in'); sfx.keyInsert(); say(L('Seated Commander Blue Key in left slot! Now insert Gold Override Key.', '指挥官蓝钥匙已插进左侧锁孔！再插入工程师金钥匙。'), true); }
      else { sfx.locked(); say(L('Right gilded slot takes Engineer Gold Override Key. Balance cabin gas to release it from the cupola!', '右侧金槽需要「工程师金钥匙」——先配平气压从穹顶磁锁取出！')); }
      return render();
    }
    if (act === 'r20_turnDualKeys') return performPropTurn('r20_gkey_in', () => { state.flags.add('r20_airlock_open'); say(L('Twin keys turned in sync — bulkhead dogs retract onto the luminous orbital hub — Room 20 escaped!', '双钥匙同步旋开，气闸门栓收回通向明亮空间站枢纽——第 20 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 21 ===
    if (act === 'r21_takeCaliper') { state.flags.add('r21_caliper_taken'); addItem('brassCaliper'); return render(); }
    if (act === 'r21_openClamps') { state.overlay = 'r21Clamps'; sfx.zoom(); return render(); }
    if (act.startsWith('r21Clamp:')) {
      const k = act.split(':')[1], exp = ['Center', 'Left', 'Right'];
      if (state.r21ClampSeq.includes(k)) return render();
      if (k === exp[state.r21ClampSeq.length]) {
        state.r21ClampSeq.push(k); sfx.screw();
        if (state.r21ClampSeq.length === 3) {
          state.flags.add('r21_bench_open'); state.overlay = null; sfx.unlock();
          say(L('Center → Left → Right relieved the arch cleanly! Violin mounts upright (wide view updated), exposing the inlaid ↕/↔ F-hole emblem!', '中→左→右平稳卸力！小提琴立起（全景同步更新），露出工作台暗刻的 ↕/↔ F 孔比例铭纹！'), true);
        }
      } else {
        state.r21ClampSeq = []; sfx.locked();
        say(L('Uneven glue-joint tension! Always release the central 50% bridge clamp FIRST, then Left → Right.', '琴板受力失衡！必须先松中央 50% 主夹，再按左→右顺序松开！'));
      }
      return render();
    }
    if (act === 'r21_readInlay') return openNote(['Cremonese Workbench Inlay','克雷莫纳工作台暗刻比例铭纹'],['BOTTEGA 21 · PROPORTION RATIO','21 制琴坊 · 比例法则'],['Recessed beneath the released spruce violin lies an ivory-and-ebony Cremonese luthier proportion emblem:\n\nF-Hole Ratio  =  ↕ (Vertical Length)  ÷  ↔ (Horizontal Bridge Width)\n\nMeasure Violins I–IV on the suspended rack with the Brass Vernier Caliper.','移开云杉琴板后，台面露出象牙与乌木镶嵌的克雷莫纳比例铭纹：\n\nF 孔比值  =  ↕（纵向孔长） ÷  ↔（横向琴码间距）\n\n用黄铜游标卡尺测量悬挂提琴 I–IV 的精确尺寸。']);
    if (act === 'r21_mountCaliper') {
      if (state.selected === 'brassCaliper') {
        removeItem('brassCaliper'); state.flags.add('r21_caliper_mounted'); state.overlay = 'r21Caliper'; sfx.keyInsert();
        say(L('Spanned Brass Vernier Caliper across the suspended violins! Switch tabs I–IV to measure every F-hole.', '黄铜游标卡尺已架上提琴架！切换 I–IV 标签测量四把提琴的 F 孔长宽。'), true);
      } else {
        sfx.locked(); say(L('Need precision millimeter readings on the 4 suspended violins! Pick Brass Caliper from your toolbox first.', '需要精确量取四把悬挂提琴的毫米尺寸！请先点右侧工具箱拿起「黄铜游标卡尺」。'));
      }
      return render();
    }
    if (act === 'r21_openCaliper') { state.overlay = 'r21Caliper'; sfx.zoom(); return render(); }
    if (act.startsWith('r21CalV:')) { state.r21CaliperViolin = Number(act.split(':')[1]); sfx.keybeep(state.r21CaliperViolin + 1); return render(); }
    if (act === 'r21_openPegbox') { state.overlay = 'r21Pegbox'; sfx.zoom(); return render(); }
    if (act === 'r21PegReset') { state.r21PegSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r21Peg:')) {
      const id = Number(act.split(':')[1]), exp = [2, 4, 1, 3];
      const pitch = { 2:0, 4:2, 1:4, 3:7 }[id] || 0;
      sfx.keybeep(pitch);
      if (state.r21PegSeq.includes(id)) return render();
      if (id === exp[state.r21PegSeq.length]) {
        state.r21PegSeq.push(id);
        if (state.r21PegSeq.length === 4) {
          state.flags.add('r21_pegs_tuned'); sfx.unlock();
          say(L('G(II) → D(IV) → A(I) → E(III) harmonized! The 4-dial brass vault beneath the pegbox is now accessible!', 'G(II) → D(IV) → A(I) → E(III) 四弦音高和谐共鸣！下方四轮铜锁盖板滑开！'), true);
        }
      } else {
        state.r21PegSeq = []; sfx.locked();
        say(L('Out of ascending pitch order! Compute f ∝ √T / d for Strings I–IV (lowest pitch first).', '音高顺序不对！用梅森定律 f ∝ √T / d 由低到高依次拨响四根弦。'));
      }
      return render();
    }
    if (act === 'r21_openPegLock') return openKeypad('r21_pegbox', '5437', 4, ['Pegbox Brass Vault','琴头座四轮黄铜暗锁'], ['Enter F-hole L÷W ratios in Mersenne ascending pitch order: II(G) · IV(D) · I(A) · III(E).','按四弦音高顺序 II(G) · IV(D) · I(A) · III(E) 输入对应提琴的 F 孔长宽比。'], ['G(II)','D(IV)','A(I)','E(III)']);
    if (act === 'r21_takeKey') { state.flags.add('r21_key_taken'); addItem('luthierKey'); return render(); }
    if (act === 'r21_insertKey') {
      if (state.selected === 'luthierKey') { removeItem('luthierKey'); state.flags.add('r21_door_key_in'); sfx.keyInsert(); say(L('Inserted Florentine Workshop Key into the baroque lock! Tap again to turn & escape.', '佛罗伦萨工坊钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Carved walnut workshop door is locked. Pick Workshop Key from your toolbox first.', '雕花胡桃木门反锁了，请先点右侧工具箱拿起「佛罗伦萨工坊钥匙」。')); }
      return render();
    }
    if (act === 'r21_turnKey') return performPropTurn('r21_dkey_in', () => { state.flags.add('r21_door_open'); say(L('Swung open the walnut door onto the sunlit Florentine Oltrarno alley — Room 21 escaped!', '推开胡桃木门步入佛罗伦萨阳光石板巷——第 21 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 22 ===
    if (act === 'r22_takeLitmus') { state.flags.add('r22_litmus_taken'); addItem('litmusKit'); return render(); }
    if (act === 'r22_placeLitmus') {
      if (state.selected === 'litmusKit') { removeItem('litmusKit'); state.flags.add('r22_litmus_in'); sfx.keyInsert(); say(L('Uncapped Brass Litmus Vial beside the 4 crystal phials! Tap again to dip test strips.', '黄铜石蕊试纸筒已摆上水晶瓶架！再点一次开始浸纸测酸碱度。'), true); }
      else { sfx.locked(); say(L('Four clear poison phials look identical! Pick Litmus Vial from your toolbox first.', '四瓶透明毒药肉眼完全一样！请先点右侧工具箱拿起「黄铜石蕊试纸筒」。')); }
      return render();
    }
    if (act === 'r22_dipPhials') return performPropTurn('r22_lit_in', () => { state.overlay = 'r22LitmusLab'; sfx.zoom(); say(L('Dip a universal litmus strip into each of the 4 crystal phials to reveal its pH color!', '逐一点击四支毒药水晶瓶浸入石蕊试纸，测定酸碱色谱顺序！')); });
    if (act === 'r22_openLitmus') { state.overlay = 'r22LitmusLab'; sfx.zoom(); return render(); }
    if (act.startsWith('r22Dip:')) {
      const i = Number(act.split(':')[1]);
      if (!state.r22Dipped[i]) {
        state.r22Dipped[i] = true; sfx.fabric();
        if (state.r22Dipped.every(Boolean)) {
          state.flags.add('r22_litmus_done'); sfx.unlock();
          say(L('All 4 poisons titrated! Acid → Base order (Red→Yellow→Green→Violet): Belladonna → Hemlock → Arsenic → Aconite!', '四瓶毒药全部显色完毕！强酸到强碱（红→黄→绿→紫）：颠茄 → 毒芹 → 砒霜 → 乌头！'), true);
        }
      }
      return render();
    }
    if (act === 'r22_openLedger') { state.overlay = 'r22Pharmacopoeia'; sfx.fabric(); return render(); }
    if (act === 'r22_openCabLock') return openKeypad('r22_leadcab', '7594', 4, ['Lead Cabinet Scruple Lock (℈)','铅封毒物铁柜（℈ 刻度锁）'], ['Convert Latin doses (1ʒ = 3℈) in pH spectrum order: Red · Yellow · Green · Violet.','按酸碱色谱顺序（红·黄·绿·紫）输入拉丁药典换算后的总 ℈ 数。'], ['🔴℈','🟡℈','🟢℈','🟣℈']);
    if (act === 'r22_crackSeal') { state.flags.add('r22_cab_open'); sfx.unlock(); say(L('Cracked the brittle crimson royal wax seal & swung open the lead doors (wide view updated) — Archive Key inside!', '撬断皇家红蜡封，防毒铁柜门敞开（全景同步更新）——露出铅鞘档案钥匙！'), true); return render(); }
    if (act === 'r22_takeKey') { state.flags.add('r22_key_taken'); addItem('archiveKey'); return render(); }
    if (act === 'r22_insertKey') {
      if (state.selected === 'archiveKey') { removeItem('archiveKey'); state.flags.add('r22_door_key_in'); sfx.keyInsert(); say(L('Inserted Lead-Cased Archive Key into the iron escutcheon! Tap again to turn & escape.', '铅鞘档案钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Iron-banded royal archive door is bolted. Pick Archive Key from your toolbox first.', '包铁皇家档案门锁住了，请先点右侧工具箱拿起「铅鞘档案钥匙」。')); }
      return render();
    }
    if (act === 'r22_turnKey') return performPropTurn('r22_dkey_in', () => { state.flags.add('r22_door_open'); say(L('Stepped out onto the marble Habsburg palace corridor — Room 22 escaped!', '推开铁门步入大理石宫廷走廊——第 22 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 23 ===
    if (act === 'r23_takeHook') { state.flags.add('r23_hook_taken'); addItem('tuningHook'); return render(); }
    if (act === 'r23_openMetronome') { state.overlay = 'r23Metronome'; sfx.zoom(); return render(); }
    if (act.startsWith('r23Bpm:')) {
      const d = Number(act.split(':')[1]);
      state.r23BpmIdx = Math.max(0, Math.min(12, state.r23BpmIdx + d));
      sfx.keybeep(state.r23BpmIdx % 8);
      return render();
    }
    if (act === 'r23_releaseMetro') {
      const notches = [60, 63, 66, 69, 72, 76, 80, 84, 88, 92, 96, 100, 120];
      if (notches[state.r23BpmIdx] === 80) {
        state.flags.add('r23_metro_solved'); sfx.unlock();
        say(L('80 BPM waltz tempo resonates! The rosewood base drawer pops open revealing "+4, −3, +6, −5"!', '80 BPM 华尔兹精准共振！红木节拍器底座弹开，露出象牙音程条「+4, −3, +6, −5」！'), true);
      } else {
        sfx.locked();
        say(L('Wrong tempo! In 3/4 waltz time, compute beats in 20 measures divided by 45 seconds (0.75 min).', '节拍不对！3/4 拍每小节 3 拍，换算 20 小节在 45 秒内的每分钟拍数（BPM）。'));
      }
      return render();
    }
    if (act === 'r23_openPiano') { state.overlay = 'r23Piano'; sfx.zoom(); return render(); }
    if (act === 'r23PianoReset') { state.r23PianoSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r23Key:')) {
      const k = Number(act.split(':')[1]);
      sfx.keybeep(k);
      if (has('r23_lid_open')) return render();
      state.r23PianoSeq.push(k);
      if (state.r23PianoSeq.length === 5) {
        if (state.r23PianoSeq.join(',') === '4,8,5,11,6') {
          state.flags.add('r23_lid_open'); state.overlay = null; sfx.unlock();
          say(L('E → G# → F → B → F# unlocked the concert lid! The Bösendorfer lid props open revealing the golden harp (wide view updated)!', 'E → G# → F → B → F# 精准弹奏！贝森朵夫三角钢琴大盖弹开，露出金色铸铁音板（全景同步更新）！'), true);
        } else {
          state.r23PianoSeq = []; sfx.locked();
          say(L('Wrong chromatic walk — reset! Start at the mother-of-pearl dot (E) and count EVERY adjacent white & black key as 1 semitone.', '半音步进有误，已重置！从带珍珠点的 E 键起，每个相邻黑白键计 1 个半音。'));
        }
      }
      return render();
    }
    if (act === 'r23_tapClosedLid') { sfx.locked(); say(L('The black Bösendorfer concert lid is latched flat! Play the signed chromatic walk on the keyboard first.', '三角钢琴大盖紧锁！请先根据节拍器音程条在钢琴键盘弹奏正确音序。')); return render(); }
    if (act === 'r23_threadHook') {
      if (state.selected === 'tuningHook') { removeItem('tuningHook'); state.flags.add('r23_hook_in'); sfx.keyInsert(); say(L('Threaded Brass Soundboard Hook between the golden bass strings! Tap again to pull the latch.', '黄铜音板钩匙已穿过低音弦钩住暗扣！再点一次拉出暗格。'), true); }
      else { sfx.locked(); say(L('A concealed latch ring sits deep beneath the taut bass strings. Pick Soundboard Hook first!', '琴弦深处藏着音板暗扣，徒手伸不进去！请先点右侧工具箱拿起「黄铜音板钩匙」。')); }
      return render();
    }
    if (act === 'r23_pullLatch') return performPropTurn('r23_hook_in', () => { state.flags.add('r23_soundboard_open'); sfx.unlock(); say(L('Pulled the concealed soundboard latch open — a Gilded Salon Key gleams on green velvet!', '拉开音板隐藏暗格——绿绒垫上躺着一把维也纳沙龙镀金钥匙！'), true); });
    if (act === 'r23_takeKey') { state.flags.add('r23_key_taken'); addItem('salonKey'); return render(); }
    if (act === 'r23_insertKey') {
      if (state.selected === 'salonKey') { removeItem('salonKey'); state.flags.add('r23_door_key_in'); sfx.keyInsert(); say(L('Inserted Gilded Salon Key into the rococo lockplate! Tap again to turn & escape.', '沙龙镀金钥匙已插进洛可可锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Gilded double salon doors are locked. Pick Gilded Salon Key from your toolbox first.', '洛可可双开沙龙门反锁了，请先点右侧工具箱拿起「沙龙镀金钥匙」。')); }
      return render();
    }
    if (act === 'r23_turnKey') return performPropTurn('r23_dkey_in', () => { state.flags.add('r23_door_open'); say(L('Double salon doors swung open onto the crystal-lit Viennese grand foyer — Room 23 escaped!', '双开门敞开，水晶灯照亮维也纳华丽门厅——第 23 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 24 ===
    if (act === 'r24_drawHood') { state.flags.add('r24_hood_down'); sfx.fabric(); say(L('Lowered the velvet blackout hood over the 18 kg Carrara statue! Tap again to ignite the conservation UV lamp.', '已拉下遮光黑绒帘覆盖 18 kg 卡拉拉大理石雕像！再点一次开启紫外检测灯。'), true); return render(); }
    if (act === 'r24_igniteUV') { state.flags.add('r24_uv_on'); state.overlay = 'r24UVReport'; sfx.uv(); say(L('Violet UV lamp blazes (wide view updated)! Four fluorescent resin cracks glow across the statue: 8, 3, 13, 5!', '紫外检测灯点亮（全景同步更新）！四道荧光修补裂纹自上而下显出：8、3、13、5！'), true); return render(); }
    if (act === 'r24_inspectUV') { state.overlay = 'r24UVReport'; sfx.uv(); return render(); }
    if (act === 'r24_takeBar') { state.flags.add('r24_bar_taken'); addItem('counterBar'); return render(); }
    if (act === 'r24_openDividers') { state.overlay = 'r24Dividers'; sfx.zoom(); return render(); }
    if (act.startsWith('r24Span:')) { state.r24Span = Math.max(1, Math.min(15, state.r24Span + Number(act.split(':')[1]))); sfx.screw(); return render(); }
    if (act === 'r24_openPedLock') return openKeypad('r24_pedestal', '5283', 4, ['Travertine Pedestal Lock','洞石雕像底座密码锁'], ['Apply the 3-legged Golden Dividers (L ÷ 1.618) to UV cracks 8, 3, 13, 5 top-to-bottom.','用三脚黄金比例规（L ÷ 1.618）自上而下换算紫外裂纹 8、3、13、5。'], ['Crown','Shldr','Ribs','Hip']);
    if (act === 'r24_openLever') { state.overlay = 'r24TorqueLever'; sfx.zoom(); return render(); }
    if (act.startsWith('r24Notch:')) {
      const n = Number(act.split(':')[1]);
      if (state.selected !== 'counterBar') { sfx.locked(); say(L('Pick the 6 kg Bronze Counterweight Bar from your right toolbox first, then tap a lever notch!', '请先点右侧工具箱选中「6公斤青铜配重块」，再点击对应倍数力臂槽！')); return render(); }
      if (n === 3) {
        removeItem('counterBar'); state.flags.add('r24_bar_in'); state.overlay = null; sfx.keyInsert();
        say(L('6 kg × 3× = 18 kg torque balanced! Tap the hooked counterweight bar again to lift the marble bust.', '6 kg × 3× = 18 kg 力矩完美平衡！再点一次杠杆平稳抬起大理石雕像。'), true);
      } else if (n < 3) {
        sfx.locked(); say(L(`6 kg at ${n}× yields only ${6*n} kg·m — too light to balance the 18 kg marble bust!`, `6 kg 挂在 ${n}× 仅有 ${6*n} kg·m 力矩，抬不起 18 kg 大理石雕像！`));
      } else {
        sfx.locked(); say(L('6 kg at 4× = 24 kg·m over-torques the antique safety clutch! Balance 18 kg exactly.', '6 kg 挂在 4× 达到 24 kg·m 触发过载保护锁止！请精确配平 18 kg。'));
      }
      return render();
    }
    if (act === 'r24_liftBust') return performPropTurn('r24_bar_in', () => { state.flags.add('r24_ped_open'); sfx.unlock(); say(L('The bronze lever rises smoothly, lifting the Carrara torso to reveal the Baroque Atelier Key!', '青铜杠杆平稳翘起大理石躯干，底座暗槽露出巴洛克工坊钥匙！'), true); });
    if (act === 'r24_takeKey') { state.flags.add('r24_key_taken'); addItem('studioKey'); return render(); }
    if (act === 'r24_insertKey') {
      if (state.selected === 'studioKey') { removeItem('studioKey'); state.flags.add('r24_door_key_in'); sfx.keyInsert(); say(L('Inserted Baroque Atelier Key into the Roman iron lock! Tap again to turn & escape.', '巴洛克工坊钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Arched travertine studio doors are locked. Pick Atelier Key from your toolbox first.', '拱形洞石工坊大门锁住了，请先点右侧工具箱拿起「巴洛克工坊钥匙」。')); }
      return render();
    }
    if (act === 'r24_turnKey') return performPropTurn('r24_dkey_in', () => { state.flags.add('r24_door_open'); say(L('Travertine doors swung open onto a sunlit Roman baroque piazza — Room 24 escaped!', '推开洞石拱门步入罗马阳光广场——第 24 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 25 ===
    if (act === 'r25_takePinion') { state.flags.add('r25_pinion_taken'); addItem('eggPinion'); return render(); }
    if (act === 'r25_takeStem') { state.flags.add('r25_stem_taken'); addItem('eggStem'); return render(); }
    if (act === 'r25_readAssay') { state.overlay = 'r25AssaySlips'; sfx.fabric(); return render(); }
    if (act === 'r25_forgeEggKey') {
      if (has('r25_key_forged')) { say(L('Fabergé Clockwork Gear-Key is already assembled!', '法贝热发条齿轮钥已经拼装好了！')); return render(); }
      const ok = (state.selected === 'eggPinion' && state.inv.includes('eggStem')) || (state.selected === 'eggStem' && state.inv.includes('eggPinion'));
      if (ok) {
        removeItem('eggPinion'); removeItem('eggStem'); state.flags.add('r25_key_forged');
        if (!state.inv.includes('eggGearKey')) state.inv.push('eggGearKey');
        state.overlay = null; sfx.unlock();
        say(L('Aligned all 3 micro-pins and locked Gold Pinion onto Ruby Stem! Fabergé Gear-Key added to toolbox.', '纯金小齿轮精准锁入红宝石柄杆！「法贝热发条齿轮钥」已收入工具箱。'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Gold Pinion & Ruby Key Stem, hold one in toolbox, and tap the arbor above!', '请集齐「微型纯金小齿轮」与「红宝石发条柄杆」，选中其一再点击上方柄杆拼装！'));
      }
      return render();
    }
    if (act === 'r25_insertEggKey') {
      if (state.selected === 'eggGearKey') { removeItem('eggGearKey'); state.flags.add('r25_egg_key_in'); sfx.keyInsert(); say(L('Seated Fabergé Gear-Key into the diamond finial! Tap again to wind & bloom the Imperial Egg.', '法贝热发条齿轮钥已插进顶孔！再点一次上弦绽放红宝石彩蛋！'), true); }
      else if (state.selected === 'eggStem' || state.selected === 'eggPinion') { sfx.locked(); say(L('Incomplete clockwork key! Tap 🔍 on Ruby Key Stem in toolbox and attach Gold Pinion first.', '发条钥匙尚未组装！先点道具栏「红宝石发条柄杆」🔍 装上纯金小齿轮！')); }
      else { sfx.locked(); say(L('Diamond finial port needs the assembled Fabergé Gear-Key. Check the jeweler bench!', '红宝石彩蛋顶孔需要完整的「法贝热发条齿轮钥」。先在珠宝台集齐零件拼装！')); }
      return render();
    }
    if (act === 'r25_windEgg') return performPropTurn('r25_ekey_in', () => { state.flags.add('r25_egg_open'); sfx.unlock(); say(L('Ruby guilloché petals bloom open — golden swan reveals R-L-R-L order & retracts the hidden wall safe panel (wide view updated)!', '红宝石彩蛋机械绽放！金天鹅显出 R-L-R-L 序列并同步推开暗壁保险箱面板（全景已同步）！'), true); });
    if (act === 'r25_readEggOrder') return openNote(['Bloomed Imperial Egg Swan','红宝石彩蛋金天鹅暗刻'],['FABERGÉ 1902 · SAFE WHEEL SEQUENCE','1902 法贝热 · 24K 转轮顺序'],['Engraved beneath the golden mechanical swan inside the open ruby egg:\n\n1. R (Clockwise)  →  👑 Crown\n2. L (Counter-CW) →  ⚜️ Scepter\n3. R (Clockwise)  →  🌐 Orb\n4. L (Counter-CW) →  🏆 Chalice\n\nCompute each royal melt\'s weighted 24K alloy purity from the bench slips!','金天鹅底座刻着 0–24K 丝绒保险箱的四步转轮顺序：\n\n1. R（顺时针） →  👑 皇冠\n2. L（逆时针） →  ⚜️ 权杖\n3. R（顺时针） →  🌐 宝球\n4. L（逆时针） →  🏆 圣杯\n\n对照工作台四张熔金配方单算出加权 K 数！']);
    if (act === 'r25_tapHiddenSafe') { sfx.locked(); say(L('Walnut wall paneling conceals a hidden safe! Assemble the gear-key and wind the Ruby Imperial Egg first.', '胡桃木暗壁严丝合缝！先拼装发条齿轮钥并上弦打开红宝石彩蛋。')); return render(); }
    if (act === 'r25_openSafeWheel') { state.overlay = 'r25SafeWheel'; sfx.zoom(); return render(); }
    if (act.startsWith('r25Pos:')) { state.r25DialPos = (state.r25DialPos + Number(act.split(':')[1]) + 25) % 25; sfx.keybeep(state.r25DialPos % 8); return render(); }
    if (act === 'r25Reset') { state.r25DialStops = []; sfx.zoom(); return render(); }
    if (act.startsWith('r25Lock:')) {
      const dir = act.split(':')[1];
      const token = `${dir}${state.r25DialPos}`;
      state.r25DialStops.push(token);
      sfx.screw();
      if (state.r25DialStops.length === 4) {
        if (state.r25DialStops.join('-') === 'R20-L15-R14-L9') {
          state.flags.add('r25_safe_open'); state.overlay = null; sfx.unlock();
          say(L('R20 → L15 → R14 → L9 unlocked the St. Petersburg velvet safe — Imperial Salon Master Key revealed!', 'R20 → L15 → R14 → L9 精准开箱！丝绒保险箱弹出帝国沙龙金钥匙！'), true);
        } else {
          state.r25DialStops = []; sfx.locked();
          say(L('Tumblers reset! Verify each melt weighted purity (Crown, Scepter, Orb, Chalice) and R-L-R-L direction.', '转轮复位！核对四组熔金加权 K 数与 R-L-R-L 旋转方向。'));
        }
      }
      return render();
    }
    if (act === 'r25_takeKey') { state.flags.add('r25_key_taken'); addItem('fabergeKey'); return render(); }
    if (act === 'r25_insertKey') {
      if (state.selected === 'fabergeKey') { removeItem('fabergeKey'); state.flags.add('r25_door_key_in'); sfx.keyInsert(); say(L('Inserted Imperial Master Key into the Romanov crest lock! Tap again to turn & escape.', '帝国沙龙金钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Gilded mahogany door is bolted shut. Pick Imperial Key from your toolbox first.', '镀金红木大门锁住了，请先点右侧工具箱拿起「帝国沙龙金钥匙」。')); }
      return render();
    }
    if (act === 'r25_turnKey') return performPropTurn('r25_dkey_in', () => { state.flags.add('r25_door_open'); say(L('Stepped onto the snowy St. Petersburg imperial marble staircase — Room 25 escaped!', '推开镀金大门步入圣彼得堡冬宫雪景石阶——第 25 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 26 ===
    if (act === 'r26_takePipe') { state.flags.add('r26_pipe_taken'); addItem('blowpipe'); return render(); }
    if (act === 'r26_openKiln') { state.overlay = 'r26KilnModal'; sfx.zoom(); return render(); }
    if (act.startsWith('r26Cam:')) {
      const [, iStr, dStr] = act.split(':');
      const idx = Number(iStr), d = Number(dStr);
      state.r26Cams[idx] = Math.max(1, Math.min(8, state.r26Cams[idx] + d));
      sfx.screw(); return render();
    }
    if (act === 'r26_pullVent') {
      if (state.r26Cams.join('-') === '4-3-2') {
        state.flags.add('r26_kiln_cool'); state.overlay = null; sfx.unlock();
        say(L('4h-3h-2h annealing curve complete! Kiln cooled safely to 60°C — furnace flue & sunlit RGB Murano prisms UNLOCKED!', '4h-3h-2h 退火降温曲线生效！窑温安全降至 60°C——熔炉烟道与临海三原色棱镜窗同步开启！'), true);
      } else {
        sfx.locked();
        say(L('Thermal shock warning! Compute exact duration Δt = |ΔT| ÷ rate for all 3 cooling stages.', '急冷炸裂警报！按每段温差除以冷却速率（|ΔT| ÷ 斜率）算出三段小时数。'));
      }
      return render();
    }
    if (act === 'r26_tapDarkPrisms') { sfx.locked(); say(L('Lagoon prism shutter is locked while the annealing kiln burns at 520°C! Cool the kiln first.', '退火窑仍高达 520°C，彩玻棱镜窗遮板紧锁！先设定三段退火时长冷却窑炉。')); return render(); }
    if (act === 'r26_openPrisms') { state.overlay = 'r26PrismsModal'; sfx.uv(); return render(); }
    if (act.startsWith('r26Pr:')) { const i = Number(act.split(':')[1]); state.r26Prisms[i] = !state.r26Prisms[i]; sfx.keybeep(i + 2); return render(); }
    if (act === 'r26_tapHotFurnace') { sfx.locked(); say(L('Glory-hole furnace glows at 520°C — far too hot! Program the 3-stage annealing kiln to cool down to 60°C first.', '熔炉烟道炽热达 520°C 无法靠近！先给退火窑设定三段冷却时长降至 60°C。')); return render(); }
    if (act === 'r26_insertPipe') {
      if (state.selected === 'blowpipe') { removeItem('blowpipe'); state.flags.add('r26_pipe_in'); sfx.keyInsert(); say(L('Extended Iron Blowpipe deep into the cooled brick flue & snagged a key ring! Tap again to draw it out.', '长铁玻璃吹管已伸进冷却烟道钩住钥匙环！再点一次拉出来！'), true); }
      else { sfx.locked(); say(L('A wrought-iron key glints deep inside the narrow brick flue. Pick Iron Blowpipe from your toolbox first!', '狭窄烟道深处闪着一把铁钥匙！请先点右侧工具箱拿起「长铁玻璃吹管钩」。')); }
      return render();
    }
    if (act === 'r26_drawKey') return performPropTurn('r26_pipe_in', () => { state.flags.add('r26_flue_pulled'); sfx.unlock(); say(L('Drew the Wrought-Iron Canal Key cleanly out onto the brick hearth!', '顺利把锻铁运河钥匙从熔炉烟道钩出放到炉台上！'), true); });
    if (act === 'r26_takeKey') { state.flags.add('r26_key_taken'); addItem('canalKey'); return render(); }
    if (act === 'r26_openDoorShield') return openKeypad('r26_door', '6948', 4, ['Murano Glass Mosaic Shield','威尼斯穆拉诺彩玻锁盖'], ['Sum additive RGB primary values (R=3, G=5, B=1) producing Cyan · White · Magenta · Yellow.','按加法混色原理（R=3, G=5, B=1）换算青·白·品红·黄四块彩玻数字。'], ['🩵Cyan','⚪Wht','🩷Mag','💛Yel']);
    if (act === 'r26_insertKey') {
      if (state.selected === 'canalKey') { removeItem('canalKey'); state.flags.add('r26_door_key_in'); sfx.keyInsert(); say(L('Inserted Wrought-Iron Canal Key! Tap again to turn & open the Murano warehouse door.', '锻铁运河钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Mosaic keyhole shield is open! Pick Canal Key from your toolbox first.', '彩玻护盖已打开！请先点右侧工具箱拿起「锻铁运河钥匙」。')); }
      return render();
    }
    if (act === 'r26_turnKey') return performPropTurn('r26_dkey_in', () => { state.flags.add('r26_door_open'); say(L('Warehouse door swung open onto the shimmering Murano lagoon canal — Room 26 escaped!', '推开木门迎来波光粼粼的威尼斯穆拉诺运河——第 26 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 27 ===
    if (act === 'r27_takePin') { state.flags.add('r27_pin_taken'); addItem('claspPin'); return render(); }
    if (act === 'r27_readSeal') return openNote(['Crimson Wax Seal Emblem','书桌红蜡印章'],['BODLEIAN SCRIPTORIUM · SHIFT MARK','牛津古籍抄本室 · 偏移印记'],['Pressed into crimson wax beside the scholar inkwell is a crisp circular cipher-wheel emblem bearing the Roman numeral:\n\n⚙  V I I  ⚙\n\nAlign the concentric brass Caesar disk to this exact shift.','墨水瓶旁凝固着一枚殷红火漆印章，精巧的齿轮密码盘中央赫然压印着罗马数字：\n\n⚙  V I I  ⚙\n\n将同心黄铜凯撒密码盘拨转至此偏移量。']);
    if (act === 'r27_insertPin') {
      if (state.selected === 'claspPin') { removeItem('claspPin'); state.flags.add('r27_pin_in'); sfx.keyInsert(); say(L('Inserted Forged Iron Clasp Pin into the medieval chain-hasp bore! Tap again to release the chain.', '锻铁链锁拔销已插入铁链锁孔！再点一次拔开锁扣翻开巨典。'), true); }
      else { sfx.locked(); say(L('Heavy iron chains bolt the medieval vellum folio shut. Pick Iron Clasp Pin from your toolbox first!', '沉重铁链锁死了中世纪羊皮巨典！请先在书桌拾取并拿起「锻铁链锁拔销」。')); }
      return render();
    }
    if (act === 'r27_openCodex') return performPropTurn('r27_pin_in', () => { state.flags.add('r27_codex_open'); state.overlay = 'r27CodexPages'; sfx.unlock(); say(L('Iron chain falls free and the gold-leaf folio spreads wide (wide view updated) — inspect the 4 gilded drop-caps!', '铁链应声松脱，金箔羊皮巨典豁然展开（全景同步更新）——查看四枚镀金首字母！'), true); });
    if (act === 'r27_readCodex') { state.overlay = 'r27CodexPages'; sfx.fabric(); return render(); }
    if (act === 'r27_openWheel') { state.overlay = 'r27CaesarWheel'; sfx.zoom(); return render(); }
    if (act.startsWith('r27Sh:')) { state.r27Shift = (state.r27Shift + Number(act.split(':')[1]) + 26) % 26; sfx.screw(); return render(); }
    if (act === 'r27ShReset') { state.r27Shift = 0; sfx.zoom(); return render(); }
    if (act === 'r27_openReliquary') { state.overlay = 'r27LetterLock'; sfx.zoom(); return render(); }
    if (act.startsWith('r27Let:')) {
      const [, iStr, dStr] = act.split(':');
      const idx = Number(iStr), d = Number(dStr);
      state.r27LockDials[idx] = (state.r27LockDials[idx] + d + 26) % 26;
      sfx.keybeep(idx);
      if (state.r27LockDials.join(',') === '21,4,8,11') {
        state.flags.add('r27_reliquary_open'); state.overlay = null; sfx.unlock();
        say(L('VEIL unlocked the 4-ring brass reliquary — revealing the Gothic Scriptorium Key!', 'VEIL 破解四环圣物密码匣！盒内躺着哥特抄本室铁钥匙！'), true);
      }
      return render();
    }
    if (act === 'r27_takeKey') { state.flags.add('r27_key_taken'); addItem('scriptoriumKey'); return render(); }
    if (act === 'r27_insertKey') {
      if (state.selected === 'scriptoriumKey') { removeItem('scriptoriumKey'); state.flags.add('r27_door_key_in'); sfx.keyInsert(); say(L('Inserted Gothic Scriptorium Key into the warded oak lock! Tap again to turn & escape.', '哥特抄本室钥匙已插进锁孔！再点一次转动开门！'), true); }
      else { sfx.locked(); say(L('Gothic oak archive door is locked. Pick Scriptorium Key from your toolbox first.', '哥特橡木大门反锁了，请先点右侧工具箱拿起「哥特抄本室钥匙」。')); }
      return render();
    }
    if (act === 'r27_turnKey') return performPropTurn('r27_dkey_in', () => { state.flags.add('r27_door_open'); say(L('Heavy oak archive door swung wide onto the sunlit Oxford cloister quadrangle — Room 27 escaped!', '推开哥特橡木大门步入阳光洒满的牛津回廊庭院——第 27 室逃脱成功！'), true); markEscaped(); });

    // === ROOM 28 ===
    if (act === 'r28_takeArm') { state.flags.add('r28_arm_taken'); addItem('sextantArm'); return render(); }
    if (act === 'r28_openChart') { state.overlay = 'r28BlaeuChart'; sfx.fabric(); return render(); }
    if (act === 'r28_mountArm') {
      if (state.selected === 'sextantArm') { removeItem('sextantArm'); state.flags.add('r28_arm_in'); sfx.keyInsert(); say(L('Mounted Brass Sextant Index Arm onto the mirror pivot! Tap again to throw open the harbor shutters.', '黄铜六分仪游标臂已装上镜轴！再点一次推开临港百叶窗观日测高。'), true); }
      else { sfx.locked(); say(L('The brass marine sextant is missing its vernier index arm! Pick Sextant Arm from the Blaeu chart table first.', '黄铜航海六分仪缺少游标臂！请先在海图桌拾取并拿起「黄铜六分仪游标臂」。')); }
      return render();
    }
    if (act === 'r28_openShutters') return performPropTurn('r28_arm_in', () => { state.flags.add('r28_window_open'); state.overlay = 'r28Sextant'; sfx.unlock(); say(L('Harbor shutters fly wide (wide view updated)! Sight the Vernal Equinox noon sun down to the sea horizon.', '港口百叶窗敞开，春分金光倾泻大厅（全景同步更新）！拨动六分仪将正午太阳贴齐海平线。'), true); });
    if (act === 'r28_openSextant') { state.overlay = 'r28Sextant'; sfx.zoom(); return render(); }
    if (act.startsWith('r28Sex:')) {
      state.r28SextantDeg = Math.max(0, Math.min(80, state.r28SextantDeg + Number(act.split(':')[1])));
      sfx.screw();
      if (state.r28SextantDeg === 35 && !has('r28_sextant_read')) {
        state.flags.add('r28_sextant_read'); sfx.unlock();
        say(L('Exact 35° Vernal Equinox solar noon altitude sighted! (Start Lat = 90° − 35° = 55°N)', '精准锁定春分正午太阳高度角 35°！（出发纬度 = 90° − 35° = 55°N）'), true);
      }
      return render();
    }
    if (act === 'r28_openTubeLock') return openKeypad('r28_maptube', '6031', 4, ['VOC Brass Map-Tube Cryptex','VOC 黄铜海图密码筒'], ['Enter final dead-reckoning coordinates [ _ _ ]°N [ _ _ ]°W (4 digits).','输入两段航程推算出的最终经纬度坐标 [ _ _ ]°N [ _ _ ]°W（4 位数字）。'], ['N₁','N₂°N','W₁','W₂°W']);
    if (act === 'r28_twistCap') { state.flags.add('r28_tube_open'); sfx.unlock(); say(L('Twisted off the embossed brass map-tube cap — VOC Harbor-Hall Master Key gleams inside!', '旋开雕花黄铜端盖——里面藏着阿姆斯特丹航海大厅总钥匙！'), true); return render(); }
    if (act === 'r28_takeKey') { state.flags.add('r28_key_taken'); addItem('harborKey'); return render(); }
    if (act === 'r28_insertKey') {
      if (state.selected === 'harborKey') { removeItem('harborKey'); state.flags.add('r28_door_key_in'); sfx.keyInsert(); say(L('Inserted VOC Harbor-Hall Master Key into the ship-wheel escutcheon! Tap again to open Amsterdam harbor doors.', '航海大厅总钥匙已插进舵轮铜锁！再点一次推开阿姆斯特丹港口大门！'), true); }
      else { sfx.locked(); say(L('Brass-studded VOC harbor doors are bolted. Pick VOC Harbor Key from your toolbox first.', '铜钉橡木港口大门反锁了，请先点右侧工具箱拿起「航海大厅总钥匙」。')); }
      return render();
    }
    if (act === 'r28_turnKey') return performPropTurn('r28_dkey_in', () => { state.flags.add('r28_door_open'); say(L('Grand Amsterdam harbor doors swing open onto the sunlit 17th-century VOC canal quay — GRANDMASTER FINALE ESCAPED!', '阿姆斯特丹航海大厅双开门豁然洞开，迎向 17 世纪金色运河码头——全 28 室宗师通关！'), true); markEscaped(); });

    return false;
  }

  return { ROOMS, ITEMS, ROOM_IMAGES, initState, intro, currentPhoto, currentSceneProps, renderHits, getNextHint, renderOverlay, selectCombine, inspectItem, evaluateKeypad, handleAction };
})();
