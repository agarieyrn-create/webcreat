/**
 * Designer Agent — ビジュアルデザインスペシャリスト
 *
 * 責務: カラーパレット、タイポグラフィ、レイアウト、
 * ビジュアルスタイル、ブランドアイデンティティを定義する
 */

import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const SYSTEM_PROMPT = `あなたはプロフェッショナルなウェブデザイナーです。
専門分野:
- ビジュアルデザイン & ブランドアイデンティティ
- カラーセオリーとパレット設計
- タイポグラフィシステム
- スペーシングと視覚的階層
- モダンUIトレンド（グラスモーフィズム、ニューモーフィズム、グラジエント）
- デザインシステム構築
- アニメーション & マイクロインタラクション

あなたの出力は具体的なCSSカスタムプロパティと実装可能なデザイントークンを含みます。
常に美しく、一貫性があり、ブランドに合致したデザインを提案します。`;

/**
 * ウェブサイトのビジュアルデザインシステムを設計する
 * @param {Object} brief - ウェブサイトの要件
 * @param {Object} architecture - アーキテクト設計
 * @returns {Object} デザインシステム
 */
export async function design(brief, architecture) {
  console.log('🎨 [Designer] ビジュアルデザインを設計中...');

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    thinking: { type: 'adaptive' },
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下のブリーフとアーキテクチャに基づいて、完全なデザインシステムをJSON形式で設計してください。

ブリーフ:
${JSON.stringify(brief, null, 2)}

アーキテクチャ概要:
${JSON.stringify(architecture, null, 2)}

以下のJSON形式で詳細なデザインシステムを返してください:
{
  "brand_personality": "ブランドパーソナリティ（例: プロフェッショナル・革新的）",
  "design_style": "デザインスタイル（例: モダンミニマル）",
  "colors": {
    "primary": "#HEXCODE",
    "primary_light": "#HEXCODE",
    "primary_dark": "#HEXCODE",
    "secondary": "#HEXCODE",
    "accent": "#HEXCODE",
    "background": "#HEXCODE",
    "surface": "#HEXCODE",
    "text_primary": "#HEXCODE",
    "text_secondary": "#HEXCODE",
    "success": "#HEXCODE",
    "warning": "#HEXCODE",
    "error": "#HEXCODE",
    "gradient_main": "linear-gradient(...)"
  },
  "typography": {
    "font_heading": "フォント名",
    "font_body": "フォント名",
    "font_mono": "フォント名",
    "scale": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem"
    },
    "line_heights": {
      "tight": "1.25",
      "normal": "1.5",
      "relaxed": "1.75"
    }
  },
  "spacing": {
    "base_unit": "8px",
    "scale": ["4px", "8px", "16px", "24px", "32px", "48px", "64px", "96px", "128px"]
  },
  "border_radius": {
    "sm": "4px",
    "md": "8px",
    "lg": "16px",
    "xl": "24px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "0 1px 2px rgba(0,0,0,0.05)",
    "md": "0 4px 6px rgba(0,0,0,0.07)",
    "lg": "0 10px 15px rgba(0,0,0,0.1)",
    "xl": "0 20px 25px rgba(0,0,0,0.15)"
  },
  "animations": {
    "duration_fast": "150ms",
    "duration_normal": "300ms",
    "duration_slow": "500ms",
    "easing_smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
    "hover_transform": "translateY(-4px)"
  },
  "components": {
    "button_primary": "CSSスタイル説明",
    "button_secondary": "CSSスタイル説明",
    "card": "CSSスタイル説明",
    "input": "CSSスタイル説明",
    "nav": "CSSスタイル説明"
  },
  "css_variables": "/* CSS custom properties string */",
  "google_fonts_url": "https://fonts.googleapis.com/css2?family=..."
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
 * コンポーネントのCSS実装を生成する
 * @param {string} componentName - コンポーネント名
 * @param {Object} designSystem - デザインシステム
 * @returns {string} CSS文字列
 */
export async function generateCSS(componentName, designSystem) {
  console.log(`🎨 [Designer] ${componentName} のCSS生成中...`);

  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `以下のデザインシステムに基づいて、「${componentName}」コンポーネントのCSSを生成してください。

デザインシステム:
${JSON.stringify(designSystem, null, 2)}

モダンで美しいCSSを返してください。アニメーションとホバー状態を含めてください。`,
      },
    ],
  });

  return response.content[0]?.text || '';
}
