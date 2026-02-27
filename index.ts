/**
 * node-sqlalchemy
 *
 * SQLAlchemy のクラス定義スタイルを TypeScript で再現するライブラリ。
 * _experiment_sqlalchemy_style.py の設計思想に基づく。
 *
 *
 * 使い方:
 *   import { Column, CsvSpec, Text, Numeric, Enum } from "@/lib/node-sqlalchemy";
 *
 *   class MySpec extends CsvSpec {
 *     static title = new Column(new Text(),    { name: "タイトル", required: true });
 *     static score = new Column(new Numeric(), { name: "点数" });
 *     static grade = new Column(new Enum(["A", "B", "C"]), { name: "評価", required: true });
 *   }
 *
 *   MySpec.columns(); // → Column[] (定義順保証)
 *   MySpec.headers(); // → ["タイトル", "点数", "評価"]
 */

// ─────────────────────────────────────────────────────────────────────────────
// ColType
// ─────────────────────────────────────────────────────────────────────────────

/** 列の入力値の種類を表す基底クラス */
export abstract class ColType {}

/** 自由記述テキスト */
export class Text extends ColType {}

/** 数値のみ（カンマなし整数）。JS グローバルの Number との衝突を避けるため Numeric を使用。 */
export class Numeric extends ColType {}

/** 選択肢から1つ */
export class Enum extends ColType {
  readonly values: readonly string[];
  constructor(values: readonly string[]) {
    super();
    this.values = values;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Column
// ─────────────────────────────────────────────────────────────────────────────

/** 定義順を保持するためのグローバルカウンター */
let _seq = 0;

export type ColumnOpts = {
  /** 出力時の列名（日本語ヘッダー等） */
  name: string;
  required?: boolean;
  description?: string;
};

/** 列定義。static プロパティとして CsvSpec のサブクラスに並べる。 */
export class Column {
  /** 定義順（インスタンス生成順 = コード記述順） */
  readonly _seq: number;
  /** CsvSpec.columns() 呼び出し時に属性名がセットされる */
  _attr: string | null = null;

  constructor(
    readonly colType: ColType,
    readonly opts: ColumnOpts,
  ) {
    this._seq = _seq++;
  }

  get name()        { return this.opts.name; }
  get required()    { return this.opts.required ?? false; }
  get description() { return this.opts.description; }
}

// ─────────────────────────────────────────────────────────────────────────────
// CsvSpec
// ─────────────────────────────────────────────────────────────────────────────

/** スキーマ定義の基底クラス。継承して static Column を並べる。 */
export class CsvSpec {
  /** 定義順にソートされた Column リストを返す */
  static columns(): Column[] {
    return Object.entries(this)
      .filter(([ , v]) => v instanceof Column)
      .map(([attr, col]) => {
        (col as Column)._attr = attr;
        return col as Column;
      })
      .sort((a, b) => a._seq - b._seq);
  }

  /** 出力列名（name）の順序付きリストを返す */
  static headers(): string[] {
    return this.columns().map((c) => c.name);
  }
}
