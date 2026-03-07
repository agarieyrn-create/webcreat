#!/usr/bin/env node
/**
 * 🚀 Web制作エージェントチーム — オーケストレーター
 *
 * 5つの専門AIエージェントを統括し、ウェブサイトを自動生成するシステム。
 *
 * エージェント構成:
 *   1. Architect    — Web構成・情報アーキテクチャ
 *   2. Designer     — ビジュアルデザイン・スタイル
 *   3. UX Specialist — ユーザーエクスペリエンス設計
 *   4. UI Specialist — UIコンポーネント実装
 *   5. Developer    — JavaScript機能実装
 *
 * 使用方法:
 *   node agents/orchestrator.js
 *   node agents/orchestrator.js --brief='{"type":"landing_page","industry":"SaaS"}'
 *
 * 環境変数:
 *   ANTHROPIC_API_KEY — Anthropic APIキー (必須)
 */

import * as architect from './architect.js';
import * as designer from './designer.js';
import * as uxSpecialist from './ux-specialist.js';
import * as uiSpecialist from './ui-specialist.js';
import * as developer from './developer.js';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

// ===== サイトブリーフ定義 =====

/** デフォルトブリーフ（コマンドライン引数がない場合） */
const DEFAULT_BRIEF = {
  type: 'corporate',              // サイトタイプ
  industry: 'IT コンサルティング',
  company_name: 'TechNova Corp',
  target_audience: '企業のCTO、IT部門マネージャー',
  primary_goal: 'リード獲得',
  language: 'ja',
  features: [
    'ヒーローセクション with アニメーション',
    'サービス紹介',
    'お客様の声',
    'お問い合わせフォーム',
  ],
  design_preference: 'professional',
  color_preference: 'navy blue + electric blue',
};

// ===== オーケストレーター =====

/**
 * メインオーケストレーション関数
 * 5エージェントを順次呼び出し、ウェブサイトを生成する
 *
 * @param {Object} brief - ウェブサイトブリーフ
 * @returns {Object} 生成されたウェブサイトの各要素
 */
async function createWebsite(brief) {
  console.log('\n' + '='.repeat(60));
  console.log('🚀 Web制作エージェントチーム 起動');
  console.log('='.repeat(60));
  console.log(`\n📋 ブリーフ: ${brief.type} — ${brief.company_name || '未指定'}`);
  console.log(`🎯 目標: ${brief.primary_goal || '未指定'}\n`);

  const startTime = Date.now();
  const results = {};

  // ────────────────────────────────────────────────────────
  // Phase 1: アーキテクト — 構成設計
  // ────────────────────────────────────────────────────────
  console.log('Phase 1/5: 🏗️  Architect — 構成設計');
  try {
    results.architecture = await architect.analyze(brief);
    console.log('  ✅ 構成設計完了\n');
  } catch (err) {
    console.error('  ❌ Architect エラー:', err.message);
    results.architecture = {};
  }

  // ────────────────────────────────────────────────────────
  // Phase 2 & 3: Designer + UX Specialist — 並列実行
  // ────────────────────────────────────────────────────────
  console.log('Phase 2-3/5: 🎨 Designer + 👥 UX Specialist — 並列実行');
  try {
    const [design, uxPlan] = await Promise.all([
      designer.design(brief, results.architecture),
      uxSpecialist.plan(brief, results.architecture),
    ]);
    results.designSystem = design;
    results.uxPlan = uxPlan;
    console.log('  ✅ デザイン設計 + UX設計 完了\n');
  } catch (err) {
    console.error('  ❌ Designer/UX エラー:', err.message);
    results.designSystem = {};
    results.uxPlan = {};
  }

  // ────────────────────────────────────────────────────────
  // Phase 4: UI Specialist — コンポーネント設計
  // ────────────────────────────────────────────────────────
  console.log('Phase 4/5: 🖥️  UI Specialist — コンポーネント設計');
  try {
    results.uiSpec = await uiSpecialist.design(brief, results.designSystem, results.uxPlan);
    console.log('  ✅ UIコンポーネント設計完了\n');
  } catch (err) {
    console.error('  ❌ UI Specialist エラー:', err.message);
    results.uiSpec = {};
  }

  // ────────────────────────────────────────────────────────
  // Phase 5: Developer — 機能実装
  // ────────────────────────────────────────────────────────
  console.log('Phase 5/5: ⚙️  Developer — JavaScript実装');
  try {
    results.javascript = await developer.build(
      brief,
      results.architecture,
      results.designSystem,
      results.uxPlan,
      results.uiSpec,
    );
    console.log('  ✅ JavaScript実装完了\n');
  } catch (err) {
    console.error('  ❌ Developer エラー:', err.message);
    results.javascript = '';
  }

  // ────────────────────────────────────────────────────────
  // 結果出力
  // ────────────────────────────────────────────────────────
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('='.repeat(60));
  console.log(`✨ 生成完了! 所要時間: ${elapsed}秒`);
  console.log('='.repeat(60));

  return results;
}

