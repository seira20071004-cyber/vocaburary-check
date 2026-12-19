// 1問分の画面を表示するファイル。
type QuestionProps = {
  // App から受け取る値の名前と型を決める。
  word: string; // 表示する英単語。例は "river"。
  number: number; // 今の問題番号。第1問なら 1。
  total: number; // 問題の総数。 今回は 5。
  onNext: () => void; // ボタンを押した時に実行する関数。引数も戻り値もない。
};

export function Question({ word, number, total, onNext }: QuestionProps) {
  // export で他のファイルから呼び出せるようにし、function で受け取った４つの値を使って、画面に表示する内容を返す。
  return (
    <main>
      <p>
        第{number}問 / 全{total}問 {/*例えば第3問 / 全5問と表示する。*/}
      </p>
      <h1>{word}</h1> {/*{}の中に変数をかくと、その値を画面に表示できる。 */}
      <button type="button" onClick={onNext}>
        {" "}
        {/*クリックされた時に onNext を実行する。 */}
        {number === total ? "結果を見る" : "次の問題へ"}
        {/*最後の問題なら「結果を見る」、それ以外なら「次の問題へ」。 */}
      </button>
    </main>
  );
}
