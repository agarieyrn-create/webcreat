/**
 * Architect Agent — Web構成スペシャリスト
 *
 * 責務: ウェブサイトのページ構成、情報アーキテクチャ、
 * ナビゲーション設計、コンテンツ階層を定義する
 */

import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `あなたはウェブサイトのアーキテクト（構成設計士）です。
専門分野:
- 情報アーキテクチャ（IA）設計
- ページ構成とセクション設計
- ナビゲーション構造
- コンテンツ階層とユーザーフロー
- SEOに強いURL・サイト構造
- コンバージョン最適化のためのページレイアウト

あなたの出力は常に以下を含む構造化されたJSONです:
- pages: 各ページの定義
- navigation: ナビゲーション構造
- sections: 各セクションの詳細
- user_flows: 主要ユーザーフロー
- content_hierarchy: コンテンツの優先順位
- technical_requirements: 技術的要件

必ず日本語と英語の両方を考慮し、モバイルファーストで設計してください。`;

/**
 * ウェブサイトブリーフを分析し、構成を設計する
 * @param {Object} brief - ウェブサイトの要件
 * @returns {Object} アーキテクチャ設計
 */
export async function analyze(brief) {
  console.log('🏗️  [Architect] ウェブ構成を設計中...');

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    thinking: { type: 'adaptive' },
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下のウェブサイトブリーフに基づいて、完全なアーキテクチャ設計を行ってください。

ブリーフ:
${JSON.stringify(brief, null, 2)}

以下のJSON形式で詳細な構成を返してください:
{
  "site_type": "サイトの種類",
  "pages": [
    {
      "id": "ページID",
      "name": "ページ名",
      "path": "/path",
      "purpose": "目的",
      "priority": 1-5,
      "sections": ["セクション1", "セクション2"]
    }
  ],
  "navigation": {
    "primary": ["メインナビ項目"],
    "footer": ["フッターリンク"],
    "cta_buttons": ["CTAボタンテキスト"]
  },
  "sections": {
    "セクション名": {
      "purpose": "目的",
      "content_elements": ["要素"],
      "user_action": "ユーザーアクション",
      "conversion_goal": "コンバージョン目標"
    }
  },
  "user_flows": [
    {
      "persona": "ペルソナ",
      "goal": "ゴール",
      "steps": ["ステップ1", "ステップ2"]
    }
  ],
  "seo_strategy": {
    "primary_keywords": ["キーワード"],
    "meta_structure": "メタタグ方針",
    "schema_types": ["スキーマタイプ"]
  },
  "technical_requirements": {
    "responsive": true,
    "performance_targets": "パフォーマンス目標",
    "accessibility": "アクセシビリティ要件",
    "features": ["機能リスト"]
  }
}`,
      },
    ],
  });

  const response = await stream.finalMessage();
  const content = response.content.find(b => b.type === 'text')?.text || '{}';

  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: content };
  } catch {
    return { raw: content };
  }
}

/**
 * 既存サイトのアーキテクチャを評価・改善提案
 * @param {string} htmlContent - 既存HTMLコンテンツ
 * @returns {Object} 改善提案
 */
export async function audit(htmlContent) {
  console.log('🔍 [Architect] サイト構成を監査中...');

  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下のHTMLサイトの構成を監査し、改善点をJSON形式で返してください。

HTML (先頭2000文字):
${htmlContent.substring(0, 2000)}

評価項目: 情報アーキテクチャ、ナビゲーション、コンテンツ階層、SEO、UXフロー`,
      },
    ],
  });

  return response.content[0]?.text || '';
}
