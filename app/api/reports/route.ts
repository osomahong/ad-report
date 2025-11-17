import { NextResponse } from 'next/server';
import { processReportData } from '@/lib/report-processor';
import { ReportLevel } from '@/lib/types';

const META_API_VERSION = 'v19.0';

const assertEnv = (value: string | undefined, name: string) => {
  if (!value) {
    throw new Error(`${name} is not configured`);
  }
  return value;
};

const buildMetaUrl = (
  adAccountId: string,
  startDate: string,
  endDate: string
) => {
  const url = new URL(
    `https://graph.facebook.com/${META_API_VERSION}/act_${adAccountId}/insights`
  );
  url.searchParams.set('level', 'ad');
  url.searchParams.set('breakdowns', 'date_start');
  url.searchParams.set('time_range', JSON.stringify({ since: startDate, until: endDate }));
  url.searchParams.set(
    'fields',
    [
      'date_start',
      'date_stop',
      'campaign_id',
      'campaign_name',
      'adset_id',
      'adset_name',
      'ad_id',
      'ad_name',
      'impressions',
      'clicks',
      'spend',
      'actions',
      'conversions',
      'purchase_roas',
    ].join(',')
  );
  return url;
};

const isValidLevel = (value: string): value is ReportLevel =>
  value === 'campaign' || value === 'adset' || value === 'ad';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const adAccountId = searchParams.get('ad_account_id');
  const startDate = searchParams.get('start_date');
  const endDate = searchParams.get('end_date');
  const rawLevel = searchParams.get('level') ?? 'ad';

  if (!isValidLevel(rawLevel)) {
    return NextResponse.json({ error: 'Invalid level parameter' }, { status: 400 });
  }

  if (!adAccountId || !startDate || !endDate) {
    return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
  }

  try {
    const metaUrl = buildMetaUrl(adAccountId, startDate, endDate);
    const response = await fetch(metaUrl, {
      headers: {
        Authorization: `Bearer ${assertEnv(process.env.META_ACCESS_TOKEN, 'META_ACCESS_TOKEN')}`,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => ({ error: 'Meta API error' }));
      return NextResponse.json(
        { error: errorPayload?.error?.message ?? 'Meta API request failed' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const processed = processReportData(data.data ?? [], rawLevel as ReportLevel);
    return NextResponse.json(processed);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
