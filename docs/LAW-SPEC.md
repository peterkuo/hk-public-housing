# LAW-SPEC: Hong Kong Public Rental Housing (PRH) Eligibility Limits (`hk-public-housing`)

## 1. Metadata & Effective Window
- **App Slug**: `hk-public-housing`
- **Jurisdiction**: Hong Kong SAR (HK)
- **Statute / Scheme**: Hong Kong Housing Authority (HKHA) 2026/27 Public Rental Housing (PRH) Income and Net Asset Limits (Effective `2026-04-01`)
- **Active Law Window**: `2026-04-01` to `2027-03-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: HKD (HK$); exact integer HKD limits.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Hong Kong Housing Authority (HKHA) | Income and Asset Limits for Public Rental Housing (Effective 1 April 2026) | https://www.housingauthority.gov.hk/en/flat-application/income-and-asset-limits/index.html |
| S2 | HKSAR Government Press Release (info.gov.hk) | Housing Authority Approves 2026/27 PRH Income and Asset Limits | https://www.info.gov.hk/gia/general/202603/index.htm |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `scheduleYear` | enum | `2026-27` \| `2025-26` | `2026-27` | Active HKHA PRH schedule year; defaults to `2026-27` (effective `2026-04-01`), with optional `2025-26` historical comparison. |
| `householdSize` | integer | `1..10` | `2` | Household size (`10` represents 10 persons or above). |
| `monthlyGrossIncomeHkd` | money (integer HKD) | `0..500000` | `20000` | Total monthly gross household income in whole HKD (ungrouped). |
| `monthlyMandatoryMpfHkd` | money (integer HKD) | `0..50000` | `0` | Mandatory statutory MPF/ORSO employee contributions deductible from gross income for PRH assessment (5% of relevant income `>= HK$7,100`, capped at `HK$1,500`/earner/month). |
| `netAssetsHkd` | money (integer HKD) | `0..10000000` | `200000` | Total household net asset value in whole HKD (ungrouped). |
| `allElderly60Plus` | enum | `no` \| `yes` | `no` | `yes` if all household members are elderly aged 60+ (doubles the PRH net asset limit; HOS White Form does not double). |

### 3.2 Core Statutory Constants (Effective `2026-04-01`)
1. **2026/27 PRH Monthly Income & Net Asset Limits (Regular Families, S1)**:
   - 1p: **`HK$13,230`** / **`HK$295,000`**; 2p: **`HK$20,680`** / **`HK$400,000`**; 3p: **`HK$25,870`** / **`HK$521,000`**; 4p: **`HK$32,020`** / **`HK$608,000`**; 5p: **`HK$40,150`** / **`HK$675,000`**; 6p: **`HK$46,620`** / **`HK$731,000`**; 7p: **`HK$51,400`** / **`HK$781,000`**; 8p: **`HK$57,470`** / **`HK$816,000`**; 9p: **`HK$63,380`** / **`HK$904,000`**; 10p+: **`HK$69,150`** / **`HK$974,000`**.
2. **2025/26 PRH Reference Schedule (Effective `2025-04-01`, optional comparison)**:
   - 1p: `HK$13,090` / `HK$291,000`; 2p: `HK$20,230` / `HK$394,000`; 3p: `HK$25,100` / `HK$514,000`; 4p: `HK$31,000` / `HK$600,000`; 5p: `HK$38,650` / `HK$666,000`; 6p: `HK$45,440` / `HK$721,000`; 7p: `HK$49,930` / `HK$770,000`; 8p: `HK$55,830` / `HK$805,000`; 9p: `HK$61,570` / `HK$892,000`; 10p+: `HK$67,180` / `HK$961,000`.
3. **MPF Deduction & All-Elderly Concession** (S1):
   - Mandatory MPF contributions are deducted from gross income (`netIncome = max(0, gross - mpf)`).
   - If all members are aged 60+, the PRH net asset limit is **`2×`** the regular family limit.
4. **HOS White Form Reference Limits** (S1):
   - 1p: `HK$30,000` income / `HK$615,000` net assets; 2p+: `HK$60,000` income / `HK$1,230,000` net assets (no 2× elderly asset doubling).

### 3.3 Exact Calculation Algorithm
```text
INC_2026 = { 1:13230, 2:20680, 3:25870, 4:32020, 5:40150, 6:46620, 7:51400, 8:57470, 9:63380, 10:69150 }
AST_2026 = { 1:295000, 2:400000, 3:521000, 4:608000, 5:675000, 6:731000, 7:781000, 8:816000, 9:904000, 10:974000 }
INC_2025 = { 1:13090, 2:20230, 3:25100, 4:31000, 5:38650, 6:45440, 7:49930, 8:55830, 9:61570, 10:67180 }
AST_2025 = { 1:291000, 2:394000, 3:514000, 4:600000, 5:666000, 6:721000, 7:770000, 8:805000, 9:892000, 10:961000 }
incomeLimitHkd = (scheduleYear == '2025-26' ? INC_2025 : INC_2026)[householdSize]
baseAssetLimitHkd = (scheduleYear == '2025-26' ? AST_2025 : AST_2026)[householdSize]
assetLimitHkd = baseAssetLimitHkd * (allElderly60Plus == 'yes' ? 2 : 1)
netIncomeHkd = max(0, monthlyGrossIncomeHkd - monthlyMandatoryMpfHkd)
incomePass = (netIncomeHkd <= incomeLimitHkd)
assetPass = (netAssetsHkd <= assetLimitHkd)
eligible = incomePass and assetPass
incomeHeadroomHkd = incomeLimitHkd - netIncomeHkd
assetHeadroomHkd = assetLimitHkd - netAssetsHkd
hosIncomeLimitHkd = (householdSize == 1 ? 30000 : 60000)
hosAssetLimitHkd = (householdSize == 1 ? 615000 : 1230000)
hosEligible = (netIncomeHkd <= hosIncomeLimitHkd) and (netAssetsHkd <= hosAssetLimitHkd)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (1-person exact limit HK$13,230 / HK$295,000 -> eligible)**: `householdSize=1, monthlyGrossIncomeHkd=13230, monthlyMandatoryMpfHkd=0, netAssetsHkd=295000, allElderly60Plus=no -> incomeLimitHkd=13230, assetLimitHkd=295000, netIncomeHkd=13230, eligible=true` (S1).
2. **Case 2 (1-person HK$13,900 gross minus HK$695 MPF = HK$13,205 -> eligible)**: `householdSize=1, monthlyGrossIncomeHkd=13900, monthlyMandatoryMpfHkd=695, netAssetsHkd=100000, allElderly60Plus=no -> incomeLimitHkd=13230, assetLimitHkd=295000, netIncomeHkd=13205, eligible=true` (S1).
3. **Case 3 (2-person HK$20,681 -> ineligible, +$1 over limit)**: `householdSize=2, monthlyGrossIncomeHkd=20681, monthlyMandatoryMpfHkd=0, netAssetsHkd=200000, allElderly60Plus=no -> incomeLimitHkd=20680, assetLimitHkd=400000, netIncomeHkd=20681, eligible=false` (S1).
4. **Case 4 (4-person HK$32,000 / HK$608,000 -> eligible)**: `householdSize=4, monthlyGrossIncomeHkd=32000, monthlyMandatoryMpfHkd=0, netAssetsHkd=608000, allElderly60Plus=no -> incomeLimitHkd=32020, assetLimitHkd=608000, netIncomeHkd=32000, eligible=true` (S1).
5. **Case 5 (2-person all-elderly 60+ assets HK$750,000 <= doubled HK$800,000 -> eligible)**: `householdSize=2, monthlyGrossIncomeHkd=15000, monthlyMandatoryMpfHkd=0, netAssetsHkd=750000, allElderly60Plus=yes -> incomeLimitHkd=20680, assetLimitHkd=800000, netIncomeHkd=15000, eligible=true` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified HKHA 2026/27 PRH income & net asset limits effective April 1, 2026 (1–10+ persons, MPF deduction, all-elderly 2× asset limit) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | r0-auditor-p2t1b1 | `implementation-bug` | Read-only audit vs `calc.js`/`app.js`: 2026-27 table accurate, but app defaults to 2025-26 limits (`OUTDATED_YEAR`). | S1, S2 |
| 2026-12-31 | t1-upgrade-worker | `verified-enacted-in-force` | Upgraded `hk-public-housing` to `calculator-kit v1.2` (`v1.1.0-shell`), set default `scheduleYear` to `2026-27` in `descriptor.json` and UI, verified 34 independent hand-calculated Oracles and all 8 hard gates. | S1, S2 |
