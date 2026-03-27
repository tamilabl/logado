function quickSort(a, ini, fim) {
  if (ini < fim) {
    let pivo = a[fim];
    let pos = ini;

    for (let i = ini; i < fim; i++) {
      if (a[i] < pivo) {
        [a[pos], a[i]] = [a[i], a[pos]];
        pos++;
      }
    }
    [a[pos], a[fim]] = [a[fim], a[pos]];

    quickSort(a, ini, pos - 1);
    quickSort(a, pos + 1, fim);
  }
}
let a = [3, 0, 1, 4, 2, 5];
quickSort(a, 0, 5);
document.writeln(a);