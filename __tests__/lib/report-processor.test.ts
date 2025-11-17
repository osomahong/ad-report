import { processReportData } from '../../lib/report-processor';
import { ReportLevel } from '../../lib/types';

describe('processReportData', () => {
  const baseInsight = {
    date_start: '2025-01-01',
    date_stop: '2025-01-01',
    campaign_id: 'c1',
    campaign_name: 'Campaign 1',
    adset_id: 'as1',
    adset_name: 'Adset 1',
    ad_id: 'a1',
    ad_name: 'Ad 1',
    impressions: '1000',
    clicks: '100',
    spend: '50',
    actions: [{ action_type: 'purchase', value: '10' }],
    purchase_roas: [{ action_type: 'offsite_conversion.purchase', value: '2' }],
  };

  it('집계 결과와 KPI 요약을 반환한다', () => {
    const response = processReportData([baseInsight], 'ad');
    expect(response.level).toBe('ad');
    expect(response.rows).toHaveLength(1);
    expect(response.summary.clicks).toBe(100);
    expect(response.summary.roas).toBeCloseTo(2);
  });

  it('제로 디비전 상황을 안전하게 처리한다', () => {
    const response = processReportData(
      [
        { ...baseInsight, impressions: '0', clicks: '0', spend: '0' },
        { ...baseInsight, impressions: undefined, clicks: undefined, spend: undefined },
      ],
      'campaign'
    );

    expect(response.rows[0].ctr).toBe(0);
    expect(response.rows[0].cpc).toBe(0);
    expect(response.summary.spend).toBe(0);
  });

  it('레벨에 따라 그룹 키를 조정한다', () => {
    const duplicated = [baseInsight, { ...baseInsight, ad_id: 'a2', ad_name: 'Ad 2' }];
    const adLevel = processReportData(duplicated, 'ad');
    const campaignLevel = processReportData(duplicated, 'campaign');

    expect(adLevel.rows).toHaveLength(2);
    expect(campaignLevel.rows).toHaveLength(1);
  });
});