/**
 * 生成結果をファイルに保存する
 * @param {Object} results - 生成結果
 * @param {Object} brief - ブリーフ
 * @param {string} outputDir - 出力ディレクトリ
 */
function saveResults(results, brief, outputDir = './output') {
  try {
    mkdirSync(outputDir, { recursive: true });

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const siteId = brief.company_name?.replace(/\s+/g, '-').toLowerCase() || 'website';

    // 設計ドキュメントを保存
    const designDoc = {
      brief,
      generated_at: new Date().toISOString(),
      architecture: results.architecture,
      design_system: results.designSystem,
      ux_plan: results.uxPlan,
      ui_spec: results.uiSpec,
    };

    const docPath = join(outputDir, `${siteId}-design-${timestamp}.json`);
    writeFileSync(docPath, JSON.stringify(designDoc, null, 2), 'utf-8');
    console.log(`\n📄 設計ドキュメント保存: ${docPath}`);

    // JavaScriptを保存
    if (results.javascript) {
      const jsPath = join(outputDir, `${siteId}-${timestamp}.js`);
      writeFileSync(jsPath, results.javascript, 'utf-8');
      console.log(`📄 JavaScript保存: ${jsPath}`);
    }

    // サマリーを表示
    console.log('\n📊 生成サマリー:');
    if (results.architecture?.pages) {
      console.log(`  • ページ数: ${results.architecture.pages.length}`);
    }
    if (results.designSystem?.colors) {
      console.log(`  • カラーパレット: ${Object.keys(results.designSystem.colors).length}色`);
    }
    if (results.uxPlan?.target_personas) {
      console.log(`  • ペルソナ数: ${results.uxPlan.target_personas.length}`);
    }
    if (results.uiSpec?.components) {
      console.log(`  • UIコンポーネント: ${Object.keys(results.uiSpec.components).length}種`);
    }

  } catch (err) {
    console.error('ファイル保存エラー:', err.message);
  }
}

// ===== エントリーポイント =====

async function main() {
  // コマンドライン引数からブリーフを取得
  let brief = DEFAULT_BRIEF;

  const briefArg = process.argv.find(arg => arg.startsWith('--brief='));
  if (briefArg) {
    try {
      brief = JSON.parse(briefArg.replace('--brief=', ''));
    } catch {
      console.warn('⚠️  ブリーフのパースに失敗しました。デフォルトを使用します。');
    }
  }

  // Anthropic APIキーチェック
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('❌ ANTHROPIC_API_KEY が設定されていません。');
    console.error('   export ANTHROPIC_API_KEY=your-api-key-here');
    process.exit(1);
  }

  try {
    const results = await createWebsite(brief);
    saveResults(results, brief, './output');
  } catch (err) {
    console.error('\n❌ 予期しないエラー:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

main();
