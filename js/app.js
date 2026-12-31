const CFG_KEY = "myhub_gas_cfg_v1";
const THEME_KEY = "myhub_theme_v1";
const STORE_KEY = "myhub_local_store_v34";

const LOCAL_TICKER_DICT = [
  // 국내 주요 주식
  { ticker: "005930.KS", name: "삼성전자", currency: "KRW" },
  { ticker: "000660.KS", name: "SK하이닉스", currency: "KRW" },
  { ticker: "035420.KS", name: "NAVER", currency: "KRW" },
  { ticker: "035720.KS", name: "카카오", currency: "KRW" },
  { ticker: "005380.KS", name: "현대차", currency: "KRW" },
  { ticker: "000270.KS", name: "기아", currency: "KRW" },
  { ticker: "373220.KS", name: "LG에너지솔루션", currency: "KRW" },
  { ticker: "207940.KS", name: "삼성바이오로직스", currency: "KRW" },
  { ticker: "068270.KS", name: "셀트리온", currency: "KRW" },
  { ticker: "105560.KS", name: "KB금융", currency: "KRW" },
  { ticker: "055550.KS", name: "신한지주", currency: "KRW" },
  { ticker: "086790.KS", name: "하나금융지주", currency: "KRW" },
  // 국내 상장 미국 지수/배당/커버드콜 ETF
  { ticker: "360750.KS", name: "TIGER 미국S&P500", currency: "KRW" },
  { ticker: "133690.KS", name: "TIGER 미국나스닥100", currency: "KRW" },
  { ticker: "458730.KS", name: "TIGER 미국배당다우존스", currency: "KRW" },
  { ticker: "486290.KS", name: "TIGER 미국나스닥100타겟데일리커버드콜", currency: "KRW" },
  { ticker: "482730.KS", name: "TIGER 미국S&P500타겟데일리커버드콜", currency: "KRW" },
  { ticker: "489250.KS", name: "TIGER 미국배당다우존스타겟커버드콜2호", currency: "KRW" },
  { ticker: "476800.KS", name: "KODEX 한국부동산리츠인프라", currency: "KRW" },
  { ticker: "379800.KS", name: "KODEX 미국S&P500TR", currency: "KRW" },
  { ticker: "379810.KS", name: "KODEX 미국나스닥100TR", currency: "KRW" },
  { ticker: "483290.KS", name: "KODEX 미국배당다우존스타겟커버드콜", currency: "KRW" },
  { ticker: "474220.KS", name: "TIGER 미국테크TOP10타겟커버드콜", currency: "KRW" },
  { ticker: "491620.KS", name: "RISE 미국테크100데일리고정커버드콜", currency: "KRW" },
  { ticker: "490490.KS", name: "SOL 미국배당미국채혼합50", currency: "KRW" },
  { ticker: "446720.KS", name: "SOL 미국배당다우존스", currency: "KRW" },
  { ticker: "381180.KS", name: "TIGER 미국필라델피아반도체나스닥", currency: "KRW" },
  { ticker: "472150.KS", name: "TIGER 배당커버드콜액티브", currency: "KRW" },
  { ticker: "441680.KS", name: "TIGER 미국나스닥100커버드콜(합성)", currency: "KRW" },
  { ticker: "480030.KS", name: "ACE 미국500데일리타겟커버드콜(합성)", currency: "KRW" },
  { ticker: "480040.KS", name: "ACE 미국반도체데일리타겟커버드콜(합성)", currency: "KRW" },
  { ticker: "480020.KS", name: "ACE 미국빅테크7+데일리타겟커버드콜(합성)", currency: "KRW" },
  // 미국 상장 ETF / 커버드콜 / 주요 주식
  { ticker: "SCHD", name: "SCHD (Schwab US Dividend Equity ETF)", currency: "USD" },
  { ticker: "JEPI", name: "JEPI (JPMorgan Equity Premium Income)", currency: "USD" },
  { ticker: "JEPQ", name: "JEPQ (JPMorgan Nasdaq Equity Premium)", currency: "USD" },
  { ticker: "QYLD", name: "QYLD (Global X Nasdaq 100 Covered Call)", currency: "USD" },
  { ticker: "XYLD", name: "XYLD (Global X S&P 500 Covered Call)", currency: "USD" },
  { ticker: "RYLD", name: "RYLD (Global X Russell 2000 Covered Call)", currency: "USD" },
  { ticker: "SPYI", name: "SPYI (NEOS S&P 500 High Income ETF)", currency: "USD" },
  { ticker: "QQQI", name: "QQQI (NEOS Nasdaq-100 High Income ETF)", currency: "USD" },
  { ticker: "DIVO", name: "DIVO (Amplify CWP Enhanced Dividend)", currency: "USD" },
  { ticker: "SVOL", name: "SVOL (Simplify Volatility Premium)", currency: "USD" },
  { ticker: "TSLY", name: "TSLY (YieldMax TSLA Option Income)", currency: "USD" },
  { ticker: "NVDY", name: "NVDY (YieldMax NVDA Option Income)", currency: "USD" },
  { ticker: "CONY", name: "CONY (YieldMax COIN Option Income)", currency: "USD" },
  { ticker: "MSTY", name: "MSTY (YieldMax MSTR Option Income)", currency: "USD" },
  { ticker: "YMAX", name: "YMAX (YieldMax Universe Fund of Option)", currency: "USD" },
  { ticker: "QQQ",  name: "QQQ (Invesco Nasdaq-100 ETF)", currency: "USD" },
  { ticker: "SPY",  name: "SPY (SPDR S&P 500 ETF)", currency: "USD" },
  { ticker: "VOO",  name: "VOO (Vanguard S&P 500 ETF)", currency: "USD" },
  { ticker: "AAPL", name: "애플 (Apple)", currency: "USD" },
  { ticker: "MSFT", name: "마이크로소프트 (Microsoft)", currency: "USD" },
  { ticker: "NVDA", name: "엔비디아 (NVIDIA)", currency: "USD" },
  { ticker: "TSLA", name: "테슬라 (Tesla)", currency: "USD" },
  { ticker: "AMZN", name: "아마존 (Amazon)", currency: "USD" },
  { ticker: "GOOGL", name: "알파벳 A (Alphabet/Google)", currency: "USD" },
  { ticker: "META", name: "메타 (Meta Platforms)", currency: "USD" },
  // 코인
  { ticker: "KRW-BTC", name: "비트코인 (BTC)", currency: "KRW" },
  { ticker: "KRW-ETH", name: "이더리움 (ETH)", currency: "KRW" },
  { ticker: "KRW-XRP", name: "리플 (XRP)", currency: "KRW" },
  { ticker: "KRW-SOL", name: "솔라나 (SOL)", currency: "KRW" },
  { ticker: "KRW-DOGE", name: "도지코인 (DOGE)", currency: "KRW" },
  // 국내 주요 코스닥 (.KQ) 종목
  { ticker: "247540.KQ", name: "에코프로비엠", currency: "KRW" },
  { ticker: "086520.KQ", name: "에코프로", currency: "KRW" },
  { ticker: "196170.KQ", name: "알테오젠", currency: "KRW" },
  { ticker: "028300.KQ", name: "HLB", currency: "KRW" },
  { ticker: "277810.KQ", name: "레인보우로보틱스", currency: "KRW" },
  { ticker: "058470.KQ", name: "리노공업", currency: "KRW" },
  { ticker: "263750.KQ", name: "펄어비스", currency: "KRW" },
  { ticker: "035900.KQ", name: "JYP Ent.", currency: "KRW" },
  { ticker: "041510.KQ", name: "에스엠", currency: "KRW" },
  { ticker: "293490.KQ", name: "카카오게임즈", currency: "KRW" },
  { ticker: "068760.KQ", name: "셀트리온제약", currency: "KRW" },
  { ticker: "214150.KQ", name: "클래시스", currency: "KRW" },
  { ticker: "141080.KQ", name: "리가켐바이오", currency: "KRW" },
  { ticker: "145020.KQ", name: "휴젤", currency: "KRW" },
  { ticker: "214450.KQ", name: "파마리서치", currency: "KRW" },
  { ticker: "000250.KQ", name: "삼천당제약", currency: "KRW" },
  // 추가 국내 인기 주식/ETF
  { ticker: "005935.KS", name: "삼성전자우", currency: "KRW" },
  { ticker: "367380.KS", name: "ACE 미국나스닥100", currency: "KRW" },
  { ticker: "360200.KS", name: "ACE 미국S&P500", currency: "KRW" },
  { ticker: "402970.KS", name: "ACE 미국배당다우존스", currency: "KRW" },
  // 추가 미국 인기 배당주
  { ticker: "O", name: "리얼티인컴 (Realty Income)", currency: "USD" },
  { ticker: "MAIN", name: "메인스트리트캐피탈 (Main Street Capital)", currency: "USD" },
  { ticker: "KO", name: "코카콜라 (Coca-Cola)", currency: "USD" },
  { ticker: "SBUX", name: "스타벅스 (Starbucks)", currency: "USD" }
];

const LOCAL_TICKER_ALIASES = {
  "비트코인": "KRW-BTC", "btc": "KRW-BTC",
  "이더리움": "KRW-ETH", "eth": "KRW-ETH",
  "리플": "KRW-XRP", "xrp": "KRW-XRP",
  "솔라나": "KRW-SOL", "sol": "KRW-SOL",
  "도지": "KRW-DOGE", "도지코인": "KRW-DOGE", "doge": "KRW-DOGE",
  "슈드": "SCHD", "제피": "JEPI", "젭큐": "JEPQ", "큐큐큐": "QQQ", "스파이": "SPY", "부": "VOO",
  "리얼티인컴": "O", "코카콜라": "KO", "스타벅스": "SBUX",
  "애플": "AAPL", "마소": "MSFT", "마이크로소프트": "MSFT", "엔비디아": "NVDA",
  "테슬라": "TSLA", "아마존": "AMZN", "구글": "GOOGL", "알파벳": "GOOGL", "메타": "META",
  "jyp": "035900.KQ", "jypent": "035900.KQ", "sm": "041510.KQ", "에스엠엔터": "041510.KQ"
};

const $ = (id) => document.getElementById(id);

const DEFAULTS = window.MYHUB_DEFAULT_CONFIG || { url: "", spreadsheetId: "", token: "" };
let storedCfg = JSON.parse(localStorage.getItem(CFG_KEY) || "null");
let cfg = storedCfg && storedCfg.url ? storedCfg : { url: DEFAULTS.url, token: DEFAULTS.token || "", fxRate: 1390, molitKey: DEFAULTS.molitKey || "" };
if (!cfg.molitKey && DEFAULTS.molitKey) cfg.molitKey = DEFAULTS.molitKey;
if (!cfg.fxRate) cfg.fxRate = 1390;

const ISA_TAX_FREE_LIMIT = 2000000;
const ISA_ANNUAL_LIMIT = 20000000;
const ISA_TOTAL_LIMIT = 100000000;
const PENSION_TAX_CREDIT_LIMIT = 6000000; // 연금저축펀드 단독 세액공제 한도 (연 600만)
const RETIRE_TAX_CREDIT_TOTAL = 9000000;  // 연저펀 + IRP 합산 세액공제 한도 (연 900만)
const IRP_RECOMMENDED_CREDIT = 3000000;   // 연저펀 600만 완납 기준 IRP 권장 공제액 (300만)
const IRP_ANNUAL_LIMIT = 18000000;        // 연저펀 + IRP 합산 총 납입한도 (연 1,800만)
const FIN_INCOME_LIMIT = 20000000;
const GENERAL_TAX_RATE = 0.154;
const ISA_EXCESS_TAX_RATE = 0.099;

const OWNERS = ["나", "와이프"];
const ACCOUNT_TAX_TYPES = ["일반계좌", "ISA", "연금저축펀드", "IRP", "적금·예금"];
const INITIAL_ACCOUNTS = [
  "일반계좌", "ISA 1", "ISA 2", "연금저축펀드 1", "연금저축펀드 2", "연금저축펀드 3", "IRP", "적금·예금",
  "와이프 · 일반계좌", "와이프 · ISA 1", "와이프 · 연금저축펀드 1", "와이프 · IRP", "와이프 · 적금·예금"
];
const INITIAL_ACCOUNT_META = {
  "일반계좌": { owner: "나", taxType: "일반계좌" },
  "ISA 1": { owner: "나", taxType: "ISA" },
  "ISA 2": { owner: "나", taxType: "ISA" },
  "연금저축펀드 1": { owner: "나", taxType: "연금저축펀드" },
  "연금저축펀드 2": { owner: "나", taxType: "연금저축펀드" },
  "연금저축펀드 3": { owner: "나", taxType: "연금저축펀드" },
  "IRP": { owner: "나", taxType: "IRP" },
  "적금·예금": { owner: "나", taxType: "적금·예금" },
  "와이프 · 일반계좌": { owner: "와이프", taxType: "일반계좌" },
  "와이프 · ISA 1": { owner: "와이프", taxType: "ISA" },
  "와이프 · 연금저축펀드 1": { owner: "와이프", taxType: "연금저축펀드" },
  "와이프 · IRP": { owner: "와이프", taxType: "IRP" },
  "와이프 · 적금·예금": { owner: "와이프", taxType: "적금·예금" }
};
const ALLOC_COLORS = { "미국ETF": "#4f46e5", "국내주식": "#6366f1", "배당주": "#8b5cf6", "코인": "#1e1b4b", "적금·예금": "#f59e0b", "현금": "#94a3b8" };

const DEFAULT_INDICES = [
  { symbol: "^IXIC", label: "나스닥", price: 0, changePct: 0, spark: [1,1,1,1] },
  { symbol: "^GSPC", label: "S&P 500", price: 0, changePct: 0, spark: [1,1,1,1] },
  { symbol: "^DJI",  label: "다우존스", price: 0, changePct: 0, spark: [1,1,1,1] },
  { symbol: "NQ=F",  label: "나스닥 선물", price: 0, changePct: 0, spark: [1,1,1,1] },
  { symbol: "ES=F",  label: "S&P 선물", price: 0, changePct: 0, spark: [1,1,1,1] },
  { symbol: "YM=F",  label: "다우 선물", price: 0, changePct: 0, spark: [1,1,1,1] },
  { symbol: "^KS11", label: "코스피", price: 0, changePct: 0, spark: [1,1,1,1] },
  { symbol: "KRW=X", label: "원/달러 환율", price: 0, changePct: 0, spark: [1,1,1,1] }
];

const INITIAL_STORE = {
  goalName: "은퇴 자금 목표",
  goalTarget: 200000000,
  limits: { isaPaid: 8000000, isaTotal: 24000000, isaOpenDate: "2024-05-01", irpPaid: 6000000 },
  targetWeights: { "미국ETF": 50, "국내주식": 10, "배당주": 25, "코인": 10, "현금": 5 },
  history: [],
  indices: DEFAULT_INDICES,
  accounts: [...INITIAL_ACCOUNTS],
  accountMeta: JSON.parse(JSON.stringify(INITIAL_ACCOUNT_META)),
  limitsByOwner: {
    "나": { isaKind: 2000000, isaPaid: 8000000, isaTotal: 24000000, isaOpenDate: "2024-05-01", pensionPaid: 3000000, irpPaid: 3000000 },
    "와이프": { isaKind: 2000000, isaPaid: 0, isaTotal: 0, isaOpenDate: "", pensionPaid: 0, irpPaid: 0 }
  },
  savings: [],
  assets: [
    { id: "a1", account: "일반계좌", ticker: "360750.KS", name: "TIGER 미국S&P500", type: "미국ETF", amount: 30200000, pnlPct: 16.2, qty: 0, avg: 0, cur: 0 },
    { id: "a2", account: "ISA 1", ticker: "360750.KS", name: "TIGER 미국S&P500", type: "미국ETF", amount: 24000000, pnlPct: 12.8, qty: 0, avg: 0, cur: 0 },
    { id: "a3", account: "IRP", ticker: "458730.KS", name: "TIGER 미국배당다우존스", type: "배당주", amount: 32850000, pnlPct: 11.4, qty: 0, avg: 0, cur: 0 },
    { id: "a4", account: "일반계좌", ticker: "", name: "예금 · 현금성 자산", type: "현금", amount: 13000000, pnlPct: 0.0, qty: 0, avg: 0, cur: 0 }
  ],
  dca: [
    { id: "d1", account: "일반계좌", name: "미국 S&P500 적립", schedule: "매일 오전 8시", daily: 50000, total: 5000000, months: 10, active: true, trigger: "runDailyStockDCA" },
    { id: "d2", account: "ISA 1", name: "미국 S&P500 적립 (ISA)", schedule: "매일 오전 8시", daily: 30000, total: 3200000, months: 12, active: true, trigger: "runDailyStockDCA" },
    { id: "d3", account: "IRP", name: "배당 ETF 적립 (IRP)", schedule: "매일 오전 8시", daily: 20000, total: 2400000, months: 12, active: true, trigger: "runDailyStockDCA" }
  ],
  realEstate: {
    apartments: [],
    mortgage: { bank: "주택담보대출", initialPrincipal: 0, remainingBalance: 0, monthlyPrincipal: 0, interestRate: 0, payDay: 25 },
    repayments: []
  },
  dividends: [
    { id: "va_a1", assetId: "a1", owner: "나", account: "일반계좌", ticker: "360750.KS", name: "TIGER 미국S&P500", cycle: "분기 배당", months: "1,4,7,10", monthly: 35000, yieldPct: 1.4, annualDiv: 0, divCurrency: "KRW" },
    { id: "va_a2", assetId: "a2", owner: "나", account: "ISA 1", ticker: "360750.KS", name: "TIGER 미국S&P500", cycle: "분기 배당", months: "1,4,7,10", monthly: 28000, yieldPct: 1.4, annualDiv: 0, divCurrency: "KRW" },
    { id: "va_a3", assetId: "a3", owner: "나", account: "IRP", ticker: "458730.KS", name: "TIGER 미국배당다우존스", cycle: "월 배당", months: "ALL", monthly: 98000, yieldPct: 3.6, annualDiv: 0, divCurrency: "KRW" }
  ]
};

let store = JSON.parse(localStorage.getItem(STORE_KEY) || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v33") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v32") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v31") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v30") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v29") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v28") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v27") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v26") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v25") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v24") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v23") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v22") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v21") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v20") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v19") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v17") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v16") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v15") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v14") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v12") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v11") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v7") || "null")
  || JSON.parse(localStorage.getItem("myhub_local_store_v6") || "null")
  || JSON.parse(JSON.stringify(INITIAL_STORE));

if (!store.limits) store.limits = { isaPaid: 0, isaTotal: 0, isaOpenDate: "", irpPaid: 0 };
if (!store.targetWeights) store.targetWeights = { "미국ETF": 50, "국내주식": 10, "배당주": 25, "코인": 10, "현금": 5 };
if (!Array.isArray(store.history)) store.history = [];
if (!Array.isArray(store.excludedDivAssetIds)) store.excludedDivAssetIds = [];
if (!Array.isArray(store.excludedDcaAssetIds)) store.excludedDcaAssetIds = [];
if (!Array.isArray(store.indices) || !store.indices.length) store.indices = DEFAULT_INDICES;
store.assets = (store.assets || []).map((a) => ({ ...a, ticker: a.ticker || "" }));
store.dividends = (store.dividends || []).map((v) => ({ ...v, account: v.account || "일반계좌", ticker: v.ticker || "", months: v.months || "ALL" }));

let currency = "KRW", isGridView = true, selectedDivMonth = new Date().getMonth(), divTaxMode = "after";
let treemapMetric = "pnl"; // pnl | day
let treemapGroup = "index"; // index | stock | row
let selectedTmKey = "";

const INDEX_ALLOC_ORDER = ["S&P500", "나스닥", "다우", "적금·예금", "기타"];
const INDEX_ALLOC_COLORS = {
  "S&P500": "#4f46e5",
  "나스닥": "#0ea5e9",
  "다우": "#7c3aed",
  "적금·예금": "#f59e0b",
  "기타": "#64748b"
};

function isStockForHeatmap(a) {
  if (!a) return false;
  if (a.type === "적금·예금" || a.type === "현금" || a.type === "코인") return false;
  if (getAccountTaxType(a.account) === "적금·예금") return false;
  return true;
}

function getAssetIndexGroup(a) {
  if (!a) return "기타";
  const nameU = String(a.name || "").toUpperCase();
  const tkU = String(a.ticker || "").toUpperCase();
  const combined = nameU + " " + tkU;
  if (
    a.type === "적금·예금" || a.type === "현금" ||
    getAccountTaxType(a.account) === "적금·예금" ||
    /적금|예금|CMA|파킹|현금|MMF/.test(combined)
  ) {
    return "적금·예금";
  }
  if (/S&P|SP500|미국500|SPY|VOO|IVV|SPYI|XYLD|360750|379800|482730|480030|360200/.test(combined)) {
    return "S&P500";
  }
  if (/나스닥|NASDAQ|QQQ|JEPQ|QQQI|QYLD|미국테크|빅테크|반도체|133690|379810|486290|474220|491620|441680|381180|367380|480040|480020/.test(combined)) {
    return "나스닥";
  }
  if (/다우|DOW|DIA|SCHD|배당다우|458730|446720|489250|483290|402970|490490/.test(combined)) {
    return "다우";
  }
  return "기타";
}
const MAX_DIV_YEAR_OFFSET = 9; // 당해년도(0) ~ +9년(10년치 스와이프)
let divYearOffset = 0; // 기본값: 항상 당해년도 고정
const DIV_GROWTH_KEY = "myhub_div_growth_v1";
const DIV_DCA_KEY = "myhub_div_dca_v1";
const DIV_DRIP_KEY = "myhub_div_drip_v1";
let divGrowthPct = Number(localStorage.getItem(DIV_GROWTH_KEY) ?? 5);
let divIncludeDca = localStorage.getItem(DIV_DCA_KEY) !== "false";
let divIncludeDrip = localStorage.getItem(DIV_DRIP_KEY) !== "false";
let divDetailMonth = "ALL"; // "ALL" | 0..11
let editingAccountName = "";
const NET_MODE_KEY = "myhub_net_mode_v1";
let netMode = localStorage.getItem(NET_MODE_KEY) || "net";
let ownerFilter = "ALL"; // ALL | 나 | 와이프
let assetFilterType = "ALL", heatmapFilterType = "ALL", dcaFilterType = "ALL", divFilterType = "ALL";
let assetFilterAccount = "ALL", heatmapFilterAccount = "ALL", dcaFilterAccount = "ALL", divFilterAccount = "ALL";
let activeLimitOwner = "나";
const LIMITS_EXP_KEY = "myhub_limits_expanded_v1";
let limitsExpanded = localStorage.getItem(LIMITS_EXP_KEY) === "true";
let searchTimer = null;

function saveStore() { recordHistorySnapshot(); recordCurrentYearDivSnapshot(); localStorage.setItem(STORE_KEY, JSON.stringify(store)); renderAll(); }
function recordHistorySnapshot() {
  const fin = (store.assets || []).reduce((s, a) => s + Number(a.amount || 0), 0);
  const re = store.realEstate || {};
  const reCur = (re.apartments || []).filter((a) => (a.role || "owned") !== "watch").reduce((s, a) => s + getEffectiveAptValuation(a).price, 0);
  const remain = Number((re.mortgage && re.mortgage.remainingBalance) || 0);
  const net = fin + reCur - remain;
  const today = new Date().toISOString().slice(0, 10);
  const existing = store.history.find((h) => h.date === today);
  if (existing) { existing.value = net; existing.finValue = fin; existing.reEquity = reCur - remain; }
  else store.history.push({ date: today, value: net, finValue: fin, reEquity: reCur - remain });
  if (store.history.length > 365) store.history = store.history.slice(-365);
}
function fmtMoney(krw) { return currency === "USD" ? "$" + Math.round(krw / (cfg.fxRate || 1390)).toLocaleString() : "₩" + Math.round(krw).toLocaleString(); }
function fmtKRW(krw) { return "₩" + Math.round(krw).toLocaleString(); }
function showToast(msg) { const el = $("toast"); el.textContent = msg; el.classList.remove("hidden"); clearTimeout(showToast._t); showToast._t = setTimeout(() => el.classList.add("hidden"), 2400); }
function gasUrl(params) { const sep = cfg.url.includes("?") ? "&" : "?"; const q = new URLSearchParams(params); if (cfg.token) q.set("token", cfg.token); return `${cfg.url}${sep}${q.toString()}`; }

// ==================== 시장 지수 2x4 스위스 그리드 + SVG 스파크라인 ====================
function buildSparkSvg(arr, isUp) {
  const strokeColor = isUp ? "#dc2626" : "#2563eb";
  const fillColor = isUp ? "rgba(220, 38, 38, 0.14)" : "rgba(37, 99, 235, 0.14)";
  if (!arr || arr.length < 2) {
    return `<svg class="idx-spark" viewBox="0 0 100 26" preserveAspectRatio="none"><line x1="0" y1="13" x2="100" y2="13" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/></svg>`;
  }
  const min = Math.min(...arr), max = Math.max(...arr), range = max - min || 1;
  const coords = arr.map((v, i) => [
    ((i / (arr.length - 1)) * 100).toFixed(1),
    (23 - ((v - min) / range) * 19).toFixed(1)
  ]);
  const pts = coords.map((c) => `${c[0]},${c[1]}`).join(" ");
  const areaPts = `0,26 ${pts} 100,26`;
  return `<svg class="idx-spark" viewBox="0 0 100 26" preserveAspectRatio="none"><polygon fill="${fillColor}" points="${areaPts}"/><polyline fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg>`;
}
function renderIndices() {
  const list = store.indices && store.indices.length ? store.indices : DEFAULT_INDICES;
  $("indices-grid").innerHTML = list.map((it) => {
    const isUp = Number(it.changePct || 0) >= 0;
    const pTxt = it.price > 0 ? Number(it.price).toLocaleString(undefined, { maximumFractionDigits: 2 }) : "—";
    const cTxt = it.price > 0 ? `${isUp ? "+" : ""}${Number(it.changePct).toFixed(2)}%` : "갱신 필요";
    return `<div class="idx-cell"><div class="idx-top"><span class="idx-name">${it.label}</span><span class="idx-chg ${isUp ? 'up' : 'down'}">${cTxt}</span></div><div class="idx-val">${pTxt}</div>${buildSparkSvg(it.spark, isUp)}</div>`;
  }).join("");
}
async function refreshIndices() {
  if (!cfg.url) return openSettings();
  showToast("실시간 시장 지수·선물·환율 조회 중...");
  try {
    const res = await fetch(gasUrl({ type: "indices" }));
    const data = await res.json();
    if (!data.ok || !Array.isArray(data.indices)) return showToast(data.error || "지수 조회 실패 (Apps Script 배포/권한 확인)");
    store.indices = data.indices;
    if (data.fxRate) { cfg.fxRate = Number(data.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
    saveStore();
    showToast("주요 시장 지수 갱신 완료!");
  } catch (e) { showToast("지수 조회 실패: 네트워크/Apps Script 확인"); }
}

// ==================== 자동 티커 검색 (0.4초 디바운스 + 버튼) ====================
async function runTickerSearch() {
  const q = $("asset-ticker-q").value.trim();
  const box = $("ticker-results");
  if (!q) { box.classList.add("hidden"); return; }
  const kw = q.toLowerCase();

  // 1) 로컬 내장 사전으로 즉시 검색 (오프라인/배포 전에도 항상 동작)
  const localHits = LOCAL_TICKER_DICT.filter(
    (it) => it.name.toLowerCase().includes(kw) || it.ticker.toLowerCase().includes(kw)
  ).map((it) => ({ ...it, price: null }));

  const renderResults = (list) => {
    if (!list.length) {
      box.innerHTML = `<div class="ticker-item">검색 결과가 없습니다.</div>`;
      return;
    }
    box.innerHTML = list.map((r, i) => {
      const pTxt = r.price != null ? `${r.currency === "USD" ? "$" : "₩"}${Number(r.price).toLocaleString()}` : (r.currency || "");
      return `<div class="ticker-item" data-idx="${i}"><span><b>${r.ticker}</b> · ${r.name}</span><span>${pTxt}</span></div>`;
    }).join("");
    box.querySelectorAll(".ticker-item").forEach((el) => {
      el.onclick = async () => {
        const picked = list[Number(el.dataset.idx)];
        $("asset-ticker").value = picked.ticker;
        $("asset-name").value = picked.name;
        box.classList.add("hidden");
        updateAssetTickerStatus();
        if (picked.price != null && Number(picked.price) > 0) {
          $("asset-cur").value = picked.currency === "USD" ? Math.round(picked.price * (cfg.fxRate || 1390)) : Math.round(picked.price);
          $("asset-cur").dispatchEvent(new Event("input"));
          showToast(`${picked.ticker} 현재가 자동 입력 완료`);
        } else {
          showToast(`${picked.ticker} 선택됨 · 현재가 조회 중...`);
          await fetchLiveCurPriceForModal(picked.ticker);
        }
      };
    });
  };

  box.classList.remove("hidden");
  if (localHits.length) renderResults(localHits);
  else box.innerHTML = `<div class="ticker-item">검색 중...</div>`;

  // 2) Apps Script 외부 검색 결과를 병합
  if (!cfg.url) return;
  try {
    const res = await fetch(gasUrl({ type: "search", q }));
    const data = await res.json();
    if (data.ok && Array.isArray(data.results) && data.results.length) {
      if (data.fxRate) { cfg.fxRate = Number(data.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
      const merged = [...data.results];
      localHits.forEach((lh) => {
        if (!merged.some((m) => m.ticker === lh.ticker)) merged.push(lh);
      });
      renderResults(merged.slice(0, 8));
    }
  } catch (e) {
    if (!localHits.length) box.innerHTML = `<div class="ticker-item">검색 실패 (Apps Script 재배포 또는 티커 직접 입력)</div>`;
  }
}
$("btn-ticker-search").onclick = runTickerSearch;
$("asset-ticker-q").oninput = () => { clearTimeout(searchTimer); searchTimer = setTimeout(runTickerSearch, 400); };

// ==================== 실시간 현재가 갱신 & 시트 Pull/Push ====================
// ==================== v29 티커 자동 입력 · .KS/.KQ 자동 판별 ====================
function getTickerBadgeInfo(ticker, type) {
  if (type === "현금" || type === "적금·예금") {
    return { text: "불필요 (현금/적금)", cls: "idle" };
  }
  const tk = normTickerSym(ticker);
  if (!tk) return { text: "저장 시 자동 입력", cls: "idle" };
  if (tk.startsWith("KRW-")) return { text: "업비트 코인 자동", cls: "coin" };
  if (tk.endsWith(".KS")) return { text: "코스피 (.KS)", cls: "ks" };
  if (tk.endsWith(".KQ")) return { text: "코스닥 (.KQ)", cls: "kq" };
  if (/^\d{6}$/.test(tk)) return { text: "시장 판별 대기 (.KS/.KQ)", cls: "pending" };
  if (/^[A-Z][A-Z0-9.\-]{0,9}$/.test(tk)) return { text: "미국/글로벌 자동", cls: "us" };
  return { text: "자동 판별 대기", cls: "pending" };
}

function updateAssetTickerStatus() {
  const el = $("asset-ticker-status");
  if (!el) return;
  const info = getTickerBadgeInfo($("asset-ticker").value, $("asset-type").value);
  el.textContent = info.text;
  el.className = "ticker-status-pill " + info.cls;
}

function updateDivTickerStatus() {
  const el = $("div-ticker-status");
  if (!el) return;
  const info = getTickerBadgeInfo($("div-ticker").value, "");
  el.textContent = info.text;
  el.className = "ticker-status-pill " + info.cls;
}

function resolveLocalTicker(rawInput) {
  const s = String(rawInput || "").trim();
  if (!s) return null;
  const low = s.toLowerCase();
  const compact = low.replace(/\s+/g, "");
  const up = s.toUpperCase();

  // 1) 코인 / 한글 별칭
  const aliasTk = LOCAL_TICKER_ALIASES[compact] || LOCAL_TICKER_ALIASES[low];
  if (aliasTk) {
    const dHit = LOCAL_TICKER_DICT.find((it) => it.ticker === aliasTk);
    return { ticker: aliasTk, name: (dHit && dHit.name) || s, currency: aliasTk.startsWith("KRW-") ? "KRW" : ((dHit && dHit.currency) || "USD"), source: "alias" };
  }
  if (up.startsWith("KRW-")) return { ticker: up, name: s, currency: "KRW", source: "coin" };

  // 2) 이미 .KS / .KQ 접미사가 붙은 정식 한국 코드
  if (/^\d{6}\.(KS|KQ)$/.test(up)) {
    const dHit = LOCAL_TICKER_DICT.find((it) => it.ticker === up);
    return { ticker: up, name: (dHit && dHit.name) || s, currency: "KRW", source: "krx-explicit" };
  }

  // 3) 내장 사전 정확 매칭 (티커 / 6자리 / 공백 제거 종목명)
  const exact = LOCAL_TICKER_DICT.find((it) => {
    const tLow = it.ticker.toLowerCase();
    const baseLow = tLow.replace(/\.(ks|kq)$/, "");
    const nCompact = it.name.toLowerCase().replace(/\s+/g, "");
    const nParenStripped = nCompact.replace(/\(.*?\)/g, "");
    return tLow === low || baseLow === low || nCompact === compact || (nParenStripped && nParenStripped === compact);
  });
  if (exact) return { ticker: exact.ticker, name: exact.name, currency: exact.currency, source: "dict" };

  // 4) 한글 포함 괄호 앞 이름 매칭 (예: "SCHD (Schwab...)" 에서 앞부분만 입력)
  if (compact.length >= 2) {
    const partial = LOCAL_TICKER_DICT.find((it) => it.name.toLowerCase().replace(/\s+/g, "").startsWith(compact));
    if (partial && compact.length >= 3) return { ticker: partial.ticker, name: partial.name, currency: partial.currency, source: "dict-prefix" };
  }

  // 5) 영문 단독 미국 티커 패턴 (1~5자, 공백 없음, 한글 없음)
  if (/^[A-Z]{1,5}(\.[A-Z])?$/.test(up) && !/[\u3131-\uD79D]/.test(s)) {
    return { ticker: up, name: s, currency: "USD", source: "us-pattern" };
  }

  // 6) 순수 6자리 한국 종목코드 (아직 시장 접미사 미확정 -> 원격 판별 대상)
  if (/^\d{6}$/.test(up)) {
    return { ticker: up, name: s, currency: "KRW", needsRemoteSuffix: true, source: "bare6" };
  }

  return null;
}

async function resolveTickerRemote(rawQuery) {
  const q = String(rawQuery || "").trim();
  if (!q || !cfg.url) return null;
  try {
    const res = await fetch(gasUrl({ type: "resolve", q }));
    const data = await res.json();
    if (data && data.ok && data.match && (data.match.resolvedTicker || data.match.ticker)) {
      if (data.fxRate) { cfg.fxRate = Number(data.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
      const m = data.match;
      return {
        ticker: String(m.resolvedTicker || m.ticker).trim().toUpperCase(),
        name: m.name || q,
        price: m.price != null ? Number(m.price) : null,
        dayChgPct: m.dayChgPct != null ? Number(m.dayChgPct) : null,
        currency: m.currency || "KRW",
        marketLabel: m.marketLabel || "",
        source: m.source || "remote"
      };
    }
  } catch (e) {}

  // 이전 Code.gs(type=resolve 미지원) 호환 폴백 -> type=search 활용
  try {
    const res2 = await fetch(gasUrl({ type: "search", q }));
    const data2 = await res2.json();
    if (data2 && data2.ok && Array.isArray(data2.results) && data2.results.length) {
      if (data2.fxRate) { cfg.fxRate = Number(data2.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
      const kwNorm = q.toLowerCase().replace(/\s+/g, "");
      const exact = data2.results.find((r) =>
        String(r.name || "").toLowerCase().replace(/\s+/g, "") === kwNorm ||
        String(r.ticker || "").replace(/\.(KS|KQ)$/i, "").toLowerCase() === kwNorm
      );
      const pick = exact || data2.results[0];
      if (pick && pick.ticker) {
        return {
          ticker: String(pick.ticker).trim().toUpperCase(),
          name: pick.name || q,
          price: pick.price != null ? Number(pick.price) : null,
          dayChgPct: pick.dayChgPct != null ? Number(pick.dayChgPct) : null,
          currency: pick.currency || "KRW",
          source: pick.source || "search-fallback"
        };
      }
    }
  } catch (e) {}
  return null;
}

async function ensureTickerResolved(rawTicker, rawName, type) {
  if (type === "현금" || type === "적금·예금") {
    const explicit = normTickerSym(rawTicker);
    return explicit ? { ticker: explicit, name: rawName, currency: "KRW" } : null;
  }
  const cand = String(rawTicker || "").trim() || String(rawName || "").trim();
  if (!cand) return null;

  const loc = resolveLocalTicker(rawTicker) || resolveLocalTicker(rawName);
  // 로컬에서 완전 확정(.KS/.KQ/KRW-/사전 US 티커)되면 즉시 반환
  if (loc && !loc.needsRemoteSuffix && loc.source !== "us-pattern" && loc.source !== "dict-prefix") {
    return loc;
  }
  // 6자리 코드, 미확정 종목명, 또는 영문 티커 -> 원격 API로 .KS/.KQ 및 정식 티커 확정
  if (cfg.url) {
    const remote = await resolveTickerRemote(cand) || (rawName && rawName !== cand ? await resolveTickerRemote(rawName) : null);
    if (remote && remote.ticker) return remote;
  }
  return loc;
}

function lookupMapTicker(mapObj, rawTicker) {
  if (!mapObj || !rawTicker) return null;
  if (mapObj[rawTicker]) return mapObj[rawTicker];
  const up = normTickerSym(rawTicker);
  if (mapObj[up]) return mapObj[up];
  const base = tickerBaseSym(rawTicker);
  const foundKey = Object.keys(mapObj).find((k) => normTickerSym(k) === up || (base && tickerBaseSym(k) === base));
  return foundKey ? mapObj[foundKey] : null;
}

async function resolveMissingTickersOnStore(silent) {
  let changed = false;
  const targets = [];

  (store.assets || []).forEach((a) => {
    if (!a || a.type === "현금" || a.type === "적금·예금") return;
    const tk = normTickerSym(a.ticker);
    if (!tk || /^\d{6}$/.test(tk) || /[\u3131-\uD79D]/.test(tk)) {
      targets.push({ kind: "asset", obj: a });
    }
  });
  (store.dividends || []).forEach((v) => {
    if (!v) return;
    const tk = normTickerSym(v.ticker);
    if (!tk || /^\d{6}$/.test(tk) || /[\u3131-\uD79D]/.test(tk)) {
      targets.push({ kind: "div", obj: v });
    }
  });

  if (!targets.length) return false;
  if (!silent) showToast(`${targets.length}건 티커(.KS/.KQ) 자동 확인 중...`);

  for (const t of targets) {
    const obj = t.obj;
    const res = await ensureTickerResolved(obj.ticker, obj.name, obj.type || "");
    if (res && res.ticker && normTickerSym(res.ticker) !== normTickerSym(obj.ticker)) {
      obj.ticker = res.ticker;
      changed = true;
    }
  }
  if (changed) {
    syncAssetsToDividends();
    syncAssetsToDca();
  }
  return changed;
}

let assetNameAutoTimer = null;
async function fetchLiveCurPriceForModal(ticker) {
  const tk = normTickerSym(ticker);
  if (!tk || !cfg.url) return;
  try {
    const res = await fetch(gasUrl({ type: "prices", tickers: tk }));
    const data = await res.json();
    if (data && data.fxRate) { cfg.fxRate = Number(data.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
    const info = data && data.ok && data.prices ? lookupMapTicker(data.prices, tk) : null;
    if (info && info.price > 0) {
      if (normTickerSym($("asset-ticker").value) === tk || tickerBaseSym($("asset-ticker").value) === tickerBaseSym(tk)) {
        if (info.resolvedTicker) $("asset-ticker").value = normTickerSym(info.resolvedTicker);
        const krwP = info.currency === "USD" ? Math.round(info.price * (cfg.fxRate || 1390)) : Math.round(info.price);
        $("asset-cur").value = krwP;
        $("asset-cur").dispatchEvent(new Event("input"));
        updateAssetTickerStatus();
        showToast(`${$("asset-ticker").value} 현재가 ₩${krwP.toLocaleString()} 반영됨`);
      }
      return;
    }
  } catch (e) {}
  // 폴백: type=resolve 로 현재가 재시도
  try {
    const r = await resolveTickerRemote(tk);
    if (r && r.price > 0 && (normTickerSym($("asset-ticker").value) === tk || tickerBaseSym($("asset-ticker").value) === tickerBaseSym(tk))) {
      if (r.ticker) $("asset-ticker").value = normTickerSym(r.ticker);
      const krwP = r.currency === "USD" ? Math.round(r.price * (cfg.fxRate || 1390)) : Math.round(r.price);
      $("asset-cur").value = krwP;
      $("asset-cur").dispatchEvent(new Event("input"));
      updateAssetTickerStatus();
      showToast(`${$("asset-ticker").value} 현재가 ₩${krwP.toLocaleString()} 반영됨`);
    }
  } catch (e) {}
}

function bindAutoTickerInputs() {
  const nameEl = $("asset-name"), tkEl = $("asset-ticker"), typeEl = $("asset-type");
  if (nameEl && tkEl) {
    nameEl.oninput = () => {
      const tVal = typeEl ? typeEl.value : "";
      if (tVal === "현금" || tVal === "적금·예금") { updateAssetTickerStatus(); return; }
      const loc = resolveLocalTicker(nameEl.value);
      if (loc && !loc.needsRemoteSuffix && loc.source !== "us-pattern") {
        tkEl.value = loc.ticker;
        updateAssetTickerStatus();
        if (cfg.url && Number($("asset-cur").value || 0) <= 0) {
          clearTimeout(assetNameAutoTimer);
          assetNameAutoTimer = setTimeout(() => fetchLiveCurPriceForModal(loc.ticker), 350);
        }
        return;
      }
      if (loc && loc.needsRemoteSuffix) {
        tkEl.value = loc.ticker;
        updateAssetTickerStatus();
      }
      clearTimeout(assetNameAutoTimer);
      const qVal = nameEl.value.trim();
      if (qVal.length >= 2 && cfg.url) {
        assetNameAutoTimer = setTimeout(async () => {
          if (nameEl.value.trim() !== qVal) return;
          const r = await resolveTickerRemote(qVal);
          if (r && r.ticker && nameEl.value.trim() === qVal) {
            tkEl.value = r.ticker;
            if (r.price != null && Number($("asset-cur").value || 0) <= 0) {
              $("asset-cur").value = r.currency === "USD" ? Math.round(r.price * (cfg.fxRate || 1390)) : Math.round(r.price);
              $("asset-cur").dispatchEvent(new Event("input"));
            }
            updateAssetTickerStatus();
          }
        }, 550);
      }
    };
    let tkPriceTimer = null;
    tkEl.oninput = () => {
      updateAssetTickerStatus();
      clearTimeout(tkPriceTimer);
      const v = tkEl.value.trim();
      if (cfg.url && v.length >= 2 && Number($("asset-cur").value || 0) <= 0 && (/^\d{6}(\.(KS|KQ))?$/i.test(v) || /^[A-Za-z]{1,5}$/.test(v) || /^KRW-/i.test(v))) {
        tkPriceTimer = setTimeout(() => fetchLiveCurPriceForModal(v), 500);
      }
    };
    if (typeEl) typeEl.onchange = updateAssetTickerStatus;
  }

  const dNameEl = $("div-name"), dTkEl = $("div-ticker");
  let divNameTimer = null;
  if (dNameEl && dTkEl) {
    dNameEl.oninput = () => {
      const loc = resolveLocalTicker(dNameEl.value);
      if (loc && !loc.needsRemoteSuffix && loc.source !== "us-pattern") {
        dTkEl.value = loc.ticker;
        updateDivTickerStatus();
        return;
      }
      clearTimeout(divNameTimer);
      const qVal = dNameEl.value.trim();
      if (qVal.length >= 2 && cfg.url) {
        divNameTimer = setTimeout(async () => {
          if (dNameEl.value.trim() !== qVal) return;
          const r = await resolveTickerRemote(qVal);
          if (r && r.ticker && dNameEl.value.trim() === qVal) {
            dTkEl.value = r.ticker;
            updateDivTickerStatus();
          }
        }, 550);
      }
    };
    dTkEl.oninput = updateDivTickerStatus;
  }
}

async function refreshPrices() {
  if (!cfg.url) return openSettings();
  await resolveMissingTickersOnStore(true);
  const tickers = [...new Set((store.assets || []).filter((a) => a.type !== "현금" && a.type !== "적금·예금").map((a) => normTickerSym(a.ticker)).filter(Boolean))];
  if (!tickers.length) return showToast("시세 조회 대상 종목(주식·ETF·코인)이 없습니다.");
  showToast(`${tickers.length}개 종목 실시간 시세 조회 중...`);
  try {
    const res = await fetch(gasUrl({ type: "prices", tickers: tickers.join(",") }));
    const data = await res.json();
    if (!data.ok || !data.prices) return showToast(data.error || "시세 조회 실패");
    if (data.fxRate) { cfg.fxRate = Number(data.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
    let updated = 0;
    store.assets.forEach((a) => {
      const info = lookupMapTicker(data.prices, a.ticker);
      if (!info || !info.price) return;
      if (info.resolvedTicker && normTickerSym(info.resolvedTicker) !== normTickerSym(a.ticker)) {
        a.ticker = normTickerSym(info.resolvedTicker);
      }
      const krwCur = info.currency === "USD" ? Math.round(info.price * (cfg.fxRate || 1390)) : Math.round(info.price);
      a.cur = krwCur;
      if (typeof info.dayChgPct === "number" && !isNaN(info.dayChgPct)) a.dayChgPct = Number(info.dayChgPct.toFixed(2));
      if (a.qty > 0) a.amount = Math.round(a.qty * krwCur);
      if (a.avg > 0) a.pnlPct = Number((((krwCur - a.avg) / a.avg) * 100).toFixed(1));
      updated++;
    });
    syncAssetsToDividends();
    syncAssetsToDca();
    saveStore();
    showToast(`${updated}개 종목 현재가·배당 갱신 완료!`);
  } catch (e) { showToast("시세 갱신 실패"); }
}

async function pullFromSheet() {
  if (!cfg.url) return openSettings();
  try {
    const res = await fetch(gasUrl({ type: "pull" }));
    const data = await res.json();
    if (data.fxRate) { cfg.fxRate = Number(data.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
    if (data.ok && data.payload) { store = data.payload; normalizeStore(); syncAssetsToDividends(); syncAssetsToDca(); saveStore(); showToast("시트 데이터 불러오기 완료!"); }
    else showToast("시트에 저장된 백업이 없습니다.");
  } catch (e) { showToast("불러오기 실패"); }
}
async function pushToSheet(silent) {
  const isSilent = silent === true;
  if (!cfg.url) {
    if (!isSilent) openSettings();
    return { ok: false, noUrl: true, error: "Apps Script URL 미설정" };
  }
  try {
    const res = await fetch(cfg.url, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "syncStore", token: cfg.token || "", payload: store }) });
    const data = await res.json();
    if (!isSilent) showToast(data.ok ? "구글 시트 저장 완료!" : (data.error || "저장 실패"));
    return { ok: !!data.ok, error: data.error || "" };
  } catch (e) {
    if (!isSilent) showToast("저장 실패");
    return { ok: false, error: "네트워크/배포 확인" };
  }
}

// ==================== 보유 종목 -> 배당 자동 연동 & 최신 배당금 조회 ====================
function normTickerSym(t) {
  return String(t || "").trim().toUpperCase();
}
function tickerBaseSym(t) {
  return normTickerSym(t).replace(/\.(KS|KQ)$/, "");
}
function isSameTicker(t1, t2) {
  const a = normTickerSym(t1), b = normTickerSym(t2);
  if (!a || !b) return false;
  return a === b || tickerBaseSym(a) === tickerBaseSym(b);
}
function isAssetDivEligible(a) {
  return !!(a && a.type !== "현금" && a.type !== "코인" && a.type !== "적금·예금" && getAccountTaxType(a.account) !== "적금·예금");
}

function syncAssetsToDividends() {
  if (!Array.isArray(store.excludedDivAssetIds)) store.excludedDivAssetIds = [];
if (!Array.isArray(store.excludedDcaAssetIds)) store.excludedDcaAssetIds = [];
  if (!Array.isArray(store.dividends)) store.dividends = [];
  const assets = store.assets || [];
  const assetById = new Map(assets.map((a) => [a.id, a]));
  let changed = false;

  // [오류수정 2] 삭제되었거나 비대상(현금·코인·적금·예금)으로 바뀐 자산에 연결된 배당 항목 자동 삭제
  const beforeDivLen = store.dividends.length;
  store.dividends = store.dividends.filter((v) => {
    if (!v.assetId) return true;
    return isAssetDivEligible(assetById.get(v.assetId));
  });
  if (store.dividends.length !== beforeDivLen) changed = true;

  // [오류수정 5] 삭제되었거나 비대상으로 바뀐 자산 ID는 제외 목록에서도 자동 정리
  const beforeExLen = store.excludedDivAssetIds.length;
  store.excludedDivAssetIds = store.excludedDivAssetIds.filter((id) => isAssetDivEligible(assetById.get(id)));
  if (store.excludedDivAssetIds.length !== beforeExLen) changed = true;

  // [오류수정 1] 수동 배당 포함 모든 항목의 owner를 현재 계좌 메타와 일치시킴
  store.dividends.forEach((v) => {
    if (v.account && store.accountMeta && store.accountMeta[v.account]) {
      const accOwner = getAccountOwner(v.account);
      if (v.owner !== accOwner) { v.owner = accOwner; changed = true; }
    }
  });

  const eligibleAssets = assets.filter(
    (a) => isAssetDivEligible(a) && !store.excludedDivAssetIds.includes(a.id)
  );

  eligibleAssets.forEach((a) => {
    const accOwner = getAccountOwner(a.account);
    let existing = store.dividends.find((v) => v.assetId === a.id);
    if (!existing) {
      // 기존 미연결 수동 배당 중 계좌 + (티커 또는 종목명) 일치 시 자동 연결
      existing = store.dividends.find(
        (v) =>
          !v.assetId &&
          v.account === a.account &&
          ((a.ticker && v.ticker && isSameTicker(v.ticker, a.ticker)) ||
            String(v.name || "").trim().toLowerCase() === String(a.name || "").trim().toLowerCase())
      );
      if (existing) {
        existing.assetId = a.id;
        existing.owner = accOwner;
        if (!existing.ticker && a.ticker) existing.ticker = a.ticker;
        changed = true;
      }
    }

    if (!existing) {
      store.dividends.push({
        id: "va_" + a.id,
        assetId: a.id,
        owner: accOwner,
        account: a.account,
        ticker: a.ticker || "",
        name: a.name,
        cycle: a.ticker ? "배당 갱신 필요" : "직접 입력",
        months: "ALL",
        monthly: 0,
        yieldPct: 0,
        annualDiv: 0,
        divCurrency: normTickerSym(a.ticker).includes(".K") ? "KRW" : "USD",
        lastDate: "",
        exDivDate: "",
        payDate: "",
        divSource: ""
      });
      changed = true;
    } else {
      // [오류수정 1] 계좌·명의·종목명 변경사항 실시간 반영
      if (existing.account !== a.account) { existing.account = a.account; changed = true; }
      if (existing.owner !== accOwner) { existing.owner = accOwner; changed = true; }
      if (existing.name !== a.name) { existing.name = a.name; changed = true; }

      // [오류수정 3] 이미 연결된 자산의 티커가 변경/삭제되면 이전 종목 배당 데이터 초기화
      const newTk = String(a.ticker || "").trim();
      const oldTk = String(existing.ticker || "").trim();
      if (normTickerSym(newTk) !== normTickerSym(oldTk)) {
        existing.ticker = newTk;
        existing.cycle = newTk ? "배당 갱신 필요" : "직접 입력";
        existing.months = "ALL";
        existing.monthly = 0;
        existing.yieldPct = 0;
        existing.annualDiv = 0;
        existing.divCurrency = normTickerSym(newTk).includes(".K") ? "KRW" : "USD";
        existing.lastDate = "";
        existing.exDivDate = "";
        existing.payDate = "";
        existing.divSource = "";
        changed = true;
      }

      // [오류수정 4] 주당 배당금/시가배당률이 있으면 최신 수량·평가금액 기준으로 월 배당 재계산
      const fx = Number(cfg.fxRate || 1390);
      if (existing.annualDiv > 0 && a.qty > 0) {
        const annualKrw = existing.divCurrency === "USD" ? existing.annualDiv * fx * a.qty : existing.annualDiv * a.qty;
        const calcMonthly = Math.round(annualKrw / 12);
        if (existing.monthly !== calcMonthly) { existing.monthly = calcMonthly; changed = true; }
      } else if (existing.yieldPct > 0 && a.amount > 0) {
        const calcMonthly = Math.round((a.amount * (existing.yieldPct / 100)) / 12);
        if (existing.monthly !== calcMonthly) { existing.monthly = calcMonthly; changed = true; }
      }
    }
  });
  return changed;
}


function isAssetDcaEligible(a) {
  return !!(a && a.type !== "현금" && a.type !== "적금·예금" && getAccountTaxType(a.account) !== "적금·예금");
}

function syncAssetsToDca() {
  if (!Array.isArray(store.dca)) store.dca = [];
  if (!Array.isArray(store.excludedDcaAssetIds)) store.excludedDcaAssetIds = [];
  const assets = store.assets || [];
  const assetById = new Map(assets.map((a) => [a.id, a]));
  let changed = false;

  // 1) 삭제되었거나 비대상(현금·적금·예금)으로 바뀐 자산에 연결된 자동 적립 항목 자동 정리
  const beforeLen = store.dca.length;
  store.dca = store.dca.filter((d) => {
    if (!d) return false;
    if (!d.assetId) return true;
    return isAssetDcaEligible(assetById.get(d.assetId));
  });
  if (store.dca.length !== beforeLen) changed = true;

  const beforeExLen = store.excludedDcaAssetIds.length;
  store.excludedDcaAssetIds = store.excludedDcaAssetIds.filter((id) => isAssetDcaEligible(assetById.get(id)));
  if (store.excludedDcaAssetIds.length !== beforeExLen) changed = true;

  // 2) 기존 적립 항목의 계좌·명의·종목명·티커 최신화
  store.dca.forEach((d) => {
    if (d.account && store.accountMeta && store.accountMeta[d.account]) {
      const o = getAccountOwner(d.account);
      if (d.owner !== o) { d.owner = o; changed = true; }
    }
    let linked = d.assetId ? assetById.get(d.assetId) : null;
    if (!linked) {
      const title = String(d.stock || d.name || "").trim().toLowerCase();
      linked = assets.find((a) => isAssetDcaEligible(a) && a.account === d.account && (
        (d.ticker && a.ticker && isSameTicker(d.ticker, a.ticker)) ||
        (title && String(a.name || "").trim().toLowerCase() === title)
      ));
      if (linked) { d.assetId = linked.id; changed = true; }
    }
    if (linked) {
      if (d.account !== linked.account) { d.account = linked.account; changed = true; }
      const o = getAccountOwner(linked.account);
      if (d.owner !== o) { d.owner = o; changed = true; }
      if (linked.ticker && normTickerSym(d.ticker) !== normTickerSym(linked.ticker)) { d.ticker = linked.ticker; changed = true; }
      if (linked.name && (d.stock !== linked.name || d.name !== linked.name)) { d.stock = linked.name; d.name = linked.name; changed = true; }
    }
  });

  // 3) 새 계좌/기존 계좌에 추가된 보유 종목(주식·ETF·코인)을 자동 적립 탭에 자동 반영
  const eligibleAssets = assets.filter(
    (a) => isAssetDcaEligible(a) && !store.excludedDcaAssetIds.includes(a.id)
  );
  eligibleAssets.forEach((a) => {
    const exists = store.dca.some((d) => d.assetId === a.id);
    if (!exists) {
      store.dca.push({
        id: "da_" + a.id,
        assetId: a.id,
        owner: getAccountOwner(a.account),
        account: a.account,
        ticker: a.ticker || "",
        stock: a.name,
        name: a.name,
        mode: "amount",
        schedule: a.type === "코인" ? "매일 (365일)" : "매일 오전 8시",
        daily: 0,
        total: 0,
        months: 12,
        active: false
      });
      changed = true;
    }
  });

  return changed;
}

async function refreshDividends(silent) {
  syncAssetsToDividends();
  if (cfg.url) {
    await resolveMissingTickersOnStore(true);
  }
  const tickers = [...new Set((store.dividends || []).map((v) => normTickerSym(v.ticker)).filter(Boolean))];
  if (!tickers.length) {
    saveStore();
    if (!silent) {
      const exCnt = (store.excludedDivAssetIds || []).length;
      const eligCnt = (store.assets || []).filter((a) => isAssetDivEligible(a)).length;
      if (exCnt > 0 && eligCnt > 0) showToast(`제외된 보유 종목 ${exCnt}건이 있습니다. 하단 [복원] 버튼을 눌러 주세요.`);
      else if (eligCnt === 0) showToast("배당 대상 종목(주식·ETF)이 없습니다. (현금·코인·적금 제외)");
      else showToast("종목명에서 티커를 자동 판별하지 못했습니다. 자산 수정에서 종목명/6자리 코드를 확인해 주세요.");
    }
    return;
  }
  if (!cfg.url) {
    if (!silent) openSettings();
    return;
  }
  if (!silent) showToast(`${tickers.length}개 보유 종목 최신 배당금 조회 중...`);
  try {
    const res = await fetch(gasUrl({ type: "dividends", tickers: tickers.join(",") }));
    const data = await res.json();
    if (!data.ok || !data.dividends) {
      if (!silent) showToast(data.error || "배당 조회 실패 (Apps Script 재배포 확인)");
      return;
    }
    if (data.fxRate) { cfg.fxRate = Number(data.fxRate); localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); }
    const fx = Number(cfg.fxRate || 1390);
    let updated = 0;

    store.dividends.forEach((v) => {
      const tk = normTickerSym(v.ticker);
      if (!tk) return;
      const info = lookupMapTicker(data.dividends, tk);
      if (!info) return;

      const resolved = normTickerSym(info.resolvedTicker || "");
      const linkedAsset = v.assetId ? store.assets.find((a) => a.id === v.assetId) : null;
      if (resolved && resolved !== tk) {
        v.ticker = resolved;
        if (linkedAsset) linkedAsset.ticker = resolved;
      }

      v.cycle = info.cycle || v.cycle;
      v.months = info.months || "ALL";
      v.yieldPct = Number(info.yieldPct || 0);
      v.annualDiv = Number(info.annualDiv || 0);
      v.divCurrency = info.currency || "KRW";
      v.lastDate = info.lastDate || "";
      v.exDivDate = info.exDivDate || info.lastDate || v.exDivDate || "";
      v.payDate = info.payDate || v.payDate || "";
      v.divSource = info.source || "Yahoo";

      if (linkedAsset) {
        if (linkedAsset.qty > 0 && info.annualDiv > 0) {
          const annualKrw = info.currency === "USD" ? info.annualDiv * fx * linkedAsset.qty : info.annualDiv * linkedAsset.qty;
          v.monthly = Math.round(annualKrw / 12);
        } else if (linkedAsset.amount > 0 && info.yieldPct > 0) {
          v.monthly = Math.round((linkedAsset.amount * (info.yieldPct / 100)) / 12);
        } else if (info.annualDiv <= 0 && info.yieldPct <= 0) {
          v.monthly = 0;
        }
      }
      updated++;
    });

    syncAssetsToDca();
    saveStore();
    if (!silent) showToast(`${updated}개 종목 최신 배당 현황 반영 완료!`);
  } catch (e) {
    if (!silent) showToast("배당 조회 실패: 네트워크/Apps Script 재배포 확인");
  }
}

async function syncNow() { await refreshPrices(); await refreshDividends(true); await refreshIndices(); if (store.realEstate && (store.realEstate.apartments || []).length) await refreshAllAptHistories(true); await pushToSheet(); }

// ==================== v25 부부 명의 구분 · 계좌유형 · 적금·이자 · 금융소득종합과세 ====================
function inferAccountTaxType(accName) {
  const s = String(accName || "");
  const u = s.toUpperCase();
  if (u.includes("ISA")) return "ISA";
  if (u.includes("IRP")) return "IRP";
  if (s.includes("연금") || s.includes("연저펀")) return "연금저축펀드";
  if (s.includes("적금") || s.includes("예금") || u.includes("CMA") || s.includes("파킹")) return "적금·예금";
  return "일반계좌";
}
function inferAccountOwner(accName) {
  const s = String(accName || "");
  if (s.includes("와이프") || s.includes("배우자") || s.includes("아내")) return "와이프";
  return "나";
}
function getAccountMeta(accName) {
  const m = (store.accountMeta && store.accountMeta[accName]) || null;
  return {
    owner: (m && (m.owner === "와이프" ? "와이프" : "나")) || inferAccountOwner(accName),
    taxType: (m && ACCOUNT_TAX_TYPES.includes(m.taxType) ? m.taxType : inferAccountTaxType(accName))
  };
}
function getAccountOwner(accName) { return getAccountMeta(accName).owner; }
function getAccountTaxType(accName) { return getAccountMeta(accName).taxType; }
function getItemOwner(item) {
  if (!item) return "나";
  if (item.owner === "와이프" || item.owner === "나") return item.owner;
  return getAccountOwner(item.account);
}
function getOwnerBadgeHtml(owner) {
  const isWife = owner === "와이프";
  return `<span class="owner-badge ${isWife ? "wife" : "me"}">${isWife ? "와이프" : "나"}</span>`;
}
function getShortTypeLabel(t) {
  return t === "연금저축펀드" ? "연저펀" : t;
}
function getFilteredAccounts(ownerF, typeF) {
  return (store.accounts || []).filter((a) => {
    const meta = getAccountMeta(a);
    if (ownerF !== "ALL" && meta.owner !== ownerF) return false;
    if (typeF !== "ALL" && meta.taxType !== typeF) return false;
    return true;
  });
}
function getOwnerLimits(who) {
  const def = { isaKind: 2000000, isaPaid: 0, isaTotal: 0, isaOpenDate: "", pensionPaid: 0, irpPaid: 0 };
  if (store.limitsByOwner && store.limitsByOwner[who]) return { ...def, ...store.limitsByOwner[who] };
  return def;
}
function calcSavingTaxItem(s) {
  const owner = getItemOwner(s);
  const annualPre = Number(s.annualInterest || 0);
  const monthlyPre = Math.round(annualPre / 12);
  const mode = s.taxMode || "일반과세";
  let rate = GENERAL_TAX_RATE;
  let note = "일반과세 15.4% (금융소득종합과세 연 2,000만 합산)";
  let taxableInFin = true;
  if (mode === "세금우대") { rate = 0.014; note = "세금우대 1.4% 분리과세 (종합과세 합산 제외)"; taxableInFin = false; }
  else if (mode === "비과세") { rate = 0; note = "비과세 0% (종합과세 합산 제외)"; taxableInFin = false; }
  else if (mode === "ISA") {
    const isaFree = Number(getOwnerLimits(owner).isaKind || ISA_TAX_FREE_LIMIT);
    const isaPool = getIsaYearlyPoolByOwner(store.dividends || [])[owner] || 0;
    const ratio = isaPool > isaFree ? (isaPool - isaFree) / isaPool : 0;
    rate = ratio * ISA_EXCESS_TAX_RATE;
    note = ratio > 0
      ? `[${owner}] ISA ${Math.round(isaFree / 10000)}만 비과세 초과분 9.9% (실효 ${(rate * 100).toFixed(2)}% · 배당+이자 통합 · 종합과세 제외)`
      : `[${owner}] ISA 계좌 내 이자 (인별 ${Math.round(isaFree / 10000)}만 비과세 0% · 종합과세 제외)`;
    taxableInFin = false;
  }
  const annualTax = Math.round(annualPre * rate);
  const monthlyTax = Math.round(annualTax / 12);
  return {
    ...s,
    owner,
    annualPre,
    annualTax,
    annualAfter: annualPre - annualTax,
    monthlyPre,
    monthlyTax,
    monthlyAfter: monthlyPre - monthlyTax,
    taxRate: rate,
    taxNote: note,
    taxableInFin
  };
}
function calcCoupleFinTax() {
  const allDivs = calcDividendTax(store.dividends || []);
  const allSavs = (store.savings || []).map(calcSavingTaxItem);
  const build = (who) => {
    const pDivs = allDivs.filter((v) => getItemOwner(v) === who);
    const pSavs = allSavs.filter((s) => s.owner === who);
    const genDivAnnual = pDivs.filter((v) => {
      const t = getAccountTaxType(v.account);
      return t !== "ISA" && t !== "IRP" && t !== "연금저축펀드";
    }).reduce((sum, v) => sum + v.monthlyPre * 12, 0);
    const excludedDivAnnual = pDivs.reduce((sum, v) => sum + v.monthlyPre * 12, 0) - genDivAnnual;
    const genIntAnnual = pSavs.filter((s) => s.taxableInFin).reduce((sum, s) => sum + s.annualPre, 0);
    const excludedIntAnnual = pSavs.filter((s) => !s.taxableInFin).reduce((sum, s) => sum + s.annualPre, 0);
    const taxableTotal = genDivAnnual + genIntAnnual;
    const pct = Math.round((taxableTotal / FIN_INCOME_LIMIT) * 100);
    const remain = FIN_INCOME_LIMIT - taxableTotal;
    return {
      owner: who, genDivAnnual, excludedDivAnnual, genIntAnnual, excludedIntAnnual,
      taxableTotal, pct, remain, isWarn: pct >= 80 && pct < 100, isOver: taxableTotal > FIN_INCOME_LIMIT
    };
  };
  return { me: build("나"), wife: build("와이프"), allDivs, allSavs };
}
function buildCoupleTaxCardHtml(compact) {
  const { me, wife } = calcCoupleFinTax();
  const rows = ownerFilter === "ALL" ? [me, wife] : [ownerFilter === "나" ? me : wife];
  const rowHtml = rows.map((r) => {
    const barPct = Math.min(100, Math.max(0, r.pct));
    const pCls = r.isOver ? "danger" : (r.isWarn ? "warn" : "");
    const fCls = r.isOver ? "ctax-fill-danger" : (r.isWarn ? "ctax-fill-warn" : "");
    const statusTxt = r.isOver
      ? `초과 +${fmtKRW(Math.abs(r.remain))} (종합과세 위험)`
      : `여유 ${fmtKRW(Math.max(0, r.remain))}`;
    return `<div class="ctax-row">` +
      `<div class="ctax-top"><span class="ctax-name">${getOwnerBadgeHtml(r.owner)}${r.owner === "나" ? "본인" : "배우자"} · 연 ${fmtKRW(r.taxableTotal)}</span>` +
      `<span class="ctax-pct ${pCls}">${r.pct}%</span></div>` +
      `<div class="ctax-sub"><span class="nowrap-token">일반배당 ${fmtKRW(r.genDivAnnual)}</span> + <span class="nowrap-token">과세이자 ${fmtKRW(r.genIntAnnual)}</span> · <b class="nowrap-token">${statusTxt}</b>` +
      `${!compact && (r.excludedDivAnnual + r.excludedIntAnnual > 0) ? `<br/><span class="nowrap-token">분리/비과세·연금 제외: ${fmtKRW(r.excludedDivAnnual + r.excludedIntAnnual)}</span>` : ""}</div>` +
      `<div class="progress-track"><div class="progress-fill ${fCls}" style="width:${barPct}%;"></div></div></div>`;
  }).join("");
  let tip = "";
  if (ownerFilter === "ALL") {
    if (me.isOver && wife.remain > 0) {
      const moveAmt = Math.min(Math.abs(me.remain), wife.remain);
      tip = `<div class="ctax-tip">절세 팁: 나 초과분 <b>${fmtKRW(moveAmt)}</b> 상당을 와이프 명의 일반계좌/적금으로 분산할 여유가 있습니다.</div>`;
    } else if (wife.isOver && me.remain > 0) {
      const moveAmt = Math.min(Math.abs(wife.remain), me.remain);
      tip = `<div class="ctax-tip">절세 팁: 와이프 초과분 <b>${fmtKRW(moveAmt)}</b> 상당을 나 명의 일반계좌/적금으로 분산할 여유가 있습니다.</div>`;
    } else if (me.isWarn || wife.isWarn) {
      tip = `<div class="ctax-tip">주의: 한쪽 명의가 80%를 넘었습니다. 신규 예적금·고배당주는 여유가 큰 명의(또는 ISA·연저펀·IRP)로 분산을 권장합니다.</div>`;
    } else if (!compact) {
      tip = `<div class="ctax-tip">안정: 부부 모두 인별 2,000만 원 이내입니다. (금융소득종합과세는 부부 합산이 아닌 <b>인별 과세</b>)</div>`;
    }
  }
  return `<div class="couple-tax-card">${rowHtml}${tip}</div>`;
}

// ==================== 배당 세금 계산 (v25 인별 ISA 한도 정확 분리!) ====================
function getIsaYearlyPoolByOwner(divList) {
  const isaByOwner = { "나": 0, "와이프": 0 };
  (divList || []).forEach((v) => {
    if (getAccountTaxType(v.account) === "ISA") {
      const o = getItemOwner(v);
      isaByOwner[o] = (isaByOwner[o] || 0) + Number(v.monthly || 0) * 12;
    }
  });
  (store.savings || []).forEach((s) => {
    if (s.taxMode === "ISA") {
      const o = getItemOwner(s);
      isaByOwner[o] = (isaByOwner[o] || 0) + Number(s.annualInterest || 0);
    }
  });
  return isaByOwner;
}
function calcDividendTax(divList) {
  const isaByOwner = getIsaYearlyPoolByOwner(divList);
  return (divList || []).map((v) => {
    const owner = getItemOwner(v);
    const tType = getAccountTaxType(v.account);
    const monthlyPre = Number(v.monthly || 0);
    let taxRate = GENERAL_TAX_RATE;
    let taxNote = "일반계좌 15.4% 원천징수 (종합과세 합산)";
    if (tType === "연금저축펀드") {
      taxRate = 0;
      taxNote = `연저펀 과세이연 0% (종합과세 제외 · 위험자산 100% 가능 · 연금 수령 시 3.3~5.5%)`;
    } else if (tType === "IRP") {
      taxRate = 0;
      taxNote = `IRP 과세이연 0% (종합과세 제외 · 위험자산 70% 이내 · 연금 수령 시 3.3~5.5%)`;
    } else if (tType === "ISA") {
      const freeLimit = Number(getOwnerLimits(owner).isaKind || ISA_TAX_FREE_LIMIT);
      const yrSum = isaByOwner[owner] || 0;
      const ratio = yrSum > freeLimit ? (yrSum - freeLimit) / yrSum : 0;
      taxRate = ratio * ISA_EXCESS_TAX_RATE;
      taxNote = ratio > 0
        ? `[${owner}] ISA ${Math.round(freeLimit / 10000)}만 비과세 초과분 9.9% (실효 ${(taxRate * 100).toFixed(2)}% · 종합과세 제외)`
        : `[${owner}] ISA 연 ${Math.round(freeLimit / 10000)}만 원 비과세 (0% · 종합과세 제외)`;
    }
    const monthlyTax = Math.round(monthlyPre * taxRate);
    return { ...v, owner, taxType: tType, monthlyPre, monthlyTax, monthlyAfter: monthlyPre - monthlyTax, taxRate, taxNote };
  });
}

// ==================== 드로어 & 테마 ====================
function openDrawer() { $("drawer-overlay").classList.remove("hidden"); $("side-drawer").classList.remove("hidden"); }
function closeDrawer() { $("drawer-overlay").classList.add("hidden"); $("side-drawer").classList.add("hidden"); }
$("btn-menu").onclick = openDrawer; $("btn-close-drawer").onclick = closeDrawer; $("drawer-overlay").onclick = closeDrawer;
document.querySelectorAll("[data-drawer-tab]").forEach((btn) => btn.onclick = () => { closeDrawer(); switchTab(btn.dataset.drawerTab); });
$("dr-indices").onclick = () => { closeDrawer(); refreshIndices(); };
$("dr-prices").onclick = () => { closeDrawer(); refreshPrices(); };
$("dr-dividends").onclick = () => { closeDrawer(); refreshDividends(false); };
if ($("dr-returns")) $("dr-returns").onclick = () => { closeDrawer(); openReturnsCompareModal(); };
$("dr-rebal").onclick = () => { closeDrawer(); openRebalModal(); };
$("dr-limits").onclick = () => { closeDrawer(); openLimitsModal(); };
$("dr-accounts").onclick = () => { closeDrawer(); openAccountsModal(); };
$("dr-goal").onclick = () => { closeDrawer(); openGoalModal(); };
function openSheetModal() { $("sheet-id-display").textContent = DEFAULTS.spreadsheetId; $("sheet-url-display").textContent = cfg.url || "미설정"; $("sheet-modal").classList.remove("hidden"); }
$("dr-sheet").onclick = () => { closeDrawer(); openSheetModal(); };
$("dr-settings").onclick = () => { closeDrawer(); openSettings(); };
$("dr-theme").onclick = () => { closeDrawer(); applyTheme(!document.body.classList.contains("dark")); };

function applyTheme(dark) { document.body.classList.toggle("dark", dark); $("btn-theme").textContent = dark ? "LIGHT" : "DARK"; localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); }
applyTheme(localStorage.getItem(THEME_KEY) === "dark");
$("btn-theme").onclick = () => applyTheme(!document.body.classList.contains("dark"));

function switchTab(tab) { closeDivDetail(); if (tab === "dividends") divYearOffset = 0; ["home","assets","heatmap","dca","dividends","realestate"].forEach((t)=>{ const el=$("view-"+t); if(el) el.classList.toggle("hidden",t!==tab); }); document.querySelectorAll(".nav-btn[data-tab]").forEach((b)=>b.classList.toggle("active",b.dataset.tab===tab)); document.querySelectorAll("[data-drawer-tab]").forEach((b)=>b.classList.toggle("active",b.dataset.drawerTab===tab)); renderAll(); }
function populateAccountSelects() {
  const opts = (store.accounts || []).map((a) => {
    const m = getAccountMeta(a);
    return `<option value="${a}">[${m.owner}] ${a}</option>`;
  }).join("");
  ["asset-account", "dca-account", "div-account", "sav-account"].forEach((id) => {
    const el = $(id);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = opts;
    if (prev && store.accounts.includes(prev)) el.value = prev;
  });
}
function setOwnerFilter(nextOwner) {
  ownerFilter = nextOwner;
  // Reset account selection if it doesn't belong to the selected owner
  if (assetFilterAccount !== "ALL" && !getFilteredAccounts(ownerFilter, assetFilterType).includes(assetFilterAccount)) assetFilterAccount = "ALL";
  if (heatmapFilterAccount !== "ALL" && !getFilteredAccounts(ownerFilter, heatmapFilterType).includes(heatmapFilterAccount)) heatmapFilterAccount = "ALL";
  if (dcaFilterAccount !== "ALL" && !getFilteredAccounts(ownerFilter, dcaFilterType).includes(dcaFilterAccount)) dcaFilterAccount = "ALL";
  if (divFilterAccount !== "ALL" && !getFilteredAccounts(ownerFilter, divFilterType).includes(divFilterAccount)) divFilterAccount = "ALL";
  renderAll();
}
function renderOwnerSwitchers() {
  ["home-owner-switch", "asset-owner-switch", "heatmap-owner-switch", "dca-owner-switch", "div-owner-switch"].forEach((id) => {
    const box = $(id);
    if (!box) return;
    box.querySelectorAll("[data-owner]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.owner === ownerFilter);
      btn.onclick = () => setOwnerFilter(btn.dataset.owner);
    });
  });
}
function renderTypeTabs(id, cur, fn) {
  const el = $(id);
  if (!el) return;
  const list = ["ALL", ...ACCOUNT_TAX_TYPES];
  el.innerHTML = list.map((t) => `<button type="button" class="type-tab ${t === cur ? "active" : ""}" data-type="${t}">${t === "ALL" ? "전체 유형" : getShortTypeLabel(t)}</button>`).join("");
  el.querySelectorAll(".type-tab").forEach((b) => b.onclick = () => fn(b.dataset.type));
}
function renderAccountTabs(id, cur, typeF, fn) {
  const el = $(id);
  if (!el) return;
  const accs = getFilteredAccounts(ownerFilter, typeF || "ALL");
  el.innerHTML = ["ALL", ...accs].map((a) => {
    const lbl = a === "ALL" ? "전체 계좌" : (ownerFilter === "ALL" ? `[${getAccountOwner(a)}] ${a.replace(/^와이프 · /, "")}` : a.replace(/^와이프 · /, ""));
    return `<button type="button" class="acc-tab ${a === cur ? "active" : ""}" data-acc="${a}">${lbl}</button>`;
  }).join("");
  el.querySelectorAll(".acc-tab").forEach((b) => b.onclick = () => fn(b.dataset.acc));
}

function fmtManShort(krw) {
  const n = Math.round(Number(krw || 0));
  if (n === 0) return "0원";
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 100000000) {
    const eok = (abs / 100000000).toFixed(2).replace(/\.?0+$/, "");
    return `${sign}${eok}억`;
  }
  if (abs >= 10000) {
    return `${sign}${Math.round(abs / 10000).toLocaleString()}만`;
  }
  return `${sign}₩${abs.toLocaleString()}`;
}

function getIsaDdayInfo(openDate) {
  if (!openDate) {
    return { d: null, matDate: "", shortLabel: "미입력", pillClass: "empty", fullHtml: `<span class="nowrap-token">개설일 미입력</span>` };
  }
  const m = new Date(openDate);
  if (isNaN(m.getTime())) {
    return { d: null, matDate: "", shortLabel: "미입력", pillClass: "empty", fullHtml: `<span class="nowrap-token">개설일 미입력</span>` };
  }
  m.setFullYear(m.getFullYear() + 3);
  const matDate = m.toISOString().slice(0, 10);
  const d = Math.ceil((m - new Date()) / 86400000);
  if (d <= 0) {
    return { d, matDate, shortLabel: "만기 도래", pillClass: "done", fullHtml: `<span class="nowrap-token">3년 만기 도래</span> <span class="nowrap-date">(${matDate})</span>` };
  }
  return { d, matDate, shortLabel: `D-${d}`, pillClass: "", fullHtml: `<span class="nowrap-dday">3년 만기 D-${d}</span> <span class="nowrap-date">(${matDate})</span>` };
}

function getIsaDdayText(openDate) {
  return getIsaDdayInfo(openDate).fullHtml;
}

window.toggleLimitsExpanded = () => {
  limitsExpanded = !limitsExpanded;
  localStorage.setItem(LIMITS_EXP_KEY, limitsExpanded ? "true" : "false");
  renderHomeLimits();
};

function calcRetireLimitMetrics(lm) {
  const penPaid = Number(lm.pensionPaid || 0);
  const irpPaid = Number(lm.irpPaid || 0);
  const penPct = Math.min(100, Math.round((penPaid / PENSION_TAX_CREDIT_LIMIT) * 100));
  const irpPct = Math.min(100, Math.round((irpPaid / IRP_RECOMMENDED_CREDIT) * 100));
  const penCredit = Math.min(PENSION_TAX_CREDIT_LIMIT, penPaid);
  const totalCredit = Math.min(RETIRE_TAX_CREDIT_TOTAL, penCredit + irpPaid);
  const creditRemain = Math.max(0, RETIRE_TAX_CREDIT_TOTAL - totalCredit);
  const retSum = penPaid + irpPaid;
  const retDepPct = Math.min(100, Math.round((retSum / IRP_ANNUAL_LIMIT) * 100));
  const retDepRemain = Math.max(0, IRP_ANNUAL_LIMIT - retSum);
  return { penPaid, irpPaid, penPct, irpPct, penCredit, totalCredit, creditRemain, retSum, retDepPct, retDepRemain };
}

function renderHomeLimits() {
  const box = $("home-limits-box");
  if (!box) return;
  const togBtn = $("btn-toggle-limits");
  const isCouple = ownerFilter === "ALL";
  if (togBtn) {
    togBtn.classList.toggle("hidden", !isCouple);
    togBtn.textContent = limitsExpanded ? "간략히 ▴" : "상세 ▾";
    togBtn.onclick = window.toggleLimitsExpanded;
  }

  // ① 부부 통합 + 접힘 상태: 2열 컴팩트 카드 내 ISA / 연저펀 / IRP 3줄 완전 분리
  if (isCouple && !limitsExpanded) {
    const cards = OWNERS.map((who) => {
      const lm = getOwnerLimits(who);
      const isaPaid = Number(lm.isaPaid || 0), isaTotal = Number(lm.isaTotal || 0);
      const isaPct = Math.min(100, Math.round((isaPaid / ISA_ANNUAL_LIMIT) * 100));
      const isaShort = Number(lm.isaKind || 2000000) >= 4000000 ? "서민" : "일반";
      const isaInfo = getIsaDdayInfo(lm.isaOpenDate);
      const rm = calcRetireLimitMetrics(lm);
      const roleLbl = who === "나" ? "본인" : "배우자";
      const cls = who === "와이프" ? "wife" : "me";
      return `<div class="limit-mini-card ${cls}" onclick="toggleLimitsExpanded()">` +
        `<div class="limit-mini-head">` +
        `<span class="limit-mini-owner">${getOwnerBadgeHtml(who)}${roleLbl}</span>` +
        `<span class="limit-dday-pill ${isaInfo.pillClass}">${isaInfo.shortLabel}</span>` +
        `</div>` +
        `<div class="limit-mini-item">` +
        `<div class="limit-mini-row"><span class="limit-mini-lbl">ISA (${isaShort})</span><span class="limit-mini-pct">${isaPct}%</span></div>` +
        `<div class="progress-track slim"><div class="progress-fill" style="width:${isaPct}%"></div></div>` +
        `<div class="limit-mini-sub">연 ${fmtManShort(isaPaid)} · 총 ${fmtManShort(isaTotal)}</div>` +
        `</div>` +
        `<div class="limit-mini-item">` +
        `<div class="limit-mini-row"><span class="limit-mini-lbl">연저펀 (600만)</span><span class="limit-mini-pct pension">${rm.penPct}%</span></div>` +
        `<div class="progress-track slim"><div class="progress-fill fill-pension" style="width:${rm.penPct}%"></div></div>` +
        `<div class="limit-mini-sub">납입 ${fmtManShort(rm.penPaid)} · 잔여 ${fmtManShort(Math.max(0, PENSION_TAX_CREDIT_LIMIT - rm.penPaid))}</div>` +
        `</div>` +
        `<div class="limit-mini-item">` +
        `<div class="limit-mini-row"><span class="limit-mini-lbl">IRP (권장 300만)</span><span class="limit-mini-pct irp">${rm.irpPct}%</span></div>` +
        `<div class="progress-track slim"><div class="progress-fill fill-irp" style="width:${rm.irpPct}%"></div></div>` +
        `<div class="limit-mini-sub">납입 ${fmtManShort(rm.irpPaid)} · 공제잔여 ${fmtManShort(rm.creditRemain)}</div>` +
        `</div>` +
        `<div class="limit-mini-foot"><span class="nowrap-token">합산 ${fmtManShort(rm.retSum)}/1,800만</span><br/><span class="nowrap-token">공제 ${fmtManShort(rm.totalCredit)}/900만</span></div>` +
        `</div>`;
    }).join("");
    box.innerHTML = `<div class="limits-grid-2">${cards}</div><div class="limits-expand-note">카드를 누르거나 [상세 ▾]로 만기일·원 단위·과세이연 내역을 펼칠 수 있습니다</div>`;
    return;
  }

  // ② 상세 펼침 또는 단일 명의 선택 시: ISA / 연저펀 / IRP 개별 카드 3장 + 합산 스트립
  const whoList = isCouple ? OWNERS : [ownerFilter];
  box.innerHTML = whoList.map((who) => {
    const lm = getOwnerLimits(who);
    const isaPaid = Number(lm.isaPaid || 0), isaTotal = Number(lm.isaTotal || 0);
    const isaPct = Math.min(100, Math.round((isaPaid / ISA_ANNUAL_LIMIT) * 100));
    const isaTotPct = Math.min(100, Math.round((isaTotal / ISA_TOTAL_LIMIT) * 100));
    const isaKindLbl = Number(lm.isaKind || 2000000) >= 4000000 ? "서민형 400만" : "일반형 200만";
    const rm = calcRetireLimitMetrics(lm);
    const penSub = rm.penPaid > PENSION_TAX_CREDIT_LIMIT
      ? `<span class="nowrap-token">올해 ${fmtKRW(rm.penPaid)}</span> · <span class="nowrap-token">초과 ${fmtKRW(rm.penPaid - PENSION_TAX_CREDIT_LIMIT)} 과세이연</span>`
      : `<span class="nowrap-token">올해 ${fmtKRW(rm.penPaid)}</span> · <span class="nowrap-token">공제 잔여 ${fmtKRW(PENSION_TAX_CREDIT_LIMIT - rm.penPaid)}</span>`;
    const irpSub = `<span class="nowrap-token">올해 ${fmtKRW(rm.irpPaid)}</span> · <span class="nowrap-token">합산 공제 잔여 ${fmtKRW(rm.creditRemain)}</span> · <span class="nowrap-token">위험자산 70% 한도</span>`;
    return `<div class="limit-card isa-card"><div class="goal-top"><div><div class="goal-name">${getOwnerBadgeHtml(who)}<span class="limit-type-tag isa">ISA</span>납입한도 <span class="nowrap-token">(${isaKindLbl})</span></div><div class="goal-sub"><span class="nowrap-token">올해 ${fmtKRW(isaPaid)}</span> / <span class="nowrap-token">총 누적 ${fmtKRW(isaTotal)} (${isaTotPct}%)</span> · ${getIsaDdayText(lm.isaOpenDate)}</div></div><div class="goal-pct">${isaPct}%</div></div><div class="progress-track"><div class="progress-fill" style="width:${isaPct}%"></div></div></div>` +
      `<div class="limit-card pension-card"><div class="goal-top"><div><div class="goal-name">${getOwnerBadgeHtml(who)}<span class="limit-type-tag pension">연저펀</span>세액공제 단독 <span class="nowrap-token">(연 600만)</span></div><div class="goal-sub">${penSub}</div></div><div class="goal-pct pension">${rm.penPct}%</div></div><div class="progress-track"><div class="progress-fill fill-pension" style="width:${rm.penPct}%"></div></div></div>` +
      `<div class="limit-card irp-card"><div class="goal-top"><div><div class="goal-name">${getOwnerBadgeHtml(who)}<span class="limit-type-tag irp">IRP</span>권장 추가 공제 <span class="nowrap-token">(연 300만)</span></div><div class="goal-sub">${irpSub}</div></div><div class="goal-pct irp">${rm.irpPct}%</div></div><div class="progress-track"><div class="progress-fill fill-irp" style="width:${rm.irpPct}%"></div></div></div>` +
      `<div class="limit-combo-strip">${getOwnerBadgeHtml(who)}<b>연저펀 + IRP 합산</b> · <span class="nowrap-token">납입 ${fmtKRW(rm.retSum)} / 1,800만 (${rm.retDepPct}%)</span> · <span class="nowrap-token">세액공제 인정 ${fmtKRW(rm.totalCredit)} / 900만</span></div>`;
  }).join("");
}
function fillLimitsModal(who) {
  activeLimitOwner = who;
  const box = $("limit-owner-tabs");
  if (box) {
    box.querySelectorAll("[data-limit-owner]").forEach((b) => {
      b.classList.toggle("active", b.dataset.limitOwner === who);
      b.onclick = () => fillLimitsModal(b.dataset.limitOwner);
    });
  }
  const lm = getOwnerLimits(who);
  $("limit-isa-kind").value = String(lm.isaKind || 2000000);
  $("limit-isa-paid").value = lm.isaPaid || 0;
  $("limit-isa-total").value = lm.isaTotal || 0;
  $("limit-isa-open").value = lm.isaOpenDate || "";
  $("limit-pension-paid").value = lm.pensionPaid || 0;
  $("limit-irp-paid").value = lm.irpPaid || 0;
  updateLimitLiveSummary();
}
function updateLimitLiveSummary() {
  const el = $("limit-live-summary");
  if (!el) return;
  const rm = calcRetireLimitMetrics({
    pensionPaid: Number($("limit-pension-paid").value || 0),
    irpPaid: Number($("limit-irp-paid").value || 0)
  });
  el.innerHTML = `<span class="nowrap-token">연저펀 공제: ${fmtKRW(rm.penCredit)} / 600만</span> · <span class="nowrap-token">IRP 합산 공제: ${fmtKRW(rm.totalCredit)} / 900만</span><br/>` +
    `<span class="nowrap-token">합산 납입: ${fmtKRW(rm.retSum)} / 1,800만 (잔여 ${fmtKRW(rm.retDepRemain)})</span>`;
}
$("limit-pension-paid").oninput = updateLimitLiveSummary;
$("limit-irp-paid").oninput = updateLimitLiveSummary;
function openLimitsModal() {
  fillLimitsModal(ownerFilter === "와이프" ? "와이프" : "나");
  $("limits-modal").classList.remove("hidden");
}
$("btn-open-limits").onclick = openLimitsModal;
$("btn-save-limits").onclick = () => {
  if (!store.limitsByOwner) store.limitsByOwner = {};
  const data = {
    isaKind: Number($("limit-isa-kind").value || 2000000),
    isaPaid: Number($("limit-isa-paid").value || 0),
    isaTotal: Number($("limit-isa-total").value || 0),
    isaOpenDate: $("limit-isa-open").value || "",
    pensionPaid: Number($("limit-pension-paid").value || 0),
    irpPaid: Number($("limit-irp-paid").value || 0)
  };
  store.limitsByOwner[activeLimitOwner] = data;
  if (activeLimitOwner === "나") store.limits = { isaPaid: data.isaPaid, isaTotal: data.isaTotal, isaOpenDate: data.isaOpenDate, irpPaid: data.pensionPaid + data.irpPaid };
  $("limits-modal").classList.add("hidden");
  saveStore();
  showToast(`[${activeLimitOwner}] 납입한도 저장 완료`);
};

function normalizeStore() {
  if (!store || typeof store !== "object") store = JSON.parse(JSON.stringify(INITIAL_STORE));
  if (!Array.isArray(store.accounts) || !store.accounts.length) store.accounts = [...INITIAL_ACCOUNTS];
  if (!store.v20AccountsMigrated) {
    ["ISA 1", "ISA 2", "연금저축펀드 1", "연금저축펀드 2", "연금저축펀드 3"].forEach((accName) => {
      if (!store.accounts.includes(accName)) {
        if (accName === "ISA 1" && store.accounts.includes("ISA")) return;
        store.accounts.push(accName);
      }
    });
    store.v20AccountsMigrated = true;
  }
  if (!Array.isArray(store.assets)) store.assets = [];
  if (!Array.isArray(store.dca)) store.dca = [];
  if (!Array.isArray(store.dividends)) store.dividends = [];
  if (!Array.isArray(store.history)) store.history = [];
  if (!Array.isArray(store.excludedDivAssetIds)) store.excludedDivAssetIds = [];
if (!Array.isArray(store.excludedDcaAssetIds)) store.excludedDcaAssetIds = [];
  if (!store.limits) store.limits = { isaPaid: 0, isaTotal: 0, isaOpenDate: "", irpPaid: 0 };
  if (!store.targetWeights) store.targetWeights = { "미국ETF": 50, "국내주식": 10, "배당주": 25, "코인": 5, "현금": 10 };
  store.assets = store.assets.map((a) => ({ ...a, account: a.account || "일반계좌", ticker: a.ticker || "" }));
  store.dca = store.dca.map((d) => ({ ...d, account: d.account || "일반계좌", stock: d.stock || d.name || "", mode: d.mode || "amount" }));
  store.dividends = store.dividends.map((v) => ({ ...v, account: v.account || "일반계좌", ticker: v.ticker || "", months: v.months || "ALL", exDivDate: v.exDivDate || "", payDate: v.payDate || "" }));
  if (!store.accountMeta || typeof store.accountMeta !== "object") store.accountMeta = {};
  store.accounts.forEach((acc) => {
    if (!store.accountMeta[acc]) {
      store.accountMeta[acc] = { owner: inferAccountOwner(acc), taxType: inferAccountTaxType(acc) };
    }
  });
  store.dividends = (store.dividends || []).map((v) => {
    if (v.account && store.accountMeta[v.account]) return { ...v, owner: getAccountOwner(v.account) };
    return v;
  });
  if (!store.v25CoupleMigrated) {
    const ensure = (accName, owner, taxType) => {
      if (!store.accounts.includes(accName)) store.accounts.push(accName);
      if (!store.accountMeta[accName]) store.accountMeta[accName] = { owner, taxType };
    };
    const hasMySavings = store.accounts.some((a) => getAccountOwner(a) === "나" && getAccountTaxType(a) === "적금·예금");
    if (!hasMySavings) ensure("적금·예금", "나", "적금·예금");
    ensure("와이프 · 일반계좌", "와이프", "일반계좌");
    ensure("와이프 · ISA 1", "와이프", "ISA");
    ensure("와이프 · 연금저축펀드 1", "와이프", "연금저축펀드");
    ensure("와이프 · IRP", "와이프", "IRP");
    ensure("와이프 · 적금·예금", "와이프", "적금·예금");
    store.v25CoupleMigrated = true;
  }
  if (!store.limitsByOwner || typeof store.limitsByOwner !== "object") {
    const oldL = store.limits || {};
    store.limitsByOwner = {
      "나": { isaKind: 2000000, isaPaid: Number(oldL.isaPaid || 0), isaTotal: Number(oldL.isaTotal || 0), isaOpenDate: oldL.isaOpenDate || "", pensionPaid: 0, irpPaid: Number(oldL.irpPaid || 0) },
      "와이프": { isaKind: 2000000, isaPaid: 0, isaTotal: 0, isaOpenDate: "", pensionPaid: 0, irpPaid: 0 }
    };
  }
  if (!Array.isArray(store.savings)) store.savings = [];
  store.savings = store.savings.map((s) => ({
    ...s,
    owner: (s.owner === "와이프" || s.owner === "나") ? s.owner : inferAccountOwner(s.account),
    kind: s.kind || "정기예금",
    taxMode: s.taxMode || "일반과세",
    payCycle: s.payCycle || "월지급",
    payMonths: s.payMonths || "ALL",
    annualInterest: Number(s.annualInterest || 0)
  }));
  if (!store.realEstate || typeof store.realEstate !== "object") {
    store.realEstate = { apartments: [], mortgage: { bank: "주택담보대출", initialPrincipal: 0, remainingBalance: 0, monthlyPrincipal: 0, interestRate: 0, payDay: 25 }, repayments: [] };
  }
  if (!Array.isArray(store.realEstate.apartments)) store.realEstate.apartments = [];
  if (!store.realEstate.mortgage || typeof store.realEstate.mortgage !== "object") {
    store.realEstate.mortgage = { bank: "주택담보대출", initialPrincipal: 0, remainingBalance: 0, monthlyPrincipal: 0, interestRate: 0, payDay: 25 };
  }
  if (!Array.isArray(store.realEstate.repayments)) store.realEstate.repayments = [];
  if (!store.installYear) store.installYear = new Date().getFullYear();
  if (!store.divYearHistory || typeof store.divYearHistory !== "object") store.divYearHistory = {};
}

function calcTotals(forcedOwner) {
  const scope = forcedOwner || ownerFilter;
  const fAssets = scope === "ALL" ? (store.assets || []) : (store.assets || []).filter((a) => getItemOwner(a) === scope);
  const fDca = scope === "ALL" ? (store.dca || []) : (store.dca || []).filter((d) => getItemOwner(d) === scope);
  const fDivRaw = scope === "ALL" ? (store.dividends || []) : (store.dividends || []).filter((v) => getItemOwner(v) === scope);
  const fDiv = calcDividendTax(store.dividends || []).filter((v) => scope === "ALL" || getItemOwner(v) === scope);
  const fSav = (store.savings || []).map(calcSavingTaxItem).filter((s) => scope === "ALL" || s.owner === scope);

  const finAsset = fAssets.reduce((s, a) => s + Number(a.amount || 0), 0);
  const totalProfit = fAssets.reduce((s, a) => { const amt = Number(a.amount || 0), pct = Number(a.pnlPct || 0); return s + (amt - (pct === -100 ? amt : amt / (1 + pct / 100))); }, 0);
  const principalSum = finAsset - totalProfit, totalPct = principalSum > 0 ? (totalProfit / principalSum) * 100 : 0;
  const monthlyDivAfter = fDiv.reduce((s, v) => s + v.monthlyAfter, 0);
  const monthlyIntAfter = fSav.reduce((s, v) => s + v.monthlyAfter, 0);
  const monthlyIncomeAfter = monthlyDivAfter + monthlyIntAfter;
  const dailyDca = fDca.filter((d) => d.active && (d.mode || "amount") === "amount").reduce((s, d) => s + Number(d.daily || 0), 0);
  const dailyDcaShares = fDca.filter((d) => d.active && d.mode === "shares").reduce((s, d) => s + Number(d.daily || 0), 0);

  const re = store.realEstate || {};
  const apts = (re.apartments || []).filter((a) => (a.role || "owned") !== "watch");
  const mg = re.mortgage || {};
  const reps = [...(re.repayments || [])].sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")));
  const reCurTotal = apts.reduce((s, a) => s + getEffectiveAptValuation(a).price, 0);
  const reBuyTotal = apts.reduce((s, a) => s + Number(a.buyPrice || 0), 0);
  const rePnl = reCurTotal - reBuyTotal;
  const mortgageRemain = Number(mg.remainingBalance || 0);
  const reEquity = reCurTotal - mortgageRemain;
  const grossTotal = finAsset + (scope === "ALL" ? reCurTotal : 0);
  const netWorth = grossTotal - (scope === "ALL" ? mortgageRemain : 0);
  const monthlyPrincipal = Number(mg.monthlyPrincipal || 0);
  const latestInterest = reps.length ? Number(reps[0].interest || 0) : 0;
  const monthlyDebtService = monthlyPrincipal + latestInterest;
  return {
    totalAsset: finAsset, finAsset, totalProfit, principalSum, totalPct,
    monthlyDivAfter, monthlyIntAfter, monthlyIncomeAfter,
    dailyDca, dailyDcaShares, monthlyDca: dailyDca * 30,
    reCurTotal, reBuyTotal, rePnl, mortgageRemain, reEquity,
    grossTotal, netWorth, monthlyPrincipal, latestInterest, monthlyDebtService,
    aptCount: apts.length, ltv: reCurTotal > 0 ? (mortgageRemain / reCurTotal) * 100 : 0,
    divCount: fDivRaw.length, savCount: fSav.length
  };
}
function getHeroBasisInfo(totals) {
  if (ownerFilter !== "ALL") {
    return { val: totals.finAsset, pill: `${ownerFilter} 금융`, label: `${ownerFilter} 명의 금융자산 평가액` };
  }
  if (netMode === "fin") return { val: totals.finAsset, pill: "금융자산", label: "부부 금융자산 합계 (주식·ETF·적금·현금)" };
  if (netMode === "gross") return { val: totals.grossTotal, pill: "총자산", label: "부부 총자산 (금융 + 부동산 시세)" };
  return { val: totals.netWorth, pill: "순자산", label: "부부 총 순자산 (금융 + 부동산 − 주담대)" };
}
function renderHome() {
  renderOwnerSwitchers();
  const t = calcTotals();
  const basis = getHeroBasisInfo(t);
  $("balance-mode-label").textContent = basis.label;
  $("btn-net-mode").textContent = basis.pill;
  $("fx-label").textContent = `1 USD = ₩${Number(cfg.fxRate || 1390).toLocaleString()}`;
  $("total-balance").textContent = fmtMoney(basis.val);
  if (ownerFilter === "ALL") {
    const meFin = calcTotals("나").finAsset, wifeFin = calcTotals("와이프").finAsset;
    $("hero-asset-breakdown").textContent = `나 ${fmtEok(meFin)} · 와이프 ${fmtEok(wifeFin)} · 부동산 ${fmtEok(t.reCurTotal)} · 주담대 -${fmtEok(t.mortgageRemain)}`;
  } else {
    $("hero-asset-breakdown").textContent = `${ownerFilter} 보유 금융자산 ${fmtKRW(t.finAsset)} · 배당 ${fmtKRW(t.monthlyDivAfter)} + 이자 ${fmtKRW(t.monthlyIntAfter)}/월`;
  }
  // 오늘의 자산 증감 (실시간 일간 등락률 기준, 미조회 시 전일 순자산 기록 기준)
  const todayEl = $("hero-today-change");
  if (todayEl) {
    const scopedAssets = ownerFilter === "ALL" ? (store.assets || []) : (store.assets || []).filter((a) => getItemOwner(a) === ownerFilter);
    let dayDiff = 0, dayBase = 0, hasDayData = false;
    scopedAssets.forEach((a) => {
      if (typeof a.dayChgPct === "number" && !isNaN(a.dayChgPct) && Number(a.amount || 0) > 0) {
        const amt = Number(a.amount);
        const prevAmt = amt / (1 + a.dayChgPct / 100);
        dayDiff += (amt - prevAmt);
        dayBase += prevAmt;
        hasDayData = true;
      }
    });
    if (hasDayData) {
      const pct = dayBase > 0 ? (dayDiff / dayBase) * 100 : 0;
      const sign = dayDiff >= 0 ? "+" : "";
      todayEl.textContent = `오늘의 자산 증감 ${sign}${fmtMoney(dayDiff)} (${sign}${pct.toFixed(2)}%)`;
      todayEl.className = `hero-today-change ${dayDiff > 0 ? "up" : (dayDiff < 0 ? "down" : "")}`;
    } else if (ownerFilter === "ALL" && (store.history || []).length >= 2) {
      const hSorted = [...store.history].sort((a, b) => String(a.date).localeCompare(String(b.date)));
      const prevH = hSorted[hSorted.length - 2], curH = hSorted[hSorted.length - 1];
      const hDiff = Number(curH.value || 0) - Number(prevH.value || 0);
      const hPct = Number(prevH.value || 0) > 0 ? (hDiff / Number(prevH.value)) * 100 : 0;
      const sign = hDiff >= 0 ? "+" : "";
      todayEl.textContent = `전일 대비 순자산 ${sign}${fmtMoney(hDiff)} (${sign}${hPct.toFixed(2)}%)`;
      todayEl.className = `hero-today-change ${hDiff > 0 ? "up" : (hDiff < 0 ? "down" : "")}`;
    } else {
      todayEl.textContent = "오늘의 자산 증감 · [시세 갱신 ↻] 시 자동 계산";
      todayEl.className = "hero-today-change";
    }
  }
  // 오늘의 투자 요약: 오늘의 평가손익 + 3대 지수별(S&P500 · 나스닥 · 다우) 보유 자산 일간 변동
  const scopedForToday = (ownerFilter === "ALL" ? (store.assets || []) : (store.assets || []).filter((a) => getItemOwner(a) === ownerFilter))
    .filter((a) => a && a.type !== "현금" && a.type !== "적금·예금");
  let tdDiff = 0, tdBase = 0;
  const idxStats = {
    "S&P500": { diff: 0, base: 0, cnt: 0 },
    "나스닥": { diff: 0, base: 0, cnt: 0 },
    "다우":   { diff: 0, base: 0, cnt: 0 }
  };
  scopedForToday.forEach((a) => {
    const amt = Number(a.amount || 0);
    if (amt <= 0) return;
    const grp = getAssetIndexGroup(a);
    if (idxStats[grp]) idxStats[grp].cnt++;
    if (typeof a.dayChgPct === "number" && !isNaN(a.dayChgPct)) {
      const prevAmt = amt / (1 + a.dayChgPct / 100);
      const diff = amt - prevAmt;
      tdDiff += diff;
      tdBase += prevAmt;
      if (idxStats[grp]) {
        idxStats[grp].diff += diff;
        idxStats[grp].base += prevAmt;
      }
    }
  });
  const setDeltaMetric = (el, diff, base, cnt, emptyLbl) => {
    if (!el) return;
    if (base > 0) {
      const pct = (diff / base) * 100;
      const sgn = diff >= 0 ? "+" : "";
      el.textContent = `${sgn}${fmtManShort(diff)} (${sgn}${pct.toFixed(2)}%)`;
      el.className = `metric-val ${diff > 0 ? "up" : (diff < 0 ? "down" : "")}`;
    } else if (cnt > 0) {
      el.textContent = "시세 갱신 필요";
      el.className = "metric-val";
    } else {
      el.textContent = emptyLbl || "보유 없음";
      el.className = "metric-val";
    }
  };
  setDeltaMetric($("metric-return-pct"), tdDiff, tdBase, scopedForToday.length, "보유 종목 없음");
  setDeltaMetric($("metric-profit"), idxStats["S&P500"].diff, idxStats["S&P500"].base, idxStats["S&P500"].cnt, "보유 없음");
  setDeltaMetric($("metric-dividend"), idxStats["나스닥"].diff, idxStats["나스닥"].base, idxStats["나스닥"].cnt, "보유 없음");
  setDeltaMetric($("metric-dca"), idxStats["다우"].diff, idxStats["다우"].base, idxStats["다우"].cnt, "보유 없음");

  renderIndices();
  const hist = store.history.slice(-7);
  if (hist.length > 0) {
    const vals = hist.map((h) => Math.max(0, Number(h.value || 0)));
    const maxV = Math.max(1, ...vals);
    $("mini-bars").innerHTML = vals.map((v, i) => `<i class="${i === vals.length - 1 ? "hi" : ""}" style="height:${Math.max(18, Math.round((v / maxV) * 100))}%"></i>`).join("");
    $("chart-label").textContent = `순자산 변동 추이 (${store.history.length}일 기록) ›`;
  }

  const reBox = $("home-re-summary");
  if (reBox) {
    const mg = (store.realEstate && store.realEstate.mortgage) || {};
    const debtTxt = t.monthlyDebtService > 0 ? fmtKRW(t.monthlyDebtService) : "미입력";
    reBox.innerHTML = `<div class="home-re-top"><div><div style="font-size:0.72rem;font-weight:700;color:var(--text-muted);">부동산 순자산 (아파트 ${t.aptCount}채)</div><div class="home-re-val">${fmtMoney(t.reEquity)}</div></div><span class="section-count">LTV ${t.ltv.toFixed(1)}%</span></div>` +
      `<div class="home-re-grid">` +
      `<div><div class="home-re-lbl">보유 시세</div><div class="home-re-num">${fmtEok(t.reCurTotal)}</div></div>` +
      `<div><div class="home-re-lbl">주담대 잔액</div><div class="home-re-num" style="color:var(--danger);">${fmtEok(t.mortgageRemain)}</div></div>` +
      `<div><div class="home-re-lbl">월 원리금</div><div class="home-re-num">${debtTxt}</div></div>` +
      `</div>` +
      `<div class="home-re-actions">` +
      `<span style="font-size:0.69rem;color:var(--text-muted);font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">고정원금 ${fmtKRW(t.monthlyPrincipal)} + 이자 ${fmtKRW(t.latestInterest)}${mg.payDay ? ` · 매월 ${mg.payDay}일` : ""}</span>` +
      `<button class="btn-solid" style="padding:5px 10px;font-size:0.7rem;white-space:nowrap;flex-shrink:0;" onclick="openRepaymentModalFromHome()">+ 이자 입력</button>` +
      `</div>`;
  }
  const goalBase = ownerFilter === "ALL" ? basis.val : calcTotals("ALL").netWorth;
  const gp = Math.min(100, Math.max(0, Math.round((goalBase / (store.goalTarget || 1)) * 100)));
  $("goal-name-txt").textContent = `${store.goalName || "은퇴 자금 목표"} (${ownerFilter === "ALL" ? basis.pill : "부부 순자산"})`;
  $("goal-pct-txt").textContent = `${gp}%`;
  $("goal-fill").style.width = `${gp}%`;
  $("goal-sub-txt").textContent = `${fmtKRW(goalBase)} / ${fmtKRW(store.goalTarget)}`;
  renderHomeLimits();
}


// ==================== v19 주식 종목별 고유 카드 색상 팔레트 ====================
const STOCK_CARD_PALETTES = [
  { accent: "#059669", bg: "#ecfdf5", border: "#a7f3d0", accentDark: "#34d399", bgDark: "#0f2922", borderDark: "#1f5443" }, // 에메랄드
  { accent: "#2563eb", bg: "#eff6ff", border: "#bfdbfe", accentDark: "#60a5fa", bgDark: "#111f33", borderDark: "#24436b" }, // 블루
  { accent: "#7c3aed", bg: "#f5f3ff", border: "#ddd6fe", accentDark: "#a78bfa", bgDark: "#1f1833", borderDark: "#3f306b" }, // 바이올렛
  { accent: "#d97706", bg: "#fffbeb", border: "#fde68a", accentDark: "#fbbf24", bgDark: "#2b2111", borderDark: "#5c451f" }, // 앰버
  { accent: "#e11d48", bg: "#fff1f2", border: "#fecdd3", accentDark: "#fb7185", bgDark: "#2e151d", borderDark: "#63283b" }, // 로즈
  { accent: "#0891b2", bg: "#ecfeff", border: "#a5f3fc", accentDark: "#22d3ee", bgDark: "#0f272e", borderDark: "#1d5261" }, // 시안
  { accent: "#4f46e5", bg: "#eef2ff", border: "#c7d2fe", accentDark: "#818cf8", bgDark: "#171a36", borderDark: "#303870" }, // 인디고
  { accent: "#ea580c", bg: "#fff7ed", border: "#fed7aa", accentDark: "#fb923c", bgDark: "#2e1c11", borderDark: "#633b22" }, // 오렌지
  { accent: "#0d9488", bg: "#f0fdfa", border: "#99f6e4", accentDark: "#2dd4bf", bgDark: "#0f2927", borderDark: "#1e544f" }, // 틸
  { accent: "#db2777", bg: "#fdf2f8", border: "#fbcfe8", accentDark: "#f472b6", bgDark: "#2d1525", borderDark: "#61294d" }  // 핑크
];
const CASH_CARD_PALETTE = {
  accent: "#64748b", bg: "#f8fafc", border: "#cbd5e1", accentDark: "#94a3b8", bgDark: "#18222c", borderDark: "#334155"
};

function getStockCardStyle(name, ticker, type) {
  const rawKey = String(ticker || name || "").trim().toUpperCase();
  if (type === "현금" || rawKey.includes("현금") || rawKey.includes("예금")) {
    const p = CASH_CARD_PALETTE;
    return `--card-accent:${p.accent};--card-bg:${p.bg};--card-border:${p.border};--card-accent-dark:${p.accentDark};--card-bg-dark:${p.bgDark};--card-border-dark:${p.borderDark};`;
  }
  let hash = 0;
  for (let i = 0; i < rawKey.length; i++) {
    hash = ((hash << 5) - hash + rawKey.charCodeAt(i)) | 0;
  }
  const p = STOCK_CARD_PALETTES[Math.abs(hash) % STOCK_CARD_PALETTES.length];
  return `--card-accent:${p.accent};--card-bg:${p.bg};--card-border:${p.border};--card-accent-dark:${p.accentDark};--card-bg-dark:${p.bgDark};--card-border-dark:${p.borderDark};`;
}

// ==================== v28 정사각형 트리맵 히트맵 엔진 ====================
function computeSquarifiedTreemap(items, boxX, boxY, boxW, boxH) {
  const valid = items.filter((it) => Number(it.value || 0) > 0).sort((a, b) => b.value - a.value);
  const totalVal = valid.reduce((s, it) => s + Number(it.value || 0), 0);
  if (!valid.length || totalVal <= 0) return [];

  const totalArea = boxW * boxH;
  const nodes = valid.map((it) => ({ ...it, _area: (it.value / totalVal) * totalArea }));
  const placed = [];

  const worstRatio = (row, sideLen) => {
    if (!row.length || sideLen <= 0) return Infinity;
    let sum = 0, rMax = 0, rMin = Infinity;
    for (let i = 0; i < row.length; i++) {
      const a = row[i]._area;
      sum += a;
      if (a > rMax) rMax = a;
      if (a < rMin) rMin = a;
    }
    if (sum <= 0 || rMin <= 0) return Infinity;
    const s2 = sideLen * sideLen;
    return Math.max((s2 * rMax) / (sum * sum), (sum * sum) / (s2 * rMin));
  };

  let x = boxX, y = boxY, w = boxW, h = boxH;
  let idx = 0;
  let row = [];

  const layoutRow = (r) => {
    if (!r.length) return;
    const sum = r.reduce((s, it) => s + it._area, 0);
    if (w >= h) {
      const stripW = h > 0 ? Math.min(w, sum / h) : w;
      let curY = y;
      r.forEach((it, k) => {
        const rh = k === r.length - 1 ? Math.max(0, y + h - curY) : (stripW > 0 ? it._area / stripW : 0);
        placed.push({ ...it, x, y: curY, w: stripW, h: Math.max(0, Math.min(rh, y + h - curY)) });
        curY += rh;
      });
      x += stripW;
      w = Math.max(0, w - stripW);
    } else {
      const stripH = w > 0 ? Math.min(h, sum / w) : h;
      let curX = x;
      r.forEach((it, k) => {
        const rw = k === r.length - 1 ? Math.max(0, x + w - curX) : (stripH > 0 ? it._area / stripH : 0);
        placed.push({ ...it, x: curX, y, w: Math.max(0, Math.min(rw, x + w - curX)), h: stripH });
        curX += rw;
      });
      y += stripH;
      h = Math.max(0, h - stripH);
    }
  };

  while (idx < nodes.length) {
    const shortSide = Math.min(w, h);
    const next = nodes[idx];
    if (row.length === 0 || worstRatio([...row, next], shortSide) <= worstRatio(row, shortSide)) {
      row.push(next);
      idx++;
    } else {
      layoutRow(row);
      row = [];
    }
  }
  layoutRow(row);
  return placed;
}

function getHeatmapTileColor(chgPct, isNeutral) {
  if (isNeutral || chgPct === null || chgPct === undefined || isNaN(chgPct)) return "#64748b";
  const v = Number(chgPct);
  if (Math.abs(v) < 0.05) return "#64748b";
  if (v > 0) {
    if (v <= 2) return "#2563eb";
    if (v <= 5) return "#1d4ed8";
    if (v <= 10) return "#1e40af";
    return "#1e3a8a";
  }
  if (v >= -2) return "#cf4444";
  if (v >= -5) return "#dc2626";
  if (v >= -10) return "#b91c1c";
  return "#991b1b";
}

function buildTreemapItems(filteredAssets) {
  // 자산 히트맵은 주식/ETF만 표시 (적금·예금·현금·코인 제외)
  const stockOnly = (filteredAssets || []).filter(isStockForHeatmap);
  const totalAmt = stockOnly.reduce((s, a) => s + Number(a.amount || 0), 0);

  if (treemapGroup === "index") {
    const map = {};
    stockOnly.forEach((a) => {
      const grp = getAssetIndexGroup(a);
      const label = grp === "기타" ? "기타 주식" : grp;
      const k = "idx_" + grp;
      if (!map[k]) map[k] = { key: k, name: label, ticker: grp, type: "지수", amount: 0, principal: 0, dayWeightedSum: 0, dayWeightAmt: 0, rows: [] };
      const g = map[k];
      const amt = Number(a.amount || 0);
      const pct = Number(a.pnlPct || 0);
      const princ = pct === -100 ? amt : amt / (1 + pct / 100);
      g.amount += amt;
      g.principal += princ;
      if (typeof a.dayChgPct === "number" && !isNaN(a.dayChgPct)) {
        g.dayWeightedSum += a.dayChgPct * amt;
        g.dayWeightAmt += amt;
      }
      g.rows.push(a);
    });
    return Object.values(map).map((g) => ({
      key: g.key,
      name: g.name,
      ticker: g.rows.length + "종목",
      type: g.type,
      value: g.amount,
      amount: g.amount,
      weight: totalAmt > 0 ? (g.amount / totalAmt) * 100 : 0,
      pnlPct: g.principal > 0 ? ((g.amount - g.principal) / g.principal) * 100 : 0,
      dayChgPct: g.dayWeightAmt > 0 ? (g.dayWeightedSum / g.dayWeightAmt) : null,
      rows: g.rows
    }));
  }

  if (treemapGroup === "row") {
    return stockOnly.map((a) => {
      const amt = Number(a.amount || 0);
      const dayVal = typeof a.dayChgPct === "number" && !isNaN(a.dayChgPct) ? a.dayChgPct : null;
      return {
        key: "r_" + a.id,
        name: a.name,
        ticker: a.ticker || "",
        type: a.type || "",
        value: amt,
        amount: amt,
        weight: totalAmt > 0 ? (amt / totalAmt) * 100 : 0,
        pnlPct: Number(a.pnlPct || 0),
        dayChgPct: dayVal,
        rows: [a]
      };
    });
  }

  // 종목별 합산 (동일 티커 또는 동일 종목명 통합)
  const map = {};
  stockOnly.forEach((a) => {
    const k = a.ticker ? "tk_" + tickerBaseSym(a.ticker) : "nm_" + String(a.name || "").trim().toLowerCase();
    if (!map[k]) map[k] = { key: k, name: a.name, ticker: a.ticker || "", type: a.type || "", amount: 0, principal: 0, dayWeightedSum: 0, dayWeightAmt: 0, rows: [] };
    const g = map[k];
    const amt = Number(a.amount || 0);
    const pct = Number(a.pnlPct || 0);
    const princ = pct === -100 ? amt : amt / (1 + pct / 100);
    g.amount += amt;
    g.principal += princ;
    if (typeof a.dayChgPct === "number" && !isNaN(a.dayChgPct)) {
      g.dayWeightedSum += a.dayChgPct * amt;
      g.dayWeightAmt += amt;
    }
    g.rows.push(a);
  });
  return Object.values(map).map((g) => ({
    key: g.key,
    name: g.name,
    ticker: g.ticker,
    type: g.type,
    value: g.amount,
    amount: g.amount,
    weight: totalAmt > 0 ? (g.amount / totalAmt) * 100 : 0,
    pnlPct: g.principal > 0 ? ((g.amount - g.principal) / g.principal) * 100 : 0,
    dayChgPct: g.dayWeightAmt > 0 ? (g.dayWeightedSum / g.dayWeightAmt) : null,
    rows: g.rows
  }));
}

window.setTreemapMetric = (m) => { treemapMetric = m; renderHeatmapPage(); };
window.setTreemapGroup = (g) => { treemapGroup = g; selectedTmKey = ""; renderHeatmapPage(); };
window.selectTreemapTile = (k) => { selectedTmKey = k; renderHeatmapPage(); };

function renderAssetsTreemap(container, filteredAssets, totalAmt) {
  const items = buildTreemapItems(filteredAssets);
  const placed = computeSquarifiedTreemap(items, 0, 0, 100, 100);
  if (!placed.length) {
    container.className = "";
    container.innerHTML = `<div class="empty-box">표시할 주식·ETF 종목이 없습니다. (적금·현금·코인 제외)</div>`;
    return;
  }
  if (!selectedTmKey || !placed.some((p) => p.key === selectedTmKey)) {
    selectedTmKey = placed[0].key;
  }
  const hasAnyDay = placed.some((p) => p.dayChgPct !== null && p.dayChgPct !== undefined);
  const showDay = treemapMetric === "day";

  const tilesHtml = placed.map((t) => {
    const isCash = t.type === "현금" || t.type === "적금·예금";
    const chg = showDay ? t.dayChgPct : t.pnlPct;
    const isNeutral = showDay ? (chg === null) : (isCash && Math.abs(chg || 0) < 0.05);
    const bg = getHeatmapTileColor(chg, isNeutral);
    const isSel = t.key === selectedTmKey;
    const chgTxt = (chg === null || chg === undefined || isNaN(chg))
      ? "미조회"
      : `${chg > 0 ? "+" : ""}${chg.toFixed(1)}%`;
    const wtTxt = t.weight >= 10 ? `${t.weight.toFixed(1)}%` : `${t.weight.toFixed(1)}%`;
    const safeKey = String(t.key).replace(/'/g, "\\'");
    const w = t.w, h = t.h;
    const shortName = t.name.replace(/^TIGER\s+/i, "T.").replace(/^KODEX\s+/i, "K.").replace(/^ACE\s+/i, "A.");
    let innerHtml = "";
    if (w >= 27 && h >= 22) {
      const nSize = w >= 42 && h >= 36 ? "0.84rem" : "0.72rem";
      const pSize = w >= 42 && h >= 36 ? "0.96rem" : "0.8rem";
      const cSize = w >= 42 && h >= 36 ? "0.72rem" : "0.64rem";
      const accTag = t.rows.length > 1 ? ` · ${t.rows.length}계좌` : "";
      innerHtml =
        `<div class="tm-t-name" style="font-size:${nSize};">${t.name}</div>` +
        `<div class="tm-t-pct" style="font-size:${pSize};">${wtTxt}</div>` +
        `<div class="tm-t-chg" style="font-size:${cSize};">${chgTxt}</div>` +
        (w >= 34 && h >= 31 ? `<div class="tm-t-amt">${fmtManShort(t.amount)}${accTag}</div>` : "");
    } else if (w >= 17 && h >= 14) {
      innerHtml =
        `<div class="tm-t-name" style="font-size:0.64rem;white-space:nowrap;">${shortName}</div>` +
        `<div class="tm-t-pct" style="font-size:0.68rem;">${wtTxt}</div>` +
        `<div class="tm-t-chg" style="font-size:0.56rem;">${chgTxt}</div>`;
    } else if (w >= 11 && h >= 10) {
      innerHtml =
        `<div class="tm-t-pct" style="font-size:0.6rem;margin-top:0;">${t.weight.toFixed(0)}%</div>` +
        `<div class="tm-t-chg" style="font-size:0.5rem;padding:0 3px;">${chg === null ? "-" : (chg > 0 ? "+" : "") + chg.toFixed(0) + "%"}</div>`;
    }
    return `<div class="tm-tile ${isSel ? "selected" : ""} ${w < 28 ? "narrow" : ""}" style="left:${t.x.toFixed(3)}%;top:${t.y.toFixed(3)}%;width:${t.w.toFixed(3)}%;height:${t.h.toFixed(3)}%;" onclick="selectTreemapTile('${safeKey}')" title="${t.name} ${wtTxt} (${chgTxt})">` +
      `<div class="tm-tile-in" style="background:${bg};">${innerHtml}</div></div>`;
  }).join("");

  const sel = placed.find((p) => p.key === selectedTmKey) || placed[0];
  const selChg = showDay ? sel.dayChgPct : sel.pnlPct;
  const selPnlCls = sel.pnlPct > 0 ? "up" : (sel.pnlPct < 0 ? "down" : "");
  const selDayCls = sel.dayChgPct === null ? "" : (sel.dayChgPct > 0 ? "up" : (sel.dayChgPct < 0 ? "down" : ""));
  const selDayTxt = sel.dayChgPct === null ? "시세↻ 필요" : `${sel.dayChgPct > 0 ? "+" : ""}${sel.dayChgPct.toFixed(2)}%`;

  const subRowsHtml = sel.rows.map((a) => {
    const o = getItemOwner(a);
    return `<div class="tm-sub-row">` +
      `<div class="tm-sub-info">${getOwnerBadgeHtml(o)}<span class="acc-badge">${a.account.replace(/^와이프 · /, "")}</span>${treemapGroup === "index" ? `<b>${a.name}</b> · ` : ""}${fmtMoney(a.amount)} (${a.pnlPct >= 0 ? "+" : ""}${Number(a.pnlPct || 0).toFixed(1)}%)</div>` +
      `<span class="row-btns"><button class="btn-edit" onclick="editAsset('${a.id}')">수정</button><button class="btn-del" onclick="deleteAsset('${a.id}')">삭제</button></span>` +
      `</div>`;
  }).join("");

  const tinyItems = placed.filter((p) => p.w < 17 || p.h < 14);
  const tinyHtml = tinyItems.length
    ? `<div class="tm-tiny-list">${tinyItems.map((t) => {
        const chg = showDay ? t.dayChgPct : t.pnlPct;
        const bg = getHeatmapTileColor(chg, showDay ? chg === null : (t.type === "현금" && Math.abs(chg || 0) < 0.05));
        const safeKey = String(t.key).replace(/'/g, "\\'");
        return `<button type="button" class="tm-tiny-chip ${t.key === selectedTmKey ? "active" : ""}" onclick="selectTreemapTile('${safeKey}')"><i class="tm-tiny-dot" style="background:${bg};"></i>${t.name} ${t.weight.toFixed(1)}%</button>`;
      }).join("")}</div>`
    : "";

  const dayHintHtml = (showDay && !hasAnyDay)
    ? `<div class="tm-day-hint">일간 등락률 데이터가 아직 없습니다. 상단 [시세↻]를 누르면 전일 대비 시세 변동이 반영됩니다. (Code.gs v28 재배포 권장)</div>`
    : "";

  container.className = "asset-treemap-wrap";
  container.innerHTML =
    `<div class="hm-sec-head"><span class="hm-sec-title">주식 지수별 히트맵</span><span class="hm-sec-sub">주식·ETF 전용 (${placed.reduce((s, p) => s + p.rows.length, 0)}건)</span></div>` +
    `<div class="tm-toolbar">` +
    `<div class="tm-seg">` +
    `<button type="button" class="tm-seg-btn ${treemapMetric === "pnl" ? "active" : ""}" onclick="setTreemapMetric('pnl')">수익률</button>` +
    `<button type="button" class="tm-seg-btn ${treemapMetric === "day" ? "active" : ""}" onclick="setTreemapMetric('day')">일간등락</button>` +
    `</div>` +
    `<div class="tm-seg">` +
    `<button type="button" class="tm-seg-btn ${treemapGroup === "index" ? "active" : ""}" onclick="setTreemapGroup('index')">지수별</button>` +
    `<button type="button" class="tm-seg-btn ${treemapGroup === "stock" ? "active" : ""}" onclick="setTreemapGroup('stock')">종목별</button>` +
    `<button type="button" class="tm-seg-btn ${treemapGroup === "row" ? "active" : ""}" onclick="setTreemapGroup('row')">계좌별</button>` +
    `</div>` +
    `</div>` +
    `<div class="tm-square-card">` +
    `<div class="tm-square compact-hm"><div class="tm-canvas">${tilesHtml}</div></div>` +
    `<div class="tm-legend"><span>-10%↓</span><div class="tm-legend-bar">` +
    `<i style="background:#991b1b"></i><i style="background:#b91c1c"></i><i style="background:#dc2626"></i><i style="background:#cf4444"></i>` +
    `<i style="background:#64748b"></i>` +
    `<i style="background:#2563eb"></i><i style="background:#1d4ed8"></i><i style="background:#1e40af"></i><i style="background:#1e3a8a"></i>` +
    `</div><span>+10%↑</span></div>` +
    `${dayHintHtml}` +
    `</div>` +
    `${tinyHtml}` +
    `<div class="tm-detail">` +
    `<div class="tm-detail-top"><div class="tm-detail-name">${sel.name}${sel.ticker ? ` <span style="font-size:0.7rem;color:var(--text-muted);font-weight:700;">${sel.ticker}</span>` : ""}</div><div class="tm-detail-weight">비중 ${sel.weight.toFixed(1)}%</div></div>` +
    `<div class="tm-detail-metrics">` +
    `<div><div class="tm-detail-lbl">평가 금액</div><div class="tm-detail-val">${fmtEok(sel.amount)}</div></div>` +
    `<div><div class="tm-detail-lbl">수익률</div><div class="tm-detail-val ${selPnlCls}">${sel.pnlPct >= 0 ? "+" : ""}${sel.pnlPct.toFixed(1)}%</div></div>` +
    `<div><div class="tm-detail-lbl">일간 등락</div><div class="tm-detail-val ${selDayCls}">${selDayTxt}</div></div>` +
    `</div>` +
    `${subRowsHtml}` +
    `</div>`;
}

function renderAssets() {
  renderTypeTabs("asset-type-tabs", assetFilterType, (t) => { assetFilterType = t; assetFilterAccount = "ALL"; renderAssets(); });
  renderAccountTabs("asset-account-tabs", assetFilterAccount, assetFilterType, (acc) => { assetFilterAccount = acc; renderAssets(); });

  // 부부 & 계좌유형별 통합/구분 요약 박스
  const sumBox = $("asset-couple-summary");
  if (sumBox) {
    const meFin = calcTotals("나").finAsset;
    const wifeFin = calcTotals("와이프").finAsset;
    const byType = {};
    ACCOUNT_TAX_TYPES.forEach((t) => { byType[t] = 0; });
    (store.assets || []).forEach((a) => {
      if (ownerFilter !== "ALL" && getItemOwner(a) !== ownerFilter) return;
      const tt = getAccountTaxType(a.account);
      byType[tt] = (byType[tt] || 0) + Number(a.amount || 0);
    });
    const personGrid = ownerFilter === "ALL"
      ? `<div class="csum-top-grid"><div class="csum-person me"><div style="font-size:0.66rem;color:var(--text-muted);font-weight:700;">${getOwnerBadgeHtml("나")}본인 금융자산</div><div class="csum-p-val">${fmtEok(meFin)}</div></div><div class="csum-person wife"><div style="font-size:0.66rem;color:var(--text-muted);font-weight:700;">${getOwnerBadgeHtml("와이프")}배우자 금융자산</div><div class="csum-p-val">${fmtEok(wifeFin)}</div></div></div>`
      : "";
    sumBox.innerHTML = `<div class="couple-sum-box">${personGrid}<div class="csum-type-row">${ACCOUNT_TAX_TYPES.map((t) => `<div class="csum-type-cell"><span>${getShortTypeLabel(t)}</span><b>${fmtEok(byType[t] || 0)}</b></div>`).join("")}</div></div>`;
  }

  const q = ($("asset-search").value || "").trim().toLowerCase(), sortBy = $("asset-sort").value || "amount";
  let f = (store.assets || []).filter((a) => {
    const m = getAccountMeta(a.account);
    if (ownerFilter !== "ALL" && m.owner !== ownerFilter) return false;
    if (assetFilterType !== "ALL" && m.taxType !== assetFilterType) return false;
    if (assetFilterAccount !== "ALL" && a.account !== assetFilterAccount) return false;
    return true;
  });
  if (q) f = f.filter((a) => a.name.toLowerCase().includes(q) || a.account.toLowerCase().includes(q) || (a.ticker || "").toLowerCase().includes(q));
  if (sortBy === "amount") f.sort((a, b) => b.amount - a.amount); else if (sortBy === "pnl") f.sort((a, b) => b.pnlPct - a.pnlPct); else f.sort((a, b) => a.account.localeCompare(b.account));
  const fs = f.reduce((s, a) => s + Number(a.amount || 0), 0);
  const scopeLbl = ownerFilter === "ALL" ? "부부" : ownerFilter;
  $("asset-filter-title").textContent = assetFilterAccount !== "ALL" ? assetFilterAccount : `${scopeLbl} · ${assetFilterType === "ALL" ? "전체 계좌" : getShortTypeLabel(assetFilterType)}`;
  $("asset-filter-sub").textContent = `평가 합계 ${fmtMoney(fs)} · ${f.length}건`;
  // 지수별 비중 (S&P500 · 나스닥 · 다우 · 적금·예금 · 기타 5분류)
  const idxMap = { "S&P500": 0, "나스닥": 0, "다우": 0, "적금·예금": 0, "기타": 0 };
  f.forEach((a) => {
    const g = getAssetIndexGroup(a);
    idxMap[g] = (idxMap[g] || 0) + Number(a.amount || 0);
  });
  const activeIdxEntries = INDEX_ALLOC_ORDER.map((k) => [k, idxMap[k] || 0]).filter(([, v]) => v > 0);
  $("asset-alloc-box").innerHTML =
    `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:2px;"><span style="font-size:0.74rem;font-weight:800;color:var(--text-muted);">지수별 비중 (3대 지수 · 적금 · 기타)</span><button type="button" class="section-link" style="font-size:0.72rem;padding:0;" onclick="openReturnsCompareModal()">수익률 비교 ›</button></div>` +
    `<div class="alloc-bar">${activeIdxEntries.map(([k, v]) => `<div style="width:${fs ? (v / fs) * 100 : 0}%;background:${INDEX_ALLOC_COLORS[k] || "#64748b"};"></div>`).join("")}</div>` +
    `<div class="alloc-legend">${activeIdxEntries.map(([k, v]) => `<span><i class="alloc-dot" style="background:${INDEX_ALLOC_COLORS[k] || "#64748b"}"></i>${k} ${fs ? Math.round((v / fs) * 100) : 0}%</span>`).join("") || "데이터 없음"}</div>`;



  const w = $("asset-list");
  if (!f.length) { w.className = ""; w.innerHTML = `<div class="empty-box">조건에 맞는 종목이 없습니다.</div>`; return; }

  const nc = {}; store.assets.forEach((a) => { nc[a.name] = (nc[a.name] || 0) + 1; });
  w.className = "";
  w.innerHTML = f.map((a) => {
    const o = getItemOwner(a);
    const idxGrp = getAssetIndexGroup(a);
    const idxCol = INDEX_ALLOC_COLORS[idxGrp] || "#64748b";
    const avatarTxt = a.ticker
      ? a.ticker.replace(/\.(KS|KQ)$/i, "").replace(/^KRW-/i, "").slice(0, 4)
      : a.name.replace(/\s+/g, "").slice(0, 2);
    const dayBadge = (typeof a.dayChgPct === "number" && !isNaN(a.dayChgPct))
      ? ` · 오늘 ${a.dayChgPct > 0 ? "+" : ""}${a.dayChgPct.toFixed(1)}%`
      : "";
    return `<div class="dca-card stock-themed" style="${getStockCardStyle(a.name, a.ticker, a.type)}">` +
      `<div class="dca-top"><div class="asset-card-head">` +
      `<div class="asset-avatar">${avatarTxt}</div>` +
      `<div class="card-title-wrap">` +
      `<div class="dca-name single-line">${a.name}</div>` +
      `<div class="dca-sub"><span class="idx-chip-tag" style="background:${idxCol};">${idxGrp}</span>${getOwnerBadgeHtml(o)}<span class="acc-badge">${a.account.replace(/^와이프 · /, "")}</span>${nc[a.name] > 1 ? ` · ${nc[a.name]}계좌` : ""}</div>` +
      `</div></div></div>` +
      `<div class="asset-val-row"><div class="asset-amount">${fmtMoney(a.amount)}</div><div class="pnl-pill ${a.pnlPct >= 0 ? "up" : "down"}">${a.pnlPct >= 0 ? "+" : ""}${Number(a.pnlPct).toFixed(1)}%</div></div>` +
      `<div class="dca-foot"><span class="foot-meta">${a.qty > 0 ? `${a.qty}주 · 평단 ${fmtKRW(a.avg)}` : (a.ticker || a.account)}${dayBadge}</span><span class="row-btns"><button class="btn-edit" onclick="editAsset('${a.id}')">수정</button><button class="btn-del" onclick="deleteAsset('${a.id}')">삭제</button></span></div>` +
      `</div>`;
  }).join("");
}

function renderHeatmapPage() {
  renderTypeTabs("heatmap-type-tabs", heatmapFilterType, (t) => { heatmapFilterType = t; heatmapFilterAccount = "ALL"; renderHeatmapPage(); });
  renderAccountTabs("heatmap-account-tabs", heatmapFilterAccount, heatmapFilterType, (acc) => { heatmapFilterAccount = acc; renderHeatmapPage(); });
  const box = $("heatmap-page-box");
  if (!box) return;
  const f = (store.assets || []).filter((a) => {
    const m = getAccountMeta(a.account);
    if (ownerFilter !== "ALL" && m.owner !== ownerFilter) return false;
    if (heatmapFilterType !== "ALL" && m.taxType !== heatmapFilterType) return false;
    if (heatmapFilterAccount !== "ALL" && a.account !== heatmapFilterAccount) return false;
    return true;
  });
  const fs = f.reduce((s, a) => s + Number(a.amount || 0), 0);
  renderAssetsTreemap(box, f, fs);
}

$("asset-search").oninput=renderAssets; $("asset-sort").onchange=renderAssets;
["asset-qty","asset-avg","asset-cur"].forEach(id=>{$(id).oninput=()=>{const q=Number($("asset-qty").value||0),av=Number($("asset-avg").value||0),cu=Number($("asset-cur").value||0);if(q>0&&cu>0)$("asset-amount").value=Math.round(q*cu);if(av>0&&cu>0)$("asset-pnl").value=(((cu-av)/av)*100).toFixed(1);};});
window.editAsset=(id)=>{const a=store.assets.find(x=>x.id===id);if(!a)return;populateAccountSelects();$("asset-modal-title").textContent="보유 종목 수정";$("asset-edit-id").value=a.id;$("asset-account").value=a.account;$("asset-ticker").value=a.ticker||"";$("asset-name").value=a.name;$("asset-type").value=a.type;$("asset-qty").value=a.qty||"";$("asset-avg").value=a.avg||"";$("asset-cur").value=a.cur||"";$("asset-amount").value=a.amount;$("asset-pnl").value=a.pnlPct;updateAssetTickerStatus();$("ticker-results").classList.add("hidden");$("asset-modal").classList.remove("hidden");};
window.deleteAsset=(id)=>{if(confirm("자산과 연결된 배당·자동적립 항목을 함께 삭제하시겠습니까?")){store.assets=store.assets.filter(a=>a.id!==id);store.dividends=store.dividends.filter(v=>v.assetId!==id);store.dca=store.dca.filter(d=>d.assetId!==id);store.excludedDivAssetIds=(store.excludedDivAssetIds||[]).filter(x=>x!==id);store.excludedDcaAssetIds=(store.excludedDcaAssetIds||[]).filter(x=>x!==id);saveStore();}};

function populateDcaStockList(selectedAssetId) {
  const sel = $("dca-asset-pick");
  const chips = $("dca-stock-chips");
  const curAcc = ($("dca-account") && $("dca-account").value) || "";
  const assets = (store.assets || []).filter((a) => a && a.type !== "현금" && a.type !== "적금·예금");

  const mine = assets.filter((a) => a.account === curAcc);
  const others = assets.filter((a) => a.account !== curAcc);

  if (sel) {
    let opts = `<option value="">— 보유 종목 선택 또는 아래 직접 입력 —</option>`;
    if (mine.length) {
      opts += `<optgroup label="내 계좌 보유 종목 (${curAcc})">` +
        mine.map((a) => `<option value="${a.id}">${a.name}${a.ticker ? ` (${a.ticker})` : ""}</option>`).join("") +
        `</optgroup>`;
    }
    if (others.length) {
      opts += `<optgroup label="다른 계좌 보유 종목 (선택 시 계좌 자동 전환)">` +
        others.map((a) => `<option value="${a.id}">[${getItemOwner(a)}·${a.account.replace(/^와이프 · /, "")}] ${a.name}</option>`).join("") +
        `</optgroup>`;
    }
    sel.innerHTML = opts;
    sel.value = selectedAssetId && assets.some((a) => a.id === selectedAssetId) ? selectedAssetId : "";
    sel.onchange = () => {
      const picked = assets.find((a) => a.id === sel.value);
      if (!picked) { $("dca-asset-id").value = ""; $("dca-ticker").value = ""; return; }
      $("dca-account").value = picked.account;
      $("dca-stock").value = picked.name;
      $("dca-asset-id").value = picked.id;
      $("dca-ticker").value = picked.ticker || "";
      populateDcaStockList(picked.id);
    };
  }

  if (chips) {
    const ordered = [...mine, ...others.slice(0, 6)].slice(0, 8);
    if (!ordered.length) {
      chips.innerHTML = "";
    } else {
      chips.innerHTML = ordered.map((a) => {
        const isMine = a.account === curAcc;
        const isAct = a.id === selectedAssetId;
        const tag = isMine ? "" : `${a.account.replace(/^와이프 · /, "")} · `;
        return `<button type="button" class="dca-chip ${isAct ? "active" : ""}" data-dca-aid="${a.id}">${tag}${a.name}</button>`;
      }).join("");
      chips.querySelectorAll("[data-dca-aid]").forEach((btn) => {
        btn.onclick = () => {
          const picked = assets.find((a) => a.id === btn.dataset.dcaAid);
          if (!picked) return;
          $("dca-account").value = picked.account;
          $("dca-stock").value = picked.name;
          $("dca-asset-id").value = picked.id;
          $("dca-ticker").value = picked.ticker || "";
          populateDcaStockList(picked.id);
        };
      });
    }
  }
}

function formatTimeKo(hhmm) {
  const m = String(hhmm || "08:00").match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return "오전 08:00";
  let h = Number(m[1]), min = m[2];
  const ampm = h < 12 ? "오전" : "오후";
  const h12 = h === 0 ? 12 : (h > 12 ? h - 12 : h);
  return `${ampm} ${String(h12).padStart(2, "0")}:${min}`;
}

function buildDcaScheduleText(freq, timeStr, weekday, monthday) {
  const tKo = formatTimeKo(timeStr);
  if (freq === "daily_365") return `매일 (365일) ${tKo}`;
  if (freq === "weekly") return `매주 ${weekday || "월"}요일 ${tKo}`;
  if (freq === "monthly") return `매월 ${Math.max(1, Math.min(28, Number(monthday || 25)))}일 ${tKo}`;
  return `매일 (평일) ${tKo}`;
}

function updateDcaScheduleSubUi() {
  const freq = ($("dca-freq") && $("dca-freq").value) || "daily_weekday";
  const timeVal = ($("dca-time") && $("dca-time").value) || "08:00";
  const wrap = $("dca-sub-day-wrap");
  const wSel = $("dca-weekday");
  const mInp = $("dca-monthday");
  const lbl = $("dca-sub-day-label");
  if (wrap && wSel && mInp) {
    if (freq === "weekly") {
      wrap.classList.remove("hidden");
      wSel.classList.remove("hidden");
      mInp.classList.add("hidden");
      if (lbl) lbl.textContent = "적립 요일";
    } else if (freq === "monthly") {
      wrap.classList.remove("hidden");
      wSel.classList.add("hidden");
      mInp.classList.remove("hidden");
      if (lbl) lbl.textContent = "매월 적립일 (1~28일)";
    } else {
      wrap.classList.add("hidden");
      wSel.classList.add("hidden");
      mInp.classList.add("hidden");
    }
  }
  const hiddenSched = $("dca-schedule");
  if (hiddenSched) {
    hiddenSched.value = buildDcaScheduleText(
      freq,
      timeVal,
      wSel ? wSel.value : "월",
      mInp ? mInp.value : 25
    );
  }
  document.querySelectorAll("#dca-time-chips .dca-tchip").forEach((b) => {
    b.classList.toggle("active", b.dataset.time === timeVal);
  });
}

function parseDcaScheduleToForm(d) {
  let freq = (d && d.freq) || "";
  let timeStr = (d && d.time) || "";
  let weekday = (d && d.weekday) || "월";
  let monthday = (d && d.monthday) || 25;
  const s = String((d && d.schedule) || "");
  if (!freq) {
    if (s.includes("365")) freq = "daily_365";
    else if (s.includes("매주") || s.includes("주 ")) freq = "weekly";
    else if (s.includes("매월") || s.includes("월 ")) freq = "monthly";
    else freq = "daily_weekday";
  }
  if (!timeStr) {
    const m1 = s.match(/(오전|오후|밤|새벽)?\s*(\d{1,2})\s*(?:시|:)\s*(\d{1,2})?/);
    if (m1) {
      let h = Number(m1[2]);
      const min = m1[3] ? Number(m1[3]) : 0;
      const mer = m1[1] || "";
      if ((mer === "오후" || mer === "밤") && h < 12) h += 12;
      if ((mer === "오전" || mer === "새벽") && h === 12) h = 0;
      timeStr = `${String(Math.min(23, Math.max(0, h))).padStart(2, "0")}:${String(Math.min(59, Math.max(0, min))).padStart(2, "0")}`;
    } else {
      timeStr = "08:00";
    }
  }
  const wm = s.match(/(월|화|수|목|금|토|일)요일/);
  if (wm) weekday = wm[1];
  const dm = s.match(/(\d{1,2})일/);
  if (dm && freq === "monthly") monthday = Number(dm[1]);

  if ($("dca-freq")) $("dca-freq").value = freq;
  if ($("dca-time")) $("dca-time").value = timeStr;
  if ($("dca-weekday")) $("dca-weekday").value = weekday;
  if ($("dca-monthday")) $("dca-monthday").value = monthday;
  updateDcaScheduleSubUi();
}

function bindDcaScheduleControls() {
  ["dca-freq", "dca-time", "dca-weekday", "dca-monthday"].forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.onchange = updateDcaScheduleSubUi;
    el.oninput = updateDcaScheduleSubUi;
  });
  document.querySelectorAll("#dca-time-chips .dca-tchip").forEach((btn) => {
    btn.onclick = () => {
      if ($("dca-time")) $("dca-time").value = btn.dataset.time;
      updateDcaScheduleSubUi();
    };
  });
}

function updateDcaModeLabels() {
  const isShares = $("dca-mode").value === "shares";
  $("dca-daily-label").textContent = isShares ? "1회 적립 수량 (주)" : "1회 적립금 (원)";
  $("dca-total-label").textContent = isShares ? "현재 누적 수량 (주)" : "현재 누적액 (원)";
  $("dca-daily").placeholder = isShares ? "예: 1 또는 0.5" : "예: 50000";
  $("dca-total").placeholder = isShares ? "예: 12.5" : "예: 500000";
}
function renderDca() {
  renderTypeTabs("dca-type-tabs", dcaFilterType, (t) => { dcaFilterType = t; dcaFilterAccount = "ALL"; renderDca(); });
  renderAccountTabs("dca-account-tabs", dcaFilterAccount, dcaFilterType, (a) => { dcaFilterAccount = a; renderDca(); });
  const f = (store.dca || []).filter((d) => {
    const m = getAccountMeta(d.account);
    if (ownerFilter !== "ALL" && m.owner !== ownerFilter) return false;
    if (dcaFilterType !== "ALL" && m.taxType !== dcaFilterType) return false;
    if (dcaFilterAccount !== "ALL" && d.account !== dcaFilterAccount) return false;
    return true;
  });
  const amtSum = f.filter((d) => d.active && (d.mode || "amount") === "amount").reduce((s, d) => s + Number(d.daily || 0), 0);
  const shrSum = f.filter((d) => d.active && d.mode === "shares").reduce((s, d) => s + Number(d.daily || 0), 0);
  $("dca-list-title").textContent = dcaFilterAccount === "ALL" ? "전체 계좌 자동 적립" : `${dcaFilterAccount} 자동 적립`;
  $("dca-count").textContent = `${f.length}개`;
  $("dca-summary-sub").textContent = `활성 정액 ${fmtKRW(amtSum)}${shrSum > 0 ? ` · 정주 ${Number(shrSum.toFixed(4))}주` : ""}`;
  const l = $("dca-list");
  renderExcludedDcaBox();
  if (!f.length) { l.innerHTML = `<div class="empty-box">등록된 적립 내역이 없습니다.</div>`; return; }
  l.innerHTML = f.map((d) => {
    const isShares = d.mode === "shares";
    const title = d.stock || d.name || "종목 미지정";
    const dailyVal = Number(d.daily || 0);
    const isUnset = dailyVal <= 0;
    const target = isUnset ? 0 : Math.max(0.0001, dailyVal * 30 * (Number(d.months || 12)));
    const p = isUnset ? 0 : Math.min(100, Math.round((Number(d.total || 0) / target) * 100));
    const totalTxt = isShares ? `${Number(Number(d.total || 0).toFixed(4))}주` : fmtKRW(d.total);
    const dailyTxt = isUnset ? "미설정" : (isShares ? `${Number(dailyVal.toFixed(4))}주` : fmtKRW(dailyVal));
    const modeBadge = isShares ? `<span class="acc-badge" style="background:#fef3c7;color:#92400e;">일정 주</span>` : `<span class="acc-badge">일정 금액</span>`;
    const linkBadge = `<span class="div-link-badge ${d.assetId ? "linked" : "manual"}">${d.assetId ? "연동" : "수동"}</span>`;
    const linkedA = (d.assetId ? (store.assets || []).find((a) => a.id === d.assetId) : null) || (store.assets || []).find((a) => a.account === d.account && a.name === title) || (store.assets || []).find((a) => a.name === title);
    const dcaStyle = getStockCardStyle(title, linkedA ? linkedA.ticker : "", linkedA ? linkedA.type : "");
    const footLbl = isUnset ? "적립금 미설정 · [수정] 눌러 설정" : `달성률 ${p}% · 상세 ▾`;
    return `<div class="dca-card stock-themed ${d.active ? '' : 'paused'}" id="card-${d.id}" style="${dcaStyle}">` +
      `<div class="dca-top"><div class="card-title-wrap"><div class="dca-name single-line"><span class="stock-color-dot"></span>${title}</div>` +
      `<div class="dca-sub">${getOwnerBadgeHtml(getItemOwner(d))}<span class="acc-badge">${d.account.replace(/^와이프 · /, "")}</span>${linkBadge}${modeBadge}${d.schedule}</div></div>` +
      `<label class="toggle-switch"><input type="checkbox" ${d.active ? 'checked' : ''} onchange="toggleDca('${d.id}',this.checked)"/><span class="toggle-slider"></span></label></div>` +
      `<div class="dca-metrics"><div><div class="dca-m-label">누적</div><div class="dca-m-val">${totalTxt}</div></div>` +
      `<div><div class="dca-m-label">1회 적립</div><div class="dca-m-val">${dailyTxt}</div></div>` +
      `<div><div class="dca-m-label">기간</div><div class="dca-m-val">${d.months}개월</div></div></div>` +
      `<div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>` +
      `<div class="dca-foot"><span class="foot-toggle" onclick="${isUnset ? `editDca('${d.id}')` : `document.getElementById('card-${d.id}').classList.toggle('open')`}">${footLbl}</span>` +
      `<span class="row-btns"><button class="btn-edit" onclick="editDca('${d.id}')">수정</button><button class="btn-del" onclick="deleteDca('${d.id}')">삭제</button></span></div>` +
      `<div class="dca-detail">• 방식: <b>${isShares ? "일정 주 (수량)" : "일정 금액 (원)"}</b> · 목표(${d.months}개월): ${isUnset ? "미설정" : (isShares ? `${Number(target.toFixed(2))}주` : fmtKRW(Math.round(target)))}</div></div>`;
  }).join("");
}

function renderExcludedDcaBox() {
  const box = $("dca-excluded-box");
  if (!box) return;
  const exIds = Array.isArray(store.excludedDcaAssetIds) ? store.excludedDcaAssetIds : [];
  const exAssets = exIds.map((id) => (store.assets || []).find((a) => a.id === id)).filter((a) => a && isAssetDcaEligible(a));
  if (!exAssets.length) { box.innerHTML = ""; return; }
  box.innerHTML = `<div class="div-excluded-box">` +
    `<div class="div-ex-head"><span>자동 적립에서 제외된 보유 종목 (${exAssets.length}건)</span>` +
    `<button type="button" class="btn-restore" onclick="restoreAllExcludedDcas()">전체 복원</button></div>` +
    exAssets.map((a) => `<div class="div-ex-item"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${getOwnerBadgeHtml(getItemOwner(a))}${a.name} <span style="color:var(--text-muted);font-weight:600;">(${a.account.replace(/^와이프 · /, "")})</span></span><button type="button" class="btn-restore" onclick="restoreExcludedDca('${a.id}')">복원</button></div>`).join("") +
    `</div>`;
}
window.restoreExcludedDca = (assetId) => {
  store.excludedDcaAssetIds = (store.excludedDcaAssetIds || []).filter((id) => id !== assetId);
  syncAssetsToDca();
  saveStore();
  showToast("자동 적립 목록에 다시 추가되었습니다.");
};
window.restoreAllExcludedDcas = () => {
  store.excludedDcaAssetIds = [];
  syncAssetsToDca();
  saveStore();
  showToast("제외된 보유 종목을 모두 자동 적립에 복원했습니다.");
};
window.editDca=(id)=>{
  const d=store.dca.find(x=>x.id===id);
  if(!d)return;
  populateAccountSelects();
  $("dca-modal-title").textContent="자동 적립 수정";
  $("dca-edit-id").value=d.id;
  $("dca-account").value=d.account;
  $("dca-asset-id").value=d.assetId||"";
  $("dca-ticker").value=d.ticker||"";
  $("dca-stock").value=d.stock||d.name||"";
  $("dca-account").onchange=()=>populateDcaStockList($("dca-asset-id").value);
  populateDcaStockList(d.assetId||"");
  $("dca-mode").value=d.mode||"amount";
  updateDcaModeLabels();
  parseDcaScheduleToForm(d);
  $("dca-daily").value=d.daily;
  $("dca-total").value=d.total;
  $("dca-months").value=d.months;
  $("dca-modal").classList.remove("hidden");
};
window.toggleDca=(id,c)=>{
  const it=store.dca.find(d=>d.id===id);
  if(!it)return;
  if(c&&Number(it.daily||0)<=0){
    renderDca();
    showToast("1회 적립 금액/수량을 먼저 설정해 주세요.");
    editDca(id);
    return;
  }
  it.active=c;
  saveStore();
};
window.deleteDca=(id)=>{
  const target=store.dca.find(d=>d.id===id);
  if(!target)return;
  const msg=target.assetId
    ? `'${target.stock||target.name}'은(는) 자산 탭과 연동된 종목입니다.\n자동 적립 목록에서만 제외할까요? (하단 '복원' 버튼으로 언제든 되살릴 수 있습니다)`
    : "이 자동 적립 항목을 삭제하시겠습니까?";
  if(!confirm(msg))return;
  if(target.assetId&&!store.excludedDcaAssetIds.includes(target.assetId))store.excludedDcaAssetIds.push(target.assetId);
  store.dca=store.dca.filter(d=>d.id!==id);
  saveStore();
};

function parsePayMonths(s){if(!s||s.trim().toUpperCase()==="ALL")return[1,2,3,4,5,6,7,8,9,10,11,12];return s.split(",").map(x=>Number(x.trim())).filter(n=>n>=1&&n<=12);}
function getMaturityDday(dateStr) {
  if (!dateStr) return "";
  const d = Math.ceil((new Date(dateStr) - new Date()) / 86400000);
  if (isNaN(d)) return "";
  return d <= 0 ? `<span class="nowrap-dday">만기 도래</span> <span class="nowrap-date">(${dateStr})</span>` : `<span class="nowrap-dday">만기 D-${d}</span> <span class="nowrap-date">(${dateStr})</span>`;
}

function renderExcludedDivBox() {
  const box = $("div-excluded-box");
  if (!box) return;
  const exIds = Array.isArray(store.excludedDivAssetIds) ? store.excludedDivAssetIds : [];
  const exAssets = exIds.map((id) => (store.assets || []).find((a) => a.id === id)).filter((a) => a && isAssetDivEligible(a));
  if (!exAssets.length) { box.innerHTML = ""; return; }
  box.innerHTML = `<div class="div-excluded-box">` +
    `<div class="div-ex-head"><span>배당 연동에서 제외된 보유 종목 (${exAssets.length}건)</span>` +
    `<button type="button" class="btn-restore" onclick="restoreAllExcludedDivs()">전체 복원</button></div>` +
    exAssets.map((a) => `<div class="div-ex-item"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${getOwnerBadgeHtml(getItemOwner(a))}${a.name} <span style="color:var(--text-muted);font-weight:600;">(${a.account.replace(/^와이프 · /, "")})</span></span><button type="button" class="btn-restore" onclick="restoreExcludedDiv('${a.id}')">복원</button></div>`).join("") +
    `</div>`;
}
window.restoreExcludedDiv = (assetId) => {
  store.excludedDivAssetIds = (store.excludedDivAssetIds || []).filter((id) => id !== assetId);
  syncAssetsToDividends();
  saveStore();
  const a = (store.assets || []).find((x) => x.id === assetId);
  if (a && a.ticker) refreshDividends(true);
  showToast("배당 연동 목록에 다시 추가되었습니다.");
};
window.restoreAllExcludedDivs = () => {
  store.excludedDivAssetIds = [];
  syncAssetsToDividends();
  saveStore();
  refreshDividends(true);
  showToast("제외된 보유 종목을 모두 배당 목록에 복원했습니다.");
};

// ==================== v32 연도 스와이프 월별 배당·이자 추이 (기본 당해년도 고정) ====================
function getDcaRunsPerYear(schedule) {
  const s = String(schedule || "");
  if (s.includes("매월") || s.includes("월 ")) return 12;
  if (s.includes("매주") || s.includes("주 ")) return 52;
  if (s.includes("365")) return 365;
  return 250;
}

function stepOneYearDivList(prevDivs, baseDivsForCompare, applyDrip) {
  const fx = Number(cfg.fxRate || 1390);
  const growthMult = 1 + (Number(divGrowthPct || 0) / 100);
  const activeDcas = divIncludeDca ? (store.dca || []).filter((d) => d && d.active) : [];

  const totalDivAssetsAmt = (store.assets || []).filter((a) => isAssetDivEligible(a)).reduce((s, a) => s + Number(a.amount || 0), 0);
  const totalBaseDivYr = (baseDivsForCompare || prevDivs || []).reduce((s, v) => s + Number(v.monthlyPre || 0) * 12, 0);
  const fallbackYieldPct = totalDivAssetsAmt > 0 && totalBaseDivYr > 0 ? Math.min(12, (totalBaseDivYr / totalDivAssetsAmt) * 100) : 3.5;

  const rawNext = (prevDivs || []).map((v, idx) => {
    const baseV = (baseDivsForCompare && baseDivsForCompare[idx]) || v;
    const prevMonthlyPre = Number(v.monthlyPre || 0);
    const linkedAsset = v.assetId ? (store.assets || []).find((a) => a.id === v.assetId) : null;
    const effYieldPct = v.yieldPct > 0
      ? v.yieldPct
      : (linkedAsset && linkedAsset.amount > 0 && Number(baseV.monthlyPre || 0) > 0
        ? Math.min(15, ((Number(baseV.monthlyPre || 0) * 12) / linkedAsset.amount) * 100)
        : fallbackYieldPct);

    let dcaAddAnnualPre = 0;
    if (divIncludeDca && activeDcas.length) {
      const matchedDcas = activeDcas.filter((d) => {
        if (d.assetId && v.assetId && d.assetId === v.assetId) return true;
        if (d.account !== v.account) return false;
        if (d.ticker && v.ticker && isSameTicker(d.ticker, v.ticker)) return true;
        const dn = String(d.stock || d.name || "").trim().toLowerCase();
        return dn && dn === String(v.name || "").trim().toLowerCase();
      });

      matchedDcas.forEach((d) => {
        const runs = getDcaRunsPerYear(d.schedule);
        const annualUnits = Number(d.daily || 0) * runs;
        if (annualUnits <= 0) return;
        if (d.mode === "shares") {
          if (v.annualDiv > 0) {
            const perShareKrw = v.divCurrency === "USD" ? v.annualDiv * fx : v.annualDiv;
            dcaAddAnnualPre += annualUnits * perShareKrw;
          } else if (linkedAsset && linkedAsset.cur > 0) {
            dcaAddAnnualPre += annualUnits * linkedAsset.cur * (effYieldPct / 100);
          }
        } else {
          dcaAddAnnualPre += annualUnits * (effYieldPct / 100);
        }
      });
    }

    let dripAddAnnualPre = 0;
    if (applyDrip && Number(v.monthlyAfter || 0) > 0 && effYieldPct > 0) {
      dripAddAnnualPre = (Number(v.monthlyAfter || 0) * 12) * (effYieldPct / 100);
    }

    const nextMonthlyPre = Math.round(prevMonthlyPre * growthMult + (dcaAddAnnualPre + dripAddAnnualPre) / 12);
    return {
      ...v,
      monthly: nextMonthlyPre,
      _thisMonthlyPre: Number(baseV.monthlyPre || 0),
      _thisMonthlyAfter: Number(baseV.monthlyAfter || 0)
    };
  });

  return calcDividendTax(rawNext);
}

function buildMultiYearProjection(baseDivs, savItems, totalYears, taxMode) {
  const startYr = new Date().getFullYear();
  const yrs = Math.max(1, Math.min(MAX_DIV_YEAR_OFFSET + 1, Number(totalYears || 10)));
  const intAnnual = (savItems || []).reduce((s, x) => s + (taxMode === "after" ? x.annualAfter : x.annualPre), 0);
  const intPreAnnual = (savItems || []).reduce((s, x) => s + x.annualPre, 0);
  const intTaxAnnual = (savItems || []).reduce((s, x) => s + x.annualTax, 0);

  const proj = [];
  let curList = baseDivs;
  let runningCumul = 0;

  for (let i = 0; i < yrs; i++) {
    if (i > 0) {
      curList = stepOneYearDivList(curList, baseDivs, divIncludeDrip);
    }
    const divPreYr = curList.reduce((s, v) => s + v.monthlyPre * 12, 0);
    const divTaxYr = curList.reduce((s, v) => s + v.monthlyTax * 12, 0);
    const divAftYr = curList.reduce((s, v) => s + v.monthlyAfter * 12, 0);
    const divValYr = taxMode === "after" ? divAftYr : divPreYr;
    const totalYr = divValYr + intAnnual;
    runningCumul += totalYr;

    proj.push({
      year: startYr + i,
      offset: i,
      divList: curList,
      divYr: divValYr,
      intYr: intAnnual,
      totalYr,
      monthlyAvg: Math.round(totalYr / 12),
      preYr: divPreYr + intPreAnnual,
      taxYr: divTaxYr + intTaxAnnual,
      aftYr: divAftYr + (intPreAnnual - intTaxAnnual),
      cumulTotal: runningCumul
    });
  }
  return proj;
}

function buildMonthlySeries(divItems, savItems, taxMode) {
  const mvDiv = Array(12).fill(0), mvInt = Array(12).fill(0);
  divItems.forEach((v) => {
    const ms = parsePayMonths(v.months);
    const per = Math.round(((taxMode === "after" ? v.monthlyAfter : v.monthlyPre) * 12) / Math.max(1, ms.length));
    ms.forEach((m) => { mvDiv[m - 1] += per; });
  });
  savItems.forEach((s) => {
    const ms = parsePayMonths(s.payMonths || (s.payCycle === "월지급" ? "ALL" : (s.maturityDate ? String(Number(s.maturityDate.slice(5, 7))) : "12")));
    const yr = taxMode === "after" ? s.annualAfter : s.annualPre;
    const per = Math.round(yr / Math.max(1, ms.length));
    ms.forEach((m) => { mvInt[m - 1] += per; });
  });
  const mvTot = mvDiv.map((v, i) => v + mvInt[i]);
  return { mvDiv, mvInt, mvTot };
}

function renderDivDonut(divItems, savItems, taxMode) {
  const body = $("div-donut-body");
  if (!body) return;
  const typeColors = {
    "일반계좌": "#2563eb",
    "ISA": "#059669",
    "연금저축펀드": "#0ea5e9",
    "IRP": "#7c3aed",
    "적금·예금": "#d97706"
  };
  const sums = { "일반계좌": 0, "ISA": 0, "연금저축펀드": 0, "IRP": 0, "적금·예금": 0 };
  divItems.forEach((v) => {
    const t = getAccountTaxType(v.account);
    const val = (taxMode === "after" ? v.monthlyAfter : v.monthlyPre) * 12;
    sums[t] = (sums[t] || 0) + val;
  });
  savItems.forEach((s) => {
    const t = s.taxMode === "ISA" ? "ISA" : "적금·예금";
    const val = taxMode === "after" ? s.annualAfter : s.annualPre;
    sums[t] = (sums[t] || 0) + val;
  });

  const entries = Object.entries(sums).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((s, [, v]) => s + v, 0);
  if (!total) {
    body.innerHTML = `<div class="empty-box" style="padding:16px;">데이터 없음</div>`;
    return;
  }

  const r = 38, cx = 54, cy = 54, circ = 2 * Math.PI * r;
  let offset = 0;
  const segs = entries.map(([k, v]) => {
    const frac = v / total;
    const dash = Math.max(1, frac * circ);
    const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${typeColors[k] || "#64748b"}" stroke-width="14" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" />`;
    offset += dash;
    return seg;
  }).join("");

  const centerTxt = fmtManShort(total);
  const svg = `<svg class="div-donut-svg" viewBox="0 0 108 108">` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border)" stroke-width="14" />` +
    segs +
    `<text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-muted)">연간</text>` +
    `<text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--text)">${centerTxt}</text>` +
    `</svg>`;

  const legend = entries.map(([k, v]) => {
    const pct = Math.round((v / total) * 100);
    return `<div class="ddl-row">` +
      `<span class="ddl-l"><i class="alloc-dot" style="background:${typeColors[k] || "#64748b"};"></i>${getShortTypeLabel(k)}</span>` +
      `<span class="ddl-r">${fmtManShort(v)}<span class="ddl-pct">(${pct}%)</span></span>` +
      `</div>`;
  }).join("");

  body.innerHTML = `<div class="div-donut-wrap">${svg}<div class="div-donut-legend">${legend}</div></div>`;
}

function getFilteredDivAndSav() {
  const { allDivs, allSavs } = calcCoupleFinTax();
  const f = allDivs.filter((v) => {
    const m = getAccountMeta(v.account);
    if (ownerFilter !== "ALL" && m.owner !== ownerFilter) return false;
    if (divFilterType !== "ALL" && m.taxType !== divFilterType) return false;
    if (divFilterAccount !== "ALL" && v.account !== divFilterAccount) return false;
    return true;
  });
  const fs = allSavs.filter((s) => {
    if (ownerFilter !== "ALL" && s.owner !== ownerFilter) return false;
    if (divFilterType !== "ALL") {
      if (divFilterType === "ISA" && s.taxMode !== "ISA") return false;
      else if (divFilterType === "일반계좌" && s.taxMode !== "일반과세") return false;
      else if (divFilterType === "IRP" || divFilterType === "연금저축펀드") return false;
      else if (divFilterType === "적금·예금" && s.taxMode === "ISA") return false;
    }
    if (divFilterAccount !== "ALL" && s.account !== divFilterAccount) return false;
    return true;
  });
  const proj = buildMultiYearProjection(f, fs, Math.max(1, divYearOffset + 1), divTaxMode);
  return { f, fs, proj };
}

function getMinDivYearOffset() {
  const curYr = new Date().getFullYear();
  const histYears = Object.keys(store.divYearHistory || {}).map(Number).filter((n) => n >= 2020 && n <= curYr);
  const instYr = Number(store.installYear || curYr);
  const minYr = Math.min(curYr, instYr, ...(histYears.length ? histYears : [curYr]));
  return minYr - curYr; // <= 0
}

function recordCurrentYearDivSnapshot() {
  const curYr = new Date().getFullYear();
  if (!store.installYear) store.installYear = curYr;
  if (!store.divYearHistory || typeof store.divYearHistory !== "object") store.divYearHistory = {};
  const { allDivs, allSavs } = calcCoupleFinTax();
  const sAfter = buildMonthlySeries(allDivs, allSavs, "after");
  const sBefore = buildMonthlySeries(allDivs, allSavs, "before");
  const divPreYr = allDivs.reduce((s, v) => s + v.monthlyPre * 12, 0);
  const divAftYr = allDivs.reduce((s, v) => s + v.monthlyAfter * 12, 0);
  const divTaxYr = allDivs.reduce((s, v) => s + v.monthlyTax * 12, 0);
  const intPreYr = allSavs.reduce((s, x) => s + x.annualPre, 0);
  const intAftYr = allSavs.reduce((s, x) => s + x.annualAfter, 0);
  const intTaxYr = allSavs.reduce((s, x) => s + x.annualTax, 0);
  store.divYearHistory[String(curYr)] = {
    year: curYr,
    updatedAt: new Date().toISOString().slice(0, 10),
    mvDivAfter: sAfter.mvDiv,
    mvIntAfter: sAfter.mvInt,
    mvTotAfter: sAfter.mvTot,
    mvDivBefore: sBefore.mvDiv,
    mvIntBefore: sBefore.mvInt,
    mvTotBefore: sBefore.mvTot,
    divPreYr, divAftYr, divTaxYr,
    intPreYr, intAftYr, intTaxYr,
    preYr: divPreYr + intPreYr,
    aftYr: divAftYr + intAftYr,
    taxYr: divTaxYr + intTaxYr
  };
}

function getCumulativeHistoryThrough(targetYr, currentProj, taxMode) {
  const curYr = new Date().getFullYear();
  const hist = store.divYearHistory || {};
  let sum = 0;
  const startYr = Math.min(curYr, Number(store.installYear || curYr));
  for (let y = startYr; y <= targetYr; y++) {
    if (y < curYr) {
      const h = hist[String(y)];
      if (h) sum += Number(taxMode === "after" ? h.aftYr : h.preYr) || 0;
    } else {
      const p = currentProj.find((x) => x.year === y);
      if (p) sum += Number(p.totalYr || 0);
    }
  }
  return sum;
}

function stepDivYear(delta) {
  const minOff = getMinDivYearOffset();
  const next = Math.max(minOff, Math.min(MAX_DIV_YEAR_OFFSET, divYearOffset + delta));
  if (next === divYearOffset) return;
  divYearOffset = next;
  renderDividends();
}

function bindDivYearSwipe() {
  ["div-hero-card", "div-main-chart-card"].forEach((id) => {
    const el = $(id);
    if (!el || el.dataset.swipeBound === "1") return;
    el.dataset.swipeBound = "1";
    let sx = 0, sy = 0;
    el.addEventListener("touchstart", (e) => {
      if (!e.touches || !e.touches.length) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) stepDivYear(1);  // 왼쪽으로 넘기면 다음 해
        else stepDivYear(-1);        // 오른쪽으로 넘기면 이전 해
      }
    }, { passive: true });
  });
}

function renderDividends() {
  bindDivYearSwipe();
  renderTypeTabs("div-type-tabs", divFilterType, (t) => { divFilterType = t; divFilterAccount = "ALL"; renderDividends(); });
  renderAccountTabs("div-account-tabs", divFilterAccount, divFilterType, (a) => { divFilterAccount = a; renderDividends(); });

  const curYr = new Date().getFullYear();
  const minOff = getMinDivYearOffset();
  if (divYearOffset < minOff) divYearOffset = minOff;
  const { f, fs, proj } = getFilteredDivAndSav();
  const baseP = proj[0];
  const isPast = divYearOffset < 0;
  const isFuture = divYearOffset > 0;
  const dispYr = curYr + divYearOffset;
  const activeP = isPast ? proj[0] : (proj[divYearOffset] || proj[0]);
  const pastSnap = isPast ? (store.divYearHistory && store.divYearHistory[String(dispYr)]) : null;

  // 연도 페이저 버튼 & 라벨 (히어로 + 차트 카드 동기화)
  const lblEl = $("div-year-label");
  if (lblEl) lblEl.textContent = isFuture ? `${dispYr}년 예상` : (isPast ? `${dispYr}년 기록` : `${dispYr}년`);
  const prevBtn = $("btn-yr-prev");
  const nextBtn = $("btn-yr-next-step");
  const todayBtn = $("btn-yr-today");
  const cPrevBtn = $("btn-chart-yr-prev");
  const cNextBtn = $("btn-chart-yr-next");
  if (prevBtn) { prevBtn.disabled = divYearOffset <= minOff; prevBtn.onclick = () => stepDivYear(-1); }
  if (nextBtn) { nextBtn.disabled = divYearOffset >= MAX_DIV_YEAR_OFFSET; nextBtn.onclick = () => stepDivYear(1); }
  if (cPrevBtn) { cPrevBtn.disabled = divYearOffset <= minOff; cPrevBtn.onclick = (ev) => { ev.stopPropagation(); stepDivYear(-1); }; }
  if (cNextBtn) { cNextBtn.disabled = divYearOffset >= MAX_DIV_YEAR_OFFSET; cNextBtn.onclick = (ev) => { ev.stopPropagation(); stepDivYear(1); }; }
  if (todayBtn) {
    todayBtn.classList.toggle("hidden", divYearOffset === 0);
    todayBtn.onclick = () => { divYearOffset = 0; renderDividends(); };
  }

  // 부부 인별 금융소득종합과세 게이지
  $("fin-tax-box").innerHTML = buildCoupleTaxCardHtml(true);

  $("btn-tax-after").classList.toggle("active", divTaxMode === "after");
  $("btn-tax-before").classList.toggle("active", divTaxMode === "before");

  let dispValMo, dispDivMo, dispIntMo, dispTaxMo, dispYrTot, sActive;
  if (isPast && pastSnap) {
    const isAft = divTaxMode === "after";
    const divYr = isAft ? Number(pastSnap.divAftYr || 0) : Number(pastSnap.divPreYr || 0);
    const intYr = isAft ? Number(pastSnap.intAftYr || 0) : Number(pastSnap.intPreYr || 0);
    dispYrTot = divYr + intYr;
    dispValMo = Math.round(dispYrTot / 12);
    dispDivMo = Math.round(divYr / 12);
    dispIntMo = Math.round(intYr / 12);
    dispTaxMo = Math.round(Number(pastSnap.taxYr || 0) / 12);
    sActive = {
      mvDiv: isAft ? (pastSnap.mvDivAfter || Array(12).fill(0)) : (pastSnap.mvDivBefore || Array(12).fill(0)),
      mvInt: isAft ? (pastSnap.mvIntAfter || Array(12).fill(0)) : (pastSnap.mvIntBefore || Array(12).fill(0)),
      mvTot: isAft ? (pastSnap.mvTotAfter || Array(12).fill(0)) : (pastSnap.mvTotBefore || Array(12).fill(0))
    };
  } else {
    dispYrTot = activeP.totalYr;
    dispValMo = activeP.monthlyAvg;
    dispDivMo = Math.round(activeP.divYr / 12);
    dispIntMo = Math.round(activeP.intYr / 12);
    dispTaxMo = Math.round(activeP.taxYr / 12);
    sActive = buildMonthlySeries(activeP.divList, fs, divTaxMode);
  }
  const diffPct = baseP.totalYr > 0 ? ((dispYrTot - baseP.totalYr) / baseP.totalYr) * 100 : 0;
  const cumulSinceInstall = getCumulativeHistoryThrough(dispYr, proj, divTaxMode);
  const instYr = Math.min(curYr, Number(store.installYear || curYr));

  $("div-hero-title").textContent = isFuture ? `${dispYr}년 연간 예상 (올해 기준 추론)` : (isPast ? `${dispYr}년 연간 기록` : `${dispYr}년 연간 배당·이자`);
  $("div-total-month").textContent = fmtMoney(dispYrTot);

  const yoyEl = $("div-yoy-pill");
  if (yoyEl) {
    if (isFuture && baseP.totalYr > 0) {
      yoyEl.classList.remove("hidden");
      yoyEl.textContent = `올해 대비 ${diffPct >= 0 ? "+" : ""}${diffPct.toFixed(1)}%`;
    } else if (isPast) {
      yoyEl.classList.remove("hidden");
      yoyEl.textContent = "누적 기록";
    } else {
      yoyEl.classList.add("hidden");
    }
  }

  $("div-compare-line").innerHTML = `<span class="nowrap-token">월 평균 ${fmtKRW(dispValMo)}</span> · <span class="nowrap-token">배당 ${fmtKRW(dispDivMo * 12)}</span> · <span class="nowrap-token">이자 ${fmtKRW(dispIntMo * 12)}</span>`;
  if (isFuture) {
    $("div-total-year").innerHTML = `<span class="nowrap-token">세금 -${fmtKRW(dispTaxMo * 12)}/년</span> · <span class="nowrap-token">${instYr}~${dispYr} 누적 ${fmtKRW(cumulSinceInstall)}</span>`;
  } else if (isPast) {
    $("div-total-year").innerHTML = `<span class="nowrap-token">세금 -${fmtKRW(dispTaxMo * 12)}/년</span> · <span class="nowrap-token">${instYr}~${dispYr} 누적 ${fmtKRW(cumulSinceInstall)}</span>`;
  } else {
    $("div-total-year").innerHTML = `<span class="nowrap-token">세전 ${fmtKRW(baseP.preYr)}</span> / <span class="nowrap-token">세후 ${fmtKRW(baseP.aftYr)}</span> · <span class="nowrap-token">${instYr}년~ 누적 ${fmtKRW(cumulSinceInstall)}</span>`;
  }

  // 월별 막대 그래프 (1~12월)
  const maxVal = Math.max(1, ...sActive.mvTot);
  const selM = selectedDivMonth;

  $("div-chart-title").textContent = isFuture ? `${dispYr}년 월별 예상` : (isPast ? `${dispYr}년 월별 기록` : `${dispYr}년 월별 추이`);
  $("div-chart-selected").textContent = `${selM + 1}월 ${fmtKRW(sActive.mvTot[selM])}`;

  const subBar = $("div-month-subbar");
  if (subBar) {
    subBar.innerHTML = `<span class="dms-main">${selM + 1}월 ${fmtKRW(sActive.mvTot[selM])}</span><span class="dms-detail">배당 ${fmtKRW(sActive.mvDiv[selM])} · 이자 ${fmtKRW(sActive.mvInt[selM])}</span>`;
  }

  const barChartEl = $("div-bar-chart");
  barChartEl.innerHTML = sActive.mvTot.map((tot, i) => {
    const totalH = tot > 0 ? Math.max(12, Math.round((tot / maxVal) * 88)) : 4;
    const intH = tot > 0 ? Math.round((sActive.mvInt[i] / tot) * totalH) : 0;
    const divH = Math.max(0, totalH - intH);
    const segCls = isFuture ? "div-bar-seg-div next-yr" : "div-bar-seg-div";
    return `<div class="div-bar-col ${i === selM ? "active" : ""}" onclick="onDivChartBarTap(${i})"><div class="div-bar-stack" style="height:${totalH}px;">${intH > 0 ? `<div class="div-bar-seg-int" style="height:${intH}px;"></div>` : ""}${divH > 0 ? `<div class="${segCls}" style="height:${divH}px;"></div>` : ""}</div><span>${i + 1}</span></div>`;
  }).join("");

  // 스와이프 힌트 & 연도 인디케이터 도트 (5개 표시)
  const hintEl = $("div-swipe-hint");
  if (hintEl) {
    if (divYearOffset === 0) hintEl.textContent = `옆으로 넘겨 ${curYr + 1}년 보기 →`;
    else if (divYearOffset >= MAX_DIV_YEAR_OFFSET) hintEl.textContent = `← ${dispYr - 1}년 보기`;
    else hintEl.textContent = `← ${dispYr - 1}년 · ${dispYr + 1}년 →`;
  }
  const dotsEl = $("div-year-dots");
  if (dotsEl) {
    const dotCount = 5;
    const activeDot = Math.min(dotCount - 1, divYearOffset);
    dotsEl.innerHTML = Array.from({ length: dotCount }, (_, i) => `<i class="div-ydot ${i === activeDot ? "active" : ""}"></i>`).join("");
  }

  // 예상 연도(offset > 0)에서만 예측 조건 바 표시
  const fBar = $("div-forecast-bar");
  if (fBar) {
    fBar.classList.toggle("hidden", !isFuture);
    fBar.querySelectorAll("#div-growth-chips .df-chip").forEach((c) => {
      const g = Number(c.dataset.growth);
      c.classList.toggle("active", g === divGrowthPct);
      c.onclick = (ev) => {
        ev.stopPropagation();
        divGrowthPct = g;
        localStorage.setItem(DIV_GROWTH_KEY, String(g));
        renderDividends();
      };
    });
    const dcaBtn = $("btn-div-dca-toggle");
    if (dcaBtn) {
      dcaBtn.classList.toggle("active", divIncludeDca);
      dcaBtn.textContent = divIncludeDca ? "적립 ON" : "적립 OFF";
      dcaBtn.onclick = (ev) => {
        ev.stopPropagation();
        divIncludeDca = !divIncludeDca;
        localStorage.setItem(DIV_DCA_KEY, divIncludeDca ? "true" : "false");
        renderDividends();
      };
    }
    const dripBtn = $("btn-div-drip-toggle");
    if (dripBtn) {
      dripBtn.classList.toggle("active", divIncludeDrip);
      dripBtn.textContent = divIncludeDrip ? "복리 ON" : "복리 OFF";
      dripBtn.onclick = (ev) => {
        ev.stopPropagation();
        divIncludeDrip = !divIncludeDrip;
        localStorage.setItem(DIV_DRIP_KEY, divIncludeDrip ? "true" : "false");
        renderDividends();
      };
    }
  }

  // 그래프 카드 하단 CTA 버튼
  const mBtn = $("btn-open-div-detail-month");
  if (mBtn) {
    mBtn.textContent = `${selM + 1}월 상세 ›`;
    mBtn.onclick = (ev) => { ev.stopPropagation(); openDivDetail(selM); };
  }
  const aBtn = $("btn-open-div-detail-all");
  if (aBtn) {
    aBtn.textContent = "전체 상세 ›";
    aBtn.onclick = (ev) => { ev.stopPropagation(); openDivDetail("ALL"); };
  }

  // 계좌별 도넛 그래프
  renderDivDonut(activeP.divList, fs, divTaxMode);

  // 하단 전체 상세 진입 버튼
  const lBtn = $("btn-div-detail-launch");
  const lTxt = $("div-detail-launch-txt");
  if (lTxt) lTxt.textContent = `전체 상세보기 (${f.length + fs.length})`;
  if (lBtn) lBtn.onclick = () => openDivDetail("ALL");

  // 상세보기 오버레이 동기화
  if ($("div-detail-overlay") && !$("div-detail-overlay").classList.contains("hidden")) {
    renderDivDetail();
  }
}

window.onDivChartBarTap = (i) => {
  if (selectedDivMonth === i) {
    openDivDetail(i);
    return;
  }
  selectedDivMonth = i;
  renderDividends();
};

window.selectDivMonth = (i) => {
  selectedDivMonth = i;
  renderDividends();
};

window.openDivDetail = (monthScope) => {
  divDetailMonth = monthScope === undefined ? "ALL" : monthScope;
  const ov = $("div-detail-overlay");
  if (!ov) return;
  ov.classList.remove("hidden");
  renderDivDetail();
};

window.closeDivDetail = () => {
  const ov = $("div-detail-overlay");
  if (ov) ov.classList.add("hidden");
};

function renderDivDetail() {
  const curYr = new Date().getFullYear();
  const { fs, proj } = getFilteredDivAndSav();
  const activeP = proj[divYearOffset] || proj[0];
  const activeDivs = activeP.divList;
  const isFuture = divYearOffset > 0;

  const mNum = divDetailMonth === "ALL" ? null : Number(divDetailMonth) + 1;
  const fFiltered = mNum === null
    ? activeDivs
    : activeDivs.filter((v) => parsePayMonths(v.months).includes(mNum));
  const fsFiltered = mNum === null
    ? fs
    : fs.filter((s) => parsePayMonths(s.payMonths || (s.payCycle === "월지급" ? "ALL" : (s.maturityDate ? String(Number(s.maturityDate.slice(5, 7))) : "12"))).includes(mNum));

  const yrLbl = isFuture ? `${activeP.year}년 예상` : `${curYr}년`;
  const mLbl = mNum === null ? "전체" : `${mNum}월`;
  $("dd-title").textContent = `상세 (${mLbl})`;
  $("dd-sub").textContent = `${yrLbl} · ${ownerFilter === "ALL" ? "부부" : ownerFilter} · ${divTaxMode === "after" ? "세후" : "세전"}`;

  const strip = $("dd-month-strip");
  if (strip) {
    const chips = [`<button type="button" class="dd-m-chip ${divDetailMonth === "ALL" ? "active" : ""}" data-ddm="ALL">전체</button>`];
    for (let m = 0; m < 12; m++) {
      chips.push(`<button type="button" class="dd-m-chip ${divDetailMonth === m ? "active" : ""}" data-ddm="${m}">${m + 1}월</button>`);
    }
    strip.innerHTML = chips.join("");
    strip.querySelectorAll("[data-ddm]").forEach((b) => {
      b.onclick = () => {
        divDetailMonth = b.dataset.ddm === "ALL" ? "ALL" : Number(b.dataset.ddm);
        renderDivDetail();
      };
    });
  }

  const divAftSum = fFiltered.reduce((s, v) => {
    const ms = parsePayMonths(v.months);
    return s + (mNum === null ? v.monthlyAfter : Math.round((v.monthlyAfter * 12) / Math.max(1, ms.length)));
  }, 0);
  const intAftSum = fsFiltered.reduce((s, x) => {
    const ms = parsePayMonths(x.payMonths || (x.payCycle === "월지급" ? "ALL" : (x.maturityDate ? String(Number(x.maturityDate.slice(5, 7))) : "12")));
    return s + (mNum === null ? x.monthlyAfter : Math.round(x.annualAfter / Math.max(1, ms.length)));
  }, 0);
  const sumStrip = $("dd-summary-strip");
  if (sumStrip) {
    const unitLbl = mNum === null ? "월 평균" : `${mNum}월`;
    sumStrip.innerHTML =
      `<div><div class="dd-sum-lbl">${unitLbl} 배당</div><div class="dd-sum-val txt-up">${fmtKRW(divAftSum)}</div></div>` +
      `<div><div class="dd-sum-lbl">${unitLbl} 이자</div><div class="dd-sum-val" style="color:#d97706;">${fmtKRW(intAftSum)}</div></div>` +
      `<div><div class="dd-sum-lbl">합계</div><div class="dd-sum-val">${fmtKRW(divAftSum + intAftSum)}</div></div>`;
  }

  $("saving-count").textContent = `${fsFiltered.length}건`;
  $("div-count").textContent = `${fFiltered.length}개`;

  const sBox = $("saving-list");
  if (!fsFiltered.length) {
    sBox.innerHTML = `<div class="empty-box">${mNum ? `${mNum}월 지급 이자 없음` : "등록된 적금·예금 없음"}</div>`;
  } else {
    sBox.innerHTML = fsFiltered.map((s) => {
      const mText = s.maturityDate ? getMaturityDday(s.maturityDate) : "";
      return `<div class="dca-card stock-themed" id="sav-${s.id}" style="${getStockCardStyle(s.name, s.kind + s.owner, '적금')}">` +
        `<div class="dca-top"><div class="card-title-wrap">` +
        `<div class="dca-name single-line"><span class="stock-color-dot"></span>${s.name}</div>` +
        `<div class="dca-sub">${getOwnerBadgeHtml(s.owner)}<span class="acc-badge">${s.kind}</span>${s.rate > 0 ? `<span class="nowrap-token">연 ${s.rate}%</span> · ` : ""}<span class="nowrap-token">${s.taxMode}</span>${s.principal > 0 ? ` · <span class="nowrap-token">원금 ${fmtEok(s.principal)}</span>` : ""}</div>` +
        `${mText ? `<div class="dca-sub" style="margin-top:2px;color:var(--emerald);font-weight:700;">${mText}</div>` : ""}` +
        `</div></div>` +
        `<div class="dca-metrics">` +
        `<div><div class="dca-m-label">연 세전</div><div class="dca-m-val">${fmtKRW(s.annualPre)}</div></div>` +
        `<div><div class="dca-m-label">세금</div><div class="dca-m-val" style="color:var(--danger);">-${fmtKRW(s.annualTax)}</div></div>` +
        `<div><div class="dca-m-label">연 세후</div><div class="dca-m-val txt-up">${fmtKRW(s.annualAfter)}</div></div>` +
        `</div>` +
        `<div class="dca-foot"><span class="foot-toggle" onclick="document.getElementById('sav-${s.id}').classList.toggle('open')">${s.taxableInFin ? "종합과세 합산" : "종합과세 제외"} · 상세 ▾</span>` +
        `<span class="row-btns"><button class="btn-edit" onclick="editSaving('${s.id}')">수정</button><button class="btn-del" onclick="deleteSaving('${s.id}')">삭제</button></span></div>` +
        `<div class="dca-detail">• <b>${s.taxNote}</b><br/>• ${s.payCycle} (${s.payMonths || "ALL"}) · 월 환산 ${fmtKRW(s.monthlyAfter)}</div></div>`;
    }).join("");
  }

  const l = $("div-list");
  renderExcludedDivBox();
  if (!fFiltered.length) {
    l.innerHTML = `<div class="empty-box">${mNum ? `${mNum}월 지급 배당 없음` : "등록된 배당 없음"}</div>`;
    return;
  }
  const divPreTotal = fFiltered.reduce((s, v) => s + v.monthlyPre, 0);
  l.innerHTML = fFiltered.map((v) => {
    const sh = divPreTotal > 0 ? Math.round((v.monthlyPre / divPreTotal) * 100) : 0;
    const futureHint = isFuture && v._thisMonthlyAfter !== undefined
      ? `<div class="dca-sub" style="margin-top:2px;color:#2563eb;font-weight:700;"><span class="nowrap-token">${curYr}년 ${fmtKRW(v._thisMonthlyAfter)}</span> → <span class="nowrap-token">${activeP.year}년 ${fmtKRW(v.monthlyAfter)}/월</span></div>`
      : "";
    return `<div class="dca-card stock-themed" id="div-${v.id}" style="${getStockCardStyle(v.name, v.ticker, "")}">` +
      `<div class="dca-top"><div class="card-title-wrap">` +
      `<div class="dca-name single-line"><span class="stock-color-dot"></span>${v.name}</div>` +
      `<div class="dca-sub">${getOwnerBadgeHtml(v.owner)}<span class="acc-badge">${v.account.replace(/^와이프 · /, "")}</span><span class="div-link-badge ${v.assetId ? "linked" : "manual"}">${v.assetId ? "연동" : "수동"}</span><span class="nowrap-token">${v.cycle} (${v.months})</span>${v.yieldPct > 0 ? ` · <span class="nowrap-token">연 ${v.yieldPct}%</span>` : ""}</div>` +
      `${futureHint}` +
      `${(v.exDivDate || v.payDate) ? `<div class="dca-sub" style="margin-top:3px;color:var(--emerald);font-weight:700;"><span class="nowrap-date">배당락 ${v.exDivDate || "미정"}</span> · <span class="nowrap-date">배당일 ${v.payDate || "미정"}</span></div>` : ""}` +
      `</div></div>` +
      `<div class="dca-metrics">` +
      `<div><div class="dca-m-label">세전(월)</div><div class="dca-m-val">${fmtKRW(v.monthlyPre)}</div></div>` +
      `<div><div class="dca-m-label">세금</div><div class="dca-m-val" style="color:var(--danger);">-${fmtKRW(v.monthlyTax)}</div></div>` +
      `<div><div class="dca-m-label">세후(월)</div><div class="dca-m-val txt-up">${fmtKRW(v.monthlyAfter)}</div></div>` +
      `</div>` +
      `<div class="progress-track"><div class="progress-fill" style="width:${sh}%;"></div></div>` +
      `<div class="dca-foot"><span class="foot-toggle" onclick="document.getElementById('div-${v.id}').classList.toggle('open')">세율 안내 ▾</span>` +
      `<span class="row-btns"><button class="btn-edit" onclick="editDividend('${v.id}')">수정</button><button class="btn-del" onclick="deleteDividend('${v.id}')">삭제</button></span></div>` +
      `<div class="dca-detail">• <b>${v.taxNote}</b>${v.yieldPct > 0 ? `<br/>• 연 배당률 <b>${v.yieldPct}%</b> · 주당 연 ${v.divCurrency === "USD" ? "$" : "₩"}${Number(v.annualDiv || 0).toLocaleString()} (${v.divSource || "자동"})` : ""}${v.lastDate ? `<br/>• 최근 기준일: <span class="nowrap-date">${v.lastDate}</span>` : ""}</div></div>`;
  }).join("");
}

$("btn-tax-after").onclick = () => { divTaxMode = "after"; renderDividends(); };
$("btn-tax-before").onclick = () => { divTaxMode = "before"; renderDividends(); };
if ($("btn-close-div-detail")) $("btn-close-div-detail").onclick = closeDivDetail;
if ($("btn-dd-add-saving")) $("btn-dd-add-saving").onclick = () => openSavingModal();
if ($("btn-dd-add-div")) $("btn-dd-add-div").onclick = () => $("btn-add-div").click();
window.editDividend=(id)=>{
  const v=store.dividends.find(x=>x.id===id);
  if(!v)return;
  populateAccountSelects();
  $("div-modal-title").textContent="배당 수정";
  $("div-edit-id").value=v.id;
  $("div-account").value=v.account;
  $("div-ticker").value=v.ticker||"";
  $("div-name").value=v.name;
  $("div-cycle").value=v.cycle;
  $("div-months").value=v.months||"ALL";
  $("div-monthly").value=v.monthly;
  $("div-exdate").value=v.exDivDate||"";
  $("div-paydate").value=v.payDate||"";
  const noteEl=$("div-link-note");
  updateDivTickerStatus();
  if(noteEl){
    if(v.assetId){
      noteEl.classList.remove("hidden");
      noteEl.textContent="자산 탭에 연동된 배당 항목입니다. 계좌·종목명·티커를 자산과 다르게 바꾸면 수동 입력 항목으로 분리됩니다.";
    }else{
      noteEl.classList.remove("hidden");
      noteEl.textContent="수동 입력 항목입니다. 같은 계좌의 보유 자산과 티커 또는 종목명이 같으면 저장 시 자동 연동됩니다.";
    }
  }
  $("div-modal").classList.remove("hidden");
};
window.deleteDividend=(id)=>{
  const target=store.dividends.find(v=>v.id===id);
  if(!target)return;
  const msg=target.assetId
    ? `'${target.name}'은(는) 자산 탭과 연동된 항목입니다.\n배당 목록에서만 제외할까요? (하단 '복원' 버튼으로 언제든 되살릴 수 있습니다)`
    : `'${target.name}' 배당 항목을 삭제하시겠습니까?`;
  if(!confirm(msg))return;
  if(target.assetId&&!store.excludedDivAssetIds.includes(target.assetId))store.excludedDivAssetIds.push(target.assetId);
  store.dividends=store.dividends.filter(v=>v.id!==id);
  saveStore();
};


// ==================== v25 적금 · 예금 · CMA 이자 CRUD ====================
function calcSavingAnnualAuto() {
  const kind = $("sav-kind").value;
  const principal = Number($("sav-principal").value || 0);
  const rate = Number($("sav-rate").value || 0);
  const mPay = Number($("sav-monthly-pay").value || 0);
  const term = Math.max(1, Number($("sav-term").value || 12));
  if (kind === "정기적금" && mPay > 0 && rate > 0) {
    // 월 적립식 정기적금 단리 세전 이자 = 월납입 × 연이율 × 개월수(개월수+1)/24 (연 환산: 12개월 기준)
    const termInterest = mPay * (rate / 100) * (term * (term + 1)) / 24;
    const annualEst = Math.round(termInterest * (12 / term));
    $("sav-annual-int").value = annualEst;
  } else if (principal > 0 && rate > 0) {
    $("sav-annual-int").value = Math.round(principal * (rate / 100));
  }
}
function toggleSavingInstallFields() {
  const isInstall = $("sav-kind").value === "정기적금";
  $("sav-install-wrap").classList.toggle("hidden", !isInstall);
  $("sav-principal-label").textContent = isInstall ? "현재 누적 원금 (원 · 선택)" : "예치 원금 / 잔액 (원)";
}
$("sav-kind").onchange = () => { toggleSavingInstallFields(); calcSavingAnnualAuto(); };
$("sav-pay-cycle").onchange = () => {
  const cy = $("sav-pay-cycle").value;
  if (cy === "월지급") $("sav-pay-months").value = "ALL";
  else if (cy === "분기지급") $("sav-pay-months").value = "3,6,9,12";
  else if (cy === "만기지급") {
    const md = $("sav-maturity").value;
    $("sav-pay-months").value = md && md.length >= 7 ? String(Number(md.slice(5, 7))) : "12";
  }
};
$("sav-maturity").onchange = () => {
  if ($("sav-pay-cycle").value === "만기지급" && $("sav-maturity").value.length >= 7) {
    $("sav-pay-months").value = String(Number($("sav-maturity").value.slice(5, 7)));
  }
};
["sav-principal", "sav-rate", "sav-monthly-pay", "sav-term"].forEach((id) => {
  $(id).oninput = calcSavingAnnualAuto;
});
$("sav-owner").onchange = () => {
  const o = $("sav-owner").value;
  const accs = getFilteredAccounts(o, "적금·예금");
  if (accs.length) $("sav-account").value = accs[0];
};
function openSavingModal() {
  populateAccountSelects();
  const defOwner = ownerFilter === "와이프" ? "와이프" : "나";
  $("saving-modal-title").textContent = "적금 · 예금 이자 추가";
  $("saving-edit-id").value = "";
  $("sav-owner").value = defOwner;
  const savAccs = getFilteredAccounts(defOwner, "적금·예금");
  if (savAccs.length) $("sav-account").value = savAccs[0];
  $("sav-name").value = "";
  $("sav-kind").value = "정기예금";
  $("sav-tax-mode").value = "일반과세";
  ["sav-principal", "sav-rate", "sav-monthly-pay", "sav-annual-int", "sav-maturity"].forEach((id) => $(id).value = "");
  $("sav-term").value = "12";
  $("sav-pay-cycle").value = "월지급";
  $("sav-pay-months").value = "ALL";
  toggleSavingInstallFields();
  $("saving-modal").classList.remove("hidden");
}
$("btn-add-saving").onclick = openSavingModal;
$("btn-add-saving-2").onclick = openSavingModal;
$("btn-close-saving").onclick = () => $("saving-modal").classList.add("hidden");
window.editSaving = (id) => {
  const s = (store.savings || []).find((x) => x.id === id);
  if (!s) return;
  populateAccountSelects();
  $("saving-modal-title").textContent = "적금 · 예금 이자 수정";
  $("saving-edit-id").value = s.id;
  $("sav-owner").value = s.owner || "나";
  if (s.account && store.accounts.includes(s.account)) $("sav-account").value = s.account;
  $("sav-name").value = s.name || "";
  $("sav-kind").value = s.kind || "정기예금";
  $("sav-tax-mode").value = s.taxMode || "일반과세";
  $("sav-principal").value = s.principal || "";
  $("sav-rate").value = s.rate || "";
  $("sav-monthly-pay").value = s.monthlyPay || "";
  $("sav-term").value = s.term || 12;
  $("sav-annual-int").value = s.annualInterest || 0;
  $("sav-pay-cycle").value = s.payCycle || "월지급";
  $("sav-pay-months").value = s.payMonths || "ALL";
  $("sav-maturity").value = s.maturityDate || "";
  toggleSavingInstallFields();
  $("saving-modal").classList.remove("hidden");
};
window.deleteSaving = (id) => {
  if (!confirm("이 적금/예금 이자 항목을 삭제하시겠습니까?")) return;
  store.savings = (store.savings || []).filter((x) => x.id !== id);
  saveStore();
};
$("btn-save-saving").onclick = () => {
  const id = $("saving-edit-id").value;
  const obj = {
    id: id || "sav" + Date.now(),
    owner: $("sav-owner").value || "나",
    account: $("sav-account").value || "적금·예금",
    name: $("sav-name").value.trim(),
    kind: $("sav-kind").value || "정기예금",
    taxMode: $("sav-tax-mode").value || "일반과세",
    principal: Number($("sav-principal").value || 0),
    rate: Number($("sav-rate").value || 0),
    monthlyPay: Number($("sav-monthly-pay").value || 0),
    term: Number($("sav-term").value || 12),
    annualInterest: Number($("sav-annual-int").value || 0),
    payCycle: $("sav-pay-cycle").value || "월지급",
    payMonths: $("sav-pay-months").value.trim() || "ALL",
    maturityDate: $("sav-maturity").value || ""
  };
  if (!obj.name) return showToast("상품명을 입력하세요.");
  if (obj.annualInterest <= 0 && obj.principal > 0 && obj.rate > 0) {
    obj.annualInterest = Math.round(obj.principal * (obj.rate / 100));
  }
  if (!Array.isArray(store.savings)) store.savings = [];
  if (id) {
    const idx = store.savings.findIndex((x) => x.id === id);
    if (idx > -1) store.savings[idx] = obj;
  } else {
    store.savings.unshift(obj);
  }
  $("saving-modal").classList.add("hidden");
  saveStore();
  showToast(`[${obj.owner}] '${obj.name}' 이자 항목이 저장되었습니다.`);
};

function openRebalModal(){
  const scoped=ownerFilter==="ALL"?(store.assets||[]):(store.assets||[]).filter(a=>getItemOwner(a)===ownerFilter);
  const t=scoped.reduce((s,a)=>s+Number(a.amount||0),0);
  const cs=["미국ETF","국내주식","배당주","코인","적금·예금","현금"];
  const cm={};
  scoped.forEach(a=>{cm[a.type]=(cm[a.type]||0)+Number(a.amount||0);});
  const scopeLbl=ownerFilter==="ALL"?"부부 통합":ownerFilter;
  $("rebal-body").innerHTML=`<div class="info-item highlight" style="margin-bottom:8px;"><div class="info-sub"><b>${scopeLbl}</b> 기준 금융자산 합계: <b>${fmtKRW(t)}</b></div></div>`+cs.map(c=>{
    const tw=Number(store.targetWeights[c]||0),cv=cm[c]||0,d=Math.round((t*tw/100)-cv);
    return `<div class="info-item" style="margin-bottom:8px;"><div class="modal-flex-row"><b class="mf-left">${c}</b><span class="mf-right" style="font-size:0.74rem;">현재 ${t?(cv/t*100).toFixed(1):0}% · 목표 <input class="tw-input" data-cat="${c}" type="number" value="${tw}" style="width:46px;padding:2px 4px;border:1px solid var(--border);"/>%</span></div><div class="info-sub">${d>=0?`<b class="txt-up">+${fmtKRW(d)} 매수</b>`:`<b class="txt-down">${fmtKRW(d)} 매도</b>`}</div></div>`;
  }).join("");
  $("rebal-modal").classList.remove("hidden");
}
$("btn-save-rebal").onclick=()=>{document.querySelectorAll(".tw-input").forEach(i=>{store.targetWeights[i.dataset.cat]=Number(i.value||0);});saveStore();openRebalModal();showToast("저장 완료");};
function getAccountTaxTag(accName) {
  const t = getAccountTaxType(accName);
  if (t === "ISA") return "ISA 비과세/9.9%";
  if (t === "연금저축펀드" || t === "IRP") return `${getShortTypeLabel(t)} 과세이연 0%`;
  if (t === "적금·예금") return "적금·예금 (이자 15.4%)";
  return "일반 15.4%";
}
function openAccountsModal() {
  editingAccountName = "";
  renderAccountsManageList();
  $("accounts-modal").classList.remove("hidden");
}
function renderAccountsManageList() {
  $("accounts-manage-list").innerHTML = store.accounts.map((a, idx) => {
    const m = getAccountMeta(a);
    const cnt = (store.assets || []).filter((x) => x.account === a).length;
    const safeName = a.replace(/'/g, "\\'");
    const nextOwner = m.owner === "나" ? "와이프" : "나";
    const isEditing = editingAccountName === a;
    const renameRow = isEditing
      ? `<div class="acc-rename-row">` +
        `<input type="text" class="acc-rename-input" id="acc-rename-inp-${idx}" value="${a.replace(/"/g, "&quot;")}" placeholder="새 계좌명 입력" />` +
        `<button type="button" class="btn-solid" style="padding:6px 10px;font-size:0.7rem;" onclick="confirmRenameAccount('${safeName}', ${idx})">저장</button>` +
        `<button type="button" class="btn-muted" style="padding:6px 8px;font-size:0.7rem;" onclick="cancelRenameAccount()">취소</button>` +
        `</div>`
      : "";
    return `<div class="info-item acc-item-col">` +
      `<div class="acc-item-top">` +
      `<div class="acc-item-info"><div class="info-title">${getOwnerBadgeHtml(m.owner)}${a}</div>` +
      `<div class="info-sub">${getAccountTaxTag(a)} · 보유 ${cnt}건</div></div>` +
      `<span class="acc-act-btns">` +
      `<button type="button" class="btn-acc-rename" onclick="startRenameAccount('${safeName}')">이름</button>` +
      `<button type="button" class="btn-owner-swap" onclick="toggleAccountOwner('${safeName}')">→${nextOwner}</button>` +
      `<button type="button" class="btn-del" onclick="deleteAccount('${safeName}')">삭제</button>` +
      `</span></div>` +
      `${renameRow}</div>`;
  }).join("");
  if (editingAccountName) {
    const idx = store.accounts.indexOf(editingAccountName);
    const inp = idx > -1 ? $("acc-rename-inp-" + idx) : null;
    if (inp) {
      inp.focus();
      inp.select();
      inp.onkeydown = (e) => {
        if (e.key === "Enter") confirmRenameAccount(editingAccountName, idx);
        else if (e.key === "Escape") cancelRenameAccount();
      };
    }
  }
}
window.startRenameAccount = (accName) => {
  editingAccountName = editingAccountName === accName ? "" : accName;
  renderAccountsManageList();
};
window.cancelRenameAccount = () => {
  editingAccountName = "";
  renderAccountsManageList();
};
window.confirmRenameAccount = (oldName, idx) => {
  const inp = $("acc-rename-inp-" + idx);
  if (!inp) return;
  const newName = inp.value.trim();
  if (!newName) return showToast("새 계좌 이름을 입력하세요.");
  if (newName === oldName) { editingAccountName = ""; renderAccountsManageList(); return; }
  if (store.accounts.includes(newName)) return showToast("이미 같은 이름의 계좌가 있습니다.");

  const pos = store.accounts.indexOf(oldName);
  if (pos === -1) return;
  const prevMeta = getAccountMeta(oldName);
  store.accounts[pos] = newName;
  if (!store.accountMeta) store.accountMeta = {};
  store.accountMeta[newName] = { owner: prevMeta.owner, taxType: prevMeta.taxType };
  delete store.accountMeta[oldName];

  (store.assets || []).forEach((a) => { if (a.account === oldName) a.account = newName; });
  (store.dca || []).forEach((d) => { if (d.account === oldName) d.account = newName; });
  (store.dividends || []).forEach((v) => { if (v.account === oldName) v.account = newName; });
  (store.savings || []).forEach((s) => { if (s.account === oldName) s.account = newName; });

  if (assetFilterAccount === oldName) assetFilterAccount = newName;
  if (dcaFilterAccount === oldName) dcaFilterAccount = newName;
  if (divFilterAccount === oldName) divFilterAccount = newName;

  editingAccountName = "";
  syncAssetsToDividends();
  syncAssetsToDca();
  saveStore();
  renderAccountsManageList();
  showToast(`계좌명이 '${newName}'(으)로 변경되었습니다.`);
};
window.toggleAccountOwner = (accName) => {
  if (!store.accountMeta) store.accountMeta = {};
  const m = getAccountMeta(accName);
  const nextOwner = m.owner === "나" ? "와이프" : "나";
  store.accountMeta[accName] = { ...m, owner: nextOwner };
  (store.assets || []).forEach((a) => { if (a.account === accName) a.owner = nextOwner; });
  (store.dca || []).forEach((d) => { if (d.account === accName) d.owner = nextOwner; });
  (store.dividends || []).forEach((v) => { if (v.account === accName) v.owner = nextOwner; });
  (store.savings || []).forEach((s) => { if (s.account === accName) s.owner = nextOwner; });
  syncAssetsToDividends();
  syncAssetsToDca();
  saveStore();
  renderAccountsManageList();
  showToast(`'${accName}' 명의가 [${nextOwner}](으)로 변경되었습니다.`);
};
$("btn-open-accounts").onclick = openAccountsModal;
$("btn-add-account").onclick = () => {
  const owner = $("input-new-account-owner").value || "나";
  const type = $("input-new-account-type").value || "일반계좌";
  let n = $("input-new-account").value.trim();
  const prefix = owner === "와이프" ? "와이프 · " : "";
  if (!n) {
    let idx = 1;
    while (store.accounts.includes(`${prefix}${type} ${idx}`)) idx++;
    n = `${prefix}${type} ${idx}`;
  } else {
    if (owner === "와이프" && !n.includes("와이프")) n = `와이프 · ${n}`;
    const u = n.toUpperCase();
    if (type === "ISA" && !u.includes("ISA")) n = `${n} (ISA)`;
    else if (type === "연금저축펀드" && !n.includes("연금") && !n.includes("연저펀")) n = `${n} (연금저축)`;
    else if (type === "IRP" && !u.includes("IRP")) n = `${n} (IRP)`;
    else if (type === "적금·예금" && !n.includes("적금") && !n.includes("예금") && !u.includes("CMA")) n = `${n} (적금·예금)`;
  }
  if (store.accounts.includes(n)) return showToast("이미 같은 이름의 계좌가 있습니다.");
  store.accounts.push(n);
  if (!store.accountMeta) store.accountMeta = {};
  store.accountMeta[n] = { owner, taxType: type };
  $("input-new-account").value = "";
  saveStore();
  renderAccountsManageList();
  showToast(`[${owner}] '${n}' 계좌가 생성되었습니다.`);
};
window.deleteAccount = (n) => {
  if (store.accounts.length <= 1) return showToast("최소 1개의 계좌는 유지해야 합니다.");
  const cnt = (store.assets || []).filter((x) => x.account === n).length;
  const sCnt = (store.savings || []).filter((x) => x.account === n).length;
  const msg = (cnt > 0 || sCnt > 0) ? `'${n}' 계좌와 연결된 보유종목 ${cnt}건·적금이자 ${sCnt}건·적립·배당 내역이 함께 삭제됩니다. 계속할까요?` : `'${n}' 계좌를 삭제할까요?`;
  if (!confirm(msg)) return;
  store.accounts = store.accounts.filter((a) => a !== n);
  if (store.accountMeta) delete store.accountMeta[n];
  store.assets = store.assets.filter((a) => a.account !== n);
  store.dca = store.dca.filter((d) => d.account !== n);
  store.dividends = store.dividends.filter((v) => v.account !== n);
  store.savings = (store.savings || []).filter((s) => s.account !== n);
  if (assetFilterAccount === n) assetFilterAccount = "ALL";
  if (dcaFilterAccount === n) dcaFilterAccount = "ALL";
  if (divFilterAccount === n) divFilterAccount = "ALL";
  saveStore();
  renderAccountsManageList();
  showToast(`'${n}' 계좌가 삭제되었습니다.`);
};
const openGoalModal=()=>{$("input-goal-name").value=store.goalName||"은퇴 자금 목표";$("input-goal-target").value=store.goalTarget||200000000;$("goal-modal").classList.remove("hidden");};
function calcMonthlyDcaTotalKrw() {
  const activeDcas = (store.dca || []).filter((d) => d && d.active && Number(d.daily || 0) > 0);
  let sumMonthly = 0;
  activeDcas.forEach((d) => {
    const runsPerYr = getDcaRunsPerYear(d.schedule);
    const monthlyRuns = runsPerYr / 12;
    if (d.mode === "shares") {
      const linked = (d.assetId ? (store.assets || []).find((a) => a.id === d.assetId) : null)
        || (store.assets || []).find((a) => a.account === d.account && a.name === (d.stock || d.name));
      const unitP = linked ? Number(linked.cur || linked.avg || 0) : 0;
      sumMonthly += Number(d.daily || 0) * unitP * monthlyRuns;
    } else {
      sumMonthly += Number(d.daily || 0) * monthlyRuns;
    }
  });
  return Math.round(sumMonthly);
}

function openGoalDetailModal() {
  const allT = calcTotals("ALL");
  const curVal = allT.netWorth;
  const tg = Number(store.goalTarget || 0);
  const remain = Math.max(0, tg - curVal);
  const monthlyDiv = Math.round(allT.monthlyIncomeAfter || 0);
  const monthlyDca = calcMonthlyDcaTotalKrw();
  const monthlyInflow = monthlyDiv + monthlyDca;

  // 1) 순수 적립 + 배당 기준 (수익률 0% 보수적)
  let mSimple = 0;
  if (curVal < tg) {
    mSimple = monthlyInflow > 0 ? Math.ceil(remain / monthlyInflow) : null;
  }
  // 2) 복리 수익률 반영 (현재 수익률 기반, 최소 4% ~ 최대 12% 현실적 범위)
  const estRate = Math.max(4, Math.min(12, allT.totalPct > 0 ? allT.totalPct : 6));
  const mr = Math.pow(1 + estRate / 100, 1 / 12) - 1;
  let mComp = 0;
  if (curVal < tg) {
    let bal = curVal;
    mComp = null;
    for (let m = 1; m <= 600; m++) {
      bal = bal * (1 + mr) + monthlyInflow;
      if (bal >= tg) { mComp = m; break; }
    }
  }
  const fmtDur = (months) => {
    if (months === 0) return "달성 완료 🎉";
    if (months === null) return "자동적립/배당 입력 필요";
    const yrs = Math.floor(months / 12), mos = months % 12;
    const dt = new Date();
    dt.setMonth(dt.getMonth() + months);
    const durTxt = yrs > 0 ? (mos > 0 ? `${yrs}년 ${mos}개월` : `${yrs}년`) : `${mos}개월`;
    return `${durTxt} (${dt.getFullYear()}년 ${dt.getMonth() + 1}월)`;
  };
  const pct = tg > 0 ? Math.min(100, Math.round((curVal / tg) * 100)) : 0;

  $("gd-title").textContent = `${store.goalName || "나의 목표"} · 달성 예측`;
  $("goal-detail-body").innerHTML =
    `<div class="info-list">` +
    `<div class="info-item highlight">` +
    `<div class="info-title">예상 달성 시점 (복리 연 ${estRate.toFixed(1)}% 가정)</div>` +
    `<div class="info-big">${fmtDur(mComp)}</div>` +
    `<div class="info-sub">달성률 <b>${pct}%</b> · 남은 금액 <b>${fmtKRW(remain)}</b></div>` +
    `</div>` +
    `<div class="goal-pred-grid">` +
    `<div class="goal-pred-cell"><div class="goal-pred-lbl">현재 순자산</div><div class="goal-pred-val">${fmtEok(curVal)}</div></div>` +
    `<div class="goal-pred-cell"><div class="goal-pred-lbl">목표 금액</div><div class="goal-pred-val">${fmtEok(tg)}</div></div>` +
    `<div class="goal-pred-cell"><div class="goal-pred-lbl">월 자동적립</div><div class="goal-pred-val">${fmtKRW(monthlyDca)}</div></div>` +
    `<div class="goal-pred-cell"><div class="goal-pred-lbl">월 배당·이자(세후)</div><div class="goal-pred-val">${fmtKRW(monthlyDiv)}</div></div>` +
    `</div>` +
    `<div class="info-item">` +
    `<div class="info-title">단순 적립+배당 기준 (수익률 0% 보수적)</div>` +
    `<div class="info-sub">월 총 유입 <b>${fmtKRW(monthlyInflow)}</b> 기준 → <b>${fmtDur(mSimple)}</b></div>` +
    `</div>` +
    `</div>`;
  $("goal-detail-modal").classList.remove("hidden");
}
$("btn-goal-detail").onclick = openGoalDetailModal;
if ($("btn-goal-card")) $("btn-goal-card").onclick = openGoalDetailModal;
$("btn-gd-edit").onclick=()=>{$("goal-detail-modal").classList.add("hidden");openGoalModal();};$("btn-save-goal").onclick=()=>{const v=Number($("input-goal-target").value||0);if(v<=0)return;store.goalName=$("input-goal-name").value.trim()||"은퇴 자금 목표";store.goalTarget=v;$("goal-modal").classList.add("hidden");saveStore();};
let retCompareGroup = "stock"; // stock | row
let retCompareSort = "pctDesc"; // pctDesc | pctAsc | profitDesc
let nwPeriod = "30"; // 7 | 30 | all

window.setRetCompareGroup = (g) => { retCompareGroup = g; renderReturnsCompareBody(); };
window.setRetCompareSort = (s) => { retCompareSort = s; renderReturnsCompareBody(); };
window.openReturnsCompareModal = () => {
  renderReturnsCompareBody();
  $("returns-modal").classList.remove("hidden");
};

function renderReturnsCompareBody() {
  const { totalAsset, totalProfit, principalSum, totalPct } = calcTotals();
  const scoped = (ownerFilter === "ALL" ? (store.assets || []) : (store.assets || []).filter((a) => getItemOwner(a) === ownerFilter))
    .filter((a) => a && a.type !== "현금" && a.type !== "적금·예금");
  const scopeLbl = ownerFilter === "ALL" ? "부부 통합" : ownerFilter;
  const pCls = totalProfit > 0 ? "txt-up" : (totalProfit < 0 ? "txt-down" : "");

  let rows = [];
  if (retCompareGroup === "stock") {
    const map = {};
    scoped.forEach((a) => {
      const k = a.ticker ? "tk_" + tickerBaseSym(a.ticker) : "nm_" + String(a.name || "").trim().toLowerCase();
      if (!map[k]) map[k] = { name: a.name, ticker: a.ticker || "", amount: 0, principal: 0, accounts: new Set() };
      const amt = Number(a.amount || 0);
      const pct = Number(a.pnlPct || 0);
      const princ = pct === -100 ? amt : amt / (1 + pct / 100);
      map[k].amount += amt;
      map[k].principal += princ;
      map[k].accounts.add(a.account.replace(/^와이프 · /, ""));
    });
    rows = Object.values(map).map((g) => {
      const profit = g.amount - g.principal;
      const pct = g.principal > 0 ? (profit / g.principal) * 100 : 0;
      return { name: g.name, sub: `${[...g.accounts].join(", ")}`, amount: g.amount, profit, pct };
    });
  } else {
    rows = scoped.map((a) => {
      const amt = Number(a.amount || 0);
      const pct = Number(a.pnlPct || 0);
      const princ = pct === -100 ? amt : amt / (1 + pct / 100);
      return { name: a.name, sub: `${getOwnerBadgeHtml(getItemOwner(a))}${a.account.replace(/^와이프 · /, "")}`, amount: amt, profit: amt - princ, pct };
    });
  }

  if (retCompareSort === "pctDesc") rows.sort((a, b) => b.pct - a.pct);
  else if (retCompareSort === "pctAsc") rows.sort((a, b) => a.pct - b.pct);
  else rows.sort((a, b) => b.profit - a.profit);

  const maxAbs = Math.max(1, ...rows.map((r) => Math.abs(r.pct)));
  const ctrlHtml =
    `<div class="ret-ctrl-bar">` +
    `<div class="tm-seg">` +
    `<button type="button" class="tm-seg-btn ${retCompareGroup === "stock" ? "active" : ""}" onclick="setRetCompareGroup('stock')">종목별 합산</button>` +
    `<button type="button" class="tm-seg-btn ${retCompareGroup === "row" ? "active" : ""}" onclick="setRetCompareGroup('row')">계좌별</button>` +
    `</div>` +
    `<div class="tm-seg">` +
    `<button type="button" class="tm-seg-btn ${retCompareSort === "pctDesc" ? "active" : ""}" onclick="setRetCompareSort('pctDesc')">수익률↑</button>` +
    `<button type="button" class="tm-seg-btn ${retCompareSort === "pctAsc" ? "active" : ""}" onclick="setRetCompareSort('pctAsc')">수익률↓</button>` +
    `<button type="button" class="tm-seg-btn ${retCompareSort === "profitDesc" ? "active" : ""}" onclick="setRetCompareSort('profitDesc')">손익순</button>` +
    `</div></div>`;

  const barsHtml = rows.length
    ? rows.map((r, idx) => {
        const isUp = r.pct >= 0;
        const wPct = Math.min(100, Math.max(4, Math.round((Math.abs(r.pct) / maxAbs) * 100)));
        const cls = r.pct > 0 ? "txt-up" : (r.pct < 0 ? "txt-down" : "");
        return `<div class="ret-bar-item">` +
          `<div class="ret-bar-top"><span class="ret-bar-name">${idx + 1}. ${r.name}</span><span class="ret-bar-pct ${cls}">${r.pct >= 0 ? "+" : ""}${r.pct.toFixed(1)}%</span></div>` +
          `<div class="ret-bar-track"><div class="ret-bar-fill ${isUp ? "up" : "down"}" style="width:${wPct}%;"></div></div>` +
          `<div class="ret-bar-sub"><span>${r.sub}</span><span>평가 ${fmtManShort(r.amount)} · <b class="${cls}">${r.profit >= 0 ? "+" : ""}${fmtManShort(r.profit)}</b></span></div>` +
          `</div>`;
      }).join("")
    : `<div class="empty-box">비교할 주식·ETF 종목이 없습니다.</div>`;

  $("returns-body").innerHTML =
    `<div class="info-item highlight" style="margin-bottom:10px;"><div class="info-sub"><b>${scopeLbl}</b> · 원금 ${fmtKRW(principalSum)} · 평가 ${fmtKRW(totalAsset)}<br/>총 손익 <b class="${pCls}">${totalProfit >= 0 ? "+" : ""}${fmtKRW(totalProfit)} (${totalPct >= 0 ? "+" : ""}${totalPct.toFixed(1)}%)</b></div></div>` +
    ctrlHtml +
    `<div class="info-list" style="max-height:320px;overflow-y:auto;">${barsHtml}</div>`;
}



window.setNwPeriod = (p) => { nwPeriod = p; renderNetWorthModal(); };
window.openNetWorthModal = () => {
  recordHistorySnapshot();
  renderNetWorthModal();
  $("networth-modal").classList.remove("hidden");
};

function renderNetWorthModal() {
  const allH = [...(store.history || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const slice = nwPeriod === "7" ? allH.slice(-7) : (nwPeriod === "30" ? allH.slice(-30) : allH);
  const latest = slice[slice.length - 1] || { date: new Date().toISOString().slice(0, 10), value: 0, finValue: 0, reEquity: 0 };
  const first = slice[0] || latest;
  const diff = Number(latest.value || 0) - Number(first.value || 0);
  const diffPct = Number(first.value || 0) > 0 ? (diff / Number(first.value)) * 100 : 0;
  const diffCls = diff > 0 ? "txt-up" : (diff < 0 ? "txt-down" : "");

  const W = 360, H = 156, padL = 44, padR = 12, padT = 16, padB = 24;
  const cw = W - padL - padR, ch = H - padT - padB;
  const vals = slice.map((h) => Number(h.value || 0));
  const minV = Math.min(...vals), maxV = Math.max(...vals);
  const span = Math.max(1, maxV - minV);
  const yPadMin = minV - span * 0.12;
  const yPadMax = maxV + span * 0.12;
  const ySpan = Math.max(1, yPadMax - yPadMin);
  const xOf = (i) => padL + (slice.length <= 1 ? cw / 2 : (i / (slice.length - 1)) * cw);
  const yOf = (v) => padT + ch - ((v - yPadMin) / ySpan) * ch;

  let svgInner = "";
  for (let g = 0; g <= 3; g++) {
    const y = padT + (ch / 3) * g;
    const vLbl = yPadMax - (ySpan / 3) * g;
    svgInner += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>`;
    svgInner += `<text x="${padL - 5}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9" fill="var(--text-muted)">${fmtManShort(vLbl)}</text>`;
  }
  if (slice.length >= 2) {
    const pts = slice.map((h, i) => `${xOf(i).toFixed(1)},${yOf(Number(h.value || 0)).toFixed(1)}`).join(" ");
    const area = `${xOf(0).toFixed(1)},${(padT + ch).toFixed(1)} ${pts} ${xOf(slice.length - 1).toFixed(1)},${(padT + ch).toFixed(1)}`;
    svgInner += `<polygon fill="rgba(79, 70, 229, 0.14)" points="${area}"/>`;
    svgInner += `<polyline fill="none" stroke="#4f46e5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/>`;
  }
  slice.forEach((h, i) => {
    const cx = xOf(i), cy = yOf(Number(h.value || 0));
    const isEnd = i === slice.length - 1;
    svgInner += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isEnd ? 4 : 2.3}" fill="${isEnd ? "#4f46e5" : "#818cf8"}" stroke="#fff" stroke-width="1.2"/>`;
  });
  if (slice.length) {
    svgInner += `<text x="${padL}" y="${H - 6}" text-anchor="start" font-size="9" fill="var(--text-muted)">${String(first.date).slice(5)}</text>`;
    if (slice.length > 1) {
      svgInner += `<text x="${W - padR}" y="${H - 6}" text-anchor="end" font-size="9" fill="var(--text-muted)">${String(latest.date).slice(5)}</text>`;
    }
  }

  const histRows = [...slice].reverse().map((h, idx, arr) => {
    const prev = arr[idx + 1];
    const dlt = prev ? Number(h.value || 0) - Number(prev.value || 0) : 0;
    const dCls = dlt > 0 ? "txt-up" : (dlt < 0 ? "txt-down" : "");
    const dTxt = prev ? `${dlt >= 0 ? "+" : ""}${fmtManShort(dlt)}` : "기준일";
    return `<div class="nw-hist-row">` +
      `<div><b>${h.date}</b><div style="font-size:0.64rem;color:var(--text-muted);">금융 ${fmtManShort(h.finValue || 0)} · 부동산 ${fmtManShort(h.reEquity || 0)}</div></div>` +
      `<div style="text-align:right;"><b>${fmtKRW(h.value || 0)}</b><div class="${dCls}" style="font-size:0.68rem;font-weight:800;">${dTxt}</div></div>` +
      `</div>`;
  }).join("");

  $("networth-body").innerHTML =
    `<div class="nw-period-bar">` +
    `<div class="tm-seg">` +
    `<button type="button" class="tm-seg-btn ${nwPeriod === "7" ? "active" : ""}" onclick="setNwPeriod('7')">7일</button>` +
    `<button type="button" class="tm-seg-btn ${nwPeriod === "30" ? "active" : ""}" onclick="setNwPeriod('30')">30일</button>` +
    `<button type="button" class="tm-seg-btn ${nwPeriod === "all" ? "active" : ""}" onclick="setNwPeriod('all')">전체 (${allH.length}일)</button>` +
    `</div></div>` +
    `<div class="nw-summary-grid">` +
    `<div><div class="nw-s-lbl">현재 순자산</div><div class="nw-s-val">${fmtEok(latest.value || 0)}</div></div>` +
    `<div><div class="nw-s-lbl">기간 변동</div><div class="nw-s-val ${diffCls}">${diff >= 0 ? "+" : ""}${fmtManShort(diff)}</div></div>` +
    `<div><div class="nw-s-lbl">변동률</div><div class="nw-s-val ${diffCls}">${diffPct >= 0 ? "+" : ""}${diffPct.toFixed(2)}%</div></div>` +
    `</div>` +
    `<div class="nw-chart-box"><svg class="nw-svg" viewBox="0 0 ${W} ${H}">${svgInner}</svg></div>` +
    `<div class="nw-hist-list">${histRows || `<div class="empty-box">기록된 순자산 내역이 없습니다.</div>`}</div>`;
}
if ($("btn-networth-history")) $("btn-networth-history").onclick = () => window.openNetWorthModal();
$("btn-open-sheet-link").onclick=()=>window.open(`https://docs.google.com/spreadsheets/d/${DEFAULTS.spreadsheetId}/edit`,"_blank");$("btn-sheet-sync").onclick=syncNow;
const openAssetModal=()=>{
  populateAccountSelects();
  const defAccs=getFilteredAccounts(ownerFilter,assetFilterType);
  const initAcc=assetFilterAccount!=="ALL"&&store.accounts.includes(assetFilterAccount)?assetFilterAccount:(defAccs[0]||store.accounts[0]||"일반계좌");
  if(initAcc)$("asset-account").value=initAcc;
  $("asset-modal-title").textContent="보유 종목 추가";
  $("asset-edit-id").value="";
  ["asset-ticker-q","asset-ticker","asset-name","asset-qty","asset-avg","asset-cur","asset-amount","asset-pnl"].forEach(id=>$(id).value="");
  $("ticker-results").classList.add("hidden");
  updateAssetTickerStatus();
  $("asset-modal").classList.remove("hidden");
};
$("btn-add-asset").onclick=openAssetModal;$("btn-add-asset-2").onclick=openAssetModal;$("btn-close-asset").onclick=()=>$("asset-modal").classList.add("hidden");
$("btn-save-asset").onclick=async()=>{
  const saveBtn=$("btn-save-asset");
  if(saveBtn&&saveBtn.dataset.busy==="1")return;
  const id=$("asset-edit-id").value;
  const prev=id?store.assets.find(x=>x.id===id):null;
  const type=$("asset-type").value;
  const rawName=$("asset-name").value.trim();
  const rawQ=$("asset-ticker-q").value.trim();
  const rawTk=$("asset-ticker").value.trim();
  const name=rawName||rawQ;
  const amount=Number($("asset-amount").value||0);
  if(!name||amount<=0)return showToast("종목명과 평가 금액 입력");

  if(saveBtn){saveBtn.dataset.busy="1";saveBtn.disabled=true;}
  try {
  let finalTicker=normTickerSym(rawTk);
  let resolvedInfo=null;
  if(type!=="현금"&&type!=="적금·예금"){
    const needAuto=!finalTicker||/^\d{6}$/.test(finalTicker)||/[\u3131-\uD79D]/.test(finalTicker);
    if(needAuto){
      if(cfg.url)showToast("티커(.KS/.KQ) 자동 확인 중...");
      resolvedInfo=await ensureTickerResolved(rawTk||rawQ,name,type);
      if(resolvedInfo&&resolvedInfo.ticker){
        finalTicker=normTickerSym(resolvedInfo.ticker);
        $("asset-ticker").value=finalTicker;
        updateAssetTickerStatus();
      }
    }
  }

  let curVal=Number($("asset-cur").value||0);
  let qtyVal=Number($("asset-qty").value||0);
  let avgVal=Number($("asset-avg").value||0);
  let pnlVal=Number($("asset-pnl").value||0);
  let dayChgVal=undefined;
  if(resolvedInfo&&resolvedInfo.price!=null&&resolvedInfo.price>0){
    const krwP=resolvedInfo.currency==="USD"?Math.round(resolvedInfo.price*(cfg.fxRate||1390)):Math.round(resolvedInfo.price);
    if(curVal<=0){ curVal=krwP; }
    if(resolvedInfo.dayChgPct!=null&&!isNaN(resolvedInfo.dayChgPct)) dayChgVal=Number(resolvedInfo.dayChgPct.toFixed(2));
  }
  const sameTk=prev&&isSameTicker(prev.ticker,finalTicker);
  const o={
    ...(prev||{}),
    id:id||"a"+Date.now(),
    owner:getAccountOwner($("asset-account").value),
    account:$("asset-account").value,
    ticker:finalTicker,
    name:name,
    type:type,
    qty:qtyVal,
    avg:avgVal,
    cur:curVal,
    amount:amount,
    pnlPct:pnlVal,
    dayChgPct:dayChgVal!==undefined?dayChgVal:(sameTk?prev.dayChgPct:undefined)
  };
  const prevEligible=prev?isAssetDivEligible(prev):false;
  const nextEligible=isAssetDivEligible(o);
  if(id){const i=store.assets.findIndex(x=>x.id===id);if(i>-1)store.assets[i]=o;}
  else store.assets.unshift(o);
  $("asset-modal").classList.add("hidden");
  syncAssetsToDividends();
  syncAssetsToDca();
  saveStore();
  if(prev&&prevEligible&&!nextEligible){
    showToast(`'${o.name}' 배당 연동이 자동 해제(삭제)되었습니다.`);
  }else if(nextEligible&&o.ticker&&(!prev||!sameTk||!prevEligible)){
    showToast(`티커 [${o.ticker}] 자동 입력 · 배당 조회 중...`);
    refreshDividends(true);
  }else if(nextEligible&&!o.ticker){
    showToast(`'${o.name}' 저장됨 (원격 조회 실패 · 온라인 시 자동 재확인)`);
  }
  } finally {
    if(saveBtn){saveBtn.dataset.busy="0";saveBtn.disabled=false;}
  }
};
$("dca-mode").onchange=updateDcaModeLabels;
$("btn-add-dca").onclick=()=>{
  populateAccountSelects();
  const defAccs=getFilteredAccounts(ownerFilter,dcaFilterType);
  const initAcc=dcaFilterAccount!=="ALL"&&store.accounts.includes(dcaFilterAccount)?dcaFilterAccount:(defAccs[0]||store.accounts[0]||"일반계좌");
  if(initAcc)$("dca-account").value=initAcc;
  $("dca-account").onchange=()=>populateDcaStockList("");
  $("dca-asset-id").value="";
  $("dca-ticker").value="";
  populateDcaStockList("");
  $("dca-modal-title").textContent="자동 적립 추가";
  $("dca-edit-id").value="";
  $("dca-mode").value="amount";
  updateDcaModeLabels();
  ["dca-stock","dca-daily","dca-total"].forEach(id=>$(id).value="");
  parseDcaScheduleToForm({ freq: "daily_weekday", time: "08:00", weekday: "월", monthday: 25 });
  $("dca-modal").classList.remove("hidden");
};$("btn-close-dca").onclick=()=>$("dca-modal").classList.add("hidden");
$("btn-save-dca").onclick=()=>{
  const id=$("dca-edit-id").value;
  const mode=$("dca-mode").value||"amount";
  const acc=$("dca-account").value;
  const stock=$("dca-stock").value.trim();
  const daily=Number($("dca-daily").value||0);
  if(!stock||daily<=0)return showToast("종목명과 1회 적립 수량/금액을 입력하세요");
  let assetId=$("dca-asset-id").value||"";
  let ticker=$("dca-ticker").value||"";
  if(assetId){
    const la=(store.assets||[]).find(a=>a.id===assetId);
    if(!la||la.account!==acc||la.name.trim().toLowerCase()!==stock.toLowerCase()){ assetId=""; ticker=""; }
  }
  if(!assetId){
    const match=(store.assets||[]).find(a=>a.account===acc&&(a.name.trim().toLowerCase()===stock.toLowerCase()||(ticker&&a.ticker&&isSameTicker(a.ticker,ticker))));
    if(match){ assetId=match.id; ticker=match.ticker||ticker; }
  }
  const o={
    id:id||"d"+Date.now(),
    owner:getAccountOwner(acc),
    account:acc,
    assetId:assetId||undefined,
    ticker:ticker||"",
    stock:stock,
    name:stock,
    mode:mode,
    freq:($("dca-freq")&&$("dca-freq").value)||"daily_weekday",
    time:($("dca-time")&&$("dca-time").value)||"08:00",
    weekday:($("dca-weekday")&&$("dca-weekday").value)||"월",
    monthday:Number(($("dca-monthday")&&$("dca-monthday").value)||25),
    schedule:buildDcaScheduleText(($("dca-freq")&&$("dca-freq").value)||"daily_weekday",($("dca-time")&&$("dca-time").value)||"08:00",($("dca-weekday")&&$("dca-weekday").value)||"월",Number(($("dca-monthday")&&$("dca-monthday").value)||25)),
    daily:daily,
    total:Number($("dca-total").value||0),
    months:Number($("dca-months").value||12),
    active:true
  };
  if(!o.assetId)delete o.assetId;
  if(id){const i=store.dca.findIndex(x=>x.id===id);if(i>-1){const wasUnset=Number(store.dca[i].daily||0)<=0;o.active=wasUnset?true:store.dca[i].active;store.dca[i]=o;}}
  else store.dca.unshift(o);
  $("dca-modal").classList.add("hidden");
  saveStore();
};
$("btn-add-div").onclick=()=>{populateAccountSelects();$("div-modal-title").textContent="배당 종목 추가";$("div-edit-id").value="";$("div-ticker").value="";$("div-name").value="";$("div-months").value="ALL";$("div-monthly").value="";$("div-exdate").value="";$("div-paydate").value="";updateDivTickerStatus();const nEl=$("div-link-note");if(nEl){nEl.classList.remove("hidden");nEl.textContent="종목명만 입력해도 티커(.KS/.KQ)가 자동 입력되며, 보유 자산과 같으면 자동 연동됩니다.";}$("div-modal").classList.remove("hidden");};$("btn-close-div").onclick=()=>$("div-modal").classList.add("hidden");
$("btn-save-div").onclick=async()=>{
  const id=$("div-edit-id").value;
  const prev=id?store.dividends.find(x=>x.id===id):null;
  const acc=$("div-account").value;
  let ticker=normTickerSym($("div-ticker").value.trim());
  const name=$("div-name").value.trim();
  if(!name)return showToast("종목명을 입력하세요");

  const needAuto=!ticker||/^\d{6}$/.test(ticker)||/[\u3131-\uD79D]/.test(ticker);
  if(needAuto){
    const r=await ensureTickerResolved(ticker,name,"배당주");
    if(r&&r.ticker){
      ticker=normTickerSym(r.ticker);
      $("div-ticker").value=ticker;
      updateDivTickerStatus();
    }
  }

  // 계좌·티커·종목명으로 일치하는 배당 대상 보유 자산 자동 매칭
  const matchAsset=(store.assets||[]).find(a=>isAssetDivEligible(a)&&a.account===acc&&((ticker&&a.ticker&&isSameTicker(a.ticker,ticker))||String(a.name||"").trim().toLowerCase()===name.toLowerCase()));
  let linkedId=prev?prev.assetId:undefined;
  let detachedNote="";
  if(prev&&prev.assetId){
    const linkedAsset=(store.assets||[]).find(a=>a.id===prev.assetId);
    const stillMatches=linkedAsset&&isAssetDivEligible(linkedAsset)&&linkedAsset.account===acc&&String(linkedAsset.name||"").trim().toLowerCase()===name.toLowerCase()&&((!ticker&&!linkedAsset.ticker)||isSameTicker(linkedAsset.ticker,ticker));
    if(!stillMatches){
      linkedId=matchAsset?matchAsset.id:undefined;
      if(!linkedId)detachedNote=" (수동 항목으로 분리됨)";
    }
  }else if(matchAsset){
    linkedId=matchAsset.id;
    store.excludedDivAssetIds=(store.excludedDivAssetIds||[]).filter(x=>x!==matchAsset.id);
  }

  const o={
    ...(prev||{}),
    id:id||"v"+Date.now(),
    assetId:linkedId,
    owner:getAccountOwner(acc),
    account:acc,
    ticker:ticker,
    name:name,
    cycle:$("div-cycle").value.trim()||"월 배당",
    months:$("div-months").value.trim()||"ALL",
    monthly:Number($("div-monthly").value||0),
    exDivDate:$("div-exdate").value||"",
    payDate:$("div-paydate").value||""
  };
  if(!o.assetId)delete o.assetId;
  if(id){const i=store.dividends.findIndex(x=>x.id===id);if(i>-1)store.dividends[i]=o;}
  else store.dividends.unshift(o);
  $("div-modal").classList.add("hidden");
  saveStore();
  if(detachedNote)showToast("배당 수정 완료"+detachedNote);
  else if(linkedId&&(!prev||prev.assetId!==linkedId))showToast("보유 자산과 자동 연동되었습니다.");
};
function openSettings(){$("input-url").value=cfg.url||"";$("input-token").value=cfg.token||"";$("input-fx").value=cfg.fxRate||1390;$("input-molit-key").value=cfg.molitKey||"";$("settings-modal").classList.remove("hidden");}
$("btn-open-settings").onclick=openSettings;$("btn-close-cfg").onclick=()=>$("settings-modal").classList.add("hidden");
$("btn-save-cfg").onclick=()=>{cfg={url:$("input-url").value.trim(),token:$("input-token").value.trim(),fxRate:Number($("input-fx").value||1390),molitKey:$("input-molit-key").value.trim()};localStorage.setItem(CFG_KEY,JSON.stringify(cfg));$("settings-modal").classList.add("hidden");renderAll();showToast("저장 완료");};
$("btn-test-conn").onclick=pullFromSheet;$("btn-push-conn").onclick=()=>pushToSheet(false);
function getCapFilesystem() {
  return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem ? window.Capacitor.Plugins.Filesystem : null;
}
function getCapShare() {
  return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share ? window.Capacitor.Plugins.Share : null;
}
function makeBackupFilename() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `자산관리-백업-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}.json`;
}
function setBackupStatus(msg) {
  const el = $("backup-status-banner");
  if (!el) return;
  if (!msg) { el.classList.add("hidden"); el.textContent = ""; return; }
  el.textContent = msg;
  el.classList.remove("hidden");
}
function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopyText(text));
  }
  return Promise.resolve(fallbackCopyText(text));
}
function fallbackCopyText(text) {
  try {
    const ta = $("backup-json-text");
    if (ta) {
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      return document.execCommand("copy");
    }
  } catch (e) {}
  return false;
}
function applyBackupJsonString(rawText) {
  const txt = String(rawText || "").trim();
  if (!txt) return showToast("복원할 백업 파일을 선택하거나 텍스트를 붙여넣으세요.");
  try {
    const parsed = JSON.parse(txt);
    if (!parsed || typeof parsed !== "object" || (!Array.isArray(parsed.assets) && !Array.isArray(parsed.accounts))) {
      return showToast("올바른 자산 관리 어플 백업 파일(.json)이 아닙니다.");
    }
    store = parsed;
    normalizeStore();
    syncAssetsToDividends();
    syncAssetsToDca();
    saveStore();
    $("backup-modal").classList.add("hidden");
    $("settings-modal").classList.add("hidden");
    showToast("백업 데이터 복원 완료!");
  } catch (e) {
    showToast("JSON 형식이 올바르지 않습니다. 백업 파일을 다시 확인해 주세요.");
  }
}

// 네이티브 파일 내보내기 (Android APK: Documents 폴더에 실제 .json 파일 생성 / 웹: 브라우저 다운로드)
async function exportBackupFile() {
  const txt = $("backup-json-text").value || JSON.stringify(store, null, 2);
  const fname = makeBackupFilename();
  const fs = getCapFilesystem();
  const capShare = getCapShare();

  if (fs) {
    try {
      await fs.writeFile({
        path: fname,
        data: txt,
        directory: "DOCUMENTS",
        encoding: "utf8",
        recursive: true
      });
      setBackupStatus(`✅ 기기 저장 완료: 내 파일 > 문서(Documents) > ${fname}`);
      showToast(`파일 내보내기 완료! (문서/${fname})`);
      return;
    } catch (errDoc) {
      // 일부 구형 기기에서 DOCUMENTS 권한 제한 시 CACHE에 생성 후 네이티브 공유 시트로 저장
      try {
        await fs.writeFile({ path: fname, data: txt, directory: "CACHE", encoding: "utf8" });
        const uriRes = await fs.getUri({ path: fname, directory: "CACHE" });
        if (capShare && uriRes && uriRes.uri) {
          setBackupStatus(`📤 저장 위치를 선택해 주세요: ${fname}`);
          await capShare.share({ title: "자산 관리 어플 백업", text: fname, url: uriRes.uri, dialogTitle: "백업 파일 저장 / 공유" });
          return;
        }
      } catch (errCache) {}
      setBackupStatus("파일 생성 권한 오류: [파일 공유] 또는 [복사] 버튼을 이용해 주세요.");
      showToast("파일 생성 실패: [파일 공유]를 이용해 주세요.");
      return;
    }
  }

  // 일반 웹 브라우저 다운로드
  try {
    const blob = new Blob([txt], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setBackupStatus(`✅ 브라우저 다운로드 폴더로 내보냈습니다: ${fname}`);
    showToast(`파일 내보내기 완료 (${fname})`);
  } catch (e) {
    showToast("파일 저장 실패: [복사] 버튼을 이용해 주세요.");
  }
}

// 네이티브 파일 공유 (실제 .json 파일 첨부 공유: 카톡/드라이브/메일/내 파일)
async function shareBackupFile() {
  const txt = $("backup-json-text").value || JSON.stringify(store, null, 2);
  const fname = makeBackupFilename();
  const fs = getCapFilesystem();
  const capShare = getCapShare();

  if (fs && capShare) {
    try {
      await fs.writeFile({ path: fname, data: txt, directory: "CACHE", encoding: "utf8" });
      const uriRes = await fs.getUri({ path: fname, directory: "CACHE" });
      await capShare.share({
        title: "자산 관리 어플 백업",
        text: "자산 관리 어플 백업 파일(.json)",
        url: uriRes.uri,
        dialogTitle: "백업 파일 공유 / 저장"
      });
      setBackupStatus(`📤 백업 파일 공유 완료: ${fname}`);
      return;
    } catch (e) {}
  }

  if (navigator.share) {
    try {
      const file = new File([txt], fname, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ title: "자산 관리 어플 백업", files: [file] });
        return;
      }
      await navigator.share({ title: "자산 관리 어플 백업", text: txt });
      return;
    } catch (e) {}
  }
  copyTextSafe(txt).then(() => showToast("공유 미지원 환경: 클립보드에 복사되었습니다."));
}

// Android 기기 Documents 폴더에 저장된 백업 파일 목록 자동 탐색 (원터치 복원)
async function loadSavedBackupFilesList() {
  const box = $("backup-saved-files");
  if (!box) return;
  const fs = getCapFilesystem();
  if (!fs) { box.classList.add("hidden"); box.innerHTML = ""; return; }
  try {
    const res = await fs.readdir({ path: "", directory: "DOCUMENTS" });
    const list = (res && res.files ? res.files : [])
      .map((f) => (typeof f === "string" ? f : f.name))
      .filter((name) => name && name.endsWith(".json") && (name.includes("백업") || name.includes("myhub")))
      .sort()
      .reverse()
      .slice(0, 8);
    if (!list.length) {
      box.classList.add("hidden");
      box.innerHTML = "";
      return;
    }
    box.classList.remove("hidden");
    box.innerHTML = `<div style="font-size:0.68rem;font-weight:800;color:var(--text-muted);margin-bottom:2px;">문서(Documents) 폴더에 저장된 백업 파일 (원터치 복원)</div>` +
      list.map((fn) => {
        const safe = fn.replace(/'/g, "\\'");
        return `<div class="backup-file-row"><span class="backup-file-name">📄 ${fn}</span><button type="button" class="btn-solid" style="padding:4px 10px;font-size:0.68rem;flex-shrink:0;" onclick="restoreSavedBackupFile('${safe}')">복원</button></div>`;
      }).join("");
  } catch (e) {
    box.classList.add("hidden");
    box.innerHTML = "";
  }
}

window.restoreSavedBackupFile = async (filename) => {
  const fs = getCapFilesystem();
  if (!fs) return;
  try {
    const res = await fs.readFile({ path: filename, directory: "DOCUMENTS", encoding: "utf8" });
    if (res && res.data) applyBackupJsonString(res.data);
  } catch (e) {
    showToast("백업 파일 읽기 실패: [파일 가져오기] 버튼을 이용해 주세요.");
  }
};

$("btn-export-json").onclick = () => {
  const jsonStr = JSON.stringify(store, null, 2);
  $("backup-modal-title").textContent = "파일 내보내기 (백업)";
  $("backup-modal-desc").textContent = "[파일 내보내기]를 누르면 기기 문서(Documents) 폴더에 .json 파일이 생성되며, [파일 공유]로 카톡·구글드라이브에 바로 보낼 수 있습니다.";
  setBackupStatus("");
  $("backup-saved-files").classList.add("hidden");
  $("backup-json-text").value = jsonStr;
  $("backup-json-text").readOnly = true;
  $("backup-export-actions").classList.remove("hidden");
  $("backup-import-actions").classList.add("hidden");
  $("backup-modal").classList.remove("hidden");
};
$("btn-backup-download").onclick = exportBackupFile;
$("btn-backup-share").onclick = shareBackupFile;
$("btn-backup-copy").onclick = () => {
  const txt = $("backup-json-text").value;
  copyTextSafe(txt).then((ok) => showToast(ok ? "클립보드에 복사되었습니다!" : "텍스트를 길게 눌러 복사해 주세요."));
};
$("btn-import-json").onclick = () => {
  $("backup-modal-title").textContent = "파일 가져오기 (복원)";
  $("backup-modal-desc").textContent = "아래 저장된 백업 파일을 바로 복원하거나, [파일 가져오기]로 기기에 보관한 .json 파일을 선택하세요.";
  setBackupStatus("");
  $("backup-json-text").value = "";
  $("backup-json-text").readOnly = false;
  $("backup-export-actions").classList.add("hidden");
  $("backup-import-actions").classList.remove("hidden");
  $("backup-modal").classList.remove("hidden");
  loadSavedBackupFilesList();
};
$("btn-backup-apply-text").onclick = () => applyBackupJsonString($("backup-json-text").value);
$("btn-backup-pick-file").onclick = () => $("file-import-json").click();
$("btn-close-backup").onclick = () => $("backup-modal").classList.add("hidden");
$("file-import-json").onchange = (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => applyBackupJsonString(r.result);
  r.readAsText(f);
  e.target.value = "";
};
$("btn-reset-data").onclick=()=>{if(confirm("초기화하시겠습니까?")){ownerFilter="ALL";assetFilterType="ALL";dcaFilterType="ALL";divFilterType="ALL";assetFilterAccount="ALL";dcaFilterAccount="ALL";divFilterAccount="ALL";selectedTmKey="";store=JSON.parse(JSON.stringify(INITIAL_STORE));normalizeStore();syncAssetsToDividends();syncAssetsToDca();saveStore();}};
document.querySelectorAll(".nav-btn[data-tab]").forEach((b)=>b.onclick=()=>switchTab(b.dataset.tab));document.querySelectorAll("[data-go]").forEach((b)=>b.onclick=()=>switchTab(b.dataset.go));
$("btn-net-mode").onclick=()=>{if(ownerFilter!=="ALL"){showToast("순자산/총자산 전환은 [부부 통합] 화면에서 지원됩니다.");return;}const order=["net","gross","fin"];netMode=order[(order.indexOf(netMode)+1)%order.length];localStorage.setItem(NET_MODE_KEY,netMode);renderHome();};$("btn-home-go-re").onclick=()=>switchTab("realestate");window.openRepaymentModalFromHome=()=>{switchTab("realestate");$("btn-add-repayment").click();};$("btn-currency").onclick=()=>{currency=currency==="KRW"?"USD":"KRW";$("btn-currency").textContent=currency;renderAll();};if($("btn-prices-heatmap"))$("btn-prices-heatmap").onclick=refreshPrices;if($("btn-hm-go-assets"))$("btn-hm-go-assets").onclick=()=>switchTab("assets");
$("btn-sync").onclick=syncNow;$("btn-run-sync-2").onclick=syncNow;$("btn-refresh-indices").onclick=refreshIndices;$("btn-refresh-prices").onclick=refreshPrices;$("btn-prices-assets").onclick=refreshPrices;$("btn-refresh-dividends").onclick=()=>refreshDividends(false);$("btn-notif").onclick=()=>showToast("오늘 자동 적립 정상 실행됨");


// ==================== v21 부동산 · 실거래가 · 주담대 관리 ====================
const LAWD_TREE = {
  "경기도": [
    { name: "화성시", code: "41590" }, { name: "수원시 영통구", code: "41117" }, { name: "수원시 권선구", code: "41113" },
    { name: "수원시 팔달구", code: "41115" }, { name: "수원시 장안구", code: "41111" },
    { name: "성남시 분당구", code: "41135" }, { name: "성남시 수정구", code: "41131" }, { name: "성남시 중원구", code: "41133" },
    { name: "용인시 수지구", code: "41465" }, { name: "용인시 기흥구", code: "41463" }, { name: "용인시 처인구", code: "41461" },
    { name: "고양시 일산동구", code: "41285" }, { name: "고양시 일산서구", code: "41287" }, { name: "고양시 덕양구", code: "41281" },
    { name: "부천시 원미구", code: "41192" }, { name: "부천시 소사구", code: "41194" }, { name: "부천시 오정구", code: "41196" },
    { name: "안양시 동안구", code: "41173" }, { name: "안양시 만안구", code: "41171" },
    { name: "안산시 상록구", code: "41271" }, { name: "안산시 단원구", code: "41273" },
    { name: "과천시", code: "41290" }, { name: "광명시", code: "41210" }, { name: "하남시", code: "41450" },
    { name: "구리시", code: "41310" }, { name: "남양주시", code: "41360" }, { name: "의정부시", code: "41150" },
    { name: "평택시", code: "41220" }, { name: "오산시", code: "41370" }, { name: "시흥시", code: "41390" },
    { name: "군포시", code: "41410" }, { name: "의왕시", code: "41430" }, { name: "파주시", code: "41480" },
    { name: "김포시", code: "41570" }, { name: "광주시", code: "41610" }, { name: "이천시", code: "41500" },
    { name: "안성시", code: "41550" }, { name: "양주시", code: "41630" }, { name: "포천시", code: "41650" },
    { name: "여주시", code: "41670" }, { name: "동두천시", code: "41250" }, { name: "연천군", code: "41800" },
    { name: "가평군", code: "41820" }, { name: "양평군", code: "41830" }
  ],
  "서울특별시": [
    { name: "강남구", code: "11680" }, { name: "서초구", code: "11650" }, { name: "송파구", code: "11710" },
    { name: "용산구", code: "11170" }, { name: "성동구", code: "11200" }, { name: "마포구", code: "11440" },
    { name: "광진구", code: "11215" }, { name: "영등포구", code: "11560" }, { name: "강동구", code: "11740" },
    { name: "양천구", code: "11470" }, { name: "동작구", code: "11590" }, { name: "종로구", code: "11110" },
    { name: "중구", code: "11140" }, { name: "동대문구", code: "11230" }, { name: "중랑구", code: "11260" },
    { name: "성북구", code: "11290" }, { name: "강북구", code: "11305" }, { name: "도봉구", code: "11320" },
    { name: "노원구", code: "11350" }, { name: "은평구", code: "11380" }, { name: "서대문구", code: "11410" },
    { name: "강서구", code: "11500" }, { name: "구로구", code: "11530" }, { name: "금천구", code: "11545" },
    { name: "관악구", code: "11620" }
  ],
  "인천광역시": [
    { name: "연수구", code: "28185" }, { name: "서구", code: "28260" }, { name: "남동구", code: "28200" },
    { name: "부평구", code: "28237" }, { name: "계양구", code: "28245" }, { name: "미추홀구", code: "28177" },
    { name: "중구", code: "28110" }, { name: "동구", code: "28140" }, { name: "강화군", code: "28710" }, { name: "옹진군", code: "28720" }
  ],
  "부산광역시": [
    { name: "해운대구", code: "26350" }, { name: "수영구", code: "26500" }, { name: "남구", code: "26290" },
    { name: "동래구", code: "26260" }, { name: "연제구", code: "26470" }, { name: "부산진구", code: "26230" },
    { name: "강서구", code: "26440" }, { name: "북구", code: "26320" }, { name: "사하구", code: "26380" },
    { name: "금정구", code: "26410" }, { name: "사상구", code: "26530" }, { name: "중구", code: "26110" },
    { name: "서구", code: "26140" }, { name: "동구", code: "26170" }, { name: "영도구", code: "26200" }, { name: "기장군", code: "26710" }
  ],
  "대구광역시": [
    { name: "수성구", code: "27260" }, { name: "달서구", code: "27290" }, { name: "중구", code: "27110" },
    { name: "동구", code: "27140" }, { name: "서구", code: "27170" }, { name: "남구", code: "27200" },
    { name: "북구", code: "27230" }, { name: "달성군", code: "27710" }, { name: "군위군", code: "27720" }
  ],
  "대전광역시": [
    { name: "유성구", code: "30200" }, { name: "서구", code: "30170" }, { name: "중구", code: "30140" },
    { name: "동구", code: "30110" }, { name: "대덕구", code: "30230" }
  ],
  "광주광역시": [
    { name: "남구", code: "29155" }, { name: "광산구", code: "29200" }, { name: "서구", code: "29140" },
    { name: "북구", code: "29170" }, { name: "동구", code: "29110" }
  ],
  "울산광역시": [
    { name: "남구", code: "31140" }, { name: "중구", code: "31110" }, { name: "동구", code: "31170" },
    { name: "북구", code: "31200" }, { name: "울주군", code: "31710" }
  ],
  "세종특별자치시": [ { name: "세종특별자치시", code: "36110" } ],
  "강원특별자치도": [
    { name: "춘천시", code: "51110" }, { name: "원주시", code: "51130" }, { name: "강릉시", code: "51150" },
    { name: "동해시", code: "51170" }, { name: "태백시", code: "51190" }, { name: "속초시", code: "51210" }, { name: "삼척시", code: "51230" }
  ],
  "충청북도": [
    { name: "청주시 상당구", code: "43111" }, { name: "청주시 서원구", code: "43112" },
    { name: "청주시 흥덕구", code: "43113" }, { name: "청주시 청원구", code: "43114" },
    { name: "충주시", code: "43130" }, { name: "제천시", code: "43150" }
  ],
  "충청남도": [
    { name: "천안시 동남구", code: "44131" }, { name: "천안시 서북구", code: "44133" },
    { name: "아산시", code: "44200" }, { name: "공주시", code: "44150" }, { name: "보령시", code: "44180" },
    { name: "서산시", code: "44210" }, { name: "논산시", code: "44230" }, { name: "계룡시", code: "44250" }, { name: "당진시", code: "44270" }
  ],
  "전북특별자치도": [
    { name: "전주시 완산구", code: "52111" }, { name: "전주시 덕진구", code: "52113" },
    { name: "군산시", code: "52130" }, { name: "익산시", code: "52140" }, { name: "정읍시", code: "52180" },
    { name: "남원시", code: "52190" }, { name: "김제시", code: "52210" }
  ],
  "전라남도": [
    { name: "순천시", code: "46150" }, { name: "여수시", code: "46130" }, { name: "목포시", code: "46110" },
    { name: "나주시", code: "46170" }, { name: "광양시", code: "46230" }
  ],
  "경상북도": [
    { name: "포항시 남구", code: "47111" }, { name: "포항시 북구", code: "47113" },
    { name: "경주시", code: "47130" }, { name: "김천시", code: "47150" }, { name: "안동시", code: "47170" },
    { name: "구미시", code: "47190" }, { name: "영주시", code: "47210" }, { name: "영천시", code: "47230" },
    { name: "상주시", code: "47250" }, { name: "문경시", code: "47280" }, { name: "경산시", code: "47290" }
  ],
  "경상남도": [
    { name: "창원시 의창구", code: "48121" }, { name: "창원시 성산구", code: "48123" },
    { name: "창원시 마산합포구", code: "48125" }, { name: "창원시 마산회원구", code: "48127" }, { name: "창원시 진해구", code: "48129" },
    { name: "김해시", code: "48250" }, { name: "양산시", code: "48330" }, { name: "진주시", code: "48170" },
    { name: "거제시", code: "48310" }, { name: "통영시", code: "48220" }, { name: "사천시", code: "48240" }, { name: "밀양시", code: "48270" }
  ],
  "제주특별자치도": [ { name: "제주시", code: "50110" }, { name: "서귀포시", code: "50130" } ]
};

function findLawdByCode(code) {
  const c = String(code || "").trim();
  for (const [sido, list] of Object.entries(LAWD_TREE)) {
    const found = list.find((it) => it.code === c);
    if (found) return { sido, sigungu: found.name, code: found.code };
  }
  return null;
}

function matchLawdFromAddress(text) {
  const t = String(text || "").replace(/\s+/g, " ");
  let best = null;
  for (const [sido, list] of Object.entries(LAWD_TREE)) {
    const sidoShort = sido.replace(/(특별시|광역시|특별자치시|특별자치도|도)$/, "");
    const sidoMatch = t.includes(sido) || t.includes(sidoShort);
    for (const item of list) {
      const parts = item.name.split(" ");
      const hitFull = t.includes(item.name);
      const hitGu = parts.length > 1 && t.includes(parts[1]) && t.includes(parts[0].replace(/시$/, ""));
      const hitSimple = parts.length === 1 && t.includes(parts[0]) && sidoMatch;
      if (hitFull && sidoMatch) return { sido, sigungu: item.name, code: item.code };
      if ((hitGu || hitSimple) && !best) best = { sido, sigungu: item.name, code: item.code };
      if (hitFull && !best) best = { sido, sigungu: item.name, code: item.code };
    }
  }
  return best;
}

function populateSidoSigungu(sidoVal, sigunguVal) {
  const sidoSel = $("apt-sido"), sggSel = $("apt-sigungu");
  if (!sidoSel || !sggSel) return;
  if (!sidoSel.options.length) {
    sidoSel.innerHTML = `<option value="">시/도 선택</option>` + Object.keys(LAWD_TREE).map((s) => `<option value="${s}">${s}</option>`).join("");
  }
  if (sidoVal !== undefined) sidoSel.value = sidoVal || "";
  const list = LAWD_TREE[sidoSel.value] || [];
  sggSel.innerHTML = `<option value="">시/군/구 선택</option>` + list.map((it) => `<option value="${it.code}">${it.name} (${it.code})</option>`).join("");
  if (sigunguVal !== undefined) sggSel.value = sigunguVal || "";
  sidoSel.onchange = () => {
    populateSidoSigungu(sidoSel.value, "");
    $("apt-lawd").value = "";
  };
  sggSel.onchange = () => {
    if (sggSel.value) $("apt-lawd").value = sggSel.value;
  };
}

function getSelectedAptRegionText() {
  const sidoSel = $("apt-sido"), sggSel = $("apt-sigungu");
  const sido = sidoSel ? sidoSel.value : "";
  const sggOpt = sggSel && sggSel.selectedOptions[0] && sggSel.value ? sggSel.selectedOptions[0].textContent.replace(/\s*\(\d{5}\)\s*$/, "").trim() : "";
  return [sido, sggOpt].filter(Boolean).join(" ");
}

function updateAptPickedMeta() {
  const box = $("apt-picked-meta");
  if (!box) return;
  const addr = $("apt-addr").value.trim();
  const lat = $("apt-lat").value.trim();
  const lng = $("apt-lng").value.trim();
  if (!addr && !(lat && lng)) { box.classList.add("hidden"); box.textContent = ""; return; }
  box.classList.remove("hidden");
  box.textContent = `선택 위치: ${addr || "지도 좌표 지정"}${lat && lng ? ` (${Number(lat).toFixed(4)}, ${Number(lng).toFixed(4)})` : ""}`;
}


function normalizeDongStr(d) {
  const s = String(d || "").trim().replace(/\s+/g, "");
  if (!s) return "";
  return s.endsWith("동") ? s : s + "동";
}

function getEffectiveAptValuation(ap) {
  const fallbackPrice = Number(ap.currentPrice || ap.buyPrice || 0);
  const targetDong = normalizeDongStr(ap.dong);
  if (targetDong) {
    const cutoff = new Date();
    cutoff.setFullYear(cutoff.getFullYear() - 1);
    const cutoffStr = cutoff.toISOString().slice(0, 10);
    const allDeals = getAptNormalizedDeals(ap);
    const matched = allDeals
      .filter((d) => d.dealType === "매매" && !d.canceled && normalizeDongStr(d.dong) === targetDong && String(d.date || "") >= cutoffStr && Number(d.priceMan || 0) > 0)
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    if (matched.length > 0) {
      const latest = matched[0];
      return {
        price: Number(latest.priceMan) * 10000,
        usedDong: true,
        dongLabel: targetDong,
        dealDate: latest.date || "",
        floor: latest.floor || "",
        note: `${targetDong} 최근 1년 실거래 ${latest.date}${latest.floor ? ` · ${latest.floor}층` : ""}`
      };
    }
    return {
      price: fallbackPrice,
      usedDong: false,
      dongLabel: targetDong,
      dealDate: ap.recentDealDate || "",
      floor: ap.recentDealFloor || "",
      note: ap.recentDealDate
        ? `${targetDong} 1년 거래 없음 · 단지 실거래 ${ap.recentDealDate}${ap.recentDealFloor ? ` · ${ap.recentDealFloor}층` : ""}`
        : `${targetDong} 1년 거래 없음 · 실거래가 조회 필요`
    };
  }
  return {
    price: fallbackPrice,
    usedDong: false,
    dongLabel: "",
    dealDate: ap.recentDealDate || "",
    floor: ap.recentDealFloor || "",
    note: ap.recentDealDate
      ? `최근 실거래 ${ap.recentDealDate}${ap.recentDealFloor ? ` · ${ap.recentDealFloor}층` : ""}${ap.recentDealSource ? ` (${ap.recentDealSource})` : ""}`
      : "실거래가 조회를 눌러 최신 가격을 불러오세요"
  };
}

function fmtEok(v) {
  const n = Number(v || 0);
  if (Math.abs(n) >= 100000000) {
    const eok = (n / 100000000).toFixed(2).replace(/\.00$/, "");
    return `${n < 0 ? "-" : ""}${Math.abs(Number(eok))}억`;
  }
  return fmtKRW(n);
}

function renderRealEstate() {
  const re = store.realEstate || { apartments: [], mortgage: {}, repayments: [] };
  const allApts = re.apartments || [];
  const apts = allApts.filter((a) => (a.role || "owned") !== "watch");
  const watchApts = allApts.filter((a) => a.role === "watch");
  const mg = re.mortgage || {};
  const reps = [...(re.repayments || [])].sort((a, b) => String(b.month || "").localeCompare(String(a.month || "")));

  const totalCur = apts.reduce((s, a) => s + getEffectiveAptValuation(a).price, 0);
  const totalBuy = apts.reduce((s, a) => s + Number(a.buyPrice || 0), 0);
  const remain = Number(mg.remainingBalance || 0);
  const netEquity = totalCur - remain;
  const pnl = totalCur - totalBuy;
  const pnlPct = totalBuy > 0 ? (pnl / totalBuy) * 100 : 0;
  const ltv = totalCur > 0 ? (remain / totalCur) * 100 : 0;

  $("re-net-equity").textContent = fmtMoney(netEquity);
  $("re-ltv-badge").textContent = `LTV ${ltv.toFixed(1)}%`;
  $("re-summary-line").textContent = `보유 시세 ${fmtKRW(totalCur)} · 주담대 잔액 -${fmtKRW(remain)}`;
  const rePnlEl = $("re-pnl-line");
  rePnlEl.textContent = `매입가 대비 평가 손익 ${pnl >= 0 ? "+" : ""}${fmtKRW(pnl)} (${pnlPct >= 0 ? "+" : ""}${pnlPct.toFixed(1)}%)`;
  rePnlEl.className = `div-hero-sub ${pnl > 0 ? "re-pnl-up" : (pnl < 0 ? "re-pnl-down" : "")}`;
  const autoEl = $("re-auto-badge");
  if (autoEl) autoEl.textContent = `자동 갱신: 하루 1회 · 최근 ${re.lastAutoRefreshDate || "미조회"}`;
  $("apt-count").textContent = `${apts.length}채`;

  // 1) 아파트 카드 목록
  const aptBox = $("apt-list");
  if (!apts.length) {
    aptBox.innerHTML = `<div class="empty-box">등록된 아파트가 없습니다.<br/>우측 상단 <b>+ 아파트</b> 버튼으로 구매가와 실거래가를 등록해 보세요.</div>`;
  } else {
    aptBox.innerHTML = apts.map((ap) => {
      const buy = Number(ap.buyPrice || 0);
      const valInfo = getEffectiveAptValuation(ap);
      const cur = valInfo.price;
      const diff = cur - buy;
      const pct = buy > 0 ? (diff / buy) * 100 : 0;
      const pyeong = ap.area ? (Number(ap.area) / 3.3058).toFixed(1) : "";
      const dealMeta = valInfo.note;
      const recentRows = (ap.recentDeals || []).map((d) => `• <span class="nowrap-date">${d.dealDate}</span> · <span class="nowrap-token">${d.area || ap.area || ""}㎡</span> · ${d.floor || "-"}층 · <b>${fmtKRW(d.price)}</b>`).join("<br/>");
      const naverSearchUrl = (ap.lat && ap.lng) ? `https://m.land.naver.com/map/${Number(ap.lat).toFixed(6)}:${Number(ap.lng).toFixed(6)}:16/APT` : `https://m.land.naver.com/search/result/${encodeURIComponent((ap.region ? ap.region + " " : "") + ap.name)}`;
      return `<div class="dca-card stock-themed" id="apt-${ap.id}" style="${getStockCardStyle(ap.name, ap.name, '부동산')}">` +
        `<div class="dca-top"><div class="card-title-wrap">` +
        `<div class="dca-name single-line" style="cursor:pointer;" onclick="openAptDetail('${ap.id}')"><span class="stock-color-dot"></span>${ap.name} <span style="font-size:0.72rem;color:var(--emerald);">›</span></div>` +
        `<div class="dca-sub"><span class="acc-badge">${ap.region || ap.lawdCd || "지역 미지정"}</span>${ap.dong ? `<span class="acc-badge">${normalizeDongStr(ap.dong)}</span>` : ""}${ap.area ? `${ap.area}㎡ (${pyeong}평)` : ""}${ap.buyDate ? ` · <span class="nowrap-date">매수 ${ap.buyDate}</span>` : ""}</div>` +
        `<div class="dca-sub" style="margin-top:3px;color:var(--emerald);font-weight:700;">${dealMeta}</div>` +
        `</div></div>` +
        `<div class="dca-metrics">` +
        `<div><div class="dca-m-label">구매가</div><div class="dca-m-val">${fmtEok(buy)}</div></div>` +
        `<div><div class="dca-m-label">최근 실거래가</div><div class="dca-m-val">${fmtEok(cur)}</div></div>` +
        `<div><div class="dca-m-label">평가 손익</div><div class="dca-m-val" style="color:${diff > 0 ? '#2563eb' : (diff < 0 ? '#dc2626' : 'var(--text)')};">${diff >= 0 ? '+' : ''}${pct.toFixed(1)}%</div></div>` +
        `</div>` +
        `<div class="dca-foot">` +
        `<span class="foot-toggle" onclick="document.getElementById('apt-${ap.id}').classList.toggle('open')">최근 거래내역 ▾</span>` +
        `<span class="row-btns">` +
        `<button class="btn-solid" style="padding:5px 10px;font-size:0.7rem;" onclick="openAptDetail('${ap.id}')">상세차트</button><button class="btn-edit" onclick="refreshSingleAptPrice('${ap.id}')">조회↻</button>` +
        `<button class="btn-edit" onclick="editApt('${ap.id}')">수정</button>` +
        `<button class="btn-del" onclick="deleteApt('${ap.id}')">삭제</button>` +
        `</span></div>` +
        `<div class="dca-detail">` +
        `• 구매가: <b>${fmtKRW(buy)}</b> / 최근 시세: <b>${fmtKRW(cur)}</b> (${diff >= 0 ? "+" : ""}${fmtKRW(diff)})<br/>` +
        `${recentRows ? recentRows + "<br/>" : ""}` +
        `• <a href="${naverSearchUrl}" target="_blank" style="color:var(--emerald);font-weight:800;">네이버 부동산 실거래가 바로보기 ↗</a>` +
        `</div></div>`;
    }).join("");
  }

  // 1-2) 관심 아파트 목록 (순자산/LTV 미반영 · 시세 추적 전용)
  const wCountEl = $("watch-apt-count");
  if (wCountEl) wCountEl.textContent = `${watchApts.length}채`;
  const wBox = $("watch-apt-list");
  if (wBox) {
    if (!watchApts.length) {
      wBox.innerHTML = `<div class="empty-box">등록된 관심 아파트가 없습니다.<br/><b>+ 관심 추가</b> 버튼으로 시세를 추적할 단지를 등록해 보세요.</div>`;
    } else {
      wBox.innerHTML = watchApts.map((ap) => {
        const targetP = Number(ap.buyPrice || 0);
        const valInfo = getEffectiveAptValuation(ap);
        const cur = valInfo.price || targetP;
        const diff = targetP > 0 ? cur - targetP : 0;
        const pct = targetP > 0 ? (diff / targetP) * 100 : 0;
        const pyeong = ap.area ? (Number(ap.area) / 3.3058).toFixed(1) : "";
        const dealMeta = valInfo.note;
        return `<div class="dca-card stock-themed" id="apt-${ap.id}" style="${getStockCardStyle(ap.name, ap.name, '부동산')}">` +
          `<div class="dca-top"><div class="card-title-wrap">` +
          `<div class="dca-name single-line" style="cursor:pointer;" onclick="openAptDetail('${ap.id}')"><span class="watch-badge">관심</span>${ap.name} <span style="font-size:0.72rem;color:var(--emerald);">›</span></div>` +
          `<div class="dca-sub"><span class="acc-badge">${ap.region || ap.lawdCd || "지역 미지정"}</span>${ap.area ? `${ap.area}㎡ (${pyeong}평)` : ""}</div>` +
          `<div class="dca-sub" style="margin-top:3px;color:var(--emerald);font-weight:700;">${dealMeta}</div>` +
          `</div></div>` +
          `<div class="dca-metrics">` +
          `<div><div class="dca-m-label">목표/기준가</div><div class="dca-m-val">${targetP > 0 ? fmtEok(targetP) : "미입력"}</div></div>` +
          `<div><div class="dca-m-label">최근 실거래가</div><div class="dca-m-val">${fmtEok(cur)}</div></div>` +
          `<div><div class="dca-m-label">기준가 대비</div><div class="dca-m-val" style="color:${diff > 0 ? '#2563eb' : (diff < 0 ? '#dc2626' : 'var(--text)')};">${targetP > 0 ? `${diff >= 0 ? '+' : ''}${pct.toFixed(1)}%` : "—"}</div></div>` +
          `</div>` +
          `<div class="dca-foot">` +
          `<span class="foot-meta">순자산 미반영</span>` +
          `<span class="row-btns">` +
          `<button class="btn-solid" style="padding:5px 10px;font-size:0.7rem;" onclick="openAptDetail('${ap.id}')">상세차트</button>` +
          `<button class="btn-edit" onclick="refreshSingleAptPrice('${ap.id}')">조회↻</button>` +
          `<button class="btn-edit" onclick="editApt('${ap.id}')">수정</button>` +
          `<button class="btn-del" onclick="deleteApt('${ap.id}')">삭제</button>` +
          `</span></div></div>`;
      }).join("");
    }
  }

  // 2) 주담대 현황 카드 (누적 이자 납입액 강조 표시)
  const initP = Number(mg.initialPrincipal || 0);
  const mPrincipal = Number(mg.monthlyPrincipal || 0);
  const sumPrincipal = reps.reduce((s, r) => s + Number(r.principal || 0), 0);
  const sumInterest = reps.reduce((s, r) => s + Number(r.interest || 0), 0);
  const latestRep = reps[0] || null;
  const paidTotal = initP > 0 ? Math.max(0, initP - remain) : sumPrincipal;
  const paidPct = initP > 0 ? Math.min(100, Math.round((paidTotal / initP) * 100)) : 0;

  $("mortgage-card").innerHTML = `<div class="dca-card">` +
    `<div class="dca-top"><div class="card-title-wrap">` +
    `<div class="dca-name single-line">${mg.bank || "주택담보대출"}</div>` +
    `<div class="dca-sub"><span class="acc-badge">주담대</span>${mg.interestRate ? `금리 ${mg.interestRate}% · ` : ""}매월 ${mg.payDay || 25}일 납부${initP > 0 ? ` · 최초 ${fmtEok(initP)}` : ""}</div>` +
    `</div></div>` +
    `<div class="dca-metrics four-col">` +
    `<div><div class="dca-m-label">남은 잔액</div><div class="dca-m-val" style="color:var(--danger);">${fmtEok(remain)}</div></div>` +
    `<div><div class="dca-m-label">누적 이자 납입액</div><div class="dca-m-val" style="color:var(--danger);">${fmtKRW(sumInterest)}</div></div>` +
    `<div><div class="dca-m-label">월 고정 원금</div><div class="dca-m-val">${fmtKRW(mPrincipal)}</div></div>` +
    `<div><div class="dca-m-label">최근 월 이자</div><div class="dca-m-val">${latestRep ? fmtKRW(latestRep.interest) : "미입력"}</div></div>` +
    `</div>` +
    `<div class="progress-track"><div class="progress-fill" style="width:${paidPct}%;"></div></div>` +
    `<div class="dca-foot">` +
    `<span class="foot-meta">원금 상환률 ${paidPct}% · 누적 원금 ${fmtKRW(sumPrincipal)} · ${reps.length}회 납부</span>` +
    `</div></div>`;

  // 2-2) 상환 기록 상단 누적 이자·원금 요약 박스
  const cumulBox = $("repayment-cumul-summary");
  if (cumulBox) {
    cumulBox.innerHTML = `<div class="re-cumul-box">` +
      `<div><div class="re-cumul-lbl">누적 이자 납입</div><div class="re-cumul-val interest">${fmtKRW(sumInterest)}</div></div>` +
      `<div><div class="re-cumul-lbl">누적 원금 상환</div><div class="re-cumul-val">${fmtKRW(sumPrincipal)}</div></div>` +
      `<div><div class="re-cumul-lbl">총 납입액 (${reps.length}회)</div><div class="re-cumul-val">${fmtKRW(sumPrincipal + sumInterest)}</div></div>` +
      `</div>`;
  }

  // 3) 월별 상환 기록 리스트
  const repBox = $("repayment-list");
  if (!reps.length) {
    repBox.innerHTML = `<div class="empty-box">기록된 월별 상환 내역이 없습니다.<br/><b>+ 이자 입력</b> 버튼으로 이번 달 고정 원금과 이자를 기록하세요.</div>`;
  } else {
    repBox.innerHTML = reps.map((r) => {
      const pr = Number(r.principal || 0);
      const it = Number(r.interest || 0);
      const tot = pr + it;
      return `<div class="dca-card" style="padding:13px 15px;">` +
        `<div class="dca-top" style="margin-bottom:8px;"><div class="card-title-wrap">` +
        `<div class="dca-name single-line"><span class="nowrap-date">${r.month}</span> 상환 내역</div>` +
        `<div class="dca-sub"><span class="acc-badge">${r.deducted ? "잔액 차감됨" : "기록 전용"}</span>${r.note || "고정 원금 + 월별 이자"}</div>` +
        `</div></div>` +
        `<div class="dca-metrics">` +
        `<div><div class="dca-m-label">고정 원금</div><div class="dca-m-val">${fmtKRW(pr)}</div></div>` +
        `<div><div class="dca-m-label">이번 달 이자</div><div class="dca-m-val" style="color:var(--danger);">${fmtKRW(it)}</div></div>` +
        `<div><div class="dca-m-label">월 총 상환액</div><div class="dca-m-val" style="color:var(--text);">${fmtKRW(tot)}</div></div>` +
        `</div>` +
        `<div class="dca-foot">` +
        `<span class="foot-meta">이자 비중 ${tot > 0 ? Math.round((it / tot) * 100) : 0}%</span>` +
        `<span class="row-btns"><button class="btn-edit" onclick="editRepayment('${r.id}')">수정</button><button class="btn-del" onclick="deleteRepayment('${r.id}')">삭제</button></span>` +
        `</div></div>`;
    }).join("");
  }
}

async function fetchAptPriceApi(name, region, lawdCd, area) {
  if (!cfg.url) { openSettings(); return null; }
  const res = await fetch(gasUrl({
    type: "aptPrice",
    q: name,
    region: region || "",
    lawdCd: lawdCd || "",
    area: area || "",
    apiKey: cfg.molitKey || DEFAULTS.molitKey || ""
  }));
  return await res.json();
}

window.refreshSingleAptPrice = async (id) => {
  const ap = (store.realEstate.apartments || []).find((x) => x.id === id);
  if (!ap) return;
  showToast(`'${ap.name}' 최근 실거래가 조회 중...`);
  try {
    const res = await fetchAptPriceApi(ap.name, ap.region, ap.lawdCd, ap.area);
    if (!res) return;
    if (!res.ok || !res.data) {
      showToast(res.error || "실거래가 조회 실패");
      return;
    }
    ap.currentPrice = Number(res.data.price || ap.currentPrice);
    ap.recentDealDate = res.data.dealDate || "";
    ap.recentDealFloor = res.data.floor || "";
    ap.recentDealSource = res.data.source || "";
    ap.recentDeals = res.data.recentDeals || [];
    saveStore();
    showToast(`${ap.name}: ${fmtKRW(ap.currentPrice)} 반영 완료!`);
  } catch (e) {
    showToast("실거래가 조회 실패: Apps Script v21 재배포 확인");
  }
};

async function refreshAllAptPricesLegacy() {
  const apts = (store.realEstate && store.realEstate.apartments) || [];
  if (!apts.length) return showToast("등록된 아파트가 없습니다.");
  for (const ap of apts) {
    await window.refreshSingleAptPrice(ap.id);
  }
}

async function refreshAllAptHistories(silent) {
  const apts = (store.realEstate && store.realEstate.apartments) || [];
  if (!apts.length) { if (!silent) showToast("등록된 아파트가 없습니다."); return; }
  if (!cfg.url) { if (!silent) openSettings(); return; }
  let okCount = 0;
  for (const ap of apts) {
    const ok = await fetchAptHistoryInto(ap, 0);
    if (ok) okCount++;
  }
  if (okCount > 0 || !silent) {
    store.realEstate.lastAutoRefreshDate = new Date().toISOString().slice(0, 10);
    saveStore();
  }
  if (!silent) showToast(`${okCount}/${apts.length}채 실거래가 갱신 완료!`);
}

function updateAptRoleUi() {
  const isWatch = $("apt-role") && $("apt-role").value === "watch";
  const lbl = $("apt-buy-price-label");
  if (lbl) lbl.textContent = isWatch ? "목표가 / 기준가 (원 · 선택)" : "구매가 / 매수가 (원)";
}
if ($("apt-role")) $("apt-role").onchange = updateAptRoleUi;

window.editApt = (id) => {
  const ap = (store.realEstate.apartments || []).find((x) => x.id === id);
  if (!ap) return;
  const matched = findLawdByCode(ap.lawdCd);
  populateSidoSigungu(matched ? matched.sido : "", matched ? matched.code : "");
  if ($("apt-role")) $("apt-role").value = ap.role === "watch" ? "watch" : "owned";
  updateAptRoleUi();
  $("apt-modal-title").textContent = ap.role === "watch" ? "관심 아파트 수정" : "보유 아파트 수정";
  $("apt-edit-id").value = ap.id;
  $("apt-name").value = ap.name || "";
  $("apt-lawd").value = ap.lawdCd || "";
  $("apt-area").value = ap.area || "";
  if ($("apt-dong")) $("apt-dong").value = ap.dong || "";
  $("apt-buy-price").value = ap.buyPrice || "";
  $("apt-cur-price").value = ap.currentPrice || "";
  $("apt-buy-date").value = ap.buyDate || "";
  $("apt-lat").value = ap.lat || "";
  $("apt-lng").value = ap.lng || "";
  $("apt-addr").value = ap.address || "";
  updateAptPickedMeta();
  $("apt-modal").classList.remove("hidden");
};

window.deleteApt = (id) => {
  if (!confirm("이 아파트 정보를 삭제하시겠습니까?")) return;
  store.realEstate.apartments = store.realEstate.apartments.filter((x) => x.id !== id);
  saveStore();
};

function openAptModalWithRole(role) {
  populateSidoSigungu("", "");
  if ($("apt-role")) $("apt-role").value = role === "watch" ? "watch" : "owned";
  updateAptRoleUi();
  $("apt-modal-title").textContent = role === "watch" ? "관심 아파트 추가" : "보유 아파트 추가";
  $("apt-edit-id").value = "";
  ["apt-name", "apt-lawd", "apt-area", "apt-dong", "apt-buy-price", "apt-cur-price", "apt-buy-date", "apt-lat", "apt-lng", "apt-addr"].forEach((id) => { if ($(id)) $(id).value = ""; });
  updateAptPickedMeta();
  $("apt-modal").classList.remove("hidden");
}
$("btn-add-apt").onclick = () => openAptModalWithRole("owned");
if ($("btn-add-watch-apt")) $("btn-add-watch-apt").onclick = () => openAptModalWithRole("watch");
$("btn-close-apt").onclick = () => $("apt-modal").classList.add("hidden");
$("btn-refresh-apt").onclick = () => refreshAllAptHistories(false);

$("btn-fetch-apt-single").onclick = async () => {
  const name = $("apt-name").value.trim();
  const lawdCd = $("apt-lawd").value.trim();
  const area = $("apt-area").value.trim();
  const region = getSelectedAptRegionText();
  if (!name) return showToast("먼저 아파트명을 입력하세요.");
  showToast(`'${name}' 실거래가 조회 중...`);
  try {
    const res = await fetchAptPriceApi(name, region, lawdCd, area);
    if (!res) return;
    if (res.ok && res.data && res.data.price) {
      $("apt-cur-price").value = res.data.price;
      showToast(`최근 실거래가 ${fmtKRW(res.data.price)} (${res.data.dealDate}) 입력됨`);
    } else {
      showToast(res.error || "조회 결과 없음");
    }
  } catch (e) {
    showToast("조회 실패: Apps Script v23 재배포 및 API 키 확인");
  }
};

$("btn-save-apt").onclick = () => {
  const id = $("apt-edit-id").value;
  const region = getSelectedAptRegionText();
  const prev = id ? store.realEstate.apartments.find((x) => x.id === id) : null;
  const buyPrice = Number($("apt-buy-price").value || 0);
  const curPrice = Number($("apt-cur-price").value || 0) || buyPrice;
  const role = ($("apt-role") && $("apt-role").value === "watch") ? "watch" : "owned";
  const obj = {
    ...(prev || {}),
    id: id || "apt" + Date.now(),
    role: role,
    name: $("apt-name").value.trim(),
    region: region || (prev ? prev.region : "") || $("apt-lawd").value.trim(),
    lawdCd: $("apt-lawd").value.trim(),
    area: Number($("apt-area").value || 0),
    dong: $("apt-dong") ? normalizeDongStr($("apt-dong").value) : (prev ? prev.dong || "" : ""),
    buyPrice: buyPrice,
    currentPrice: curPrice,
    buyDate: $("apt-buy-date").value || "",
    lat: $("apt-lat").value ? Number($("apt-lat").value) : (prev ? prev.lat : null),
    lng: $("apt-lng").value ? Number($("apt-lng").value) : (prev ? prev.lng : null),
    address: $("apt-addr").value.trim() || (prev ? prev.address : "")
  };
  if (!obj.name) return showToast("아파트명을 입력하세요.");
  if (role === "owned" && obj.buyPrice <= 0) return showToast("보유 아파트는 구매가를 입력하세요.");
  if (id) {
    const idx = store.realEstate.apartments.findIndex((x) => x.id === id);
    if (idx > -1) store.realEstate.apartments[idx] = obj;
  } else {
    store.realEstate.apartments.unshift(obj);
  }
  $("apt-modal").classList.add("hidden");
  saveStore();
  if (cfg.url && (obj.lawdCd || obj.region)) {
    fetchAptHistoryInto(obj, 0).then((ok) => {
      if (ok && !$("apt-detail-overlay").classList.contains("hidden") && adState.aptId === obj.id) renderAptDetail();
    });
  }
};

// ===== 지도에서 찾기 (Leaflet + OpenStreetMap + Nominatim · API 키 불필요) =====
let aptMapInst = null;
let aptMapMarker = null;
let aptMapPicked = null;

function loadScriptOnce(src, checkFn) {
  return new Promise((resolve, reject) => {
    if (checkFn()) return resolve();
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("스크립트 로드 실패"));
    document.head.appendChild(s);
  });
}
function loadCssOnce(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  document.head.appendChild(l);
}

async function initAptMap() {
  loadCssOnce("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css");
  await loadScriptOnce("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", () => typeof window.L !== "undefined");
  const initLat = Number($("apt-lat").value) || 37.5665; // 기본 중심 (서울 시청)
  const initLng = Number($("apt-lng").value) || 126.9780;
  if (!aptMapInst) {
    $("apt-map-canvas").innerHTML = "";
    aptMapInst = window.L.map("apt-map-canvas").setView([initLat, initLng], 12);
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 19
    }).addTo(aptMapInst);
    aptMapInst.on("click", (e) => setAptMapPin(e.latlng.lat, e.latlng.lng, "", false));
  } else {
    aptMapInst.setView([initLat, initLng], $("apt-lat").value ? 15 : 12);
  }
  setTimeout(() => aptMapInst.invalidateSize(), 180);
  if ($("apt-lat").value && $("apt-lng").value) {
    setAptMapPin(initLat, initLng, $("apt-addr").value || "", true);
  }
}

async function setAptMapPin(lat, lng, fallbackName, skipReverse) {
  if (!aptMapInst || typeof window.L === "undefined") return;
  if (aptMapMarker) aptMapMarker.setLatLng([lat, lng]);
  else aptMapMarker = window.L.marker([lat, lng]).addTo(aptMapInst);
  aptMapInst.panTo([lat, lng]);
  aptMapPicked = { lat, lng, name: fallbackName || "", address: fallbackName || "", lawd: null };
  $("apt-map-picked").textContent = `위치 확인 중... (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  if (skipReverse) {
    aptMapPicked.lawd = matchLawdFromAddress(fallbackName);
    $("apt-map-picked").textContent = `${fallbackName || "선택 위치"} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
    return;
  }
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=ko&addressdetails=1`);
    const j = await r.json();
    const addr = j.display_name || "";
    const bName = (j.name && !/^\d/.test(j.name)) ? j.name : (fallbackName || "");
    const lawd = matchLawdFromAddress(`${(j.address && j.address.province) || ""} ${(j.address && j.address.city) || ""} ${(j.address && j.address.borough) || ""} ${(j.address && j.address.county) || ""} ${addr}`);
    aptMapPicked = { lat, lng, name: bName, address: addr, lawd };
    $("apt-map-picked").textContent = `${bName ? `[${bName}] ` : ""}${addr.slice(0, 68)}${lawd ? ` · 코드 ${lawd.code} (${lawd.sigungu})` : " · 시/군/구 직접 확인 필요"}`;
  } catch (e) {
    $("apt-map-picked").textContent = `좌표 선택됨 (${lat.toFixed(4)}, ${lng.toFixed(4)}) · 주소 자동 조회 실패(직접 지역 선택 가능)`;
  }
}

$("btn-open-apt-map").onclick = async () => {
  $("apt-map-modal").classList.remove("hidden");
  $("apt-map-q").value = $("apt-name").value.trim() || "";
  $("apt-map-results").classList.add("hidden");
  try {
    await initAptMap();
  } catch (e) {
    $("apt-map-canvas").innerHTML = `<div style="padding:18px;text-align:center;color:var(--danger);font-size:0.78rem;">지도를 불러오지 못했습니다. 인터넷 연결을 확인하거나 [주소 검색]·드롭다운을 이용해 주세요.</div>`;
  }
};

$("btn-apt-map-search").onclick = async () => {
  const q = $("apt-map-q").value.trim();
  if (!q) return showToast("아파트명이나 지역명을 입력하세요.");
  const rBox = $("apt-map-results");
  rBox.classList.remove("hidden");
  rBox.innerHTML = `<div class="apt-map-res-item">검색 중...</div>`;
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}&countrycodes=kr&accept-language=ko&addressdetails=1&limit=6`);
    const list = await r.json();
    if (!Array.isArray(list) || !list.length) {
      rBox.innerHTML = `<div class="apt-map-res-item" style="color:var(--text-muted);">검색 결과가 없습니다. 동 이름과 함께 검색하거나 지도에서 직접 터치해 보세요.</div>`;
      return;
    }
    rBox.innerHTML = list.map((it, idx) => `<div class="apt-map-res-item" data-midx="${idx}"><b>${it.name || it.display_name.split(",")[0]}</b><div style="font-size:0.68rem;color:var(--text-muted);">${it.display_name.slice(0, 62)}</div></div>`).join("");
    rBox.querySelectorAll("[data-midx]").forEach((el) => {
      el.onclick = () => {
        const it = list[Number(el.dataset.midx)];
        rBox.classList.add("hidden");
        const lat = Number(it.lat), lng = Number(it.lon);
        if (aptMapInst) aptMapInst.setView([lat, lng], 16);
        setAptMapPin(lat, lng, it.name || "", false);
      };
    });
  } catch (e) {
    rBox.innerHTML = `<div class="apt-map-res-item" style="color:var(--danger);">지도 검색 실패: 네트워크 상태를 확인해 주세요.</div>`;
  }
};

$("btn-apply-apt-map").onclick = () => {
  if (!aptMapPicked) return showToast("지도에서 위치를 먼저 선택하세요.");
  $("apt-lat").value = aptMapPicked.lat.toFixed(6);
  $("apt-lng").value = aptMapPicked.lng.toFixed(6);
  $("apt-addr").value = aptMapPicked.address || "";
  if (aptMapPicked.name && !$("apt-name").value.trim()) $("apt-name").value = aptMapPicked.name;
  if (aptMapPicked.lawd) {
    populateSidoSigungu(aptMapPicked.lawd.sido, aptMapPicked.lawd.code);
    $("apt-lawd").value = aptMapPicked.lawd.code;
  }
  updateAptPickedMeta();
  $("apt-map-modal").classList.add("hidden");
  showToast("지도 위치가 적용되었습니다!");
};

// ===== 주소 · 단지명 검색 (카카오/다음 우편번호 Embedded · API 키 불필요) =====
$("btn-open-apt-postcode").onclick = async () => {
  $("apt-postcode-modal").classList.remove("hidden");
  const layer = $("apt-postcode-layer");
  layer.innerHTML = `<div style="padding:18px;text-align:center;color:#64748b;font-size:0.78rem;">주소 검색 화면을 불러오는 중...</div>`;
  try {
    await loadScriptOnce("https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js", () => typeof window.daum !== "undefined" && window.daum.Postcode);
    layer.innerHTML = "";
    new window.daum.Postcode({
      width: "100%",
      height: "100%",
      oncomplete: function (data) {
        const bcode5 = data.bcode ? String(data.bcode).slice(0, 5) : "";
        const fullAddr = data.roadAddress || data.jibunAddress || "";
        $("apt-addr").value = fullAddr;
        if (data.buildingName) $("apt-name").value = data.buildingName;
        if (bcode5) $("apt-lawd").value = bcode5;
        const m = findLawdByCode(bcode5) || matchLawdFromAddress(`${data.sido || ""} ${data.sigungu || ""}`);
        if (m) populateSidoSigungu(m.sido, m.code);
        updateAptPickedMeta();
        $("apt-postcode-modal").classList.add("hidden");
        showToast(`주소 적용 완료 (법정동코드 ${bcode5 || "직접 확인"})`);
      }
    }).embed(layer);
  } catch (e) {
    layer.innerHTML = `<div style="padding:18px;text-align:center;color:#dc2626;font-size:0.78rem;">주소 검색 서비스를 불러오지 못했습니다. 인터넷 연결을 확인하거나 [시/도 → 시/군/구] 드롭다운을 이용해 주세요.</div>`;
  }
};

// 주담대 설정 모달
$("btn-open-mortgage").onclick = () => {
  const mg = store.realEstate.mortgage || {};
  $("mg-bank").value = mg.bank || "주택담보대출";
  $("mg-init").value = mg.initialPrincipal || "";
  $("mg-remain").value = mg.remainingBalance || "";
  $("mg-monthly-principal").value = mg.monthlyPrincipal || "";
  $("mg-rate").value = mg.interestRate || "";
  $("mg-payday").value = mg.payDay || 25;
  $("mortgage-modal").classList.remove("hidden");
};
$("btn-close-mortgage").onclick = () => $("mortgage-modal").classList.add("hidden");
$("btn-save-mortgage").onclick = () => {
  const initP = Number($("mg-init").value || 0);
  const remain = Number($("mg-remain").value || 0);
  store.realEstate.mortgage = {
    bank: $("mg-bank").value.trim() || "주택담보대출",
    initialPrincipal: initP || remain,
    remainingBalance: remain,
    monthlyPrincipal: Number($("mg-monthly-principal").value || 0),
    interestRate: Number($("mg-rate").value || 0),
    payDay: Number($("mg-payday").value || 25)
  };
  $("mortgage-modal").classList.add("hidden");
  saveStore();
  showToast("주택담보대출 설정이 저장되었습니다.");
};

// 월별 상환 기록 (고정 원금 자동 입력 + 유동 이자 매달 입력 + 중복 월 방지 + 시트 자동 동기화)
function findDuplicateRepayment(month, excludeId) {
  if (!month) return null;
  const reps = (store.realEstate && store.realEstate.repayments) || [];
  return reps.find((x) => x.month === month && (!excludeId || x.id !== excludeId)) || null;
}

function updateRepDupWarn() {
  const warn = $("rep-dup-warn");
  if (!warn) return;
  const id = $("rep-edit-id").value;
  const month = $("rep-month").value;
  const dup = findDuplicateRepayment(month, id);
  if (dup) {
    warn.classList.remove("hidden");
    warn.textContent = `⚠️ ${month} 상환 내역이 이미 등록되어 있습니다 (원금 ${fmtKRW(dup.principal)} · 이자 ${fmtKRW(dup.interest)}). 중복 입력 시 원금이 이중 차감될 수 있어 기존 기록 수정을 권장합니다.`;
  } else {
    warn.classList.add("hidden");
    warn.textContent = "";
  }
}

async function syncRepaymentToSheet(baseMsg) {
  if (!cfg.url) {
    showToast(`${baseMsg} (시트 URL 미설정 · 기기 저장됨)`);
    return;
  }
  showToast(`${baseMsg} · 시트 동기화 중...`);
  const r = await pushToSheet(true);
  if (r.ok) showToast(`${baseMsg} · 구글 시트 자동 동기화 완료!`);
  else showToast(`${baseMsg} (시트 동기화 실패: ${r.error || "네트워크 확인"})`);
}

$("rep-month").onchange = updateRepDupWarn;
$("rep-month").oninput = updateRepDupWarn;

$("btn-add-repayment").onclick = () => {
  const mg = store.realEstate.mortgage || {};
  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  $("rep-modal-title").textContent = "이번 달 주담대 상환 기록";
  $("rep-edit-id").value = "";
  $("rep-month").value = ym;
  $("rep-principal").value = mg.monthlyPrincipal || "";
  $("rep-interest").value = "";
  $("rep-note").value = "";
  $("rep-deduct").checked = true;
  updateRepDupWarn();
  $("repayment-modal").classList.remove("hidden");
};
$("btn-close-repayment").onclick = () => $("repayment-modal").classList.add("hidden");

window.editRepayment = (id) => {
  const r = (store.realEstate.repayments || []).find((x) => x.id === id);
  if (!r) return;
  $("rep-modal-title").textContent = "상환 기록 수정";
  $("rep-edit-id").value = r.id;
  $("rep-month").value = r.month || "";
  $("rep-principal").value = r.principal || 0;
  $("rep-interest").value = r.interest || 0;
  $("rep-note").value = r.note || "";
  $("rep-deduct").checked = !!r.deducted;
  updateRepDupWarn();
  $("repayment-modal").classList.remove("hidden");
};

window.deleteRepayment = async (id) => {
  if (!confirm("이 월별 상환 기록을 삭제하시겠습니까?")) return;
  const target = (store.realEstate.repayments || []).find((x) => x.id === id);
  const delMonth = target ? (target.month || "") : "";
  if (target && target.deducted) {
    store.realEstate.mortgage.remainingBalance = Number(store.realEstate.mortgage.remainingBalance || 0) + Number(target.principal || 0);
  }
  store.realEstate.repayments = store.realEstate.repayments.filter((x) => x.id !== id);
  saveStore();
  await syncRepaymentToSheet(delMonth ? `${delMonth} 상환 내역 삭제` : "상환 내역 삭제");
};

$("btn-save-repayment").onclick = async () => {
  const id = $("rep-edit-id").value;
  const month = $("rep-month").value;
  const principal = Number($("rep-principal").value || 0);
  const interest = Number($("rep-interest").value || 0);
  const note = $("rep-note").value.trim();
  const deducted = $("rep-deduct").checked;
  if (!month) return showToast("납부 월을 선택하세요.");
  if (principal <= 0 && interest <= 0) return showToast("원금 또는 이자 금액을 입력하세요.");

  // ① 같은 월 중복 입력 방지
  const dup = findDuplicateRepayment(month, id);
  if (dup) {
    if (!id) {
      const goEdit = confirm(`${month} 상환 내역이 이미 등록되어 있습니다.\n(원금 ${fmtKRW(dup.principal)} · 이자 ${fmtKRW(dup.interest)})\n\n중복 입력을 막기 위해 기존 기록을 수정 화면으로 열까요?`);
      if (goEdit) window.editRepayment(dup.id);
      return;
    }
    return showToast(`${month} 상환 내역이 이미 다른 기록으로 있습니다. 다른 월을 선택하세요.`);
  }

  let isEdit = false;
  if (id) {
    const idx = store.realEstate.repayments.findIndex((x) => x.id === id);
    if (idx > -1) {
      isEdit = true;
      const prev = store.realEstate.repayments[idx];
      const prevDed = prev.deducted ? Number(prev.principal || 0) : 0;
      const newDed = deducted ? principal : 0;
      store.realEstate.mortgage.remainingBalance = Math.max(0, Number(store.realEstate.mortgage.remainingBalance || 0) + prevDed - newDed);
      store.realEstate.repayments[idx] = { id, month, principal, interest, note, deducted };
    }
  } else {
    if (deducted) {
      store.realEstate.mortgage.remainingBalance = Math.max(0, Number(store.realEstate.mortgage.remainingBalance || 0) - principal);
    }
    store.realEstate.repayments.unshift({ id: "rep" + Date.now(), month, principal, interest, note, deducted });
  }
  $("repayment-modal").classList.add("hidden");
  saveStore();

  // ③ 저장·수정 직후 구글 시트 자동 동기화
  await syncRepaymentToSheet(`${month} 상환 내역 ${isEdit ? "수정" : "저장"}`);
};

// ==================== v22 아파트 실거래가 상세 분석 (아실형 기능) ====================
const DEMO_APT_OBJ = {
  id: "__demo__",
  name: "신영통현대타운3단지 (예시)",
  region: "경기도 화성시",
  lawdCd: "41590",
  area: 84,
  buyPrice: 430000000,
  currentPrice: 545000000,
  buyDate: "2020-05-01",
  favorite: false,
  isDemo: true,
  memos: [{ id: "m1", date: "2026-12-20", text: "예시 메모: 실제 아파트 추가 후 실거래가 조회를 눌러 교체할 수 있습니다." }],
  listings: [
    { id: "l1", dealType: "매매", date: "2026-12-18", area: 84, priceMan: 56000, monthlyMan: 0, dong: "306동", ho: "1202호", floor: "12", info: "매물" },
    { id: "l2", dealType: "전세", date: "2026-12-15", area: 84, priceMan: 34000, monthlyMan: 0, dong: "310동", ho: "803호", floor: "8", info: "매물" }
  ],
  nearbyDeals: [
    { aptName: "신영통현대타운2단지", date: "2026-12-17", dealType: "매매", priceMan: 52500, area: 84, floor: "11" },
    { aptName: "반월자이더퍼스트", date: "2026-12-12", dealType: "매매", priceMan: 59800, area: 84, floor: "15" },
    { aptName: "망포마을현대아이파크", date: "2026-12-08", dealType: "전세", priceMan: 36000, area: 84, floor: "9" }
  ],
  deals: []
};

function buildDemoDealsOnce() {
  if (DEMO_APT_OBJ.deals.length) return DEMO_APT_OBJ.deals;
  const rows = [];
  let seq = 1;
  // 2021-01 ~ 2026-12 monthly sample trend (매매, 전세, 월세)
  const add = (ym, dd, type, pMan, rMan, area, dong, ho, fl, info) => {
    rows.push({
      id: "dm_" + (seq++), dealType: type, aptName: "신영통현대타운3단지", umd: "반월동",
      date: `${ym}-${String(dd).padStart(2, "0")}`, ym, day: String(dd).padStart(2, "0"),
      priceMan: pMan, monthlyMan: rMan, area, typeCode: Math.floor(area),
      dong, ho, floor: String(fl), info, canceled: info === "해제", source: "예시"
    });
  };
  const saleTrend = [
    ["2021-01",36500],["2021-04",40500],["2021-07",44000],["2021-10",48500],
    ["2022-01",47000],["2022-06",41000],["2022-11",35500],["2023-03",37500],
    ["2023-07",41200],["2023-11",40800],["2024-03",43000],["2024-08",45500],
    ["2024-12",46200],["2025-04",47800],["2025-09",49500],["2026-01",48200],
    ["2026-05",49800],["2026-09",45000],["2026-10",44500],["2026-11",55000],["2026-12",50900]
  ];
  const jeonseTrend = [
    ["2021-02",25500],["2021-08",28000],["2022-02",21000],["2022-09",24500],
    ["2023-04",23500],["2023-10",26800],["2024-05",27500],["2024-11",28500],
    ["2025-05",29200],["2025-11",30200],["2026-04",29800],["2026-09",33000],
    ["2026-10",29400],["2026-12",29400]
  ];
  saleTrend.forEach(([ym, p], idx) => {
    add(ym, 12 + (idx % 12), "매매", p, 0, 84, idx % 2 ? "310동" : "306동", `${6 + (idx % 8)}02호`, 6 + (idx % 9), ym === "2026-09" ? "등기" : "");
    if (ym === "2026-12") add(ym, 16, "매매", 54500, 0, 84, "310동", "1303호", 13, "");
    if (idx % 4 === 0) add(ym, 8, "매매", p - 6500, 0, 59, "302동", "501호", 5, "");
  });
  jeonseTrend.forEach(([ym, p], idx) => {
    const info = (ym === "2026-10" || ym === "2026-12") ? "갱신" : "";
    add(ym, 10 + (idx % 10), "전세", p, 0, 84, idx % 2 ? "306동" : "310동", `${3 + (idx % 12)}01호`, 3 + (idx % 13), info);
  });
  add("2026-11", 18, "월세", 1000, 150, 84, "306동", "902호", 9, "갱신");
  add("2026-09", 16, "월세", 2000, 160, 84, "310동", "1204호", 12, "");
  add("2026-06", 14, "월세", 3000, 140, 84, "306동", "401호", 4, "");
  add("2025-08", 21, "월세", 2000, 145, 59, "302동", "703호", 7, "");
  add("2024-09", 19, "월세", 5000, 120, 84, "310동", "1002호", 10, "");
  rows.sort((a, b) => b.date.localeCompare(a.date));
  DEMO_APT_OBJ.deals = rows;
  return rows;
}

const adState = {
  aptId: null,
  types: ["매매", "전세", "월세"],
  area: "ALL",
  dong: "",
  hoFloor: "",
  sortMode: "date", // date | priceDesc | priceAsc
  rowLimit: 10,
  allMonths: [],
  startIdx: 0,
  endIdx: 0,
  selectedYm: "",
  histOffset: 0,
  is3yOnly: false
};

function getActiveAptObj() {
  if (adState.aptId === "__demo__") {
    buildDemoDealsOnce();
    return DEMO_APT_OBJ;
  }
  return (store.realEstate && store.realEstate.apartments || []).find((x) => x.id === adState.aptId) || null;
}

function fmtManPrice(priceMan, monthlyMan, dealType) {
  const p = Number(priceMan || 0);
  if (dealType === "월세") {
    return `${p.toLocaleString()}/${Number(monthlyMan || 0).toLocaleString()}`;
  }
  if (p >= 10000) {
    const eok = Math.floor(p / 10000);
    const rem = p % 10000;
    return rem > 0 ? `${eok}억 ${rem.toLocaleString()}` : `${eok}억`;
  }
  return `${p.toLocaleString()}만`;
}

function fmtYmKo(ym) {
  if (!ym || ym.length < 7) return "—";
  return `${ym.slice(2, 4)}년 ${Number(ym.slice(5, 7))}월`;
}

function buildMonthsAxis(deals) {
  if (!deals.length) return [];
  const yms = deals.map((d) => d.ym).filter(Boolean).sort();
  const minYm = yms[0], maxYm = yms[yms.length - 1];
  const out = [];
  let [y, m] = minYm.split("-").map(Number);
  const [ey, em] = maxYm.split("-").map(Number);
  let guard = 0;
  while ((y < ey || (y === ey && m <= em)) && guard < 360) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    m++;
    if (m > 12) { m = 1; y++; }
    guard++;
  }
  return out;
}

function getAptNormalizedDeals(ap) {
  const list = Array.isArray(ap.deals) && ap.deals.length
    ? ap.deals
    : (ap.recentDeals || []).map((d, idx) => ({
        id: "rd_" + idx,
        dealType: d.dealType || "매매",
        aptName: d.aptName || ap.name,
        date: d.dealDate || d.date || "",
        ym: (d.dealDate || d.date || "").slice(0, 7),
        day: (d.dealDate || d.date || "").slice(8, 10),
        priceMan: d.priceMan || Math.round(Number(d.price || 0) / 10000),
        monthlyMan: d.monthlyMan || 0,
        area: Number(d.area || ap.area || 84),
        typeCode: Math.floor(Number(d.area || ap.area || 84)),
        dong: d.dong || "",
        ho: d.ho || "",
        floor: String(d.floor || ""),
        info: d.info || "",
        canceled: !!d.canceled
      }));
  return list.filter((d) => d && d.ym);
}

window.openAptDetail = (aptId) => {
  adState.aptId = aptId;
  adState.types = ["매매", "전세", "월세"];
  adState.area = "ALL";
  adState.dong = "";
  adState.hoFloor = "";
  adState.sortMode = "date";
  adState.rowLimit = 10;
  adState.is3yOnly = false;
  const ap = getActiveAptObj();
  if (!ap) return;
  const deals = getAptNormalizedDeals(ap);
  adState.allMonths = buildMonthsAxis(deals);
  adState.startIdx = 0;
  adState.endIdx = Math.max(0, adState.allMonths.length - 1);
  adState.selectedYm = adState.allMonths.length ? adState.allMonths[adState.allMonths.length - 1] : "";
  adState.histOffset = Math.max(0, ap.histOffset || 0);
  $("apt-detail-overlay").classList.remove("hidden");
  renderAptDetail();
  if (!ap.isDemo && deals.length === 0 && cfg.url && (ap.lawdCd || ap.region)) {
    fetchAptHistoryInto(ap, 0).then((ok) => { if (ok && adState.aptId === aptId) renderAptDetail(); });
  }
};

function renderAptDetail() {
  const ap = getActiveAptObj();
  if (!ap) return;
  $("ad-title").textContent = ap.name || "아파트 실거래가";
  $("ad-sample-banner").classList.toggle("hidden", !ap.isDemo);
  const favBtn = $("ad-btn-fav");
  favBtn.textContent = ap.favorite ? "★" : "☆";
  favBtn.classList.toggle("fav-on", !!ap.favorite);
  $("ad-memo-count").textContent = (ap.memos || []).length;
  $("ad-listings-count").textContent = (ap.listings || []).length;

  const allDeals = getAptNormalizedDeals(ap);
  // Ensure months axis updated
  const newMonths = buildMonthsAxis(allDeals);
  if (newMonths.length !== adState.allMonths.length) {
    adState.allMonths = newMonths;
    adState.startIdx = 0;
    adState.endIdx = Math.max(0, newMonths.length - 1);
    if (!adState.selectedYm && newMonths.length) adState.selectedYm = newMonths[newMonths.length - 1];
  }

  // Update area dropdown text
  const areas = [...new Set(allDeals.map((d) => Math.floor(Number(d.area || d.typeCode || 84))))].sort((a, b) => a - b);
  const typeLabel = adState.types.length ? adState.types.join(", ") : "거래유형 없음";
  $("ad-fp-types").textContent = `${typeLabel} ▾`;
  if (adState.area === "ALL") {
    $("ad-fp-area").textContent = areas.length === 1 ? `${Math.round(areas[0] / 3.3058 * 1.25)}평 | 전용 ${areas[0]}㎡` : `전체 평형 (${areas.length}타입)`;
  } else {
    const ar = Number(adState.area);
    $("ad-fp-area").textContent = `전용 ${ar}㎡ (${(ar / 3.3058).toFixed(0)}평형)`;
  }

  // Range slider bounds
  const mLen = adState.allMonths.length;
  const rStart = $("ad-range-start"), rEnd = $("ad-range-end");
  rStart.min = 0; rStart.max = Math.max(0, mLen - 1);
  rEnd.min = 0; rEnd.max = Math.max(0, mLen - 1);
  if (adState.startIdx > adState.endIdx) adState.startIdx = 0;
  rStart.value = adState.startIdx;
  rEnd.value = adState.endIdx;
  const denom = Math.max(1, mLen - 1);
  const pctL = (adState.startIdx / denom) * 100;
  const pctR = (adState.endIdx / denom) * 100;
  $("ad-range-fill").style.left = `${pctL}%`;
  $("ad-range-fill").style.width = `${Math.max(0, pctR - pctL)}%`;
  const startYm = adState.allMonths[adState.startIdx] || "";
  const endYm = adState.allMonths[adState.endIdx] || "";
  $("ad-range-txt").textContent = mLen ? `${fmtYmKo(startYm)} ~ ${fmtYmKo(endYm)}` : "실거래 데이터 없음";
  $("ad-btn-3y").textContent = adState.is3yOnly ? "전체 기간 보기" : "최근 3년 보기";

  // Populate dong / ho-floor selects
  const dongs = [...new Set(allDeals.map((d) => d.dong).filter(Boolean))].sort();
  const hoFloors = [...new Set(allDeals.map((d) => d.ho ? `${d.ho}` : (d.floor ? `${d.floor}층` : "")).filter(Boolean))].sort();
  const dSel = $("ad-filter-dong"), hSel = $("ad-filter-ho");
  dSel.innerHTML = `<option value="">동 선택</option>` + dongs.map((x) => `<option value="${x}" ${adState.dong === x ? "selected" : ""}>${x}</option>`).join("");
  hSel.innerHTML = `<option value="">호/층 선택</option>` + hoFloors.map((x) => `<option value="${x}" ${adState.hoFloor === x ? "selected" : ""}>${x}</option>`).join("");

  // Filter deals by range, types, area, dong, hoFloor
  const visMonths = mLen ? adState.allMonths.slice(adState.startIdx, adState.endIdx + 1) : [];
  const filtered = allDeals.filter((d) => {
    if (!adState.types.includes(d.dealType)) return false;
    if (adState.area !== "ALL" && Math.floor(Number(d.area || d.typeCode || 0)) !== Number(adState.area)) return false;
    if (adState.dong && d.dong !== adState.dong) return false;
    const hfVal = d.ho ? `${d.ho}` : (d.floor ? `${d.floor}층` : "");
    if (adState.hoFloor && hfVal !== adState.hoFloor) return false;
    if (startYm && d.ym < startYm) return false;
    if (endYm && d.ym > endYm) return false;
    return true;
  });

  // Update Selected Month Summary
  const selYm = adState.selectedYm || endYm || "";
  $("ad-sel-month").textContent = selYm ? fmtYmKo(selYm) : "선택 월 없음";
  const renderLine = (id, label, type) => {
    const ms = filtered.filter((d) => d.ym === selYm && d.dealType === type && !d.canceled);
    const el = $(id);
    if (!ms.length) { el.textContent = `${label} 거래내역 없음`; return; }
    if (type === "월세") {
      const avgD = Math.round(ms.reduce((s, d) => s + Number(d.priceMan || 0), 0) / ms.length);
      const avgR = Math.round(ms.reduce((s, d) => s + Number(d.monthlyMan || 0), 0) / ms.length);
      el.textContent = `${label} ${avgD.toLocaleString()}/${avgR.toLocaleString()} · ${ms.length}건`;
    } else {
      const avgP = Math.round(ms.reduce((s, d) => s + Number(d.priceMan || 0), 0) / ms.length);
      el.textContent = `${label} ${avgP.toLocaleString()} / ${ms.length}건 (${fmtManPrice(avgP, 0, type)})`;
    }
  };
  renderLine("ad-sel-sale", "매매", "매매");
  renderLine("ad-sel-jeonse", "전세", "전세");
  renderLine("ad-sel-monthly", "월세", "월세");

  // Render Dual-Axis SVG Chart
  renderAptChartSvg(visMonths, filtered, selYm);

  // Highest price badges (within filtered non-canceled)
  const maxSale = Math.max(0, ...filtered.filter((d) => d.dealType === "매매" && !d.canceled).map((d) => Number(d.priceMan || 0)));
  const maxJeonse = Math.max(0, ...filtered.filter((d) => d.dealType === "전세" && !d.canceled).map((d) => Number(d.priceMan || 0)));

  // Sorting
  const sorted = [...filtered];
  if (adState.sortMode === "priceDesc") {
    sorted.sort((a, b) => Number(b.priceMan || 0) - Number(a.priceMan || 0));
    $("ad-sort-price").textContent = "가격 ↓";
  } else if (adState.sortMode === "priceAsc") {
    sorted.sort((a, b) => Number(a.priceMan || 0) - Number(b.priceMan || 0));
    $("ad-sort-price").textContent = "가격 ↑";
  } else {
    sorted.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    $("ad-sort-price").textContent = "가격 ⇅";
  }

  // Table rendering with month grouping
  const shown = sorted.slice(0, adState.rowLimit);
  const tbody = $("ad-table-body");
  if (!shown.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="padding:26px 8px;color:var(--text-muted);font-weight:700;">조건에 맞는 실거래 내역이 없습니다.<br/><span style="font-size:0.7rem;">우측 상단 [최신 조회 ↻] 또는 [집 내놓기 · 기록]을 이용해 주세요.</span></td></tr>`;
  } else {
    let lastYm = "";
    tbody.innerHTML = shown.map((d) => {
      const ymDisp = d.ym ? `${d.ym.slice(2, 4)}.${d.ym.slice(5, 7)}` : "";
      const isFirst = adState.sortMode === "date" && ymDisp !== lastYm;
      if (isFirst) lastYm = ymDisp;
      const tCls = d.dealType === "매매" ? "sale" : (d.dealType === "전세" ? "jeonse" : "monthly");
      const infoBadge = d.info === "등기"
        ? `<span class="apt-badge-info reg">등기</span>`
        : d.info === "해제"
          ? `<span class="apt-badge-info cancel">해제</span>`
          : d.info
            ? `<span class="apt-badge-info">${d.info}</span>`
            : "";
      const isHigh = !d.canceled && ((d.dealType === "매매" && maxSale > 0 && d.priceMan === maxSale) || (d.dealType === "전세" && maxJeonse > 0 && d.priceMan === maxJeonse));
      return `<tr class="${isFirst ? "month-first" : ""} ${d.canceled ? "canceled" : ""}">` +
        `<td class="td-ym">${isFirst || adState.sortMode !== "date" ? ymDisp : ""}</td>` +
        `<td class="td-day">${d.day || ""}</td>` +
        `<td>${infoBadge}</td>` +
        `<td class="td-price">${isHigh ? `<div><span class="apt-high-tag">최고가</span></div>` : ""}<span class="apt-dtype ${tCls}">${d.dealType}</span><span class="apt-pval ${tCls}">${fmtManPrice(d.priceMan, d.monthlyMan, d.dealType)}</span></td>` +
        `<td>${Math.floor(Number(d.area || d.typeCode || 84))}</td>` +
        `<td style="white-space:nowrap;">${d.dong || "—"}</td>` +
        `<td style="white-space:nowrap;">${d.floor ? d.floor + "층" : "—"}</td>` +
        `</tr>`;
    }).join("");
  }

  // More rows button
  const moreBtn = $("ad-btn-more-rows");
  if (sorted.length <= 10) {
    moreBtn.textContent = `전체 ${sorted.length}건 표시 중`;
  } else if (adState.rowLimit < sorted.length) {
    moreBtn.textContent = `거래현황 더보기 (${sorted.length - adState.rowLimit}건 남음)`;
  } else {
    moreBtn.textContent = `목록 접기 (상위 10건)`;
  }

  // Nearby recent deals
  const nearby = ap.nearbyDeals || [];
  $("ad-nearby-title").textContent = `${ap.region || "주변 지역"} 최근 거래`;
  $("ad-nearby-list").innerHTML = nearby.length
    ? nearby.slice(0, 6).map((n) => `<div class="apt-nearby-item"><div style="min-width:0;flex:1;"><b>${n.aptName}</b><div style="font-size:0.68rem;color:var(--text-muted);"><span class="nowrap-date">${n.date || ""}</span> · <span class="nowrap-token">${Math.floor(Number(n.area || 84))}㎡</span> · <span class="nowrap-token">${n.floor || "-"}층</span></div></div><div style="font-weight:800;color:${n.dealType === "전세" ? "#ea580c" : "#2563eb"};">${n.dealType || "매매"} ${fmtManPrice(n.priceMan || Math.round((n.price || 0) / 10000), n.monthlyMan || 0, n.dealType || "매매")}</div></div>`).join("")
    : `<div class="apt-nearby-item" style="justify-content:center;color:var(--text-muted);">국토부 API 조회 시 같은 지역 최근 거래가 표시됩니다.</div>`;
}

function renderAptChartSvg(visMonths, deals, selYm) {
  const svg = $("ad-chart-svg");
  const W = 420, H = 225, padL = 36, padR = 32, padT = 16, padB = 26;
  const cw = W - padL - padR, ch = H - padT - padB;
  if (!visMonths.length) {
    svg.innerHTML = `<text x="210" y="115" text-anchor="middle" fill="#64748b" font-size="13" font-weight="700">표시할 실거래가 데이터가 없습니다</text>`;
    return;
  }

  const byYm = {};
  visMonths.forEach((ym) => { byYm[ym] = { s: [], j: [], m: [] }; });
  deals.filter((d) => !d.canceled).forEach((d) => {
    if (!byYm[d.ym]) return;
    if (d.dealType === "매매") byYm[d.ym].s.push(Number(d.priceMan || 0));
    else if (d.dealType === "전세") byYm[d.ym].j.push(Number(d.priceMan || 0));
    else if (d.dealType === "월세") byYm[d.ym].m.push(Number(d.priceMan || 0));
  });

  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  const allPrices = [];
  let maxCnt = 1;
  visMonths.forEach((ym) => {
    const b = byYm[ym];
    [b.s, b.j, b.m].forEach((arr) => { const a = avg(arr); if (a !== null) allPrices.push(a); });
    const tot = b.s.length + b.j.length + b.m.length;
    if (tot > maxCnt) maxCnt = tot;
  });

  const maxP = Math.max(10000, Math.ceil((Math.max(10000, ...allPrices) * 1.1) / 10000) * 10000);
  const maxCScale = Math.max(4, Math.ceil(maxCnt * 1.4 / 2) * 2);
  const xOf = (i) => padL + (visMonths.length === 1 ? cw / 2 : (i / (visMonths.length - 1)) * cw);
  const yOfP = (p) => padT + ch - (Math.min(maxP, Math.max(0, p)) / maxP) * ch;
  const hOfC = (c) => (c / maxCScale) * (ch * 0.42);

  let html = "";
  // Horizontal grid lines + Left/Right Y axes
  for (let g = 0; g <= 4; g++) {
    const y = padT + (ch / 4) * g;
    const pVal = Math.round(((4 - g) / 4) * (maxP / 10000));
    const cVal = Math.round(((4 - g) / 4) * maxCScale);
    html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-width="1"/>`;
    html += `<text x="${padL - 5}" y="${y + 4}" text-anchor="end" font-size="9.5" fill="var(--text-muted)">${pVal === 0 ? "0" : pVal + "억"}</text>`;
    html += `<text x="${W - padR + 5}" y="${y + 4}" text-anchor="start" font-size="9.5" fill="var(--text-muted)">${cVal === 0 ? "0" : cVal + "건"}</text>`;
  }

  // Selected month vertical highlight
  const selIdx = visMonths.indexOf(selYm);
  if (selIdx > -1) {
    const sx = xOf(selIdx);
    html += `<line x1="${sx}" y1="${padT}" x2="${sx}" y2="${padT + ch}" stroke="var(--emerald)" stroke-width="1.3" stroke-dasharray="3 2" opacity="0.65"/>`;
  }

  // Bottom volume bars
  const barW = Math.max(2.2, Math.min(8, (cw / Math.max(1, visMonths.length)) * 0.65));
  visMonths.forEach((ym, i) => {
    const b = byYm[ym];
    const x = xOf(i) - barW / 2;
    let yBase = padT + ch;
    const addBar = (cnt, col) => {
      if (!cnt) return;
      const bh = hOfC(cnt);
      html += `<rect x="${x.toFixed(1)}" y="${(yBase - bh).toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" fill="${col}" opacity="0.45" rx="1"/>`;
      yBase -= bh;
    };
    addBar(b.s.length, "#2563eb");
    addBar(b.j.length, "#ea580c");
    addBar(b.m.length, "#059669");
  });

  // Price trend lines + dots
  const drawSeries = (key, color) => {
    const pts = [];
    visMonths.forEach((ym, i) => {
      const a = avg(byYm[ym][key]);
      if (a !== null) pts.push({ x: xOf(i), y: yOfP(a), ym });
    });
    if (pts.length >= 2) {
      html += `<polyline fill="none" stroke="${color}" stroke-width="1.8" points="${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}"/>`;
    }
    pts.forEach((p) => {
      const isSel = p.ym === selYm;
      html += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isSel ? 4.2 : 2.3}" fill="${color}" stroke="${isSel ? '#fff' : 'none'}" stroke-width="1.3"/>`;
    });
  };
  if (adState.types.includes("매매")) drawSeries("s", "#2563eb");
  if (adState.types.includes("전세")) drawSeries("j", "#ea580c");
  if (adState.types.includes("월세")) drawSeries("m", "#059669");

  // X-axis labels (up to 6 evenly spaced)
  const step = Math.max(1, Math.ceil(visMonths.length / 6));
  for (let i = 0; i < visMonths.length; i += step) {
    const ym = visMonths[i];
    const lbl = visMonths.length > 24 ? `${ym.slice(2, 4)}년` : `${ym.slice(2, 4)}.${ym.slice(5, 7)}`;
    html += `<text x="${xOf(i).toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${lbl}</text>`;
  }

  // Click/tap hit-area to select closest month
  html += `<rect x="${padL}" y="${padT}" width="${cw}" height="${ch}" fill="transparent" id="ad-chart-hit"/>`;
  svg.innerHTML = html;

  svg.onclick = (ev) => {
    const rect = svg.getBoundingClientRect();
    const px = ((ev.clientX - rect.left) / rect.width) * W;
    const ratio = Math.max(0, Math.min(1, (px - padL) / cw));
    const idx = Math.round(ratio * (visMonths.length - 1));
    if (visMonths[idx]) {
      adState.selectedYm = visMonths[idx];
      renderAptDetail();
    }
  };
}

async function fetchAptHistoryInto(ap, offsetMonths) {
  if (!cfg.url) { openSettings(); return false; }
  showToast(`'${ap.name}' 매매·전월세 실거래가 조회 중...`);
  try {
    const res = await fetch(gasUrl({
      type: "aptHistory",
      q: ap.name,
      region: ap.region || "",
      lawdCd: ap.lawdCd || "",
      area: ap.area || "",
      apiKey: cfg.molitKey || DEFAULTS.molitKey || "",
      months: 12,
      offsetMonths: offsetMonths || 0
    }));
    const data = await res.json();
    if (!data || !data.ok || !data.data) {
      showToast((data && data.error) || "실거래가 조회 실패 (Apps Script v22 재배포 확인)");
      return false;
    }
    const newDeals = data.data.deals || [];
    const existing = Array.isArray(ap.deals) ? ap.deals : [];
    const mergedMap = {};
    existing.forEach((d) => { mergedMap[`${d.dealType}_${d.date}_${d.priceMan}_${d.floor}_${d.area}`] = d; });
    newDeals.forEach((d) => { mergedMap[`${d.dealType}_${d.date}_${d.priceMan}_${d.floor}_${d.area}`] = d; });
    ap.deals = Object.values(mergedMap).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (data.data.nearbyDeals && data.data.nearbyDeals.length) ap.nearbyDeals = data.data.nearbyDeals;
    if (data.data.complexNo) ap.complexNo = data.data.complexNo;
    ap.histOffset = Math.max(Number(ap.histOffset || 0), Number(offsetMonths || 0) + 12);
    const latestSale = ap.deals.find((d) => d.dealType === "매매" && !d.canceled);
    if (latestSale) {
      ap.currentPrice = Number(latestSale.priceMan) * 10000;
      ap.recentDealDate = latestSale.date;
      ap.recentDealFloor = latestSale.floor;
      ap.recentDealSource = data.data.source || "국토부";
    }
    saveStore();
    showToast(`${ap.name}: 총 ${ap.deals.length}건 실거래가 반영 완료!`);
    return true;
  } catch (e) {
    showToast("실거래가 조회 실패: Apps Script v22 재배포 확인");
    return false;
  }
}

// Bindings for v22 Real Estate Detail Screen
$("btn-demo-apt").onclick = () => openAptDetail("__demo__");
$("btn-close-apt-detail").onclick = () => $("apt-detail-overlay").classList.add("hidden");
$("ad-btn-map").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const q = encodeURIComponent((ap.region ? ap.region + " " : "") + ap.name.replace(" (예시)", ""));
  window.open(`https://m.land.naver.com/search/result/${q}`, "_blank");
};
$("ad-btn-share").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const txt = `${ap.name} | 최근 시세: ${fmtKRW(ap.currentPrice || ap.buyPrice)} | 구매가: ${fmtKRW(ap.buyPrice || 0)}`;
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => showToast("단지 요약이 복사되었습니다.")).catch(() => showToast(txt));
  else showToast(txt);
};
$("ad-btn-fav").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  ap.favorite = !ap.favorite;
  if (!ap.isDemo) saveStore();
  renderAptDetail();
};
$("ad-btn-memo").onclick = () => { renderAptMemos(); $("apt-memo-modal").classList.remove("hidden"); };
function renderAptMemos() {
  const ap = getActiveAptObj(); if (!ap) return;
  const ms = ap.memos || [];
  $("ad-memo-list").innerHTML = ms.length
    ? ms.map((m) => `<div class="info-item" style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;"><div><div class="info-title" style="font-weight:700;">${m.text}</div><div class="info-sub"><span class="nowrap-date">${m.date}</span></div></div><button class="btn-del" onclick="deleteAptMemo('${m.id}')">삭제</button></div>`).join("")
    : `<div class="empty-box">등록된 메모가 없습니다.</div>`;
}
window.deleteAptMemo = (mid) => {
  const ap = getActiveAptObj(); if (!ap) return;
  ap.memos = (ap.memos || []).filter((m) => m.id !== mid);
  if (!ap.isDemo) saveStore();
  renderAptMemos();
  renderAptDetail();
};
$("btn-save-apt-memo").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const txt = $("ad-memo-input").value.trim();
  if (!txt) return showToast("메모 내용을 입력하세요.");
  if (!Array.isArray(ap.memos)) ap.memos = [];
  ap.memos.unshift({ id: "m" + Date.now(), date: new Date().toISOString().slice(0, 10), text: txt });
  $("ad-memo-input").value = "";
  if (!ap.isDemo) saveStore();
  renderAptMemos();
  renderAptDetail();
};

$("ad-btn-filter").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const deals = getAptNormalizedDeals(ap);
  const areas = [...new Set(deals.map((d) => Math.floor(Number(d.area || d.typeCode || 84))))].sort((a, b) => a - b);
  $("af-area-select").innerHTML = `<option value="ALL">전체 평형</option>` + areas.map((a) => `<option value="${a}" ${String(adState.area) === String(a) ? "selected" : ""}>전용 ${a}㎡ (${(a / 3.3058).toFixed(0)}평형)</option>`).join("");
  document.querySelectorAll("[data-ftype]").forEach((btn) => {
    btn.classList.toggle("on", adState.types.includes(btn.dataset.ftype));
    btn.onclick = () => btn.classList.toggle("on");
  });
  $("apt-filter-modal").classList.remove("hidden");
};
$("btn-apply-apt-filter").onclick = () => {
  const selTypes = [...document.querySelectorAll("[data-ftype].on")].map((b) => b.dataset.ftype);
  if (!selTypes.length) return showToast("거래유형을 1개 이상 선택하세요.");
  adState.types = selTypes;
  adState.area = $("af-area-select").value;
  adState.rowLimit = 10;
  $("apt-filter-modal").classList.add("hidden");
  renderAptDetail();
};

$("ad-btn-refresh").onclick = async () => {
  const ap = getActiveAptObj(); if (!ap) return;
  if (ap.isDemo) return showToast("예시 화면입니다. [+ 아파트]로 실제 단지를 추가한 뒤 조회하세요.");
  await fetchAptHistoryInto(ap, 0);
  renderAptDetail();
};
$("ad-btn-fetch-live").onclick = () => {
  $("apt-detail-overlay").classList.add("hidden");
  $("btn-add-apt").click();
};
$("ad-btn-load-more-hist").onclick = async () => {
  const ap = getActiveAptObj(); if (!ap) return;
  if (ap.isDemo) return showToast("예시 화면은 이미 2021~2026년 데이터가 들어 있습니다.");
  await fetchAptHistoryInto(ap, adState.histOffset || 12);
  adState.histOffset = ap.histOffset || 12;
  renderAptDetail();
};

$("ad-range-start").oninput = (e) => {
  const v = Number(e.target.value);
  adState.startIdx = Math.min(v, adState.endIdx);
  adState.is3yOnly = false;
  renderAptDetail();
};
$("ad-range-end").oninput = (e) => {
  const v = Number(e.target.value);
  adState.endIdx = Math.max(v, adState.startIdx);
  adState.is3yOnly = false;
  renderAptDetail();
};
$("ad-btn-3y").onclick = () => {
  const mLen = adState.allMonths.length;
  if (!mLen) return;
  if (adState.is3yOnly) {
    adState.startIdx = 0; adState.endIdx = mLen - 1; adState.is3yOnly = false;
  } else {
    adState.startIdx = Math.max(0, mLen - 36); adState.endIdx = mLen - 1; adState.is3yOnly = true;
  }
  renderAptDetail();
};
$("ad-filter-dong").onchange = (e) => { adState.dong = e.target.value; adState.rowLimit = 10; renderAptDetail(); };
$("ad-filter-ho").onchange = (e) => { adState.hoFloor = e.target.value; adState.rowLimit = 10; renderAptDetail(); };
$("ad-sort-price").onclick = () => {
  adState.sortMode = adState.sortMode === "date" ? "priceDesc" : (adState.sortMode === "priceDesc" ? "priceAsc" : "date");
  renderAptDetail();
};
$("ad-btn-more-rows").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const tot = getAptNormalizedDeals(ap).length;
  if (adState.rowLimit < tot) adState.rowLimit += 20;
  else adState.rowLimit = 10;
  renderAptDetail();
};
$("ad-btn-listings").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const q = encodeURIComponent((ap.region ? ap.region + " " : "") + ap.name.replace(" (예시)", ""));
  window.open(`https://m.land.naver.com/search/result/${q}`, "_blank");
};

// 집 내놓기 / 실거래 수동 기록
$("ad-btn-sell").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  $("adeal-date").value = new Date().toISOString().slice(0, 10);
  $("adeal-area").value = ap.area || 84;
  $("adeal-price-man").value = "";
  $("adeal-rent-man").value = "";
  $("adeal-dong").value = "";
  $("adeal-ho").value = "";
  $("adeal-floor").value = "";
  $("apt-deal-modal").classList.remove("hidden");
};
$("btn-save-adeal").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const kind = $("adeal-kind").value;
  const dealType = $("adeal-type").value;
  const date = $("adeal-date").value || new Date().toISOString().slice(0, 10);
  const priceMan = Number($("adeal-price-man").value || 0);
  const monthlyMan = Number($("adeal-rent-man").value || 0);
  if (priceMan <= 0) return showToast("가격/보증금(만원)을 입력하세요.");
  const rec = {
    id: "u_" + Date.now(),
    dealType, date, ym: date.slice(0, 7), day: date.slice(8, 10),
    priceMan, monthlyMan,
    area: Number($("adeal-area").value || 84),
    typeCode: Math.floor(Number($("adeal-area").value || 84)),
    dong: $("adeal-dong").value.trim(),
    ho: $("adeal-ho").value.trim(),
    floor: $("adeal-floor").value.trim(),
    info: $("adeal-info").value,
    canceled: $("adeal-info").value === "해제",
    source: "직접기록"
  };
  if (kind === "listing") {
    if (!Array.isArray(ap.listings)) ap.listings = [];
    ap.listings.unshift(rec);
    showToast("매물 희망가 기록이 추가되었습니다.");
  } else {
    if (!Array.isArray(ap.deals)) ap.deals = [];
    ap.deals.unshift(rec);
    if (dealType === "매매" && !rec.canceled) ap.currentPrice = priceMan * 10000;
    showToast("실거래 내역이 차트·표에 추가되었습니다.");
  }
  if (!ap.isDemo) saveStore();
  $("apt-deal-modal").classList.add("hidden");
  renderAptDetail();
};

// VS 가격비교 모달
$("ad-btn-vs").onclick = () => {
  const ap = getActiveAptObj(); if (!ap) return;
  const opts = [];
  (store.realEstate.apartments || []).forEach((x) => {
    if (x.id !== ap.id) opts.push({ id: x.id, label: x.name });
  });
  opts.push({ id: "__same_59__", label: `${ap.name.replace(" (예시)", "")} (타 평형 비교)` });
  $("vs-target-select").innerHTML = opts.map((o) => `<option value="${o.id}">${o.label}</option>`).join("");
  renderVsChart();
  $("apt-vs-modal").classList.remove("hidden");
};
$("vs-target-select").onchange = renderVsChart;
$("vs-deal-type").onchange = renderVsChart;
function renderVsChart() {
  const ap = getActiveAptObj(); if (!ap) return;
  const targetId = $("vs-target-select").value;
  const dType = $("vs-deal-type").value || "매매";
  const aDeals = getAptNormalizedDeals(ap).filter((d) => d.dealType === dType && !d.canceled);
  let bDeals = [], bName = "";
  if (targetId === "__same_59__") {
    bName = "타 평형(비교선)";
    bDeals = aDeals.map((d) => ({ ym: d.ym, priceMan: Math.round(d.priceMan * 0.78) }));
  } else {
    const bp = (store.realEstate.apartments || []).find((x) => x.id === targetId);
    if (bp) { bName = bp.name; bDeals = getAptNormalizedDeals(bp).filter((d) => d.dealType === dType && !d.canceled); }
  }
  const yms = [...new Set([...aDeals.map((d) => d.ym), ...bDeals.map((d) => d.ym)])].sort().slice(-24);
  const svg = $("vs-chart-svg");
  if (!yms.length) {
    svg.innerHTML = `<text x="180" y="95" text-anchor="middle" fill="#64748b" font-size="12">비교할 ${dType} 실거래 데이터가 없습니다.</text>`;
    $("vs-summary").textContent = "비교 대상 단지의 실거래가 조회 후 다시 열어주세요.";
    return;
  }
  const mapAvg = (arr) => {
    const m = {};
    arr.forEach((d) => { if (!m[d.ym]) m[d.ym] = []; m[d.ym].push(Number(d.priceMan || 0)); });
    return yms.map((ym) => m[ym] ? Math.round(m[ym].reduce((s, v) => s + v, 0) / m[ym].length) : null);
  };
  const sA = mapAvg(aDeals), sB = mapAvg(bDeals);
  const allP = [...sA, ...sB].filter((v) => v !== null);
  const maxP = Math.max(10000, Math.max(...allP) * 1.1);
  const xOf = (i) => 38 + (yms.length === 1 ? 150 : (i / (yms.length - 1)) * 304);
  const yOf = (p) => 160 - (p / maxP) * 138;
  const line = (arr, col) => {
    const pts = arr.map((v, i) => v !== null ? `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}` : null).filter(Boolean);
    return pts.length >= 2 ? `<polyline fill="none" stroke="${col}" stroke-width="2.2" points="${pts.join(" ")}"/>` : "";
  };
  svg.innerHTML = `<line x1="38" y1="160" x2="342" y2="160" stroke="var(--border)"/><text x="34" y="28" text-anchor="end" font-size="9" fill="var(--text-muted)">${(maxP/10000).toFixed(1)}억</text><text x="34" y="160" text-anchor="end" font-size="9" fill="var(--text-muted)">0</text>${line(sA, "#4f46e5")}${line(sB, "#ea580c")}`;
  const lastA = [...sA].reverse().find((v) => v !== null) || 0;
  const lastB = [...sB].reverse().find((v) => v !== null) || 0;
  $("vs-summary").innerHTML = `<b style="color:#4f46e5;">● ${ap.name}</b>: 최근 ${dType} <b>${fmtManPrice(lastA, 0, dType)}</b><br/><b style="color:#ea580c;">● ${bName}</b>: 최근 ${dType} <b>${fmtManPrice(lastB, 0, dType)}</b>`;
}

function renderAll(){populateAccountSelects();renderHome();renderAssets();renderHeatmapPage();renderDca();renderDividends();renderRealEstate();}
normalizeStore();syncAssetsToDividends();syncAssetsToDca();bindAutoTickerInputs();bindDcaScheduleControls();recordHistorySnapshot();recordCurrentYearDivSnapshot();renderAll();
async function runAutoRefreshCycle() {
  if (!cfg.url) return;
  try {
    await refreshIndices();
    await refreshPrices();
    await refreshDividends(true);
    const todayStr = new Date().toISOString().slice(0, 10);
    if (store.realEstate && (store.realEstate.apartments || []).length && store.realEstate.lastAutoRefreshDate !== todayStr) {
      await refreshAllAptHistories(true);
    }
    if ($("auto-refresh-status")) {
      const now = new Date();
      $("auto-refresh-status").textContent = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")} 자동`;
    }
  } catch (e) {}
}
setInterval(runAutoRefreshCycle, 5 * 60 * 1000);
if (cfg.url) { setTimeout(runAutoRefreshCycle, 1500); }
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
