/* RealEscape Wave 5 (Rooms 39–48 · Act 5 Ancient Sanctuaries + Act 6 Cold War & Cryptanalysis) — 100% Parity with Native SwiftUI RealEscape */
window.RE_WAVE5 = window.WAVE5 = (() => {
  const ROOMS = {
    39: { id: 39, badge: ['ROOM 39', '第 39 室'], stars: '★★★★★', diff: ['Lv.39 Expert', 'Lv.39 专家'], title: ['The Zellige Courtyard Hammam', '摩洛哥马赛克庭院浴室'], sub: ['Hammam 39 · 16th-C Fez Riad', '39 室 · 16世纪非斯庭院浴室'], thumb: 'img/r39_room_main.jpg' },
    40: { id: 40, badge: ['ROOM 40', '第 40 室'], stars: '★★★★★', diff: ['Lv.40 Expert', 'Lv.40 专家'], title: ['The Ottoman Spice Vault', '伊斯坦布尔大巴扎香料密窖'], sub: ['Vault 40 · 17th-C Grand Bazaar', '40 室 · 17世纪大巴扎香料密窖'], thumb: 'img/r40_room_main.jpg' },
    41: { id: 41, badge: ['ROOM 41', '第 41 室'], stars: '★★★★★', diff: ['Lv.41 Expert', 'Lv.41 专家'], title: ['The Kyoto Urushi Studio', '京都漆艺金莳绘工坊'], sub: ['Studio 41 · Edo Kyoto Maki-e', '41 室 · 江户京都金莳绘工坊'], thumb: 'img/r41_room_main.jpg' },
    42: { id: 42, badge: ['ROOM 42', '第 42 室'], stars: '★★★★★', diff: ['Lv.42 Expert', 'Lv.42 专家'], title: ['The Himalayan Mantra Archive', '喜马拉雅转经筒藏经阁'], sub: ['Archive 42 · 15th-C Sutra Hall', '42 室 · 15世纪藏式转经藏经阁'], thumb: 'img/r42_room_main.jpg' },
    43: { id: 43, badge: ['ROOM 43', '第 43 室'], stars: '★★★★★', diff: ['Lv.43 Expert', 'Lv.43 专家'], title: ['The Cairo Papyrus Chamber', '开罗莎草纸修复密室'], sub: ['Chamber 43 · 1922 Cairo Museum', '43 室 · 1922 开罗古物博物馆'], thumb: 'img/r43_room_main.jpg' },
    44: { id: 44, badge: ['ROOM 44', '第 44 室'], stars: '★★★★★', diff: ['Lv.44 Expert', 'Lv.44 专家'], title: ['The Nabataean Sandstone Niche', '佩特拉纳巴泰砂岩密龛'], sub: ['Niche 44 · Petra Sanctuary', '44 室 · 佩特拉玫瑰砂岩圣龛'], thumb: 'img/r44_room_main.jpg' },
    45: { id: 45, badge: ['ROOM 45', '第 45 室'], stars: '★★★★★', diff: ['Lv.45 Expert', 'Lv.45 专家'], title: ['The Nasrid Geometric Study', '阿尔罕布拉纳斯里德几何书斋'], sub: ['Study 45 · 14th-C Alhambra', '45 室 · 14世纪格拉纳达阿尔罕布拉'], thumb: 'img/r45_room_main.jpg' },
    46: { id: 46, badge: ['ROOM 46', '第 46 室'], stars: '★★★★★', diff: ['Lv.46 Expert+', 'Lv.46 专家+'], title: ['The Intihuatana Observatory', '安第斯太阳石天文台'], sub: ['Peak 46 · 15th-C Inca Ridge', '46 室 · 15世纪印加安第斯山脊'], thumb: 'img/r46_room_main.jpg' },
    47: { id: 47, badge: ['ROOM 47', '第 47 室'], stars: '★★★★★', diff: ['Lv.47 Expert+', 'Lv.47 专家+'], title: ['The Tremor Listening Post', '1960年代地震监听哨'], sub: ['Post 47 · 1964 Alaska USGS', '47 室 · 1964 阿拉斯加地震监听哨'], thumb: 'img/r47_room_main.jpg' },
    48: { id: 48, badge: ['ROOM 48', '第 48 室'], stars: '★★★★★', diff: ['Lv.48 Master', 'Lv.48 大师'], title: ['Hut Six Cipher Room', '密码破译六号木屋'], sub: ['Hut 48 · 1943 Bletchley Park', '48 室 · 1943 布莱切利园六号木屋'], thumb: 'img/r48_room_main.jpg' }
  };

  const ITEMS = {
    // Room 39 (5)
    basinTiles:         { name: ['Three Zellige Tiles', '三枚釉面泽利吉砖'], ico: '💠', propAsset: 'prop_zellige_tiles', desc: ['Two inward Turquoise Lozenges and one outward Cobalt-Saffron Kite from the marble plunge basin rim. Seat them into the 8-fold Khatam wall rosette.', '大理石水池边拾得的三枚手工泽利吉瓷砖（两枚绿松石菱形、一枚钴蓝藏红花风筝砖），嵌入墙面八重星形花盘。'] },
    bronzeDipper:       { name: ['Hot-Water Dipper', '热泉水青铜水瓢'], ico: '🥄', propAsset: 'prop_bronze_dipper', desc: ['Brimming bronze hammam dipper filled with scalding thermal spring water. Inspect Hammered Copper Ewer to decant it inside!', '盛满滚烫温泉水的青铜水瓢。点道具栏「锤纹紫铜细口水壶」🔍 将热水倾注其中！'] },
    missingTile:        { name: ['Cobalt-Saffron Kite', '钴蓝藏红花风筝砖'], ico: '🔷', propAsset: 'prop_kite_tile', desc: ['Fourth hand-cut Cobalt-Saffron Kite tile found resting beside the brass charcoal brazier. Seat it alongside the basin tiles on the zellige wall!', '炭火盆旁发现的第四枚钴蓝藏红花风筝砖，与池边三砖一并嵌入马赛克星盘完成 D8 对称！'] },
    copperEwer:         { name: ['Hammered Copper Ewer', '锤纹紫铜细口水壶'], ico: '🫖', propAsset: 'prop_copper_ewer', desc: ['Empty Moroccan Fez hammered copper ewer retrieved from the zellige counterweight niche. Tap 🔍 and decant the Hot-Water Bronze Dipper inside!', '完成八重星盘后从暗龛取出的空紫铜细口水壶。点 🔍 倒入「热泉水青铜水瓢」！'] },
    steamingEwer:       { name: ['Steaming Copper Ewer', '滚烫泉水紫铜壶'], ico: '♨️', propAsset: 'prop_steaming_ewer', desc: ['Narrow-spouted copper ewer filled with boiling spring water. Pour over the glowing basalt hearth stones to fill the vault with dense steam!', '盛满滚烫温泉水的紫铜水壶，倾倒在炽热玄武岩火盆上腾起浓雾，令对面银镜显影！'] },
    // Room 40 (5)
    ottomanKeyBit:      { name: ['Threaded Key Bit', '螺纹黄铜钥匙齿端'], ico: '🔩', propAsset: 'prop_key_blade', desc: ['Reverse-threaded brass key bit tucked behind the copper spice urns. Combine with the Hollow Ottoman Screw-Key Barrel!', '铜香料瓮后藏着的反螺纹黄铜钥匙齿端，与「奥斯曼螺旋锁空心钥管」旋合拼装！'] },
    weight145:          { name: ['145-Dirhem Weight', '145迪拉姆黄铜砝码'], ico: '⚖️', propAsset: 'prop_brass_weight', desc: ['Precision Ottoman bell weight stamped "145 DIRHEMS" unlocked from the bronze incense censer. Place it on the right scale pan!', '按香料矩秩序开启熏香炉暗屉取出的 145 迪拉姆黄铜钟形砝码，放上奥斯曼天平右盘！'] },
    royalBlendBowl:     { name: ['1.15-Oka Spice Bowl', '1.15奥卡御用香料碗'], ico: '🥣', propAsset: 'prop_spice_bowl', desc: ['Wax-sealed palace tribute bowl weighing exactly 1.15 Oka (0.25+0.10+0.35+0.45 Oka). Seat it on the left pan of the Ottoman scale!', '封缄完好的 1.15 奥卡御用香料碗（1 奥卡 = 400 迪拉姆），放上天平左盘配平称量！'] },
    screwKeyBarrel:     { name: ['Screw-Key Barrel', '奥斯曼空心钥管'], ico: '🔧', propAsset: 'prop_screw_barrel', desc: ['Hollow cylindrical Ottoman screw-padlock barrel released by balancing 460 dirhems. Tap 🔍 and thread the Brass Key Bit inside!', '配平 460 迪拉姆后从天平基座取出的空心螺旋锁钥管。点 🔍 旋入「螺纹黄铜钥匙齿端」！'] },
    ottomanPadlockKey:  { name: ['Ottoman Screw-Key', '奥斯曼螺旋锁钥匙'], ico: '🗝️', propAsset: 'prop_ottoman_key', desc: ['Assembled cylindrical Ottoman reverse-thread screw-key. Insert into the chained bazaar vault padlock and twist counterclockwise!', '组装完毕的奥斯曼圆柱螺旋锁钥匙，插入大巴扎雪松门铜锁逆时针旋开脱链！'] },
    // Room 41 (4)
    bambooTube:         { name: ['Silk Bamboo Tube', '丝网竹制粉筒'], ico: '🎋', propAsset: 'prop_bamboo_tube', desc: ['Fine-mesh silk-capped Kyoto maki-e bamboo cylinder from the tool chest. Tap 🔍 and load Fine Gold Kinpun powder inside!', '工具箱里的丝网封口竹制莳绘粉筒。点 🔍 倒入「极细金粉包」组装粉筒！'] },
    goldPowder:         { name: ['Fine Gold Kinpun', '极细金粉包（金粉）'], ico: '✨', propAsset: 'prop_gold_powder', desc: ['Folded washi packet of ultra-fine 24K Kyoto kinpun gold dust. Combine with Silk-Capped Bamboo Tube to craft a Maki-e Funzutsu!', '和纸折包的京都极细 24K 金粉，装入「丝网竹制粉筒」方可筛撒金莳绘！'] },
    filledFunzutsu:     { name: ['Loaded Funzutsu', '装金粉的莳绘粉筒'], ico: '🖌️', propAsset: 'prop_funzutsu', desc: ['Traditional gold-loaded Kyoto maki-e funzutsu duster. Register the 3 katazome stencils (180°/270°/90°) and dust the lacquered board!', '填装金粉的京都莳绘粉筒，校准松/浪/鹤三层型纸后轻弹撒金显出荫室温湿度配方！'] },
    lacquerPeg:         { name: ['Cured Lacquer Peg', '阴干黑金漆隔扇栓'], ico: '📌', propAsset: 'prop_lacquer_peg', desc: ['Mirror-cured black-and-gold urushi fusuma release peg retrieved from the hinoki muro cabinet. Seat inside the brass hikite recess!', '在 24°C / 74% RH 荫室彻底阴干的黑金漆暗栓，插入隔扇门铜拉手槽起开暗销！'] },
    // Room 42 (5)
    yakScroll:          { name: ['Yak-Leather Scroll', '牦牛皮泛音密卷'], ico: '📜', propAsset: 'prop_yak_scroll', desc: ['Rolled Tibetan yak-leather acoustic manuscript. Unroll beside the butter lamps on the altar table to read the 4 harmonic singing-bowl ratios!', '卷起的藏地牦牛皮泛音密卷，在酥油灯供桌上摊开查阅四步颂钵纯律音程！'] },
    suedeHead:          { name: ['Suede Mallet Head', '鹿皮颂钵锤头'], ico: '🥁', propAsset: 'prop_mallet_head', desc: ['Soft Himalayan yak-suede wrapped singing-bowl striker head from the altar table. Peg onto the Carved Peachwood Striker Shaft!', '供桌上的鹿皮包头颂钵锤头，与「雕花桃木颂钵敲棒柄」榫接组装成敲击木槌！'] },
    strikerShaft:       { name: ['Peachwood Shaft', '雕花桃木敲棒柄'], ico: '🪵', propAsset: 'prop_mallet_shaft', desc: ['Tapered carved peachwood shaft unlatched when all 5 prayer wheels showed Open Lotuses. Tap 🔍 and peg on the Suede Mallet Head!', '五座转经筒全开莲花后弹出的雕花桃木棒柄。点 🔍 套上「鹿皮颂钵锤头」拼装！'] },
    singingMallet:      { name: ['Singing-Bowl Mallet', '组装颂钵敲击木槌'], ico: '🔨', propAsset: 'prop_singing_mallet', desc: ['Balanced suede-headed Tibetan singing-bowl mallet. Poise over the 5 bronze bowls and strike the exact harmonic ratio sequence!', '组装完成的颂钵木槌，悬于五尊铜颂钵上方按纯律泛音序列敲响共振门栓！'] },
    dorjeKey:           { name: ['Iron Dorje Key', '精铁金刚杵钥匙'], ico: '🔑', propAsset: 'prop_dorje_key', desc: ['Forged Tibetan iron dorje temple bar key released by the singing bowls. Insert into the crimson monastery portal escutcheon!', '颂钵共振解开簧片锁后取出的精铁金刚杵门栓钥匙，插入朱漆寺门青铜莲花锁孔！'] },
    // Room 43 (5)
    papyrusShard4:      { name: ['Papyrus Shard 4', '残缺莎草纸碎片4'], ico: '📄', propAsset: 'prop_papyrus_shard', desc: ['Frayed Middle Kingdom cartouche papyrus fragment from the restoration desk. Tap 🔍 and coat its fibers with Gum-Arabic Archival Brush!', '修复台上的中王国王名圈莎草纸残片 4。点 🔍 用「阿拉伯树胶修复毛刷」涂胶！'] },
    sizingBrush:        { name: ['Gum-Arabic Brush', '阿拉伯树胶毛刷'], ico: '🖌️', propAsset: 'prop_sizing_brush', desc: ['Fine archival conservation brush dipped in translucent acacia gum-arabic sizing. Coat Papyrus Shard 4 before bonding on the light-table!', '蘸有天然阿拉伯树胶的文物修复毛刷，涂抹「残缺莎草纸碎片4」边缘使其贴合玻璃透光台！'] },
    mendedShard4:       { name: ['Gum-Sized Shard 4', '涂胶莎草纸碎片4'], ico: '📃', propAsset: 'prop_mended_shard', desc: ['Archivally sized fourth papyrus fragment ready to seat on the glass light-table and align recto/verso fibers!', '已涂胶待贴的莎草纸碎片 4，放上透光玻璃台校准纤维与王名圈轮廓开启背光！'] },
    scarabStamp:        { name: ['Scarab Seal Stamp', '雕花圣甲虫印章'], ico: '🪲', propAsset: 'prop_scarab_stamp', desc: ['Carved steatite scarab bayonet stamp unlocked from the Nilometer (6c 4p 3f). Seat into the dedicated Guardian canopic jar lid!', '解开尼罗河水位尺（6肘4掌3指）取出的雕花圣甲虫印章，按王名圈铭文压入对应守护神罐盖！'] },
    museumKey:          { name: ['Museum Vault Key', '博物馆密室钥匙'], ico: '🗝️', propAsset: 'prop_atelier_key', desc: ['Heavy 1922 Cairo Antiquities Museum brass key retrieved from the Falcon-headed Qebehsenuef canopic jar. Unlock the wrought-iron grille!', '从西方隼首卡诺匹斯罐取出的 1922 开罗博物馆黄铜密室钥匙，开启锻铁拱门！'] },
    // Room 44 (4)
    gnomonRod:          { name: ['Bronze Gnomon Rod', '青铜日晷立表针'], ico: '📍', propAsset: 'prop_gnomon_rod', desc: ['Tapered Nabataean bronze sundial gnomon rod found among the desert amphorae. Seat upright inside the sandstone equinox dial socket!', '陶罐龛中拾得的纳巴泰青铜日晷立表针，竖直插入砂岩日晷底座校准太阳高度环！'] },
    waxPlug:            { name: ['Desert Beeswax', '荒漠密封蜂蜡块'], ico: '🕯️', propAsset: 'prop_beeswax', desc: ['Dense aromatic amber Nabataean beeswax cake from the amphorae niche. Waterproof the Porous Terracotta Sluice Plug before sealing Gate C!', '陶罐旁的荒漠蜂蜡块，涂抹在素烧陶质水闸塞外缘形成防水密封层！'] },
    sluicePlug:         { name: ['Terracotta Plug', '素烧陶质水闸塞'], ico: '🧱', propAsset: 'prop_terracotta_plug', desc: ['Porous unglazed terracotta drain plug retrieved from the aligned equinox dial niche. Tap 🔍 and rub with Desert Beeswax to waterproof!', '校准 83°/60°/37° 日晷后取出的素烧陶塞。点 🔍 涂抹「荒漠密封蜂蜡块」防渗漏！'] },
    sealedSluicePlug:   { name: ['Wax-Sealed Plug', '涂蜡防水陶闸塞'], ico: '🟤', propAsset: 'prop_sealed_plug', desc: ['Watertight beeswax-coated terracotta sluice plug. Wedge into the cracked Gate C overflow drain before balancing the 72 L aqueduct cascade!', '裹满蜂蜡的防水陶质水闸塞，塞紧 C 闸裂口后配平 72 升三级水渠蓄水池！'] },
    // Room 45 (4)
    silkCord:           { name: ['Braided Silk Cord', '编织真丝书签绳'], ico: '🧵', propAsset: 'prop_silk_cord', desc: ['Crimson-and-gold Granadan braided silk bookmark cord from the Nasrid lectern. Knot onto the Eyeleted Brass Channel Pin!', '纳斯里德经架上的红金真丝书签绳，系牢在「带孔黄铜水渠钩针」尾孔制成配重钓钩！'] },
    channelPin:         { name: ['Brass Channel Pin', '带孔黄铜水渠钩针'], ico: '🪝', propAsset: 'prop_channel_pin', desc: ['Heavy eyeleted brass hydraulic pin unlatched inside the stucco alcove (06·12·17). Tap 🔍 and knot the Braided Silk Bookmark Cord!', '解开 2×3 瓷砖晶格计数（06·12·17）从灰泥暗龛取出的黄铜钩针。点 🔍 系上真丝书签绳！'] },
    weightedGrapple:    { name: ['Weighted Silk Hook', '配重丝绳水渠钓钩'], ico: '⚓', propAsset: 'prop_silk_grapple', desc: ['Weighted brass grapple knotted to Granadan silk cord. Lower through the marble fountain drain lattice to snag the floating key-capsule!', '丝绳系牢的配重水渠钓钩，放水冲下铜囊后探入大理石排水格栅钩起钥匙囊！'] },
    nasridKey:          { name: ['Gilded Nasrid Key', '鎏金纳斯里德钥匙'], ico: '🗝️', propAsset: 'prop_faberge_key', desc: ['Ornate gilded Alhambra palace key unscrewed from the retrieved bronze water-capsule. Unlock the inlaid cedar garden portal!', '从大理石水渠钓起并拧开防水铜囊取得的鎏金宫殿钥匙，开启雪松镶骨花园门！'] },
    // Room 46 (4)
    bronzePinShank:     { name: ['Bronze Pin Shank', '铸铜石门销柱'], ico: '🗡️', propAsset: 'prop_pin_shank', desc: ['Tapered Inca cast-bronze lock pin shank from the 181 basalt altar chest. Tap 🔍 and wedge-lock the Carved Puma Ring-Head onto its tang!', '解开 181 玄武岩石匣取出的铸铜石门销柱。点 🔍 套锁「美洲狮雕花青铜销环」！'] },
    sunMirror:          { name: ['Inca Gold Mirror', '印加黄金太阳镜'], ico: '🪞', propAsset: 'prop_sun_mirror', desc: ['Hammered specular Inca gold sun-mirror from the basalt chest. Seat inside the trapezoidal solstice window sill cradle!', '玄武岩石匣里的锤纹印加黄金太阳镜，放入梯形至日观测窗青铜镜座折射朝阳！'] },
    pumaRingHead:       { name: ['Puma Ring-Head', '美洲狮青铜销环'], ico: '🦁', propAsset: 'prop_puma_ring', desc: ['Carved Andean puma bronze grip ring released by converging triple solstice beams (066°/090°/114°). Combine with Cast-Bronze Pin Shank!', '校准 066°/090°/114° 太阳方位角后从岩龛取出的美洲狮销环，与铸铜销柱组装成门栓销！'] },
    incaBronzePin:      { name: ['Inca Bronze Pin', '印加青铜门栓销'], ico: '🔑', propAsset: 'prop_inca_pin', desc: ['Assembled puma-ringed Inca cast-bronze release pin. Insert into the trapezoidal granite gate mortise eye and slide downward!', '拼装完成的印加青铜门栓销，插入多边形花岗岩石门暗眼向下拨脱配重石开门！'] },
    // Room 47 (4)
    vernierLoupe:       { name: ['Vernier Scale Loupe', '游标刻度放大镜'], ico: '🔍', propAsset: 'prop_vernier_loupe', desc: ['Precision USGS optical vernier hairline loupe from the console. Use on the smoked seismograph drum first, then clamp onto Brass Drafting Dividers!', '控制台上的 USGS 精密游标放大镜：先置于滚筒地震仪读数，再与黄铜分规组合测距！'] },
    brassDividers:      { name: ['Brass Dividers', '黄铜绘图分规'], ico: '📐', propAsset: 'prop_brass_caliper', desc: ['Twin-leg USGS brass drafting dividers unlocked from the 4379 steel chart cabinet. Tap 🔍 and clamp on the Vernier Scale Loupe!', '解开 4379 钢制图纸柜取出的黄铜绘图分规。点 🔍 装夹「游标刻度放大镜」校准距离刻度！'] },
    calibratedDividers: { name: ['Calibrated Dividers', '游标三角分规'], ico: '🧭', propAsset: 'prop_cal_dividers', desc: ['Vernier-calibrated triangulation dividers ready to strike 3 station range arcs on the backlit Alaska fault map and pin epicenter (7,6)!', '校准完成的游标三角分规，在背光断层图上以三台站半径交会定位唯一震中 (7,6)！'] },
    bunkerKey:          { name: ['Seismic Post Key', '监听哨钢门钥匙'], ico: '🗝️', propAsset: 'prop_bunker_key', desc: ['Heavy olive-drab steel bulkhead deadbolt key retrieved from the relay recess behind the swung-open fault map.', '定位震中弹开断层图后从应急继电器暗格取出的监听哨重型钢门钥匙。'] },
    // Room 48 (4)
    patchCable:         { name: ['Stecker Patch Cable', '编织插线板跳线'], ico: '🔌', propAsset: 'prop_patch_cable', desc: ['Twin-plug braided Bletchley Park steckerbrett patch cord from the cipher desk. Link the deduced missing Enigma plugboard letter pair!', '破译桌上的布莱切利园编织插线板跳线，接入由明文线索 WAVE 推算出的唯一缺失字母对！'] },
    hutKeyShaft:        { name: ['Milled Key Shaft', '精铣黄铜钥匙杆'], ico: '🗝️', propAsset: 'prop_key_blade', desc: ['Precision milled brass mortise shaft ejected from the energized plugboard tray. Tap 🔍 and screw on the Bakelite Key Grip Bow!', '插通 Q↔V 后从插线板铜屉弹出的精铣黄铜钥匙杆。点 🔍 旋合「电木钥匙握柄」！'] },
    hutKeyBow:          { name: ['Bakelite Key Bow', '电木钥匙握柄'], ico: '🏷️', propAsset: 'prop_key_bow', desc: ['Dark-brown threaded bakelite mortise key grip unlocked from the NOVA 4-wheel cipher box. Combine with Milled Brass Key Shaft!', '拨出 NOVA 开启深棕电木密码盒取出的电木钥匙握柄，与精铣黄铜钥匙杆旋合成总钥匙！'] },
    hutMasterKey:       { name: ['Hut Six Master Key', '六号木屋总钥匙'], ico: '🔑', propAsset: 'prop_cellar_key', desc: ['Assembled 1943 Bletchley Park Hut Six blackout exit master key. Insert into the timber door mortise lock and turn to escape!', '组装完成的 1943 布莱切利园六号木屋总钥匙，插入灯火管制木门锁芯旋开通关！'] }
  };

  const ROOM_IMAGES = {
    39: ['r39_room_main', 'r39_room_steamy', 'r39_basin_idle', 'r39_zellige_idle', 'r39_zellige_open', 'r39_brazier_idle', 'r39_mirror_fog', 'r39_door_closed', 'r39_door_open'],
    40: ['r40_room_main', 'r40_room_changed', 'r40_shelves_idle', 'r40_burner_closed', 'r40_burner_open', 'r40_scale_idle', 'r40_scale_balanced', 'r40_door_closed', 'r40_door_open'],
    41: ['r41_room_main', 'r41_room_changed', 'r41_chest_idle', 'r41_makie_idle', 'r41_makie_dusted', 'r41_muro_closed', 'r41_muro_open', 'r41_door_closed', 'r41_door_open'],
    42: ['r42_room_main', 'r42_room_changed', 'r42_altar_idle', 'r42_wheels_idle', 'r42_wheels_open', 'r42_bowls_idle', 'r42_bowls_open', 'r42_door_closed', 'r42_door_open'],
    43: ['r43_room_main', 'r43_room_backlit', 'r43_desk_idle', 'r43_lighttable_idle', 'r43_lighttable_lit', 'r43_nilometer_idle', 'r43_jars_idle', 'r43_door_closed', 'r43_door_open'],
    44: ['r44_room_main', 'r44_room_flowing', 'r44_amphorae_idle', 'r44_sundial_idle', 'r44_sundial_aligned', 'r44_cistern_dry', 'r44_cistern_flowing', 'r44_door_closed', 'r44_door_open'],
    45: ['r45_room_main', 'r45_room_flowing', 'r45_lectern_idle', 'r45_dado_idle', 'r45_alcove_open', 'r45_fountain_dry', 'r45_fountain_flowing', 'r45_door_closed', 'r45_door_open'],
    46: ['r46_room_main', 'r46_room_illuminated', 'r46_quipu_idle', 'r46_chest_closed', 'r46_chest_open', 'r46_window_idle', 'r46_intihuatana_idle', 'r46_door_closed', 'r46_door_open'],
    47: ['r47_room_main', 'r47_room_map_open', 'r47_console_idle', 'r47_drum_idle', 'r47_cabinet_closed', 'r47_cabinet_open', 'r47_map_idle', 'r47_door_closed', 'r47_door_open'],
    48: ['r48_room_main', 'r48_room_live', 'r48_desk_idle', 'r48_plugboard_idle', 'r48_rotor_idle', 'r48_bakelite_closed', 'r48_bakelite_open', 'r48_door_closed', 'r48_door_open']
  };

  function initState(state) {
    state.r39Sectors = [0, 0, 0, 0];
    state.r39DoorDials = [5, 5, 5, 5];
    state.r40SpiceSeq = [];
    state.r40Weights = [false, false, false, false, false, false];
    state.r41Angles = [0, 0, 0];
    state.r41Charcoal = 0;
    state.r41WaterTrays = 0;
    state.r42Wheels = [false, true, false, false, true];
    state.r42BowlSeq = [];
    state.r43Shards = [0, 90, 180, 270];
    state.r43Nilometer = [0, 0, 0];
    state.r44SunRings = [60, 60, 60];
    state.r44Weirs = [1, 1, 1];
    state.r45GridCounts = [0, 0, 0];
    state.r45AbjadDials = [40, 60, 80, 90];
    state.r46Azimuths = [90, 90, 90];
    state.r47GridX = 5;
    state.r47GridY = 5;
    state.r48PlugPair = [];
    state.r48RotorPos = 5;
    state.r48BakeliteLetters = [0, 0, 0, 0];
  }

  function intro(roomId, L) {
    const map = {
      39: L('The Zellige Courtyard Hammam — complete the 8-fold Fez Khatam rosette, steam the vault to fog the arch mirror, and invert the reflected star polygons on the cedar door.', '摩洛哥马赛克庭院浴室——补全非斯八重泽利吉星形花盘、浇石生雾令银镜显出防雾星纹，并将左右镜像反转拨开雕花雪松门。'),
      40: L('The Ottoman Spice Vault — cross-reference four copper spice urns by color and aroma, convert 1.15 Oka to 460 dirhems without greedy traps, and assemble the Ottoman screw-key.', '伊斯坦布尔大巴扎香料密窖——按色泽与香气顺序投料开启熏香炉、将 1.15 奥卡换算为 460 迪拉姆无贪心陷阱配平天平，并拼装螺旋锁钥匙。'),
      41: L('The Kyoto Urushi Studio — craft a gold-loaded maki-e funzutsu, register three katazome stencils to expose the curing target, and solve the coupled muro temperature-humidity latch.', '京都漆艺金莳绘工坊——装填金粉制成莳绘粉筒、校准松浪鹤三层型纸撒金显方，联立解出荫室炭火与水盘的耦合温湿度平衡。'),
      42: L('The Himalayan Mantra Archive — invert the 5-wheel cyclic GF(2) prayer chain to open all lotuses, assemble the suede mallet, and strike pure just-intonation singing-bowl ratios.', '喜马拉雅转经筒藏经阁——破解五筒闭环铜链的 GF(2) 翻转矩阵令五莲齐绽、拼装鹿皮木槌，并按纯律泛音比值依次敲响铜颂钵。'),
      43: L('The Cairo Papyrus Chamber — gum-size and align the torn cartouche under backlighting, subtract Royal Cubits in base-7/base-4 on the Nilometer, and unseal the Falcon canopic jar.', '开罗莎草纸修复密室——涂胶拼合透光王名圈显出背面诏令、以古埃及七进制/四进制借位解出尼罗河涨水尺，印启西方隼首神罐。'),
      44: L('The Nabataean Sandstone Niche — compute Petra solstice altitudes at 30° N latitude, beeswax-seal the terracotta drain plug, and balance the branching 72-liter sandstone cistern cascade.', '佩特拉纳巴泰砂岩密龛——由北纬 30° 与黄赤交角 23° 推算三节气正午日高、蜂蜡密封陶塞，并配平 72 升三级分流砂岩水渠。'),
      45: L('The Nasrid Geometric Study — count shared vertices and edges on the 2×3 alicatado lattice, decode classical Arabic Abjad chronograms for the marble rill, and hook the floating key-capsule.', '阿尔罕布拉纳斯里德几何书斋——用容斥晶格统计 2×3 瓷砖共享顶点与边数、破译四词阿拉伯阿布贾德数值引水冲囊，丝绳钓取鎏金钥匙。'),
      46: L('The Intihuatana Observatory — decode the positional base-10 alpaca quipu to deduce the torn indigo cord, bounce dawn light off the gold sun-mirror, and converge the triple solstice azimuths.', '安第斯太阳石天文台——破译印加十进制奇普结绳反推残缺靛蓝绳数、以黄金太阳镜引光入台，校准三节气日出方位角汇光启龛。'),
      47: L('The Tremor Listening Post — read baseline-drifted seismograph peaks through the vernier loupe, clamp the calibrated dividers, and triangulate P/S crustal wave lags to epicenter (7,6).', '1960年代地震监听哨——以游标放大镜扣除基线漂移读出频段峰值、组合游标三角分规，借三台站 P/S 波时差三圆交会定位震中 (7,6)。'),
      48: L('Hut Six Cipher Room — deduce the unique missing Steckerbrett plug pair from the WAVE crib, step the reciprocal 3-rotor machine to decrypt NOVA, and assemble the Hut Six master key.', '密码破译六号木屋——由明文线索 WAVE 反推恩尼格玛插线板唯一缺失字母对、步进三转子互反机破译密文 NOVA，组装总钥匙逃脱。')
    };
    return map[roomId] || '';
  }

  function currentPhoto(state, has) {
    const r = state.room, v = state.view;
    if (r === 39) {
      if (v === 'room') return has('r39_steamed') ? 'img/r39_room_steamy.jpg' : 'img/r39_room_main.jpg';
      if (v === 'basin') return 'img/r39_basin_idle.jpg';
      if (v === 'zellige') return has('r39_zellige_solved') ? 'img/r39_zellige_open.jpg' : 'img/r39_zellige_idle.jpg';
      if (v === 'brazier') return 'img/r39_brazier_idle.jpg';
      if (v === 'mirror') return 'img/r39_mirror_fog.jpg';
      if (v === 'door') return has('r39_door_open') ? 'img/r39_door_open.jpg' : 'img/r39_door_closed.jpg';
    }
    if (r === 40) {
      if (v === 'room') return has('r40_scale_solved') ? 'img/r40_room_changed.jpg' : 'img/r40_room_main.jpg';
      if (v === 'shelves') return 'img/r40_shelves_idle.jpg';
      if (v === 'burner') return has('r40_spice_solved') ? 'img/r40_burner_open.jpg' : 'img/r40_burner_closed.jpg';
      if (v === 'scale') return has('r40_scale_solved') ? 'img/r40_scale_balanced.jpg' : 'img/r40_scale_idle.jpg';
      if (v === 'door') return has('r40_door_open') ? 'img/r40_door_open.jpg' : 'img/r40_door_closed.jpg';
    }
    if (r === 41) {
      if (v === 'room') return has('r41_muro_solved') ? 'img/r41_room_changed.jpg' : 'img/r41_room_main.jpg';
      if (v === 'chest') return 'img/r41_chest_idle.jpg';
      if (v === 'makie') return has('r41_makie_dusted') ? 'img/r41_makie_dusted.jpg' : 'img/r41_makie_idle.jpg';
      if (v === 'muro') return has('r41_muro_solved') ? 'img/r41_muro_open.jpg' : 'img/r41_muro_closed.jpg';
      if (v === 'door') return has('r41_door_open') ? 'img/r41_door_open.jpg' : 'img/r41_door_closed.jpg';
    }
    if (r === 42) {
      if (v === 'room') return has('r42_wheels_solved') ? 'img/r42_room_changed.jpg' : 'img/r42_room_main.jpg';
      if (v === 'altar') return 'img/r42_altar_idle.jpg';
      if (v === 'wheels') return has('r42_wheels_solved') ? 'img/r42_wheels_open.jpg' : 'img/r42_wheels_idle.jpg';
      if (v === 'bowls') return has('r42_bowls_solved') ? 'img/r42_bowls_open.jpg' : 'img/r42_bowls_idle.jpg';
      if (v === 'door') return has('r42_door_open') ? 'img/r42_door_open.jpg' : 'img/r42_door_closed.jpg';
    }
    if (r === 43) {
      if (v === 'room') return has('r43_lighttable_lit') ? 'img/r43_room_backlit.jpg' : 'img/r43_room_main.jpg';
      if (v === 'desk') return 'img/r43_desk_idle.jpg';
      if (v === 'lighttable') return has('r43_lighttable_lit') ? 'img/r43_lighttable_lit.jpg' : 'img/r43_lighttable_idle.jpg';
      if (v === 'nilometer') return 'img/r43_nilometer_idle.jpg';
      if (v === 'jars') return 'img/r43_jars_idle.jpg';
      if (v === 'door') return has('r43_door_open') ? 'img/r43_door_open.jpg' : 'img/r43_door_closed.jpg';
    }
    if (r === 44) {
      if (v === 'room') return has('r44_cistern_solved') ? 'img/r44_room_flowing.jpg' : 'img/r44_room_main.jpg';
      if (v === 'amphorae') return 'img/r44_amphorae_idle.jpg';
      if (v === 'sundial') return has('r44_sundial_solved') ? 'img/r44_sundial_aligned.jpg' : 'img/r44_sundial_idle.jpg';
      if (v === 'cistern') return has('r44_cistern_solved') ? 'img/r44_cistern_flowing.jpg' : 'img/r44_cistern_dry.jpg';
      if (v === 'door') return has('r44_door_open') ? 'img/r44_door_open.jpg' : 'img/r44_door_closed.jpg';
    }
    if (r === 45) {
      if (v === 'room') return has('r45_fountain_flowing') ? 'img/r45_room_flowing.jpg' : 'img/r45_room_main.jpg';
      if (v === 'lectern') return 'img/r45_lectern_idle.jpg';
      if (v === 'dado') return has('r45_grid_solved') ? 'img/r45_alcove_open.jpg' : 'img/r45_dado_idle.jpg';
      if (v === 'fountain') return has('r45_fountain_flowing') ? 'img/r45_fountain_flowing.jpg' : 'img/r45_fountain_dry.jpg';
      if (v === 'door') return has('r45_door_open') ? 'img/r45_door_open.jpg' : 'img/r45_door_closed.jpg';
    }
    if (r === 46) {
      if (v === 'room') return has('r46_intihuatana_solved') ? 'img/r46_room_illuminated.jpg' : 'img/r46_room_main.jpg';
      if (v === 'quipu') return 'img/r46_quipu_idle.jpg';
      if (v === 'chest') return has('r46_chest_open') ? 'img/r46_chest_open.jpg' : 'img/r46_chest_closed.jpg';
      if (v === 'window') return 'img/r46_window_idle.jpg';
      if (v === 'intihuatana') return 'img/r46_intihuatana_idle.jpg';
      if (v === 'door') return has('r46_door_open') ? 'img/r46_door_open.jpg' : 'img/r46_door_closed.jpg';
    }
    if (r === 47) {
      if (v === 'room') return has('r47_map_solved') ? 'img/r47_room_map_open.jpg' : 'img/r47_room_main.jpg';
      if (v === 'console') return 'img/r47_console_idle.jpg';
      if (v === 'drum') return 'img/r47_drum_idle.jpg';
      if (v === 'cabinet') return has('r47_cabinet_open') ? 'img/r47_cabinet_open.jpg' : 'img/r47_cabinet_closed.jpg';
      if (v === 'map') return 'img/r47_map_idle.jpg';
      if (v === 'door') return has('r47_door_open') ? 'img/r47_door_open.jpg' : 'img/r47_door_closed.jpg';
    }
    if (r === 48) {
      if (v === 'room') return has('r48_plugboard_solved') ? 'img/r48_room_live.jpg' : 'img/r48_room_main.jpg';
      if (v === 'desk') return 'img/r48_desk_idle.jpg';
      if (v === 'plugboard') return 'img/r48_plugboard_idle.jpg';
      if (v === 'rotor') return 'img/r48_rotor_idle.jpg';
      if (v === 'bakelite') return has('r48_bakelite_open') ? 'img/r48_bakelite_open.jpg' : 'img/r48_bakelite_closed.jpg';
      if (v === 'door') return has('r48_door_open') ? 'img/r48_door_open.jpg' : 'img/r48_door_closed.jpg';
    }
    return null;
  }

  function currentSceneProps(state, has) {
    const r = state.room, v = state.view, p = [];
    if (r === 39) {
      if (v === 'basin') {
        if (!has('r39_basin_tiles_taken')) p.push({ id:'r39_btiles', asset:'prop_zellige_tiles', x:14, y:79, w:17, h:19, rot:-12 });
        if (!has('r39_dipper_taken')) p.push({ id:'r39_dipper', asset:'prop_bronze_dipper', x:86, y:79, w:17, h:19, rot:18 });
      }
      if (v === 'brazier') {
        if (!has('r39_missing_tile_taken')) p.push({ id:'r39_ktile', asset:'prop_kite_tile', x:78, y:78, w:15, h:17, rot:14 });
        if (has('r39_ewer_poised') && !has('r39_steamed')) p.push({ id:'r39_ewer_in', asset:'prop_steaming_ewer', x:30, y:38, w:18, h:22, rot:-12, inserted:true, turnDeg:-38 });
      }
      if (v === 'zellige' && has('r39_zellige_solved') && !has('r39_ewer_taken')) {
        p.push({ id:'r39_cewer', asset:'prop_copper_ewer', x:50, y:56, w:16, h:22, rot:0 });
      }
    }
    if (r === 40) {
      if (v === 'shelves' && !has('r40_bit_taken')) p.push({ id:'r40_kbit', asset:'prop_key_blade', x:68, y:79, w:14, h:17, rot:-18 });
      if (v === 'burner' && has('r40_spice_solved')) {
        if (!has('r40_w145_taken')) p.push({ id:'r40_w145', asset:'prop_brass_weight', x:35, y:69, w:13, h:16, rot:0 });
        if (!has('r40_bowl_taken')) p.push({ id:'r40_rbowl', asset:'prop_spice_bowl', x:65, y:69, w:16, h:17, rot:0 });
      }
      if (v === 'scale') {
        if (has('r40_bowl_in') && !has('r40_scale_solved')) p.push({ id:'r40_bowl_on', asset:'prop_spice_bowl', x:36, y:63, w:14, h:16, rot:0, inserted:true });
        if (has('r40_w145_in') && !has('r40_scale_solved')) p.push({ id:'r40_w145_on', asset:'prop_brass_weight', x:64, y:63, w:11, h:15, rot:0, inserted:true });
        if (has('r40_scale_solved') && !has('r40_barrel_taken')) p.push({ id:'r40_barrel', asset:'prop_screw_barrel', x:50, y:86, w:14, h:16, rot:24 });
      }
      if (v === 'door' && has('r40_door_key_in') && !has('r40_door_open')) {
        p.push({ id:'r40_dkey_in', asset:'prop_ottoman_key', x:42, y:58.5, w:12, h:17, rot:0, inserted:true, turnDeg:-120 });
      }
    }
    if (r === 41) {
      if (v === 'chest') {
        if (!has('r41_bamboo_taken')) p.push({ id:'r41_btube', asset:'prop_bamboo_tube', x:25, y:70, w:16, h:19, rot:-18 });
        if (!has('r41_gold_taken')) p.push({ id:'r41_gpow', asset:'prop_gold_powder', x:74, y:69, w:16, h:18, rot:10 });
      }
      if (v === 'makie' && has('r41_funzutsu_poised') && !has('r41_makie_dusted')) {
        p.push({ id:'r41_fun_in', asset:'prop_funzutsu', x:49, y:46, w:17, h:20, rot:-20, inserted:true, turnDeg:-36 });
      }
      if (v === 'muro' && has('r41_muro_solved') && !has('r41_peg_taken')) {
        p.push({ id:'r41_lpeg', asset:'prop_lacquer_peg', x:50, y:65, w:14, h:17, rot:18 });
      }
      if (v === 'door' && has('r41_peg_in') && !has('r41_door_open')) {
        p.push({ id:'r41_peg_in', asset:'prop_lacquer_peg', x:50.9, y:54.1, w:11, h:17, rot:0, inserted:true, turnDeg:-45 });
      }
    }
    if (r === 42) {
      if (v === 'altar') {
        if (!has('r42_scroll_taken')) p.push({ id:'r42_scroll', asset:'prop_yak_scroll', x:24, y:61, w:17, h:18, rot:-12 });
        if (!has('r42_suede_taken')) p.push({ id:'r42_suede', asset:'prop_mallet_head', x:77, y:75, w:15, h:17, rot:16 });
      }
      if (v === 'wheels' && has('r42_wheels_solved') && !has('r42_shaft_taken')) {
        p.push({ id:'r42_shaft', asset:'prop_mallet_shaft', x:50, y:83.5, w:16, h:16, rot:14 });
      }
      if (v === 'bowls') {
        if (has('r42_mallet_poised') && !has('r42_bowls_solved')) p.push({ id:'r42_mallet_in', asset:'prop_singing_mallet', x:20, y:38, w:18, h:20, rot:-22, inserted:true, turnDeg:34 });
        if (has('r42_bowls_solved') && !has('r42_dorje_taken')) p.push({ id:'r42_dorje', asset:'prop_dorje_key', x:50, y:80.5, w:15, h:17, rot:18 });
      }
      if (v === 'door' && has('r42_door_key_in') && !has('r42_door_open')) {
        p.push({ id:'r42_dkey_in', asset:'prop_dorje_key', x:50, y:52.7, w:13, h:17, rot:0, inserted:true, turnDeg:90 });
      }
    }
    if (r === 43) {
      if (v === 'desk') {
        if (!has('r43_shard4_taken')) p.push({ id:'r43_sh4', asset:'prop_papyrus_shard', x:28, y:77, w:17, h:18, rot:-10 });
        if (!has('r43_brush_taken')) p.push({ id:'r43_sbrush', asset:'prop_sizing_brush', x:70, y:64, w:16, h:19, rot:22 });
      }
      if (v === 'nilometer' && has('r43_nilometer_solved') && !has('r43_scarab_taken')) {
        p.push({ id:'r43_scarab', asset:'prop_scarab_stamp', x:76, y:75, w:14, h:16, rot:12 });
      }
      if (v === 'jars') {
        if (has('r43_stamp_in') && !has('r43_jar_open')) p.push({ id:'r43_stamp_in', asset:'prop_scarab_stamp', x:84, y:40.5, w:11, h:14, rot:0, inserted:true, turnDeg:90 });
        if (has('r43_jar_open') && !has('r43_key_taken')) p.push({ id:'r43_mkey', asset:'prop_atelier_key', x:83, y:86, w:13, h:16, rot:64 });
      }
      if (v === 'door' && has('r43_door_key_in') && !has('r43_door_open')) {
        p.push({ id:'r43_dkey_in', asset:'prop_atelier_key', x:44.7, y:63.3, w:11, h:16, rot:0, inserted:true, turnDeg:90 });
      }
    }
    if (r === 44) {
      if (v === 'amphorae') {
        if (!has('r44_rod_taken')) p.push({ id:'r44_grod', asset:'prop_gnomon_rod', x:34, y:76, w:15, h:19, rot:-22 });
        if (!has('r44_wax_taken')) p.push({ id:'r44_bwax', asset:'prop_beeswax', x:66.5, y:76, w:15, h:17, rot:12 });
      }
      if (v === 'sundial') {
        if (has('r44_rod_in') && !has('r44_sundial_solved')) p.push({ id:'r44_rod_in', asset:'prop_gnomon_rod', x:50.5, y:45, w:13, h:20, rot:0, inserted:true, turnDeg:28 });
        if (has('r44_sundial_solved') && !has('r44_plug_taken')) p.push({ id:'r44_tplug', asset:'prop_terracotta_plug', x:82, y:68, w:14, h:17, rot:14 });
      }
      if (v === 'cistern' && has('r44_plug_in') && !has('r44_cistern_solved')) {
        p.push({ id:'r44_plug_in', asset:'prop_sealed_plug', x:80, y:72, w:14, h:18, rot:12, inserted:true, turnDeg:45 });
      }
    }
    if (r === 45) {
      if (v === 'lectern' && !has('r45_cord_taken')) p.push({ id:'r45_scord', asset:'prop_silk_cord', x:80, y:74, w:16, h:18, rot:-16 });
      if (v === 'dado' && has('r45_grid_solved') && !has('r45_pin_taken')) p.push({ id:'r45_cpin', asset:'prop_channel_pin', x:72, y:60, w:13, h:16, rot:24 });
      if (v === 'fountain') {
        if (has('r45_grapple_in') && !has('r45_capsule_opened')) p.push({ id:'r45_grapple_in', asset:'prop_silk_grapple', x:50, y:58, w:16, h:20, rot:-10, inserted:true, turnDeg:28 });
        if (has('r45_capsule_opened') && !has('r45_key_taken')) p.push({ id:'r45_nkey', asset:'prop_faberge_key', x:50, y:59, w:13, h:17, rot:62 });
      }
      if (v === 'door' && has('r45_door_key_in') && !has('r45_door_open')) {
        p.push({ id:'r45_dkey_in', asset:'prop_faberge_key', x:48.4, y:56.4, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
      }
    }
    if (r === 46) {
      if (v === 'chest' && has('r46_chest_open')) {
        if (!has('r46_shank_taken')) p.push({ id:'r46_bshank', asset:'prop_pin_shank', x:38.5, y:35, w:14, h:15, rot:-22 });
        if (!has('r46_mirror_taken')) p.push({ id:'r46_smirror', asset:'prop_sun_mirror', x:61.5, y:35, w:15, h:15, rot:12 });
      }
      if (v === 'window' && has('r46_mirror_seated') && !has('r46_mirror_in')) {
        p.push({ id:'r46_mirror_in_prop', asset:'prop_sun_mirror', x:50, y:76.5, w:18, h:17, rot:-12, inserted:true, turnDeg:34 });
      }
      if (v === 'intihuatana' && has('r46_intihuatana_solved') && !has('r46_puma_taken')) {
        p.push({ id:'r46_puma', asset:'prop_puma_ring', x:72, y:75, w:14, h:16, rot:14 });
      }
      if (v === 'door' && has('r46_pin_in') && !has('r46_door_open')) {
        p.push({ id:'r46_pin_in_prop', asset:'prop_inca_pin', x:50, y:56.7, w:12, h:18, rot:0, inserted:true, turnDeg:45 });
      }
    }
    if (r === 47) {
      if (v === 'console' && !has('r47_loupe_taken')) p.push({ id:'r47_vloupe', asset:'prop_vernier_loupe', x:66, y:70, w:16, h:19, rot:-14 });
      if (v === 'drum' && has('r47_loupe_poised') && !has('r47_drum_read')) {
        p.push({ id:'r47_loupe_in', asset:'prop_vernier_loupe', x:45.5, y:54, w:16, h:18, rot:0, inserted:true, turnDeg:32 });
      }
      if (v === 'cabinet' && has('r47_cabinet_open') && !has('r47_dividers_taken')) {
        p.push({ id:'r47_bdiv', asset:'prop_brass_caliper', x:50, y:76, w:16, h:19, rot:-18 });
      }
      if (v === 'map') {
        if (has('r47_dividers_in') && !has('r47_map_solved')) p.push({ id:'r47_div_in', asset:'prop_cal_dividers', x:24, y:83, w:15, h:16, rot:-12, inserted:true, turnDeg:26 });
        if (has('r47_map_solved') && !has('r47_key_taken')) p.push({ id:'r47_bkey', asset:'prop_bunker_key', x:76, y:83, w:13, h:16, rot:72 });
      }
      if (v === 'door' && has('r47_door_key_in') && !has('r47_door_open')) {
        p.push({ id:'r47_dkey_in', asset:'prop_bunker_key', x:40.8, y:70.0, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
      }
    }
    if (r === 48) {
      if (v === 'desk' && !has('r48_cable_taken')) p.push({ id:'r48_pcable', asset:'prop_patch_cable', x:75, y:70, w:17, h:19, rot:-14 });
      if (v === 'plugboard') {
        if (has('r48_cable_ready') && !has('r48_plugboard_solved')) p.push({ id:'r48_cable_in', asset:'prop_patch_cable', x:26, y:86, w:16, h:16, rot:0, inserted:true, turnDeg:24 });
        if (has('r48_plugboard_solved') && !has('r48_shaft_taken')) p.push({ id:'r48_kshaft', asset:'prop_key_blade', x:74, y:86, w:14, h:16, rot:68 });
      }
      if (v === 'bakelite' && has('r48_bakelite_open') && !has('r48_bow_taken')) {
        p.push({ id:'r48_kbow', asset:'prop_key_bow', x:50, y:41, w:14, h:15, rot:16 });
      }
      if (v === 'door' && has('r48_door_key_in') && !has('r48_door_open')) {
        p.push({ id:'r48_dkey_in', asset:'prop_cellar_key', x:33.3, y:72.1, w:10, h:16, rot:0, inserted:true, turnDeg:90 });
      }
    }
    return p;
  }

  function renderHits(state, has, h) {
    const r = state.room, v = state.view;
    if (r === 39) {
      if (v === 'room') return [h('zoom:basin',3,56,20,31), h('zoom:zellige',26,28,15,50), h('zoom:brazier',44,57,12,27), h('zoom:mirror',59,28,13,47), h('zoom:door',78,31,16,48)].join('');
      if (v === 'basin') return (!has('r39_basin_tiles_taken') ? h('r39_takeBasinTiles',2,64,25,30,'grab') : '') + h('r39_readBasinNote',36,8,28,26,'action') + (!has('r39_dipper_taken') ? h('r39_takeDipper',73,64,25,30,'grab') : '');
      if (v === 'zellige') {
        if (has('r39_zellige_solved') && !has('r39_ewer_taken')) return h('r39_takeEwer',36,24,28,54,'grab');
        let o = '';
        if (!has('r39_tiles_placed')) o += h('r39_placeTiles',14,14,48,72,'action') + h('r39_openZellige',64,14,28,44,'action');
        else o += h('r39_openZellige',16,12,68,76,'action');
        return o;
      }
      if (v === 'brazier') {
        let o = '';
        if (!has('r39_ewer_poised') && !has('r39_steamed')) o += h('r39_pourEwer',9,24,42,62,'action');
        else if (has('r39_ewer_poised') && !has('r39_steamed')) o += h('r39_steamBrazier',9,24,42,62,'action');
        else o += h('r39_readBrazierSteam',9,24,42,62,'action');
        if (!has('r39_missing_tile_taken')) o += h('r39_takeMissingTile',64,62,28,28,'grab');
        return o;
      }
      if (v === 'mirror') return h('r39_openMirror',26,11,48,86,'action');
      if (v === 'door') {
        if (has('r39_door_open')) return h('finishEscape',35,12,30,79,'action');
        if (!has('r39_door_unpinned')) return h('r39_openDoorLock',34,14,32,76,'action');
        return h('r39_slideCedarBar',34,14,32,76,'action');
      }
    }
    if (r === 40) {
      if (v === 'room') return [h('zoom:shelves',1,21,27,77), h('zoom:burner',29,40,21,54), h('zoom:scale',51,30,20,56), h('zoom:door',76,27,21,55)].join('');
      if (v === 'shelves') return h('r40_readLedger',8,18,46,68,'action') + (!has('r40_bit_taken') ? h('r40_takeKeyBit',56,64,36,24,'grab') : '');
      if (v === 'burner') {
        if (!has('r40_spice_solved')) return h('r40_openSpiceMatrix',28,12,44,48,'action');
        return h('r40_openSpiceMatrix',28,12,44,44,'action') + (!has('r40_w145_taken') ? h('r40_takeWeight145',20,62,28,24,'grab') : '') + (!has('r40_bowl_taken') ? h('r40_takeBowl',52,62,28,24,'grab') : '');
      }
      if (v === 'scale') {
        let o = '';
        if (!has('r40_scale_solved')) {
          if (!has('r40_bowl_in')) o += h('r40_seatBowl',25,52,22,24,'action');
          if (!has('r40_w145_in')) o += h('r40_seatWeight145',53,52,22,24,'action');
          o += h('r40_openScale',24,10,52,38,'action');
          if (has('r40_bowl_in') && has('r40_w145_in')) o = h('r40_openScale',24,10,52,72,'action');
        } else {
          o += h('r40_openScale',24,10,52,64,'action') + (!has('r40_barrel_taken') ? h('r40_takeBarrel',36,78,28,18,'grab') : '');
        }
        return o;
      }
      if (v === 'door') {
        if (!has('r40_door_key_in') && !has('r40_door_open')) return h('r40_insertKey',34,44,18,24,'action');
        if (has('r40_door_key_in') && !has('r40_door_open')) return h('r40_turnKey',34,44,18,24,'action');
        return h('finishEscape',30,10,40,80,'action');
      }
    }
    if (r === 41) {
      if (v === 'room') return [h('zoom:chest',7,6,18,82), h('zoom:makie',28,67,19,23), h('zoom:muro',53,33,17,43), h('zoom:door',78,7,21,91)].join('');
      if (v === 'chest') return (!has('r41_bamboo_taken') ? h('r41_takeBamboo',10,60,28,22,'grab') : '') + h('r41_readScroll',35,2,30,60,'action') + (!has('r41_gold_taken') ? h('r41_takeGold',62,60,28,22,'grab') : '');
      if (v === 'makie') {
        if (!has('r41_stencil_aligned')) return h('r41_openMakie',22,16,54,62,'action');
        if (!has('r41_funzutsu_poised') && !has('r41_makie_dusted')) return h('r41_poiseFunzutsu',22,16,54,62,'action');
        if (has('r41_funzutsu_poised') && !has('r41_makie_dusted')) return h('r41_liftStencils',22,16,54,62,'action');
        return h('r41_openMakie',22,16,54,62,'action');
      }
      if (v === 'muro') {
        if (!has('r41_muro_solved')) return h('r41_openMuro',30,12,40,80,'action');
        return h('r41_openMuro',30,12,40,42,'action') + (!has('r41_peg_taken') ? h('r41_takePeg',34,56,32,20,'grab') : '');
      }
      if (v === 'door') {
        if (!has('r41_peg_in') && !has('r41_door_open')) return h('r41_insertPeg',43,45,16,18,'action');
        if (has('r41_peg_in') && !has('r41_door_open')) return h('r41_liftPeg',43,45,16,18,'action');
        return h('finishEscape',27,13,46,79,'action');
      }
    }
    if (r === 42) {
      if (v === 'room') return [h('zoom:altar',2,28,22,51), h('zoom:wheels',27,40,23,45), h('zoom:bowls',54,58,20,27), h('zoom:door',75,23,21,53)].join('');
      if (v === 'altar') return (!has('r42_scroll_taken') ? h('r42_takeScroll',10,50,28,22,'grab') : '') + h('r42_unrollScroll',39,56,24,24,'action') + (!has('r42_suede_taken') ? h('r42_takeSuede',64,62,28,26,'grab') : '');
      if (v === 'wheels') return h('r42_openWheels',10,16,80,50,'action') + (has('r42_wheels_solved') && !has('r42_shaft_taken') ? h('r42_takeShaft',22,74,56,18,'grab') : '');
      if (v === 'bowls') {
        if (!has('r42_mallet_poised') && !has('r42_bowls_solved')) return h('r42_poiseMallet',4,18,92,34,'action');
        if (has('r42_mallet_poised') && !has('r42_bowls_solved')) return h('r42_openBowlsFromProp',4,18,92,34,'action');
        return h('r42_openBowls',4,18,92,34,'action') + (!has('r42_dorje_taken') ? h('r42_takeDorje',28,70,44,20,'grab') : '');
      }
      if (v === 'door') {
        if (!has('r42_door_key_in') && !has('r42_door_open')) return h('r42_insertKey',41,38,18,28,'action');
        if (has('r42_door_key_in') && !has('r42_door_open')) return h('r42_turnKey',41,38,18,28,'action');
        return h('finishEscape',34,18,32,68,'action');
      }
    }
    if (r === 43) {
      if (v === 'room') return [h('zoom:desk',4,57,19,26), h('zoom:lighttable',24,60,15,25), h('zoom:nilometer',44,35,12,46), h('zoom:jars',60,54,16,30), h('zoom:door',77,26,14,54)].join('');
      if (v === 'desk') return (!has('r43_shard4_taken') ? h('r43_takeShard4',12,60,32,32,'grab') : '') + h('r43_readDeskNote',34,14,28,30,'action') + (!has('r43_brush_taken') ? h('r43_takeBrush',54,48,34,32,'grab') : '');
      if (v === 'lighttable') {
        if (!has('r43_shard4_in')) return h('r43_placeShard4',14,14,48,74,'action') + h('r43_openLightTable',64,14,28,50,'action');
        return h('r43_openLightTable',16,14,68,74,'action');
      }
      if (v === 'nilometer') return h('r43_openNilometer',12,14,50,72,'action') + (has('r43_nilometer_solved') && !has('r43_scarab_taken') ? h('r43_takeScarab',64,42,24,46,'grab') : '');
      if (v === 'jars') {
        let o = h('r43_tapWrongJar:human',8,19,19,64,'action') + h('r43_tapWrongJar:baboon',30,21,18,62,'action') + h('r43_tapWrongJar:jackal',52,15,17,68,'action');
        if (!has('r43_stamp_in') && !has('r43_jar_open')) o += h('r43_pressScarabFalcon',72,21,19,62,'action');
        else if (has('r43_stamp_in') && !has('r43_jar_open')) o += h('r43_twistScarab',72,21,19,62,'action');
        else if (!has('r43_key_taken')) o += h('r43_takeMuseumKey',70,76,24,18,'grab');
        else o += h('r43_readEmptyJar',72,21,19,62,'action');
        return o;
      }
      if (v === 'door') {
        if (!has('r43_door_key_in') && !has('r43_door_open')) return h('r43_insertKey',40,56,14,18,'action');
        if (has('r43_door_key_in') && !has('r43_door_open')) return h('r43_turnKey',40,56,14,18,'action');
        return h('finishEscape',36,12,28,86,'action');
      }
    }
    if (r === 44) {
      if (v === 'room') return [h('zoom:amphorae',4,31,27,57), h('zoom:sundial',34,60,16,28), h('zoom:cistern',51,32,23,54), h('zoom:door',76,16,21,76)].join('');
      if (v === 'amphorae') return h('r44_readFrieze',6,6,88,45,'action') + (!has('r44_rod_taken') ? h('r44_takeGnomon',20,62,28,26,'grab') : '') + (!has('r44_wax_taken') ? h('r44_takeWax',53,62,27,26,'grab') : '');
      if (v === 'sundial') {
        if (!has('r44_rod_in') && !has('r44_sundial_solved')) return h('r44_seatRod',16,14,68,72,'action');
        if (has('r44_rod_in') && !has('r44_sundial_solved')) return h('r44_openDialFromProp',16,14,68,72,'action');
        return h('r44_openDial',8,14,60,72,'action') + (!has('r44_plug_taken') ? h('r44_takePlug',71,50,23,32,'grab') : '');
      }
      if (v === 'cistern') {
        if (!has('r44_plug_in') && !has('r44_cistern_solved')) return h('r44_plugDrain',8,12,84,80,'action');
        if (has('r44_plug_in') && !has('r44_cistern_solved')) return h('r44_openCisternFromProp',8,12,84,80,'action');
        return h('r44_openCistern',8,12,84,80,'action');
      }
      if (v === 'door') {
        if (has('r44_door_open')) return h('finishEscape',36,24,28,70,'action');
        if (!has('r44_cistern_solved')) return h('r44_tapLockedPortal',32,26,36,66,'action');
        if (!has('r44_portal_unpinned')) return h('r44_pressKeystone',32,26,36,66,'action');
        return h('r44_slideBolt',32,26,36,66,'action');
      }
    }
    if (r === 45) {
      if (v === 'room') return [h('zoom:lectern',4,54,20,38), h('zoom:dado',28,28,22,54), h('zoom:fountain',51,72,22,25), h('zoom:door',77,25,19,59)].join('');
      if (v === 'lectern') return h('r45_readAbjadTable',5,16,58,66,'action') + (!has('r45_cord_taken') ? h('r45_takeSilkCord',66,58,30,30,'grab') : '');
      if (v === 'dado') {
        if (!has('r45_grid_solved')) return h('r45_openGrid',4,10,88,84,'action');
        return h('r45_readAlcoveFrieze',4,14,50,76,'action') + (!has('r45_pin_taken') ? h('r45_takePin',58,42,28,38,'grab') : '');
      }
      if (v === 'fountain') {
        if (!has('r45_fountain_flowing')) return h('r45_openFountain',16,18,68,72,'action');
        if (!has('r45_grapple_in') && !has('r45_capsule_opened')) return h('r45_openFountain',16,18,68,22,'action') + h('r45_lowerGrapple',26,42,48,42,'action');
        if (has('r45_grapple_in') && !has('r45_capsule_opened')) return h('r45_haulCapsule',26,36,48,46,'action');
        return h('r45_openFountain',16,18,68,22,'action') + (!has('r45_key_taken') ? h('r45_takeKey',34,44,32,32,'grab') : '');
      }
      if (v === 'door') {
        if (!has('r45_door_key_in') && !has('r45_door_open')) return h('r45_insertKey',40,46,18,22,'action');
        if (has('r45_door_key_in') && !has('r45_door_open')) return h('r45_turnKey',40,46,18,22,'action');
        return h('finishEscape',36,14,28,78,'action');
      }
    }
    if (r === 46) {
      if (v === 'room') return [h('zoom:quipu',3,26,15,42), h('zoom:chest',19,60,20,24), h('zoom:window',42,23,15,42), h('zoom:intihuatana',60,38,17,47), h('zoom:door',78,25,14,50)].join('');
      if (v === 'quipu') return h('r46_openQuipu',8,16,82,76,'action');
      if (v === 'chest') {
        if (!has('r46_chest_open')) return h('r46_openChestKeypad',24,28,52,58,'action');
        return (!has('r46_shank_taken') ? h('r46_takeShank',26,26,23,18,'grab') : '') + (!has('r46_mirror_taken') ? h('r46_takeMirror',51,26,23,18,'grab') : '');
      }
      if (v === 'window') {
        let o = h('r46_readEastMark',28,20,44,46,'action');
        if (!has('r46_mirror_seated') && !has('r46_mirror_in')) o += h('r46_seatMirror',30,67,40,22,'action');
        else if (has('r46_mirror_seated') && !has('r46_mirror_in')) o += h('r46_angleMirror',30,67,40,22,'action');
        else o += h('r46_readBeamActive',30,67,40,22,'action');
        return o;
      }
      if (v === 'intihuatana') return h('r46_openIntihuatana',14,8,46,66,'action') + (has('r46_intihuatana_solved') && !has('r46_puma_taken') ? h('r46_takePuma',61,64,24,22,'grab') : '');
      if (v === 'door') {
        if (!has('r46_pin_in') && !has('r46_door_open')) return h('r46_insertPin',42,48,16,18,'action');
        if (has('r46_pin_in') && !has('r46_door_open')) return h('r46_tripGate',42,48,16,18,'action');
        return h('finishEscape',37,24,26,64,'action');
      }
    }
    if (r === 47) {
      if (v === 'room') return [h('zoom:console',1,44,21,51), h('zoom:drum',23,51,20,37), h('zoom:cabinet',44,33,13,53), h('zoom:map',58,31,21,33), h('zoom:door',82,29,14,52)].join('');
      if (v === 'console') return h('r47_readConsole',6,16,48,62,'action') + (!has('r47_loupe_taken') ? h('r47_takeLoupe',55,54,28,32,'grab') : '');
      if (v === 'drum') {
        if (!has('r47_loupe_poised') && !has('r47_drum_read')) return h('r47_seatLoupe',20,28,50,54,'action');
        if (has('r47_loupe_poised') && !has('r47_drum_read')) return h('r47_magnifyDrum',20,28,50,54,'action');
        return h('r47_openDrum',20,28,50,54,'action');
      }
      if (v === 'cabinet') {
        if (!has('r47_cabinet_open')) return h('r47_openCabinetKeypad',26,8,48,84,'action');
        return !has('r47_dividers_taken') ? h('r47_takeDividers',32,64,36,24,'grab') : h('r47_readEmptyCabinet',26,14,48,74,'action');
      }
      if (v === 'map') {
        if (!has('r47_dividers_in') && !has('r47_map_solved')) return h('r47_seatDividers',10,10,80,78,'action');
        if (has('r47_dividers_in') && !has('r47_map_solved')) return h('r47_openMapFromProp',10,10,80,78,'action');
        return h('r47_openMap',11,12,78,60,'action') + (!has('r47_key_taken') ? h('r47_takeBunkerKey',64,74,24,20,'grab') : '');
      }
      if (v === 'door') {
        if (!has('r47_door_key_in') && !has('r47_door_open')) return h('r47_insertKey',33,58,16,22,'action');
        if (has('r47_door_key_in') && !has('r47_door_open')) return h('r47_turnKey',33,58,16,22,'action');
        return h('finishEscape',34,28,28,68,'action');
      }
    }
    if (r === 48) {
      if (v === 'room') return [h('zoom:desk',1,38,22,50), h('zoom:plugboard',25,44,14,42), h('zoom:rotor',40,39,20,51), h('zoom:bakelite',61,41,18,22), h('zoom:door',80,20,16,60)].join('');
      if (v === 'desk') return h('r48_readKeysheet',18,22,43,46,'action') + (!has('r48_cable_taken') ? h('r48_takeCable',62,56,28,30,'grab') : '');
      if (v === 'plugboard') {
        if (!has('r48_cable_ready') && !has('r48_plugboard_solved')) return h('r48_readyCable',8,12,84,78,'action');
        if (has('r48_cable_ready') && !has('r48_plugboard_solved')) return h('r48_openPlugFromProp',8,12,84,78,'action');
        return h('r48_openPlugboard',8,12,84,60,'action') + (!has('r48_shaft_taken') ? h('r48_takeKeyShaft',60,74,30,22,'grab') : '');
      }
      if (v === 'rotor') return h('r48_openRotor',16,10,66,86,'action');
      if (v === 'bakelite') {
        if (!has('r48_bakelite_open')) return h('r48_openBakelite',22,32,56,48,'action');
        return h('r48_openBakelite',36,54,28,24,'action') + (!has('r48_bow_taken') ? h('r48_takeKeyBow',30,32,40,20,'grab') : '');
      }
      if (v === 'door') {
        if (!has('r48_door_key_in') && !has('r48_door_open')) return h('r48_insertKey',24,59,16,20,'action');
        if (has('r48_door_key_in') && !has('r48_door_open')) return h('r48_turnKey',24,59,16,20,'action');
        return h('finishEscape',24,18,42,80,'action');
      }
    }
    return '';
  }

  function getNextHint(state, has, L) {
    const r = state.room;
    if (r === 39) {
      if (!has('r39_basin_tiles_taken') || !has('r39_dipper_taken')) return { text: L('Zoom into the marble plunge basin — collect Three Glazed Zellige Tiles & Hot-Water Bronze Dipper!', '点左侧大理石水池放大——拾取「三枚釉面泽利吉砖」与「热泉水青铜水瓢」！'), spot: { view:'room', x:11, y:70 } };
      if (!has('r39_missing_tile_taken')) return { text: L('Zoom into the brass charcoal brazier and collect the fourth Cobalt-Saffron Kite Tile.', '点中央炭火盆放大，拾取旁边的第四枚「钴蓝藏红花风筝砖」。'), spot: { view:'room', x:50, y:66 } };
      if (!has('r39_tiles_placed')) return { text: L('Zoom into the zellige rosette wall and place BOTH Three Zellige Tiles & Cobalt-Saffron Kite into the empty recesses.', '点马赛克花盘墙放大，将「三枚釉面泽利吉砖」与「钴蓝藏红花风筝砖」都放入空槽。'), spot: { view:'room', x:31, y:50 } };
      if (!has('r39_zellige_solved')) return { text: L('8-fold Khatam symmetry: odd sectors S1(45°), S3(135°) = Turquoise Lozenge; even sectors S4(180°), S6(270°) = Cobalt Kite!', '八重对称：奇数区 S1(45°)、S3(135°) 填绿松石菱形；偶数区 S4(180°)、S6(270°) 填钴蓝风筝砖！'), spot: { view:'zellige', x:36, y:50 } };
      if (!has('r39_ewer_taken')) return { text: L('Collect the Hammered Copper Ewer from the newly opened zellige niche!', '从打开的马赛克暗龛拾取「锤纹紫铜细口水壶」！'), spot: { view:'zellige', x:74, y:68 } };
      if (!has('r39_ewer_filled')) return { text: L('Tap 🔍 on Hammered Copper Ewer in your toolbox, pick Hot-Water Dipper, and decant boiling spring water inside!', '点道具栏「锤纹紫铜细口水壶」🔍，选中「热泉水青铜水瓢」注入滚烫泉水！'), spot: null };
      if (!has('r39_ewer_poised') && !has('r39_steamed')) return { text: L('Zoom into the glowing basalt brazier, pick Steaming Copper Ewer, and tilt it over the hot stones.', '点炭火盆放大，选中「滚烫泉水紫铜壶」倾倒在炽热玄武岩上。'), spot: { view:'room', x:50, y:66 } };
      if (!has('r39_steamed')) return { text: L('Tap the poised Steaming Copper Ewer again to billow vapor across the hammam & fog the arch mirror!', '再点一次紫铜水壶倾倒生雾，让浓密水汽令银镜显出防雾星纹！'), spot: { view:'brazier', x:56, y:52 } };
      if (!has('r39_door_unpinned')) return { text: L('Fogged mirror reads 12 · 6 · 8 · 5 L-to-R; invert lateral chirality for the opposite cedar door: 5 · 8 · 6 · 12!', '雾镜从左到右显示 12 · 6 · 8 · 5，因与木门正对镜像左右翻转：将雪松门四盘拨为 5 · 8 · 6 · 12！'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Iron ring pin dropped! Tap the unpinned cedar mashrabiya door again to slide the bar and exit!', '铁插销已脱开！再点一次雪松格栅门推开木栓步入橘园庭院！'), spot: { view:'door', x:50, y:50 } };
    }
    if (r === 40) {
      if (!has('r40_bit_taken')) return { text: L('Zoom into the spice shelves — read the Ottoman Guild & Metrology Ledger and collect Threaded Brass Key Bit.', '点香料铜瓮架放大——阅读奥斯曼商会与度量衡账簿，拾取「螺纹黄铜钥匙齿端」。'), spot: { view:'room', x:29, y:52 } };
      if (!has('r40_spice_solved')) return { text: L('Match aroma & hue on the censer matrix: Sumac(IV) → Saffron(II) → Cardamom(III) → Turmeric(I) = 4 → 2 → 3 → 1!', '按熏香炉色香矩阵依次取料：盐肤木(IV) → 藏红花(II) → 豆蔻(III) → 姜黄(I)，即 4 → 2 → 3 → 1！'), spot: { view:'room', x:49, y:64 } };
      if (!has('r40_w145_taken') || !has('r40_bowl_taken')) return { text: L('Collect BOTH the 145-Dirhem Weight and Sealed 1.15-Oka Royal Spice Bowl from the popped censer drawer!', '从弹开的熏香炉暗屉拾取「145迪拉姆黄铜砝码」与「1.15奥卡御用香料碗」！'), spot: { view:'burner', x:49, y:70 } };
      if (!has('r40_bowl_in') || !has('r40_w145_in')) return { text: L('Zoom into the Ottoman brass scale and place BOTH the Royal Spice Bowl (left pan) and 145-Dirhem Weight (right pan)!', '点奥斯曼天平放大，将「御用香料碗」放上左盘、「145迪拉姆砝码」放上右盘！'), spot: { view:'room', x:69, y:58 } };
      if (!has('r40_scale_solved')) return { text: L('1.15 Oka × 400 = 460 dirhems! Skip the 400 decoy; balance with 200 + 145 + 115 = 460 dirhems!', '1.15 奥卡 × 400 = 460 迪拉姆！避开 400 诱饵，选 200 + 145 + 115 = 460 迪拉姆配平！'), spot: { view:'scale', x:50, y:36 } };
      if (!has('r40_barrel_taken')) return { text: L('Collect the Hollow Ottoman Screw-Key Barrel from the released scale plinth catch!', '拾取天平基座弹出的「奥斯曼空心钥管」！'), spot: { view:'scale', x:52, y:72 } };
      if (!has('r40_key_forged')) return { text: L('Tap 🔍 on Screw-Key Barrel in toolbox, pick Threaded Key Bit, and twist-assemble the Ottoman Screw-Key!', '点道具栏「奥斯曼空心钥管」🔍，选中「螺纹黄铜钥匙齿端」旋装成螺旋锁钥匙！'), spot: null };
      if (!has('r40_door_key_in')) return { text: L('Zoom into the chained vault door, pick Ottoman Screw-Key, and thread it into the cylindrical padlock.', '点右侧铁链密窖门放大，选中「奥斯曼螺旋锁钥匙」插入圆柱挂锁。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the threaded Ottoman Screw-Key again to unscrew the shackle and swing open the Grand Bazaar vault!', '再点一次螺旋钥匙逆时针拧开挂锁脱链，推开大巴扎雪松门逃脱！'), spot: { view:'door', x:56, y:56 } };
    }
    if (r === 41) {
      if (!has('r41_bamboo_taken') || !has('r41_gold_taken')) return { text: L('Zoom into the Kyoto tool chest — study the tokonoma scroll & collect Silk Bamboo Tube and Fine Gold Kinpun!', '点京都木工具箱放大——研读壁龛挂轴，并拾取「丝网竹制粉筒」与「极细金粉包」！'), spot: { view:'room', x:28, y:68 } };
      if (!has('r41_tube_loaded')) return { text: L('Tap 🔍 on Silk Bamboo Tube in toolbox, pick Fine Gold Kinpun, and pour the gold dust into a Loaded Funzutsu!', '点道具栏「丝网竹制粉筒」🔍，选中「极细金粉包」填装成「装金粉的莳绘粉筒」！'), spot: null };
      if (!has('r41_stencil_aligned')) return { text: L('Zoom into the maki-e bench and align the 3 stencils to the scroll compass: Pine 180° (S), Waves 270° (W), Cranes 90° (E)!', '点金莳绘案台放大，按壁龛画方位旋转三层型纸：松 180°（南）、浪 270°（西）、鹤 90°（东）！'), spot: { view:'room', x:49, y:62 } };
      if (!has('r41_funzutsu_poised') && !has('r41_makie_dusted')) return { text: L('Pick Loaded Funzutsu in toolbox and tap the aligned katazome stencils on the maki-e bench!', '选中「装金粉的莳绘粉筒」，点击案台已校准的型纸上方准备筛金！'), spot: { view:'makie', x:50, y:50 } };
      if (!has('r41_makie_dusted')) return { text: L('Tap the poised Funzutsu again to dust gold kinpun and lift the mulberry sheets — reveals 74% RH · 24°C!', '再点一次粉筒轻弹筛金并揭开型纸——显出荫室配方 74% RH · 24°C！'), spot: { view:'makie', x:54, y:54 } };
      if (!has('r41_muro_solved')) return { text: L('Coupled muro math: 16 + 2C = 24 → C = 4 charcoal sticks; 45 − 4 + 11W = 74 → W = 3 cypress water trays!', '耦合温湿计算：16+2C=24 得 4 根备长炭；45−4+11W=74 得 3 只湿桧木水盘！'), spot: { view:'room', x:69, y:58 } };
      if (!has('r41_peg_taken')) return { text: L('Collect the Cured Black-and-Gold Lacquer Peg from the opened hinoki muro cabinet!', '从打开的桧木荫室柜取出「阴干黑金漆隔扇栓」！'), spot: { view:'muro', x:54, y:68 } };
      if (!has('r41_peg_in')) return { text: L('Zoom into the crane-and-pine fusuma sliding door, pick Cured Lacquer Peg, and seat it in the hikite mortise.', '点右侧松鹤隔扇推拉门放大，选中「阴干黑金漆隔扇栓」插入铜拉手暗槽。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Lacquer Peg again to lift the concealed shime-kugi pin and glide the fusuma open onto the moss garden!', '再点一次漆暗栓起开暗销，推开彩绘隔扇步入京都苔藓枫庭！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 42) {
      if (!has('r42_scroll_taken') || !has('r42_suede_taken')) return { text: L('Zoom into the butter-lamp altar — collect BOTH Yak-Leather Scroll and Suede Mallet Head!', '点左侧酥油灯供桌放大——同时拾取「牦牛皮泛音密卷」与「鹿皮颂钵锤头」！'), spot: { view:'room', x:12, y:64 } };
      if (!has('r42_scroll_unrolled')) return { text: L('Pick Yak-Leather Scroll in toolbox and unroll it beside the altar butter lamps to read the 4 harmonic ratios!', '选中「牦牛皮泛音密卷」在供桌酥油灯旁摊开，查阅四组纯律音程比！'), spot: { view:'altar', x:50, y:42 } };
      if (!has('r42_wheels_solved')) return { text: L('Cyclic 5-wheel GF(2) chain from [0,1,0,0,1]: spin Wheels W1, W2, and W5 once each to open all 5 lotuses!', '五筒闭环 GF(2) 翻转（初态 0,1,0,0,1）：依次转动 W1、W2、W5 各一次即可五莲全开！'), spot: { view:'room', x:35, y:54 } };
      if (!has('r42_shaft_taken')) return { text: L('Collect the Carved Peachwood Striker Shaft released beneath the 5 gilded prayer wheels!', '拾取转经筒下方暗格弹出的「雕花桃木敲棒柄」！'), spot: { view:'wheels', x:74, y:70 } };
      if (!has('r42_mallet_built')) return { text: L('Tap 🔍 on Peachwood Shaft in toolbox, pick Suede Mallet Head, and assemble the Singing-Bowl Mallet!', '点道具栏「雕花桃木敲棒柄」🔍，选中「鹿皮颂钵锤头」拼装成「组装颂钵敲击木槌」！'), spot: null };
      if (!has('r42_mallet_poised') && !has('r42_bowls_solved')) return { text: L('Zoom into the 5 bronze singing bowls, pick Singing-Bowl Mallet, and poise it over the cushions.', '点锻打铜颂钵放大，选中「组装颂钵敲击木槌」悬于钵口上方。'), spot: { view:'room', x:63, y:64 } };
      if (!has('r42_bowls_solved')) return { text: L('From F0 = 240 Hz: Fifth(3:2)=360, Third(5:4)=300, Octave(2:1)=480, Fourth(4:3)=320 → strike 360 → 300 → 480 → 320 Hz!', '以 240 Hz 为基音：五度 360、大三度 300、八度 480、四度 320 → 依次敲击 360 → 300 → 480 → 320 Hz！'), spot: { view:'bowls', x:54, y:52 } };
      if (!has('r42_dorje_taken')) return { text: L('Collect the Iron Dorje Latch Key from the opened singing-bowl reed compartment!', '拾取颂钵共振解锁弹出的「精铁金刚杵钥匙」！'), spot: { view:'bowls', x:52, y:70 } };
      if (!has('r42_door_key_in')) return { text: L('Zoom into the crimson monastery portal, pick Iron Dorje Key, and seat it in the bronze lotus escutcheon.', '点右侧朱漆寺院大门放大，选中「精铁金刚杵钥匙」插入莲花锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Iron Dorje Key again to draw the cedar temple bar and step onto the Himalayan ridge!', '再点一次金刚杵钥匙旋开寺门门栓，推门望向喜马拉雅雪岭！'), spot: { view:'door', x:56, y:56 } };
    }
    if (r === 43) {
      if (!has('r43_shard4_taken') || !has('r43_brush_taken')) return { text: L('Zoom into the restoration desk — collect Torn Papyrus Shard 4 & Gum-Arabic Archival Brush!', '点左侧修复台放大——拾取「残缺莎草纸碎片4」与「阿拉伯树胶毛刷」！'), spot: { view:'room', x:11, y:68 } };
      if (!has('r43_shard_sized')) return { text: L('Tap 🔍 on Papyrus Shard 4 in toolbox, pick Gum-Arabic Brush, and coat the frayed fibers!', '点道具栏「残缺莎草纸碎片4」🔍，选中「阿拉伯树胶毛刷」涂胶准备拼合！'), spot: null };
      if (!has('r43_shard4_in')) return { text: L('Zoom into the glass light-table, pick Gum-Sized Shard 4, and place it into the 4th jigsaw slot.', '点透光玻璃台放大，选中「涂胶莎草纸碎片4」放上空位。'), spot: { view:'room', x:31, y:62 } };
      if (!has('r43_lighttable_lit')) return { text: L('Rotate all 4 cartouche shards to 0° horizontal recto grain to switch on the amber backlight!', '旋转四片莎草纸使水平纤维与王名圈全部归 0° 对齐，点亮琥珀背光！'), spot: { view:'lighttable', x:50, y:50 } };
      if (!has('r43_nilometer_solved')) return { text: L('Mixed-radix subtraction (1c=7p, 1p=4f): 16c 3p 2f − 9c 5p 3f = 6 Cubits, 4 Palms, 3 Fingers! Dial 6 · 4 · 3!', '古埃及混合进制借位（1肘=7掌，1掌=4指）：16肘3掌2指 − 9肘5掌3指 = 6 肘 4 掌 3 指！拨至 6·4·3！'), spot: { view:'room', x:50, y:52 } };
      if (!has('r43_scarab_taken')) return { text: L('Collect the Carved Scarab Seal Stamp from the unlocked limestone Nilometer recess!', '拾取水位尺暗格弹出的「雕花圣甲虫印章」！'), spot: { view:'nilometer', x:74, y:70 } };
      if (!has('r43_stamp_in') && !has('r43_jar_open')) return { text: L('Backlit decree says "SEALED IN THE WEST UNDER FALCON WINGS": zoom into the canopic jars & press Scarab Stamp on the rightmost Falcon jar!', '诏令指向「西方隼翼守护」：点卡诺匹斯罐放大，选中圣甲虫印章压入最右侧隼首罐盖！'), spot: { view:'room', x:69, y:56 } };
      if (!has('r43_jar_open')) return { text: L('Tap the seated Scarab Seal Stamp on the Falcon jar again to twist 90° clockwise & open the alabaster lid!', '再点一次圣甲虫印章顺时针旋 90° 开启雪花石膏罐盖！'), spot: { view:'jars', x:78, y:50 } };
      if (!has('r43_key_taken')) return { text: L('Collect the Brass Museum Vault Key from inside the Falcon-headed Qebehsenuef jar!', '从打开的隼首神罐取出「博物馆密室钥匙」！'), spot: { view:'jars', x:78, y:66 } };
      if (!has('r43_door_key_in')) return { text: L('Zoom into the wrought-iron vault grille, pick Museum Vault Key, and insert it.', '点右侧锻铁拱门放大，选中「博物馆密室钥匙」插入锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the inserted Museum Vault Key again to swing open the Cairo gallery grille!', '再点一次钥匙旋开锻铁拱门步出开罗博物馆展廊！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 44) {
      if (!has('r44_rod_taken') || !has('r44_wax_taken')) return { text: L('Zoom into the amphorae niche — study the Petra Astronomical Frieze (φ=30°N, ε=23°) & collect Bronze Gnomon Rod and Desert Beeswax!', '点左侧陶罐龛放大——查看北纬 30° 天文浮雕，拾取「青铜日晷立表针」与「荒漠密封蜂蜡块」！'), spot: { view:'room', x:12, y:64 } };
      if (!has('r44_rod_in') && !has('r44_sundial_solved')) return { text: L('Zoom into the sandstone sundial altar, pick Bronze Gnomon Rod, and seat it upright in the socket.', '点砂岩日晷祭坛放大，选中「青铜日晷立表针」竖直插入底座。'), spot: { view:'room', x:36, y:60 } };
      if (!has('r44_sundial_solved')) return { text: L('Petra φ=30°N: Equinox = 90−30 = 60°; Summer = 60+23 = 83°; Winter = 60−23 = 37°! Set rings to 83° · 60° · 37°!', '佩特拉北纬 30°：春分=90−30=60°、夏至=60+23=83°、冬至=60−23=37°！拨环至 83°·60°·37°！'), spot: { view:'sundial', x:50, y:56 } };
      if (!has('r44_plug_taken')) return { text: L('Collect the Porous Terracotta Sluice Plug from the sunlit spring niche!', '拾取日晷下方暗龛弹出的「素烧陶质水闸塞」！'), spot: { view:'sundial', x:74, y:70 } };
      if (!has('r44_plug_waxed')) return { text: L('Tap 🔍 on Terracotta Plug in toolbox, pick Desert Beeswax, and coat it into a Wax-Sealed Plug!', '点道具栏「素烧陶质水闸塞」🔍，选中「荒漠密封蜂蜡块」涂蜡防水！'), spot: null };
      if (!has('r44_plug_in') && !has('r44_cistern_solved')) return { text: L('Zoom into the sandstone water cisterns, pick Wax-Sealed Plug, and seal the cracked Gate C overflow drain.', '点砂岩引水渠放大，选中「涂蜡防水陶闸塞」堵紧 C 闸裂口。'), spot: { view:'room', x:63, y:58 } };
      if (!has('r44_cistern_solved')) return { text: L('72 L cascade → 36/20/16 L: set Weir A = 2:1 (48/24), Weir B = 3:1 (36/12), Weir C = 1:2 (8/16)!', '72 升三级水渠目标 36/20/16 升：设闸 A=2:1（48/24）、闸 B=3:1（36/12）、闸 C=1:2（8/16）！'), spot: { view:'cistern', x:50, y:54 } };
      if (!has('r44_portal_unpinned')) return { text: L('Stone floats released the portal! Zoom into the monolithic sandstone gate and depress the counterweight keystone.', '水渠浮石解锁了巨石门！点右侧砂岩密门放大，按下配重拱心石。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the unpinned monolithic stone bolt again to heave it aside onto Petra\'s rose-red Siq canyon!', '再点一次巨石横栓推开石门，踏出玫瑰红色的佩特拉蛇道峡谷！'), spot: { view:'door', x:50, y:50 } };
    }
    if (r === 45) {
      if (!has('r45_cord_taken')) return { text: L('Zoom into the Nasrid calligraphy lectern — study the universal Arabic Abjad table (1–50) & collect Braided Silk Cord.', '点左侧雪松经架放大——查阅阿拉伯阿布贾德数值表（1–50），拾取「编织真丝书签绳」。'), spot: { view:'room', x:12, y:64 } };
      if (!has('r45_grid_solved')) return { text: L('2×3 shared-boundary lattice: 6 Gold Stars, (2+1)(3+1)=12 Corner Squares, 2×4+3×3=17 Ivory Crosses → dial 06 · 12 · 17!', '2×3 共享边界晶格：6 颗金星、(2+1)(3+1)=12 个角方砖、8+9=17 枚象牙十字 → 拨至 06·12·17！'), spot: { view:'room', x:37, y:52 } };
      if (!has('r45_pin_taken')) return { text: L('Stucco alcove opened! Inspect the 4-word Arabic inscription (مجد · حكم · ملك · نجم) & grab Eyeleted Brass Channel Pin.', '灰泥暗龛已开！记下四词阿拉伯铭文（مجد · حكم · ملك · نجم），拾取「带孔黄铜水渠钩针」。'), spot: { view:'dado', x:74, y:70 } };
      if (!has('r45_grapple_built')) return { text: L('Tap 🔍 on Brass Channel Pin in toolbox, pick Braided Silk Cord, and knot the Weighted Silk Hook!', '点道具栏「带孔黄铜水渠钩针」🔍，选中「编织真丝书签绳」系成配重钓钩！'), spot: null };
      if (!has('r45_fountain_flowing')) return { text: L('Abjad sums: مجد(40+3+4)=47, حكم(8+20+40)=68, ملك(40+30+20)=90, نجم(50+3+40)=93 → dial fountain rings 47 · 68 · 90 · 93!', '阿布贾德求值：مجد=47、حكم=68、ملك=90、نجم=93 → 将大理石喷泉四铜环拨至 47 · 68 · 90 · 93！'), spot: { view:'room', x:64, y:64 } };
      if (!has('r45_grapple_in') && !has('r45_capsule_opened')) return { text: L('Spring water floated the bronze key-capsule to the floor drain! Pick Weighted Silk Hook and lower it through the lattice.', '泉水将铜囊冲到排水格栅下！选中「配重丝绳水渠钓钩」探入格栅勾住铜囊。'), spot: { view:'fountain', x:68, y:62 } };
      if (!has('r45_capsule_opened')) return { text: L('Tap the snagged Weighted Silk Hook again to haul up & unscrew the waterproof key-capsule!', '再点一次钓钩拉起并拧开防水铜囊！'), spot: { view:'fountain', x:68, y:62 } };
      if (!has('r45_key_taken')) return { text: L('Collect the Gilded Nasrid Palace Key from the opened bronze capsule!', '拾取铜囊里的「鎏金纳斯里德钥匙」！'), spot: { view:'fountain', x:68, y:70 } };
      if (!has('r45_door_key_in')) return { text: L('Zoom into the bone-inlaid Alhambra garden door, pick Gilded Nasrid Key, and insert it.', '点右侧镶骨雪松花园门放大，选中「鎏金纳斯里德钥匙」插入锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Gilded Nasrid Key to swing open the portal onto Granada\'s cypress gardens!', '再点一次鎏金钥匙旋开宫门，步入阳光灿烂的格拉纳达柏树花园！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 46) {
      if (!has('r46_chest_open')) return { text: L('Quipu cords: Gold=066, White=090, Crimson=114 (sum 270); Top Summary=451 → Torn Indigo = 451 − 270 = 181! Dial 181 on the basalt chest!', '奇普结绳：金=066、白=090、红=114（和 270），汇总绳=451 → 缺失靛蓝绳=451−270=181！石匣输入 181！'), spot: { view:'room', x:31, y:68 } };
      if (!has('r46_shank_taken') || !has('r46_mirror_taken')) return { text: L('Collect BOTH the Cast-Bronze Pin Shank and Hammered Inca Gold Sun-Mirror from the opened basalt chest!', '从打开的玄武岩石匣拾取「铸铜石门销柱」与「印加黄金太阳镜」！'), spot: { view:'chest', x:50, y:70 } };
      if (!has('r46_mirror_seated') && !has('r46_mirror_in')) return { text: L('Zoom into the trapezoidal solstice window, pick Inca Gold Mirror, and seat it in the bronze sill cradle.', '点梯形至日观测窗放大，选中「印加黄金太阳镜」放入青铜镜座。'), spot: { view:'room', x:50, y:44 } };
      if (!has('r46_mirror_in')) return { text: L('Tap the seated Gold Mirror again to angle the Andean sunrise beam onto the central Intihuatana monolith!', '再点一次黄金太阳镜调准角度，将朝阳金光折向中央拴日石碑！'), spot: { view:'window', x:52, y:56 } };
      if (!has('r46_intihuatana_solved')) return { text: L('Set the 3 Intihuatana bronze vanes to the intact quipu horizon azimuths: June 066° · Equinox 090° · December 114°!', '按奇普三绳读数校准拴日石碑三支方位标：六月至日 066° · 春秋分 090° · 十二月至日 114°！'), spot: { view:'room', x:69, y:58 } };
      if (!has('r46_puma_taken')) return { text: L('Triple beam converged! Collect the Carved Puma Bronze Ring-Head from the illuminated granite niche.', '三束金光汇合启龛！拾取「美洲狮青铜销环」。'), spot: { view:'intihuatana', x:74, y:70 } };
      if (!has('r46_pin_forged')) return { text: L('Tap 🔍 on Bronze Pin Shank in toolbox, pick Puma Ring-Head, and wedge-lock the Inca Bronze Pin!', '点道具栏「铸铜石门销柱」🔍，选中「美洲狮青铜销环」组装成「印加青铜门栓销」！'), spot: null };
      if (!has('r46_pin_in')) return { text: L('Zoom into the polygonal granite gate, pick Inca Bronze Pin, and insert it into the stone mortise eye.', '点右侧多边形花岗岩石门放大，选中「印加青铜门栓销」插入石门暗眼。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the inserted Inca Bronze Pin again to trip the internal counter-stone onto the Andean sunrise!', '再点一次青铜门栓销向下拨脱配重石，推开石门迎接安第斯日出！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 47) {
      if (!has('r47_loupe_taken')) return { text: L('Zoom into the left USGS steel console — read the Calibration & Velocity Plaque and collect Vernier Scale Loupe.', '点左侧 USGS 控制台放大——阅读校准与波速铭牌，拾取「游标刻度放大镜」。'), spot: { view:'room', x:11, y:64 } };
      if (!has('r47_loupe_poised') && !has('r47_drum_read')) return { text: L('Zoom into the smoked-paper Helicon drum, pick Vernier Scale Loupe, and seat it on the glass hood rail.', '点滚筒地震记录仪放大，选中「游标刻度放大镜」置于玻璃罩导轨上。'), spot: { view:'room', x:31, y:62 } };
      if (!has('r47_drum_read')) return { text: L('Tap the seated Vernier Loupe again to read the baseline-offset peaks & Alpha/Bravo/Charlie P/S timestamps!', '再点一次游标放大镜读出各频段峰值与三台站 P/S 到时数据！'), spot: { view:'drum', x:52, y:54 } };
      if (!has('r47_cabinet_open')) return { text: L('Subtract +2 mm drift (ignore 0.2 Hz) and sort 1→2→4→8 Hz: (6−2)=4, (5−2)=3, (9−2)=7, (11−2)=9 → dial 4379!', '扣除 +2 mm 基线漂移（忽略 0.2 Hz），按 1→2→4→8 Hz 排列得 4·3·7·9 → 钢柜输入 4379！'), spot: { view:'room', x:50, y:56 } };
      if (!has('r47_dividers_taken')) return { text: L('Collect the Brass Drafting Dividers from the unlocked steel chart cabinet!', '从打开的钢制图纸柜拾取「黄铜绘图分规」！'), spot: { view:'cabinet', x:52, y:68 } };
      if (!has('r47_dividers_cal')) return { text: L('Tap 🔍 on Brass Dividers in toolbox, pick Vernier Scale Loupe, and clamp them into Calibrated Dividers!', '点道具栏「黄铜绘图分规」🔍，选中「游标刻度放大镜」装夹成「游标三角分规」！'), spot: null };
      if (!has('r47_dividers_in') && !has('r47_map_solved')) return { text: L('Zoom into the backlit Alaska fault wall map, pick Calibrated Dividers, and seat them on the grid.', '点背光阿拉斯加断层图放大，选中「游标三角分规」放上坐标网格。'), spot: { view:'room', x:69, y:50 } };
      if (!has('r47_map_solved')) return { text: L('r = Δt/2: Alpha(3,3) r=5, Bravo(7,10) r=4, Charlie(10,6) r=3 → unique intersection at (7, 6)! Pin X=7, Y=6!', '半径 r=Δt/2：Alpha(3,3) r=5、Bravo(7,10) r=4、Charlie(10,6) r=3 → 唯一交点 (7,6)！移动准星至 (7,6)！'), spot: { view:'map', x:50, y:50 } };
      if (!has('r47_key_taken')) return { text: L('Fault map swung open! Collect the Seismic Post Exit Key from the backlit relay recess.', '断层墙图已弹开！拾取继电器暗格里的「监听哨钢门钥匙」。'), spot: { view:'map', x:72, y:70 } };
      if (!has('r47_door_key_in')) return { text: L('Zoom into the olive-drab bunker bulkhead door, pick Seismic Post Key, and insert it.', '点右侧防爆钢门放大，选中「监听哨钢门钥匙」插入锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Exit Key again to throw the steel deadbolt and escape the Alaskan listening post!', '再点一次钥匙旋开重型门栓，走出 1964 阿拉斯加地下监听哨！'), spot: { view:'door', x:58, y:56 } };
    }
    if (r === 48) {
      if (!has('r48_cable_taken')) return { text: L('Zoom into the cipher desk — study the Daily Keysheet & NQPK-OLHJ (crib WAVE) and collect Stecker Patch Cable.', '点左侧破译桌放大——研读每日密钥表与截获电报 NQPK-OLHJ（明文 WAVE），拾取「编织插线板跳线」。'), spot: { view:'room', x:11, y:68 } };
      if (!has('r48_cable_ready') && !has('r48_plugboard_solved')) return { text: L('Zoom into the steckerbrett plugboard, pick Stecker Patch Cable, and ready it at the socket panel.', '点插线板放大，选中「编织插线板跳线」接入插孔面板。'), spot: { view:'room', x:31, y:62 } };
      if (!has('r48_plugboard_solved')) return { text: L('Pos 2 (K=9): A→M(12)→(7−12)=21=V, cipher is Q → forces missing plug Q ↔ V! Wire Q and V!', '第 2 位（K=9）：A→M(12)→(7−12)=21=V，密文为 Q → 唯一缺失跳线为 Q ↔ V！连接 Q 与 V！'), spot: { view:'plugboard', x:54, y:58 } };
      if (!has('r48_shaft_taken')) return { text: L('Lampboard energized! Collect the Milled Brass Key Shaft from the popped plugboard tray.', '密码机指示灯已点亮！拾取插线板铜屉弹出的「精铣黄铜钥匙杆」。'), spot: { view:'plugboard', x:74, y:70 } };
      if (!has('r48_bakelite_open')) return { text: L('Decrypt OLHJ at K=12,13,14,15 with A↔M, E↔T, Q↔V: O→N, L→O, H→Q→V, J→M→A → dial N O V A on the bakelite box!', '以 K=12,13,14,15 与三组跳线解密 OLHJ：O→N、L→O、H→Q→V、J→M→A → 电木盒拨出 N O V A！'), spot: { view:'room', x:69, y:66 } };
      if (!has('r48_bow_taken')) return { text: L('Collect the Bakelite Key Grip Bow from the unlocked NOVA cipher box!', '拾取打开的 NOVA 电木密码盒里的「电木钥匙握柄」！'), spot: { view:'bakelite', x:52, y:68 } };
      if (!has('r48_key_forged')) return { text: L('Tap 🔍 on Milled Key Shaft in toolbox, pick Bakelite Key Bow, and screw together the Hut Six Master Key!', '点道具栏「精铣黄铜钥匙杆」🔍，选中「电木钥匙握柄」旋合成「六号木屋总钥匙」！'), spot: null };
      if (!has('r48_door_key_in')) return { text: L('Zoom into the blackout timber exit door, pick Hut Six Master Key, and insert it.', '点右侧灯火管制木门放大，选中「六号木屋总钥匙」插入锁孔。'), spot: { view:'room', x:89, y:52 } };
      return { text: L('Tap the seated Hut Six Master Key to retract the mortise bolt and complete Wave 5!', '再点一次六号木屋总钥匙旋开木门，完成第五波全部十室通关！'), spot: { view:'door', x:58, y:56 } };
    }
    return null;
  }

  function renderOverlay(ctx) {
    const { state, has, L } = ctx;
    const ov = state.overlay;
    if (!ov) return null;

    const combineBox = (titleEn, titleZh, act, imgAsset, forged, ready, statusDoneEn, statusDoneZh, statusIdleEn, statusIdleZh, readyEn, readyZh, promptEn, promptZh, extraHtml = '') =>
      `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:415px;">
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

    // ===== ROOM 39 OVERLAYS (3) =====
    // 1. r39ZelligeWall
    if (ov === 'r39ZelligeWall') {
      const placed = has('r39_tiles_placed'), solved = has('r39_zellige_solved');
      const fixedMap = { 0: 2, 2: 2, 5: 1, 7: 1 };
      const slotSector = [1, 3, 4, 6];
      const sectorVal = (s) => {
        if (fixedMap[s] !== undefined) return fixedMap[s];
        const idx = slotSector.indexOf(s);
        return idx >= 0 ? state.r39Sectors[idx] : 0;
      };
      const tileShape = (s, val, isFixed) => {
        const ang = s * 45;
        if (val === 0) {
          return `<g transform="rotate(${ang} 110 110)">
            <polygon points="110,44 123,72 110,94 97,72" fill="#27211a" stroke="#a8a29e" stroke-width="1.5" stroke-dasharray="3 2"/>
            <text x="110" y="34" text-anchor="middle" fill="#fde047" font-size="9" font-weight="900" font-family="monospace">S${s}</text>
          </g>`;
        }
        if (val === 1) {
          return `<g transform="rotate(${ang} 110 110)">
            <polygon points="110,46 122,72 110,95 98,72" fill="#0d9488" stroke="${isFixed?'#99f6e4':'#fde047'}" stroke-width="2"/>
            <polygon points="110,56 116,72 110,85 104,72" fill="#5eead4" opacity="0.75"/>
            <text x="110" y="34" text-anchor="middle" fill="${isFixed?'#94a3b8':'#5eead4'}" font-size="9" font-weight="900" font-family="monospace">S${s}</text>
          </g>`;
        }
        return `<g transform="rotate(${ang} 110 110)">
          <polygon points="110,36 124,66 110,94 96,66" fill="#1d4ed8" stroke="${isFixed?'#f59e0b':'#fde047'}" stroke-width="2"/>
          <polygon points="110,44 117,64 110,78 103,64" fill="#f59e0b"/>
          <text x="110" y="29" text-anchor="middle" fill="${isFixed?'#94a3b8':'#fbbf24'}" font-size="9" font-weight="900" font-family="monospace">S${s}</text>
        </g>`;
      };
      const slotNames = ['S1 (45°)', 'S3 (135°)', 'S4 (180°)', 'S6 (270°)'];
      const valLbl = (v) => v === 1 ? L('Turquoise','绿松石菱') : (v === 2 ? L('Cobalt Kite','钴蓝风筝') : L('Empty','空槽'));
      const canPlaceHere = !placed && (state.selected === 'basinTiles' || state.selected === 'missingTile');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>💠 ${L('8-Fold Fez Khatam Zellige Rosette','非斯八重泽利吉星形花盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 220 220" style="width:210px;height:210px;border-radius:12px;background:#1a140f;border:2px solid ${solved?'#4ade80':'#d4a046'};">
            <circle cx="110" cy="110" r="96" fill="none" stroke="rgba(229,184,105,.25)" stroke-width="1.5"/>
            ${[0,1,2,3,4,5,6,7].map(s => tileShape(s, sectorVal(s), fixedMap[s] !== undefined)).join('')}
            <polygon points="110,92 120,100 128,110 120,120 110,128 100,120 92,110 100,100" fill="${solved?'#15803d':'#d4a046'}" stroke="#fef08a" stroke-width="1.5"/>
            <text x="110" y="114" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="900" font-family="monospace">${solved?'D8 ✓':'D8'}</text>
          </svg>
          ${!placed ? `<div style="width:100%;padding:8px 12px;border-radius:9px;background:rgba(245,158,11,.15);border:1.4px solid #f59e0b;text-align:center;font-size:11.5px;color:#fde68a;">
            ${L('Mortar recesses need ALL 4 loose tiles!','空槽需先放入全部 4 枚散落瓷砖！')} (${has('r39_basin_tiles_in')?'✓':'○'} ${L('3 Basin Tiles','水池三砖')} · ${has('r39_kite_tile_in')?'✓':'○'} ${L('4th Kite Tile','风筝砖')})
            ${canPlaceHere ? `<div style="margin-top:6px;"><button class="top-btn" style="margin:0 auto;" data-act="r39_placeTiles">✋ ${L('Place Selected Tile(s)','放入当前手持瓷砖')}</button></div>` : ''}
          </div>` : ''}
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${slotNames.map((nm, idx) => {
              const v = state.r39Sectors[idx];
              const bg = v === 1 ? 'rgba(13,148,136,.28)' : (v === 2 ? 'rgba(29,78,216,.28)' : 'rgba(255,255,255,.06)');
              const bd = v === 1 ? '#2dd4bf' : (v === 2 ? '#60a5fa' : 'rgba(255,255,255,.2)');
              return `<button class="top-btn" style="height:68px;flex-direction:column;justify-content:center;gap:4px;padding:6px 4px;background:${bg};border-color:${bd};" data-act="r39Sec:${idx}" ${solved||!placed?'disabled':''}>
                <strong style="font-size:10.5px;color:var(--gold);">${nm}</strong>
                <span style="font-size:11px;font-weight:800;color:#fff;">${valLbl(v)}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ Eight-fold D8 symmetry complete — plaster counterweight dropped revealing Hammered Copper Ewer!','✓ 八重 D8 对称已复原 —— 暗龛开启露出锤纹紫铜细口水壶！') : L('Intact even sectors (S0, S2) hold Cobalt-Saffron Kites; intact odd sectors (S5, S7) hold Turquoise Lozenges. Restore full D8 symmetry!','完好偶数区（S0、S2）为钴蓝风筝砖，完好奇数区（S5、S7）为绿松石菱形砖。点击四槽循环切砖复原 D8 对称！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 2. inspectCopperEwer
    if (ov === 'inspectCopperEwer') {
      const forged = has('r39_ewer_filled');
      const ready = (state.selected === 'copperEwer' && state.inv.includes('bronzeDipper')) || (state.selected === 'bronzeDipper' && state.inv.includes('copperEwer'));
      return combineBox(
        '🫖 Fez Hammered Copper Ewer & Thermal Water', '🫖 非斯锤纹紫铜水壶注水',
        'r39_combineEwer', forged ? 'prop_steaming_ewer' : 'prop_copper_ewer', forged, ready,
        'BOILING THERMAL SPRING WATER DECANTED!', '滚烫温泉水已精准注入紫铜细口水壶！',
        'Empty hammered copper ewer — needs boiling spring water from Bronze Dipper', '锤纹紫铜细口水壶空空如也——缺少滚烫热泉水',
        '✋ Ready — tap the copper ewer above to pour from the Hot-Water Bronze Dipper!', '✋ 齐备 — 点击上方紫铜水壶倾注热泉水青铜水瓢！',
        'Pick Hot-Water Dipper from your right toolbox first, then tap the copper ewer above.', '请先在右侧工具箱选中「热泉水青铜水瓢」，再点击上方紫铜水壶注水。'
      );
    }

    // 3. r39MirrorCipher
    if (ov === 'r39MirrorCipher') {
      const steamed = has('r39_steamed'), unpinned = has('r39_door_unpinned');
      const starPath = (pts, cx, cy, rO, rI) => {
        const arr = [];
        for (let k = 0; k < pts * 2; k++) {
          const r = k % 2 === 0 ? rO : rI;
          const a = (-Math.PI / 2) + (k * Math.PI / pts);
          arr.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
        }
        return arr.join(' ');
      };
      const mirrorStars = [12, 6, 8, 5];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🪞 ${L('Arch Mirror Reflection & Cedar Door Polygon Dials','拱门银镜雾纹与雪松门星形转盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 360 112" style="width:100%;max-width:360px;height:112px;border-radius:10px;background:${steamed?'#26343d':'#111827'};border:1.8px solid ${steamed?'#7dd3fc':'#64748b'};">
            <text x="180" y="18" text-anchor="middle" fill="${steamed?'#bae6fd':'#94a3b8'}" font-size="9.5" font-weight="900" font-family="monospace">${steamed ? L('FOGGED MIRROR (FACING OPPOSITE CEDAR DOOR · L → R)','浓雾银镜（正对雪松门反射 · 从左至右）') : L('DRY SILVERED MIRROR — NO CONDENSATION GLYPHS YET','干燥银镜 — 尚未起雾显影')}</text>
            ${steamed ? mirrorStars.map((n, idx) => {
              const cx = 56 + idx * 82;
              return `<circle cx="${cx}" cy="62" r="28" fill="rgba(186,230,253,.14)" stroke="#7dd3fc" stroke-width="1.4" stroke-dasharray="3 2"/>
                <polygon points="${starPath(n, cx, 62, 20, 9)}" fill="none" stroke="#fef08a" stroke-width="1.8"/>
                <text x="${cx}" y="102" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900" font-family="monospace">${n}-★</text>`;
            }).join('') : `<text x="180" y="66" text-anchor="middle" fill="#94a3b8" font-size="11.5" font-family="monospace">${L('Pour Steaming Copper Ewer onto the basalt brazier first!','请先将滚烫紫铜水壶倒在玄武岩炭火盆上生雾！')}</text>`}
          </svg>
          <div style="width:100%;font-size:10px;font-weight:800;letter-spacing:1.2px;color:var(--gold);text-align:center;">${L('PHYSICAL CEDAR DOOR DIALS (LEFT D1 → RIGHT D4)','雪松格栅门实体转盘（左 D1 → 右 D4）')}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;width:100%;">
            ${state.r39DoorDials.map((val, i) => `<div style="padding:8px 4px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${unpinned?'#4ade80':'rgba(229,184,105,.4)'};text-align:center;">
              <div style="font-size:9.5px;color:var(--muted);font-weight:800;">D${i+1}</div>
              <svg viewBox="0 0 60 60" style="width:48px;height:48px;margin:2px auto;display:block;">
                <polygon points="${starPath(val, 30, 30, 23, 10)}" fill="${unpinned?'rgba(74,222,128,.25)':'rgba(229,184,105,.22)'}" stroke="${unpinned?'#4ade80':'#fde047'}" stroke-width="2"/>
                <text x="30" y="34" text-anchor="middle" fill="#fff" font-size="12" font-weight="900" font-family="monospace">${val}</text>
              </svg>
              <div style="display:flex;gap:4px;">
                <button class="top-btn" style="flex:1;padding:0;justify-content:center;" data-act="r39Dial:${i}:-1" ${unpinned?'disabled':''}>◄</button>
                <button class="top-btn" style="flex:1;padding:0;justify-content:center;" data-act="r39Dial:${i}:1" ${unpinned?'disabled':''}>►</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${unpinned ? L('✓ 5 · 8 · 6 · 12 accepted — iron ring pin released! Slide the cedar bar on the door!','✓ 5 · 8 · 6 · 12 校验通过 —— 铁插销已脱开！返回雪松门滑开门栓！') : L('The mirror hangs directly opposite the door, inverting left-to-right chirality. Set physical dials D1 → D4 accordingly!','银镜正对雪松门悬挂，反射呈左右镜像翻转。将镜中星形顺序左右倒置拨入实体转盘 D1 → D4！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 40 OVERLAYS (3) =====
    // 4. r40SpiceMatrix
    if (ov === 'r40SpiceMatrix') {
      const seq = state.r40SpiceSeq, solved = has('r40_spice_solved');
      const urns = [
        { id:1, num:'I', col:'#eab308', hue:L('Golden-Yellow','金黄粉末'), note:L('Earthy-Peppery','土香辛辣'), name:L('Turmeric','姜黄') },
        { id:2, num:'II', col:'#dc2626', hue:L('Crimson Threads','绯红花丝'), note:L('Honey-Floral','蜜甜花香'), name:L('Saffron','藏红花') },
        { id:3, num:'III', col:'#4d7c0f', hue:L('Sage-Green Pods','青绿豆荚'), note:L('Camphor-Citrus','清凉柑橘'), name:L('Cardamom','绿豆蔻') },
        { id:4, num:'IV', col:'#881337', hue:L('Dark Ruby Berries','暗红宝石粒'), note:L('Sharp Lemon-Tart','酸爽柠檬'), name:L('Sumac','盐肤木') }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🏺 ${L('4-Cup Ottoman Spice Censer Matrix','奥斯曼四杯熏香炉香料矩阵')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:9px;background:rgba(229,184,105,.12);border:1.3px solid rgba(229,184,105,.45);text-align:center;font-family:monospace;font-size:10.5px;color:var(--gold);">
            ${L('CENSER TILE ORDER: TART-RUBY → FLORAL-CRIMSON → CITRUS-GREEN → EARTHY-GOLD','熏香炉瓷砖序：酸爽暗红 → 花香绯红 → 柑橘青绿 → 土香金黄')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;width:100%;">
            ${urns.map(u => {
              const picked = seq.includes(u.id);
              return `<button class="top-btn" style="height:82px;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:8px 10px;${picked?'background:rgba(74,222,128,.16);border-color:#4ade80;':''}" data-act="r40Spoon:${u.id}" ${solved||picked?'disabled':''}>
                <div style="display:flex;align-items:center;gap:6px;width:100%;">
                  <span style="width:14px;height:14px;border-radius:50%;background:${u.col};border:1.5px solid #fef08a;display:inline-block;"></span>
                  <strong style="font-size:13px;color:var(--gold);">${L('Urn','铜瓮')} ${u.num}</strong>
                  <span style="margin-left:auto;font-size:10px;color:#cbd5e1;">${u.name}</span>
                </div>
                <div style="font-size:10.5px;color:#f8fafc;">${u.hue}</div>
                <div style="font-size:10px;color:var(--muted);">${u.note}</div>
              </button>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:11.5px;color:${solved?'#4ade80':'var(--gold)'};text-align:center;">
            ${solved ? L('✓ IV → II → III → I burned fragrant — censer drawer sprang open!','✓ IV → II → III → I 投料香气升腾 —— 熏香炉暗屉弹开！') : `${L('Spooned','已投铜瓮')} (${seq.length}/4): ${seq.length ? seq.map(n=>['','I','II','III','IV'][n]).join(' → ') : '—'}`}
          </div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-secondary" data-act="r40SpiceReset">${L('Reset','清空')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 5. r40OttomanScale
    if (ov === 'r40OttomanScale') {
      const weights = [400, 200, 145, 115, 90, 45];
      const bowlIn = has('r40_bowl_in'), w145In = has('r40_w145_in'), solved = has('r40_scale_solved');
      const rightSum = weights.reduce((s, w, i) => s + (state.r40Weights[i] ? w : 0), 0);
      const leftW = bowlIn ? 460 : 0;
      const tilt = Math.max(-18, Math.min(18, (rightSum - leftW) * 0.055));
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>⚖️ ${L('Ottoman Dirhem Brass Balance Scale','奥斯曼迪拉姆双盘黄铜天平')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.4);font-family:monospace;font-size:10.5px;text-align:center;color:var(--gold);">
            1 OKA = 400 DIRHEMS &nbsp;|&nbsp; ${L('ROYAL BLEND','御用配方')}: 0.25 + 0.10 + 0.35 + 0.45 = 1.15 OKA
          </div>
          <svg viewBox="0 0 340 132" style="width:100%;max-width:340px;height:132px;border-radius:10px;background:#16120d;border:1.5px solid ${solved?'#4ade80':'#d4a046'};">
            <rect x="163" y="26" width="14" height="86" rx="4" fill="#785327"/>
            <rect x="122" y="106" width="96" height="14" rx="5" fill="#92632b"/>
            <g transform="rotate(${tilt.toFixed(1)} 170 38)">
              <line x1="58" y1="38" x2="282" y2="38" stroke="#e5b869" stroke-width="5" stroke-linecap="round"/>
              <line x1="72" y1="38" x2="72" y2="76" stroke="#a8a29e" stroke-width="1.5"/>
              <path d="M 42 76 Q 72 94 102 76 Z" fill="${bowlIn?'#b45309':'#3f3f46'}" stroke="#e5b869" stroke-width="2"/>
              <text x="72" y="70" text-anchor="middle" fill="#fde68a" font-size="9.5" font-weight="900" font-family="monospace">${bowlIn?'1.15 OKA':L('EMPTY','空盘')}</text>
              <line x1="268" y1="38" x2="268" y2="76" stroke="#a8a29e" stroke-width="1.5"/>
              <path d="M 238 76 Q 268 94 298 76 Z" fill="#52525b" stroke="#e5b869" stroke-width="2"/>
              <text x="268" y="70" text-anchor="middle" fill="${solved?'#4ade80':'#fef08a'}" font-size="10.5" font-weight="900" font-family="monospace">${rightSum} d</text>
            </g>
            <circle cx="170" cy="38" r="7" fill="#fde047" stroke="#451a03" stroke-width="2"/>
            <text x="170" y="126" text-anchor="middle" fill="${solved?'#4ade80':'#fde68a'}" font-size="10" font-weight="900" font-family="monospace">${solved ? L('✓ BEAM HORIZONTAL (460 = 460 DIRHEMS)','✓ 横梁水平锁定（460 = 460 迪拉姆）') : (bowlIn ? `${L('RIGHT PAN','右盘总重')}: ${rightSum} dirhems` : L('Seat Sealed Royal Spice Bowl on Left Pan first!','先将「1.15奥卡御用香料碗」放上左盘！'))}</text>
          </svg>
          ${(!bowlIn || !w145In) ? `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            ${!bowlIn ? `<button class="top-btn" data-act="r40_seatBowl">🥣 ${L('Seat Royal Spice Bowl','放上御用香料碗')}</button>` : ''}
            ${!w145In ? `<button class="top-btn" data-act="r40_seatWeight145">⚖️ ${L('Add 145-Dirhem Weight','放入145迪拉姆砝码')}</button>` : ''}
          </div>` : ''}
          <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:5px;width:100%;">
            ${weights.map((w, i) => {
              const on = state.r40Weights[i];
              const locked = i === 2 && !w145In;
              return `<button class="top-btn" style="height:64px;flex-direction:column;justify-content:center;gap:3px;padding:4px 2px;${on?'background:rgba(74,222,128,.22);border-color:#4ade80;':''}${locked?'opacity:.45;':''}" data-act="r40Wt:${i}" ${solved?'disabled':''}>
                <strong style="font-family:monospace;font-size:13px;color:${on?'#4ade80':'var(--gold)'};">${w}</strong>
                <span style="font-size:8.5px;color:var(--muted);">${locked ? L('NEED','缺') : (on ? L('ON','上盘') : L('OFF','取下'))}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${solved ? L('✓ Balanced! Scale plinth drawer popped open with Hollow Screw-Key Barrel!','✓ 配平成功！天平底座弹出奥斯曼空心钥管！') : L('Convert 1.15 Oka into dirhems and choose the unique bell-weight subset that levels the brass beam!','将 1.15 奥卡换算为迪拉姆，挑选唯一能使横梁水平的黄铜砝码组合！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 6. inspectOttomanKey
    if (ov === 'inspectOttomanKey') {
      const forged = has('r40_key_forged');
      const ready = (state.selected === 'screwKeyBarrel' && state.inv.includes('ottomanKeyBit')) || (state.selected === 'ottomanKeyBit' && state.inv.includes('screwKeyBarrel'));
      return combineBox(
        '🗝️ Ottoman Cylindrical Screw-Key Assembly', '🗝️ 奥斯曼圆柱螺旋锁钥匙拼装',
        'r40_combineKey', forged ? 'prop_ottoman_key' : 'prop_screw_barrel', forged, ready,
        'REVERSE-THREAD KEY BIT LOCKED IN BARREL!', '反螺纹黄铜钥匙齿端已旋紧进空心钥管！',
        'Hollow cylindrical barrel — missing Threaded Brass Key Bit', '奥斯曼空心钥管内部空缺——缺少螺纹黄铜钥匙齿端',
        '✋ Ready — tap the barrel above to thread the Brass Key Bit inside!', '✋ 齐备 — 点击上方空心钥管旋入螺纹黄铜钥匙齿端！',
        'Pick Threaded Key Bit from your right toolbox first, then tap the barrel above.', '请先在右侧工具箱选中「螺纹黄铜钥匙齿端」，再点击上方空心钥管组装。'
      );
    }

    // ===== ROOM 41 OVERLAYS (3) =====
    // 7. inspectFunzutsu
    if (ov === 'inspectFunzutsu') {
      const forged = has('r41_tube_loaded');
      const ready = (state.selected === 'bambooTube' && state.inv.includes('goldPowder')) || (state.selected === 'goldPowder' && state.inv.includes('bambooTube'));
      return combineBox(
        '🎋 Kyoto Maki-e Gold Funzutsu Assembly', '🎋 京都金莳绘粉筒装填',
        'r41_combineFunzutsu', forged ? 'prop_funzutsu' : 'prop_bamboo_tube', forged, ready,
        '24K FINE GOLD KINPUN LOADED IN BAMBOO TUBE!', '极细 24K 金粉已装入丝网竹制莳绘粉筒！',
        'Empty silk-capped bamboo tube — needs Packet of Fine Gold Kinpun', '空竹制粉筒——需填入极细金粉包',
        '✋ Ready — tap the bamboo tube above to pour Fine Gold Kinpun inside!', '✋ 齐备 — 点击上方竹筒倒入极细金粉包！',
        'Pick Fine Gold Kinpun from your right toolbox first, then tap the bamboo tube above.', '请先在右侧工具箱选中「极细金粉包（金粉）」，再点击上方竹制粉筒填装。'
      );
    }

    // 8. r41MakieStencil
    if (ov === 'r41MakieStencil') {
      const aligned = has('r41_stencil_aligned'), dusted = has('r41_makie_dusted');
      const layers = [
        { name:L('Layer 1 · Pine','第一层 · 松针'), col:'#22c55e', deg:state.r41Angles[0], sym:'🌲' },
        { name:L('Layer 2 · Waves','第二层 · 海浪'), col:'#38bdf8', deg:state.r41Angles[1], sym:'🌊' },
        { name:L('Layer 3 · Cranes','第三层 · 飞鹤'), col:'#fbbf24', deg:state.r41Angles[2], sym:'🦢' }
      ];
      const degCard = (d) => d === 0 ? 'N 0°' : (d === 90 ? 'E 90°' : (d === 180 ? 'S 180°' : 'W 270°'));
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>✨ ${L('3-Layer Katazome Maki-e Stencil Rig','三层和纸金莳绘型纸对位架')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 220 220" style="width:205px;height:205px;border-radius:12px;background:#140f0c;border:2px solid ${dusted?'#fde047':(aligned?'#4ade80':'#b48430')};">
            <text x="110" y="16" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="900">N 0°</text>
            <text x="204" y="114" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="900">E 90°</text>
            <text x="110" y="212" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="900">S 180°</text>
            <text x="18" y="114" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-weight="900">W 270°</text>
            ${layers.map((ly, i) => {
              const r = 74 - i * 16;
              return `<g transform="rotate(${ly.deg} 110 110)">
                <circle cx="110" cy="110" r="${r}" fill="none" stroke="${ly.col}" stroke-width="2.5" stroke-dasharray="10 4" opacity="0.9"/>
                <path d="M 103 ${110-r} A 7 7 0 0 1 117 ${110-r} Z" fill="${ly.col}"/>
              </g>`;
            }).join('')}
            <circle cx="110" cy="110" r="30" fill="${dusted?'rgba(250,204,21,.22)':'#1c1917'}" stroke="${dusted?'#fde047':'#d4a046'}" stroke-width="1.8"/>
            <text x="110" y="${dusted?106:114}" text-anchor="middle" fill="${dusted?'#fde047':'#e7e5e4'}" font-size="${dusted?10:11}" font-weight="900" font-family="monospace">${dusted ? '74% RH' : (aligned ? 'ALIGN ✓' : 'PIN')}</text>
            ${dusted ? `<text x="110" y="121" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900" font-family="monospace">24°C</text>` : ''}
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;width:100%;">
            ${layers.map((ly, i) => `<button class="top-btn" style="height:74px;flex-direction:column;justify-content:center;gap:4px;padding:6px;border-color:${ly.col};" data-act="r41Rot:${i}" ${aligned?'disabled':''}>
              <strong style="font-size:11px;color:${ly.col};">${ly.sym} ${ly.name}</strong>
              <span style="font-family:monospace;font-size:13px;font-weight:900;color:#fff;">${degCard(ly.deg)}</span>
              <span style="font-size:9px;color:var(--muted);">+90° ↻</span>
            </button>`).join('')}
          </div>
          <div style="font-size:11.5px;color:${dusted?'#fde047':'var(--muted)'};text-align:center;">
            ${dusted ? L('✓ Gold urushi prescription revealed: 74% RH · 24°C! Set the Hinoki Muro Curing Cabinet accordingly.','✓ 金莳绘显出荫室阴干配方：74% RH · 24°C！前往桧木荫室调节炭火与水盘。') : (aligned ? L('✓ Half-moon seals aligned! Close & dust the board with your Loaded Gold-Dusting Funzutsu!','✓ 三层半月对位印记齐平！关闭窗口并拿起「装金粉的莳绘粉筒」在案台撒金！') : L('Match the tokonoma scroll cardinal directions for Pine, Waves, and Cranes in 90° steps.','对照壁龛挂轴所示松、浪、鹤三景方位，按 90° 步进旋转三层和纸型纸。'))}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 9. r41MuroBox
    if (ov === 'r41MuroBox') {
      const c = state.r41Charcoal, w = state.r41WaterTrays, solved = has('r41_muro_solved');
      const temp = 16 + 2 * c, rh = 45 - c + 11 * w;
      const tempOk = temp === 24, rhOk = rh === 74;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>🌡️ ${L('Hinoki Muro Lacquer Curing Cabinet','桧木荫室耦合温湿度柜')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.4);font-family:monospace;font-size:10px;text-align:center;color:var(--gold);">
            ${L('AMBIENT: 16°C · 45% RH | CHARCOAL: +2°C, −1% RH | WATER TRAY: +11% RH, 0°C','环境基准：16°C · 45% RH ｜ 备长炭：+2°C, −1% RH ｜ 湿水盘：+11% RH, 0°C')}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;">
            <div style="padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid ${tempOk?'#4ade80':'rgba(251,146,60,.45)'};text-align:center;">
              <div style="font-size:10px;color:var(--muted);">${L('MURO TEMPERATURE','荫室温度')}</div>
              <div style="font-family:monospace;font-size:26px;font-weight:900;color:${tempOk?'#4ade80':'#fb923c'};margin:4px 0;">${temp}°C</div>
              <div style="font-size:10px;color:var(--muted);">${L('Binchotan Charcoal','备长炭条')}: <strong>${c}</strong> / 6</div>
              <div style="display:flex;gap:6px;margin-top:8px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r41Muro:c:-1" ${solved?'disabled':''}>−1</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r41Muro:c:1" ${solved?'disabled':''}>+1</button>
              </div>
            </div>
            <div style="padding:10px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid ${rhOk?'#4ade80':'rgba(56,189,248,.45)'};text-align:center;">
              <div style="font-size:10px;color:var(--muted);">${L('RELATIVE HUMIDITY','相对湿度')}</div>
              <div style="font-family:monospace;font-size:26px;font-weight:900;color:${rhOk?'#4ade80':'#38bdf8'};margin:4px 0;">${rh}%</div>
              <div style="font-size:10px;color:var(--muted);">${L('Damp Cypress Trays','湿桧木水盘')}: <strong>${w}</strong> / 6</div>
              <div style="display:flex;gap:6px;margin-top:8px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r41Muro:w:-1" ${solved?'disabled':''}>−1</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r41Muro:w:1" ${solved?'disabled':''}>+1</button>
              </div>
            </div>
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ 24°C & 74% RH reached (4 Charcoal, 3 Trays) — muro cabinet unlatched with Cured Lacquer Peg!','✓ 达成 24°C / 74% RH（4 炭 3 水盘）—— 桧木荫室弹开露出阴干黑金漆隔扇栓！') : L('Note that every Binchotan charcoal stick dries humidity by −1% RH as it heats by +2°C.','注意每添 1 根备长炭在升温 +2°C 的同时会让湿度下降 1% RH。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 42 OVERLAYS (3) =====
    // 10. r42PrayerWheels
    if (ov === 'r42PrayerWheels') {
      const solved = has('r42_wheels_solved');
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>☸️ ${L('5-Wheel Cyclic Mantra Chain (GF(2))','五座闭环铜链鎏金转经筒')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 340 96" style="width:100%;max-width:340px;height:96px;border-radius:10px;background:#1c110d;border:1.5px solid ${solved?'#4ade80':'#d4a046'};">
            <path d="M 38 48 L 302 48" stroke="#b48430" stroke-width="4" stroke-dasharray="6 3"/>
            <path d="M 38 48 C 12 48, 12 84, 170 84 C 328 84, 328 48, 302 48" fill="none" stroke="#d4a046" stroke-width="2.5" stroke-dasharray="5 3"/>
            <text x="170" y="79" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="800" font-family="monospace">${L('ENDLESS BRASS CHAIN · W5 WRAPS TO W1','闭环黄铜传动链 · W5 首尾联动 W1')}</text>
            ${state.r42Wheels.map((open, i) => {
              const cx = 42 + i * 64;
              return `<rect x="${cx-20}" y="16" width="40" height="44" rx="8" fill="${open?'#b45309':'#292524'}" stroke="${open?'#fde047':'#78716c'}" stroke-width="2"/>
                <text x="${cx}" y="38" text-anchor="middle" font-size="16">${open?'🪷':'🌑'}</text>
                <text x="${cx}" y="54" text-anchor="middle" fill="${open?'#fef08a':'#a8a29e'}" font-size="9" font-weight="900" font-family="monospace">W${i+1}</text>`;
            }).join('')}
          </svg>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${state.r42Wheels.map((open, i) => `<button class="top-btn" style="height:68px;flex-direction:column;justify-content:center;gap:4px;padding:4px;${open?'background:rgba(250,204,21,.2);border-color:#fde047;':''}" data-act="r42Wheel:${i}" ${solved?'disabled':''}>
              <strong style="font-size:13px;color:var(--gold);">W${i+1}</strong>
              <span style="font-size:10px;color:#fff;">${open ? L('OPEN','绽放') : L('BUD','合蕾')}</span>
              <span style="font-size:8.5px;color:var(--muted);">↻ FLIP</span>
            </button>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ All five Open Lotuses aligned — Carved Peachwood Striker Shaft unlatched!','✓ 五座鎏金莲花齐绽 —— 下方暗格弹出雕花桃木敲棒柄！') : L('Spinning any wheel flips itself and its two cyclic neighbors (W5 wraps back to W1). Open all 5 lotuses!','转动任一经筒会同步翻转自身及左右相邻两筒（W5 与 W1 首尾相连）。令五朵莲花全部绽放！')}</div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-secondary" data-act="r42WheelReset">${L('Reset','复位')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // 11. inspectSingingMallet
    if (ov === 'inspectSingingMallet') {
      const forged = has('r42_mallet_built');
      const ready = (state.selected === 'strikerShaft' && state.inv.includes('suedeHead')) || (state.selected === 'suedeHead' && state.inv.includes('strikerShaft'));
      return combineBox(
        '🥁 Himalayan Singing-Bowl Mallet Assembly', '🥁 喜马拉雅颂钵敲击木槌拼装',
        'r42_combineMallet', forged ? 'prop_singing_mallet' : 'prop_mallet_shaft', forged, ready,
        'SUEDE MALLET HEAD PEGGED TO PEACHWOOD SHAFT!', '鹿皮颂钵锤头已牢牢榫接在桃木柄上！',
        'Tapered peachwood mortise — missing Suede-Wrapped Mallet Head', '雕花桃木柄端缺鹿皮包头颂钵锤头',
        '✋ Ready — tap the shaft above to peg on the Suede Mallet Head!', '✋ 齐备 — 点击上方桃木棒柄装上鹿皮颂钵锤头！',
        'Pick Suede Mallet Head from your right toolbox first, then tap the shaft above.', '请先在右侧工具箱选中「鹿皮颂钵锤头」，再点击上方桃木柄拼装。'
      );
    }

    // 12. r42SingingBowls
    if (ov === 'r42SingingBowls') {
      const bowls = [240, 300, 320, 360, 480];
      const poised = has('r42_mallet_poised'), solved = has('r42_bowls_solved'), scrollRead = has('r42_scroll_unrolled');
      const seq = state.r42BowlSeq;
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🔔 ${L('Hammered Bronze Singing Bowls','锻打铜颂钵泛音共振锁')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.4);font-family:monospace;font-size:10.5px;text-align:center;color:var(--gold);">
            ${scrollRead ? L('YAK SCROLL (F₀ = 240 Hz): Fifth (3:2) → Major Third (5:4) → Octave (2:1) → Fourth (4:3)','密卷音程（基音 F₀ = 240 Hz）：五度(3:2) → 大三度(5:4) → 八度(2:1) → 四度(4:3)') : L('Unroll the Yak-Leather Scroll beside the altar butter lamps to reveal the 4 harmonic ratios!','先在供桌酥油灯旁摊开「牦牛皮泛音密卷」查阅四步纯律音程比！')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;">
            ${bowls.map((hz, i) => {
              const r = 24 - i * 2;
              const hit = seq.includes(hz);
              return `<button class="top-btn" style="height:92px;flex-direction:column;justify-content:center;gap:4px;padding:6px 2px;${hit?'background:rgba(250,204,21,.22);border-color:#fde047;':''}" data-act="r42Bowl:${hz}" ${solved||!poised?'disabled':''}>
                <svg viewBox="0 0 60 44" style="width:52px;height:38px;">
                  <ellipse cx="30" cy="14" rx="${r}" ry="6" fill="#d97706" stroke="#fef08a" stroke-width="1.5"/>
                  <path d="M ${30-r} 14 Q 30 42 ${30+r} 14 Z" fill="#92400e" stroke="#f59e0b" stroke-width="1.5"/>
                </svg>
                <strong style="font-family:monospace;font-size:12px;color:#fff;">${hz} Hz</strong>
              </button>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:11.5px;color:${solved?'#4ade80':'var(--gold)'};text-align:center;">
            ${solved ? L('✓ 360 → 300 → 480 → 320 Hz resonated — reed latch opened Iron Dorje Key!','✓ 360 → 300 → 480 → 320 Hz 泛音共振 —— 簧片锁弹开露出精铁金刚杵钥匙！') : (poised ? `${L('Struck','已敲序列')} (${seq.length}/4): ${seq.length ? seq.map(h=>h+' Hz').join(' → ') : '—'}` : L('Poise the Assembled Singing-Bowl Mallet on the bowls first!','请先拼装并将「组装颂钵敲击木槌」悬于铜颂钵上方！'))}
          </div>
          <div style="display:flex;gap:10px;">
            ${!solved ? `<button class="btn-secondary" data-act="r42BowlReset">${L('Reset','重置')}</button>` : ''}
            <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
          </div>
        </div>
      </div></div>`;
    }

    // ===== ROOM 43 OVERLAYS (3) =====
    // 13. inspectPapyrusShard
    if (ov === 'inspectPapyrusShard') {
      const forged = has('r43_shard_sized');
      const ready = (state.selected === 'papyrusShard4' && state.inv.includes('sizingBrush')) || (state.selected === 'sizingBrush' && state.inv.includes('papyrusShard4'));
      return combineBox(
        '📜 Archival Gum-Arabic Papyrus Sizing', '📜 莎草纸碎片阿拉伯树胶涂胶',
        'r43_combineShard', forged ? 'prop_mended_shard' : 'prop_papyrus_shard', forged, ready,
        'GUM-ARABIC COATED ON RECTO/VERSO FIBERS!', '莎草纸碎片 4 边缘纤维已均匀刷涂阿拉伯树胶！',
        'Frayed Middle Kingdom papyrus edge — needs Gum-Arabic Archival Brush', '残缺莎草纸碎片 4 边缘散裂——缺少阿拉伯树胶修复毛刷',
        '✋ Ready — tap the shard above to coat with the Gum-Arabic Brush!', '✋ 齐备 — 点击上方碎片用阿拉伯树胶毛刷均匀涂胶！',
        'Pick Gum-Arabic Brush from your right toolbox first, then tap the shard above.', '请先在右侧工具箱选中「阿拉伯树胶毛刷」，再点击上方莎草纸碎片涂胶。'
      );
    }

    // 14. r43LightTable
    if (ov === 'r43LightTable') {
      const sh4In = has('r43_shard4_in'), lit = has('r43_lighttable_lit');
      const corners = [L('Shard 1 (TL)','碎片 1（左上）'), L('Shard 2 (TR)','碎片 2（右上）'), L('Shard 3 (BL)','碎片 3（左下）'), L('Shard 4 (BR)','碎片 4（右下）')];
      const glyphs = ['𓇳 𓏤', '𓈖 𓊵', '𓋹 𓍑', '𓅃 𓇋'];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>💡 ${L('Glass Papyrus Light-Table Registration','透光玻璃台王名圈拼合校准')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:340px;padding:12px;border-radius:12px;background:${lit?'rgba(245,158,11,.24)':'#171512'};border:2px solid ${lit?'#fbbf24':'#78716c'};">
            ${state.r43Shards.map((ang, i) => {
              const missing = i === 3 && !sh4In;
              const ok = !missing && ang === 0;
              return `<button class="top-btn" style="height:106px;flex-direction:column;justify-content:center;gap:4px;padding:6px;background:${missing?'rgba(0,0,0,.45)':(ok?'rgba(245,158,11,.22)':'rgba(217,119,6,.12)')};border-color:${ok?'#fbbf24':'rgba(255,255,255,.22)'};" data-act="${missing?'r43_placeShard4':'r43Shard:'+i}" ${lit?'disabled':''}>
                ${missing ? `<span style="font-size:11px;color:#fca5a5;">${L('MISSING SHARD 4','空缺碎片 4')}</span><span style="font-size:9.5px;color:var(--muted);">${L('Seat Gum-Sized Shard 4','放入涂胶碎片 4')}</span>` : `<svg viewBox="0 0 90 54" style="width:86px;height:52px;">
                  <g transform="rotate(${ang} 45 27)">
                    <rect x="6" y="4" width="78" height="46" rx="5" fill="#d6b479" stroke="#78350f" stroke-width="1.5"/>
                    <line x1="10" y1="14" x2="80" y2="14" stroke="#92400e" stroke-width="1" opacity="0.6"/>
                    <line x1="10" y1="27" x2="80" y2="27" stroke="#92400e" stroke-width="1" opacity="0.6"/>
                    <line x1="10" y1="40" x2="80" y2="40" stroke="#92400e" stroke-width="1" opacity="0.6"/>
                    <text x="45" y="33" text-anchor="middle" fill="#451a03" font-size="14" font-weight="900">${glyphs[i]}</text>
                  </g>
                </svg>
                <span style="font-family:monospace;font-size:10px;color:${ok?'#4ade80':'var(--gold)'};">${corners[i]} · ${ang}°</span>`}
              </button>`;
            }).join('')}
          </div>
          ${lit ? `<div class="paper-note" style="padding:10px 14px;font-size:12px;width:100%;">
            <div style="font-size:10px;font-weight:900;letter-spacing:1.2px;color:#92400e;margin-bottom:4px;">✨ ${L('TRANSLUCENT VERSO FLOOD DECREE (BACKLIT)','透光显影背面王室尼罗河诏令')}</div>
            <div style="font-family:monospace;font-size:11.5px;line-height:1.65;color:#451a03;">
              • ${L('Royal Plenty Flood','丰收洪峰水位')}: <strong>16 Cubits, 3 Palms, 2 Fingers</strong><br/>
              • ${L('Low-Water Datum','枯水基准水位')}: <strong>9 Cubits, 5 Palms, 3 Fingers</strong><br/>
              • ${L('Guardian Seal','守护神铭文')}: <strong>"${L('SEALED IN THE WEST UNDER FALCON WINGS','封于西方隼翼之下')}"</strong>
            </div>
          </div>` : `<div style="font-size:11.5px;color:var(--muted);text-align:center;">${sh4In ? L('Rotate all 4 papyrus shards (+90°) so horizontal recto grain aligns at 0° to switch on the amber under-glass lamp!','点击碎片顺时针旋转 +90°，使四片水平莎草纤维与王名圈全部归 0° 即可开启琥珀背光！') : L('Seat the Gum-Sized Papyrus Shard 4 into the bottom-right slot first!','请先将「涂胶莎草纸碎片4」放入右下角空位！')}</div>`}
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 15. r43Nilometer
    if (ov === 'r43Nilometer') {
      const [cub, plm, fng] = state.r43Nilometer;
      const solved = has('r43_nilometer_solved');
      const units = [
        { lbl:L('ROYAL CUBITS','皇家肘 (0–16)'), val:cub, max:16 },
        { lbl:L('PALMS','掌 (0–6)'), val:plm, max:6 },
        { lbl:L('FINGERS','指 (0–3)'), val:fng, max:3 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:480px;">
        <div class="modal-hd"><strong>🏛️ ${L('Limestone Nilometer Flood-Rise Scale','石灰岩尼罗河涨水尺浮雕')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.3px solid rgba(229,184,105,.45);font-family:monospace;font-size:10.5px;text-align:center;color:var(--gold);">
            1 ROYAL CUBIT = 7 PALMS &nbsp;|&nbsp; 1 PALM = 4 FINGERS<br/>
            <span style="color:#e2e8f0;">${L('INUNDATION RISE = ROYAL PLENTY − LOW-WATER DATUM','涨水幅度 = 丰收洪峰 − 枯水基准')}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${units.map((u, i) => `<div style="padding:10px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.5px solid ${solved?'#4ade80':'rgba(229,184,105,.4)'};text-align:center;">
              <div style="font-size:9.5px;font-weight:800;color:var(--gold);">${u.lbl}</div>
              <div style="font-family:monospace;font-size:28px;font-weight:900;color:${solved?'#4ade80':'#fff'};margin:6px 0;">${u.val}</div>
              <div style="display:flex;gap:5px;">
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r43Nilo:${i}:-1" ${solved?'disabled':''}>−1</button>
                <button class="top-btn" style="flex:1;justify-content:center;" data-act="r43Nilo:${i}:1" ${solved?'disabled':''}>+1</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ 6 Cubits · 4 Palms · 3 Fingers verified — limestone recess yielded Carved Scarab Seal Stamp!','✓ 6 肘 · 4 掌 · 3 指精确通过 —— 石灰岩暗龛弹出雕花圣甲虫印章！') : L('Subtract using ancient Egyptian mixed-radix borrowing (base-7 palms, base-4 fingers — NOT base-10!).','请严格按古埃及七进制（掌）与四进制（指）借位减法推算涨水幅度，切勿按十进制计算！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 44 OVERLAYS (3) =====
    // 16. r44EquinoxDial
    if (ov === 'r44EquinoxDial') {
      const rodIn = has('r44_rod_in'), solved = has('r44_sundial_solved');
      const rings = [
        { lbl:L('Summer Solstice (S)','夏至正午 (S)'), col:'#f59e0b', r:74 },
        { lbl:L('Equinox (E)','春秋分 (E)'), col:'#fbbf24', r:54 },
        { lbl:L('Winter Solstice (W)','冬至正午 (W)'), col:'#38bdf8', r:34 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>☀️ ${L('Petra Sun-Slit Solstice Altitude Dial','佩特拉三节气正午日高圆盘')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(245,158,11,.13);border:1.2px solid rgba(245,158,11,.45);font-family:monospace;font-size:10.5px;text-align:center;color:#fde68a;">
            PETRA φ = 30° N &nbsp;|&nbsp; TILT ε = 23° &nbsp;|&nbsp; E = 90° − φ &nbsp;|&nbsp; S/W = E ± ε
          </div>
          <svg viewBox="0 0 220 128" style="width:220px;height:128px;border-radius:10px;background:#1c130f;border:1.5px solid ${solved?'#4ade80':'#d97706'};">
            <line x1="20" y1="108" x2="200" y2="108" stroke="#92400e" stroke-width="2"/>
            ${rings.map((rg, i) => {
              const deg = state.r44SunRings[i];
              const rad = (-deg) * Math.PI / 180;
              const x2 = 110 + rg.r * Math.cos(rad), y2 = 108 + rg.r * Math.sin(rad);
              return `<path d="M ${110-rg.r} 108 A ${rg.r} ${rg.r} 0 0 1 ${110+rg.r} 108" fill="none" stroke="${rg.col}" stroke-width="2" opacity="0.45"/>
                <line x1="110" y1="108" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${rg.col}" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.5" fill="${rg.col}" stroke="#1c130f" stroke-width="1.2"/>`;
            }).join('')}
            <circle cx="110" cy="108" r="6" fill="${rodIn?'#fde047':'#57534e'}"/>
            <text x="110" y="122" text-anchor="middle" fill="${solved?'#4ade80':'#fde68a'}" font-size="9.5" font-weight="900" font-family="monospace">${solved ? '83° · 60° · 37° ALIGNED ✓' : (rodIn ? `${state.r44SunRings[0]}° · ${state.r44SunRings[1]}° · ${state.r44SunRings[2]}°` : L('SEAT BRONZE GNOMON ROD FIRST','先插入青铜日晷立表针'))}</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;width:100%;">
            ${rings.map((rg, i) => `<div style="padding:8px 5px;border-radius:10px;background:rgba(255,255,255,.05);border:1.3px solid ${solved?'#4ade80':rg.col};text-align:center;">
              <div style="font-size:9.5px;font-weight:800;color:${rg.col};">${rg.lbl}</div>
              <div style="font-family:monospace;font-size:21px;font-weight:900;color:#fff;margin:5px 0;">${state.r44SunRings[i]}°</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r44Sun:${i}:-10" ${solved||!rodIn?'disabled':''}>-10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r44Sun:${i}:-1" ${solved||!rodIn?'disabled':''}>-1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r44Sun:${i}:1" ${solved||!rodIn?'disabled':''}>+1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r44Sun:${i}:10" ${solved||!rodIn?'disabled':''}>+10</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--muted);text-align:center;">${solved ? L('✓ Sun-slit ray converged through all 3 apertures — Terracotta Sluice Plug niche opened!','✓ 三孔准直引光 —— 暗龛开启露出素烧陶质水闸塞！') : L('Compute solar noon elevation angles at Petra (30° N, obliquity 23°) and set S / E / W rings!','根据佩特拉北纬 30° 与黄赤交角 23° 算出夏至、春秋分、冬至正午日高并拨环！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 17. inspectSluicePlug
    if (ov === 'inspectSluicePlug') {
      const forged = has('r44_plug_waxed');
      const ready = (state.selected === 'sluicePlug' && state.inv.includes('waxPlug')) || (state.selected === 'waxPlug' && state.inv.includes('sluicePlug'));
      return combineBox(
        '🧱 Beeswax Waterproofing Terracotta Sluice Plug', '🧱 素烧陶质水闸塞蜂蜡防水密封',
        'r44_combinePlug', forged ? 'prop_sealed_plug' : 'prop_terracotta_plug', forged, ready,
        'THICK DESERT BEESWAX SEAL COATED WATERTIGHT!', '荒漠蜂蜡已厚实涂满陶塞边缘形成防水密封层！',
        'Porous unglazed terracotta rim — leaks unless coated with Desert Beeswax', '素烧陶塞表面多孔渗水——需涂抹荒漠密封蜂蜡块',
        '✋ Ready — tap the terracotta plug above to seal it with Desert Beeswax!', '✋ 齐备 — 点击上方陶塞涂抹荒漠密封蜂蜡块！',
        'Pick Desert Beeswax from your right toolbox first, then tap the terracotta plug above.', '请先在右侧工具箱选中「荒漠密封蜂蜡块」，再点击上方陶塞涂蜡。'
      );
    }

    // 18. r44CisternCascade
    if (ov === 'r44CisternCascade') {
      const plugIn = has('r44_plug_in'), solved = has('r44_cistern_solved');
      const [wa, wb, wc] = state.r44Weirs;
      const aFrac = [1/3, 1/2, 2/3][wa];
      const bFrac = [1/4, 1/2, 3/4][wb];
      const cFrac = [1/3, 1/2, 2/3][wc];
      const flowL = Math.round(72 * aFrac), flowR = 72 - flowL;
      const c1 = Math.round(flowL * bFrac);
      const bToC2 = flowL - c1;
      const cToC2 = Math.round(flowR * cFrac);
      const c3 = flowR - cToC2;
      const c2 = bToC2 + cToC2;
      const lblA = ['1:2', '1:1', '2:1'][wa];
      const lblB = ['1:3', '1:1', '3:1'][wb];
      const lblC = ['1:2', '1:1', '2:1'][wc];
      const bar = (val, tgt, nm) => {
        const ok = plugIn && val === tgt;
        return `<div style="flex:1;padding:7px 4px;border-radius:8px;background:rgba(255,255,255,.05);border:1.5px solid ${ok?'#4ade80':'rgba(56,189,248,.35)'};text-align:center;font-family:monospace;">
          <div style="font-size:9px;color:var(--muted);">${nm}</div>
          <strong style="font-size:16px;color:${ok?'#4ade80':'#7dd3fc'};">${plugIn ? val : 0} L</strong>
          <div style="font-size:9px;color:var(--gold);">${L('Target','目标')}: ${tgt} L</div>
        </div>`;
      };
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>💧 ${L('Nabataean 72 L Aqueduct Cistern Cascade','纳巴泰 72 升三级砂岩分流水渠')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 340 124" style="width:100%;max-width:340px;height:124px;border-radius:10px;background:#1e1410;border:1.5px solid ${solved?'#4ade80':'#c2410c'};">
            <text x="170" y="16" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="900" font-family="monospace">SPRING INLET: 72 L → WEIR A (${lblA})</text>
            <line x1="170" y1="22" x2="96" y2="54" stroke="#38bdf8" stroke-width="3.5"/>
            <line x1="170" y1="22" x2="244" y2="54" stroke="#38bdf8" stroke-width="3.5"/>
            <text x="112" y="39" fill="#bae6fd" font-size="9" font-weight="800" font-family="monospace">L=${flowL}L</text>
            <text x="206" y="39" fill="#bae6fd" font-size="9" font-weight="800" font-family="monospace">R=${flowR}L</text>
            <rect x="64" y="48" width="64" height="20" rx="5" fill="#7c2d12" stroke="#fb923c"/><text x="96" y="61" text-anchor="middle" fill="#fef08a" font-size="9.5" font-weight="900">B (${lblB})</text>
            <rect x="212" y="48" width="64" height="20" rx="5" fill="#7c2d12" stroke="${plugIn?'#4ade80':'#ef4444'}"/><text x="244" y="61" text-anchor="middle" fill="#fef08a" font-size="9.5" font-weight="900">C (${lblC})</text>
            <line x1="84" y1="68" x2="54" y2="104" stroke="#38bdf8" stroke-width="3"/>
            <line x1="108" y1="68" x2="170" y2="104" stroke="#38bdf8" stroke-width="3"/>
            <line x1="232" y1="68" x2="170" y2="104" stroke="#38bdf8" stroke-width="3"/>
            <line x1="256" y1="68" x2="286" y2="104" stroke="#38bdf8" stroke-width="3"/>
            <text x="54" y="117" text-anchor="middle" fill="#e0f2fe" font-size="9.5" font-weight="900">C1: ${plugIn?c1:0}/36L</text>
            <text x="170" y="117" text-anchor="middle" fill="#e0f2fe" font-size="9.5" font-weight="900">C2: ${plugIn?c2:0}/20L</text>
            <text x="286" y="117" text-anchor="middle" fill="#e0f2fe" font-size="9.5" font-weight="900">C3: ${plugIn?c3:0}/16L</text>
          </svg>
          <div style="display:flex;gap:7px;width:100%;">
            ${bar(c1, 36, L('Cistern 1','蓄水池 1'))}
            ${bar(c2, 20, L('Cistern 2 (Merged)','蓄水池 2（汇流）'))}
            ${bar(c3, 16, L('Cistern 3','蓄水池 3'))}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            <button class="top-btn" style="height:64px;flex-direction:column;justify-content:center;gap:3px;" data-act="r44Weir:0" ${solved||!plugIn?'disabled':''}>
              <strong style="font-size:11px;color:var(--gold);">${L('Weir A (L:R)','上闸 A (左:右)')}</strong>
              <span style="font-family:monospace;font-size:15px;font-weight:900;color:#fff;">${lblA}</span>
            </button>
            <button class="top-btn" style="height:64px;flex-direction:column;justify-content:center;gap:3px;" data-act="r44Weir:1" ${solved||!plugIn?'disabled':''}>
              <strong style="font-size:11px;color:var(--gold);">${L('Weir B (C1:C2)','左闸 B (1:2)')}</strong>
              <span style="font-family:monospace;font-size:15px;font-weight:900;color:#fff;">${lblB}</span>
            </button>
            <button class="top-btn" style="height:64px;flex-direction:column;justify-content:center;gap:3px;" data-act="r44Weir:2" ${solved||!plugIn?'disabled':''}>
              <strong style="font-size:11px;color:var(--gold);">${L('Weir C (C2:C3)','右闸 C (2:3)')}</strong>
              <span style="font-family:monospace;font-size:15px;font-weight:900;color:#fff;">${lblC}</span>
            </button>
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${solved ? L('✓ 36 / 20 / 16 L balanced — floating counterweights unpinned the sandstone portal!','✓ 36 / 20 / 16 升精准配平 —— 浮石配重解除巨石密门暗锁！') : (plugIn ? L('Cycle the three terracotta sluice weirs to route 72 L into exact float marks 36 L / 20 L / 16 L!','点击切换三道分水闸比例，将 72 升泉水精确分流至 36 / 20 / 16 升！') : L('Gate C overflow drain is cracked! Seal it first with the Wax-Sealed Terracotta Plug.','C 闸溢流口开裂漏水！先塞入「涂蜡防水陶闸塞」再分流。'))}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 45 OVERLAYS (3) =====
    // 19. r45AlicatadoGrid
    if (ov === 'r45AlicatadoGrid') {
      const [stars, verts, edges] = state.r45GridCounts;
      const solved = has('r45_grid_solved');
      const dials = [
        { lbl:L('Gold Stars ★','金星 (内部)'), val:stars, col:'#f59e0b' },
        { lbl:L('Corner Squares ■','角方砖 (顶点)'), val:verts, col:'#38bdf8' },
        { lbl:L('Ivory Crosses ✚','象牙十字 (边)'), val:edges, col:'#f8fafc' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🕌 ${L('Alicatado 2×3 Shared-Lattice Counter','阿尔罕布拉 2×3 共享边界瓷砖计数')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 320 176" style="width:100%;max-width:320px;height:176px;border-radius:10px;background:#191614;border:1.6px solid ${solved?'#4ade80':'#d4a046'};">
            ${[0,1,2].map(c => [0,1].map(r => {
              const x = 52 + c * 74, y = 24 + r * 66;
              return `<rect x="${x}" y="${y}" width="74" height="66" fill="rgba(14,116,144,.2)" stroke="#e2e8f0" stroke-width="1.5"/>
                <polygon points="${x+37},${y+15} ${x+43},${y+27} ${x+55},${y+33} ${x+43},${y+39} ${x+37},${y+51} ${x+31},${y+39} ${x+19},${y+33} ${x+31},${y+27}" fill="#f59e0b" stroke="#fef08a" stroke-width="1.2"/>`;
            }).join('')).join('')}
            ${[0,1,2,3].map(c => [0,1,2].map(r => `<rect x="${47+c*74}" y="${19+r*66}" width="10" height="10" rx="2" fill="#38bdf8" stroke="#0f172a" stroke-width="1"/>`).join('')).join('')}
            ${[0,1,2].map(c => [0,1,2].map(r => `<text x="${89+c*74}" y="${28+r*66}" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="900">✚</text>`).join('')).join('')}
            ${[0,1,2,3].map(c => [0,1].map(r => `<text x="${52+c*74}" y="${61+r*66}" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="900">✚</text>`).join('')).join('')}
            <text x="160" y="170" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="800" font-family="monospace">${L('2×3 MEDALLIONS SHARE BORDER SQUARES & CROSSES','2×3 连片瓷砖共享相邻顶点方砖与边界十字')}</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;">
            ${dials.map((d, i) => `<div style="padding:8px 6px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${solved?'#4ade80':d.col};text-align:center;">
              <div style="font-size:9.5px;font-weight:800;color:${d.col};">${d.lbl}</div>
              <div style="font-family:monospace;font-size:24px;font-weight:900;color:#fff;margin:4px 0;">${String(d.val).padStart(2,'0')}</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Grid:${i}:-5" ${solved?'disabled':''}>-5</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Grid:${i}:-1" ${solved?'disabled':''}>-1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Grid:${i}:1" ${solved?'disabled':''}>+1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Grid:${i}:5" ${solved?'disabled':''}>+5</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${solved ? L('✓ 06 · 12 · 17 verified — stucco muqarnas alcove slid open!','✓ 06 · 12 · 17 计数精准 —— 钟乳石灰泥暗龛滑开！') : L('Count exact distinct tiles on the 2×3 shared lattice (avoid naive 6×4 double-counting!).','统计 2×3 共享边界晶格中三类瓷砖的去重总数（切勿按单片 6×4 重复计数！）。')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 20. inspectChannelPin
    if (ov === 'inspectChannelPin') {
      const forged = has('r45_grapple_built');
      const ready = (state.selected === 'channelPin' && state.inv.includes('silkCord')) || (state.selected === 'silkCord' && state.inv.includes('channelPin'));
      return combineBox(
        '⚓ Weighted Granadan Silk Channel Hook', '⚓ 配重真丝水渠钓钩绑制',
        'r45_combineGrapple', forged ? 'prop_silk_grapple' : 'prop_channel_pin', forged, ready,
        'BRAIDED SILK CORD KNOTTED THROUGH BRASS EYELET!', '红金真丝书签绳已牢牢系在黄铜水渠钩针尾孔上！',
        'Heavy eyeleted brass pin — needs Braided Silk Bookmark Cord', '带孔黄铜水渠钩针——缺少编织真丝书签绳',
        '✋ Ready — tap the brass pin above to knot the Braided Silk Cord!', '✋ 齐备 — 点击上方黄铜钩针系上编织真丝书签绳！',
        'Pick Braided Silk Cord from your right toolbox first, then tap the pin above.', '请先在右侧工具箱选中「编织真丝书签绳」，再点击上方黄铜钩针绑制。'
      );
    }

    // 21. r45AbjadFountain
    if (ov === 'r45AbjadFountain') {
      const alcoveOpen = has('r45_grid_solved'), flowing = has('r45_fountain_flowing');
      const words = [
        { ar:'مجد', tr:'M-J-D', en:L('Glory','荣耀') },
        { ar:'حكم', tr:'H-K-M', en:L('Wisdom','智慧') },
        { ar:'ملك', tr:'M-L-K', en:L('Kingdom','王国') },
        { ar:'نجم', tr:'N-J-M', en:L('Star','星辰') }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>⛲ ${L('Marble Fountain Abjad Sluice Collars','大理石喷泉阿布贾德铜环锁')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:8px 10px;border-radius:9px;background:rgba(229,184,105,.12);border:1.3px solid rgba(229,184,105,.4);text-align:center;font-size:11px;color:var(--gold);">
            ${alcoveOpen ? L('STUC­CO FRIEZE INSCRIPTION: مجد (M-J-D) · حكم (H-K-M) · ملك (M-L-K) · نجم (N-J-M)','灰泥暗龛四词铭文：مجد (M-J-D) · حكم (H-K-M) · ملك (M-L-K) · نجم (N-J-M)') : L('Open the 2×3 Alicatado stucco alcove first to uncover the 4-word Arabic chronogram!','请先解开 2×3 瓷砖壁裙开启灰泥暗龛，显露四词阿拉伯铭文！')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;">
            ${words.map((w, i) => `<div style="padding:8px 4px;border-radius:10px;background:rgba(255,255,255,.05);border:1.4px solid ${flowing?'#4ade80':'rgba(56,189,248,.4)'};text-align:center;">
              <div style="font-size:15px;font-weight:900;color:var(--gold);">${alcoveOpen ? w.ar : '?'}</div>
              <div style="font-size:9px;color:var(--muted);">${alcoveOpen ? `${w.tr} · ${w.en}` : `Ring ${i+1}`}</div>
              <div style="font-family:monospace;font-size:22px;font-weight:900;color:${flowing?'#4ade80':'#fff'};margin:4px 0;">${state.r45AbjadDials[i]}</div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:3px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Abj:${i}:-10" ${flowing?'disabled':''}>-10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Abj:${i}:10" ${flowing?'disabled':''}>+10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Abj:${i}:-1" ${flowing?'disabled':''}>-1</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9.5px;" data-act="r45Abj:${i}:1" ${flowing?'disabled':''}>+1</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${flowing ? L('✓ 47 · 68 · 90 · 93 aligned — Sierra Nevada water streams down the marble rill carrying a bronze capsule to the drain!','✓ 47 · 68 · 90 · 93 校验通过 —— 泉水沿大理石水渠奔涌，将防水铜囊冲至排水格栅！') : L('Sum each word\'s classical Arabic Abjad letter values from the Nasrid lectern manuscript.','参照经架上的通用古典阿拉伯阿布贾德数值表，累加四个词语的字母数值！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 46 OVERLAYS (3) =====
    // 22. r46QuipuReader
    if (ov === 'r46QuipuReader') {
      const cords = [
        { nm:L('Gold (Jun)','金绳 (六月)'), col:'#eab308', h:'—', t:'6 S', o:'6 L', x:62 },
        { nm:L('White (Eq)','白绳 (分日)'), col:'#f8fafc', h:'—', t:'9 S', o:'—', x:126 },
        { nm:L('Crimson (Dec)','红绳 (十二月)'), col:'#ef4444', h:'1 S', t:'1 S', o:'4 L', x:190 },
        { nm:L('Indigo (TORN)','靛蓝 (断绳)'), col:'#818cf8', h:'?', t:'?', o:'?', x:254, torn:true }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🧶 ${L('Inca Positional Base-10 Alpaca Quipu','印加十进制羊毛奇普结绳图谱')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 340 198" style="width:100%;max-width:340px;height:198px;border-radius:10px;background:#1a1510;border:1.5px solid #d4a046;">
            <!-- Top summary cord -->
            <line x1="20" y1="30" x2="320" y2="30" stroke="#e5b869" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="74" y="6" width="192" height="20" rx="6" fill="#292524" stroke="#fde047" stroke-width="1.2"/>
            <text x="170" y="19" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900" font-family="monospace">SUMMARY CORD: [ 4S · 5S · 1 Fig-8 ]</text>
            <!-- Row labels -->
            <text x="10" y="74" fill="#94a3b8" font-size="8.5" font-weight="800" font-family="monospace">100s</text>
            <text x="10" y="114" fill="#94a3b8" font-size="8.5" font-weight="800" font-family="monospace">10s</text>
            <text x="10" y="154" fill="#94a3b8" font-size="8.5" font-weight="800" font-family="monospace">1s</text>
            ${cords.map(c => `<line x1="${c.x}" y1="32" x2="${c.x}" y2="${c.torn?92:170}" stroke="${c.col}" stroke-width="3.5" stroke-dasharray="${c.torn?'5 4':'none'}"/>
              <rect x="${c.x-22}" y="60" width="44" height="20" rx="5" fill="#111827" stroke="${c.col}" stroke-width="1.2"/><text x="${c.x}" y="74" text-anchor="middle" fill="${c.col}" font-size="10" font-weight="900" font-family="monospace">${c.h}</text>
              <rect x="${c.x-22}" y="100" width="44" height="20" rx="5" fill="#111827" stroke="${c.col}" stroke-width="1.2"/><text x="${c.x}" y="114" text-anchor="middle" fill="${c.col}" font-size="10" font-weight="900" font-family="monospace">${c.t}</text>
              <rect x="${c.x-22}" y="140" width="44" height="20" rx="5" fill="#111827" stroke="${c.col}" stroke-width="1.2"/><text x="${c.x}" y="154" text-anchor="middle" fill="${c.col}" font-size="10" font-weight="900" font-family="monospace">${c.o}</text>
              <text x="${c.x}" y="186" text-anchor="middle" fill="${c.col}" font-size="8.5" font-weight="800">${c.nm}</text>`).join('')}
          </svg>
          <div class="paper-note" style="padding:10px 14px;font-size:11.5px;width:100%;">
            <strong style="color:#78350f;">${L('QUIPU LEGEND STONE','花岗岩奇普结绳图例')}</strong><br/>
            • ${L('Upper=100s (Simple S), Middle=10s (Simple S), Lower=1s (Long L=2–9, Fig-8=1, Blank=0)','上段百位（单结 S）、中段十位（单结 S）、下段个位（长结 L=2–9，8字结=1，空白=0）')}<br/>
            • ${L('Top Summary Cord equals the exact sum of all 4 pendant cords! Deduce the torn Indigo cord for the basalt altar chest.','顶部汇总绳等于下方四根垂绳数值总和！反推缺失的靛蓝绳三位数即可开启玄武岩石匣。')}
          </div>
          <button class="btn-primary" data-act="closeOverlay">${L('Step Back','收起奇普图谱')}</button>
        </div>
      </div></div>`;
    }

    // 23. r46Intihuatana
    if (ov === 'r46Intihuatana') {
      const mirrorIn = has('r46_mirror_in'), solved = has('r46_intihuatana_solved');
      const vanes = [
        { lbl:L('June Solstice','六月至日 (金)'), col:'#eab308' },
        { lbl:L('Equinox','春秋分 (白)'), col:'#f8fafc' },
        { lbl:L('Dec Solstice','十二月至日 (红)'), col:'#ef4444' }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🏔️ ${L('Intihuatana Solstice Azimuth Vanes','印蒂瓦塔纳拴日石碑方位仪')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 240 166" style="width:236px;height:166px;border-radius:10px;background:#121318;border:1.6px solid ${solved?'#fde047':(mirrorIn?'#f59e0b':'#52525b')};">
            <circle cx="120" cy="84" r="64" fill="none" stroke="rgba(229,184,105,.35)" stroke-width="1.5"/>
            <text x="120" y="15" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="900">N 000°</text>
            <text x="206" y="88" text-anchor="middle" fill="#fde047" font-size="9.5" font-weight="900">E 090°</text>
            <text x="120" y="160" text-anchor="middle" fill="#94a3b8" font-size="9" font-weight="900">S 180°</text>
            ${vanes.map((vn, i) => {
              const az = state.r46Azimuths[i];
              const rad = (az - 90) * Math.PI / 180;
              const x2 = 120 + 60 * Math.cos(rad), y2 = 84 + 60 * Math.sin(rad);
              return `<line x1="120" y1="84" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${vn.col}" stroke-width="${mirrorIn?3:1.8}" opacity="${mirrorIn?0.95:0.45}"/>
                <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.5" fill="${vn.col}"/>`;
            }).join('')}
            <polygon points="120,68 134,84 120,100 106,84" fill="${solved?'#facc15':'#78716c'}" stroke="#fef08a" stroke-width="1.5"/>
            <text x="18" y="24" fill="${mirrorIn?'#fde047':'#f87171'}" font-size="8.5" font-weight="900" font-family="monospace">${mirrorIn ? '☀ BEAM ON' : '☀ NO BEAM'}</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;width:100%;">
            ${vanes.map((vn, i) => `<div style="padding:8px 5px;border-radius:10px;background:rgba(255,255,255,.05);border:1.3px solid ${solved?'#4ade80':vn.col};text-align:center;">
              <div style="font-size:9.5px;font-weight:800;color:${vn.col};">${vn.lbl}</div>
              <div style="font-family:monospace;font-size:20px;font-weight:900;color:#fff;margin:5px 0;">${String(state.r46Azimuths[i]).padStart(3,'0')}°</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2px;">
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9px;" data-act="r46Az:${i}:-10" ${solved||!mirrorIn?'disabled':''}>-10</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9px;" data-act="r46Az:${i}:-2" ${solved||!mirrorIn?'disabled':''}>-2</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9px;" data-act="r46Az:${i}:2" ${solved||!mirrorIn?'disabled':''}>+2</button>
                <button class="top-btn" style="padding:0;justify-content:center;font-size:9px;" data-act="r46Az:${i}:10" ${solved||!mirrorIn?'disabled':''}>+10</button>
              </div>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${solved ? L('✓ 066° · 090° · 114° triple sunrise beam converged — granite puma wall niche unlocked!','✓ 066° · 090° · 114° 三束朝阳金光汇合 —— 花岗岩美洲狮暗龛弹开！') : (mirrorIn ? L('Align the 3 bronze horizon vanes to the intact Gold, White, and Crimson quipu sunrise azimuths!','按奇普金、白、红三根完好垂绳的日出方位角校准三支青铜标尺！') : L('Seat & angle the Inca Gold Sun-Mirror in the trapezoidal solstice window first to illuminate the prism!','先将「印加黄金太阳镜」安放在梯形至日观测窗中折射朝阳！'))}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 24. inspectIncaPin
    if (ov === 'inspectIncaPin') {
      const forged = has('r46_pin_forged');
      const ready = (state.selected === 'bronzePinShank' && state.inv.includes('pumaRingHead')) || (state.selected === 'pumaRingHead' && state.inv.includes('bronzePinShank'));
      return combineBox(
        '🔑 Inca Cast-Bronze Gate Pin Assembly', '🔑 印加青铜石门门栓销组装',
        'r46_combinePin', forged ? 'prop_inca_pin' : 'prop_pin_shank', forged, ready,
        'PUMA RING-HEAD WEDGE-LOCKED ON BRONZE SHANK!', '美洲狮青铜销环已楔锁在铸铜石门销柱尾端！',
        'Tapered bronze lock tang — missing Carved Puma Bronze Ring-Head', '铸铜石门销柱缺美洲狮雕花青铜销环',
        '✋ Ready — tap the pin shank above to wedge-lock the Puma Ring-Head!', '✋ 齐备 — 点击上方销柱装锁美洲狮青铜销环！',
        'Pick Puma Ring-Head from your right toolbox first, then tap the shank above.', '请先在右侧工具箱选中「美洲狮青铜销环」，再点击上方铸铜销柱拼装。'
      );
    }

    // ===== ROOM 47 OVERLAYS (3) =====
    // 25. r47SeismoDrum
    if (ov === 'r47SeismoDrum') {
      const read = has('r47_drum_read');
      const traces = [
        { band:'4 Hz', crest:'9 mm', col:'#fbbf24', y:28 },
        { band:'1 Hz', crest:'6 mm', col:'#38bdf8', y:52 },
        { band:'8 Hz', crest:'11 mm', col:'#f472b6', y:76 },
        { band:'2 Hz', crest:'5 mm', col:'#4ade80', y:100 },
        { band:'0.2 Hz (noise)', crest:'4 mm', col:'#94a3b8', y:124 }
      ];
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>📈 ${L('Smoked-Paper Helicon Seismograph Drum','熏黑滚筒地震记录仪游标显微读数')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <svg viewBox="0 0 360 144" style="width:100%;max-width:360px;height:144px;border-radius:10px;background:#111315;border:1.6px solid ${read?'#4ade80':'#64748b'};">
            ${traces.map(t => `<line x1="94" y1="${t.y}" x2="294" y2="${t.y}" stroke="rgba(255,255,255,.12)" stroke-width="1"/>
              <polyline points="94,${t.y} 134,${t.y} 148,${t.y-10} 162,${t.y+8} 178,${t.y-12} 196,${t.y+6} 214,${t.y} 294,${t.y}" fill="none" stroke="${t.col}" stroke-width="${read?2:1}" opacity="${read?0.95:0.35}"/>
              <text x="10" y="${t.y+4}" fill="${t.col}" font-size="9.5" font-weight="900" font-family="monospace">${t.band}</text>
              <text x="350" y="${t.y+4}" text-anchor="end" fill="${read?'#fef08a':'#64748b'}" font-size="10" font-weight="900" font-family="monospace">${read ? t.crest : '???'}</text>`).join('')}
          </svg>
          ${read ? `<div class="paper-note" style="padding:10px 12px;font-size:11.5px;width:100%;">
            <div style="font-size:10px;font-weight:900;color:#78350f;margin-bottom:4px;">⏱️ ${L('P-WAVE & S-WAVE ARRIVAL TIMESTAMPS','三台站 P 波与 S 波到时记录')}</div>
            <div style="font-family:monospace;font-size:11px;line-height:1.6;color:#451a03;">
              • Alpha (3, 3):   P = 03:14:15.0 &nbsp;|&nbsp; S = 03:14:25.0<br/>
              • Bravo (7, 10):  P = 03:14:12.0 &nbsp;|&nbsp; S = 03:14:20.0<br/>
              • Charlie (10,6): P = 03:14:09.0 &nbsp;|&nbsp; S = 03:14:15.0
            </div>
            <div style="margin-top:4px;font-size:10.5px;color:#785327;">${L('Reminder: Console zero-line drift is +2 mm; ignore < 0.5 Hz noise; order 1→2→4→8 Hz for cabinet code!','提示：控制台零点漂移 +2 mm，忽略 <0.5 Hz 噪波，按 1→2→4→8 Hz 升序输入图纸柜！')}</div>
          </div>` : `<div style="font-size:11.5px;color:#fca5a5;text-align:center;">${L('Micro-etched smoked-paper traces are too fine for the naked eye! Seat the Vernier Scale Loupe on the drum hood rail first.','熏黑纸带刻度过细！请先拿起「游标刻度放大镜」置于滚筒玻璃罩导轨上显微读数。')}</div>`}
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 26. inspectDividersW5
    if (ov === 'inspectDividersW5') {
      const forged = has('r47_dividers_cal');
      const ready = (state.selected === 'brassDividers' && state.inv.includes('vernierLoupe')) || (state.selected === 'vernierLoupe' && state.inv.includes('brassDividers'));
      return combineBox(
        '📐 USGS Vernier Triangulation Dividers', '📐 游标三角定位分规组装',
        'r47_combineDividers', forged ? 'prop_cal_dividers' : 'prop_brass_caliper', forged, ready,
        'VERNIER LOUPE CLAMPED ONTO DRAFTING DIVIDERS!', '游标刻度放大镜已精准夹紧在黄铜分规弧轨上！',
        'Uncalibrated brass drafting dividers — missing Vernier Scale Loupe', '黄铜绘图分规缺少精密读数镜——需装夹游标刻度放大镜',
        '✋ Ready — tap the dividers above to clamp on the Vernier Scale Loupe!', '✋ 齐备 — 点击上方黄铜分规装夹游标刻度放大镜！',
        'Pick Vernier Scale Loupe from your right toolbox first, then tap the dividers above.', '请先在右侧工具箱选中「游标刻度放大镜」，再点击上方黄铜分规组合。'
      );
    }

    // 27. r47TriangulationMap
    if (ov === 'r47TriangulationMap') {
      const divIn = has('r47_dividers_in'), solved = has('r47_map_solved');
      const gx = state.r47GridX, gy = state.r47GridY;
      const px = (x) => 24 + (x - 1) * 24, py = (y) => 228 - (y - 1) * 22;
      const dA = Math.hypot(gx - 3, gy - 3).toFixed(2);
      const dB = Math.hypot(gx - 7, gy - 10).toFixed(2);
      const dC = Math.hypot(gx - 10, gy - 6).toFixed(2);
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🗺️ ${L('Backlit Alaska Fault Triangulation Map','阿拉斯加断层三圆交会震中定位图')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:6px 10px;border-radius:8px;background:rgba(16,185,129,.12);border:1.2px solid rgba(52,211,153,.45);font-family:monospace;font-size:10px;text-align:center;color:#6ee7b7;">
            v_P=6.0, v_S=3.6 km/s → d = 9·Δt km &nbsp;|&nbsp; 1 unit = 18 km → r = Δt / 2
          </div>
          <svg viewBox="0 0 264 252" style="width:248px;height:236px;border-radius:10px;background:#081712;border:1.6px solid ${solved?'#4ade80':'#10b981'};">
            ${Array.from({length:10}, (_, i) => {
              const x = px(i + 1), y = py(i + 1);
              return `<line x1="${x}" y1="22" x2="${x}" y2="232" stroke="rgba(52,211,153,.16)" stroke-width="1"/>
                <line x1="20" y1="${y}" x2="244" y2="${y}" stroke="rgba(52,211,153,.16)" stroke-width="1"/>
                <text x="${x}" y="245" text-anchor="middle" fill="#6ee7b7" font-size="8" font-family="monospace">${i+1}</text>
                <text x="11" y="${y+3}" text-anchor="middle" fill="#6ee7b7" font-size="8" font-family="monospace">${i+1}</text>`;
            }).join('')}
            ${divIn ? `<ellipse cx="${px(3)}" cy="${py(3)}" rx="${5*24}" ry="${5*22}" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.75"/>
              <ellipse cx="${px(7)}" cy="${py(10)}" rx="${4*24}" ry="${4*22}" fill="none" stroke="#facc15" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.75"/>
              <ellipse cx="${px(10)}" cy="${py(6)}" rx="${3*24}" ry="${3*22}" fill="none" stroke="#f472b6" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.75"/>` : ''}
            <circle cx="${px(3)}" cy="${py(3)}" r="5" fill="#38bdf8"/><text x="${px(3)+7}" y="${py(3)+3}" fill="#7dd3fc" font-size="8.5" font-weight="900">A(3,3)</text>
            <circle cx="${px(7)}" cy="${py(10)}" r="5" fill="#facc15"/><text x="${px(7)+7}" y="${py(10)+3}" fill="#fef08a" font-size="8.5" font-weight="900">B(7,10)</text>
            <circle cx="${px(10)}" cy="${py(6)}" r="5" fill="#f472b6"/><text x="${px(10)-42}" y="${py(6)-7}" fill="#f9a8d4" font-size="8.5" font-weight="900">C(10,6)</text>
            <circle cx="${px(gx)}" cy="${py(gy)}" r="8" fill="none" stroke="${solved?'#4ade80':'#ef4444'}" stroke-width="2.2"/>
            <line x1="${px(gx)-11}" y1="${py(gy)}" x2="${px(gx)+11}" y2="${py(gy)}" stroke="${solved?'#4ade80':'#ef4444'}" stroke-width="1.8"/>
            <line x1="${px(gx)}" y1="${py(gy)-11}" x2="${px(gx)}" y2="${py(gy)+11}" stroke="${solved?'#4ade80':'#ef4444'}" stroke-width="1.8"/>
          </svg>
          <div style="display:flex;gap:8px;width:100%;justify-content:center;font-family:monospace;font-size:10.5px;">
            <span style="color:#7dd3fc;">dA=${dA}</span>
            <span style="color:#fef08a;">dB=${dB}</span>
            <span style="color:#f9a8d4;">dC=${dC}</span>
            <strong style="color:${solved?'#4ade80':'#fff'};">PIN (${gx}, ${gy})</strong>
          </div>
          <div style="display:flex;gap:6px;justify-content:center;">
            <button class="top-btn" data-act="r47Step:-1:0" ${solved||!divIn?'disabled':''}>◄ X−1</button>
            <button class="top-btn" data-act="r47Step:1:0" ${solved||!divIn?'disabled':''}>X+1 ►</button>
            <button class="top-btn" data-act="r47Step:0:1" ${solved||!divIn?'disabled':''}>▲ Y+1</button>
            <button class="top-btn" data-act="r47Step:0:-1" ${solved||!divIn?'disabled':''}>▼ Y−1</button>
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${solved ? L('✓ Epicenter (7,6) pinned (r = 5 / 4 / 3)! Hinged wall fault map swung open revealing Seismic Post Exit Key!','✓ 震中 (7,6) 精确锁定（半径 5 / 4 / 3）！断层墙图弹开露出监听哨钢门钥匙！') : (divIn ? L('Move the divider pin across the 10×10 grid to the unique intersection of Alpha (r=5), Bravo (r=4), and Charlie (r=3)!','在 10×10 坐标网格移动分规准星，定位三圆交会唯一震中！') : L('Clamp & seat Calibrated Dividers onto the wall map first to scribe the 3 range circles!','请先组合并放上「游标三角分规」绘制三台站等距圆弧！'))}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // ===== ROOM 48 OVERLAYS (3) =====
    // 28. r48Plugboard
    if (ov === 'r48Plugboard') {
      const ready = has('r48_cable_ready'), solved = has('r48_plugboard_solved');
      const rows = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML'];
      const fixed = { A:'#f59e0b', M:'#f59e0b', E:'#38bdf8', T:'#38bdf8' };
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>🔌 ${L('Steckerbrett Enigma Plugboard','恩尼格玛插线板（Steckerbrett）')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:7px 10px;border-radius:8px;background:rgba(229,184,105,.12);border:1.2px solid rgba(229,184,105,.45);font-family:monospace;font-size:10px;text-align:center;color:var(--gold);">
            ACTIVE: A↔M, E↔T &nbsp;|&nbsp; TAPE: NQPK-OLHJ &nbsp;|&nbsp; CRIB (1–4): WAVE<br/>
            <span style="color:#e2e8f0;">K₁ = (4+11+19) mod 26 = 8 (step +1) &nbsp;|&nbsp; E_K(x) = (25 − x − 2K) mod 26</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;width:100%;align-items:center;">
            ${rows.map(row => `<div style="display:flex;gap:4px;justify-content:center;">
              ${row.split('').map(ch => {
                const isFixed = Boolean(fixed[ch]);
                const isPicked = state.r48PlugPair.includes(ch) || (solved && (ch === 'Q' || ch === 'V'));
                const bg = isFixed ? 'rgba(255,255,255,.1)' : (isPicked ? 'rgba(74,222,128,.28)' : 'rgba(255,255,255,.04)');
                const bd = isFixed ? fixed[ch] : (isPicked ? '#4ade80' : 'rgba(255,255,255,.2)');
                return `<button class="top-btn" style="width:36px;height:36px;padding:0;justify-content:center;font-family:monospace;font-size:12px;font-weight:900;background:${bg};border-color:${bd};color:${isFixed?fixed[ch]:(isPicked?'#4ade80':'#fff')};" data-act="r48Plug:${ch}" ${solved||!ready||isFixed?'disabled':''}>${ch}</button>`;
              }).join('')}
            </div>`).join('')}
          </div>
          <div style="font-family:monospace;font-size:11.5px;color:${solved?'#4ade80':'var(--gold)'};text-align:center;">
            ${solved ? L('✓ Q ↔ V wired — rotor lampboard energized & front tray popped out Milled Brass Key Shaft!','✓ Q ↔ V 跳线接通 —— 转子灯盘点亮，前铜屉弹出精铣黄铜钥匙杆！') : (ready ? `${L('Patch Cable Jacks','跳线两端已选')}: ${state.r48PlugPair.length ? state.r48PlugPair.join(' ↔ ') : '—'}` : L('Seat the Braided Stecker Patch Cable on the plugboard first!','请先选中「编织插线板跳线」接入插线板面板！'))}
          </div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 29. r48EnigmaRotor
    if (ov === 'r48EnigmaRotor') {
      const plugged = has('r48_plugboard_solved'), opened = has('r48_bakelite_open');
      const pos = state.r48RotorPos;
      const cipherMap = { 5:'O', 6:'L', 7:'H', 8:'J' };
      const kVal = 7 + pos;
      const cConst = ((25 - 2 * kVal) % 26 + 26) % 26;
      const cCh = cipherMap[pos] || 'O';
      const plugSwap = (idx) => {
        const pairs = plugged ? [[0,12],[4,19],[16,21]] : [[0,12],[4,19]];
        for (const [a, b] of pairs) { if (idx === a) return b; if (idx === b) return a; }
        return idx;
      };
      const cIdx = cCh.charCodeAt(0) - 65;
      const afterIn = plugSwap(cIdx);
      const afterCore = ((cConst - afterIn) % 26 + 26) % 26;
      const plainIdx = plugSwap(afterCore);
      const plainCh = String.fromCharCode(65 + plainIdx);
      const letters = state.r48BakeliteLetters.map(n => String.fromCharCode(65 + ((n % 26) + 26) % 26));
      return `<div class="overlay" data-act="closeOverlay"><div class="modal-box" style="max-width:485px;">
        <div class="modal-hd"><strong>⚙️ ${L('3-Rotor Lampboard & Bakelite Cipher Box','三转子密码机灯盘与电木密码盒')}</strong><button class="top-btn" data-act="closeOverlay">✕</button></div>
        <div class="modal-bd">
          <div style="width:100%;padding:9px 10px;border-radius:10px;background:#141210;border:1.5px solid ${plugged?'#f59e0b':'#52525b'};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:10px;font-weight:800;color:${plugged?'#fde047':'#94a3b8'};">${plugged ? L('ROTOR LAMPBOARD LIVE (A↔M, E↔T, Q↔V)','转子灯盘已通电（A↔M, E↔T, Q↔V）') : L('LAMPBOARD UNPLUGGED (MISSING 3RD PAIR)','缺少第三组跳线（结果将失真）')}</span>
              <span style="font-family:monospace;font-size:10px;color:#cbd5e1;">K${pos}=${kVal} · c=${cConst}</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:7px;">
              ${[5,6,7,8].map(s => `<button class="top-btn" style="height:30px;justify-content:center;font-family:monospace;font-size:10.5px;${pos===s?'background:rgba(245,158,11,.25);border-color:#fde047;':''}" data-act="r48RotorStep:${s}">#${s} (${cipherMap[s]})</button>`).join('')}
            </div>
            <div style="font-family:monospace;font-size:12px;text-align:center;color:${plugged?'#fde047':'#94a3b8'};">
              ${cCh}(${cIdx}) → ${String.fromCharCode(65+afterIn)}(${afterIn}) → [${cConst}−${afterIn}] = ${String.fromCharCode(65+afterCore)}(${afterCore}) → <strong style="font-size:16px;color:${plugged?'#4ade80':'#fca5a5'};">${plainCh}</strong>
            </div>
          </div>
          <div style="width:100%;font-size:10px;font-weight:800;letter-spacing:1.2px;color:var(--gold);text-align:center;">${L('4-WHEEL BAKELITE CIPHER BOX (POS 5–8 PLAINTEXT)','四环深棕电木密码盒（第 5–8 位明文）')}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;">
            ${letters.map((ch, i) => `<div style="padding:8px 4px;border-radius:10px;background:rgba(69,26,3,.42);border:1.5px solid ${opened?'#4ade80':'#b45309'};text-align:center;">
              <button class="top-btn" style="width:100%;height:26px;padding:0;justify-content:center;" data-act="r48Bak:${i}:1" ${opened?'disabled':''}>▲</button>
              <div style="font-family:monospace;font-size:26px;font-weight:900;color:${opened?'#4ade80':'#fde68a'};margin:4px 0;">${ch}</div>
              <button class="top-btn" style="width:100%;height:26px;padding:0;justify-content:center;" data-act="r48Bak:${i}:-1" ${opened?'disabled':''}>▼</button>
            </div>`).join('')}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:center;">${opened ? L('✓ NOVA decrypted & accepted — Bakelite cipher box popped open with Bakelite Key Grip Bow!','✓ NOVA 明文校验通过 —— 电木密码盒弹开露出电木钥匙握柄！') : L('Wire Q↔V on the plugboard first, step positions 5–8 (O L H J) above, and dial the 4-letter plaintext word!','先在插线板接通 Q↔V，依次步进第 5–8 位密文（O L H J）并将明文拨入四环电木盒！')}</div>
          <button class="btn-secondary" data-act="closeOverlay">${L('Close','关闭')}</button>
        </div>
      </div></div>`;
    }

    // 30. inspectHutKey
    if (ov === 'inspectHutKey') {
      const forged = has('r48_key_forged');
      const ready = (state.selected === 'hutKeyShaft' && state.inv.includes('hutKeyBow')) || (state.selected === 'hutKeyBow' && state.inv.includes('hutKeyShaft'));
      return combineBox(
        '🔑 Bletchley Hut Six Master Key Assembly', '🔑 布莱切利六号木屋总钥匙组装',
        'r48_combineHutKey', forged ? 'prop_cellar_key' : 'prop_key_blade', forged, ready,
        'BAKELITE GRIP BOW THREADED ONTO BRASS SHAFT!', '电木钥匙握柄与精铣黄铜钥匙杆已旋紧成型！',
        'Threaded brass mortise shaft — missing Bakelite Key Grip Bow', '精铣黄铜钥匙杆尾端螺纹空缺——缺少电木钥匙握柄',
        '✋ Ready — tap the brass shaft above to screw on the Bakelite Key Bow!', '✋ 齐备 — 点击上方黄铜钥匙杆旋合电木钥匙握柄！',
        'Pick Bakelite Key Bow from your right toolbox first, then tap the shaft above.', '请先在右侧工具箱选中「电木钥匙握柄」，再点击上方钥匙杆组装。'
      );
    }

    return null;
  }

  function selectCombine(ctx, id) {
    const { state, sfx, say, L } = ctx;
    const pairs = [
      ['copperEwer', 'bronzeDipper', 'inspectCopperEwer', 'Inspecting Copper Ewer — tap directly with Hot-Water Dipper to fill!', '放大锤纹紫铜水壶——点击倒入热泉水青铜水瓢！'],
      ['screwKeyBarrel', 'ottomanKeyBit', 'inspectOttomanKey', 'Inspecting Screw-Key Barrel — tap directly with Threaded Key Bit to assemble!', '放大奥斯曼空心钥管——点击旋入螺纹黄铜钥匙齿端！'],
      ['bambooTube', 'goldPowder', 'inspectFunzutsu', 'Inspecting Silk Bamboo Tube — tap directly with Fine Gold Kinpun to load!', '放大丝网竹制粉筒——点击倒入极细金粉包！'],
      ['strikerShaft', 'suedeHead', 'inspectSingingMallet', 'Inspecting Peachwood Shaft — tap directly with Suede Mallet Head to peg!', '放大雕花桃木敲棒柄——点击装上鹿皮颂钵锤头！'],
      ['papyrusShard4', 'sizingBrush', 'inspectPapyrusShard', 'Inspecting Papyrus Shard 4 — tap directly with Gum-Arabic Brush to size fibers!', '放大残缺莎草纸碎片4——点击用阿拉伯树胶毛刷涂胶！'],
      ['sluicePlug', 'waxPlug', 'inspectSluicePlug', 'Inspecting Terracotta Plug — tap directly with Desert Beeswax to seal watertight!', '放大素烧陶质水闸塞——点击涂抹荒漠密封蜂蜡块！'],
      ['channelPin', 'silkCord', 'inspectChannelPin', 'Inspecting Brass Channel Pin — tap directly with Braided Silk Cord to knot!', '放大带孔黄铜水渠钩针——点击系上编织真丝书签绳！'],
      ['bronzePinShank', 'pumaRingHead', 'inspectIncaPin', 'Inspecting Bronze Pin Shank — tap directly with Puma Ring-Head to wedge-lock!', '放大铸铜石门销柱——点击套锁美洲狮青铜销环！'],
      ['brassDividers', 'vernierLoupe', 'inspectDividersW5', 'Inspecting Brass Dividers — tap directly with Vernier Scale Loupe to clamp!', '放大黄铜绘图分规——点击装夹游标刻度放大镜！'],
      ['hutKeyShaft', 'hutKeyBow', 'inspectHutKey', 'Inspecting Milled Key Shaft — tap directly with Bakelite Key Bow to screw together!', '放大精铣黄铜钥匙杆——点击旋合电木钥匙握柄！']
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
      copperEwer: 'inspectCopperEwer', bronzeDipper: 'inspectCopperEwer',
      screwKeyBarrel: 'inspectOttomanKey', ottomanKeyBit: 'inspectOttomanKey',
      bambooTube: 'inspectFunzutsu', goldPowder: 'inspectFunzutsu',
      strikerShaft: 'inspectSingingMallet', suedeHead: 'inspectSingingMallet',
      papyrusShard4: 'inspectPapyrusShard', sizingBrush: 'inspectPapyrusShard',
      sluicePlug: 'inspectSluicePlug', waxPlug: 'inspectSluicePlug',
      channelPin: 'inspectChannelPin', silkCord: 'inspectChannelPin',
      bronzePinShank: 'inspectIncaPin', pumaRingHead: 'inspectIncaPin',
      brassDividers: 'inspectDividersW5', vernierLoupe: 'inspectDividersW5',
      hutKeyShaft: 'inspectHutKey', hutKeyBow: 'inspectHutKey'
    };
    if (map[id]) { state.overlay = map[id]; return true; }
    return false;
  }

  function evaluateKeypad(ctx, id) {
    const { state, say, L } = ctx;
    if (id === 'r46_chest') {
      state.flags.add('r46_chest_open');
      say(L('181 verified (451 − 270)! The basalt altar chest unlocks revealing the Cast-Bronze Pin Shank & Hammered Inca Gold Sun-Mirror!', '181 校验通过（451 − 270）！玄武岩石匣开启，露出铸铜石门销柱与印加黄金太阳镜！'), true);
      return true;
    }
    if (id === 'r47_cabinet') {
      state.flags.add('r47_cabinet_open');
      say(L('4379 accepted! The steel USGS chart cabinet swings open revealing the Brass Drafting Dividers!', '4379 密码正确！USGS 钢制图纸柜弹开，露出黄铜绘图分规！'), true);
      return true;
    }
    return false;
  }

  function handleAction(ctx, act) {
    const { state, has, sfx, say, L, addItem, removeItem, openNote, openKeypad, performPropTurn, markEscaped, render } = ctx;

    // === ROOM 39 ===
    if (act === 'r39_takeBasinTiles') { state.flags.add('r39_basin_tiles_taken'); addItem('basinTiles'); return render(); }
    if (act === 'r39_takeDipper') { state.flags.add('r39_dipper_taken'); addItem('bronzeDipper'); return render(); }
    if (act === 'r39_readBasinNote') return openNote(['Fez Hammam Khatam Inscription','非斯庭院八重星盘铭文'],['HAMMAM 39 · DIHEDRAL SYMMETRY D8','39 号浴室 · 非斯八重对称花盘'],['Carved around the octagonal marble plunge basin:\n\n"The Khatam rosette obeys alternating 45° symmetry:\n• Even axes (0°, 90°, 180°, 270°) bear outward Cobalt-Saffron Kites.\n• Odd axes (45°, 135°, 225°, 315°) bear inward Turquoise Lozenges.\n\nComplete the rosette to wake the niche; pour boiling thermal spring water onto the basalt hearth to fog the silvered arch mirror."','八角大理石水池边缘镌刻着非斯工匠铭文：\n\n「八重星形花盘遵循 45° 交替旋转对称：\n• 偶数轴（0°、90°、180°、270°）皆嵌向外钴蓝藏红花风筝砖。\n• 奇数轴（45°、135°、225°、315°）皆嵌向内绿松石菱形砖。\n\n补全星盘可启暗龛；将滚烫泉水倾浇玄武岩火盆可令银镜生雾显纹。」']);
    if (act === 'r39_takeMissingTile') { state.flags.add('r39_missing_tile_taken'); addItem('missingTile'); return render(); }
    if (act === 'r39_placeTiles') {
      if (has('r39_tiles_placed')) { state.overlay = 'r39ZelligeWall'; sfx.zoom(); return render(); }
      if (state.selected === 'basinTiles' && !has('r39_basin_tiles_in')) {
        removeItem('basinTiles'); state.flags.add('r39_basin_tiles_in'); sfx.keyInsert();
        if (has('r39_kite_tile_in')) { state.flags.add('r39_tiles_placed'); state.overlay = 'r39ZelligeWall'; say(L('All 4 loose zellige tiles seated in mortar — now arrange sectors S1, S3, S4, S6 into D8 symmetry!', '四枚泽利吉瓷砖全部入槽——现可切换 S1、S3、S4、S6 复原八重对称！'), true); }
        else say(L('Placed Three Zellige Tiles! Still missing the 4th Cobalt-Saffron Kite tile near the brazier.', '已放入水池三枚瓷砖！还缺炭火盆旁的第四枚钴蓝藏红花风筝砖。'), true);
      } else if (state.selected === 'missingTile' && !has('r39_kite_tile_in')) {
        removeItem('missingTile'); state.flags.add('r39_kite_tile_in'); sfx.keyInsert();
        if (has('r39_basin_tiles_in')) { state.flags.add('r39_tiles_placed'); state.overlay = 'r39ZelligeWall'; say(L('All 4 loose zellige tiles seated in mortar — now arrange sectors S1, S3, S4, S6 into D8 symmetry!', '四枚泽利吉瓷砖全部入槽——现可切换 S1、S3、S4、S6 复原八重对称！'), true); }
        else say(L('Placed the Cobalt-Saffron Kite tile! Still need the 3 zellige tiles from the marble basin.', '已放入第四枚风筝砖！还需拾取并放入水池边的三枚釉面瓷砖。'), true);
      } else {
        state.overlay = 'r39ZelligeWall'; sfx.zoom();
        say(L('Four mortar recesses are empty! Pick Three Zellige Tiles or Cobalt-Saffron Kite from your toolbox to seat them.', '花盘墙四处砂浆槽空着！先选中道具栏的泽利吉瓷砖逐一嵌入。'));
      }
      return render();
    }
    if (act === 'r39_openZellige') { state.overlay = 'r39ZelligeWall'; sfx.zoom(); return render(); }
    if (act.startsWith('r39Sec:')) {
      const idx = Number(act.split(':')[1]);
      if (has('r39_zellige_solved')) return render();
      if (!has('r39_tiles_placed')) { sfx.locked(); say(L('Seat BOTH Three Zellige Tiles and the 4th Cobalt-Saffron Kite tile first!', '请先将全部 4 枚瓷砖放入空槽！')); return render(); }
      state.r39Sectors[idx] = (state.r39Sectors[idx] + 1) % 3;
      sfx.screw();
      const [s1, s3, s4, s6] = state.r39Sectors;
      if (s1 === 1 && s3 === 1 && s4 === 2 && s6 === 2) {
        state.flags.add('r39_zellige_solved'); state.overlay = null; sfx.unlock();
        say(L('Eight-fold D8 Khatam symmetry restored! A plaster counterweight drops, opening the niche with the Hammered Copper Ewer!', '八重 D8 星盘完美复原！灰泥配重落下，暗龛开启露出锤纹紫铜细口水壶！'), true);
      }
      return render();
    }
    if (act === 'r39_takeEwer') { state.flags.add('r39_ewer_taken'); addItem('copperEwer'); return render(); }
    if (act === 'r39_combineEwer') {
      if (has('r39_ewer_filled')) { say(L('Steaming Thermal Copper Ewer is already filled!', '紫铜细口水壶已经盛满滚烫泉水了！')); return render(); }
      const ok = (state.selected === 'copperEwer' && state.inv.includes('bronzeDipper')) || (state.selected === 'bronzeDipper' && state.inv.includes('copperEwer'));
      if (ok) {
        removeItem('copperEwer'); removeItem('bronzeDipper'); state.flags.add('r39_ewer_filled');
        if (!state.inv.includes('steamingEwer')) state.inv.push('steamingEwer');
        state.overlay = null; sfx.unlock();
        say(L('Decanted boiling thermal spring water into the Hammered Copper Ewer — Steaming Copper Ewer added to toolbox!', '滚烫温泉水注入紫铜细口水壶——「滚烫泉水紫铜壶」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Hammered Copper Ewer & Hot-Water Dipper, hold one in toolbox, and tap above!', '请集齐「锤纹紫铜细口水壶」与「热泉水青铜水瓢」，选中其一再点击上方注水！'));
      }
      return render();
    }
    if (act === 'r39_pourEwer') {
      if (state.selected === 'steamingEwer') {
        removeItem('steamingEwer'); state.flags.add('r39_ewer_poised'); sfx.keyInsert();
        say(L('Tilted Steaming Copper Ewer over the glowing basalt hearth stones! Tap again to unleash hammam steam.', '已将滚烫紫铜水壶倾举在炽热玄武岩火盆上方！再点一次泼水生雾。'), true);
      } else if (state.selected === 'copperEwer' || state.selected === 'bronzeDipper') {
        sfx.locked(); say(L('Decant Hot-Water Dipper into Hammered Copper Ewer first via 🔍 in your toolbox!', '请先点道具栏「锤纹紫铜细口水壶」🔍 倒入热泉水青铜水瓢！'));
      } else {
        sfx.locked(); say(L('Glowing basalt stones crackle dry. Fill & bring the Steaming Copper Ewer to generate steam!', '玄武岩炭石干烫灼热。先装满「滚烫泉水紫铜壶」再来浇石生雾！'));
      }
      return render();
    }
    if (act === 'r39_steamBrazier') return performPropTurn('r39_ewer_in', () => {
      state.flags.add('r39_steamed'); sfx.unlock();
      say(L('Hissing thermal steam billows across the vaulted hammam (wide view updated), condensing around wax-resist star rings on the opposite arch mirror!', '滚烫水汽轰然腾起弥漫拱顶（全景已更新），对面银镜凝雾显出防雾星形图腾！'), true);
    });
    if (act === 'r39_readBrazierSteam') { say(L('Dense hammam vapor continues billowing from the basalt stones — inspect the fogged arch mirror!', '玄武岩火盆持续蒸腾热雾——前往查看雾气显影的拱门银镜！')); return render(); }
    if (act === 'r39_openMirror') { state.overlay = 'r39MirrorCipher'; sfx.zoom(); return render(); }
    if (act === 'r39_openDoorLock') { state.overlay = 'r39MirrorCipher'; sfx.zoom(); return render(); }
    if (act.startsWith('r39Dial:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r39_door_unpinned')) return render();
      const vals = [5, 6, 8, 10, 12];
      const curIdx = Math.max(0, vals.indexOf(state.r39DoorDials[i]));
      state.r39DoorDials[i] = vals[(curIdx + d + vals.length) % vals.length];
      sfx.keybeep(i + 2);
      if (state.r39DoorDials[0] === 5 && state.r39DoorDials[1] === 8 && state.r39DoorDials[2] === 6 && state.r39DoorDials[3] === 12) {
        state.flags.add('r39_door_unpinned'); state.overlay = null; sfx.unlock();
        say(L('5 · 8 · 6 · 12 accepted (mirror-inverted from 12 · 6 · 8 · 5)! The iron ring pin drops free — slide the carved cedar bar on the door!', '5 · 8 · 6 · 12 校验通过（由镜中 12 · 6 · 8 · 5 左右反转）！铁插销脱开——返回雪松门滑开木栓逃生！'), true);
      }
      return render();
    }
    if (act === 'r39_slideCedarBar') {
      state.flags.add('r39_door_open'); sfx.doorOpen();
      say(L('Slid the carved Fez cedar lattice bar aside and stepped out into the sunlit orange-tree riad courtyard — Room 39 escaped!', '推开非斯雕花雪松木格栅门步入柑橘芬芳的阳光庭院——第 39 室逃脱成功！'), true);
      markEscaped(); return render();
    }

    // === ROOM 40 ===
    if (act === 'r40_readLedger') return openNote(['Ottoman Spice Guild & Metrology Ledger','奥斯曼香料商会账簿与度量衡铭牌'],['GRAND BAZAAR VAULT 40 · 17TH-C. ISTANBUL','40 号大巴扎密窖 · 帝国计量法则'],['1. SPICE CENSER TILE ORDER (Left → Right):\n   TART-RUBY → FLORAL-CRIMSON → CITRUS-GREEN → EARTHY-GOLD\n   • Urn I:   Golden-yellow powder, earthy-peppery (Turmeric)\n   • Urn II:  Crimson threads, honey-floral (Saffron)\n   • Urn III: Sage-green pods, camphor-citrus (Cardamom)\n   • Urn IV:  Dark ruby berries, sharp lemon-tart (Sumac)\n\n2. IMPERIAL METROLOGY & ROYAL TRIBUTE INVOICE:\n   • 1 OKA = 400 DIRHEMS\n   • Royal Blend = 0.25 + 0.10 + 0.35 + 0.45 = 1.15 Oka\n   Balance the sealed bowl on the brass scale without falling for the 1-Oka (400 dirhem) trap!','1. 熏香炉瓷砖投料序（左 → 右）：\n   酸爽暗红 → 花香绯红 → 柑橘青绿 → 土香金黄\n   • 铜瓮 I：金黄粉末，土香辛辣（姜黄）\n   • 铜瓮 II：绯红花丝，蜜甜花香（藏红花）\n   • 铜瓮 III：青绿豆荚，清凉柑橘（绿豆蔻）\n   • 铜瓮 IV：暗红宝石粒，酸爽柠檬（盐肤木）\n\n2. 帝国计量与御用贡单：\n   • 1 奥卡（OKA）= 400 迪拉姆（DIRHEMS）\n   • 御用混合香料 = 0.25 + 0.10 + 0.35 + 0.45 = 1.15 奥卡\n   换算迪拉姆后于双盘天平配平，切勿落入 400 迪拉姆贪心陷阱！']);
    if (act === 'r40_takeKeyBit') { state.flags.add('r40_bit_taken'); addItem('ottomanKeyBit'); return render(); }
    if (act === 'r40_openSpiceMatrix') { state.overlay = 'r40SpiceMatrix'; sfx.zoom(); return render(); }
    if (act === 'r40SpiceReset') { state.r40SpiceSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r40Spoon:')) {
      const u = Number(act.split(':')[1]);
      if (has('r40_spice_solved') || state.r40SpiceSeq.includes(u)) return render();
      state.r40SpiceSeq.push(u); sfx.keybeep(u + 1);
      if (state.r40SpiceSeq.length === 4) {
        if (state.r40SpiceSeq.join(',') === '4,2,3,1') {
          state.flags.add('r40_spice_solved'); state.overlay = null; sfx.unlock();
          say(L('Sumac (IV) → Saffron (II) → Cardamom (III) → Turmeric (I) verified! Fragrant smoke curls as the censer drawer pops open revealing the 145-Dirhem Weight & Royal Spice Bowl!', 'IV → II → III → I 顺序精准！香烟袅袅，熏香炉暗屉弹出 145 迪拉姆砝码与 1.15 奥卡御用香料碗！'), true);
        } else {
          state.r40SpiceSeq = []; sfx.locked();
          say(L('Wrong spice sequence — censer emptied! Cross-reference the guild tablet: Tart-Ruby → Floral-Crimson → Citrus-Green → Earthy-Gold.', '香料顺序错误已重置！核对商会账簿：酸爽暗红 → 花香绯红 → 柑橘青绿 → 土香金黄。'));
        }
      }
      return render();
    }
    if (act === 'r40_takeWeight145') { state.flags.add('r40_w145_taken'); addItem('weight145'); return render(); }
    if (act === 'r40_takeBowl') { state.flags.add('r40_bowl_taken'); addItem('royalBlendBowl'); return render(); }
    if (act === 'r40_seatBowl') {
      if (has('r40_bowl_in')) { state.overlay = 'r40OttomanScale'; return render(); }
      if (state.selected === 'royalBlendBowl') {
        removeItem('royalBlendBowl'); state.flags.add('r40_bowl_in'); sfx.keyInsert();
        say(L('Seated Sealed 1.15-Oka Royal Spice Bowl on the left brass scale pan!', '已将「1.15奥卡御用香料碗」放上黄铜天平左盘！'), true);
      } else {
        sfx.locked(); say(L('Pick 1.15-Oka Spice Bowl from your toolbox first to place it on the left pan!', '请先在右侧工具箱选中「1.15奥卡御用香料碗」再放上左盘！'));
      }
      return render();
    }
    if (act === 'r40_seatWeight145') {
      if (has('r40_w145_in')) { state.overlay = 'r40OttomanScale'; return render(); }
      if (state.selected === 'weight145') {
        removeItem('weight145'); state.flags.add('r40_w145_in'); sfx.keyInsert();
        say(L('Added the 145-Dirhem Brass Bell Weight to the Ottoman scale rack!', '已将「145迪拉姆黄铜砝码」补齐至天平砝码架！'), true);
      } else {
        sfx.locked(); say(L('Pick 145-Dirhem Weight from your toolbox first to add it to the right-pan weight set!', '请先在右侧工具箱选中「145迪拉姆黄铜砝码」再放上天平架！'));
      }
      return render();
    }
    if (act === 'r40_openScale') { state.overlay = 'r40OttomanScale'; sfx.zoom(); return render(); }
    if (act.startsWith('r40Wt:')) {
      const idx = Number(act.split(':')[1]);
      if (has('r40_scale_solved')) return render();
      if (idx === 2 && !has('r40_w145_in')) {
        if (state.selected === 'weight145') {
          removeItem('weight145'); state.flags.add('r40_w145_in'); sfx.keyInsert();
        } else {
          sfx.locked(); say(L('145-Dirhem Weight is missing from the rack! Unlock the censer & seat it first.', '砝码架缺少 145 迪拉姆砝码！请先在熏香炉取得并放上。')); return render();
        }
      }
      state.r40Weights[idx] = !state.r40Weights[idx]; sfx.screw();
      const vals = [400, 200, 145, 115, 90, 45];
      const sum = vals.reduce((s, w, i) => s + (state.r40Weights[i] ? w : 0), 0);
      if (has('r40_bowl_in') && sum === 460 && !state.r40Weights[0] && state.r40Weights[1] && state.r40Weights[2] && state.r40Weights[3] && !state.r40Weights[4] && !state.r40Weights[5]) {
        state.flags.add('r40_scale_solved'); state.overlay = null; sfx.unlock();
        say(L('200 + 145 + 115 = 460 dirhems (1.15 Oka) EXACT! Brass beam locks horizontal (wide view updated) & plinth catch releases the Screw-Key Barrel!', '200 + 145 + 115 = 460 迪拉姆（1.15 奥卡）精准配平！横梁水平锁定（全景更新），底座弹出奥斯曼空心钥管！'), true);
      }
      return render();
    }
    if (act === 'r40_takeBarrel') { state.flags.add('r40_barrel_taken'); addItem('screwKeyBarrel'); return render(); }
    if (act === 'r40_combineKey') {
      if (has('r40_key_forged')) { say(L('Ottoman Cylindrical Screw-Key is already assembled!', '奥斯曼螺旋锁钥匙已经拼装完毕！')); return render(); }
      const ok = (state.selected === 'screwKeyBarrel' && state.inv.includes('ottomanKeyBit')) || (state.selected === 'ottomanKeyBit' && state.inv.includes('screwKeyBarrel'));
      if (ok) {
        removeItem('screwKeyBarrel'); removeItem('ottomanKeyBit'); state.flags.add('r40_key_forged');
        if (!state.inv.includes('ottomanPadlockKey')) state.inv.push('ottomanPadlockKey');
        state.overlay = null; sfx.unlock();
        say(L('Threaded Brass Key Bit into the Hollow Barrel — Ottoman Cylindrical Screw-Key added to toolbox!', '螺纹齿端旋入空心钥管——「奥斯曼螺旋锁钥匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Screw-Key Barrel & Threaded Key Bit, hold one in toolbox, and tap above!', '请集齐「奥斯曼空心钥管」与「螺纹黄铜钥匙齿端」，选中其一再点击上方组装！'));
      }
      return render();
    }
    if (act === 'r40_insertKey') {
      if (state.selected === 'ottomanPadlockKey') {
        removeItem('ottomanPadlockKey'); state.flags.add('r40_door_key_in'); sfx.keyInsert();
        say(L('Threaded Ottoman Screw-Key into the cylindrical brass padlock bore! Tap again to unscrew shackle & unwind chain.', '奥斯曼螺旋锁钥匙已插入圆柱挂锁！再点一次逆时针拧开脱链！'), true);
      } else if (state.selected === 'screwKeyBarrel' || state.selected === 'ottomanKeyBit') {
        sfx.locked(); say(L('Incomplete screw-key! Tap 🔍 on Screw-Key Barrel in toolbox and thread the Brass Key Bit first.', '螺旋锁钥匙尚未拼装！先点道具栏「奥斯曼空心钥管」🔍 旋入钥匙齿端！'));
      } else {
        sfx.locked(); say(L('Heavy brass bazaar chain padlock requires the assembled Ottoman Screw-Key.', '沉重的大巴扎铜链挂锁需要组装完成的「奥斯曼螺旋锁钥匙」。'));
      }
      return render();
    }
    if (act === 'r40_turnKey') return performPropTurn('r40_dkey_in', () => {
      state.flags.add('r40_door_open'); sfx.doorOpen();
      say(L('Unscrewed the cylindrical Ottoman padlock, unwound the brass chain, and swung open the cedar doors into Istanbul\'s Grand Bazaar — Room 40 escaped!', '逆时针拧开圆柱挂锁、卸下铜链，推开雪松拱门步入伊斯坦布尔大巴扎——第 40 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 41 ===
    if (act === 'r41_readScroll') return openNote(['Tokonoma Hanging Scroll & Hygrometer','壁龛挂轴与温湿度计记录'],['KYOTO URUSHI STUDIO 41 · EDO MAKI-E','41 号京都漆艺工坊 · 构图与荫室规则'],['1. CLASSICAL KYOTO CARDINAL COMPOSITION:\n   • Pine Needles rooted SOUTH (180°)\n   • Ocean Waves cresting WEST (270°)\n   • Ascending Cranes soaring EAST (90°)\n\n2. WORKSHOP AMBIENT & HINOKI MURO PLAQUE:\n   • Ambient Studio Reading: 16°C  ·  45% RH\n   • Each Binchotan Charcoal Stick:  +2°C,  −1% RH\n   • Each Dampened Cypress Tray:     0°C,  +11% RH\n\nRegister the 3 katazome stencils & dust with gold kinpun to expose the exact urushi curing target!','1. 壁龛挂轴京都方位古法：\n   • 松针扎根正南（180°）\n   • 海浪涌向正西（270°）\n   • 飞鹤腾跃正东（90°）\n\n2. 工坊环境与桧木荫室铭牌：\n   • 当前工坊环境基准：16°C · 45% RH\n   • 每添 1 根备长炭：+2°C，同时湿度 −1% RH\n   • 每添 1 只湿桧木水盘：0°C，湿度 +11% RH\n\n先校准三层型纸并撒金显影出目标温湿度，再联立调节荫室！']);
    if (act === 'r41_takeBamboo') { state.flags.add('r41_bamboo_taken'); addItem('bambooTube'); return render(); }
    if (act === 'r41_takeGold') { state.flags.add('r41_gold_taken'); addItem('goldPowder'); return render(); }
    if (act === 'r41_combineFunzutsu') {
      if (has('r41_tube_loaded')) { say(L('Loaded Gold-Dusting Funzutsu is already ready!', '装金粉的莳绘粉筒已经装填好了！')); return render(); }
      const ok = (state.selected === 'bambooTube' && state.inv.includes('goldPowder')) || (state.selected === 'goldPowder' && state.inv.includes('bambooTube'));
      if (ok) {
        removeItem('bambooTube'); removeItem('goldPowder'); state.flags.add('r41_tube_loaded');
        if (!state.inv.includes('filledFunzutsu')) state.inv.push('filledFunzutsu');
        state.overlay = null; sfx.unlock();
        say(L('Poured 24K Fine Gold Kinpun into the Silk-Capped Bamboo Tube — Loaded Funzutsu added to toolbox!', '极细金粉已装入丝网竹筒——「装金粉的莳绘粉筒」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Silk Bamboo Tube & Fine Gold Kinpun, hold one in toolbox, and tap above!', '请集齐「丝网竹制粉筒」与「极细金粉包」，选中其一再点击上方装填！'));
      }
      return render();
    }
    if (act === 'r41_openMakie') { state.overlay = 'r41MakieStencil'; sfx.zoom(); return render(); }
    if (act.startsWith('r41Rot:')) {
      const idx = Number(act.split(':')[1]);
      if (has('r41_stencil_aligned')) return render();
      state.r41Angles[idx] = (state.r41Angles[idx] + 90) % 360;
      sfx.screw();
      if (state.r41Angles[0] === 180 && state.r41Angles[1] === 270 && state.r41Angles[2] === 90) {
        state.flags.add('r41_stencil_aligned'); state.overlay = null; sfx.unlock();
        say(L('Pine 180° · Waves 270° · Cranes 90° registered! Now pick Loaded Funzutsu in toolbox and dust the aligned stencils!', '松 180° · 浪 270° · 鹤 90° 三层半月印记精准对位！现拿起「装金粉的莳绘粉筒」点击案台撒金！'), true);
      }
      return render();
    }
    if (act === 'r41_poiseFunzutsu') {
      if (state.selected === 'filledFunzutsu') {
        removeItem('filledFunzutsu'); state.flags.add('r41_funzutsu_poised'); sfx.keyInsert();
        say(L('Poised Loaded Gold-Dusting Funzutsu over the aligned katazome stencils! Tap again to tap gold dust & lift the sheets.', '装金粉的莳绘粉筒已悬于校准型纸上方！再点一次轻弹筛金并揭纸读方。'), true);
      } else if (state.selected === 'bambooTube' || state.selected === 'goldPowder') {
        sfx.locked(); say(L('Load Fine Gold Kinpun into Silk Bamboo Tube first via 🔍 in your toolbox!', '请先点道具栏「丝网竹制粉筒」🔍 倒入极细金粉包！'));
      } else {
        sfx.locked(); say(L('Aligned mulberry stencils await the Loaded Gold-Dusting Funzutsu!', '三层和纸型纸已对位，请先拿起「装金粉的莳绘粉筒」撒金！'));
      }
      return render();
    }
    if (act === 'r41_liftStencils') return performPropTurn('r41_fun_in', () => {
      state.flags.add('r41_makie_dusted'); sfx.unlock();
      openNote(['Gleaming Gold Maki-e Prescription','金莳绘显影荫室配方'],['URUSHI POLYMERIZATION TARGET','天然生漆酶促固化条件'],['Lifting the three mulberry katazome sheets reveals razor-sharp gold-dusted numerals gleaming on black lacquer:\n\n  TARGET HUMIDITY:   74% RH\n  TARGET TEMPERATURE: 24°C\n\nSolve the coupled Hinoki Muro Cabinet equations (remember charcoal dries −1% RH per stick)!','揭开三层和纸型纸，黑漆面板上浮现出熠熠生辉的金色汉字与刻度：\n\n  目标相对湿度：74% RH\n  目标荫室温度：24°C\n\n前往桧木荫室联立解出备长炭与湿水盘数量（注意每根备长炭会令湿度下降 1% RH）！']);
    });
    if (act === 'r41_openMuro') { state.overlay = 'r41MuroBox'; sfx.zoom(); return render(); }
    if (act.startsWith('r41Muro:')) {
      const [, kind, dStr] = act.split(':');
      const d = Number(dStr);
      if (has('r41_muro_solved')) return render();
      if (kind === 'c') state.r41Charcoal = Math.max(0, Math.min(6, state.r41Charcoal + d));
      else state.r41WaterTrays = Math.max(0, Math.min(6, state.r41WaterTrays + d));
      sfx.screw();
      const temp = 16 + 2 * state.r41Charcoal;
      const rh = 45 - state.r41Charcoal + 11 * state.r41WaterTrays;
      if (temp === 24 && rh === 74) {
        state.flags.add('r41_muro_solved'); state.overlay = null; sfx.unlock();
        say(L('24°C & 74% RH exact (4 Binchotan Charcoal + 3 Cypress Trays)! Warm mist curls out (wide view updated) revealing the Cured Black-and-Gold Lacquer Peg!', '24°C 与 74% RH 精确达成（4 根备长炭 + 3 只湿水盘）！荫室木柜温润开启（全景更新），露出阴干黑金漆隔扇栓！'), true);
      }
      return render();
    }
    if (act === 'r41_takePeg') { state.flags.add('r41_peg_taken'); addItem('lacquerPeg'); return render(); }
    if (act === 'r41_insertPeg') {
      if (state.selected === 'lacquerPeg') {
        removeItem('lacquerPeg'); state.flags.add('r41_peg_in'); sfx.keyInsert();
        say(L('Seated Cured Lacquer Peg cleanly into the recessed brass hikite mortise! Tap again to lift the concealed shime-kugi pin.', '黑金漆隔扇暗栓已插入黄铜拉手暗槽！再点一次拔起暗销推门！'), true);
      } else {
        sfx.locked(); say(L('Crane-and-pine fusuma sliding door is pinned inside the hikite recess. Cure & retrieve the Lacquer Peg from the muro cabinet!', '松鹤隔扇推拉门被暗销锁死！请先开启桧木荫室取出「阴干黑金漆隔扇栓」。'));
      }
      return render();
    }
    if (act === 'r41_liftPeg') return performPropTurn('r41_peg_in', () => {
      state.flags.add('r41_door_open'); sfx.doorOpen();
      say(L('Lifted the concealed shime-kugi pin and glided the crane-and-pine fusuma open onto a sunlit Kyoto maple garden — Room 41 escaped!', '起开暗销轻轻滑开松鹤彩绘隔扇，京都红枫苔庭晨光扑面而来——第 41 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 42 ===
    if (act === 'r42_takeScroll') { state.flags.add('r42_scroll_taken'); addItem('yakScroll'); return render(); }
    if (act === 'r42_takeSuede') { state.flags.add('r42_suede_taken'); addItem('suedeHead'); return render(); }
    if (act === 'r42_unrollScroll') {
      if (has('r42_scroll_unrolled')) {
        return openNote(['Yak-Leather Harmonic Scroll','牦牛皮泛音密卷'],['HIMALAYAN ARCHIVE 42 · JUST INTONATION','42 号藏经阁 · 纯律泛音比值'],['Illuminated Tibetan string-division ratios anchored to the Fundamental Bowl (F₀ = 240 Hz):\n\n1. Perfect Fifth     (3 : 2)\n2. Major Third       (5 : 4)\n3. Pure Octave       (2 : 1)\n4. Perfect Fourth    (4 : 3)\n\nMultiply 240 Hz by each sacred ratio and strike the hammered bronze singing bowls in exact sequence!','酥油灯光下展开的牦牛皮密卷记载着以基音颂钵（F₀ = 240 Hz）为准的四步纯律音程：\n\n1. 纯五度   （3 : 2）\n2. 大三度   （5 : 4）\n3. 纯八度   （2 : 1）\n4. 纯四度   （4 : 3）\n\n将 240 Hz 分别乘以四组比值，用组装木槌按序敲响对应频率的锻打铜颂钵！']);
      }
      if (state.selected === 'yakScroll') {
        removeItem('yakScroll'); state.flags.add('r42_scroll_unrolled'); sfx.fabric();
        openNote(['Yak-Leather Harmonic Scroll','牦牛皮泛音密卷'],['HIMALAYAN ARCHIVE 42 · JUST INTONATION','42 号藏经阁 · 纯律泛音比值'],['Unrolled beside the flickering butter lamps! Four sacred harmonic ratios anchored to F₀ = 240 Hz:\n\n1. Perfect Fifth     (3 : 2)\n2. Major Third       (5 : 4)\n3. Pure Octave       (2 : 1)\n4. Perfect Fourth    (4 : 3)\n\nMultiply 240 Hz by each ratio to find the 4 singing-bowl frequencies!','在摇曳的酥油灯旁摊开密卷！以基音 F₀ = 240 Hz 为准的四步纯律泛音比值：\n\n1. 纯五度   （3 : 2）\n2. 大三度   （5 : 4）\n3. 纯八度   （2 : 1）\n4. 纯四度   （4 : 3）\n\n算出对应 Hz 频率并按序敲响五尊铜颂钵！']);
        return;
      }
      sfx.zoom(); say(L('Warm yak-butter lamps illuminate the reading altar. Pick Yak-Leather Scroll from your toolbox and unroll it here!', '酥油供灯照亮经案。先拾取并选中「牦牛皮泛音密卷」在此摊开研读！'));
      return render();
    }
    if (act === 'r42_openWheels') { state.overlay = 'r42PrayerWheels'; sfx.zoom(); return render(); }
    if (act === 'r42WheelReset') { state.r42Wheels = [false, true, false, false, true]; sfx.zoom(); return render(); }
    if (act.startsWith('r42Wheel:')) {
      const i = Number(act.split(':')[1]);
      if (has('r42_wheels_solved')) return render();
      state.r42Wheels[(i + 4) % 5] = !state.r42Wheels[(i + 4) % 5];
      state.r42Wheels[i] = !state.r42Wheels[i];
      state.r42Wheels[(i + 1) % 5] = !state.r42Wheels[(i + 1) % 5];
      sfx.screw();
      if (state.r42Wheels.every(Boolean)) {
        state.flags.add('r42_wheels_solved'); state.overlay = null; sfx.unlock();
        say(L('All five gilded Open Lotuses gleam forward in unison (wide view updated)! Hidden compartment drops out the Carved Peachwood Striker Shaft!', '五座转经筒鎏金莲花齐齐朝前绽放（全景同步更新）！底栏暗盒弹出雕花桃木敲棒柄！'), true);
      }
      return render();
    }
    if (act === 'r42_takeShaft') { state.flags.add('r42_shaft_taken'); addItem('strikerShaft'); return render(); }
    if (act === 'r42_combineMallet') {
      if (has('r42_mallet_built')) { say(L('Singing-Bowl Mallet is already assembled!', '颂钵敲击木槌已经拼装完成了！')); return render(); }
      const ok = (state.selected === 'strikerShaft' && state.inv.includes('suedeHead')) || (state.selected === 'suedeHead' && state.inv.includes('strikerShaft'));
      if (ok) {
        removeItem('strikerShaft'); removeItem('suedeHead'); state.flags.add('r42_mallet_built');
        if (!state.inv.includes('singingMallet')) state.inv.push('singingMallet');
        state.overlay = null; sfx.unlock();
        say(L('Pegged Suede Mallet Head onto Carved Peachwood Shaft — Assembled Singing-Bowl Mallet added to toolbox!', '鹿皮锤头榫接上桃木棒柄——「组装颂钵敲击木槌」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Peachwood Shaft & Suede Mallet Head, hold one in toolbox, and tap above!', '请集齐「雕花桃木敲棒柄」与「鹿皮颂钵锤头」，选中其一再点击上方组装！'));
      }
      return render();
    }
    if (act === 'r42_poiseMallet') {
      if (state.selected === 'singingMallet') {
        removeItem('singingMallet'); state.flags.add('r42_mallet_poised'); sfx.keyInsert();
        say(L('Poised Assembled Singing-Bowl Mallet at the bronze singing-bowl rim! Tap again to strike the harmonic sequence.', '颂钵敲击木槌已悬于铜钵边缘！再点一次按纯律音程敲击颂钵。'), true);
      } else if (state.selected === 'strikerShaft' || state.selected === 'suedeHead') {
        sfx.locked(); say(L('Incomplete mallet! Tap 🔍 on Peachwood Shaft in toolbox and attach Suede Mallet Head first.', '木槌尚未拼装！先点道具栏「雕花桃木敲棒柄」🔍 套上鹿皮颂钵锤头！'));
      } else {
        state.overlay = 'r42SingingBowls'; sfx.zoom();
        say(L('Five hammered bronze singing bowls await an Assembled Singing-Bowl Mallet!', '五尊锻打铜颂钵静候「组装颂钵敲击木槌」！'));
      }
      return render();
    }
    if (act === 'r42_openBowlsFromProp') return performPropTurn('r42_mallet_in', () => { state.overlay = 'r42SingingBowls'; sfx.zoom(); say(L('Mallet ready — strike the 4 bowls in exact Yak-Scroll harmonic ratio order!', '木槌就绪——按牦牛皮密卷四步纯律频率依次敲响颂钵！')); });
    if (act === 'r42_openBowls') { state.overlay = 'r42SingingBowls'; sfx.zoom(); return render(); }
    if (act === 'r42BowlReset') { state.r42BowlSeq = []; sfx.zoom(); return render(); }
    if (act.startsWith('r42Bowl:')) {
      const hz = Number(act.split(':')[1]);
      if (has('r42_bowls_solved') || !has('r42_mallet_poised')) return render();
      state.r42BowlSeq.push(hz); sfx.keybeep(Math.round(hz / 60));
      if (state.r42BowlSeq.length === 4) {
        if (state.r42BowlSeq.join(',') === '360,300,480,320') {
          state.flags.add('r42_bowls_solved'); state.overlay = null; sfx.unlock();
          say(L('360 → 300 → 480 → 320 Hz harmonic resonance vibrates the tuned-reed latch open revealing the Iron Dorje Latch Key!', '360 → 300 → 480 → 320 Hz 纯律泛音共振，簧片锁震开露出精铁金刚杵钥匙！'), true);
        } else {
          state.r42BowlSeq = []; sfx.locked();
          say(L('Dissonant overtone — reed latch reset! Compute 240 × (3/2, 5/4, 2/1, 4/3).', '泛音不谐已复位！以 240 Hz 分别乘以 3:2、5:4、2:1、4:3。'));
        }
      }
      return render();
    }
    if (act === 'r42_takeDorje') { state.flags.add('r42_dorje_taken'); addItem('dorjeKey'); return render(); }
    if (act === 'r42_insertKey') {
      if (state.selected === 'dorjeKey') {
        removeItem('dorjeKey'); state.flags.add('r42_door_key_in'); sfx.keyInsert();
        say(L('Seated Iron Dorje Latch Key inside the bronze lotus escutcheon! Tap again to draw the heavy cedar bar.', '精铁金刚杵钥匙已插入青铜莲花锁孔！再点一次旋开寺门门栓！'), true);
      } else {
        sfx.locked(); say(L('Crimson lacquer monastery portal is barred shut! Unlock the Iron Dorje Key at the singing bowls first.', '朱漆寺院大门紧锁！请先敲响铜颂钵取得「精铁金刚杵钥匙」。'));
      }
      return render();
    }
    if (act === 'r42_turnKey') return performPropTurn('r42_dkey_in', () => {
      state.flags.add('r42_door_open'); sfx.doorOpen();
      say(L('Turned the Iron Dorje Key horizontal and swung the crimson monastery doors open onto sunlit Himalayan snow peaks — Room 42 escaped!', '旋转精铁金刚杵拨开雪松大栓，朱漆寺门向喜马拉雅皑皑雪岭豁然敞开——第 42 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 43 ===
    if (act === 'r43_takeShard4') { state.flags.add('r43_shard4_taken'); addItem('papyrusShard4'); return render(); }
    if (act === 'r43_takeBrush') { state.flags.add('r43_brush_taken'); addItem('sizingBrush'); return render(); }
    if (act === 'r43_readDeskNote') return openNote(['1922 Cairo Conservation Field Notes','1922 开罗文物修复室手记'],['CHAMBER 43 · FOUR SONS OF HORUS','43 号修复密室 · 荷鲁斯四子神罐'],['Museum Restoration Memo:\n1. Always coat frayed papyrus edges with Gum-Arabic before bonding onto the glass light-table.\n2. Authentic papyrus shows horizontal recto fibers — align all 4 cartouche shards to switch on backlighting.\n\nCanopic Jar Shelf Index (Left → Right):\n• Imsety (Human)   — Guardian of the SOUTH\n• Hapi (Baboon)    — Guardian of the NORTH\n• Duamutef (Jackal)— Guardian of the EAST\n• Qebehsenuef (Falcon) — Guardian of the WEST','文物修复备忘：\n1. 残破莎草纸须先刷涂阿拉伯树胶再贴合至透光玻璃台。\n2. 正面（Recto）纤维呈水平纹路，校准四片残纸至 0° 即可点亮背光显出背面诏令。\n\n四尊卡诺匹斯神罐索引（从左到右）：\n• 人首罐（伊姆塞特）—— 守护南方\n• 狒狒首罐（哈皮）  —— 守护北方\n• 豺首罐（杜阿穆特夫）—— 守护东方\n• 隼首罐（凯贝塞努夫）—— 守护西方']);
    if (act === 'r43_combineShard') {
      if (has('r43_shard_sized')) { say(L('Papyrus Shard 4 is already coated with gum-arabic!', '莎草纸碎片 4 已经刷好阿拉伯树胶了！')); return render(); }
      const ok = (state.selected === 'papyrusShard4' && state.inv.includes('sizingBrush')) || (state.selected === 'sizingBrush' && state.inv.includes('papyrusShard4'));
      if (ok) {
        removeItem('papyrusShard4'); removeItem('sizingBrush'); state.flags.add('r43_shard_sized');
        if (!state.inv.includes('mendedShard4')) state.inv.push('mendedShard4');
        state.overlay = null; sfx.unlock();
        say(L('Coated frayed fibers with archival Gum-Arabic — Gum-Sized Papyrus Shard 4 added to toolbox!', '莎草纸残片边缘已刷涂阿拉伯树胶——「涂胶莎草纸碎片4」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Papyrus Shard 4 & Gum-Arabic Brush, hold one in toolbox, and tap above!', '请集齐「残缺莎草纸碎片4」与「阿拉伯树胶毛刷」，选中其一再点击上方涂胶！'));
      }
      return render();
    }
    if (act === 'r43_placeShard4') {
      if (has('r43_shard4_in')) { state.overlay = 'r43LightTable'; return render(); }
      if (state.selected === 'mendedShard4') {
        removeItem('mendedShard4'); state.flags.add('r43_shard4_in'); state.overlay = 'r43LightTable'; sfx.keyInsert();
        say(L('Bonded Gum-Sized Shard 4 onto the glass light-table! Rotate all 4 shards to 0° horizontal grain to ignite the amber backlight.', '涂胶莎草纸碎片 4 已贴合上透光台！点击碎片全部旋至 0° 水平纤维即可点亮背光。'), true);
      } else if (state.selected === 'papyrusShard4' || state.selected === 'sizingBrush') {
        sfx.locked(); say(L('Frayed dry papyrus tears on glass! Tap 🔍 on Papyrus Shard 4 in toolbox and coat with Gum-Arabic Brush first.', '干燥散边残片无法贴合！先点道具栏「残缺莎草纸碎片4」🔍 用阿拉伯树胶毛刷涂胶！'));
      } else {
        state.overlay = 'r43LightTable'; sfx.zoom();
        say(L('Bottom-right cartouche slot is empty — coat & bring Gum-Sized Shard 4!', '右下角残片空缺——请先涂胶并放入「涂胶莎草纸碎片4」！'));
      }
      return render();
    }
    if (act === 'r43_openLightTable') { state.overlay = 'r43LightTable'; sfx.zoom(); return render(); }
    if (act.startsWith('r43Shard:')) {
      const i = Number(act.split(':')[1]);
      if (has('r43_lighttable_lit') || !has('r43_shard4_in')) return render();
      state.r43Shards[i] = (state.r43Shards[i] + 90) % 360; sfx.fabric();
      if (state.r43Shards.every(a => a === 0)) {
        state.flags.add('r43_lighttable_lit'); sfx.unlock();
        say(L('Cartouche restored & amber backlight illuminated (wide view updated)! Verso decree reads: 16c 3p 2f − 9c 5p 3f, "SEALED IN THE WEST UNDER FALCON WINGS"!', '王名圈完美复原，琥珀背光大亮（全景更新）！背面诏令显出：16肘3掌2指 − 9肘5掌3指，「封于西方隼翼之下」！'), true);
      }
      return render();
    }
    if (act === 'r43_openNilometer') { state.overlay = 'r43Nilometer'; sfx.zoom(); return render(); }
    if (act.startsWith('r43Nilo:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r43_nilometer_solved')) return render();
      const maxes = [16, 6, 3];
      state.r43Nilometer[i] = Math.max(0, Math.min(maxes[i], state.r43Nilometer[i] + d));
      sfx.screw();
      if (state.r43Nilometer[0] === 6 && state.r43Nilometer[1] === 4 && state.r43Nilometer[2] === 3) {
        state.flags.add('r43_nilometer_solved'); state.overlay = null; sfx.unlock();
        say(L('6 Cubits · 4 Palms · 3 Fingers exact! Limestone Nilometer recess slides open revealing the Carved Scarab Seal Stamp!', '6 肘 · 4 掌 · 3 指精准通过！石灰岩水位尺暗格滑开，露出雕花圣甲虫印章！'), true);
      }
      return render();
    }
    if (act === 'r43_takeScarab') { state.flags.add('r43_scarab_taken'); addItem('scarabStamp'); return render(); }
    if (act.startsWith('r43_tapWrongJar:')) {
      const who = act.split(':')[1];
      const names = {
        human: L('Imsety (Human-headed — Guardian of the SOUTH). Not the Western Falcon guardian!', '人首罐伊姆塞特守护南方——并非诏令中的西方隼翼守护神！'),
        baboon: L('Hapi (Baboon-headed — Guardian of the NORTH). Not the Western Falcon guardian!', '狒狒首罐哈皮守护北方——并非诏令中的西方隼翼守护神！'),
        jackal: L('Duamutef (Jackal-headed — Guardian of the EAST). Not the Western Falcon guardian!', '豺首罐杜阿穆特夫守护东方——并非诏令中的西方隼翼守护神！')
      };
      sfx.locked(); say(names[who] || ''); return render();
    }
    if (act === 'r43_pressScarabFalcon') {
      if (state.selected === 'scarabStamp') {
        removeItem('scarabStamp'); state.flags.add('r43_stamp_in'); sfx.keyInsert();
        say(L('Pressed Carved Scarab Seal Stamp into the Falcon-headed Qebehsenuef (West) jar bayonet collar! Tap again to twist 90° clockwise.', '圣甲虫印章已精准压入西方隼首神罐盖卡口！再点一次顺时针旋 90° 开盖。'), true);
      } else {
        sfx.locked(); say(L('Falcon-headed Qebehsenuef jar (Guardian of the West) has a recessed scarab bayonet seal! Retrieve & hold the Carved Scarab Seal Stamp.', '西方隼首神罐盖上刻着圣甲虫卡口暗锁！请先解开水位尺取出「雕花圣甲虫印章」。'));
      }
      return render();
    }
    if (act === 'r43_twistScarab') return performPropTurn('r43_stamp_in', () => {
      state.flags.add('r43_jar_open'); sfx.unlock();
      say(L('Twisted Scarab Stamp 90° clockwise — heavy alabaster falcon lid lifts off revealing the Brass Museum Vault Key!', '顺时针旋 90° 启开雪花石膏隼首罐盖，露出黄铜博物馆密室钥匙！'), true);
    });
    if (act === 'r43_takeMuseumKey') { state.flags.add('r43_key_taken'); addItem('museumKey'); return render(); }
    if (act === 'r43_readEmptyJar') { say(L('The Falcon-headed Qebehsenuef jar is empty — you already retrieved the Brass Museum Vault Key!', '西方隼首神罐已空，你已经取出博物馆密室钥匙！')); return render(); }
    if (act === 'r43_insertKey') {
      if (state.selected === 'museumKey') {
        removeItem('museumKey'); state.flags.add('r43_door_key_in'); sfx.keyInsert();
        say(L('Inserted Brass Museum Vault Key into the wrought-iron archway mortise! Tap again to turn & swing open.', '博物馆密室钥匙已插入锻铁拱门锁芯！再点一次转动开门！'), true);
      } else {
        sfx.locked(); say(L('Wrought-iron Cairo archway grille is locked! Pick Museum Vault Key from your toolbox first.', '开罗博物馆锻铁拱门紧锁！请先拿起「博物馆密室钥匙」。'));
      }
      return render();
    }
    if (act === 'r43_turnKey') return performPropTurn('r43_dkey_in', () => {
      state.flags.add('r43_door_open'); sfx.doorOpen();
      say(L('Turned the iron archway bolt and stepped into the sunlit 1922 Cairo Antiquities gallery — Room 43 escaped!', '旋开锻铁拱门栓步出阳光洒落的 1922 开罗古物博物馆展廊——第 43 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 44 ===
    if (act === 'r44_readFrieze') return openNote(['Nabataean Astronomical & Hydraulic Frieze','佩特拉纳巴泰天文与水利砂岩浮雕'],['PETRA NICHE 44 · ROSE-RED CANYON','44 号玫瑰砂岩圣龛 · 日晷与水渠铭刻'],['1. SOLAR-NOON ELEVATION CARVING:\n   • Petra Latitude:  φ = 30° N\n   • Ecliptic Tilt:   ε = 23°\n   • Equinox Altitude = 90° − φ\n   • Summer / Winter Solstice = Equinox ± ε\n\n2. 72-LITER TERRACOTTA AQUEDUCT EQUILIBRIUM:\n   • Spring Inlet = 72 L → Upper Weir A (L : R)\n   • Left Weir B splits L into Cistern 1 & Cistern 2\n   • Right Weir C splits R into Cistern 2 & Cistern 3\n   • Float Equilibrium Targets: C1 = 36 L · C2 = 20 L · C3 = 16 L','1. 正午太阳高度角浮雕：\n   • 佩特拉纬度：φ = 30° N\n   • 黄赤交角：  ε = 23°\n   • 春秋分日高 = 90° − φ\n   • 夏至 / 冬至日高 = 春秋分 ± ε\n\n2. 72 升三级陶管水渠配平铭文：\n   • 泉眼总流量 72 升 → 上闸 A 分流左右支渠\n   • 左闸 B 分入蓄水池 1 与池 2；右闸 C 分入池 2 与池 3\n   • 浮石平衡水位：池 1 = 36 升 · 池 2 = 20 升 · 池 3 = 16 升']);
    if (act === 'r44_takeGnomon') { state.flags.add('r44_rod_taken'); addItem('gnomonRod'); return render(); }
    if (act === 'r44_takeWax') { state.flags.add('r44_wax_taken'); addItem('waxPlug'); return render(); }
    if (act === 'r44_seatRod') {
      if (state.selected === 'gnomonRod') {
        removeItem('gnomonRod'); state.flags.add('r44_rod_in'); sfx.keyInsert();
        say(L('Seated Bronze Sundial Gnomon Rod upright in the sandstone altar socket! Tap again to align the 3 altitude rings.', '青铜日晷立表针已竖直插入砂岩祭坛底座！再点一次校准三节气高度环。'), true);
      } else {
        sfx.locked(); say(L('Sandstone equinox dial socket is empty! Collect & seat the Bronze Gnomon Rod from the amphorae niche first.', '砂岩日晷中央缺少表针！先在陶罐龛拾取并插入「青铜日晷立表针」。'));
      }
      return render();
    }
    if (act === 'r44_openDialFromProp') return performPropTurn('r44_rod_in', () => { state.overlay = 'r44EquinoxDial'; sfx.zoom(); say(L('Gnomon casts a sharp shadow — dial Summer, Equinox, and Winter altitude rings for Petra (30° N)!', '立表针投下锐利日影——按佩特拉北纬 30° 校准夏至、春秋分与冬至三环高度角！')); });
    if (act === 'r44_openDial') { state.overlay = 'r44EquinoxDial'; sfx.zoom(); return render(); }
    if (act.startsWith('r44Sun:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r44_sundial_solved') || !has('r44_rod_in')) return render();
      state.r44SunRings[i] = Math.max(20, Math.min(90, state.r44SunRings[i] + d));
      sfx.keybeep(i + 2);
      if (state.r44SunRings[0] === 83 && state.r44SunRings[1] === 60 && state.r44SunRings[2] === 37) {
        state.flags.add('r44_sundial_solved'); state.overlay = null; sfx.unlock();
        say(L('83° · 60° · 37° aligned! Sun-slit beam pierces all three bronze apertures, opening the spring niche with the Porous Terracotta Sluice Plug!', '83° · 60° · 37° 三孔准直！峡谷光柱贯通三环，下方泉龛弹开露出素烧陶质水闸塞！'), true);
      }
      return render();
    }
    if (act === 'r44_takePlug') { state.flags.add('r44_plug_taken'); addItem('sluicePlug'); return render(); }
    if (act === 'r44_combinePlug') {
      if (has('r44_plug_waxed')) { say(L('Terracotta Sluice Plug is already beeswax-sealed watertight!', '素烧陶塞已经涂满荒漠蜂蜡做好防水密封了！')); return render(); }
      const ok = (state.selected === 'sluicePlug' && state.inv.includes('waxPlug')) || (state.selected === 'waxPlug' && state.inv.includes('sluicePlug'));
      if (ok) {
        removeItem('sluicePlug'); removeItem('waxPlug'); state.flags.add('r44_plug_waxed');
        if (!state.inv.includes('sealedSluicePlug')) state.inv.push('sealedSluicePlug');
        state.overlay = null; sfx.unlock();
        say(L('Rubbed thick Desert Beeswax around the tapered terracotta rim — Wax-Sealed Plug added to toolbox!', '荒漠蜂蜡均匀封涂在陶塞外缘——「涂蜡防水陶闸塞」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Terracotta Plug & Desert Beeswax, hold one in toolbox, and tap above!', '请集齐「素烧陶质水闸塞」与「荒漠密封蜂蜡块」，选中其一再点击上方涂蜡！'));
      }
      return render();
    }
    if (act === 'r44_plugDrain') {
      if (state.selected === 'sealedSluicePlug') {
        removeItem('sealedSluicePlug'); state.flags.add('r44_plug_in'); sfx.keyInsert();
        say(L('Wedged Wax-Sealed Terracotta Plug watertight into the cracked Gate C drain! Tap again to regulate Weirs A, B, C.', '涂蜡防水陶闸塞已紧塞入 C 闸裂口！再点一次调节 A、B、C 三道分水闸。'), true);
      } else if (state.selected === 'sluicePlug' || state.selected === 'waxPlug') {
        sfx.locked(); say(L('Unglazed terracotta leaks under pressure! Tap 🔍 on Terracotta Plug in toolbox & waterproof it with Desert Beeswax first.', '素烧陶塞会渗漏泄压！先点道具栏「素烧陶质水闸塞」🔍 用荒漠密封蜂蜡块涂蜡！'));
      } else {
        state.overlay = 'r44CisternCascade'; sfx.zoom();
        say(L('Gate C overflow drain is cracked! Waterproof & insert the Wax-Sealed Terracotta Plug first.', 'C 闸溢流口开裂！先防水密封并塞入「涂蜡防水陶闸塞」。'));
      }
      return render();
    }
    if (act === 'r44_openCisternFromProp') return performPropTurn('r44_plug_in', () => { state.overlay = 'r44CisternCascade'; sfx.zoom(); say(L('Gate C watertight! Set Weirs A, B, C so 72 L fills Cisterns 1 / 2 / 3 to 36 / 20 / 16 L!', 'C 闸滴水不漏！调节三道水闸将 72 升泉水精确分流至 36 / 20 / 16 升！')); });
    if (act === 'r44_openCistern') { state.overlay = 'r44CisternCascade'; sfx.zoom(); return render(); }
    if (act.startsWith('r44Weir:')) {
      const idx = Number(act.split(':')[1]);
      if (has('r44_cistern_solved') || !has('r44_plug_in')) return render();
      state.r44Weirs[idx] = (state.r44Weirs[idx] + 1) % 3;
      sfx.screw();
      if (state.r44Weirs[0] === 2 && state.r44Weirs[1] === 2 && state.r44Weirs[2] === 0) {
        state.flags.add('r44_cistern_solved'); state.overlay = null; sfx.unlock();
        say(L('Weir A=2:1, B=3:1, C=1:2 → 36 L / 20 L / 16 L EXACT! Clear spring water shimmers through all cisterns (wide view updated) & floats unpin the stone portal!', 'A=2:1、B=3:1、C=1:2 精确配平 36 / 20 / 16 升！泉水满渠折射玫瑰金光（全景更新），浮石配重解除巨石密门暗锁！'), true);
      }
      return render();
    }
    if (act === 'r44_tapLockedPortal') { sfx.locked(); say(L('Monolithic rose-sandstone slide bolt is pinned tight! Balance the 72 L aqueduct cistern cascade to float the hydraulic counterweights first.', '玫瑰砂岩巨石横栓被水压暗锁卡死！先配平 72 升三级水渠浮起配重石。')); return render(); }
    if (act === 'r44_pressKeystone') { state.flags.add('r44_portal_unpinned'); sfx.keyInsert(); say(L('Pressed the hydraulic counterweight keystone inward — horizontal carved stone bolt freed! Tap again to heave it open.', '按下水力配重拱心石——巨石横栓咔哒松脱！再点一次推开砂岩密门！'), true); return render(); }
    if (act === 'r44_slideBolt') {
      state.flags.add('r44_door_open'); sfx.doorOpen();
      say(L('Heaved the monolithic rose-sandstone slide bolt aside and emerged into Petra\'s sunlit Siq canyon — Room 44 escaped!', '合力推开玫瑰红砂岩巨石门步入阳光照耀的佩特拉蛇道峡谷——第 44 室逃脱成功！'), true);
      markEscaped(); return render();
    }

    // === ROOM 45 ===
    if (act === 'r45_readAbjadTable') return openNote(['Universal Classical Arabic Abjad Manuscript','纳斯里德手抄本 · 通用古典阿拉伯阿布贾德数值表'],['ALHAMBRA STUDY 45 · 14TH-C. GRANADA','45 号阿尔罕布拉书斋 · 字母数值密码'],['Universal Classical Abjad Values (identical across Andalusian Maghribi & Eastern Mashriqi traditions for 1–50):\n\n• ا Alif = 1   |  ب Ba  = 2   |  ج Jim = 3   |  د Dal = 4\n• ه Ha   = 5   |  و Waw = 6   |  ز Zay = 7   |  ح Hha = 8\n• ط Ta   = 9   |  ي Ya  = 10\n• ك Kaf  = 20  |  ل Lam = 30  |  م Mim = 40  |  ن Nun = 50\n\nUncover the 4-word stucco frieze behind the 2×3 Alicatado dado and sum each word\'s letters for the marble fountain rings!','通用古典阿拉伯阿布贾德数值表（1–50 数值在安达卢西亚与东方体系完全一致）：\n\n• ا (Alif) = 1   ｜  ب (Ba)  = 2   ｜  ج (Jim) = 3   ｜  د (Dal) = 4\n• ه (Ha)   = 5   ｜  و (Waw) = 6   ｜  ز (Zay) = 7   ｜  ح (Hha) = 8\n• ط (Ta)   = 9   ｜  ي (Ya)  = 10\n• ك (Kaf)  = 20  ｜  ل (Lam) = 30  ｜  م (Mim) = 40  ｜  ن (Nun) = 50\n\n解开 2×3 瓷砖壁裙开启灰泥暗龛后，逐词累加四词铭文的数值拨入大理石喷泉铜环！']);
    if (act === 'r45_takeSilkCord') { state.flags.add('r45_cord_taken'); addItem('silkCord'); return render(); }
    if (act === 'r45_openGrid') { state.overlay = 'r45AlicatadoGrid'; sfx.zoom(); return render(); }
    if (act.startsWith('r45Grid:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r45_grid_solved')) return render();
      state.r45GridCounts[i] = Math.max(0, Math.min(24, state.r45GridCounts[i] + d));
      sfx.keybeep(i + 2);
      if (state.r45GridCounts[0] === 6 && state.r45GridCounts[1] === 12 && state.r45GridCounts[2] === 17) {
        state.flags.add('r45_grid_solved'); state.overlay = null; sfx.unlock();
        say(L('06 Stars · 12 Vertices · 17 Edges verified! The lacy stucco muqarnas alcove slides open revealing the 4-word Arabic chronogram & Eyeleted Brass Channel Pin!', '06 金星 · 12 顶点方砖 · 17 边十字精准通过！钟乳石灰泥暗龛滑开，露出四词阿拉伯铭文与带孔黄铜水渠钩针！'), true);
      }
      return render();
    }
    if (act === 'r45_readAlcoveFrieze') return openNote(['Uncovered Stucco Muqarnas Chronogram','灰泥暗龛四词阿拉伯铭文'],['ALCOVE FRIEZE · LEFT TO RIGHT','四词 chronogram 铭文'],['Carved in crisp Nasrid thuluth calligraphy inside the opened stucco alcove:\n\n1. مجد  (M-J-D · Glory):    Mim + Jim + Dal\n2. حكم  (H-K-M · Wisdom):   Hha + Kaf + Mim\n3. ملك  (M-L-K · Kingdom):  Mim + Lam + Kaf\n4. نجم  (N-J-M · Star):     Nun + Jim + Mim\n\nSum each word using the lectern Abjad table and set the 4 marble fountain sluice collars!','灰泥暗龛内精致的纳斯里德书法四词铭文：\n\n1. مجد（M-J-D · 荣耀）：Mim + Jim + Dal\n2. حكم（H-K-M · 智慧）：Hha + Kaf + Mim\n3. ملك（M-L-K · 王国）：Mim + Lam + Kaf\n4. نجم（N-J-M · 星辰）：Nun + Jim + Mim\n\n参照经架阿布贾德数值表逐词求和，拨入大理石喷泉四道黄铜环！']);
    if (act === 'r45_takePin') { state.flags.add('r45_pin_taken'); addItem('channelPin'); return render(); }
    if (act === 'r45_combineGrapple') {
      if (has('r45_grapple_built')) { say(L('Weighted Silk Channel Hook is already knotted!', '配重丝绳水渠钓钩已经绑制完成了！')); return render(); }
      const ok = (state.selected === 'channelPin' && state.inv.includes('silkCord')) || (state.selected === 'silkCord' && state.inv.includes('channelPin'));
      if (ok) {
        removeItem('channelPin'); removeItem('silkCord'); state.flags.add('r45_grapple_built');
        if (!state.inv.includes('weightedGrapple')) state.inv.push('weightedGrapple');
        state.overlay = null; sfx.unlock();
        say(L('Knotted Braided Silk Cord securely through the Brass Channel Pin eyelet — Weighted Silk Hook added to toolbox!', '红金真丝书签绳稳稳系牢在黄铜钩针尾孔——「配重丝绳水渠钓钩」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Brass Channel Pin & Braided Silk Cord, hold one in toolbox, and tap above!', '请集齐「带孔黄铜水渠钩针」与「编织真丝书签绳」，选中其一再点击上方绑制！'));
      }
      return render();
    }
    if (act === 'r45_openFountain') { state.overlay = 'r45AbjadFountain'; sfx.zoom(); return render(); }
    if (act.startsWith('r45Abj:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r45_fountain_flowing')) return render();
      state.r45AbjadDials[i] = Math.max(1, Math.min(120, state.r45AbjadDials[i] + d));
      sfx.keybeep(i + 2);
      if (state.r45AbjadDials[0] === 47 && state.r45AbjadDials[1] === 68 && state.r45AbjadDials[2] === 90 && state.r45AbjadDials[3] === 93) {
        state.flags.add('r45_fountain_flowing'); state.overlay = null; sfx.unlock();
        say(L('47 · 68 · 90 · 93 accepted! Crystal Sierra Nevada water ripples down the Macael marble channel (wide view updated), floating a waterproof bronze capsule under the floor drain lattice!', '47 · 68 · 90 · 93 校验通过！清泉沿白色大理石水渠奔涌（全景同步更新），将防水铜囊冲至排水格栅之下！'), true);
      }
      return render();
    }
    if (act === 'r45_lowerGrapple') {
      if (state.selected === 'weightedGrapple') {
        removeItem('weightedGrapple'); state.flags.add('r45_grapple_in'); sfx.keyInsert();
        say(L('Lowered Weighted Silk Channel Hook through the marble drain lattice — snagged the floating bronze key-capsule! Tap again to haul & unscrew.', '配重丝绳钓钩探入大理石排水格栅勾住了漂浮铜囊！再点一次拉起拧开！'), true);
      } else if (state.selected === 'channelPin' || state.selected === 'silkCord') {
        sfx.locked(); say(L('Too short to reach below the lattice! Tap 🔍 on Brass Channel Pin in toolbox and knot the Braided Silk Cord first.', '长度不够探到格栅深处！先点道具栏「带孔黄铜水渠钩针」🔍 系上真丝书签绳！'));
      } else {
        sfx.locked(); say(L('A waterproof bronze capsule bobs beneath the marble floor drain lattice — craft & lower the Weighted Silk Hook!', '一只防水青铜囊在排水格栅下随波起伏——请组装并垂入「配重丝绳水渠钓钩」！'));
      }
      return render();
    }
    if (act === 'r45_haulCapsule') return performPropTurn('r45_grapple_in', () => {
      state.flags.add('r45_capsule_opened'); sfx.unlock();
      say(L('Hauled up the bronze capsule and unscrewed its waterproof cap — a gleaming Gilded Nasrid Palace Key rests inside!', '钓起青铜囊拧开防水盖，闪耀的鎏金纳斯里德宫殿钥匙正卧其中！'), true);
    });
    if (act === 'r45_takeKey') { state.flags.add('r45_key_taken'); addItem('nasridKey'); return render(); }
    if (act === 'r45_insertKey') {
      if (state.selected === 'nasridKey') {
        removeItem('nasridKey'); state.flags.add('r45_door_key_in'); sfx.keyInsert();
        say(L('Inserted Gilded Nasrid Palace Key into the inlaid cedar keyhole! Tap again to turn & open onto the cypress court.', '鎏金纳斯里德钥匙已插入雪松镶骨门锁孔！再点一次转动开门！'), true);
      } else {
        sfx.locked(); say(L('Cedar-and-bone inlaid Alhambra garden portal is locked. Retrieve & pick the Gilded Nasrid Key first!', '镶骨雪松花园门紧锁！请先从水渠铜囊取出「鎏金纳斯里德钥匙」。'));
      }
      return render();
    }
    if (act === 'r45_turnKey') return performPropTurn('r45_dkey_in', () => {
      state.flags.add('r45_door_open'); sfx.doorOpen();
      say(L('Swung open the inlaid Nasrid garden doors onto Granada\'s sunlit cypress gardens — Room 45 escaped!', '推开雪松镶骨宫门步入格拉纳达阳光柏树庭院——第 45 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 46 ===
    if (act === 'r46_openQuipu') { state.overlay = 'r46QuipuReader'; sfx.fabric(); return render(); }
    if (act === 'r46_openChestKeypad') return openKeypad('r46_chest', '181', 3, ['Basalt Altar Chest Tumbler','玄武岩石匣三位密码锁'], ['Enter the deduced 3-digit value of the Torn Indigo Quipu Cord (Summary 451 minus the 3 intact cords).','输入由顶部汇总绳（451）减去三根完好垂绳反推的残缺靛蓝绳三位数。'], ['100','10','1']);
    if (act === 'r46_takeShank') { state.flags.add('r46_shank_taken'); addItem('bronzePinShank'); return render(); }
    if (act === 'r46_takeMirror') { state.flags.add('r46_mirror_taken'); addItem('sunMirror'); return render(); }
    if (act === 'r46_readEastMark') return openNote(['Trapezoidal Solstice Window Benchmark','梯形至日观测窗正东基准刻痕'],['INTIHUATANA OBSERVATORY 46 · CUSCO 13° S','46 号印加太阳石天文台 · 安第斯日出方位角'],['Chiseled into the polygonal granite sill:\n\n  "DUE EAST EQUINOX AXIS = 090°"\n\nThe three intact colored quipu cords record Cusco\'s horizon sunrise azimuths symmetric ±24° around Due East:\n• Gold (June Solstice)\n• White (Equinox)\n• Crimson (December Solstice)\n\nSeat the Hammered Inca Gold Sun-Mirror in the sill cradle to project sunrise onto the central Intihuatana prism!','多边形花岗岩窗台深镌着天文刻度：\n\n  「春秋分正东基准轴 = 090°」\n\n奇普结绳上三根完好的彩绳记录了库斯科对称分布于正东 ±24° 的三节气日出方位角（金/白/红）。\n将「印加黄金太阳镜」安放在窗台青铜镜座，即可将朝阳折射至中央拴日石碑！']);
    if (act === 'r46_seatMirror') {
      if (state.selected === 'sunMirror') {
        removeItem('sunMirror'); state.flags.add('r46_mirror_seated'); sfx.keyInsert();
        say(L('Seated Hammered Inca Gold Sun-Mirror into the bronze window cradle! Tap again to angle the sunrise beam onto the Intihuatana.', '印加黄金太阳镜已放进梯形窗青铜镜座！再点一次调准角度将朝阳折向拴日石碑。'), true);
      } else {
        sfx.locked(); say(L('Empty bronze sill cradle catches thin Andean dawn light! Unlock the 181 basalt chest & pick Inca Gold Mirror first.', '窗台青铜镜座空着！先解开 181 玄武岩石匣取出「印加黄金太阳镜」。'));
      }
      return render();
    }
    if (act === 'r46_angleMirror') return performPropTurn('r46_mirror_in_prop', () => {
      state.flags.add('r46_mirror_in'); sfx.unlock();
      say(L('Angled Gold Sun-Mirror — a blazing Andean sunrise shaft strikes the central Intihuatana granite monolith! Align the 3 azimuth vanes.', '调准黄金太阳镜角度——炽烈安第斯朝阳金光直射中央拴日石碑！前往校准三支方位标。'), true);
    });
    if (act === 'r46_readBeamActive') { say(L('The Inca Gold Sun-Mirror reflects a steady sunrise shaft onto the central Intihuatana prism!', '印加黄金太阳镜正将耀眼朝阳稳稳折向中央拴日石碑！')); return render(); }
    if (act === 'r46_openIntihuatana') { state.overlay = 'r46Intihuatana'; sfx.zoom(); return render(); }
    if (act.startsWith('r46Az:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r46_intihuatana_solved') || !has('r46_mirror_in')) return render();
      state.r46Azimuths[i] = Math.max(30, Math.min(150, state.r46Azimuths[i] + d));
      sfx.screw();
      if (state.r46Azimuths[0] === 66 && state.r46Azimuths[1] === 90 && state.r46Azimuths[2] === 114) {
        state.flags.add('r46_intihuatana_solved'); state.overlay = null; sfx.unlock();
        say(L('066° · 090° · 114° triple solstice beam converged! Golden rays illuminate the entire chamber (wide view updated) & release the Carved Puma Bronze Ring-Head!', '066° · 090° · 114° 三束朝阳金光完美汇合！全室金碧辉煌（全景同步更新），花岗岩暗龛弹出美洲狮青铜销环！'), true);
      }
      return render();
    }
    if (act === 'r46_takePuma') { state.flags.add('r46_puma_taken'); addItem('pumaRingHead'); return render(); }
    if (act === 'r46_combinePin') {
      if (has('r46_pin_forged')) { say(L('Inca Bronze Lock Pin is already assembled!', '印加青铜门栓销已经拼装完成了！')); return render(); }
      const ok = (state.selected === 'bronzePinShank' && state.inv.includes('pumaRingHead')) || (state.selected === 'pumaRingHead' && state.inv.includes('bronzePinShank'));
      if (ok) {
        removeItem('bronzePinShank'); removeItem('pumaRingHead'); state.flags.add('r46_pin_forged');
        if (!state.inv.includes('incaBronzePin')) state.inv.push('incaBronzePin');
        state.overlay = null; sfx.unlock();
        say(L('Wedge-locked Carved Puma Ring-Head onto Cast-Bronze Shank — Assembled Inca Bronze Pin added to toolbox!', '美洲狮青铜销环楔锁入铸铜销柱——「印加青铜门栓销」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Bronze Pin Shank & Puma Ring-Head, hold one in toolbox, and tap above!', '请集齐「铸铜石门销柱」与「美洲狮青铜销环」，选中其一再点击上方组装！'));
      }
      return render();
    }
    if (act === 'r46_insertPin') {
      if (state.selected === 'incaBronzePin') {
        removeItem('incaBronzePin'); state.flags.add('r46_pin_in'); sfx.keyInsert();
        say(L('Inserted Assembled Inca Bronze Pin into the precision-drilled granite mortise eye! Tap again to slide downward & trip the counter-stone.', '印加青铜门栓销已插入花岗岩石门暗眼！再点一次向下拨脱配重石开门！'), true);
      } else if (state.selected === 'bronzePinShank' || state.selected === 'pumaRingHead') {
        sfx.locked(); say(L('Cannot grip bare shank to trip stone! Tap 🔍 on Bronze Pin Shank in toolbox and lock on the Puma Ring-Head first.', '缺少拉环无法发力拨石！先点道具栏「铸铜石门销柱」🔍 套锁美洲狮青铜销环！'));
      } else {
        sfx.locked(); say(L('Polygonal granite trapezoidal gate requires the Assembled Inca Bronze Pin.', '无灰缝多边形花岗岩石门需要拼装完整的「印加青铜门栓销」。'));
      }
      return render();
    }
    if (act === 'r46_tripGate') return performPropTurn('r46_pin_in_prop', () => {
      state.flags.add('r46_door_open'); sfx.doorOpen();
      say(L('Tripped the internal counter-stone and rolled the massive granite gate open onto snow-capped Andean cloud peaks — ACT 5 FINALE ESCAPED!', '向下拨脱暗藏配重巨石，宏伟花岗岩石门向安第斯云海日出轰然滚开——第五幕古文明圣殿通关！'), true);
      markEscaped();
    });

    // === ROOM 47 ===
    if (act === 'r47_readConsole') return openNote(['USGS 1964 Calibration & Velocity Plaque','1964 USGS 地震台校准与波速铭牌'],['ALASKA LISTENING POST 47 · SEISMOLOGY','47 号地下地震监听哨 · 校准规程'],['1. SMOKED-DRUM CABINET CALIBRATION:\n   • Zero-Line Baseline Drift = +2 mm  (TRUE peak = Crest − 2 mm)\n   • Ignore uncalibrated microseism noise below 0.5 Hz\n   • Enter 4-digit Chart Cabinet code in ascending band order:\n     1 Hz → 2 Hz → 4 Hz → 8 Hz\n\n2. CRUSTAL WAVE TRIANGULATION FORMULA:\n   • v_P = 6.0 km/s   |   v_S = 3.6 km/s\n   • Distance d = (t_S − t_P) / (1/3.6 − 1/6.0) = 9 · Δt km\n   • Wall Map Scale: 1 grid unit = 18 km  →  Radius r = Δt / 2 units','1. 熏黑滚筒图纸柜密码校准：\n   • 零点基线漂移 = +2 mm（真实峰值 = 读出峰高 − 2 mm）\n   • 忽略低于 0.5 Hz 的未校准微震噪波\n   • 按频段由低到高依次输入四位图纸柜密码：1 Hz → 2 Hz → 4 Hz → 8 Hz\n\n2. 地壳纵横波三圆交会定位公式：\n   • P 波速 6.0 km/s，S 波速 3.6 km/s → 震中距 d = 9 · Δt（km）\n   • 断层图比例尺：1 格 = 18 km → 地图半径 r = Δt ÷ 2 格']);
    if (act === 'r47_takeLoupe') { state.flags.add('r47_loupe_taken'); addItem('vernierLoupe'); return render(); }
    if (act === 'r47_seatLoupe') {
      if (state.selected === 'vernierLoupe') {
        removeItem('vernierLoupe'); state.flags.add('r47_loupe_poised'); sfx.keyInsert();
        say(L('Seated Vernier Scale Loupe squarely on the smoked-paper drum glass hood rail! Tap again to slide the vernier hairline & read.', '游标刻度放大镜已架在滚筒玻璃罩导轨上！再点一次滑动游标读出微刻峰值与到时。'), true);
      } else {
        state.overlay = 'r47SeismoDrum'; sfx.zoom();
        say(L('Smoked-paper seismograph traces are microscopic! Pick Vernier Scale Loupe from the USGS console first.', '熏黑纸带刻痕过细！先从控制台拾取并拿起「游标刻度放大镜」。'));
      }
      return render();
    }
    if (act === 'r47_magnifyDrum') return performPropTurn('r47_loupe_in', () => {
      state.flags.add('r47_drum_read');
      if (!state.inv.includes('vernierLoupe') && !has('r47_dividers_cal')) state.inv.push('vernierLoupe');
      state.overlay = 'r47SeismoDrum'; sfx.unlock();
      say(L('Vernier hairline magnified all 5 drum traces & P/S timestamps — and you pocketed the Vernier Scale Loupe back for your dividers!', '游标放大镜清晰读出全部五条震波峰高与三台站到时——游标放大镜已自动收回工具箱以备组合分规！'), true);
    });
    if (act === 'r47_openDrum') { state.overlay = 'r47SeismoDrum'; sfx.zoom(); return render(); }
    if (act === 'r47_openCabinetKeypad') return openKeypad('r47_cabinet', '4379', 4, ['Steel USGS Chart Cabinet Lock','USGS 钢制图纸柜四位密码锁'], ['Subtract +2 mm baseline drift from 1, 2, 4, 8 Hz drum crests (ignore 0.2 Hz noise).','将 1、2、4、8 Hz 频段峰值各减去 +2 mm 基线漂移（忽略 0.2 Hz 噪波）。'], ['Hz1','Hz2','Hz3','Hz4']);
    if (act === 'r47_takeDividers') { state.flags.add('r47_dividers_taken'); addItem('brassDividers'); return render(); }
    if (act === 'r47_readEmptyCabinet') { say(L('Chart cabinet drawer is empty — you already retrieved the Brass Drafting Dividers.', '图纸柜已空，你已经拿走了黄铜绘图分规。')); return render(); }
    if (act === 'r47_combineDividers') {
      if (has('r47_dividers_cal')) { say(L('Calibrated Triangulation Dividers are already assembled!', '游标三角分规已经组装校准完成了！')); return render(); }
      const ok = (state.selected === 'brassDividers' && state.inv.includes('vernierLoupe')) || (state.selected === 'vernierLoupe' && state.inv.includes('brassDividers'));
      if (ok) {
        removeItem('brassDividers'); removeItem('vernierLoupe'); state.flags.add('r47_dividers_cal');
        if (!state.inv.includes('calibratedDividers')) state.inv.push('calibratedDividers');
        state.overlay = null; sfx.unlock();
        say(L('Clamped Vernier Scale Loupe onto Brass Drafting Dividers — Calibrated Dividers added to toolbox!', '游标刻度放大镜夹紧在黄铜分规上——「游标三角分规」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Brass Dividers & Vernier Scale Loupe, hold one in toolbox, and tap above!', '请集齐「黄铜绘图分规」与「游标刻度放大镜」，选中其一再点击上方组合！'));
      }
      return render();
    }
    if (act === 'r47_openMap') { state.overlay = 'r47TriangulationMap'; sfx.zoom(); return render(); }
    if (act === 'r47_seatDividers') {
      if (state.selected === 'calibratedDividers') {
        removeItem('calibratedDividers'); state.flags.add('r47_dividers_in'); sfx.keyInsert();
        say(L('Placed Calibrated Dividers on the backlit fault map — range rings r=5, 4, 3 scribed! Tap again to pin the unique epicenter.', '游标三角分规已架上背光断层图，三台站等距圆弧已绘出！再点一次移动准星锁定震中。'), true);
      } else if (state.selected === 'brassDividers' || state.selected === 'vernierLoupe') {
        sfx.locked(); say(L('Uncalibrated dividers cannot scribe exact 18 km grid rings! Tap 🔍 on Brass Dividers in toolbox and clamp on the Vernier Loupe first.', '未装游标放大镜的分规无法精确画弧！先点道具栏「黄铜绘图分规」🔍 装夹游标放大镜！'));
      } else {
        state.overlay = 'r47TriangulationMap'; sfx.zoom();
        say(L('Backlit fault triangulation map awaits Calibrated Dividers!', '背光断层定位图等待「游标三角分规」！'));
      }
      return render();
    }
    if (act === 'r47_openMapFromProp') return performPropTurn('r47_div_in', () => { state.overlay = 'r47TriangulationMap'; sfx.zoom(); say(L('Range arcs projected! Step the crosshair to the exact triple-circle intersection.', '三圆交会弧线就绪！将准星移至唯一整格震中交点。')); });
    if (act.startsWith('r47Step:')) {
      const [, dxStr, dyStr] = act.split(':');
      const dx = Number(dxStr), dy = Number(dyStr);
      if (has('r47_map_solved') || !has('r47_dividers_in')) return render();
      state.r47GridX = Math.max(1, Math.min(10, state.r47GridX + dx));
      state.r47GridY = Math.max(1, Math.min(10, state.r47GridY + dy));
      sfx.keybeep((state.r47GridX + state.r47GridY) % 8);
      if (state.r47GridX === 7 && state.r47GridY === 6) {
        state.flags.add('r47_map_solved'); state.overlay = null; sfx.unlock();
        say(L('EPICENTER (7, 6) VERIFIED (Alpha r=5, Bravo r=4, Charlie r=3)! Hinged regional fault map swings open (wide view updated) exposing the Seismic Post Exit Key!', '震中 (7, 6) 精准锁定（Alpha r=5、Bravo r=4、Charlie r=3）！背光断层墙图弹开（全景同步更新），露出监听哨钢门钥匙！'), true);
      }
      return render();
    }
    if (act === 'r47_takeBunkerKey') { state.flags.add('r47_key_taken'); addItem('bunkerKey'); return render(); }
    if (act === 'r47_insertKey') {
      if (state.selected === 'bunkerKey') {
        removeItem('bunkerKey'); state.flags.add('r47_door_key_in'); sfx.keyInsert();
        say(L('Inserted Seismic Post Exit Key into the olive-drab steel bulkhead deadbolt! Tap again to turn & escape.', '监听哨钢门钥匙已插入重型门栓锁芯！再点一次旋开防爆门！'), true);
      } else {
        sfx.locked(); say(L('Steel bunker bulkhead door is deadbolted! Triangulate epicenter (7,6) & collect the Seismic Post Key first.', '防爆钢门反锁了！请先定位震中 (7,6) 取出「监听哨钢门钥匙」。'));
      }
      return render();
    }
    if (act === 'r47_turnKey') return performPropTurn('r47_dkey_in', () => {
      state.flags.add('r47_door_open'); sfx.doorOpen();
      say(L('Threw the steel deadbolt and swung open the 1964 Alaskan listening post door into crisp boreal air — Room 47 escaped!', '拨开重型防爆门栓，走出 1964 阿拉斯加地下地震监听哨迎来凛冽北风——第 47 室逃脱成功！'), true);
      markEscaped();
    });

    // === ROOM 48 ===
    if (act === 'r48_readKeysheet') return openNote(['Hut Six Daily Keysheet & Intercepted Tape','六号木屋每日密钥表与截获电传纸带'],['BLETCHLEY PARK HUT 48 · 1943 CRYPTANALYSIS','48 号布莱切利园六号木屋 · 恩尼格玛破译'],['1. DAILY ROTOR & REFLECTOR SPEC (A=0 .. Z=25):\n   • Starting Rotors: R1=04, R2=11, R3=19 → K₁ = (4+11+19) mod 26 = 8\n   • Stepping +1 per character: K_i = 7 + i  (K₁=8 .. K₈=15)\n   • Reciprocal Core: E_K(x) = (25 − x − 2K) mod 26\n   • Plugboard swaps pairs BEFORE and AFTER rotor core\n\n2. ACTIVE STECKERBRETT & INTERCEPTED TAPE:\n   • Active Pairs: A ↔ M  and  E ↔ T  (EXACTLY 1 more disjoint pair unplugged!)\n   • Intercepted Tape:   N Q P K — O L H J\n   • Guaranteed Crib (Pos 1–4):   W A V E\n\nDeduce the unique missing plug pair from WAVE → NQPK, wire it, then decrypt OLHJ (Pos 5–8) for the Bakelite box!','1. 每日转子与反射器规格（A=0 .. Z=25）：\n   • 初始转子：R1=04、R2=11、R3=19 → K₁ = (4+11+19) mod 26 = 8\n   • 每字母步进 +1：K_i = 7 + i（K₁=8 .. K₈=15）\n   • 互反核心变换：E_K(x) = (25 − x − 2K) mod 26\n   • 插线板在进入与离开转子核心前后各互换一次\n\n2. 当前插线与截获纸带：\n   • 已接通字母对：A ↔ M、E ↔ T（恰好缺最后 1 组互斥字母对！）\n   • 截获密文纸带：N Q P K — O L H J\n   • 确认明文线索（1–4位）：W A V E\n\n由 WAVE → NQPK 反推唯一缺失跳线并接入插线板，随后破译第 5–8 位 OLHJ 开启电木密码盒！']);
    if (act === 'r48_takeCable') { state.flags.add('r48_cable_taken'); addItem('patchCable'); return render(); }
    if (act === 'r48_readyCable') {
      if (state.selected === 'patchCable') {
        removeItem('patchCable'); state.flags.add('r48_cable_ready'); sfx.keyInsert();
        say(L('Readied Braided Stecker Patch Cable at the Enigma plugboard! Tap again to jack in the deduced missing letter pair.', '编织插线板跳线已备于插孔面板前！再点一次连接推算出的唯一缺失字母对。'), true);
      } else {
        state.overlay = 'r48Plugboard'; sfx.zoom();
        say(L('Steckerbrett needs its missing third patch cord! Collect & hold Stecker Patch Cable from the desk first.', '插线板缺少第三根跳线！先在破译桌拾取并拿起「编织插线板跳线」。'));
      }
      return render();
    }
    if (act === 'r48_openPlugFromProp') return performPropTurn('r48_cable_in', () => { state.overlay = 'r48Plugboard'; sfx.zoom(); say(L('Patch jacks ready — pick the two letters forming the unique missing Stecker pair!', '跳线插头就绪——点击选择构成唯一缺失跳线的两个字母插孔！')); });
    if (act === 'r48_openPlugboard') { state.overlay = 'r48Plugboard'; sfx.zoom(); return render(); }
    if (act.startsWith('r48Plug:')) {
      const ch = act.split(':')[1];
      if (has('r48_plugboard_solved') || !has('r48_cable_ready')) return render();
      if (['A','M','E','T'].includes(ch)) return render();
      if (state.r48PlugPair.includes(ch)) {
        state.r48PlugPair = state.r48PlugPair.filter(x => x !== ch); sfx.zoom(); return render();
      }
      state.r48PlugPair.push(ch); sfx.keyInsert();
      if (state.r48PlugPair.length === 2) {
        const pair = [...state.r48PlugPair].sort().join('');
        if (pair === 'QV') {
          state.flags.add('r48_plugboard_solved'); state.overlay = null; sfx.unlock();
          say(L('Q ↔ V verified! Rotor lampboard glows warm amber (wide view updated) & the front brass tray springs open revealing the Milled Brass Key Shaft!', 'Q ↔ V 唯一跳线接通！三转子灯盘亮起琥珀暖光（全景同步更新），前铜屉弹出精铣黄铜钥匙杆！'), true);
        } else {
          state.r48PlugPair = []; sfx.locked();
          say(L('Crib WAVE fails to map onto NQPK with that pair — patch cord unplugged! Check Pos 2 (A→M→V vs Q) & Pos 3 (V→Q→P).', '该字母对无法使 WAVE 加密为 NQPK，跳线已拔出！核对第 2 位（A→M→V 却得 Q）与第 3 位（V→Q→P）。'));
        }
      }
      return render();
    }
    if (act === 'r48_takeKeyShaft') { state.flags.add('r48_shaft_taken'); addItem('hutKeyShaft'); return render(); }
    if (act === 'r48_openRotor' || act === 'r48_openBakelite') { state.overlay = 'r48EnigmaRotor'; sfx.zoom(); return render(); }
    if (act.startsWith('r48RotorStep:')) {
      state.r48RotorPos = Math.max(5, Math.min(8, Number(act.split(':')[1])));
      sfx.keybeep(state.r48RotorPos); return render();
    }
    if (act.startsWith('r48Bak:')) {
      const [, iStr, dStr] = act.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (has('r48_bakelite_open')) return render();
      state.r48BakeliteLetters[i] = ((state.r48BakeliteLetters[i] + d) % 26 + 26) % 26;
      sfx.screw();
      const [l0, l1, l2, l3] = state.r48BakeliteLetters;
      if (l0 === 13 && l1 === 14 && l2 === 21 && l3 === 0) {
        state.flags.add('r48_bakelite_open'); state.overlay = null; sfx.unlock();
        say(L('N · O · V · A decrypted & verified! Dark-brown Bakelite cipher box clicks open revealing the Bakelite Key Grip Bow!', 'N · O · V · A 明文校验通过！深棕电木密码盒咔哒弹开，露出电木钥匙握柄！'), true);
      }
      return render();
    }
    if (act === 'r48_takeKeyBow') { state.flags.add('r48_bow_taken'); addItem('hutKeyBow'); return render(); }
    if (act === 'r48_combineHutKey') {
      if (has('r48_key_forged')) { say(L('Hut Six Master Key is already assembled!', '六号木屋总钥匙已经组装完成了！')); return render(); }
      const ok = (state.selected === 'hutKeyShaft' && state.inv.includes('hutKeyBow')) || (state.selected === 'hutKeyBow' && state.inv.includes('hutKeyShaft'));
      if (ok) {
        removeItem('hutKeyShaft'); removeItem('hutKeyBow'); state.flags.add('r48_key_forged');
        if (!state.inv.includes('hutMasterKey')) state.inv.push('hutMasterKey');
        state.overlay = null; sfx.unlock();
        say(L('Threaded Bakelite Key Grip Bow onto Milled Brass Key Shaft — Hut Six Master Key added to toolbox!', '电木钥匙握柄旋紧上精铣黄铜钥匙杆——「六号木屋总钥匙」已收入工具箱！'), true);
      } else {
        sfx.locked(); say(L('Collect BOTH Milled Key Shaft & Bakelite Key Bow, hold one in toolbox, and tap above!', '请集齐「精铣黄铜钥匙杆」与「电木钥匙握柄」，选中其一再点击上方组装！'));
      }
      return render();
    }
    if (act === 'r48_insertKey') {
      if (state.selected === 'hutMasterKey') {
        removeItem('hutMasterKey'); state.flags.add('r48_door_key_in'); sfx.keyInsert();
        say(L('Inserted Hut Six Master Key into the blackout timber door mortise! Tap again to turn bolt & escape.', '六号木屋总钥匙已插入灯火管制木门锁芯！再点一次旋开通关！'), true);
      } else if (state.selected === 'hutKeyShaft' || state.selected === 'hutKeyBow') {
        sfx.locked(); say(L('Incomplete master key! Tap 🔍 on Milled Key Shaft in toolbox and screw on the Bakelite Key Bow first.', '总钥匙尚未组装！先点道具栏「精铣黄铜钥匙杆」🔍 旋合电木钥匙握柄！'));
      } else {
        sfx.locked(); say(L('1943 blackout timber exit door is locked tight. Assemble & pick Hut Six Master Key first!', '1943 灯火管制木门反锁了！请先组装并拿起「六号木屋总钥匙」。'));
      }
      return render();
    }
    if (act === 'r48_turnKey') return performPropTurn('r48_dkey_in', () => {
      state.flags.add('r48_door_open'); sfx.doorOpen();
      say(L('Retracted the mortise bolt and pulled open the blackout door onto misty 1943 Bletchley Park — WAVE 5 GRAND FINALE ESCAPED!', '拨开锁舌拉开门扉，步出薄雾笼罩的 1943 布莱切利园——第五波全部十室圆满通关！'), true);
      markEscaped();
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
