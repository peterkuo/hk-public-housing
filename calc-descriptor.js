'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "hk-public-housing",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "HK",
    "jurisdiction": "Hong Kong SAR",
    "taxYear": "2026/27",
    "effectiveFrom": "2026-04-01",
    "effectiveTo": "2027-03-31",
    "reviewDue": "2027-04-01",
    "authority": "Hong Kong Housing Authority (HKHA) — 2026/27 Public Rental Housing (PRH) Income & Net Asset Limits (Effective 1 April 2026)",
    "officialUrl": "https://www.housingauthority.gov.hk/en/flat-application/income-and-asset-limits/index.html",
    "checkedAt": "2026-12-31",
    "timeZone": "Asia/Hong_Kong",
    "sources": [
      "HKHA — Income and Asset Limits for Public Rental Housing (Effective 1 April 2026): https://www.housingauthority.gov.hk/en/flat-application/income-and-asset-limits/index.html",
      "HKSAR Government Press Release (info.gov.hk) — Housing Authority Approves 2026/27 PRH Income and Asset Limits: https://www.info.gov.hk/gia/general/202603/index.htm"
    ],
    "exclusions": [
      "Green Form applicants (generally exempt from PRH/HOS income and asset limits) and non-elderly one-person Quota and Points System (QPS) waiting-time scoring",
      "Domestic property ownership restrictions (24-month rule for HOS White Form / PRH) and 7-year Hong Kong residence eligibility tests"
    ],
    "assumptions": [
      "2026/27 HKHA PRH limits (effective 1 April 2026) are the default active schedule, with optional 2025/26 historical comparison",
      "All monetary values use exact whole integer HKD (moneyDigits = 0); mandatory statutory MPF/ORSO contributions are deducted before income comparison",
      "All-elderly households (all members aged 60+) receive 2x PRH net asset limit; HOS White Form reference limits do not double for elderly households"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "hk-ha-prh-2026-27",
      "from": "2026-04-01",
      "toExclusive": "2027-04-01",
      "paramsRef": "hk2026_27"
    },
    {
      "id": "hk-ha-prh-2025-26",
      "from": "2025-04-01",
      "toExclusive": "2026-04-01",
      "paramsRef": "hk2025_26"
    }
  ],
  "format": {
    "currency": "HKD",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "scheduleYear",
      "type": "enum",
      "options": [
        "2026-27",
        "2025-26"
      ],
      "default": "2026-27",
      "privacy": "public",
      "required": true
    },
    {
      "id": "householdSize",
      "type": "integer",
      "min": "1",
      "max": "10",
      "default": "2",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthlyGrossIncomeHkd",
      "type": "money",
      "min": "0",
      "max": "500000",
      "default": "20000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "monthlyMandatoryMpfHkd",
      "type": "money",
      "min": "0",
      "max": "50000",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "netAssetsHkd",
      "type": "money",
      "min": "0",
      "max": "10000000",
      "default": "200000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "allElderly60Plus",
      "type": "enum",
      "options": [
        "no",
        "yes"
      ],
      "default": "no",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "hk2026_27": {
      "maxIncomeHkd": "500000",
      "maxMpfHkd": "50000",
      "maxAssetsHkd": "10000000",
      "hos1Income": "30000",
      "hos1Asset": "615000",
      "hos2Income": "60000",
      "hos2Asset": "1230000",
      "limits2026": {
        "1": {
          "income": "13230",
          "asset": "295000"
        },
        "2": {
          "income": "20680",
          "asset": "400000"
        },
        "3": {
          "income": "25870",
          "asset": "521000"
        },
        "4": {
          "income": "32020",
          "asset": "608000"
        },
        "5": {
          "income": "40150",
          "asset": "675000"
        },
        "6": {
          "income": "46620",
          "asset": "731000"
        },
        "7": {
          "income": "51400",
          "asset": "781000"
        },
        "8": {
          "income": "57470",
          "asset": "816000"
        },
        "9": {
          "income": "63380",
          "asset": "904000"
        },
        "10": {
          "income": "69150",
          "asset": "974000"
        }
      },
      "limits2025": {
        "1": {
          "income": "13090",
          "asset": "291000"
        },
        "2": {
          "income": "20230",
          "asset": "394000"
        },
        "3": {
          "income": "25100",
          "asset": "514000"
        },
        "4": {
          "income": "31000",
          "asset": "600000"
        },
        "5": {
          "income": "38650",
          "asset": "666000"
        },
        "6": {
          "income": "45440",
          "asset": "721000"
        },
        "7": {
          "income": "49930",
          "asset": "770000"
        },
        "8": {
          "income": "55830",
          "asset": "805000"
        },
        "9": {
          "income": "61570",
          "asset": "892000"
        },
        "10": {
          "income": "67180",
          "asset": "961000"
        }
      }
    },
    "hk2025_26": {
      "maxIncomeHkd": "500000",
      "maxMpfHkd": "50000",
      "maxAssetsHkd": "10000000",
      "hos1Income": "30000",
      "hos1Asset": "615000",
      "hos2Income": "60000",
      "hos2Asset": "1230000",
      "limits2026": {
        "1": {
          "income": "13230",
          "asset": "295000"
        },
        "2": {
          "income": "20680",
          "asset": "400000"
        },
        "3": {
          "income": "25870",
          "asset": "521000"
        },
        "4": {
          "income": "32020",
          "asset": "608000"
        },
        "5": {
          "income": "40150",
          "asset": "675000"
        },
        "6": {
          "income": "46620",
          "asset": "731000"
        },
        "7": {
          "income": "51400",
          "asset": "781000"
        },
        "8": {
          "income": "57470",
          "asset": "816000"
        },
        "9": {
          "income": "63380",
          "asset": "904000"
        },
        "10": {
          "income": "69150",
          "asset": "974000"
        }
      },
      "limits2025": {
        "1": {
          "income": "13090",
          "asset": "291000"
        },
        "2": {
          "income": "20230",
          "asset": "394000"
        },
        "3": {
          "income": "25100",
          "asset": "514000"
        },
        "4": {
          "income": "31000",
          "asset": "600000"
        },
        "5": {
          "income": "38650",
          "asset": "666000"
        },
        "6": {
          "income": "45440",
          "asset": "721000"
        },
        "7": {
          "income": "49930",
          "asset": "770000"
        },
        "8": {
          "income": "55830",
          "asset": "805000"
        },
        "9": {
          "income": "61570",
          "asset": "892000"
        },
        "10": {
          "income": "67180",
          "asset": "961000"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedSize",
      "op": "round.clamp",
      "args": [
        "$in.householdSize"
      ],
      "hardMin": {
        "int": "1"
      },
      "hardMax": {
        "int": "10"
      },
      "errorField": "householdSize"
    },
    {
      "id": "checkedGross",
      "op": "round.clamp",
      "args": [
        "$in.monthlyGrossIncomeHkd"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxIncomeHkd",
      "errorField": "monthlyGrossIncomeHkd"
    },
    {
      "id": "checkedMpf",
      "op": "round.clamp",
      "args": [
        "$in.monthlyMandatoryMpfHkd"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxMpfHkd",
      "errorField": "monthlyMandatoryMpfHkd"
    },
    {
      "id": "checkedAssets",
      "op": "round.clamp",
      "args": [
        "$in.netAssetsHkd"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxAssetsHkd",
      "errorField": "netAssetsHkd"
    },
    {
      "id": "is2025Schedule",
      "op": "logic.eq",
      "args": [
        "$in.scheduleYear",
        {
          "literal": "2025-26"
        }
      ]
    },
    {
      "id": "isAllElderly",
      "op": "logic.eq",
      "args": [
        "$in.allElderly60Plus",
        {
          "literal": "yes"
        }
      ]
    },
    {
      "id": "income2026",
      "op": "lookup.exact",
      "args": [
        "$p.limits2026",
        "$n.checkedSize"
      ],
      "field": "income"
    },
    {
      "id": "asset2026",
      "op": "lookup.exact",
      "args": [
        "$p.limits2026",
        "$n.checkedSize"
      ],
      "field": "asset"
    },
    {
      "id": "income2025",
      "op": "lookup.exact",
      "args": [
        "$p.limits2025",
        "$n.checkedSize"
      ],
      "field": "income"
    },
    {
      "id": "asset2025",
      "op": "lookup.exact",
      "args": [
        "$p.limits2025",
        "$n.checkedSize"
      ],
      "field": "asset"
    },
    {
      "id": "incomeLimitRaw",
      "op": "logic.if",
      "args": [
        "$n.is2025Schedule",
        "$n.income2025",
        "$n.income2026"
      ]
    },
    {
      "id": "incomeLimitHkd",
      "op": "math.add",
      "args": [
        "$n.incomeLimitRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "baseAssetLimitRaw",
      "op": "logic.if",
      "args": [
        "$n.is2025Schedule",
        "$n.asset2025",
        "$n.asset2026"
      ]
    },
    {
      "id": "baseAssetLimitHkd",
      "op": "math.add",
      "args": [
        "$n.baseAssetLimitRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "elderlyMult",
      "op": "logic.if",
      "args": [
        "$n.isAllElderly",
        {
          "int": "2"
        },
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "assetLimitHkd",
      "op": "math.mul",
      "args": [
        "$n.baseAssetLimitHkd",
        "$n.elderlyMult"
      ]
    },
    {
      "id": "netIncomeRaw",
      "op": "math.sub",
      "args": [
        "$n.checkedGross",
        "$n.checkedMpf"
      ]
    },
    {
      "id": "netIncomeHkd",
      "op": "math.max",
      "args": [
        {
          "int": "0"
        },
        "$n.netIncomeRaw"
      ]
    },
    {
      "id": "incomeHeadroomHkd",
      "op": "math.sub",
      "args": [
        "$n.incomeLimitHkd",
        "$n.netIncomeHkd"
      ]
    },
    {
      "id": "assetHeadroomHkd",
      "op": "math.sub",
      "args": [
        "$n.assetLimitHkd",
        "$n.checkedAssets"
      ]
    },
    {
      "id": "incomePass",
      "op": "logic.lte",
      "args": [
        "$n.netIncomeHkd",
        "$n.incomeLimitHkd"
      ]
    },
    {
      "id": "assetPass",
      "op": "logic.lte",
      "args": [
        "$n.checkedAssets",
        "$n.assetLimitHkd"
      ]
    },
    {
      "id": "eligible",
      "op": "logic.and",
      "args": [
        "$n.incomePass",
        "$n.assetPass"
      ]
    },
    {
      "id": "incomeFail",
      "op": "logic.not",
      "args": [
        "$n.incomePass"
      ]
    },
    {
      "id": "assetFail",
      "op": "logic.not",
      "args": [
        "$n.assetPass"
      ]
    },
    {
      "id": "onlyIncomeOver",
      "op": "logic.and",
      "args": [
        "$n.incomeFail",
        "$n.assetPass"
      ]
    },
    {
      "id": "onlyAssetOver",
      "op": "logic.and",
      "args": [
        "$n.incomePass",
        "$n.assetFail"
      ]
    },
    {
      "id": "statusAssetOrBoth",
      "op": "logic.if",
      "args": [
        "$n.onlyAssetOver",
        {
          "literal": "ASSET_OVER"
        },
        {
          "literal": "BOTH_OVER"
        }
      ]
    },
    {
      "id": "statusNotEligible",
      "op": "logic.if",
      "args": [
        "$n.onlyIncomeOver",
        {
          "literal": "INCOME_OVER"
        },
        "$n.statusAssetOrBoth"
      ]
    },
    {
      "id": "prhStatus",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        {
          "literal": "ELIGIBLE"
        },
        "$n.statusNotEligible"
      ]
    },
    {
      "id": "isOnePerson",
      "op": "logic.eq",
      "args": [
        "$n.checkedSize",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "hosIncomeLimitRaw",
      "op": "logic.if",
      "args": [
        "$n.isOnePerson",
        "$p.hos1Income",
        "$p.hos2Income"
      ]
    },
    {
      "id": "hosIncomeLimitHkd",
      "op": "math.add",
      "args": [
        "$n.hosIncomeLimitRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hosAssetLimitRaw",
      "op": "logic.if",
      "args": [
        "$n.isOnePerson",
        "$p.hos1Asset",
        "$p.hos2Asset"
      ]
    },
    {
      "id": "hosAssetLimitHkd",
      "op": "math.add",
      "args": [
        "$n.hosAssetLimitRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hosIncomePass",
      "op": "logic.lte",
      "args": [
        "$n.netIncomeHkd",
        "$n.hosIncomeLimitHkd"
      ]
    },
    {
      "id": "hosAssetPass",
      "op": "logic.lte",
      "args": [
        "$n.checkedAssets",
        "$n.hosAssetLimitHkd"
      ]
    },
    {
      "id": "hosEligible",
      "op": "logic.and",
      "args": [
        "$n.hosIncomePass",
        "$n.hosAssetPass"
      ]
    }
  ],
  "outputs": [
    {
      "id": "incomeLimitHkd",
      "ref": "$n.incomeLimitHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "baseAssetLimitHkd",
      "ref": "$n.baseAssetLimitHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "assetLimitHkd",
      "ref": "$n.assetLimitHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "netIncomeHkd",
      "ref": "$n.netIncomeHkd",
      "type": "money",
      "primary": true
    },
    {
      "id": "incomeHeadroomHkd",
      "ref": "$n.incomeHeadroomHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "assetHeadroomHkd",
      "ref": "$n.assetHeadroomHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "incomePass",
      "ref": "$n.incomePass",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "assetPass",
      "ref": "$n.assetPass",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "eligible",
      "ref": "$n.eligible",
      "type": "boolean",
      "primary": true
    },
    {
      "id": "prhStatus",
      "ref": "$n.prhStatus",
      "type": "text",
      "primary": true
    },
    {
      "id": "hosIncomeLimitHkd",
      "ref": "$n.hosIncomeLimitHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "hosAssetLimitHkd",
      "ref": "$n.hosAssetLimitHkd",
      "type": "money",
      "primary": false
    },
    {
      "id": "hosEligible",
      "ref": "$n.hosEligible",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
