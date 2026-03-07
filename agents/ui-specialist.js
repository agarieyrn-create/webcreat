/**
 * UI Specialist Agent — ユーザーインターフェース専門家
 *
 * 責務: UIコンポーネント設計、インタラクションパターン、
 * レスポンシブレイアウト、デザインシステム実装
 */

import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `あなたはシニアUIエンジニアです。
専門分野:
- モダンUIコンポーネント設計
- CSS Grid / Flexbox レイアウト
- レスポンシブデザイン (モバイルファースト)
- CSS アニメーション & トランジション
- デザインシステムとコンポーネントライブラリ
- カスタムCSS変数とテーマシステム
- パフォーマンス最適化されたCSS
- インタラクティブ状態管理 (hover, focus, active, disabled)
- アクセシブルなコンポーネント実装
- モダンCSSテクニック (container queries, :has(), cascade layers)

あなたは常に:
1. セマンティックHTMLを使用する
2. BEM命名規則に従う
3. CSS変数でテーマ対応する
4. アクセシビリティを確保する (ARIA属性)
5. アニメーションはprefers-reduced-motionを考慮する`;

/**
 * UIコンポーネント仕様を設計する
 * @param {Object} brief - ウェブサイトの要件
 * @param {Object} designSystem - デザインシステム
 * @param {Object} uxPlan - UX計画
 * @returns {Object} UI仕様
 */
export async function design(brief, designSystem, uxPlan) {
  console.log('🖥️  [UI Specialist] UIコンポーネントを設計中...');

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    thinking: { type: 'adaptive' },
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下の情報に基づいて、完全なUIコンポーネント仕様をJSON形式で設計してください。

ブリーフ:
${JSON.stringify(brief, null, 2)}

デザインシステム:
${JSON.stringify(designSystem, null, 2)}

UX要件:
${JSON.stringify(uxPlan, null, 2)}

以下のJSON形式で返してください:
{
  "components": {
    "navigation": {
      "type": "sticky|fixed|scroll-hide",
      "mobile_breakpoint": "768px",
      "hamburger_animation": "アニメーションタイプ",
      "scroll_behavior": "スクロール動作",
      "items_structure": "ナビ項目構造"
    },
    "hero": {
      "layout": "レイアウトタイプ",
      "background": "背景タイプ",
      "content_alignment": "left|center|right",
      "animation": "アニメーション仕様",
      "cta_style": "CTAスタイル"
    },
    "cards": {
      "hover_effect": "ホバーエフェクト",
      "shadow_style": "影スタイル",
      "border_radius": "角丸",
      "transition": "トランジション",
      "image_ratio": "画像アスペクト比"
    },
    "buttons": {
      "primary": {
        "padding": "パディング",
        "border_radius": "角丸",
        "hover_effect": "ホバーエフェクト",
        "loading_state": "ローディング状態"
      },
      "secondary": {
        "style": "outline|ghost|fill"
      }
    },
    "forms": {
      "input_style": "インプットスタイル",
      "label_position": "top|floating|left",
      "validation_timing": "blur|change|submit",
      "error_display": "エラー表示方法"
    },
    "modals": {
      "animation": "アニメーション",
      "backdrop": "バックドロップスタイル",
      "close_behavior": "クローズ動作",
      "max_width": "最大幅"
    },
    "special": ["特殊コンポーネントリスト"]
  },
  "layout": {
    "grid_system": "グリッドシステム",
    "max_width": "最大幅",
    "gutters": "ガター",
    "breakpoints": {
      "sm": "640px",
      "md": "768px",
      "lg": "1024px",
      "xl": "1280px"
    }
  },
  "animations": {
    "scroll_reveal": {
      "type": "fade-up|fade-in|slide",
      "threshold": "0.1",
      "delay_stagger": "100ms",
      "duration": "600ms"
    },
    "page_transitions": "ページ遷移",
    "loading_animations": "ローディングアニメーション",
    "micro_interactions": ["マイクロインタラクションリスト"]
  },
  "css_template": "/* 主要なCSSコード片 */"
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
 * コンポーネントのHTMLテンプレートを生成する
 * @param {string} componentName - コンポーネント名
 * @param {Object} spec - コンポーネント仕様
 * @param {Object} designSystem - デザインシステム
 * @returns {string} HTML/CSSコード
 */
export async function generateComponent(componentName, spec, designSystem) {
  console.log(`🖥️  [UI Specialist] ${componentName} コンポーネントを生成中...`);

  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 3000,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `「${componentName}」コンポーネントの完全なHTML + CSSを生成してください。

コンポーネント仕様:
${JSON.stringify(spec, null, 2)}

デザインシステム:
${JSON.stringify(designSystem, null, 2)}

セマンティックHTML、アクセシビリティ(ARIA)、レスポンシブ対応を含む完全なコードを返してください。`,
      },
    ],
  });

  return response.content[0]?.text || '';
}
