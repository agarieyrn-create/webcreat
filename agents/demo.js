#!/usr/bin/env node
/**
 * デモスクリプト — エージェントシステムのデモンストレーション
 * APIキーなしで動作する静的デモ
 */

console.log(`
╔═══════════════════════════════════════════════════════════╗
║         🌐 Web制作エージェントチーム — デモ               ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  5つの専門AIエージェントが協力してウェブサイトを制作      ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  エージェント構成:                                         ║
║                                                           ║
║  🏗️  Architect Agent                                      ║
║     → 情報アーキテクチャ・ページ構成を設計               ║
║                                                           ║
║  🎨 Designer Agent                                        ║
║     → カラー・タイポグラフィ・デザインシステムを定義      ║
║                                                           ║
║  👥 UX Specialist Agent                                   ║
║     → ペルソナ・ユーザーフロー・CROを最適化              ║
║                                                           ║
║  🖥️  UI Specialist Agent                                  ║
║     → コンポーネント・レイアウト・アニメーションを設計    ║
║                                                           ║
║  ⚙️  Developer Agent                                      ║
║     → JavaScript機能・インタラクションを実装              ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  制作したサイト (10種類):                                  ║
║                                                           ║
║  01. TechNova Corp    — 企業コーポレートサイト            ║
║  02. AIFlow           — SaaSプロダクトLP                  ║
║  03. LUXE             — ファッションECサイト              ║
║  04. Sakura Kitchen   — レストランサイト                  ║
║  05. Yuki Creative    — ポートフォリオサイト              ║
║  06. TechInsight      — テックブログ                      ║
║  07. DevConf 2026     — イベント・カンファレンス          ║
║  08. GreenHope        — NPO寄付サイト                     ║
║  09. HouseFind        — 不動産物件検索                    ║
║  10. FitLife          — フィットネスアプリLP              ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  使用方法:                                                 ║
║                                                           ║
║  1. セットアップ:                                         ║
║     npm install                                           ║
║     export ANTHROPIC_API_KEY=your-api-key                 ║
║                                                           ║
║  2. 実行:                                                  ║
║     npm start                                             ║
║     # または                                              ║
║     node agents/orchestrator.js --brief='{"type":"lp"}'   ║
║                                                           ║
║  3. サイトを開く:                                         ║
║     sites/01-corporate/index.html をブラウザで開く        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
`);

// サンプルブリーフの例示
const sampleBriefs = [
  {
    label: 'コーポレートサイト',
    brief: {
      type: 'corporate',
      industry: 'IT コンサルティング',
      company_name: 'TechNova Corp',
      target_audience: '企業のCTO、IT部門マネージャー',
      primary_goal: 'リード獲得',
      language: 'ja',
      features: ['ヒーロー', 'サービス', '実績', 'お問い合わせ'],
      design_preference: 'professional',
    },
  },
  {
    label: 'SaaSランディングページ',
    brief: {
      type: 'landing_page',
      industry: 'SaaS / AI',
      company_name: 'AIFlow',
      target_audience: 'コンテンツクリエーター、ライター',
      primary_goal: '無料トライアル獲得',
      language: 'ja',
      features: ['ヒーロー', '機能紹介', '料金プラン', '導入事例'],
      design_preference: 'modern',
    },
  },
  {
    label: 'ECサイト',
    brief: {
      type: 'ecommerce',
      industry: 'ファッション',
      company_name: 'LUXE',
      target_audience: '20-40代のファッション好き',
      primary_goal: '商品購入',
      language: 'ja',
      features: ['商品一覧', 'カート', '検索・フィルター', '商品詳細'],
      design_preference: 'luxury',
    },
  },
];

console.log('📝 サンプルブリーフ例:\n');
sampleBriefs.forEach(({ label, brief }, i) => {
  console.log(`${i + 1}. ${label}:`);
  console.log(`   node agents/orchestrator.js --brief='${JSON.stringify(brief)}'\n`);
});
