module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/report-processor.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "processReportData",
    ()=>processReportData
]);
const safeNumber = (value)=>{
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
};
const findMetricValue = (entries, matchTypes)=>{
    if (!entries?.length) return 0;
    for (const type of matchTypes){
        const entry = entries.find((item)=>item.action_type === type);
        if (entry) {
            const numeric = Number(entry.value);
            if (Number.isFinite(numeric)) return numeric;
        }
    }
    return 0;
};
const buildSummary = (rows)=>{
    const totals = rows.reduce((acc, row)=>{
        acc.impressions += row.impressions;
        acc.clicks += row.clicks;
        acc.spend += row.spend;
        acc.conversions += row.conversions;
        acc.revenue += row.revenue;
        acc.reach += row.reach ?? 0;
        acc.linkClicks += row.linkClicks ?? 0;
        acc.videoViews += row.videoViews ?? 0;
        acc.addToCart += row.addToCart ?? 0;
        acc.initiateCheckout += row.initiateCheckout ?? 0;
        acc.leads += row.leads ?? 0;
        return acc;
    }, {
        impressions: 0,
        clicks: 0,
        spend: 0,
        conversions: 0,
        revenue: 0,
        reach: 0,
        linkClicks: 0,
        videoViews: 0,
        addToCart: 0,
        initiateCheckout: 0,
        leads: 0
    });
    const ctr = totals.impressions ? totals.clicks / totals.impressions : 0;
    const cpc = totals.clicks ? totals.spend / totals.clicks : 0;
    const cpa = totals.conversions ? totals.spend / totals.conversions : 0;
    const roas = totals.spend ? totals.revenue / totals.spend : 0;
    const cpm = totals.impressions ? totals.spend / totals.impressions * 1000 : 0;
    const cpp = totals.reach ? totals.spend / totals.reach * 1000 : 0;
    const frequency = totals.reach ? totals.impressions / totals.reach : 0;
    const videoViewRate = totals.impressions ? totals.videoViews / totals.impressions : 0;
    const costPerLead = totals.leads ? totals.spend / totals.leads : 0;
    return {
        impressions: totals.impressions,
        clicks: totals.clicks,
        spend: totals.spend,
        conversions: totals.conversions,
        revenue: totals.revenue,
        ctr,
        cpc,
        cpa,
        roas,
        reach: totals.reach,
        frequency,
        cpm,
        cpp,
        linkClicks: totals.linkClicks,
        videoViews: totals.videoViews,
        videoViewRate,
        addToCart: totals.addToCart,
        initiateCheckout: totals.initiateCheckout,
        leads: totals.leads,
        costPerLead
    };
};
const normalizeRow = (insight)=>{
    const impressions = safeNumber(insight.impressions);
    const clicks = safeNumber(insight.clicks);
    const spend = safeNumber(insight.spend);
    const conversions = findMetricValue(insight.conversions ?? insight.actions, [
        'offsite_conversion.purchase',
        'purchase'
    ]);
    const roasValue = findMetricValue(insight.purchase_roas, [
        'offsite_conversion.purchase'
    ]);
    const revenue = roasValue * spend;
    // 확장 필드 처리
    const reach = safeNumber(insight.reach);
    const frequency = safeNumber(insight.frequency);
    const cpm = safeNumber(insight.cpm);
    const cpp = safeNumber(insight.cpp);
    const linkClicks = safeNumber(insight.inline_link_clicks);
    const videoViews = findMetricValue(insight.video_p100_watched_actions, [
        'video_view'
    ]);
    const addToCart = findMetricValue(insight.actions, [
        'offsite_conversion.add_to_cart',
        'add_to_cart'
    ]);
    const initiateCheckout = findMetricValue(insight.actions, [
        'offsite_conversion.initiate_checkout',
        'initiate_checkout'
    ]);
    const leads = findMetricValue(insight.actions, [
        'offsite_conversion.lead',
        'lead'
    ]);
    return {
        date: insight.date_start ?? '',
        campaignId: insight.campaign_id,
        campaignName: insight.campaign_name,
        adsetId: insight.adset_id,
        adsetName: insight.adset_name,
        adId: insight.ad_id,
        adName: insight.ad_name,
        impressions,
        clicks,
        spend,
        conversions,
        revenue,
        ctr: 0,
        cpc: 0,
        cpa: 0,
        roas: 0,
        reach,
        frequency,
        cpm,
        cpp,
        linkClicks,
        videoViews,
        videoViewRate: 0,
        addToCart,
        initiateCheckout,
        leads,
        costPerLead: 0
    };
};
const groupKeyMap = {
    campaign: (row)=>`${row.date}:${row.campaignId ?? 'unknown'}`,
    adset: (row)=>`${row.date}:${row.campaignId ?? 'unknown'}:${row.adsetId ?? 'unknown'}`,
    ad: (row)=>`${row.date}:${row.campaignId ?? 'unknown'}:${row.adsetId ?? 'unknown'}:${row.adId ?? 'unknown'}`
};
const processReportData = (insights, level)=>{
    const normalized = insights.map((item)=>normalizeRow(item));
    // 통화 정보 추출 (첫 번째 인사이트에서)
    const currency = insights[0]?.account_currency;
    const grouped = new Map();
    for (const row of normalized){
        const key = groupKeyMap[level](row);
        const existing = grouped.get(key);
        if (!existing) {
            grouped.set(key, {
                ...row,
                ctr: 0,
                cpc: 0,
                cpa: 0,
                roas: 0
            });
            continue;
        }
        existing.impressions += row.impressions;
        existing.clicks += row.clicks;
        existing.spend += row.spend;
        existing.conversions += row.conversions;
        existing.revenue += row.revenue;
        existing.reach = (existing.reach ?? 0) + (row.reach ?? 0);
        existing.linkClicks = (existing.linkClicks ?? 0) + (row.linkClicks ?? 0);
        existing.videoViews = (existing.videoViews ?? 0) + (row.videoViews ?? 0);
        existing.addToCart = (existing.addToCart ?? 0) + (row.addToCart ?? 0);
        existing.initiateCheckout = (existing.initiateCheckout ?? 0) + (row.initiateCheckout ?? 0);
        existing.leads = (existing.leads ?? 0) + (row.leads ?? 0);
    }
    const rows = Array.from(grouped.values()).map((row)=>{
        const reach = row.reach ?? 0;
        const videoViews = row.videoViews ?? 0;
        const leads = row.leads ?? 0;
        return {
            ...row,
            ctr: row.impressions ? row.clicks / row.impressions : 0,
            cpc: row.clicks ? row.spend / row.clicks : 0,
            cpa: row.conversions ? row.spend / row.conversions : 0,
            roas: row.spend ? row.revenue / row.spend : 0,
            cpm: row.impressions ? row.spend / row.impressions * 1000 : 0,
            cpp: reach ? row.spend / reach * 1000 : 0,
            frequency: reach ? row.impressions / reach : 0,
            videoViewRate: row.impressions ? videoViews / row.impressions : 0,
            costPerLead: leads ? row.spend / leads : 0
        };
    }).sort((a, b)=>{
        const timeA = new Date(a.date).getTime();
        const timeB = new Date(b.date).getTime();
        if (timeA === timeB) return (a.campaignName ?? '').localeCompare(b.campaignName ?? '');
        return timeA - timeB;
    });
    const summary = buildSummary(rows);
    return {
        level,
        rows,
        summary,
        currency
    };
};
}),
"[project]/app/api/reports/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$report$2d$processor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/report-processor.ts [app-route] (ecmascript)");
;
;
const META_API_VERSION = 'v19.0';
const assertEnv = (value, name)=>{
    if (!value) {
        throw new Error(`${name} is not configured`);
    }
    return value;
};
const buildMetaUrl = (adAccountId, startDate, endDate, level)=>{
    const url = new URL(`https://graph.facebook.com/${META_API_VERSION}/act_${adAccountId}/insights`);
    url.searchParams.set('level', level);
    url.searchParams.set('time_range', JSON.stringify({
        since: startDate,
        until: endDate
    }));
    url.searchParams.set('time_increment', '1');
    const baseFields = [
        'date_start',
        'date_stop',
        'impressions',
        'clicks',
        'spend',
        'actions',
        'conversions',
        'purchase_roas',
        // 확장 필드
        'reach',
        'frequency',
        'cpm',
        'cpp',
        'cost_per_inline_link_click',
        'inline_link_clicks',
        'video_30_sec_watched_actions',
        'video_p25_watched_actions',
        'video_p50_watched_actions',
        'video_p75_watched_actions',
        'video_p100_watched_actions'
    ];
    const idFieldsByLevel = {
        campaign: [
            'campaign_id',
            'campaign_name'
        ],
        adset: [
            'campaign_id',
            'campaign_name',
            'adset_id',
            'adset_name'
        ],
        ad: [
            'campaign_id',
            'campaign_name',
            'adset_id',
            'adset_name',
            'ad_id',
            'ad_name'
        ]
    };
    url.searchParams.set('fields', [
        ...idFieldsByLevel[level],
        ...baseFields,
        'account_currency'
    ].join(','));
    return url;
};
const isValidLevel = (value)=>value === 'campaign' || value === 'adset' || value === 'ad';
async function GET(request) {
    const { searchParams } = new URL(request.url);
    const adAccountId = searchParams.get('ad_account_id');
    const startDate = searchParams.get('start_date');
    const endDate = searchParams.get('end_date');
    const rawLevel = searchParams.get('level') ?? 'ad';
    if (!isValidLevel(rawLevel)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Invalid level parameter'
        }, {
            status: 400
        });
    }
    if (!adAccountId || !startDate || !endDate) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Missing required parameters'
        }, {
            status: 400
        });
    }
    try {
        const metaUrl = buildMetaUrl(adAccountId, startDate, endDate, rawLevel);
        const response = await fetch(metaUrl, {
            headers: {
                Authorization: `Bearer ${assertEnv(process.env.META_ACCESS_TOKEN, 'META_ACCESS_TOKEN')}`
            },
            cache: 'no-store'
        });
        if (!response.ok) {
            const errorPayload = await response.json().catch(()=>({
                    error: 'Meta API error'
                }));
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: errorPayload?.error?.message ?? 'Meta API request failed'
            }, {
                status: 500
            });
        }
        const data = await response.json();
        const processed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$report$2d$processor$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["processReportData"])(data.data ?? [], rawLevel);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(processed);
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e9fa2bb7._.js.map