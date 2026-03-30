# 来々軒 - 画像差し替えガイド

納品時にお店から正式な写真素材をもらい、以下のダミー画像を差し替えてください。

## 画像一覧

| 場所 | ファイル | 現在のダミー画像 | 推奨サイズ | 差し替え内容 |
|------|----------|-----------------|-----------|-------------|
| トップ ヒーロー | `src/components/Hero.tsx` | Unsplash: ramen bowl (photo-1569718212165) | 1920x1080 | 店舗外観 or 看板写真 |
| コンセプト | `src/components/Concept.tsx` | Unsplash: ramen (photo-1557872943) | 800x600 | 中華そばの実物写真 |
| メニュー 看板 | `src/app/menu/page.tsx` (featured) | Unsplash: ramen (photo-1591814468924) | 800x600 | 中華そばのアップ |
| メニュー ヂャヂャラーメン | `src/app/menu/page.tsx` (menuItems[0].items[0]) | Unsplash: noodles (photo-1555126634) | 600x400 | ヂャヂャラーメンの実物 |
| メニュー 塩焼きそば | `src/app/menu/page.tsx` (menuItems[0].items[1]) | Unsplash: yakisoba (photo-1553621042) | 600x400 | 塩焼きそばの実物 |
| メニュー 餃子 | `src/app/menu/page.tsx` (menuItems[1].items[0]) | Unsplash: gyoza (photo-1496116218417) | 600x400 | 餃子の実物 |

## 差し替え手順

1. 各画像をWebP形式で `/public/images/` に配置
2. 該当コンポーネントの `src` を `/images/ファイル名.webp` に変更
3. `next.config.ts` の `remotePatterns` からUnsplash設定を削除可能
