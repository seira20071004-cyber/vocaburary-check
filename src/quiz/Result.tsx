// テスト結果と「もう一度」ボタンを表示するファイル。
type ResultProps = {
  onRestart: () => void; // App から受け取る。テストをやり直すための関数。
};

export function Result({ onRestart }: ResultProps) {
  // export で他のファイルから呼び出せるようにし、functionで受け取った値の中から onRestart を取り出す。
  // 結果画面に表示する内容を返す。
  return (
    <main>
      <h1>テスト結果</h1>
      <p>仮の結果</p>
      <ul>
        <li>◯ 正解 3</li>
        <li>△ わからない 1</li>
        <li>× 不正解 1</li>
      </ul>
      <button type="button" onClick={onRestart}>
        {" "}
        {/*押された時に、App から受け取った onRestart を実行する */}
        もう一度
      </button>
    </main>
  );
}
