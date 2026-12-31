# QuickQuiz-ETEC-Class2 | ETEC クラス2

<img src="mascot/hoshiguga/assets/icon.png" width="88" alt="ETEC クラス2 のアプリアイコン">

**1アプリにつき1資格**。Quick Quizの共通雛形から派生した、分野別・苦手問題の反復学習用オフラインクイズです。

## 概要と教材範囲

JASA 2026年9月版公式10分類に対応した独自4択24問。実際の試験は120問90分・スコア方式。公開過去問題は確認できず、転載なし。本セットは公式シラバス準拠を目指す基礎練習であり網羅性・実試験難度を保証しない。

初期収録：**24問**（10分野）。区分：original-variant: 24問。公開過去問は再利用条件を確認したものだけ収録し、他は独自類題。公式教材ではなく、全試験範囲の網羅・合格を保証しません。解説・出典を表示します。

**レビュー状況**：初期教材の技術検証版。Claudeによる正解を伏せた独立解答・根拠・問題品質レビューは未完了です。実際の試験の前には主催者の最新情報を確認してください。

| 分野 | 問数 |
| --- | ---: |
| プロセッサ | 3 |
| 基本ソフトウェア | 3 |
| 支援機能 | 3 |
| 通信 | 3 |
| ソフトウェア詳細設計 | 2 |
| ソフトウェアコード作成とテスト | 3 |
| ソフトウェア結合 | 2 |
| クロス開発技術 | 2 |
| 品質マネジメント | 1 |
| 構成管理・変更管理 | 2 |

## 実際の画面（この資格版の起動確認）

ホームの資格名、ブラウザのタブ、ホーム画面追加用の画像、Android の標準ランチャーアイコンに同じ PNG を使用します。Android は次のビルドで反映されます。

| PCホーム | スマートフォンホーム |
| --- | --- |
| ![ETEC クラス2 のPCホーム](docs/screens-current/home-1280.png) | ![ETEC クラス2 のスマートフォンホーム](docs/screens-current/home-360.png) |

| スマートフォン問題 | 解説 | 成績 |
| --- | --- | --- |
| ![問題](docs/screens-current/question-360.png) | ![解説](docs/screens-current/feedback-360.png) | ![成績](docs/screens-current/result-360.png) |

## 利用方法

- PC：リポジトリを取得し index.html をブラウザで開く。通信・ログイン不要。
- Android：独立アプリID jp.tkwebse.quickquiz.etec_class2。既存Quick Quizとは別の端末保存領域。 [ビルド手順](android/README.md)。Android実機・iOS・正式署名配布は未確認。
- 分野別演習、四択、正誤、解説、成績表、苦手問題の再演習。成績は端末保存、共有・同期なし。
- 問題ファイルは quiz.js。改訂時に別問題に同じIDを再利用しない。

## 利用条件・出典



- [ETECクラス2公式](https://www.jasa.or.jp/etec/ks-200/)
- [2026年9月版案内 p2](https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf)
- [2026評価変更](https://www.jasa.or.jp/lists/etec2evaluation2026/)

## 技術検証

JavaScript構文とオフラインPlaywrightで、PC幅は全収録問題、スマートフォン幅は分野別演習・採点・苦手復習・履歴・表示を確認。README画像はこの資格版の実画面。GitHub Actionsで再実行。元の [Quick Quiz](https://github.com/TKWebSE/quick-quiz) main 27584d71ff22581f94a8795b775be3ddb627035c から独立コピー。親アプリの成績、私的データ、鍵、Git履歴はコピーしていません。旧雛形の参考画像は本資格版の現行画面ではありません。
