// Door -> shelves (index 0 = top) -> SKUs sharing the shelf width equally. Source of truth; docs/planogramma.md mirrors it.
export const PLANOGRAM = {
  drinks: { shelves: 5, doorW: 0.63, gap: 0.36, doors: [
    { name: 'Pepsi', shelves: [['pepsi_033c'], ['pepsi_05'], ['pepsi_05'], ['pepsi_1'], ['pepsi_15', 'pepsi_2']] },
    { name: 'Fanta', shelves: [['fanta_033c'], ['fanta_05'], ['fanta_05'], ['fanta_1'], ['fanta_15']] },
    { name: 'RC', shelves: [['rc_033c'], ['rc_05', 'rc_van_05', 'rc_cof_05'], ['rcr_or_05', 'rcr_ll_05'], ['rc_1'], ['rc_15', 'rc_2', 'rcr_or_15', 'rcr_ll_15']] },
    { name: 'Flavis · Оби Ширин', shelves: [['flv_gr_045', 'flv_mj_045'], ['flv_bm_045', 'flv_cs_045'], ['osh_lim_06'], ['osh_lim_1'], ['flv_gr_125', 'flv_mj_125', 'osh_w_15']] },
    { name: 'Оби Зулол', shelves: [['oz_g_05'], ['oz_w_05'], ['oz_w_05', 'oz_g_05'], ['oz_w_1'], ['oz_w_15', 'oz_g_15']] },
    { name: 'Energy', shelves: [['rb_025'], ['rce_reg', 'rce_zero'], ['flash_045', 'gor_045'], ['adr_05'], ['rce_reg', 'flash_045']] },
  ], floor: ['osh_w_6'] },
  dairy: { shelves: 4, doorW: 1.3, gap: 0.48, doors: [
    { name: 'Молочная радость', shelves: [['mr_yog_st', 'mr_yog_ch'], ['mr_kefir_05', 'mr_ryaz_05'], ['mr_kefir_1'], ['mr_kefir_1']] },
    { name: 'Молочная радость', shelves: [['mr_yog_ch'], ['mr_milk_1'], ['mr_milk_1'], ['mr_milk_1']] },
    { name: 'Молочная радость', shelves: [['mr_kaym_250'], ['mr_smet_400'], ['mr_tvor_400'], ['mr_smet_400']] },
    { name: 'Тухм', shelves: [['egg_q_20'], ['egg_c0_10'], ['egg_c1_10'], ['egg_c1_30']] },
  ] },
};
export const FRUIT_ORDER = ['fr_persimmon', 'fr_pomeg', 'fr_mandarin', 'fr_orange', 'fr_apple_r', 'fr_apple_g', 'fr_banana', 'fr_pear', 'fr_lemon', 'fr_grapes'];
// shelf geometry used by the builders and the checker: usable width = doorW - SIDE, max item height = gap - TOP_CLEAR
export const SIDE = 0.06, TOP_CLEAR = 0.012;
