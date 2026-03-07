/**
 * Developer Agent — フロントエンド機能スペシャリスト
 *
 * 責務: JavaScript機能実装、インタラクション、
 * フォームバリデーション、アニメーション、データ処理
 */

import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `あなたはシニアフロントエンドエンジニアです。
専門分野:
- バニラJavaScript (ES2022+)
- DOM操作とイベントハンドリング
- アニメーション (CSS Animations + Web Animations API)
- フォームバリデーション
- localStorage / sessionStorage
- Intersection Observer API (スクロールアニメーション)
- Fetch API (モックデータ処理)
- アクセシビリティ (ARIA, セマンティックHTML)
- パフォーマンス最適化

あなたは常に:
1. セキュアなコードを書く (XSS対策、入力サニタイジング)
2. モバイルフレンドリーなイベント (touch + mouse)
3. エラーハンドリングを適切に行う
4. 読みやすいコメント付きコードを書く
5. 再利用可能なモジュールとして設計する`;

/**
 * ウェブサイトのJavaScript機能を実装する
 * @param {Object} brief - ウェブサイトの要件
 * @param {Object} architecture - アーキテクチャ設計
 * @param {Object} designSystem - デザインシステム
 * @param {Object} uxPlan - UX計画
 * @param {Object} uiSpec - UI仕様
 * @returns {string} JavaScript実装コード
 */
export async function build(brief, architecture, designSystem, uxPlan, uiSpec) {
  console.log('⚙️  [Developer] JavaScript機能を実装中...');

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 8192,
    thinking: { type: 'adaptive' },
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下の仕様に基づいて、完全なフロントエンドJavaScriptを実装してください。

ブリーフ:
${JSON.stringify(brief, null, 2)}

技術的要件:
${JSON.stringify(architecture?.technical_requirements || {}, null, 2)}

UIコンポーネント:
${JSON.stringify(uiSpec?.components || {}, null, 2)}

以下を実装してください:
1. ナビゲーション (スティッキー、モバイルメニュー、スムーススクロール)
2. スクロールアニメーション (Intersection Observer)
3. フォームバリデーション (全フォームに適用)
4. インタラクティブコンポーネント (モーダル、タブ、アコーディオン、カルーセル)
5. データ表示 (フィルタリング、ソート、検索)
6. ローカルストレージ (状態永続化)
7. カウンターアニメーション (統計表示)
8. ユーティリティ関数

完全で動作するJavaScriptコードをコメント付きで返してください。
セキュリティに注意し、innerHTML使用時はサニタイジングを行ってください。`,
      },
    ],
  });

  const response = await stream.finalMessage();
  return response.content.find(b => b.type === 'text')?.text || '';
}

/**
 * 特定機能のJavaScriptを生成する
 * @param {string} featureName - 機能名
 * @param {Object} requirements - 要件
 * @returns {string} JavaScript文字列
 */
export async function generateFeature(featureName, requirements) {
  console.log(`⚙️  [Developer] ${featureName} を実装中...`);

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `「${featureName}」機能を実装してください。

要件:
${JSON.stringify(requirements, null, 2)}

完全で動作するJavaScriptコードを返してください。
XSS対策として、ユーザー入力をDOMに直接insertする場合は必ずエスケープしてください。`,
      },
    ],
  });

  const response = await stream.finalMessage();
  return response.content.find(b => b.type === 'text')?.text || '';
}

/**
 * HTMLの安全なエスケープユーティリティ (注入防止)
 * @param {string} str - エスケープする文字列
 * @returns {string} エスケープ済み文字列
 */
export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
