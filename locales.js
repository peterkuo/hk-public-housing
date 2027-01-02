'use strict';

const messages = {
  'zh-HK': {
    title: '香港公屋與居屋入息資產自檢 (2026/27)',
    skipToMain: '跳至試算表',
    appName: '香港公屋與居屋自檢',
    appSub: '房委會 2026/27 年度 · 公屋 1–10+ 人入息資產限額與居屋白表對照',
    langLabel: '語言',
    offlineSave: '離線保存',
    offlineTitle: '下載單一離線 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: 'HKHA 2026/27（2026年4月1日生效）· 1–10+ 人公屋限額 · 強積金扣減 · 全長者 60+ 雙倍資產',
    msPrhLabel: '公屋資格',
    msIncomeLabel: '審核月入',
    msAssetLabel: '資產上限',
    inputsHeading: '家庭入息、資產與寬免條件',
    resetBtn: '重設',
    presetDefault2p: '2人家庭 · 2萬月入',
    presetSingleMpf: '1人 · 扣強積金過關',
    presetFamily4p: '4人家庭 · 資產壓線',
    presetElderly2p: '2人全長者 · 雙倍資產',
    lblSchedule: '房委會限額年度',
    optSchedule2026: '2026/27（2026年4月生效）',
    optSchedule2025: '2025/26（歷史對照）',
    hintSchedule: '預設採用 2026/27 最新生效公屋限額，亦可切換 2025/26 作比較',
    lblSize: '家庭人數 (1–10+)',
    hintSize: '輸入 1 至 10（10 代表 10 人或以上）',
    lblGrossIncome: '每月家庭總入息 (HK$)',
    hintGrossIncome: '扣減強制性強積金前之每月總入息（整數 HK$0–500,000）',
    lblMpf: '強制性強積金供款 (HK$)',
    hintMpf: '法定僱員 5% MPF/ORSO 供款（每人上限 HK$1,500，自願供款不計）',
    lblAssets: '家庭總資產淨值 (HK$)',
    hintAssets: '存款、投資、物業及車輛等資產淨值總額（整數 HK$0–10,000,000）',
    lblElderly: '全長者家庭（全部成員年滿 60 歲）',
    optElderlyNo: '否（一般家庭資產限額）',
    optElderlyYes: '是（公屋資產限額 2 倍）',
    hintElderly: '全長者公屋申請家庭之資產淨值限額為一般家庭之 2 倍；居屋白表不設雙倍',
    saveToggle: '在本機瀏覽器記住輸入數值',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '2026/27 公屋及居屋白表審核結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiPrhStatus: '公屋申請資格',
    kpiNetIncome: '審核每月入息',
    kpiIncomeLimit: '公屋入息限額',
    kpiAssetLimit: '公屋資產限額',
    breakdownHeading: '入息與資產淨值核對明細（整數 HK$）',
    rowSchedule: '套用限額年度',
    rowHouseholdSize: '家庭人數',
    rowNetIncome: '審核月入（總入息 − 強制性 MPF）',
    rowIncomeLimit: '公屋每月入息限額',
    rowIncomeHeadroom: '公屋入息餘額／超額',
    rowBaseAssetLimit: '一般家庭公屋資產限額',
    rowAssetLimit: '適用公屋資產限額（含全長者寬免）',
    rowAssetHeadroom: '公屋資產餘額／超額',
    rowHosStatus: '居屋白表（HOS）參考資格',
    rowHosLimits: '居屋白表入息／資產上限',
    valEligible: '符合限額',
    valIncomeOver: '入息超額',
    valAssetOver: '資產超額',
    valBothOver: '雙項超額',
    valHosEligible: '符合白表限額',
    valHosIneligible: '超出白表限額',
    valHeadroomLeft: '尚餘 {amt}',
    valHeadroomOver: '超出 {amt}',
    valSizeUnit: '{n} 人',
    valSize10Plus: '10 人或以上',
    valSchedule2026: '2026/27 年度（2026-04-01 生效）',
    valSchedule2025: '2025/26 年度（歷史對照）',
    statusEligible: '符合公屋入息及資產淨值限額（按所選房委會年度標準）。',
    statusIncomeOver: '審核每月入息超出公屋限額；請核對強制性強積金扣減或參考居屋白表。',
    statusAssetOver: '家庭總資產淨值超出公屋限額；若全部成員年滿 60 歲可啟用雙倍資產寬免。',
    statusBothOver: '審核月入及總資產淨值均超出公屋限額；可同步核對居屋白表上限。',
    errInvalidInput: '部分輸入格式或範圍無效，請輸入整數金額（不可含千分位逗號或小數）並修正紅框欄位。',
    copied: '已複製試算摘要至剪貼簿。',
    shared: '已複製乾淨分享連結（不含個人敏感數值）。',
    copyFailed: '剪貼簿無法使用，請於下方手動選取複製。',
    csvDone: '已匯出 CSV 試算表。',
    manualCopyLabel: '剪貼簿無法使用 — 請手動選取複製：',
    sourcesHeading: '2026/27 官方資料來源與適用範圍說明',
    caveatText: '本工具依據香港房屋委員會（HKHA）2026/27 年度公屋入息及資產淨值限額（2026 年 4 月 1 日生效，1–10+ 人）與居屋白表參考限額製作，全程於本機離線運算、零資料上傳。結果僅供初步自檢參考，不構成正式審核或法律意見；綠表申請人、香港居留年期（7 年）及 24 個月內無擁有香港住宅物業等規定須另向房委會核實。',
    aboutBody: '香港公屋與居屋入息資產自檢（HK PRH & HOS Eligibility）專為香港居民離線核對 2026/27 年度房委會公屋 1–10+ 人入息及資產上限、強制性強積金扣減及全長者 60+ 雙倍資產寬免而設。',
    browserUpdates: '連網開啟本頁時會自動檢查更新。',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載更新，將於下次開啟時套用。',
    updateFailed: '檢查更新失敗，請稍後再試。',
    undoNotice: '已重設或切換預設情境。',
    undoBtn: '復原上一步',
    conflictNotice: '其他分頁已更新本機儲存資料。',
    reloadLatest: '載入最新儲存',
    overwriteSaved: '以目前畫面覆寫',
    corruptNotice: '本機儲存資料已損毀或格式不相容。',
    recoverDefaults: '修復儲存',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '無法清除瀏覽器本機儲存，請重試。',
    retryClear: '重試清除'
  },
  'zh-TW': {
    title: '香港公屋與居屋入息資產自檢 (2026/27)',
    skipToMain: '跳至試算表',
    appName: '香港公屋與居屋自檢',
    appSub: '房委會 2026/27 年度 · 公屋 1–10+ 人入息資產限額與居屋白表對照',
    langLabel: '語言',
    offlineSave: '離線保存',
    offlineTitle: '下載單一離線 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: 'HKHA 2026/27（2026年4月1日生效）· 1–10+ 人公屋限額 · 強積金扣減 · 全長者 60+ 雙倍資產',
    msPrhLabel: '公屋資格',
    msIncomeLabel: '審核月入',
    msAssetLabel: '資產上限',
    inputsHeading: '家庭入息、資產與寬免條件',
    resetBtn: '重設',
    presetDefault2p: '2人家庭 · 2萬月入',
    presetSingleMpf: '1人 · 扣強積金過關',
    presetFamily4p: '4人家庭 · 資產壓線',
    presetElderly2p: '2人全長者 · 雙倍資產',
    lblSchedule: '房委會限額年度',
    optSchedule2026: '2026/27（2026年4月生效）',
    optSchedule2025: '2025/26（歷史對照）',
    hintSchedule: '預設採用 2026/27 最新生效公屋限額，亦可切換 2025/26 作比較',
    lblSize: '家庭人數 (1–10+)',
    hintSize: '輸入 1 至 10（10 代表 10 人或以上）',
    lblGrossIncome: '每月家庭總入息 (HK$)',
    hintGrossIncome: '扣減強制性強積金前之每月總入息（整數 HK$0–500,000）',
    lblMpf: '強制性強積金供款 (HK$)',
    hintMpf: '法定僱員 5% MPF/ORSO 供款（每人上限 HK$1,500，自願供款不計）',
    lblAssets: '家庭總資產淨值 (HK$)',
    hintAssets: '存款、投資、物業及車輛等資產淨值總額（整數 HK$0–10,000,000）',
    lblElderly: '全長者家庭（全部成員年滿 60 歲）',
    optElderlyNo: '否（一般家庭資產限額）',
    optElderlyYes: '是（公屋資產限額 2 倍）',
    hintElderly: '全長者公屋申請家庭之資產淨值限額為一般家庭之 2 倍；居屋白表不設雙倍',
    saveToggle: '在本機瀏覽器記住輸入數值',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '2026/27 公屋及居屋白表審核結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiPrhStatus: '公屋申請資格',
    kpiNetIncome: '審核每月入息',
    kpiIncomeLimit: '公屋入息限額',
    kpiAssetLimit: '公屋資產限額',
    breakdownHeading: '入息與資產淨值核對明細（整數 HK$）',
    rowSchedule: '套用限額年度',
    rowHouseholdSize: '家庭人數',
    rowNetIncome: '審核月入（總入息 − 強制性 MPF）',
    rowIncomeLimit: '公屋每月入息限額',
    rowIncomeHeadroom: '公屋入息餘額／超額',
    rowBaseAssetLimit: '一般家庭公屋資產限額',
    rowAssetLimit: '適用公屋資產限額（含全長者寬免）',
    rowAssetHeadroom: '公屋資產餘額／超額',
    rowHosStatus: '居屋白表（HOS）參考資格',
    rowHosLimits: '居屋白表入息／資產上限',
    valEligible: '符合限額',
    valIncomeOver: '入息超額',
    valAssetOver: '資產超額',
    valBothOver: '雙項超額',
    valHosEligible: '符合白表限額',
    valHosIneligible: '超出白表限額',
    valHeadroomLeft: '尚餘 {amt}',
    valHeadroomOver: '超出 {amt}',
    valSizeUnit: '{n} 人',
    valSize10Plus: '10 人或以上',
    valSchedule2026: '2026/27 年度（2026-04-01 生效）',
    valSchedule2025: '2025/26 年度（歷史對照）',
    statusEligible: '符合公屋入息及資產淨值限額（按所選房委會年度標準）。',
    statusIncomeOver: '審核每月入息超出公屋限額；請核對強制性強積金扣減或參考居屋白表。',
    statusAssetOver: '家庭總資產淨值超出公屋限額；若全部成員年滿 60 歲可啟用雙倍資產寬免。',
    statusBothOver: '審核月入及總資產淨值均超出公屋限額；可同步核對居屋白表上限。',
    errInvalidInput: '部分輸入格式或範圍無效，請輸入整數金額（不可含千分位逗號或小數）並修正紅框欄位。',
    copied: '已複製試算摘要至剪貼簿。',
    shared: '已複製乾淨分享連結（不含個人敏感數值）。',
    copyFailed: '剪貼簿無法使用，請於下方手動選取複製。',
    csvDone: '已匯出 CSV 試算表。',
    manualCopyLabel: '剪貼簿無法使用 — 請手動選取複製：',
    sourcesHeading: '2026/27 官方資料來源與適用範圍說明',
    caveatText: '本工具依據香港房屋委員會（HKHA）2026/27 年度公屋入息及資產淨值限額（2026 年 4 月 1 日生效，1–10+ 人）與居屋白表參考限額製作，全程於本機離線運算、零資料上傳。結果僅供初步自檢參考，不構成正式審核或法律意見；綠表申請人、香港居留年期（7 年）及 24 個月內無擁有香港住宅物業等規定須另向房委會核實。',
    aboutBody: '香港公屋與居屋入息資產自檢（HK PRH & HOS Eligibility）專為香港居民離線核對 2026/27 年度房委會公屋 1–10+ 人入息及資產上限、強制性強積金扣減及全長者 60+ 雙倍資產寬免而設。',
    browserUpdates: '連網開啟本頁時會自動檢查更新。',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本。',
    updated: '已下載更新，將於下次開啟時套用。',
    updateFailed: '檢查更新失敗，請稍後再試。',
    undoNotice: '已重設或切換預設情境。',
    undoBtn: '復原上一步',
    conflictNotice: '其他分頁已更新本機儲存資料。',
    reloadLatest: '載入最新儲存',
    overwriteSaved: '以目前畫面覆寫',
    corruptNotice: '本機儲存資料已損毀或格式不相容。',
    recoverDefaults: '修復儲存',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '無法清除瀏覽器本機儲存，請重試。',
    retryClear: '重試清除'
  },
  'en': {
    title: 'HK PRH & HOS Eligibility Calculator (2026/27)',
    skipToMain: 'Skip to calculator',
    appName: 'HK PRH & HOS Eligibility',
    appSub: 'HKHA 2026/27 · PRH 1–10+ Person Income & Asset Limits + HOS White Form',
    langLabel: 'Language',
    offlineSave: 'Offline Copy',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'HKHA 2026/27 (Eff. 1 Apr 2026) · 1–10+ PRH Limits · MPF Deduction · 2× Elderly 60+ Assets',
    msPrhLabel: 'PRH Status',
    msIncomeLabel: 'Net Income',
    msAssetLabel: 'Asset Limit',
    inputsHeading: 'Household Income, Assets & Concessions',
    resetBtn: 'Reset',
    presetDefault2p: '2P · HK$20k Income',
    presetSingleMpf: '1P · MPF Deduction',
    presetFamily4p: '4P · Exact Asset Limit',
    presetElderly2p: '2P · 60+ 2× Assets',
    lblSchedule: 'HKHA Limits Schedule',
    optSchedule2026: '2026/27 (Eff. 1 Apr 2026)',
    optSchedule2025: '2025/26 (Historical)',
    hintSchedule: 'Defaults to active 2026/27 PRH limits; switch to 2025/26 for comparison',
    lblSize: 'Household Size (1–10+)',
    hintSize: 'Enter 1 to 10 (10 represents 10 persons or above)',
    lblGrossIncome: 'Monthly Gross Income (HK$)',
    hintGrossIncome: 'Total monthly gross household income before MPF (whole HK$0–500,000)',
    lblMpf: 'Mandatory MPF Deduction (HK$)',
    hintMpf: 'Statutory 5% employee MPF/ORSO (cap HK$1,500/earner; voluntary excluded)',
    lblAssets: 'Household Net Assets (HK$)',
    hintAssets: 'Total net assets in whole HK$ (0–10,000,000, ungrouped integer)',
    lblElderly: 'All-Elderly Household (All Members Aged 60+)',
    optElderlyNo: 'No (Regular PRH Limit)',
    optElderlyYes: 'Yes (2× PRH Asset Limit)',
    hintElderly: 'Doubles the PRH net asset limit for all-elderly 60+ households (HOS unchanged)',
    saveToggle: 'Save inputs locally in this browser',
    clearSaved: 'Clear Saved Data',
    confirmClear: 'Confirm Clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '2026/27 PRH & HOS White Form Assessment',
    copyBtn: 'Copy Summary',
    csvBtn: 'Export CSV',
    shareBtn: 'Share Link',
    printBtn: 'Print A4',
    kpiPrhStatus: 'PRH Eligibility',
    kpiNetIncome: 'Assessed Income',
    kpiIncomeLimit: 'PRH Income Limit',
    kpiAssetLimit: 'PRH Asset Limit',
    breakdownHeading: 'Income & Net Asset Check Breakdown (Whole HK$)',
    rowSchedule: 'Active Schedule Year',
    rowHouseholdSize: 'Household Size',
    rowNetIncome: 'Assessed Monthly Income (Gross − MPF)',
    rowIncomeLimit: 'PRH Monthly Income Limit',
    rowIncomeHeadroom: 'PRH Income Headroom / Excess',
    rowBaseAssetLimit: 'Regular PRH Net Asset Limit',
    rowAssetLimit: 'Effective PRH Asset Limit (incl. 60+ 2×)',
    rowAssetHeadroom: 'PRH Asset Headroom / Excess',
    rowHosStatus: 'HOS White Form Reference Eligibility',
    rowHosLimits: 'HOS White Form Income / Asset Limits',
    valEligible: 'Eligible',
    valIncomeOver: 'Income Over',
    valAssetOver: 'Asset Over',
    valBothOver: 'Both Over',
    valHosEligible: 'HOS Eligible',
    valHosIneligible: 'Over HOS Limit',
    valHeadroomLeft: '+{amt} left',
    valHeadroomOver: '−{amt} over',
    valSizeUnit: '{n} person(s)',
    valSize10Plus: '10+ persons',
    valSchedule2026: '2026/27 (Eff. 2026-04-01)',
    valSchedule2025: '2025/26 (Historical)',
    statusEligible: 'Meets both PRH monthly income and net asset limits for the selected HKHA schedule.',
    statusIncomeOver: 'Assessed monthly income exceeds the PRH limit. Check mandatory MPF deductions or HOS White Form.',
    statusAssetOver: 'Net assets exceed the PRH limit. All-elderly 60+ households qualify for the 2× asset limit.',
    statusBothOver: 'Both assessed monthly income and net assets exceed PRH limits. Check HOS White Form limits below.',
    errInvalidInput: 'One or more inputs are invalid. Enter ungrouped whole integers within range and fix highlighted fields.',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean share link copied (no personal numbers included).',
    copyFailed: 'Clipboard unavailable — please select and copy from the box below.',
    csvDone: 'CSV breakdown exported.',
    manualCopyLabel: 'Clipboard unavailable — select and copy manually:',
    sourcesHeading: 'Official 2026/27 Sources & Scope Notes',
    caveatText: 'Built from official Hong Kong Housing Authority (HKHA) 2026/27 PRH income and net asset limits (effective 1 April 2026, 1–10+ persons) and HOS White Form reference limits. Runs 100% offline with zero data upload. For preliminary self-check only; Green Form exemptions, 7-year HK residence, and 24-month domestic property ownership rules must be verified directly with HKHA.',
    aboutBody: 'HK PRH & HOS Eligibility checks Hong Kong Housing Authority 2026/27 Public Rental Housing (PRH) 1–10+ person income and net asset limits, mandatory MPF deduction, 2× all-elderly 60+ asset concession, and HOS White Form reference limits offline.',
    browserUpdates: 'Updates load automatically when you are online.',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Already up to date.',
    updated: 'Update downloaded. It will apply next time you open the app.',
    updateFailed: 'Update check failed. Try again later.',
    undoNotice: 'Inputs reset or preset applied.',
    undoBtn: 'Undo',
    conflictNotice: 'Another tab updated saved data.',
    reloadLatest: 'Reload Latest',
    overwriteSaved: 'Overwrite Saved',
    corruptNotice: 'Saved browser data is corrupted or incompatible.',
    recoverDefaults: 'Recover Storage',
    clearCorruptOnly: 'Clear Corrupt Data Only',
    resetInputsToo: 'Clear & Reset Inputs',
    clearFailedNotice: 'Could not clear browser storage. Please retry.',
    retryClear: 'Retry Clear'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).toLowerCase().replaceAll('_', '-').trim();
  if (norm === 'zh-hk' || norm === 'zh-mo') return 'zh-HK';
  if (norm === 'zh-tw' || norm === 'zh-hant' || norm.startsWith('zh-hant-')) return 'zh-TW';
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(preferences, language) {
  const list = Array.isArray(preferences) && preferences.length ? preferences : [language];
  for (const item of list) {
    const m = matchLanguage(item);
    if (m) return m;
  }
  return 'zh-HK';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
