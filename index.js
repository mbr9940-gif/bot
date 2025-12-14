//Base 100% Editável créditos a Naufrabot 

//Página oficial naufrabot.com

//Siga-me em todas as minhas redes para ficar informado com as novidades da base 

//Módulos
const { default: makeWASocket,
  DisconnectReason, JulsBotIncConnect, getAggregateVotesInPollMessage, delay, makeCacheableSignalKeyStore, useMultiFileAuthState,
 fetchLatestBaileysVersion, 
 generateForwardMessageContent,
 prepareWAMessageMedia, 
 generateWAMessageFromContent, 
 generateMessageID,
  downloadContentFromMessage, 
  jidDecode,
   proto } = require("baileys")
const fs = require('fs')
const { Boom } = require('@hapi/boom')
const NodeCache = require("node-cache")
const readline = require("readline")
const PhoneNumber = require('awesome-phonenumber')
const cfonts = require('cfonts');
const fetch = require('node-fetch')
const pino = require('pino')
const util = require("util")
const speed = require("performance-now");
const mimetype = require('mime-types')
const { exec, spawn, execSync } = require("child_process")
let phoneNumber = "5199999999"; // alterar número
const axios = require("axios")
 const ffmpeg = require('fluent-ffmpeg')

const OpenAI = require("openai");

 //color
const chalk = require('chalk')
const color = (text, color) => { return !color ? chalk.green(text) : chalk.keyword(color)(text) };
 
 //baner
const banner = cfonts.render("Naufra| Bot| Base", {
  font: 'pallet',
  align: 'center',
  gradient: ["green","blue"]
})
      // FUNÇÕES DE DOWNLOAD 
const { fetchJson , getBuffer ,fetchBuffer } = require('./fuction/download/gets.js')


const {getExtension, getRandom } =require('./fuction/settings/fuctions.js')

 //Figurinhas
const { sendVideoAsSticker, sendImageAsSticker } = require('./fuction/sticker/rename.js');
const { sendVideoAsSticker2, sendImageAsSticker2 } = require('./fuction/sticker/rename2.js');
 
 //Grupos js
const { MoneyOfSender, addkoin, delkoin, AddReg, checkOfReg , addLevel, addXp,levelOfsender , xpOfsender ,checkOfRegM ,addkoinM , delkoinM , MoneyOfM,Rxp, addRxp ,addRep , delRep , repUser  } = require('./settings/Grupo/Js/reg.js')
     
           // JOGOS
const  { addClaim , checkClaim , timeClaim ,expiredClaim } = require('./Games/Js/claim.js')
const { checkCasino,checkAttp,checkEmoji,checkEve, addClaimTraga, checkClaimTraga, timeClaimTraga, checkRuleta,checkMinar,addCasino,addAttp,addEmoji,addEve,addRuleta ,addMinar,expiredCasino,expiredMinar,expiredAttp,expiredEmoji,expiredEve,expiredRuleta,timeAttp,timeEmoji,timeEve,timeRuleta,timeMinar,timeCasino,expiredDayli,JsonDayli,addDayli,timeDayli,checkDayli,checkPescar,timePescar,addPescar,expiredPescar}
 = require('./Games/Js/mining.js')




  


      
    // Menu bot js
const Menu = require ('./settings/Bot/Js/menu.js')

 //configurar grupos
//const welkom = JSON.parse(fs.readFileSync('./settings/Grupo/Json/welkom.json')) 
const antilink = JSON.parse(fs.readFileSync('./settings/Grupo/Json/antilink.json'))
const bngp = JSON.parse(fs.readFileSync('./settings/Grupo/Json/grupo.json'))
const Antipv = JSON.parse(fs.readFileSync('./settings/Grupo/Json/chat.json'))
const registro = JSON.parse(fs.readFileSync('./settings/Grupo/Json/registros.json')) 
const Exportion = JSON.parse(fs.readFileSync('./Games/Json/exportion.json'))
const Exportion1 = JSON.parse(fs.readFileSync('./Games/Json/exportion1.json'))
const Cuestions = JSON.parse(fs.readFileSync('./Games/Json/cuestions.json'))
              
   // 𝚃𝙴𝙼𝙿𝙾
const moment = require("moment-timezone") 
const time = moment.tz('America/Lima').format('DD/MM HH:mm:ss')
const horap = moment().format('HH')
var timeFt ='Opa'
if (horap >= '01' && horap <= '05') {
  timeFt = 'Bom dia'
} else if (horap >= '05' && horap <= '12') {
  timeFt = 'Bom dia'
} else if (horap >= '12' && horap <= '18') {
  timeFt = 'Boa tarde'
} else if (horap >= '18' && horap <= '23') {
  timeFt = 'Boa noite'
} 



 //Configurações 
var { creador, owner, Bot, JpgBot, API_KEY_NAUFRA, } = require("./settings/settings.json");        
const prefixo = ['/']// @ Prefixos
var OPENAI_API_KEY = 'sk-d715fa3f77f54c67a213b11af4f22988'
const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: OPENAI_API_KEY
});

const pairingCode = true;

const useMobile = process.argv.includes("--mobile")
const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const question = (text) => new Promise((resolve) => rl.question(text, resolve))

function getGroupAdmins(participants) {
admins = []
for (let i of participants) {
if(i.admin == 'admin') admins.push(i.id)
if(i.admin == 'superadmin') admins.push(i.id)
}
return admins
}

async function startProo() {
  console.clear();
  console.log(banner.string);
  console.log(chalk.cyanBright("🔥 NaufraBot Base"));

  // Estado da sessão
  const { state, saveCreds } = await useMultiFileAuthState("./session");
  const { version, isLatest } = await fetchLatestBaileysVersion();
  const msgRetryCounterCache = new NodeCache();

  // Criar socket
  const sock = makeWASocket({
    version,
    logger: pino({ level: "silent" }),
    printQRInTerminal: false, // Desativado para não mostrar QR
    browser: ["Ubuntu", "Chrome", "20.0.04"],
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "fatal" }))
    },
    markOnlineOnConnect: true,
    generateHighQualityLinkPreview: true,
    msgRetryCounterCache,
    syncFullHistory: false,
  });

  // 🟢 Se não houver sessão registrada, gerar o código de vinculação de 8 dígitos
  if (!sock.authState.creds.registered) {
    let number = await question(
      chalk.cyan("📱 Digite seu número de WhatsApp com código do país (apenas números): ")
    );
    rl.close();
    number = number.replace(/[^0-9]/g, "");

    if (!number) {
      console.log(chalk.red("❌ Número inválido."));
      process.exit(1);
    }

    console.log(chalk.yellow("⌛ Solicitando código de vinculação..."));
    try {
      const code = await sock.requestPairingCode(number);
      console.log(chalk.bgGreen.black("✅ CÓDIGO DE VINCULAÇÃO:"), chalk.white(code));
    } catch (err) {
      console.error(chalk.red("❌ Erro ao gerar código de vinculação:"), err.message);
      process.exit(1);
    }
  }

  // 🔄 Monitorar o estado da conexão
  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === "close") {
      const reason = new Boom(lastDisconnect?.error)?.output?.statusCode;
      if (reason === DisconnectReason.loggedOut) {
        console.log(chalk.red("❌ Sessão encerrada. Apague a pasta 'session' e emparelhe novamente."));
      } else {
        console.log(chalk.yellow("⚠️ Conexão encerrada, reconectando..."));
        startProo();
      }
    } else if (connection === "open") {
      console.log(chalk.greenBright("✅ Conectado com sucesso"));
      exec("rm -rf tmp && mkdir tmp");
    }
  });

  // Salvar credenciais quando forem atualizadas
  sock.ev.on("creds.update", saveCreds);



    
               // 𝙲𝙾𝙽𝙴𝚇𝙰𝙾 
        // 𝙱𝙾𝙰𝚂-𝚅𝙸𝙽𝙳𝙰𝚂 𝙴 𝙳𝙴𝚂𝙿𝙴𝙳𝙸𝙳𝙰 
sock.ev.on("group-participants.update", async (anu) => {
// if(!welkom.includes(anu.id)) return
 try {
    const metadata = await sock.groupMetadata(anu.id);
    const participants = anu.participants;
    for (let num of participants) {
        if (!num) continue;

        if (anu.action == 'add') {
            const grup = metadata.subject;
            const mem = metadata.participants.length;
            const descr = metadata.desc;
            const sol = ``; //mensagem de boas-vindas personalizada

            await sock.sendMessage(anu.id, {
                image: { url: "https://i.ibb.co/HDf3hw9J/20250702-214923.jpg" },
                caption: sol,
                mentions: [num]
            });
        } else if (anu.action == 'promote') {
            const teks = `@${num.split('@')[0]} Agora é um administrador`;
            await sock.sendMessage(anu.id, { image: { url: "https://i.postimg.cc/0ygy14nq/20251017-152852.jpg" }, caption: teks, mentions: [num] });
        }
    }
 } catch(e) {
    console.log('Error: %s', color(e, "red"));
 }
})

//Boas-vindas e despedidas

sock.ev.on('creds.update', saveCreds)
sock.ev.on("messages.upsert",  () => { })

