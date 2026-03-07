/**
 * UX Specialist Agent — ユーザーエクスペリエンス専門家
 *
 * 責務: ユーザーリサーチ分析、ペルソナ設計、
 * ユーザーフロー最適化、コンバージョン最適化
 */

import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `あなたはシニアUXデザイナーです。
専門分野:
- ユーザーリサーチと分析
- ペルソナ作成とジャーニーマッピング
- 情報アーキテクチャとナビゲーション設計
- コンバージョン率最適化 (CRO)
- アクセシビリティ (WCAG 2.1 AA準拠)
- ユーザビリティヒューリスティクス (Nielsenの10原則)
- A/Bテスト戦略
- マイクロコピー最適化

日本のユーザー特性も考慮し、文化的に適切なUXを設計します。
データに基づいた意思決定と、ユーザー中心設計の原則に従います。`;

/**
 * UX戦略と仕様を設計する
 * @param {Object} brief - ウェブサイトの要件
 * @param {Object} architecture - アーキテクチャ設計
 * @returns {Object} UX仕様
 */
export async function plan(brief, architecture) {
  console.log('👥 [UX Specialist] UX戦略を策定中...');

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    thinking: { type: 'adaptive' },
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下のブリーフとアーキテクチャに基づいて、UX設計書をJSON形式で作成してください。

ブリーフ:
${JSON.stringify(brief, null, 2)}

アーキテクチャ:
${JSON.stringify(architecture, null, 2)}

以下のJSON形式で返してください:
{
  "target_personas": [
    {
      "name": "ペルソナ名",
      "age": "年齢層",
      "occupation": "職業",
      "goals": ["目標"],
      "pain_points": ["課題"],
      "tech_proficiency": "low|medium|high",
      "device_preference": "mobile|desktop|both"
    }
  ],
  "user_journeys": [
    {
      "persona": "ペルソナ名",
      "scenario": "シナリオ",
      "touchpoints": ["タッチポイント"],
      "emotions": ["感情フロー"],
      "opportunities": ["改善機会"]
    }
  ],
  "usability_requirements": {
    "load_time": "目標読み込み時間",
    "click_depth": "最大クリック数",
    "form_steps": "フォーム最大ステップ数",
    "error_recovery": "エラー回復方針",
    "feedback_mechanisms": ["フィードバック方法"]
  },
  "accessibility": {
    "wcag_level": "AA",
    "color_contrast_min": "4.5:1",
    "keyboard_navigation": true,
    "screen_reader_support": true,
    "focus_indicators": "要件",
    "alt_text_strategy": "ALTテキスト方針"
  },
  "microcopy": {
    "cta_primary": "メインCTAテキスト",
    "cta_secondary": "サブCTAテキスト",
    "error_messages": {
      "required_field": "エラーメッセージ",
      "invalid_email": "エラーメッセージ",
      "network_error": "エラーメッセージ"
    },
    "success_messages": {
      "form_submit": "成功メッセージ",
      "newsletter": "成功メッセージ"
    },
    "loading_states": ["ローディングテキスト"]
  },
  "conversion_optimization": {
    "primary_cta_placement": ["配置場所"],
    "social_proof_elements": ["社会的証明要素"],
    "urgency_elements": ["緊急性要素"],
    "trust_signals": ["信頼シグナル"],
    "friction_reduction": ["摩擦低減策"]
  },
  "interaction_patterns": {
    "hover_states": "ホバー方針",
    "loading_feedback": "ローディング表示",
    "empty_states": "空状態の処理",
    "error_states": "エラー状態の処理",
    "success_states": "成功状態の処理"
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
 * ユーザビリティ評価を実施する
 * @param {string} htmlContent - 評価対象HTML
 * @returns {Object} ユーザビリティレポート
 */
export async function evaluate(htmlContent) {
  console.log('🔍 [UX Specialist] ユーザビリティを評価中...');

  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下のHTMLのユーザビリティをNielsenの10ヒューリスティクスに基づいて評価し、
改善提案をJSON形式で返してください。

HTML (先頭3000文字):
${htmlContent.substring(0, 3000)}`,
      },
    ],
  });

  return response.content[0]?.text || '';
}
