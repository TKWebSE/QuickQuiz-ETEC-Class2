window.quiz = {
  "id": "etec-class2",
  "title": "ETEC クラス2",
  "color": "#0c8174",
  "scope": "JASA 2026年9月版公式10分類に対応した独自4択24問。実際の試験は120問90分・スコア方式。公開過去問題は確認できず、転載なし。本セットは公式シラバス準拠を目指す基礎練習であり網羅性・実試験難度を保証しない。",
  "sources": [
    {
      "title": "ETECクラス2公式",
      "url": "https://www.jasa.or.jp/etec/ks-200/"
    },
    {
      "title": "2026年9月版案内 p2",
      "url": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf"
    },
    {
      "title": "2026評価変更",
      "url": "https://www.jasa.or.jp/lists/etec2evaluation2026/"
    }
  ],
  "questions": [
    {
      "id": "etec-class2-001",
      "subject": "プロセッサ",
      "question": "8ビット符号なし整数が表せる最大値は？",
      "choices": [
        "255",
        "127",
        "256",
        "128"
      ],
      "answer": "255",
      "explanation": "2⁸通りなので0～255。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-002",
      "subject": "プロセッサ",
      "question": "メモリ上の32ビット値0x12345678をリトルエンディアンで格納すると、最小アドレスのバイトは？",
      "choices": [
        "0x12",
        "0x34",
        "0x56",
        "0x78"
      ],
      "answer": "0x78",
      "explanation": "下位バイトから並ぶ方式。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-003",
      "subject": "プロセッサ",
      "question": "CPUのキャッシュメモリの主要な目的は？",
      "choices": [
        "永久に電源なしで全データを保存する",
        "すべての割込みを遮断する",
        "頻繁に利用するデータ等へのアクセスを高速化する",
        "ソースコードの履歴を保存する"
      ],
      "answer": "頻繁に利用するデータ等へのアクセスを高速化する",
      "explanation": "主記憶との速度差を緩和する。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-004",
      "subject": "基本ソフトウェア",
      "question": "リアルタイムシステムで最も重要な性質の一つは？",
      "choices": [
        "平均処理速度だけが最大であること",
        "定められた期限内に処理を完了できること",
        "すべてのタスクが同じ優先度であること",
        "動作中の時計が存在しないこと"
      ],
      "answer": "定められた期限内に処理を完了できること",
      "explanation": "正しい結果を期限内に返せる性質が重要。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-005",
      "subject": "基本ソフトウェア",
      "question": "複数タスクが共有データを同時に更新して不整合を生じる問題は？",
      "choices": [
        "メモリの断片化",
        "競合状態",
        "符号拡張",
        "バイト順序変換"
      ],
      "answer": "競合状態",
      "explanation": "実行順序によって結果が変化する競合状態。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-006",
      "subject": "基本ソフトウェア",
      "question": "高優先度タスクが低優先度タスクの保持するロックを待ち、中優先度タスクが低優先度側を妨げる問題は？",
      "choices": [
        "優先度逆転",
        "ビジーウェイトの解消",
        "負荷分散",
        "メモリの初期化"
      ],
      "answer": "優先度逆転",
      "explanation": "優先度逆転には優先度継承などの対策がある。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-007",
      "subject": "支援機能",
      "question": "ウォッチドッグタイマの役割として適切なのは？",
      "choices": [
        "音声データを圧縮する",
        "ソースコードを整形する",
        "データベースを正規化する",
        "正常動作を示す更新が途絶えた状態を検知し復旧の契機にする"
      ],
      "answer": "正常動作を示す更新が途絶えた状態を検知し復旧の契機にする",
      "explanation": "異常停止等の検出に用いる。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-008",
      "subject": "支援機能",
      "question": "A/D変換器の役割は？",
      "choices": [
        "デジタル値を必ず無限精度にする",
        "ソフトウェアを暗号化する",
        "アナログ量をデジタル値に変換する",
        "ネットワーク経路を選ぶ"
      ],
      "answer": "アナログ量をデジタル値に変換する",
      "explanation": "ADCはアナログ信号を量子化した数値に変換。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-009",
      "subject": "支援機能",
      "question": "機械式スイッチの押下直後に短時間のON/OFF反復が観測される現象は？",
      "choices": [
        "デッドロック",
        "オーバーフロー",
        "チャタリング",
        "キャッシュミス"
      ],
      "answer": "チャタリング",
      "explanation": "接点が一時的に振動する現象。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-010",
      "subject": "通信",
      "question": "UARTの非同期シリアル通信で一般に使うフレーム境界の手掛かりは？",
      "choices": [
        "共有されたクロック信号だけ",
        "スタートビットとストップビット",
        "ファイル拡張子",
        "MACアドレスだけ"
      ],
      "answer": "スタートビットとストップビット",
      "explanation": "UARTの非同期通信ではスタート/ストップビットがフレームを区切る。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-011",
      "subject": "通信",
      "question": "I²Cについて適切なのは？",
      "choices": [
        "クロック線とデータ線で複数のアドレス付き機器を扱える",
        "データ線を使わない",
        "必ずインターネットを経由する",
        "常に光ファイバのみを使う"
      ],
      "answer": "クロック線とデータ線で複数のアドレス付き機器を扱える",
      "explanation": "I²CはSCL・SDAを使うバス方式。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-012",
      "subject": "通信",
      "question": "通信データの偶発的なビット誤りを検出する代表的な仕組みは？",
      "choices": [
        "メモリリーク",
        "コンパイル",
        "排他ロック",
        "CRC"
      ],
      "answer": "CRC",
      "explanation": "CRCは巡回冗長検査。誤り検出用で暗号認証ではない。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-013",
      "subject": "ソフトウェア詳細設計",
      "question": "状態遷移図の状態と遷移に適した事例は？",
      "choices": [
        "関数名を辞書順に並べるだけ",
        "変数名を全て同じにする",
        "購入費だけを集計する",
        "待機中からボタンイベントで動作中へ遷移"
      ],
      "answer": "待機中からボタンイベントで動作中へ遷移",
      "explanation": "状態とイベントによる動作の変化を表現する。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-014",
      "subject": "ソフトウェア詳細設計",
      "question": "データ送受信モジュールの内部表現を他モジュールから隠し、必要な関数だけ公開する考え方は？",
      "choices": [
        "コード複製",
        "逐次実行",
        "情報隠蔽",
        "回帰試験"
      ],
      "answer": "情報隠蔽",
      "explanation": "内部変更の影響を限定する設計原則。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-015",
      "subject": "ソフトウェアコード作成とテスト",
      "question": "整数入力の許容範囲1～100に対して境界値テストとして最適な組は？",
      "choices": [
        "10,20,30,40,50,60",
        "0,1,2,99,100,101",
        "1,1,1,1,1,1",
        "20,30,40,50,60,70"
      ],
      "answer": "0,1,2,99,100,101",
      "explanation": "境界値と境界の直前・直後を調べる。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-016",
      "subject": "ソフトウェアコード作成とテスト",
      "question": "Cのビット演算で変数xの最下位ビットだけを取り出す式は？",
      "choices": [
        "x & 1",
        "x | 1",
        "x ^ 1",
        "x << 1"
      ],
      "answer": "x & 1",
      "explanation": "ANDで他ビットを0にし、下位ビットを保持。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-017",
      "subject": "ソフトウェアコード作成とテスト",
      "question": "修正後に以前動作していた機能を再検証するのは？",
      "choices": [
        "回帰テスト",
        "机上見積り",
        "要求の削除",
        "ライセンス購入"
      ],
      "answer": "回帰テスト",
      "explanation": "変更による既存機能への悪影響を調べる。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-018",
      "subject": "ソフトウェア結合",
      "question": "別モジュールを結合した後、インタフェースのデータ形式や呼出し契約を確認するテストは？",
      "choices": [
        "単純な文字列置換",
        "電源の定格検査だけ",
        "ソースコードの命名検査だけ",
        "結合テスト"
      ],
      "answer": "結合テスト",
      "explanation": "結合時はモジュール間の相互作用を検証する。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-019",
      "subject": "ソフトウェア結合",
      "question": "実装未完了の呼び出し先を模擬するテスト用部品は？",
      "choices": [
        "ヒープ",
        "リンカマップ",
        "スタブ",
        "バージョンタグ"
      ],
      "answer": "スタブ",
      "explanation": "スタブは呼び出される側を代替する。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-020",
      "subject": "クロス開発技術",
      "question": "PC上でマイコン向けに命令コードを生成するコンパイラは？",
      "choices": [
        "テキストエディタのみ",
        "クロスコンパイラ",
        "オシロスコープ",
        "ネットワークスイッチ"
      ],
      "answer": "クロスコンパイラ",
      "explanation": "実行環境と生成先が異なるコンパイラ。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-021",
      "subject": "クロス開発技術",
      "question": "ターゲット機器を使えない段階で、動作を近似して試す環境は？",
      "choices": [
        "バージョンタグ",
        "シミュレータ",
        "電子メールの署名",
        "暗号鍵"
      ],
      "answer": "シミュレータ",
      "explanation": "シミュレーションは実機の全性質を保証しない。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-022",
      "subject": "品質マネジメント",
      "question": "不具合の再発防止を目指す活動として最適なのは？",
      "choices": [
        "原因を分析し開発プロセスの改善につなげる",
        "報告を削除して件数を減らす",
        "すべての試験を除外する",
        "症状だけを隠す"
      ],
      "answer": "原因を分析し開発プロセスの改善につなげる",
      "explanation": "根本原因の是正が再発防止に寄与する。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-023",
      "subject": "構成管理・変更管理",
      "question": "製品出荷時のソースコード、ビルド設定、使用依存物を特定できるようにする目的は？",
      "choices": [
        "全ファイルの無条件削除",
        "処理時間の必然的短縮",
        "顧客名の匿名化のみ",
        "構成の再現性と追跡性"
      ],
      "answer": "構成の再現性と追跡性",
      "explanation": "構成を特定できることで再現・変更影響分析が容易になる。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    },
    {
      "id": "etec-class2-024",
      "subject": "構成管理・変更管理",
      "question": "既存仕様の変更要求を受けた直後に適切な活動は？",
      "choices": [
        "無断で本番に反映する",
        "履歴を全て消去する",
        "影響範囲やテストへの影響を検討して変更を管理する",
        "要求内容を記録せず実装する"
      ],
      "answer": "影響範囲やテストへの影響を検討して変更を管理する",
      "explanation": "変更管理では内容・影響・承認・履歴を追跡する。",
      "source": "https://www.jasa.or.jp/dl/etec/ks-200_Brochure2026.pdf#page=2",
      "kind": "original-variant"
    }
  ]
};
