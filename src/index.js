const player1 = {
  NOME: 'Mario',
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
};

const player2 = {
  NOME: 'Luigi',
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 4,
  PONTOS: 0,
};

// Função para simular o lançamento de um dado de 6 lados
async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

// Função para sortear um bloco aleatório
async function getRandomBlock() {
  let random = Math.random();
  let result;

  switch (true) {
    case random < 0.33:
      result = 'RETA';
      break;
    case random < 0.66:
      result = 'CURVA';
      break;
    default:
      result = 'CONFRONTO';
  }

  return result;
}

async function logRollResult(playerName, block, diceResult, attribute) {
  console.log(
    `${playerName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`
  );
}

// Função para sortear se, no confronto, o ataque será feito com um casco ou uma bomba.
async function getRandomAttack() {
  return Math.random() < 0.5 ? 'CASCO' : 'BOMBA';
}

async function playRaceEngine(p1, p2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round} iniciando...`);

    // Sortear bloco
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    // Rolar os dados
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    // Teste de habilidade
    let totalTestSkill1 = 0;
    let totalTestSkill2 = 0;

    if (block === 'RETA') {
      totalTestSkill1 = p1.VELOCIDADE + diceResult1;
      totalTestSkill2 = p2.VELOCIDADE + diceResult2;

      await logRollResult(p1.NOME, 'velocidade', diceResult1, p1.VELOCIDADE);
      await logRollResult(p2.NOME, 'velocidade', diceResult2, p2.VELOCIDADE);

      if (totalTestSkill1 > totalTestSkill2) {
        console.log(`${p1.NOME} marcou 1 ponto! 🏎️\n`);
        p1.PONTOS++;
      }

      if (totalTestSkill2 > totalTestSkill1) {
        console.log(`${p2.NOME} marcou 1 ponto! 🏎️\n`);
        p2.PONTOS++;
      }

      if (totalTestSkill1 === totalTestSkill2) {
        console.log('Empate na reta! Nenhum ponto foi marcado.\n');
      }
    }

    if (block === 'CURVA') {
      totalTestSkill1 = p1.MANOBRABILIDADE + diceResult1;
      totalTestSkill2 = p2.MANOBRABILIDADE + diceResult2;

      await logRollResult(
        p1.NOME,
        'manobrabilidade',
        diceResult1,
        p1.MANOBRABILIDADE
      );
      await logRollResult(
        p2.NOME,
        'manobrabilidade',
        diceResult2,
        p2.MANOBRABILIDADE
      );

      if (totalTestSkill1 > totalTestSkill2) {
        console.log(`${p1.NOME} marcou 1 ponto! 🏎️\n`);
        p1.PONTOS++;
      }

      if (totalTestSkill2 > totalTestSkill1) {
        console.log(`${p2.NOME} marcou 1 ponto! 🏎️\n`);
        p2.PONTOS++;
      }

      if (totalTestSkill1 === totalTestSkill2) {
        console.log('Empate na curva! Nenhum ponto foi marcado.\n');
      }
    }

    if (block === 'CONFRONTO') {
      let powerResult1 = p1.PODER + diceResult1;
      let powerResult2 = p2.PODER + diceResult2;
      let attackArtifact = await getRandomAttack();

      console.log(
        `${p1.NOME} confrontou com ${p2.NOME} com ${attackArtifact}! 🥊`
      );

      await logRollResult(p1.NOME, 'poder', diceResult1, p1.PODER);
      await logRollResult(p2.NOME, 'poder', diceResult2, p2.PODER);

      if (powerResult1 > powerResult2) {
        console.log(
          `${p1.NOME} venceu o confronto ${p2.NOME} ${attackArtifact === 'CASCO' ? 'com o casco! 🐢' : 'com a bomba! 💣'}\n`
        );
        console.log(`${p1.NOME} ganhou o TURBO! 🎉\n`);

        p1.PONTOS++;

        if (attackArtifact === 'CASCO') {
          if (p2.PONTOS > 0) {
            p2.PONTOS--;
            console.log(`${p2.NOME} perdeu 1 ponto! 😢\n`);
          }
        } else {
          const pointsLost = Math.min(2, p2.PONTOS);
          p2.PONTOS -= pointsLost;

          if (pointsLost > 0) {
            console.log(`${p2.NOME} perdeu ${pointsLost} pontos! 😢\n`);
          }
        }
      }

      if (powerResult2 > powerResult1) {
        console.log(
          `${p2.NOME} venceu o confronto! ${p1.NOME} ${attackArtifact === 'CASCO' ? 'com o casco! 🐢' : 'com a bomba! 💣'}\n`
        );
        console.log(`${p2.NOME} ganhou o TURBO! 🎉\n`);
        p2.PONTOS++;

        if (attackArtifact === 'CASCO') {
          if (p1.PONTOS > 0) {
            p1.PONTOS--;
            console.log(`${p1.NOME} perdeu 1 ponto! 😢\n`);
          }
        } else {
          const pointsLost = Math.min(2, p1.PONTOS);
          p1.PONTOS -= pointsLost;

          if (pointsLost > 0) {
            console.log(`${p1.NOME} perdeu ${pointsLost} pontos! 😢\n`);
          }
        }
      }

      console.log(
        powerResult1 === powerResult2
          ? 'Confronto empatado!, Nenhum ponto foi perdido.\n'
          : ''
      );
    }
  }
}

async function declareWinner(p1, p2) {
  console.log('🏁 Corrida finalizada! Resultado final:');
  console.log(`${p1.NOME}: ${p1.PONTOS} ponto(s)`);
  console.log(`${p2.NOME}: ${p2.PONTOS} ponto(s)`);

  if (p1.PONTOS > p2.PONTOS) console.log(`🏆 ${p1.NOME} venceu a corrida!`);
  else if (p2.PONTOS > p1.PONTOS)
    console.log(`🏆 ${p2.NOME} venceu a corrida!`);
  else console.log('A corrida terminou empatada!');
}

// Utilizando o conceito de função auto-invocada, para que a função seja executada assim que o arquivo for carregado
(async function main() {
  console.log(
    `🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando...\n`
  );

  await playRaceEngine(player1, player2);
  await declareWinner(player1, player2);
})();
