// 単語の候補から、重複無しにランダムで5語選ぶファイル。
export function pickFive(words: string[]) {
  // export で他のファイルから使えるようにし、function で関数を作る。words は受け取る文字列の配列。
  const pool = [...words]; // ...words で元の単語を新しい配列にコピーする。pool は抽選に残っている候補。
  const picked: string[] = []; // 選んだ配列を入れる空の配列。string[] は「文字列の配列」という型。

  for (let i = 0; i < 5 && pool.length > 0; i++) {
    // i を0から始め、5回未満かつ候補が残っている間だけ繰り返す。1週ごとに i++ で１増やす。
    const index = Math.floor(Math.random() * pool.length); // 候補の位置をランダムに1つ決める。
    picked.push(...pool.splice(index, 1)); // splice で候補から1語を取り出し、push で picked に追加する。候補から消えるので重複しない。
  }

  return picked; // 選んだ単語の配列を、関数を呼んだ場所に返す。
}
