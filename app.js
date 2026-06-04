// 🔗 Cole aqui a sua URL do Apps Script (aquela que termina com /exec)
const URL_APPSCRIPT = "https://script.google.com/macros/s/AKfycbwyCefp77JJVr5z1lNdhNqdzVlAbfZHya7dwy-4bUnGTcFYBtogLKVoZR74kyhuJ60p/exec";

// 📦 BANCO DE DADOS DAS CARTAS COM FOTOS
const deck = {
    basic: [
        { nome: "Rodrygo", overall: 83, atk: 84, def: 45, foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiY2k-Y3S52CvwfwQXNgjVPeR_REBlkVUsvw&s" },
        { nome: "Gavi", overall: 81, atk: 75, def: 72, foto: "https://wallpapers.com/images/hd/f-c-barcelona-midfielder-gavi-in-action-16vtwt0rbf5mxxs8.jpg" },
        { nome: "Endrick", overall: 78, atk: 80, def: 35, foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB-nZ7UPQ5H0DHChdOLKI35etE1Z5roc_oaw&s" },
        { nome: "Saka", overall: 82, atk: 80, def: 65, foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScobieNla4JncuL03C2fyw9YZg0UwautE6-g&s" }
    ],
    gold: [
        { nome: "Vini Jr.", overall: 89, atk: 91, def: 30, foto: "https://www.estadao.com.br/resizer/v2/LGKMFA4GJ5HKRJW5XYB3ADUVUQ.png?quality=80&auth=e47a219876b3ac17f8102692d1c14b4f2e5274a0d4b374702d12f7836808d3cc&width=380" },
        { nome: "Mbappé", overall: 91, atk: 92, def: 36, foto: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/2022_FIFA_World_Cup_France_4%E2%80%931_Australia_-_%287%29_%28cropped%29.jpg/250px-2022_FIFA_World_Cup_France_4%E2%80%931_Australia_-_%287%29_%28cropped%29.jpg" },
        { nome: "Bellingham", overall: 88, atk: 85, def: 78, foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIzjrFF9zOMkuWRLfbePFBh0S0b54WcDAcRg&s" },
        { nome: "Yamal", overall: 93, atk: 94, def: 28, foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5L3lKBGw8wSGVtybtXu3Cl1rLJnHA8YD9aA&s" }
    ],
    legend: [
        { nome: "Pelé", overall: 98, atk: 99, def: 50, foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe0Yv0hNFdvggB6Cj0-WBEMVQgrFMBroFKIQ&s" },
        { nome: "Ronaldinho", overall: 94, atk: 95, def: 40, foto: "https://lncimg.lance.com.br/cdn-cgi/image/width=950,quality=75,fit=pad,format=webp/uploads/2015/11/19/564de4d4e16ab.jpeg" },
        { nome: "Neymar Jr", overall: 93, atk: 94, def: 38, foto: "https://i.pinimg.com/736x/81/c2/91/81c29174d12b4d1af4dd7e8592dbfe42.jpg" },
        { nome: "Zico", overall: 92, atk: 93, def: 45, foto: "https://acervo.oglobo.globo.com/incoming/18800657-a99-493/imagemVerticalFotogaleria/Zico.jpg" }
    ]
};

let vitorias = 0;
let minhaCartaAtual = null;
let cartaAdversarioAtual = null;

// 🎲 LÓGICA DE PROBABILIDADE (Raridades)
function obterRaridadeAleatoria() {
    let r = Math.random() * 100;
    if (r < 6) return 'legend';
    if (r < 30) return 'gold';
    return 'basic';
}

// 🎰 FUNÇÃO DE SORTEAR CARTAS
function sortearCartas() {
    try {
        let minhaRaridade = obterRaridadeAleatoria();
        let listaMinha = deck[minhaRaridade];
        let meuJogadorSorteado = listaMinha[Math.floor(Math.random() * listaMinha.length)];
        minhaCartaAtual = { ...meuJogadorSorteado, raridade: minhaRaridade };

        let advRaridade = obterRaridadeAleatoria();
        let listaAdv = deck[advRaridade];
        let advJogadorSorteado = listaAdv[Math.floor(Math.random() * listaAdv.length)];
        cartaAdversarioAtual = { ...advJogadorSorteado, raridade: advRaridade };

        renderizarCarta("minha-carta", minhaCartaAtual);
        renderizarCarta("carta-adversario", cartaAdversarioAtual);

        document.getElementById("btn-sortear").disabled = true;
        document.getElementById("btn-batalhar").disabled = false;
        
        registrarLog(`Cartas na mesa! Seu ${minhaCartaAtual.nome} vai encarar o ${cartaAdversarioAtual.nome}.`);

    } catch (erro) {
        console.error("Erro ao sortear cartas:", erro);
        registrarLog("❌ Erro interno ao sortear.");
    }
}

// 🎨 FUNÇÃO PARA REESCREVER A CARTA COM A FOTO CENTRADA
function renderizarCarta(idElemento, dadosCarta) {
    let divCard = document.getElementById(idElemento);
    if (!divCard) return;

    divCard.className = `card ${dadosCarta.raridade}`;
    
    divCard.style.alignItems = "center";
    divCard.style.textAlign = "center";
    
    divCard.innerHTML = `
        <div class="rarity-tag" style="align-self: flex-start;">${dadosCarta.raridade.toUpperCase()}</div>
        <div class="overall" style="width: 100%; text-align: center;">${dadosCarta.overall}</div>
        
        <div style="width: 100% !important; display: flex !important; justify-content: center !important; align-items: center !important; margin: 5px 0 !important;">
            <img src="${dadosCarta.foto}" 
                 style="width: 120px !important; 
                        height: 150px !important; 
                        object-fit: contain !important; 
                        border-radius: 8px; 
                        border: 2px solid rgba(255,255,255,0.2);
                        display: block !important;" 
                 alt="${dadosCarta.nome}">
        </div>
             
        <div class="player-name" style="width: 100%; text-align: center;">${dadosCarta.nome}</div>
        <div class="stats" style="width: 100%; text-align: center;">ATK: ${dadosCarta.atk} | DEF: ${dadosCarta.def}</div>
    `;
}

// ⚔️ FUNÇÃO DE COMBATE COM PLACAR DE FUTEBOL E ZEBRA
function batalhar() {
    if (!minhaCartaAtual || !cartaAdversarioAtual) return;

    document.getElementById("btn-batalhar").disabled = true;

    // 🎲 FATOR DA PARTIDA: Sorteia o bônus de performance (0 a 12)
    let bonusMeu = Math.floor(Math.random() * 13);
    let bonusAdv = Math.floor(Math.random() * 13);

    let forçaMinha = minhaCartaAtual.overall + bonusMeu;
    let forçaAdversario = cartaAdversarioAtual.overall + bonusAdv;

    // ⚽ SIMULADOR DE GOLS REALISTAS
    let golsMeu = 0;
    let golsAdv = 0;
    let diferencaDeForca = Math.abs(forçaMinha - forçaAdversario);

    if (forçaMinha > forçaAdversario) {
        // Você venceu!
        if (diferencaDeForca <= 3) {
            golsMeu = Math.random() < 0.5 ? 1 : 2;
            golsAdv = golsMeu - 1; 
        } else if (diferencaDeForca <= 8) {
            golsMeu = Math.random() < 0.5 ? 2 : 3;
            golsAdv = Math.floor(Math.random() * (golsMeu - 1)); 
        } else {
            golsMeu = Math.floor(Math.random() * 3) + 3; 
            golsAdv = Math.floor(Math.random() * 2); 
        }
    } else if (forçaMinha < forçaAdversario) {
        // Adversário venceu!
        if (diferencaDeForca <= 3) {
            golsAdv = Math.random() < 0.5 ? 1 : 2;
            golsMeu = golsAdv - 1;
        } else if (diferencaDeForca <= 8) {
            golsAdv = Math.random() < 0.5 ? 2 : 3;
            golsMeu = Math.floor(Math.random() * (golsAdv - 1));
        } else {
            golsAdv = Math.floor(Math.random() * 3) + 3;
            golsMeu = Math.floor(Math.random() * 2);
        }
    } else {
        // Empate
        golsMeu = Math.floor(Math.random() * 3); 
        golsAdv = golsMeu; 
    }

    // 🖥️ EXIBIÇÃO DOS RESULTADOS NO CONSOLE DE LOGS
    if (forçaMinha > forçaAdversario) {
        vitorias++;
        document.getElementById("txt-vitorias").innerText = vitorias;
        
        if (minhaCartaAtual.overall < cartaAdversarioAtual.overall) {
            registrarLog(`🦓 ZEBRA! Seu ${minhaCartaAtual.nome} surpreendeu o favorito ${cartaAdversarioAtual.nome}! [Placar: ${golsMeu} x ${golsAdv}]`);
        } else {
            registrarLog(`🏆 VITÓRIA! ${minhaCartaAtual.nome} garantiu os 3 pontos contra o ${cartaAdversarioAtual.nome}. [Placar: ${golsMeu} x ${golsAdv}]`);
        }
    } 
    else if (forçaMinha < forçaAdversario) {
        if (minhaCartaAtual.overall > cartaAdversarioAtual.overall) {
            registrarLog(`💔 QUE VERGONHA! Seu ${minhaCartaAtual.nome} era favorito mas acabou levando a pior contra o ${cartaAdversarioAtual.nome}. [Placar: ${golsMeu} x ${golsAdv}]`);
        } else {
            registrarLog(`❌ DERROTA! O time do ${cartaAdversarioAtual.nome} dominou a partida. [Placar: ${golsMeu} x ${golsAdv}]`);
        }
    } 
    else {
        registrarLog(`🤝 EMPATE! Jogo truncado e sem brechas para nenhum dos lados. [Placar: ${golsMeu} x ${golsAdv}]`);
    }

    document.getElementById("btn-sortear").disabled = false;
}

function registrarLog(msg) {
    const logList = document.getElementById("log-list");
    if (!logList) return;
    const novoLog = document.createElement("li");
    novoLog.innerText = `> ${msg}`;
    logList.prepend(novoLog);
}

// ☁️ SALVAR RECORDES NO GOOGLE SHEETS (CORRIGIDO PARA EVITAR BLOQUEIO DE CORS)
function salvarRecorde() {
    if (vitorias === 0) {
        registrarLog("⚠️ Consiga pelo menos 1 vitória para salvar seu recorde.");
        return;
    }
    if (!minhaCartaAtual) {
        registrarLog("⚠️ Jogue uma rodada completa antes.");
        return;
    }
    
    registrarLog("⏳ Enviando dados para o Google Sheets...");

    let dadosParaSalvar = {
        nome: "Treinador Aluno", 
        vitorias: vitorias,
        ultimaCarta: minhaCartaAtual.nome,
        raridade: minhaCartaAtual.raridade.toUpperCase()
    };

    // Ajustado para 'text/plain' em modo 'no-cors' para o Google não bloquear a requisição
    fetch(URL_APPSCRIPT, {
        method: "POST",
        mode: "no-cors",
        headers: { 
            "Content-Type": "text/plain" 
        },
        body: JSON.stringify(dadosParaSalvar)
    })
    .then(() => {
        document.getElementById("txt-recorde").innerText = vitorias;
        registrarLog(`✅ Recorde de ${vitorias} vitórias registrado com sucesso!`);
    })
    .catch(err => {
        console.error(err);
        registrarLog("❌ Falha ao conectar com o banco de dados.");
    });
}