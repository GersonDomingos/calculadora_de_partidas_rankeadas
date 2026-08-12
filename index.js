let defineRank = setRank(120, 30);
function setRank(victories, defeats) {
  let result = victories - defeats;
  let rank;
  if (result <= 10) {
    rank = "Ferro";
  } else if (result > 10 && result <= 20) {
    rank = "Bronze";
  } else if (result > 20 && result <= 50) {
    rank = "Prata";
  } else if (result > 50 && result <= 80) {
    rank = "Ouro";
  } else if (result > 81 && result <= 90) {
    rank = "Diamante";
  } else if (result > 91 && result <= 100) {
    rank = "Lendário";
  } else {
    rank = "Imortal";
  }
  return [result, rank];
}
console.log(
  `O Herói tem de saldo de ${defineRank[0]} vitórias e está no rank ${defineRank[1]}`,
);
