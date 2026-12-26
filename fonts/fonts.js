// 歌詞に使えるフォントの一覧（操作画面と出力画面の両方で読む）
// key は保存データと行タグ {font=dela} で使う短い名前。太さを変えられるのは noto だけ
const LYRIC_FONTS = [
  { key: 'noto',     label: 'ゴシック（標準・太さ変更可）', family: '"Noto Sans JP"',       fallback: '"Yu Gothic","Meiryo",sans-serif' },
  { key: 'zenmaru',  label: '丸ゴシック（やさしい）',       family: '"Zen Maru Gothic"',    fallback: '"Hiragino Maru Gothic ProN","Meiryo",sans-serif' },
  { key: 'shippori', label: '明朝（バラード・エモい）',     family: '"Shippori Mincho B1"', fallback: '"Yu Mincho","Hiragino Mincho ProN",serif' },
  { key: 'kaisei',   label: 'レトロ明朝（おしゃれ）',       family: '"Kaisei Decol"',       fallback: '"Yu Mincho","Hiragino Mincho ProN",serif' },
  { key: 'dela',     label: '極太（インパクト）',           family: '"Dela Gothic One"',    fallback: '"Yu Gothic","Meiryo",sans-serif' },
  { key: 'rocknroll',label: 'ロック（元気・ポップ）',       family: '"RocknRoll One"',      fallback: '"Yu Gothic","Meiryo",sans-serif' },
  { key: 'reggae',   label: '勢い（アニメ・熱い）',         family: '"Reggae One"',         fallback: '"Yu Gothic","Meiryo",sans-serif' },
  { key: 'mochiy',   label: 'ポップ（かわいい）',           family: '"Mochiy Pop One"',     fallback: '"Hiragino Maru Gothic ProN","Meiryo",sans-serif' },
  { key: 'yusei',    label: '手書き（マジックペン）',       family: '"Yusei Magic"',        fallback: '"Yu Gothic","Meiryo",sans-serif' },
  { key: 'dot',      label: 'ドット（ゲーム風）',           family: '"DotGothic16"',        fallback: '"Yu Gothic","Meiryo",monospace' },
  { key: 'hangyaku', label: '叛逆明朝（とがった明朝）',     family: '"叛逆明朝"',           fallback: '"Shippori Mincho B1","Yu Mincho","Hiragino Mincho ProN",serif' },
];

// 保存されている値 → CSS の font-family
function fontFamily(v) {
  const f = LYRIC_FONTS.find(f => f.key === fontKey(v));
  return f.family + ',' + f.fallback;
}
// 昔の保存データ（CSS の font-family がそのまま入っている）も今の key に直す
function fontKey(v) {
  v = String(v || '');
  if (LYRIC_FONTS.some(f => f.key === v)) return v;
  if (/叛逆|Hangyaku/i.test(v)) return 'hangyaku';        // 「明朝」より先に見る
  if (/Rounded|Maru/i.test(v)) return 'zenmaru';
  if (/Mincho|Noto Serif/i.test(v)) return 'shippori';   // "sans-serif" に引っかからないよう名前で見る
  return 'noto';
}