sock.ev.on('messages.upsert', async m => {
 try {
 const info = m.messages[0]
 if (!info.message) return 
 if (info.key && info.key.remoteJid == "status@broadcast") return
 const altpdf = Object.keys(info.message)
 const type = altpdf[0] == "senderKeyDistributionMessage" ? altpdf[1] == "messageContextInfo" ? altpdf[2] : altpdf[1] : altpdf[0]
const content = JSON.stringify(info.message)
const from = info.key.remoteJid
 var body = (type === 'conversation') ? info.message.conversation : (type == 'imageMessage') ? info.message.imageMessage.caption : (type == 'videoMessage') ? info.message.videoMessage.caption : (type == 'extendedTextMessage') ? info.message.extendedTextMessage.text : (type == 'buttonsResponseMessage') ? info.message.buttonsResponseMessage.selectedButtonId : (type == 'listResponseMessage') ? info.message.listResponseMessage.singleSelectReply.selectedRowId : (type == 'templateButtonReplyMessage') ? info.message.templateButtonReplyMessage.selectedId : ''

const budy = (type === 'conversation') ? info.message.conversation : (type === 'extendedTextMessage') ? info.message.extendedTextMessage.text : ''

var pes = (type === 'conversation' && info.message.conversation) ? info.message.conversation : (type == 'imageMessage') && info.message.imageMessage.caption ? info.message.imageMessage.caption : (type == 'videoMessage') && info.message.videoMessage.caption ? info.message.videoMessage.caption : (type == 'extendedTextMessage') && info.message.extendedTextMessage.text ? info.message.extendedTextMessage.text : ''

const numerodono = [
  `${owner}`
];


const verificarN = async(sla) => {
const [result] = await sock.onWhatsApp(sla)
if(result == undefined) {
enviar("Este usuário não existe no WhatsApp")
} else {
enviar(`${sla} Número existente no WhatsApp com id: ${result.jid}`)
}
}
    
// Constantes is
 const isGroup = info.key.remoteJid.endsWith('@g.us')
const sender = isGroup ? info.key.participant: from
const groupMetadata = isGroup ? await sock.groupMetadata(from) : ''
const groupName = isGroup ? groupMetadata.subject : ''
const groupDesc = isGroup ? groupMetadata.desc : ''
const groupMembers = isGroup ? groupMetadata.participants || [] : [];
const nome = info.pushName ? info.pushName : ''
const groupAdmins = groupMembers.filter(p => p.admin);
const Sadm = isGroup ? getGroupAdmins(groupAdmins) :''
const messagesC = pes.slice(0).trim().split(/ +/).shift().toLowerCase()
const args = body.trim().split(/ +/).slice(1)
const q = args.join(' ')
const text = args.join(' ')
const isCmd = body.startsWith(prefixo)
              
  // MULTIPREFIXO 
const removeAccents = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const prefixes = prefixo ? prefixo.map(prefix => prefix.toLowerCase()) : [];
const lowerBudy = budy.toLowerCase();
const hasPrefix = prefixes.some(prefix => lowerBudy.startsWith(prefix));
const commandArgs = hasPrefix ? lowerBudy.slice(prefixes.find(prefix => lowerBudy.startsWith(prefix)).length).trim().split(' ') : lowerBudy.trim().split(' ');
const comando = hasPrefix ? removeAccents(commandArgs[0]) : "";
  // MULTIPREFIXO
const mentions = (teks, memberr, id) => {
(id == null || id == undefined || id == false) ? sock.sendMessage(from, {text: teks.trim(), mentions: memberr}) : sock.sendMessage(from, {text: teks.trim(), mentions: memberr})}
const quoted = info.quoted ? info.quoted : info
const mime = (quoted.info || quoted).Mimetype || ""
const sleep = async (ms) => {return new Promise(resolve => setTimeout(resolve, ms))}
const pushname = info.pushName ? info.pushName : ''
const isBot = info.key.fromMe ? true : false
const senderNumber = sender.split("@")[0]
const BotNumber = sock.user.id.split(':')[0]+'@s.whatsapp.net'
const isOwner =  numerodono.includes(sender)


const isGroupAdmins = groupAdmins.some(admin => admin.id?.includes(sender));
const isBotGroupAdmins = esAdminFlexible(sock, groupAdmins.map(p => p.id));

function esAdminFlexible(sock, listaDeAdmins = []) {
  if (!sock?.authState?.creds?.me?.id) return false;

  const botId = sock.authState.creds.me.id;
  const botLid = sock.authState.creds.me.lid;

  const clean = (jid) => jid?.split(':')[0];

  const botIdBase = clean(botId);
  const botLidBase = clean(botLid);

  return listaDeAdmins.some(adminJid => {
    if (!adminJid) return false;
    const adminBase = clean(adminJid);
    return (
      adminJid === botId ||
      (botLid && adminJid === botLid) ||
      adminBase === botIdBase ||
      (botLidBase && adminBase === botLidBase)
    );
  });
}

const isUrl = (url) => { return url.match(new RegExp(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)/, 'gi')) }
const deviceType = info.key.id.length > 21 ? 'Android' : info.key.id.substring(0, 2) == '3A' ? 'IPhone' : 'WhatsApp web'
const options = { timeZone: 'America/Lima', hour12: false }
const data = new Date().toLocaleDateString('PE', { ...options, day: '2-digit', month: '2-digit', year: '2-digit' })
const hora = new Date().toLocaleTimeString('PE', options) 

           // Constantes if novas
  // const iswelkom = isGroup ? welkom.includes(from) : false
const isBanGp = isGroup ? bngp.includes(from) : false
const isAntipv = Antipv.includes('activo')
const isReg = checkOfReg(sender)
 const isAntiLink = isGroup ? antilink.includes(from) : false 
const coins = MoneyOfSender(sender)
 
 // 🟢 Sistema de ligar/desligar global do bot

const estadoPath = './settings/estadoBot.json'


if (!fs.existsSync(estadoPath)) {
  fs.writeFileSync(estadoPath, JSON.stringify({ activo: true }, null, 2))
}
let botActivo = JSON.parse(fs.readFileSync(estadoPath)).activo
function guardarEstadoBot(estado) {
  fs.writeFileSync(estadoPath, JSON.stringify({ activo: estado }, null, 2))
  botActivo = estado
}

//

//MODO ADMIN

const modoAdminPath = './settings/Grupo/Json/modo_admin.json';
const modoAdminList = fs.existsSync(modoAdminPath) ? JSON.parse(fs.readFileSync(modoAdminPath)) : [];
const isModoAdmin = isGroup ? modoAdminList.includes(from) : false;



 //Funções novas
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
} 
function DLT_FL(file) {
        try {
            fs.unlinkSync(file);
        } catch (error) {
            return;
        }
    }
    
 const enviar = (texto) => {
 sock.sendMessage(from,{ text : texto }, {quoted : info})
 }
 
 //patentes
const rangos = JSON.parse(fs.readFileSync('./settings/rangos.json'))
const YouN = levelOfsender(sender)
const Mlevel = rangos[YouN] || 'Sem patente'

 
 

 
 const Rrxp = Rxp(sender)
 const Crxp = xpOfsender(sender)
 var Mrxp ;
 if(Crxp <= Rrxp + 50){
 var Mrxp = '*▒▒▒▒▒▒▒▒▒▒ 0%*'
 }else if(Crxp <= Rrxp + 100){
 var Mrxp = '*█▒▒▒▒▒▒▒▒▒ 10%*'
 }else if(Crxp <= Rrxp + 200){
 var Mrxp = '*██▒▒▒▒▒▒▒▒ 20%*'
 }else if(Crxp <= Rrxp + 300){
 var Mrxp = '*███▒▒▒▒▒▒▒ 30%*'
 } else if(Crxp <= Rrxp + 400){
 var Mrxp = '*████▒▒▒▒▒▒ 40%*'
 }else if(Crxp <= Rrxp + 500){
 var Mrxp = '*█████▒▒▒▒▒ 50%*'
 }else if(Crxp <= Rrxp + 600){
 var Mrxp = '*██████▒▒▒▒ 60%*'
 }else if(Crxp <= Rrxp + 700){
 var Mrxp = '*███████▒▒▒ 70%*'
 }else if(Crxp <= Rrxp + 800){
 var Mrxp = '*████████▒▒ 80%*'
 }else if(Crxp <= Rrxp + 999){
 var Mrxp = '*█████████▒ 90%*'
 } else if(Crxp >= Rrxp + 1000){
 var Mrxp = '*██████████ 100%*'
 }
 
             // 𝙽íveis
 // Constantes if
 const isImage = type == "imageMessage"
const isVideo = type == "videoMessage"
const isAudio = type == "audioMessage"
const isSticker = type == "stickerMessage"
const isContact = type == "contactMessage"
const isLocation = type == "locationMessage"
const isProduct = type == "productMessage"
const isMedia = (type === "imageMessage" || type === "videoMessage" || type === "audioMessage") 
typeMessage = body.substr(0, 50).replace(/\n/g, "")
if (isImage) typeMessage = "Image"
else if (isVideo) typeMessage = "Video"
else if (isAudio) typeMessage = "Audio"
else if (isSticker) typeMessage = "Sticker"
else if (isContact) typeMessage = "Contact"
else if (isLocation) typeMessage = "Location"
else if (isProduct) typeMessage = "Product"
const isQuotedMsg = type === "extendedTextMessage" && content.includes("textMessage")
const isQuotedImage = type === "extendedTextMessage" && content.includes("imageMessage")
const isQuotedVideo = type === "extendedTextMessage" && content.includes("videoMessage")
const isQuotedDocument = type === "extendedTextMessage" && content.includes("documentMessage")
const isQuotedAudio = type === "extendedTextMessage" && content.includes("audioMessage")
const isQuotedSticker = type === "extendedTextMessage" && content.includes("stickerMessage")
const isQuotedContact = type === "extendedTextMessage" && content.includes("contactMessage")
const isQuotedLocation = type === "extendedTextMessage" && content.includes("locationMessage")
const isQuotedProduct = type === "extendedTextMessage" && content.includes("productMessage")


const getFileBuffer = async (mediakey, MediaType) => {
const stream = await downloadContentFromMessage(mediakey, MediaType)
let buffer = Buffer.from([])
for await(const chunk of stream) {
buffer = Buffer.concat([buffer, chunk]) }
return buffer}



//função para mencionar 

const obtenerMencionado = (info) => {
    const context = info.message?.extendedTextMessage?.contextInfo
        || info.message?.contextInfo
        || null;

    if (context?.mentionedJid && context.mentionedJid.length > 0) {
        return context.mentionedJid[0];
    }

    if (context?.participant) {
        return context.participant;
    }

    return null;
};

     //  Tempo
const runtime = function(seconds) {
    seconds = Number(seconds);
    const days = Math.floor(seconds / (3600 * 24));
    const hours = Math.floor((seconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = Math.floor(seconds % 60); // Utilizando Math.floor() para asegurar que los segundos sean enteros
    const parts = [];    
    if (days > 0) {
        parts.push(days + (days === 1 ? " DIA" : " DIAS"));
    }
    if (hours > 0) {
        parts.push(hours + (hours === 1 ? " HORA" : " HORAS"));
    }
    if (minutes > 0) {
        parts.push(minutes + (minutes === 1 ? " MINUTO" : " MINUTOS"));
    }
   if (remainingSeconds > 0) {
    parts.push(remainingSeconds + (remainingSeconds === 1 ? " SEGUNDO" : " SEGUNDOS"));
    }    
    return parts.join(', ');
}

  // Resposta
     const respuesta = {
  admin: "Comando apenas para administradores",
  botadmin: "O Bot precisa ser um administrador",
  grupos: "Comando apenas para grupos",
  vacio: "",
  miowner: "Comando para uso exclusivo do criador",

  registro: `Primeiro se registre usando o comando ${prefixo[0]}reg <nome>`,

  yaregistro: `Você já está registrado`,

  coins: `Moedas insuficientes @${sender.split('@')[0]}`
}

 
   // Verificados
 const SvnC = {key : {participant : '0@s.whatsapp.net'},message : {contactMessage : {displayName : `${pushname}`}}};
 
  // Funções para criar códigos de 6 Dígitos
  
  function generarCodigo() {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let codigo = '';
    for (let i = 0; i < 6; i++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        codigo += caracteres.charAt(indice);
    }
    return codigo;
}


 // MENSAGENS NO CONSOLE
 
// comando pv
if (!isGroup && isCmd) console.log( '\n  ╔─━━━━ ', color(' 𝗖𝗠𝗗 「 𝗨𝗦𝗨𝗔́𝗥𝗜𝗢 」','blue'), '━━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOME :','lime'),color(pushname,'cyan'),'\n',
color(' COMANDO :','lime'),color(comando,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DADOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━ '),color ('𝗘𝗹𝗶𝘀𝘃𝗮𝗻 | 𝗥𝘆𝘂𝗸','red'), '━━━━━─╝')

//pv
if (!isCmd && !isGroup) console.log( '\n  ╔─━━━━━', color(' 𝗖𝗛𝗔𝗧 「 𝗕𝗢𝗧 」','blue'), '━━━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOME :','lime'),color(pushname,'cyan'),'\n',
color(' MENSAGEM :','lime'),color(budy,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DADOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━━━ '),color ('【✔】 ','red'), '━━━━━━━━━─╝')

//comando grupo
if (isCmd && isGroup) console.log( '\n  ╔─━━━ ', color('  𝗖𝗠𝗗「 𝗨𝗦𝗨𝗔́𝗥𝗜𝗢 」','blue'), '━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOME :','lime'),color(pushname,'cyan'),'\n',
color(' COMANDO :','lime'),color(comando,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DADOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━ '),color ('𝗘𝗹𝗶𝘀𝘃𝗮𝗻 | 𝗥𝘆𝘂𝗸','red'), '━━━━━─╝')

//mensaje grupo
if (!isCmd && isGroup) console.log( '\n  ╔─━━━━━', color(' 𝗖𝗛𝗔𝗧「 𝗕𝗢𝗧 」','blue'), '━━━━━─╗','\n',
color(' GRUPO :','lime'),color(groupName,'cyan'),'\n',
color(' NOME :','lime'),color(pushname,'cyan'),'\n',
color(' MENSAGEM :','lime'),color(budy,'cyan'),'\n',
color(' HORA :','lime'),color(hora,'cyan'),'\n',
color(' DADOS :','lime'),color(data,'cyan'),'\n',color(' ╚─━━━━━━━━━ '),color ('【✔】 ','red'), '━━━━━━━━━─╝')
   
  
   expiredClaim();
 expiredMinar()
expiredAttp()
expiredEmoji()
expiredEve()
expiredDayli()
expiredPescar()
expiredRuleta()
//ban grupo
if(isBanGp) {
return
}
      // antiprivado
if(isAntipv && !isGroup && !isOwner){
sock.updateBlockStatus(sender, 'block')
}

// INÍCIO DOS COMANDOS
//só funciona se o bot estiver ativado
// Se o grupo estiver em modo admin e o usuário não for admin nem dono, seu acesso é bloqueado
if (isModoAdmin && !isGroupAdmins && !isOwner) return;
if (!botActivo && !isOwner) return

switch(comando) {

//Comandos dono


  

  
  
  case 'menu':
case 'help': {
    if (!isGroup) return;
    if (!isReg) return enviar(respuesta.registro);

    const Mnu = Menu(timeFt, Bot, sender, groupName, groupMembers);

    await sock.sendMessage(from, {
        text: Mnu,
        mentions: [sender]
    }, { quoted: info });
}
break;

case 'boton': 
case 'botonon':
case 'encenderbot':
  if (!isOwner) return enviar(respuesta.miowner)
  if (botActivo) return enviar('O bot já está ligado')
  guardarEstadoBot(true)
  enviar('O bot foi *ATIVADO*')
break

case 'botoff':
case 'apagabot':
case 'offbot':
  if (!isOwner) return enviar(respuesta.miowner)
  if (!botActivo) return enviar('O bot já estava desligado')
  guardarEstadoBot(false)
  enviar('O bot foi *DESATIVADO*')
break


case 'antiprivado':
case 'antipv':{
if(!isOwner) return enviar(respuesta.miowner)
if(args[0]=== 'on' ){
if(isAntipv) return enviar('O anti-privado já está ativo')
Antipv.push('activo')
fs.writeFileSync('./settings/Json/chat.json' , JSON.stringify(Antipv))
enviar('Anti-privado ativado com sucesso')
} else if(args[0] === 'off'){
if(!isAntipv) return enviar('O anti-privado já estava desativado')
Antipv.splice('desactivo')
fs.writeFileSync('./settings/Json/chat.json' , JSON.stringify(Antipv))
enviar('Anti-privado desativado com sucesso')
} else {
enviar('on para ativar e off para desativar')
}
}
break 



case 'rvisu': case 'revelarvisu': case 'open':
    if(!isOwner) return enviar(respuesta.miowner)
    enviar('🥱')
    try{    
        if(JSON.stringify(info).includes("videoMessage")) {
            var vio = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
            var viewImage = vio?.imageMessage || info.message?.imageMessage || vio?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || vio?.viewOnceMessage?.message?.imageMessage
            var viewVideo = vio?.videoMessage || info.message?.videoMessage || vio?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || vio?.viewOnceMessage?.message?.videoMessage
            viewVideo.viewOnce = false
            viewVideo.video = {url: viewVideo.url}
            viewVideo.caption += "Vídeo *revelado*"
            sock.sendMessage(from, viewVideo)
        } else {
            var vio = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
            var viewImage = vio?.imageMessage || info.message?.imageMessage || vio?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || vio?.viewOnceMessage?.message?.imageMessage
            var viewVideo = vio?.videoMessage || info.message?.videoMessage || vio?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || vio?.viewOnceMessage?.message?.videoMessage
            viewImage.viewOnce = false
            viewImage.image = {url: `${viewImage.url}`}
            viewImage.caption += "😼"
            sock.sendMessage(from, viewImage)
        }
    } catch(e){
        console.log(e)
        enviar(e)
    }
    break
    
case 'reiniciar': {
    console.log("=== DEBUG REINICIAR ===");
    console.log("Número que ejecuta el comando:", sender);
    console.log("Número(s) configurados como owner:", global.owner || owner || "No definido");
    console.log("¿Es owner?:", isOwner);

    if (!isOwner) return enviar(respuesta.miowner);

    enviar('Reiniciando...');
    setTimeout(async () => {
        console.log("Reiniciando o bot...");
        process.exit(0);
    }, 1000);
}
break;


//informação 

case 'infobot': case 'ping': {
if (!isGroup) return
let timestamp = speed()
let latensi = speed() - timestamp
uptime = process.uptime()
botinfo = `⏰  Hora  »  ${time}
📅  Data »  ${data}
⚡  Velocidade »  ${latensi.toFixed(4)} seg
📲  Dispositivo »  ${deviceType}
⏳  Online »  ${runtime(uptime)}
💾  Memória »  ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)}MB / ${Math.round(require('os').totalmem / 1024 / 1024)}MB
👤  User »  ${pushname}`
sock.sendMessage(from, { text: botinfo }, { quoted: info })
}
break 

/*case 'botcompleto':
case 'bot':
enviar(`💫 𝙑𝙤𝙘𝙚̂ 𝙦𝙪𝙚𝙧 𝙪𝙢 𝙗𝙤𝙩 𝙘𝙤𝙢𝙥𝙡𝙚𝙩𝙤 𝙘𝙤𝙢 𝙨𝙪𝙥𝙚𝙧 𝙁𝙪𝙣𝙘̧𝙤̃𝙚𝙨? 🤖

*[💡]  ᴏɴʟɪɴᴇ 24/7*
*[💡]  sᴜᴘᴏʀᴛᴇ 100% ᴅɪsᴘᴏɴɪ́ᴠᴇʟ*
*[💡]  ᴏʀɢᴀɴɪᴢᴇ sᴇᴜ ɢʀᴜᴘᴏ*
*[💡]  ᴀᴅᴍɪɴɪsᴛʀᴇ sᴇᴜ ɢʀᴜᴘᴏ*
*[💡]  ᴘʀᴏᴛᴇᴊᴀ sᴇᴜ ɢʀᴜᴘᴏ*
*[💡]  ᴛᴏʀɴᴇ sᴇᴜ ɢʀᴜᴘᴏ ᴍᴀɪs ᴀᴛɪᴠᴏ*

  𝙋𝙍𝙀𝘾̧𝙊𝙎 𝙋𝘼𝙍𝘼 𝙊 𝘼𝙇𝙐𝙂𝙐𝙀𝙇 𝘿𝙊 𝘽𝙊𝙏

*┠💵⃟ꦿ〢* ᴘʟᴀɴᴏ ǫᴜɪɴᴢᴇɴᴀʟ (15 dias): USD$ 1,50
    
*┠💵⃟ꦿ〢* ᴘʟᴀɴᴏ ᴍᴇɴsᴀʟ (30 dias): USD$ 2,90 ⭐(ᴍᴀs ᴘᴏᴘᴜʟᴀʀ)

*┠💵⃟ꦿ〢* ᴘʟᴀɴᴏ sᴇᴍᴇsᴛʀᴀʟ (180 dias): USD$ 13,90

*┠💵⃟ꦿ〢* ᴘʟᴀɴᴏ ᴀɴᴜᴀʟ (360 dias): USD$ 28,90

*┠💵⃟ꦿ〢* ʙᴏᴛ ᴘᴇʀsᴏɴᴀʟɪᴢᴀᴅᴏ (30 dias): USD$ 5,90 ⭐(ᴘᴏᴘᴜʟᴀʀ)


╚═════❖•ೋ° 🌟 °ೋ•❖═════╝

*__________🔒 𝙋𝙍𝙊𝙏𝙀𝘾̧𝙊̃𝙀𝙎 🔒__________*

*[🔐] ANTI-LINK*
*[🔐] ANTI-FAKE*
*[🔐] ANTI-CONTATO*
*[🔐] ANTI-LOCALIZAÇÃO*
*[🔐] ANTI-DOCUMENTO*
*[🔐] ANTI-VIDEO*
*[🔐] ANTI-IMAGEM*
*[🔐] ANTI-AUDIO*
*[🔐] ANTI-VIEWONCE*

*_________🔧 𝙍𝙀𝘾𝙐𝙍𝙎𝙊𝙎 🔧__________*
*[🛠️] ᴄʀᴇᴀʀ sᴛɪᴄᴋᴇʀs*
*[🛠️] ʙᴀɪxᴀʀ ᴍᴜ́sɪᴄᴀs*
*[🛠️] ʙᴀɪxᴀʀ ᴠɪ́ᴅᴇᴏs*
*[🛠️] ᴀʙʀɪʀ ᴇ ғᴇᴄʜᴀʀ ɢʀᴜᴘᴏ ᴄᴏᴍ ᴛᴇᴍᴘᴏ*
*[🛠️] ʙᴀɴ ʏ ᴋɪᴄᴋ*
*[🛠️] ᴊᴏɢᴏs*
*[🛠️] ᴄᴏᴍᴀɴᴅᴏs +🔞*


*_________👑 𝘾𝙊𝙉𝙏𝙍𝘼𝙏𝙀 👑__________*
[🔥] *Você pode contratar o bot diretamente do nosso site oficial*👇
[💬] https://naufrabot.com/`);
break

case 'grupos':
case 'grupo':
enviar(`🧩 𝙂𝙍𝙐𝙋𝙊 𝙊𝙁𝙄𝘾𝙄𝘼𝙇 𝙋𝘼𝙍𝘼 𝙐𝙎𝘼𝙍 𝙐𝙈 𝘽𝙊𝙏 𝘼𝙏𝙄𝙑𝙊 24/7 👇

➫https://chat.whatsapp.com/Jd7WKQBsAhkCG4k1SPxK7r?mode=ac_t`);
break

case 'serdueño':
case 'sercreador':
case 'owner':
case 'serowner':
enviar(`*🧩 Veja o vídeo a seguir onde ensino como se tornar dono do bot e usar os comandos de dono 👇*

➫https://youtu.be/LugjBfJEoiQ?si=Z-qaGhjNdC-p3fGS`);
break

case 'canal':
case 'canales':
enviar(`𝘾𝙖𝙣𝙖𝙞𝙨 𝙤𝙛𝙞𝙘𝙞𝙖𝙞𝙨 𝙥𝙖𝙧𝙖 𝙧𝙚𝙘𝙚𝙗𝙚𝙧:
🌐𝙉𝙤𝙫𝙞𝙙𝙖𝙙𝙚𝙨 
🌐𝙎𝙤𝙧𝙩𝙚𝙤𝙨
🌐𝙄𝙣𝙛𝙤𝙧𝙢𝙖𝙘̧𝙖̃𝙤 
🌐𝘼𝙩𝙪𝙖𝙡𝙞𝙯𝙖𝙘̧𝙤̃𝙚𝙨 𝙨𝙤𝙗𝙧𝙚 𝙤 𝙗𝙤𝙩

*➫ YouTube* 
https://youtube.com/@naufrazapp_bots?si=Ie89Ben9B1Mn-jOU

*➫ Site*
https://naufrabot.com/

*➫ Instagram*
https://www.instagram.com/naufrabot_official?igsh=cXFwemd0b213dWl1

*➫ Tik tok*
https://www.tiktok.com/@naufra.zapp?_t=8lMjEw7d9SX&_r=1

*➫ WhatsApp*
https://whatsapp.com/channel/0029Vaz3WoQ6RGJPJQcMXQ14
`)
break




case 'serbot':
    try {
        const moneybot = `𝗣𝗲𝗻𝘀𝗼𝘂 𝗾𝘂𝗲 𝗲𝘂 𝗴𝗲𝗿𝗮𝗿𝗶𝗮 𝗼 𝗖𝗼́𝗱𝗶𝗴𝗼 𝗤𝗥, 𝗩𝗲𝗿𝗱𝗮𝗱𝗲? 😂

𝗜𝗻𝗳𝗲𝗹𝗶𝘇𝗺𝗲𝗻𝘁𝗲, *𝗻𝗲𝘀𝘁𝗲 𝗯𝗼𝘁 𝘃𝗼𝗰𝗲̂ 𝗻𝗮̃𝗼 𝗽𝗼𝗱𝗲 𝘀𝗲𝗿 𝘀𝘂𝗯 𝗯𝗼𝘁* 𝗽𝗼𝗿𝗾𝘂𝗲 𝗶𝘀𝘀𝗼 𝗰𝗼𝗺𝗽𝗿𝗼𝗺𝗲𝘁𝗲 𝗼𝘀 𝗿𝗲𝗰𝘂𝗿𝘀𝗼𝘀 𝗱𝗼 𝘀𝗲𝗿𝘃𝗶𝗱𝗼𝗿 𝗲 𝗼 𝘁𝗼𝗿𝗻𝗮 𝗺𝗮𝗶𝘀 𝗹𝗲𝗻𝘁𝗼.  
𝗦𝗲 𝘃𝗼𝗰𝗲̂ 𝗿𝗲𝗮𝗹𝗺𝗲𝗻𝘁𝗲 𝗾𝘂𝗲𝗿 𝘀𝗲𝗿 𝘀𝘂𝗯 𝗯𝗼𝘁, 𝗽𝗼𝗱𝗲 𝗼𝗯𝘁𝗲𝗿 𝗺𝗮𝗶𝘀 𝗶𝗻𝗳𝗼𝗿𝗺𝗮𝗰̧𝗼̃𝗲𝘀 𝗲𝗺 𝗻𝗼𝘀𝘀𝗮 𝗽𝗮́𝗴𝗶𝗻𝗮 𝘄𝗲𝗯:  
🔗 https://naufrabot.com/subbots/`;

        // Enviar el mensaje final
        await enviar(moneybot);

    } catch (e) {
        console.error(e);
        enviar("Erro ao processar o comando.");
    }
break;


//AJUSTES DO GRUPO

case 'welcome' : 
case 'bienvenida' :
if (!isGroup) return 
if(args.length<1) return enviar('「 𝟏 𝐏𝐚𝐫𝐚 𝐀𝐭𝐢𝐯𝐚𝐫 𝐞 𝟎 𝐏𝐚𝐫𝐚 𝐃𝐞𝐬𝐚𝐭𝐢𝐯𝐚𝐫 」 ')
if(!isGroupAdmins) return enviar(respuesta.admin)
if(!isBotGroupAdmins) return enviar('O bot precisa ser administrador') 
if(Number(args[0])=== 1) {
if(iswelkom) return enviar('「 ✅ 𝐀 𝐁𝐨𝐚𝐬-𝐯𝐢𝐧𝐝𝐚𝐬 𝐉𝐚́ 𝐄𝐬𝐭𝐚́ 𝐀𝐭𝐢𝐯𝐚𝐝𝐚 𝐍𝐨 𝐆𝐫𝐮𝐩𝐨 」 ')
welkom.push(from)
fs.writeFileSync('./settings/Grupo/Json/welkom.json',JSON.stringify(welkom))
enviar('「 ✅ 𝐀𝐭𝐢𝐯𝐚𝐝𝐨 𝐂𝐨𝐦 𝐒𝐮𝐜𝐞𝐬𝐬𝐨 」')
} else if (Number(args[0])=== 0 ) {
if (!iswelkom) return enviar('「 ❌ 𝐀 𝐛𝐨𝐚𝐬-𝐯𝐢𝐧𝐝𝐚𝐬 𝐧𝐚̃𝐨 𝐞𝐬𝐭𝐚́ 𝐚𝐭𝐢𝐯𝐚𝐝𝐚」')
welkom.splice(from,1)
fs.writeFileSync('./settings/Grupo/Json/welkom.json',JSON.stringify(welkom))
enviar('❌ 𝐃𝐞𝐬𝐚𝐭𝐢𝐯𝐚𝐝𝐨 𝐜𝐨𝐦 𝐬𝐮𝐜𝐞𝐬𝐬𝐨 ')
} else {
enviar('「 𝟏 𝐏𝐚𝐫𝐚 𝐀𝐭𝐢𝐯𝐚𝐫 𝐞 𝟎 𝐏𝐚𝐫𝐚 𝐃𝐞𝐬𝐚𝐭𝐢𝐯𝐚𝐫 」')
}
break
*/

case 'bangp':{
  if (!isGroup) return  
  if(!isOwner) return enviar(respuesta.miowner)
  if(!isBanGp) { // antes estava ao contrário
    const JsonGp = './settings/Grupo/Json/grupo.json';
    bngp.push(from)
    fs.writeFileSync(JsonGp, JSON.stringify(bngp));
    enviar('GRUPO BANIDO COM SUCESSO')
  } else {
    enviar('O GRUPO JÁ ESTÁ BANIDO')
  }
}
break

case 'unbangp':{
  if (!isGroup) return  
  if(!isOwner) return enviar(respuesta.miowner)
  if(isBanGp) { // antes também estava ao contrário
    const JsonGp = './settings/Grupo/Json/grupo.json';
    bngp = bngp.filter(g => g !== from)
    fs.writeFileSync(JsonGp, JSON.stringify(bngp));
    enviar('GRUPO DESBANIDO COM SUCESSO')
  } else {
    enviar('O GRUPO JÁ ESTÁ DESBANIDO')
  }
}
break



case 'todos':
  if(!isReg) return enviar(respuesta.registro)
if(!isGroup) return enviar('Pq vc quer usar esse comando no pv?')
if(!isGroupAdmins) return enviar(respuesta.admin) 
members_id = []
teks = (args.length > 1) ? body.slice(8).trim(): ''
teks += `Total : ${groupMembers.length}\n`
nu = 0
for (let mem of groupMembers) {
nu += 1
teks += ` ➫[${nu.toString()}] @${mem.id.split('@')[0]}\n`
members_id.push(mem.id)
}
mentions(`
➫ ${teks}
`, members_id, true)
break


case 'everyone':
  {
if(!isGroup) return enviar('É sério invocar em um chat, seu tio te pegou né')
if(!isGroupAdmins) return enviar(respuesta.admin) 
men = []
num = 0
teks = `👉 ❝ ${q} ❞ 👈 
\n`
for(let m of groupMembers){
num +=1 
teks += `• [${num.toString()}] @${m.id.split('@')[0]}\n`
men.push(m.id)
}
mentions(teks,men,true)
}
break 


case 'modoadmin': {
  if (!isGroup) return enviar("Este comando só pode ser usado em grupos");
  if (!isGroupAdmins) return enviar("Apenas os administradores podem alterar este modo");
  
  const JsonModoAdmin = './settings/Grupo/Json/modo_admin.json';
  let modoAdmin = JSON.parse(fs.readFileSync(JsonModoAdmin));

  const estado = args[0]; // pode ser "1" ou "0"

  if (!estado) return enviar("*modoadmin 1* → Ativar modo admin\n*modoadmin 0* → Desativar modo admin");

  if (estado === "1") {
    if (!modoAdmin.includes(from)) {
      modoAdmin.push(from);
      fs.writeFileSync(JsonModoAdmin, JSON.stringify(modoAdmin, null, 2));
      enviar("*Modo admin ativado* — Agora apenas os administradores podem usar o bot neste grupo");
    } else {
      enviar("O modo admin já estava ativado neste grupo");
    }
  } 
  
  else if (estado === "0") {
    if (modoAdmin.includes(from)) {
      modoAdmin = modoAdmin.filter(g => g !== from);
      fs.writeFileSync(JsonModoAdmin, JSON.stringify(modoAdmin, null, 2));
      enviar("*Modo admin desativado* — Todos os membros podem usar o bot novamente");
    } else {
      enviar("O modo admin já estava desativado neste grupo");
    }
  } 
  
  else {
    enviar("Você só pode usar *1* para ativar ou *0* para desativar");
  }
}
break;



case 'hidetag' :
case 'notify' :
  if(!isReg) return enviar(respuesta.registro)
  if(!isGroupAdmins) return enviar(respuesta.admin)
if(!q) return enviar('Digite um texto')
if(!isGroup) return enviartexto ('Este comando só pode ser usado em grupos')
if(!isGroupAdmins) return enviartexto ("O bot precisa ser administrador")
			var group = await sock.groupMetadata(from)
			var member = group['participants']
			var mem = []
			member.map(async adm => {
			mem.push(adm.id.replace('c.us', 's.whatsapp.net'))
			})
			var optionshidetag = {
			text : q,
			contextInfo: { mentionedJid: mem },
			quoted: m
			}
			sock.sendMessage(from, optionshidetag)
			break


case 'kick' :
case 'ban' :
case 'largate' :{
if (!isGroup) return  
if(!isGroupAdmins) return enviar(respuesta.admin)
if(!isBotGroupAdmins) return enviar (respuesta.botadmin)
let mentioned = obtenerMencionado(info);

    if (!mentioned) return enviar("Você deve mencionar alguém para usar este comando");

if(mentioned === BotNumber || mentioned === owner) return enviar('Não')
await sock.groupParticipantsUpdate(from, [mentioned] , 'remove')
enviar('Ação realizada com sucesso')
}
break 
     



// ⚙️ Comando para ativar/desativar antilink
/*
case 'antilink':
  if (!isGroupAdmins) return enviar(respuesta.admin)
  if (!isBotGroupAdmins) return enviar(respuesta.botadmin)
  if (args.length < 1) return enviar(`𝐃𝐈𝐆𝐈𝐓𝐄 𝟏 𝐏𝐀𝐑𝐀 𝐀𝐓𝐈𝐕𝐀𝐑 𝐄 𝟎 𝐏𝐀𝐑𝐀 𝐃𝐄𝐒𝐀𝐓𝐈𝐕𝐀𝐑`)

  if (Number(args[0]) === 1) {
    if (isAntiLink) return enviar('✅ O antilink já está ativado neste grupo')
    antilink.push(from)
    fs.writeFileSync('./settings/Grupo/Json/antilink.json', JSON.stringify(antilink, null, 2))
    enviar('✅ ● ️𝐀𝐍𝐓𝐈𝐋𝐈𝐍𝐊 𝐀𝐓𝐈𝐕𝐀𝐃𝐎 ● ️')
  } 
  else if (Number(args[0]) === 0) {
    if (!isAntiLink) return enviar('❌ O antilink já está desativado neste grupo')
    const index = antilink.indexOf(from)
    antilink.splice(index, 1)
    fs.writeFileSync('./settings/Grupo/Json/antilink.json', JSON.stringify(antilink, null, 2))
    enviar('❌ ● ️𝐀𝐍𝐓𝐈𝐋𝐈𝐍𝐊 𝐃𝐄𝐒𝐀𝐓𝐈𝐕𝐀𝐃𝐎 ● ️')
  } 
  else {
    enviar(`𝐃𝐈𝐆𝐈𝐓𝐄 𝟏 𝐏𝐀𝐑𝐀 𝐀𝐓𝐈𝐕𝐀𝐑 𝐄 𝟎 𝐏𝐀𝐑𝐀 𝐃𝐄𝐒𝐀𝐓𝐈𝐕𝐀𝐑`)
  }
break;

*/



// FIGURINHAS 
case 's':
case 'sticker':
  if(!isReg) return enviar(respuesta.registro)
  if(coins < 1) return enviar(respuesta.coins)
var RSM = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
var boij2 = RSM?.imageMessage || info.message?.imageMessage || RSM?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessageV2?.message?.imageMessage || info.message?.viewOnceMessage?.message?.imageMessage || RSM?.viewOnceMessage?.message?.imageMessage
var boij = RSM?.videoMessage || info.message?.videoMessage || RSM?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessageV2?.message?.videoMessage || info.message?.viewOnceMessage?.message?.videoMessage || RSM?.viewOnceMessage?.message?.videoMessage
if(boij2){
var pack = `ㅤ`
var author2 = ` ㅤ`
owgi = await getFileBuffer(boij2, 'image')
let encmediaa = await sendImageAsSticker2(sock, from, owgi, info, { packname:pack, author:author2})
await DLT_FL(encmediaa)
await addXp(sender,1)
await delkoin(sender,1)
} else if(boij && boij.seconds < 11){
var pack = `ㅤ`
var author2 = ` ㅤ`
owgi = await getFileBuffer(boij, 'video')
let encmedia = await sendVideoAsSticker2(sock, from, owgi, info, { packname:pack, author:author2})
await DLT_FL(encmedia)
await addXp(sender,1)
await delkoin(sender,1)
} else {
return enviar(`Marque uma imagem ou um vídeo de no máximo de 10 segundos`)
}
break

///Precisa de chave API//
case 'attp': 
case 'attp2': 
case 'attp3': 
try {
    if (!q.trim()) return enviar(`Escreva o texto que você quiser`);

    var Fontes = commandArgs === "attp2" ? "Roboto" : "Noto Emoji, Noto Sans Mono";

    // Baixar a figurinha como buffer
    let axios = require("axios");
    let res = await axios.get(`https://api.bronxyshost.com.br/api-bronxys/attp_edit?texto=${encodeURIComponent(q)}&fonte=${Fontes}&apikey=${API_KEY_NAUFRA}`, {
        responseType: 'arraybuffer'
    });

    // Enviar a figurinha a partir do buffer
    await sock.sendMessage(from, { sticker: res.data }, { quoted: info });

} catch (e) {
    console.error(e);
    return enviar("Error..");
}
break;



                
 /*               
                case 'emojimix': {
    if (!isReg) return enviar(respuesta.registro);
    if (coins < 1) return enviar(respuesta.coins);

    if (!q) return enviar(`
🔁𝑪𝒐𝒎𝒃𝒊𝒏𝒆 𝒆𝒎𝒐𝒋𝒊𝒔 𝒆 𝒅𝒆𝒔𝒄𝒖𝒃𝒓𝒂 𝒏𝒐𝒗𝒂𝒔 𝒄𝒓𝒊𝒂𝒄̧𝒐̃𝒆𝒔‼️
☑️𝑬𝒔𝒄𝒓𝒆𝒗𝒂 𝒐 𝒄𝒐𝒎𝒂𝒏𝒅𝒐 𝒂𝒔𝒔𝒊𝒎:
👉 *!emojimix 😊+😂*`);

    enviar('`🔁 𝑴𝒆𝒛𝒄𝒍𝒂𝒏𝒅𝒐...`');

    try {
        let [emoji1, emoji2] = q.split`+`;
        var em = await fetchJson(`https://tenor.googleapis.com/v2/featured?key=AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ&
            contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=${encodeURIComponent(emoji1)}_${encodeURIComponent(emoji2)}`);
        
        for (let res of em.results) {
            let templateMessage = {
                image: { url: `${res.url}`, quoted: info }
            };
            sock.sendMessage(from, templateMessage, { quoted: info });

            // Reduzir 1 moeda e adicionar 1 de experiência
            await delkoin(sender, 1);
            await addXp(sender, 1);
        }
        
    } catch (err) {
        enviar('❌ Ocorreu um erro, tente com outros emojis.');
        console.log(err);
    }
}
break;
*/

///////////////////FERRAMENTAS///////////

case 'amp3':
case 'tomp3':
  if(!isReg) return enviar(respuesta.registro)
if(!isQuotedVideo) return enviar (`Marque um vídeo `)
tomp = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage , 'video')
	sock.sendMessage(from,{audio :  tomp, mimetype: 'audio/mpeg'},{ quoted: info })		
		await addXp(sender,6)
		await delkoin(sender,3)
				break 
				
		
  case 'toimg':
  if(!isReg) return enviar(respuesta.registro)
if(!isQuotedSticker) return enviar('Marque uma figurinha')
try {
buff = await getFileBuffer(info.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage, 'sticker')
sock.sendMessage(from, {image: buff , caption : ` [❗] *${pushname}*, Aqui está seu pedido `},{quoted : info }).catch(e => {
console.log(e);
enviar('Não foi possível converter, verifique se é uma imagem e não um gif')
})
await addXp(sender,3)
await delkoin(sender,2)
} catch {
enviar('ocorreu um erro')
}
break

/*
case 'calcular':
  case 'cal' :
          if (!isReg) return enviar(respuesta.registro)
          if(args.length == 0) return enviar( ` ┣「 𝗢𝗣𝗘𝗥𝗔𝗖̧𝗢̃𝗘𝗦 」┫\n╭──────────────────\n│➫┇+ 𝐒𝐨𝐦𝐚\n│➫┇- 𝐒𝐮𝐛𝐭𝐫𝐚𝐜̧𝐚̃𝐨\n│➫┇/ 𝐃𝐢𝐯𝐢𝐬𝐚̃𝐨\n│➫┇* 𝐌𝐮𝐥𝐭𝐢𝐩𝐥𝐢𝐜𝐚𝐜̧𝐚̃𝐨\n│➫ 𝐄𝐱𝐞𝐦𝐩𝐥𝐨 : 𝐂𝐚𝐥 𝟒+𝟒\n╰──────────────────`)
            const resultzx = eval(q)
            await sleep(1000)
            enviar(`\n╭──────────────────\n││「 𝗥𝗘𝗦𝗨𝗟𝗧𝗔𝗗𝗢𝗦 」│\n│➫┇${q} = *${resultzx}*\n╰──────────────────`)
            break
            
//Precisa de chave API ////
case 'nik': case 'nic':
case 'generarnick': case 'nick':

try {
if(!q.trim()) return enviar(`Escreva seu nome para enviar com letras especiais, Exemplo: !nick NaufraBot`);
ABC = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/gerar_nick?nick=${encodeURI(q)}&apikey=${API_KEY_NAUFRA}`)
AB = `*🗒️Lista baseada em seu nome,* Escolha a melhor fonte que deseja utilizar:\n\n`;
for ( i of ABC) {
AB += `${i}\n\n`;
}
enviar(AB);
} catch (e) {
return enviar("Error..");
}
break;

*/
//precisa de api
case 'ia': case 'openai': case 'gpt': case 'chatgpt':
try {
  if (!q || !q.trim()) return enviar(`Escreva sua pergunta`);
const completion = await openai.chat.completions.create({
    messages: [{ role: "system", content: q }],
    model: "deepseek-chat",
  });
  enviar(completion);
} catch (err) { 
  console.error(err);
  enviar("Erro");
}
break;

//Economia níveis e experiência 

case 'perfil' : case 'cartera' :
case 'nivel' : case 'minivel' :{
if(!isReg) return enviar(respuesta.registro)
var saldo = MoneyOfSender(sender)
const Xp = xpOfsender(sender)
const Mnv = levelOfsender(sender)
const Rxxp = Rxp(sender)
const myrep2 = repUser(sender)
const Xpnull = Rxxp - 1000
if(Xp === null) return addXp(sender,Xpnull)
const Mp = `
🏷️  Nome      »  @${sender ? sender.split('@')[0] : ''}
⚔️  Patente       »  ${Mlevel}
👑  Reputação  »  ${myrep2}
💰  Dinheiro     »  ${saldo} Kwanzas
📈  Nível       »  ${Mnv} ➜ ${Mnv + 1}
📚  XP         »  ${Xp} / ${Rxxp + 1000}

Progresso:
▰▰ ${Mrxp} ▰▰
`
   sock.sendMessage(from,{text : Mp, mentions : [sender]},{quoted : info})        
  
}
break 

//comando caça-níqueis 
case 'tigrinho':
if (!isReg) return enviar("Você deve se registrar para jogar");
const apuestas = 1; // Custo para jogar
if (coins < apuestas) return enviar("Você não tem moedas suficientes para jogar");

const ahora = Date.now();
const tiempoGuardado = timeClaimTraga(sender) || 0;
const tiempoRestante = tiempoGuardado - ahora;

if (tiempoRestante > 0) {
    return await enviar(`Espere ${runtime(tiempoRestante / 1000)} para jogar novamente.`);
} else {
    const espera = 8 * 60 * 60 * 1000; // 8 horas
    await addClaimTraga(sender, espera);
}


// Reduzir 1 moeda e adicionar 1 de experiência
await delkoin(sender, apuestas);

// Lista de símbolos para o caça-níqueis
const simbolos = ['🥕', '🐰', '🐸', '🦊', '🐱', '🍋', '🔔', '🍒', '🍉', '🍌'];

// Gerar linhas aleatórias
const obtenerFila = () => [
    simbolos[Math.floor(Math.random() * simbolos.length)],
    simbolos[Math.floor(Math.random() * simbolos.length)],
    simbolos[Math.floor(Math.random() * simbolos.length)]
];

// Gerar as três linhas
const filaArriba = obtenerFila();
const filaAbajo = obtenerFila();

let filaCentro;
const probabilidad = Math.random(); // Número entre 0 e 1

// 60% de probabilidade de que os três símbolos do centro sejam iguais
if (probabilidad < 0.6) {
    const simboloGanador = simbolos[Math.floor(Math.random() * simbolos.length)];
    filaCentro = [simboloGanador, simboloGanador, simboloGanador]; // Fazer com que os 3 sejam iguais
} else {
    filaCentro = obtenerFila(); // Se não, gerar aleatoriamente
}

// Verificar se o usuário ganhou
const esGanador = filaCentro[0] === filaCentro[1] && filaCentro[1] === filaCentro[2];

let resultadoMensaje = "Você perdeu... tente novamente em 8 horas.";
let premioTexto = "";

// Se ganhar, recebe aleatoriamente Coins ou EXP entre 5 e 10
if (esGanador) {
    const premioCantidad = Math.floor(Math.random() * 6) + 5; // Número aleatório entre 5 e 10
    const tipoPremio = Math.random() < 0.5 ? 'coins' : 'exp'; // 50% de probabilidade para cada tipo

    if (tipoPremio === 'coins') {
        await addkoin(sender, premioCantidad);
        premioTexto = `🎉 Recebeu ${premioCantidad} Coins 🪙.`;
    } else {
        await addXp(sender, premioCantidad);
        premioTexto = `📚 Recebeu ${premioCantidad} de EXP.`;
    }

    resultadoMensaje = "🎉 Você ganhou! 🎉";
}

// Construção da mensagem de resposta
const mensajeCasino = `
             *༻  FORTUNE TIGER ༺*
            ┏━━━━┛🐯┗━━━━┓
             ||   【${filaArriba[0]}】【${filaArriba[1]}】【${filaArriba[2]}】   ||
           ◢◞───────────◟◣
        █ ||   【${filaCentro[0]}】【${filaCentro[1]}】【${filaCentro[2]}】   || █
           ◥◝───────────◜◤
             ||   【${filaAbajo[0]}】【${filaAbajo[1]}】【${filaAbajo[2]}】   ||
            ┗━━━━┓🐯┏━━━━┛
         ◆━━━━━━━▣✦▣━━━━━━━━◆

Você gastou ${apuestas} moedas.

${resultadoMensaje}
${premioTexto}
`;

// Enviar a mensagem após 3 segundos
setTimeout(() => {
    enviar(mensajeCasino);
}, 3000);

break;



case"dayli": case "daily":
if(!isGroup) return
if(!isReg) return 
const dayli = checkDayli(sender)
if(dayli) {
const ahora = Date.now()
const time = timeDayli(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return sock.sendMessage(from,{text : `Espere ${runtime(resultado)} para sua nova recompensa`},{quoted : info})
} else {
const time = 24* 60* 60* 1000
await addDayli(sender,time)
const montoExperiencia = 5
const monto = 1
enviar(`RECOMPENSA DIÁRIA

Você ganhou ${monto} Coins e ${montoExperiencia} de XP.`)
await addkoin(sender,monto)
await addXp(sender,montoExperiencia)
}
break

 

case 'reg': case 'registrarme': case 'registrame': case 'rg':
    if (isReg) return enviar(respuesta.yaregistro)
    const nombre = pushname
    await AddReg(sender, nombre)
    sock.sendMessage(from, { text: `🎉Registro completo *${nombre}* 🥳
🪙Você recebeu *50 Kwanzas* 🪙 como presente de boas vindas.`
    }, { quoted: info })
    break


case 'levelup': {
const XpR = xpOfsender(sender)
const Rxxp = Rxp(sender)
if(XpR >= Rxxp + 1000) {
await addLevel(sender , 1)
sleep(100)
await addkoin(sender,10)
sleep(100)
await addXp(sender,100)
sleep(100)
await addRxp(sender,1000)
const Mup = ` 
        ★━━━ SUBIU DE NÍVEL ━━━★
✪ @${sender.split('@')[0]}
🎉 Você desbloqueou uma nova patente 💪
`
sock.sendMessage(from,{text : Mup , mentions : [sender]},{quoted : info})
} else {
enviar(`
❌ XP Insuficiente ${pushname} 
`)
}
}
break




case 'minerar' : {
if(!isReg) return enviar(respuesta.registro)
if(!isGroup) return enviar(respuesta.grupos)
const isMin = checkMinar(sender)
if(isMin) {
const ahora = Date.now()
const time = timeMinar(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return enviar(`Cavando... ${runtime(resultado)} `)
} else {
const time = 24* 60* 60* 1000
await addMinar(sender,time)
const numbeR = [5, 6, 7, 8, 9, 10];
const randomIndex = Math.floor(Math.random() * numbeR.length);
const monto = numbeR[randomIndex];
enviar(`               ★━━━ CONCLUÍDO... ━━━★
💰 Você descobriu ouro puro e obteve *${monto} Kwanzas* 
💬 ❝ 🌟 Graças ao CLT ⛏ você garantiu o salário mínimo de *5 Kwanzas* 🪙.❞

⏳ Volte em 24 horas.`)
await addkoin(sender,monto)
}
}
break 


    case "roletarussa": {
if (!q) return enviar(`Indique um valor para apostar`);
if (!isReg) return enviar(respuesta.registro)
const montto = q
const monto = (montto * 1) / 1
if (isNaN(monto)) return enviar(`Indique um valor válido em coins`);
if (monto > MoneyOfSender(sender)) return enviar(`Você não tem dinheiro suficiente`);
if (monto > 5) return enviar('A aposta não deve ser maior que 5 Kwanzas');
const isMinxxx = checkRuleta(sender)
if(isMinxxx) {
const ahora = Date.now()
const time = timeRuleta(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return enviar(`Espere... ${runtime(resultado)} `)
} else {
const time = 24* 60* 60* 1000
await addRuleta(sender,time)
const ppt = ["morto", "vivo"]; // Possibilidades
const pptb = ppt[Math.floor(Math.random() * ppt.length)];  // Escolha aleatória do sistema
let vit;

// Modo Duelo Letal
if (pptb === "morto") {
    vit = `💭「𝘽𝙊𝙊𝙈!」
💭「${pushname} caiu e perdeu ${monto} Kwanzas 🪙」`;
    await delkoin(sender, monto);
    // O jogador perde
} else if (pptb === "vive") {
    vit = `💭「Tec...」
💭「${pushname} sobreviveu e ganhou ${monto} Kwanzas 🪙」`;
    await addkoin(sender, monto);
    // O jogador ganha
}

const datatt = `╭━━━╾⭑✦  ✦⭑╼━━━╮
         ⌬ Roleta Russa ⌬
${vit}
⌛ Volte em 24 horas...
╰━━━╾⭑✦ ⬤ ✦⭑╼━━━╯`;


enviar(datatt);
}
}
        break



/*
case "pescar": {
if (q) return enviar(`não coloque nenhuma palavra, apenas /pescar`);
if (!isReg) return enviar(respuesta.registro)
const isMinxxx = checkPescar(sender)
if(isMinxxx) {
const ahora = Date.now()
const time = timePescar(sender)
const result = ahora - time
const resultado = (0 - result) / 1000;
return enviar(`Espere... ${runtime(resultado)} `)
} else {
const time = 8 * 60 * 60 * 1000;
await addPescar(sender,time)
const ppt = ["delfin", "pulpo","pez","pez2","pez3","zapato"]; // Possibilidades
const pptb = ppt[Math.floor(Math.random() * ppt.length)];  // Escolha aleatória do sistema
let vit;

// Caçador Marinho
if (pptb === "delfin") {
    vit = `💭「𝙑𝙤𝙘𝙚̂ 𝙥𝙚𝙜𝙤𝙪 𝙪𝙢 🦈 𝙚 𝙖𝙤 𝙫𝙚𝙣𝙙𝙚̂-𝙡𝙤 𝙥𝙖𝙧𝙖 𝙆𝙖𝙞 🐯 𝙜𝙖𝙣𝙝𝙖 20 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addXp(sender, 20);
    // O jogador ganha
} else if (pptb === "pulpo") {
    vit = `💭「𝙑𝙤𝙘𝙚̂ 𝙥𝙚𝙜𝙤𝙪 𝙪𝙢 🐙 𝙚 𝙖𝙤 𝙫𝙚𝙣𝙙𝙚̂-𝙡𝙤 𝙥𝙖𝙧𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙚𝙗𝙚 8 𝙍𝙪𝙥𝙞𝙖𝙨 💎」`;
    await addkoin(sender, 8);
} else if (pptb === "pez") {
    vit = `💭「𝙑𝙤𝙘𝙚̂ 𝙥𝙚𝙜𝙤𝙪 𝙪𝙢 🐠 𝙚 𝙖𝙤 𝙫𝙚𝙣𝙙𝙚̂-𝙡𝙤 𝙥𝙖𝙧𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙚𝙗𝙚 4 𝙍𝙪𝙥𝙞𝙖𝙨 💎 𝙚 5 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addkoin(sender, 4);
    await addXp(sender, 5);
} else if (pptb === "pez2") {
    vit = `💭「𝙑𝙤𝙘𝙚̂ 𝙥𝙚𝙜𝙤𝙪 𝙪𝙢 🐟 𝙚 𝙖𝙤 𝙫𝙚𝙣𝙙𝙚̂-𝙡𝙤 𝙥𝙖𝙧𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙚𝙗𝙚 3 𝙍𝙪𝙥𝙞𝙖𝙨 💎 𝙚 3 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addkoin(sender, 3);
    await addXp(sender, 3);
} else if (pptb === "pez3") {
    vit = `💭「𝙑𝙤𝙘𝙚̂ 𝙥𝙚𝙜𝙤𝙪 𝙪𝙢 🐡 𝙚 𝙖𝙤 𝙫𝙚𝙣𝙙𝙚̂-𝙡𝙤 𝙥𝙖𝙧𝙖 𝙆𝙖𝙞 🐯 𝙧𝙚𝙘𝙚𝙗𝙚 1 𝙍𝙪𝙥𝙞𝙖 💎 𝙚 2 𝙙𝙚 𝙀𝙓𝙋 📚」`;
    await addkoin(sender, 1);
    await addXp(sender, 2);
} else if (pptb === "zapato") {
    vit = `💭「𝙑𝙤𝙘𝙚̂ 𝙥𝙚𝙜𝙤𝙪 𝙪𝙢 🥾 𝙚 𝙖𝙤 𝙩𝙚𝙣𝙩𝙖𝙧 𝙫𝙚𝙣𝙙𝙚̂-𝙡𝙤 𝙥𝙖𝙧𝙖 𝙆𝙖𝙞 🐯, 𝙚𝙡𝙚 𝙧𝙞 🤣 𝙙𝙚 𝙫𝙤𝙘𝙚̂ 🥲」`;
}

const datatt = `
╔════ ⭑✦.   ✦⭑ ════╗
         ❖ 𝙋𝙀𝙎𝘾𝘼 𝙉𝙊 𝙈𝘼𝙍 ❖
${vit}
⌛ 𝙑𝙤𝙡𝙩𝙚 𝙚𝙢 8 𝙝𝙤𝙧𝙖𝙨...
╚════ ⭑✦ ❖ ✦⭑ ════╝
`;


enviar(datatt);
}
}
        break







case 'listreg' : {
R_ = []
teks = '*REGISTRADOS* 😼\n'
for(let R of registro){
teks += `• @${R.id.split('@')[0]}\n`
R_.push(R.id)
}
teks += '• ' + registro.length
mentions(teks,R_,true)
}
break 
*/




case 'pix': {
  if (!isGroup) return enviar("⚠️ Este comando só pode ser usado em grupos.");

  (async () => {
    try {
      const mencionado = obtenerMencionado(info); // destinatario
      const emisor = sender; // quien envía las monedas
      const monto = Number(args[1]);

      if (!mencionado) return enviar("⚠️ Você deve mencionar alguém para fazer o pix.");
      if (mencionado === emisor) return enviar("⚠️ Você não pode enviar um pix para si mesmo.");
      if (isNaN(monto) || monto <= 0) return enviar("⚠️ Insira uma quantidade válida de moedas.");

      const saldoEmisor = await MoneyOfM(emisor);
      if (saldoEmisor < monto) return enviar("❌ Você não tem moedas suficientes para fazer esta transferência.");

      // Realizar transferencia
      await delkoin(emisor, monto);
      await addkoin(mencionado, monto);
      await sleep(100);

      const nuevoSaldo = await MoneyOfM(emisor);
      enviar(`✅ Pix concluído.\nVocê enviou *${monto} Kwanzas.*`, {
        mentions: [emisor, mencionado]
      });
    } catch (e) {
      enviar('Erro: ' + e.message);
    }
  })();
}
break;







/*

case 'rep' : case 'mirep' : case 'mireputacion':
if(!isReg) return enviar(respuesta.registro)
const myrep = repUser(sender)
const mitulamide30milimetros = `
╭━━━╾⭑✦REPUTACIÓN✦⭑╼━━━╮
𝑨 𝑹𝒆𝒑𝒖𝒕𝒂𝒄̧𝒂̃𝒐 𝒅𝒆 ${pushname} 𝒆́ 𝒅𝒆 ${myrep}.
`
if (myrep < 20) {
    await sock.sendMessage(from, {
        image: { url: "https://i.postimg.cc/NfJfvsBW/Untitled-05-12-2024-09-16-50-1.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else if (myrep >= 21 && myrep <= 40) {
    await sock.sendMessage(from, {
        image: { url: "https://i.postimg.cc/PxjdQNQ8/Untitled-05-12-2024-09-16-50-2.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else if (myrep >= 41 && myrep <= 60) {
    await sock.sendMessage(from, {
        image: { url: "https://i.postimg.cc/HL5pMbXg/Untitled-05-12-2024-09-16-50-3.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else if (myrep >= 61 && myrep <= 80) {
    await sock.sendMessage(from, {
        image: { url: "https://i.postimg.cc/brWX3NWB/IMG-20241223-WA0014.jpg" },
        caption: mitulamide30milimetros
    }, { quoted: info });
} else {
    await sock.sendMessage(from, {
        image: { url: "https://i.postimg.cc/Cx9hdcZ7/Untitled-05-12-2024-09-16-50-5.png" },
        caption: mitulamide30milimetros
    }, { quoted: info });
}

break 

case 'rank' : case 'rankrep' : 
if(!isGroup) return 
if(!isGroupAdmins) return enviar(respuesta.admin)
let teks2 = `
▭▬ ۞ ▬▛ ༼⁠ᘛ 𝑳𝒖𝒏𝒂-𝑩𝒐𝒕 ᘚ༽ ▜▬ ۞ ▬▭
*༻❦ 𝐑𝐀𝐍𝐊𝐈𝐍𝐆 𝐃𝐄 𝐑𝐄𝐏𝐔𝐓𝐀𝐂̧𝐀̃𝐎 ❦༺\n`;
registro.sort((a, b) => b.rep - a.rep) // Ordena de mayor a menor
       .slice(0, 10) // Toma solo los 10 primeros
       .forEach((usuario, indice) => {
           teks2 += `• 🚩Número ${indice + 1}: *${usuario.nombre}* | *${usuario.rep}* de Reputação\n`;
       });
enviar(teks2)
break 
*/
case 'rankcoins': {
  if (!isGroup) return;
  if(!isGroupAdmins) return enviar(respuesta.admin)
  const pathi = './settings/Grupo/Json/registros.json';

  // Ler os dados atualizados no momento
  const registro = JSON.parse(fs.readFileSync(pathi, 'utf8'));

  let rankingMensaje = `*🏆 RANKING DE MILIONÁRIOS*\n\nPos.  User   Kwanzas\n\n`;

  // Converter para array se registro for um objeto
  const rankingArray = Array.isArray(registro)
    ? registro
    : Object.entries(registro).map(([jid, data]) => ({
        nombre: data.nombre || jid.split('@')[0],
        dinero: data.dinero || 0,
      }));

  rankingArray
    .sort((a, b) => b.dinero - a.dinero)
    .slice(0, 10)
    .forEach((usuario, index) => {
      rankingMensaje += `• ${index + 1}. *${usuario.nombre}* ➫ _${usuario.dinero}_ Rupias\n`;
    });

  enviar(rankingMensaje);
}
break;




case 'ranknivel':{
if(!isGroup) return 
if(!isGroupAdmins) return enviar(respuesta.admin)
let teks = `*RANKING DE NÍVEL* :
Pos.  User   Nível\n`
registro.sort((a,b) => b.nivel - a.nivel).forEach((usuario,index) => {
teks +=`• ${index + 1 }.     *${usuario.nombre}*  ➫  _*${usuario.nivel}*_\n`
});
enviar(teks)
}
break 
/*
case "tienda":

if (!q) return enviar(`
✦━───༺༻───━✦
🎀❖ 𝓛𝓞𝓙𝓐 ❖🎀

🐾💬 "𝓑𝓮𝓶-𝓿𝓲𝓷𝓭𝓸 𝓪̀ 𝓵𝓸𝓳𝓪 🌙"
━━━━━━━━━━━━━━━
🍀 𝘼𝙧𝙩𝙞𝙜𝙤 1️⃣:
👉 *.tienda 1* 👈
🏷️ 50 𝓒𝓸𝓲𝓷𝓼 🪙 🔁 200 𝓔𝓧𝓟 📚

🌟 𝘼𝙧𝙩𝙞𝙜𝙤 2️⃣:
👉 *.tienda 2* 5 Os dragões 👈
🏷️ 50 𝓒𝓸𝓲𝓷𝓼 🪙 🔁 𝓣𝓻𝓸𝓬𝓪 𝓷𝓸𝓶𝓮 𝓭𝓮 𝓹𝓪𝓽𝓮𝓷𝓽𝓮𝓼
( .𝓽𝓲𝓮𝓷𝓭𝓪 2 + 𝓷𝓲́𝓿𝓮𝓵 𝓭𝓮 𝓹𝓪𝓽𝓮𝓷𝓽𝓮 + 𝓷𝓸𝓶𝓮𝓝𝓸𝓿𝓸 )

💎 𝘼𝙧𝙩𝙞𝙜𝙤 3️⃣:
👉 *.emojimix 😇+😈* 👈
🏷️ 1 𝓒𝓸𝓲𝓷 🪙 🔁 𝓒𝓸𝓶𝓫𝓲𝓷𝓮 🌀 𝓮𝓶𝓸𝓳𝓲𝓼.

🎨 𝘼𝙧𝙩𝙞𝙜𝙤 4️⃣:
👉 *.sticker* 👈
🏷️ 1 𝓒𝓸𝓲𝓷 🪙 🔁 𝓒𝓻𝓲𝓮 𝓼𝓽𝓲𝓬𝓴𝓮𝓻𝓼 𝓬𝓸𝓶 𝓯𝓸𝓽𝓸𝓼 𝓸𝓾 𝓖𝓘𝓕𝓼.

✦━───༺༻───━✦
`);


if (q.startsWith("1")) {
    if (coins < 50) return enviar("❌ Você não tem Reais suficientes para fazer esta compra. Você precisa de pelo menos 50 Rupias.");
    await delkoin(sender, 50);
    await addXp(sender, 200);

    return enviar(`🐱💬 Obrigado ${pushname}, você trocou 50 Rupias por 200 EXP.`);
}

if (q.startsWith("2")) {
    const args = q.split(" ");
    const nivel = parseInt(args[1]);
    const nuevoNombre = args.slice(2).join(" ");

    if (isNaN(nivel) || !nuevoNombre) {
        return enviar("❌ Use o comando corretamente: .tienda 2 <nível> <novo nome>\nExemplo: .tienda 2 8 Os Poderosos");
    }

    if (coins < 50) {
        return enviar("❌ Você não tem Coins suficientes para mudar o nome da patente. Você precisa de 50 Coins.");
    }

    const path = './settings/rangos.json';
    let rangosData;

    try {
        rangosData = JSON.parse(fs.readFileSync(path));
    } catch (e) {
        return enviar("⚠️ Erro ao ler as patentes. Certifique-se de que o arquivo exista e esteja bem formado.");
    }

    rangosData[nivel] = nuevoNombre;

    try {
        fs.writeFileSync(path, JSON.stringify(rangosData, null, 2));
        await delkoin(sender, 50);

        return enviar(`✅ Perfeito, ${pushname}!\nVocê mudou a patente do nível *${nivel}* para:\n✨ *${nuevoNombre}* ✨\nE foram descontadas 50 Rupias 🪙`);
    } catch (e) {
        return enviar("⚠️ Não foi possível salvar o novo nome. Tente novamente.");
    }
}

break;
*/
//DOWNLOADS
//precisa de api
case 'play': case 'p':
    if (!q) return enviar(`Exemplo: !play nome da música\nA música será baixada, Se não baixar, é possível que o YouTube tenha restringido o download`);
    try {
        // Realizar a solicitação para a nova API
        const response = await axios.get(`https://api.bronxyshost.com.br/api-bronxys/pesquisa_ytb`, {
            params: {
                nome: q,
                apikey: API_KEY_NAUFRA
            }
        });
        const data = response.data;

        // Verificar se o vídeo é muito longo
        if (data[0]?.tempo?.length >= 7) return enviar("Desculpe, este vídeo ou áudio é muito longo, não posso realizar esta solicitação. Peça outra música com menos de uma hora.");

        // Criar a mensagem de resposta
        const N_E = " Não encontrado.";
        const caption = `▧⃯⃟📝• Título: ${data[0]?.titulo || N_E}
        ▧⃯⃟⏱️• Duração: ${data[0]?.tempo || N_E}
        ▧⃯⃟🎚• Upload: ${data[0]?.postado || N_E}
        ▧⃯⃟🛠• Descrição: ${data[0]?.desc || N_E}

        Se deseja baixar o vídeo, use !playvideo ${q.trim()}`;

        // Enviar a imagem com as informações do vídeo
        await sock.sendMessage(from, {image: {url: data[0]?.thumb || logoslink?.logo}, caption: caption}, {quoted: info});
        
        // Enviar o áudio
        await sock.sendMessage(from, {audio: {url: `https://api.bronxyshost.com.br/api-bronxys/play?nome_url=${q}&apikey=${API_KEY_NAUFRA}`}, mimetype: "audio/mpeg", fileName: data[0]?.titulo || "play.mp3"}, {quoted: info}).catch(e => {
            return enviar("Error...");
        });

    } catch (e) {
        console.log(e);
        return enviar("Não foi possível encontrar / Erro");
    }
break;


//precisa de api
case 'playvideo': case 'pvid': case 'playmp4': 

{
    try {
        if (!q.trim()) return enviar(`- Exemplo: !play nome da música\nSe não baixar, é possível que o YouTube tenha restringido o download ou haja algum outro problema.`);
        
        // Chamada para a nova API do vendedor para buscar o vídeo
        let data = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/pesquisa_ytb?nome=${q}&apikey=${API_KEY_NAUFRA}`);
        
        if (data[0]?.tempo?.length >= 7) return enviar("Desculpe, este vídeo ou áudio é muito longo. Não posso processar esta solicitação. Por favor, escolha outra música que dure menos de uma hora.");

        var N_E = " Não encontrado.";
        var bla = `▧⃯⃟📝• Título: ${data[0]?.titulo || N_E}
        ▧⃯⃟⏱️• Duração: ${data[0]?.tempo || N_E}
        ▧⃯⃟🎚• Upload: ${data[0]?.postado || N_E}
        ▧⃯⃟🛠• Descrição: ${data[0]?.desc || N_E}

        Se deseja baixar o vídeo, use !playvideo ${q.trim()}`;
        
        // Enviar informações sobre o vídeo para o usuário
        sock.sendMessage(from, {image: {url: data[0]?.thumb || logoslink?.logo}, caption: bla}, {quoted: info});
        
        // Enviar o vídeo para o usuário
        sock.sendMessage(from, {
            video: {url: `https://api.bronxyshost.com.br/api-bronxys/play_video?nome_url=${q}&apikey=${API_KEY_NAUFRA}`},
            mimetype: "video/mp4",
            fileName: data[0]?.titulo || "play.mp4"
        }, {quoted: info}).catch(e => {
            return enviar("Erro ao tentar baixar o vídeo.");
        });

    } catch (e) {
        console.log(e);
        return enviar("Não foi possível encontrar / Erro");
    }
}
break;



//precisa de api      
case 'tiktokvideo':
try {
    if(!q) return enviar('Por favor, forneça um link do TikTok válido.');
    
    enviar("Baixando o vídeo...");
    
    // Realiza a solicitação para a API
    let response = await fetch(`https://api.bronxyshost.com.br/api-bronxys/tiktok?url=${q}&apikey=${API_KEY_NAUFRA}`);
    
    // Verifica se a resposta é JSON válida
    let contentType = response.headers.get("content-type");
    
    if(contentType && contentType.includes("application/json")) {
        // Processa a resposta como JSON
        let ABC = await response.json();
        enviar("Não foi possível baixar o vídeo. Por favor, tente novamente.");
    } else {
        // Processa a resposta como um arquivo binário
        let buffer = await response.buffer();
        sock.sendMessage(from, { video: buffer, mimetype: 'video/mp4' }, { quoted: info });
    }
} catch (e) {
    enviar("Ocorreu um erro ao tentar baixar o vídeo.");
}
break;



//precisa de api
case 'tiktokaudio':
try {
if(!q.includes("tiktok")) return enviar(`!tiktokaudio link de Tiktok`);
enviar("Realizando ação..");
sock.sendMessage(from, {audio: {url:`https://api.bronxyshost.com.br/api-bronxys/tiktok?url=${q}&apikey=${API_KEY_NAUFRA}`}, mimetype: "audio/mpeg"}, {quoted: info}).catch(e => {
console.log(e)
return enviar("Erro..")
})
} catch (e) {
console.log(e)
return enviar("Erro...");
}
break;


//precisa de api
case 'buscarapk': 
; // Verificação se o usuário é premium
if (!q.trim()) return enviar(`exemplo: !buscarapk WhatsApp`); // Certificar-se de que haja uma busca

try {
    enviar('Aguarde...'); // Mensagem de espera
    let abc = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/aptoide_pesquisa?pesquisa=${q.trim()}&apikey=${API_KEY_NAUFRA}`); // Chamada para a API
    enviar(abc.aptoide || 'Nenhuma informação encontrada.'); // Resposta com a informação ou mensagem de erro
} catch (e) {
    console.log(e);
    return enviar(mess.error()); // Mensagem de erro em caso de falha
}
break;

//precisa de api

case "baixarapk":
;
if (!q.trim().includes("aptoide.com")) return enviar(`Exemplo: /baixarapk link do aplicativo\n\nUse o comando /buscarapk Exemplo: whatsapp, e você receberá uma url, cole a url depois do comando para baixá-la.`);
enviar('Enviando apk...');
try {
    abc = await fetchJson(`https://api.bronxyshost.com.br/api-bronxys/aptoide?url=${q.trim()}&apikey=${API_KEY_NAUFRA}`);
    sock.sendMessage(from, {
        document: { url: abc.link },
        mimetype: "application/vnd.android.package-archive",
        fileName: abc.titulo
    }, { quoted: info }).catch((e) => console.log(e));
} catch (e) {
    console.log(e);
    return enviar("Erro...");
}
break;



//Casais

/*
case 'alea': case 'casar' : case 'parejas':{
  if(!isReg) return enviar(respuesta.registro)
const men1 = groupMembers[Math.floor(Math.random() * groupMetadata.participants.length)]
const men3 = groupMembers[Math.floor(Math.random() * groupMetadata.participants.length)]
const men2 = men1.id
const men4 = men3.id
const rmen = `𝙰 @${men4.split('@')[0]} 𝙶𝙾𝚂𝚃𝙰 𝙳𝙴 @${men2.split('@')[0]} 𝙴 𝙳𝙴𝚅𝙴𝚁𝙸𝙰𝙼 𝚂𝙴 𝙲𝙰𝚂𝙰𝚁`
sock.sendMessage(from,{text : rmen , mentions :[men4,men2]},{quoted : info})
}
break 

*/



// COMANDOS SEM PREFIXO
default:


/// 🚫 ANTILINK MELHORADO COM DEPURAÇÃO E COMPATIBILIDADE LID/JID
/*
const { jidNormalizedUser } = require("baileys")
const texto = (budy || "").toLowerCase()

if (isGroup && isAntiLink && !isGroupAdmins && !isOwner) {
  if (texto.includes(".com") || texto.includes("http://") || texto.includes("https://")) {
    console.log("⚠️ Link detectado:", texto)

    const groupMetadata = await sock.groupMetadata(from)
    const botIsAdmin = groupMetadata.participants.find(p => p.id === owner && p.admin)
    if (!isBotGroupAdmins) return enviar("⚠️ Não sou administrador, não posso expulsar.")

    const member = groupMetadata.participants.find(p => p.id === sender)
    if (!member) return console.log("⚠️ O usuário não está mais no grupo.")

    const Kick = jidNormalizedUser(sender)
    console.log("👞 Tentando expulsar:", Kick)

    try {
      console.log("🗑️ Eliminando mensagem...")
      await sock.sendMessage(from, { 
        delete: { remoteJid: from, fromMe: false, id: info.key.id, participant: sender } 
      })

      console.log("🚷 Expulsando usuário...")
      const result = await sock.groupParticipantsUpdate(from, [Kick], "remove")
      console.log("✅ Resultado expulsão:", result)

      await enviar(`🚫 Foi detectado um link proibido, o usuário @${sender.split("@")[0]} foi eliminado`, { mentions: [sender] })

    } catch (err) {
      console.log("❌ Erro ao executar antilink:")
      console.log("Mensaje:", err.message)
      console.log("Stack completo:", err)
      await enviar(`⚠️ Não foi possível expulsar @${sender.split("@")[0]}.\nMotivo: ${err.message}`, { mentions: [sender] })
    }
  }
}



    
   if (budy.startsWith('=>Duueño')) {
    if (!isOwner) return enviar(respuesta.miowner)
        function Return(sul) {
             sat = JSON.stringify(sul, null, 2)
                  bang = util.format(sat)
                       if (sat == undefined) {
                            bang = util.format(sul)
                            }
                            enviar(bang)
                    }
                    try {
                        enviar(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
                    } catch (e) {
                        enviar(String(e))
                    }
                }
                
                		      		      
*/              		      		      		      	
                		      		      		      		      		      		      		      		      
}
 
 } catch (e) {

 e = String(e)
if (!e.includes("this.isZero") && !e.includes("Could not find MIME for Buffer <null>") && !e.includes("Cannot read property 'conversation' of null") && !e.includes("Cannot read property 'contextInfo' of undefined") && !e.includes("Cannot set property 'mtype' of undefined") && !e.includes("jid is not defined")) {
console.log('Error : %s', color(e, 'red'))
}
 
 }   
 
 
 
 
 
 
        
    })


    
}
///////////MODIFIC INDEX 
startProo()
fs.watchFile('./index.js', (curr, prev) => {
if (curr.mtime.getTime() !== prev.mtime.getTime()) {
console.log(color('  [❗] O arquivo Index foi modificado',"blue"));
process.exit()
}
})
