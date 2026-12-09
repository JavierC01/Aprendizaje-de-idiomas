// Japonés para viajeros: frases de supervivencia para quien no sabe japonés.
// Cada frase: [japonés con furigana 漢字{かな}, romaji, significado en español, nota opcional]
// d = para decir · o = lo que vas a oír (y cómo responder) · v = carteles que verás
var VIAJE = window.VIAJE = [
{id:"saludos", t:"Saludos y cortesía", i:"🙇",
 intro:"Con cinco palabras resuelves casi cualquier situación: すみません (disculpe), ありがとうございます (gracias), お願いします (por favor), はい (sí) y 大丈夫です (estoy bien / no hace falta).",
 d:[
  ["こんにちは","konnichiwa","Hola / buenas tardes","Saludo general durante el día."],
  ["おはようございます","ohayō gozaimasu","Buenos días","Hasta media mañana."],
  ["こんばんは","konbanwa","Buenas noches (al llegar)",""],
  ["ありがとうございます","arigatō gozaimasu","Muchas gracias","La forma segura con cualquier persona."],
  ["どうも","dōmo","Gracias (corto)","Útil al recibir algo en una tienda."],
  ["すみません","sumimasen","Disculpe / perdón / gracias por la molestia","Sirve para llamar a alguien, pedir paso o disculparte."],
  ["ごめんなさい","gomen nasai","Lo siento","Para disculparte de verdad (si chocas con alguien)."],
  ["はい / いいえ","hai / iie","Sí / No","いいえ suena fuerte: para rechazar algo amable usa 大丈夫です."],
  ["お願{ねが}いします","onegai shimasu","Por favor (al pedir algo)","Señala lo que quieres y di お願いします."],
  ["大丈夫{だいじょうぶ}です","daijōbu desu","Estoy bien / no, gracias","La forma amable de rechazar una bolsa, un recibo, etc."],
  ["初{はじ}めまして。〇〇です。","hajimemashite. 〇〇 desu.","Mucho gusto. Soy (tu nombre).",""],
  ["コロンビアから来{き}ました","Koronbia kara kimashita","Vengo de Colombia",""],
  ["日本語{にほんご}がわかりません","nihongo ga wakarimasen","No entiendo japonés",""],
  ["英語{えいご}は大丈夫{だいじょうぶ}ですか","eigo wa daijōbu desu ka","¿Habla inglés?","Más amable que preguntar «¿habla inglés?» directamente."],
  ["もう一度{いちど}お願{ねが}いします","mō ichido onegai shimasu","Otra vez, por favor",""],
  ["ゆっくりお願{ねが}いします","yukkuri onegai shimasu","Más despacio, por favor",""],
  ["いくらですか","ikura desu ka","¿Cuánto cuesta?",""],
  ["では、また","dewa, mata","Hasta luego","さようなら es más definitivo."]
 ],
 o:[
  ["いらっしゃいませ","irasshaimase","Bienvenido (en tiendas y restaurantes)","No hace falta responder: basta una sonrisa o un gesto."],
  ["どういたしまして","dō itashimashite","De nada",""],
  ["少々{しょうしょう}お待{ま}ちください","shōshō omachi kudasai","Espere un momento, por favor","Responde はい."],
  ["大丈夫{だいじょうぶ}ですか","daijōbu desu ka","¿Está bien? / ¿todo bien?","Responde はい、大丈夫です."],
  ["どちらからですか","dochira kara desu ka","¿De dónde es?","Responde コロンビアからです."],
  ["日本語{にほんご}、上手{じょうず}ですね","nihongo, jōzu desu ne","¡Qué bien habla japonés!","Responde con modestia: いえいえ、まだまだです."]
 ],
 v:[],
 tips:["Una leve inclinación de cabeza acompaña el saludo y el agradecimiento; no hace falta una reverencia profunda.","Al recibir o entregar una tarjeta o un objeto, usa las dos manos.","Hablar bajo en el tren y en lugares públicos se considera cortés."]},

{id:"comida", t:"Restaurante y konbini", i:"🍜",
 intro:"En muchos restaurantes basta con señalar el menú (o la foto) y decir これをください. Al final se paga en la caja (レジ) de la entrada y no se deja propina.",
 d:[
  ["一人{ひとり}です / 二人{ふたり}です","hitori desu / futari desu","Somos uno / dos","Respuesta a 何名様ですか. Puedes mostrar los dedos."],
  ["メニューをお願{ねが}いします","menyū o onegai shimasu","El menú, por favor",""],
  ["英語{えいご}のメニューはありますか","eigo no menyū wa arimasu ka","¿Tiene menú en inglés?",""],
  ["これをください","kore o kudasai","Esto, por favor","Señalando el menú o la vitrina."],
  ["これを一{ひと}つください","kore o hitotsu kudasai","Uno de esto, por favor","Dos: 二つ (futatsu) · tres: 三つ (mittsu)."],
  ["おすすめは何{なん}ですか","osusume wa nan desu ka","¿Qué me recomienda?",""],
  ["水{みず}をください","mizu o kudasai","Agua, por favor","El agua y el té suelen ser gratis."],
  ["豚肉{ぶたにく}は食{た}べられません","butaniku wa taberaremasen","No puedo comer cerdo","Cambia 豚肉 por 牛肉 (res), 魚 (pescado), えび (camarón)…"],
  ["アレルギーがあります","arerugī ga arimasu","Tengo una alergia","Lleva escrito el alimento en japonés: ナッツ (nueces), そば, 卵 (huevo), 小麦 (trigo)."],
  ["いただきます","itadakimasu","(antes de comer) ¡Buen provecho!","Se dice juntando las manos."],
  ["おいしいです","oishii desu","Está delicioso",""],
  ["ごちそうさまでした","gochisōsama deshita","Gracias por la comida","Al terminar o al salir del local."],
  ["お会計{かいけい}お願{ねが}いします","okaikei onegai shimasu","La cuenta, por favor","También vale cruzar los índices formando una ×."],
  ["カードで払{はら}えますか","kādo de haraemasu ka","¿Puedo pagar con tarjeta?","Muchos locales pequeños solo aceptan efectivo."],
  ["店内{てんない}で / 持{も}ち帰{かえ}りで","tennai de / mochikaeri de","Para comer aquí / para llevar",""],
  ["袋{ふくろ}はいりません","fukuro wa irimasen","No necesito bolsa","También vale 大丈夫です."]
 ],
 o:[
  ["何名様{なんめいさま}ですか","nanmei-sama desu ka","¿Cuántas personas?","Responde 一人です / 二人です."],
  ["ご注文{ちゅうもん}はお決{き}まりですか","gochūmon wa okimari desu ka","¿Ya sabe qué va a pedir?","Si no: もう少し待ってください (mō sukoshi matte kudasai)."],
  ["店内{てんない}でお召{め}し上{あ}がりですか","tennai de omeshiagari desu ka","¿Es para comer aquí?","Responde はい o 持ち帰りで."],
  ["お持{も}ち帰{かえ}りですか","omochikaeri desu ka","¿Es para llevar?",""],
  ["お待{ま}たせしました","omatase shimashita","Gracias por esperar (te traen el pedido)",""],
  ["以上{いじょう}でよろしいですか","ijō de yoroshii desu ka","¿Eso es todo?","Responde はい."],
  ["温{あたた}めますか","atatamemasu ka","¿Se lo caliento? (konbini)","はい、お願いします o 大丈夫です."],
  ["袋{ふくろ}はご利用{りよう}ですか","fukuro wa goriyō desu ka","¿Quiere bolsa? (se cobra aparte)",""],
  ["ポイントカードはお持{も}ちですか","pointo kādo wa omochi desu ka","¿Tiene tarjeta de puntos?","Responde 大丈夫です o いいえ."],
  ["お箸{はし}はお付{つ}けしますか","ohashi wa otsuke shimasu ka","¿Le pongo palillos?",""]
 ],
 v:[
  ["営業中{えいぎょうちゅう}","eigyōchū","Abierto",""],
  ["準備中{じゅんびちゅう}","junbichū","Cerrado (preparando)",""],
  ["定休日{ていきゅうび}","teikyūbi","Día de descanso (cerrado)",""],
  ["食券{しょっけん}","shokken","Ticket de comida","Se compra en una máquina en la entrada y se entrega al cocinero."],
  ["禁煙{きんえん}","kin'en","No fumar",""],
  ["税込{ぜいこみ} / 税抜{ぜいぬき}","zeikomi / zeinuki","Impuesto incluido / sin impuesto",""],
  ["お手洗{てあら}い","otearai","Baños","También トイレ (toire)."],
  ["お冷{ひや}","ohiya","Agua fría (autoservicio)",""]
 ],
 tips:["No se deja propina: puede incomodar.","En los locales de ramen y comida rápida suele haber máquina de tickets (食券機): eliges, pagas y entregas el ticket.","Se paga en la caja (レジ) al salir, no en la mesa.","En el konbini (7-Eleven, FamilyMart, Lawson) hay comida caliente, cajeros que aceptan tarjetas extranjeras y baños."]},

{id:"indicaciones", t:"Pedir y entender indicaciones", i:"🗺️",
 intro:"Muestra el mapa del celular y pregunta 〜はどこですか. Las respuestas suelen venir con gestos: fíjate en las palabras clave de la lista «Lo que vas a oír».",
 d:[
  ["すみません、〜はどこですか","sumimasen, ~ wa doko desu ka","Disculpe, ¿dónde está ~?",""],
  ["トイレはどこですか","toire wa doko desu ka","¿Dónde está el baño?",""],
  ["駅{えき}はどこですか","eki wa doko desu ka","¿Dónde está la estación?",""],
  ["ここに行{い}きたいです","koko ni ikitai desu","Quiero ir aquí","Señalando el mapa o la dirección."],
  ["この地図{ちず}で、今{いま}どこですか","kono chizu de, ima doko desu ka","¿Dónde estoy en este mapa?",""],
  ["歩{ある}いて行{い}けますか","aruite ikemasu ka","¿Se puede ir caminando?",""],
  ["遠{とお}いですか","tōi desu ka","¿Está lejos?",""],
  ["道{みち}に迷{まよ}いました","michi ni mayoimashita","Me perdí",""],
  ["コンビニはありますか","konbini wa arimasu ka","¿Hay una tienda (konbini) cerca?",""]
 ],
 o:[
  ["まっすぐ","massugu","Todo recto",""],
  ["右{みぎ} / 左{ひだり}","migi / hidari","Derecha / izquierda",""],
  ["右{みぎ}に曲{ま}がってください","migi ni magatte kudasai","Gire a la derecha",""],
  ["信号{しんごう}を渡{わた}って","shingō o watatte","Cruce en el semáforo",""],
  ["二{ふた}つ目{め}の角{かど}","futatsu-me no kado","En la segunda esquina",""],
  ["突{つ}き当{あ}たり","tsukiatari","Al fondo (donde termina la calle)",""],
  ["向{む}かい側{がわ}","mukaigawa","Al otro lado / enfrente",""],
  ["隣{となり}","tonari","Al lado",""],
  ["近{ちか}いです / 遠{とお}いです","chikai desu / tōi desu","Está cerca / está lejos",""],
  ["歩{ある}いて五分{ごふん}です","aruite gofun desu","A cinco minutos caminando",""],
  ["あそこです / こちらです","asoko desu / kochira desu","Es allá / es por aquí",""]
 ],
 v:[
  ["入口{いりぐち}","iriguchi","Entrada",""],
  ["出口{でぐち}","deguchi","Salida",""],
  ["東口{ひがしぐち}・西口{にしぐち}・南口{みなみぐち}・北口{きたぐち}","higashi / nishi / minami / kita-guchi","Salida este · oeste · sur · norte","Las estaciones grandes tienen varias: confirma cuál te sirve."],
  ["男{おとこ} / 女{おんな}","otoko / onna","Hombres / mujeres","En baños y baños públicos."],
  ["押{お} / 引{ひ}","osu / hiku","Empujar / halar","En las puertas."],
  ["非常口{ひじょうぐち}","hijōguchi","Salida de emergencia",""],
  ["立入禁止{たちいりきんし}","tachiiri kinshi","Prohibido el paso",""],
  ["交番{こうばん}","kōban","Caseta de policía","Ahí te indican el camino con gusto."]
 ],
 tips:["En Japón casi no hay nombres de calles: las direcciones van por barrio y número de manzana. Usa el mapa del celular.","Los policías del 交番 dan indicaciones aunque no hables japonés.","Muchas veces la persona te acompañará hasta el lugar: agradece con ありがとうございます."]},

{id:"transporte", t:"Bus, tren y shinkansen", i:"🚄",
 intro:"Con una tarjeta IC (Suica o PASMO, también en el celular) pagas trenes, metro, buses y el konbini. El shinkansen necesita un boleto aparte. La estación de Yokohama para el shinkansen es 新横浜 (Shin-Yokohama).",
 d:[
  ["〜まで、いくらですか","~ made, ikura desu ka","¿Cuánto cuesta hasta ~?",""],
  ["この電車{でんしゃ}は横浜{よこはま}に行{い}きますか","kono densha wa Yokohama ni ikimasu ka","¿Este tren va a Yokohama?",""],
  ["このバスは〜に行{い}きますか","kono basu wa ~ ni ikimasu ka","¿Este bus va a ~?",""],
  ["何番線{なんばんせん}ですか","nanbansen desu ka","¿De qué vía (andén) sale?",""],
  ["どこで乗{の}り換{か}えますか","doko de norikaemasu ka","¿Dónde hago transbordo?",""],
  ["切符{きっぷ}はどこで買{か}えますか","kippu wa doko de kaemasu ka","¿Dónde compro el boleto?",""],
  ["新幹線{しんかんせん}の切符{きっぷ}を一枚{いちまい}ください","shinkansen no kippu o ichimai kudasai","Un boleto de shinkansen, por favor","Dos boletos: 二枚 (nimai)."],
  ["指定席{していせき}でお願{ねが}いします","shiteiseki de onegai shimasu","Asiento reservado, por favor",""],
  ["窓側{まどがわ}の席{せき}をお願{ねが}いします","madogawa no seki o onegai shimasu","Asiento de ventana, por favor","Pasillo: 通路側 (tsūrogawa)."],
  ["ICカードにチャージしたいです","aishī kādo ni chāji shitai desu","Quiero recargar la tarjeta IC",""],
  ["降{お}ります","orimasu","¡Me bajo! (para abrirte paso)",""]
 ],
 o:[
  ["次{つぎ}は〜です","tsugi wa ~ desu","La próxima estación es ~",""],
  ["次{つぎ}、止{と}まります","tsugi, tomarimasu","Próxima parada (en el bus, alguien pulsó el timbre)",""],
  ["ドアが閉{し}まります","doa ga shimarimasu","Las puertas se cierran",""],
  ["〜行{ゆ}き","~ yuki","Con destino a ~","Mira el destino final del tren, no solo la línea."],
  ["各駅停車{かくえきていしゃ}","kakueki teisha","Tren local (para en todas las estaciones)",""],
  ["快速{かいそく} / 急行{きゅうこう}","kaisoku / kyūkō","Rápido / expreso (se salta estaciones)","Confirma que pare en la tuya."],
  ["〜番線{ばんせん}に電車{でんしゃ}が参{まい}ります","~ bansen ni densha ga mairimasu","Llega un tren a la vía ~",""],
  ["黄色{きいろ}い線{せん}の内側{うちがわ}までお下{さ}がりください","kiiroi sen no uchigawa made osagari kudasai","Retírese detrás de la línea amarilla",""],
  ["お乗{の}り換{か}えです","onorikae desu","Aquí se hace transbordo",""],
  ["終点{しゅうてん}です","shūten desu","Es la última parada",""]
 ],
 v:[
  ["改札{かいさつ}","kaisatsu","Torniquetes (entrada y salida)",""],
  ["乗{の}り場{ば}","noriba","Lugar para tomar (bus, taxi, tren)",""],
  ["〜番線{ばんせん}","~ bansen","Vía número ~",""],
  ["切符売{きっぷう}り場{ば}","kippu uriba","Venta de boletos",""],
  ["自由席{じゆうせき}","jiyūseki","Vagón sin reserva",""],
  ["指定席{していせき}","shiteiseki","Asiento reservado",""],
  ["精算機{せいさんき}","seisanki","Máquina para pagar la diferencia","Si pagaste menos de lo necesario, la usas antes de salir."],
  ["優先席{ゆうせんせき}","yūsenseki","Asientos preferenciales",""],
  ["女性専用車{じょせいせんようしゃ}","josei sen'yōsha","Vagón solo para mujeres (hora pico)",""],
  ["整理券{せいりけん}","seiriken","Ticket numerado del bus","Tómalo al subir si el bus cobra por distancia."],
  ["両替{りょうがえ}","ryōgae","Cambio de monedas (en el bus)",""]
 ],
 tips:["En el bus hay dos sistemas: tarifa fija (se sube por delante y se paga al subir, como en la mayoría del centro de Yokohama) o tarifa por distancia (se sube por detrás, se toma 整理券 y se paga al bajar). Fíjate qué hacen los demás.","Para bajar del bus pulsa el timbre antes de tu parada.","En el andén, haz fila en las marcas del piso y deja salir antes de entrar.","En el shinkansen puedes comer y beber; habla en voz baja y llamadas solo en el pasillo entre vagones."]},

{id:"ayuda", t:"Ayuda y emergencias", i:"🆘",
 intro:"Números de emergencia: 110 policía · 119 ambulancia y bomberos (gratis desde cualquier teléfono). Guarda tu dirección del hotel escrita en japonés.",
 d:[
  ["助{たす}けて！","tasukete!","¡Ayuda!",""],
  ["救急車{きゅうきゅうしゃ}を呼{よ}んでください","kyūkyūsha o yonde kudasai","Llame a una ambulancia, por favor",""],
  ["警察{けいさつ}を呼{よ}んでください","keisatsu o yonde kudasai","Llame a la policía, por favor",""],
  ["気分{きぶん}が悪{わる}いです","kibun ga warui desu","Me siento mal",""],
  ["ここが痛{いた}いです","koko ga itai desu","Me duele aquí","Señalando la parte del cuerpo."],
  ["病院{びょういん}はどこですか","byōin wa doko desu ka","¿Dónde hay un hospital?",""],
  ["薬局{やっきょく}はどこですか","yakkyoku wa doko desu ka","¿Dónde hay una farmacia?",""],
  ["財布{さいふ}をなくしました","saifu o nakushimashita","Perdí la billetera","Pasaporte: パスポート · celular: スマホ."],
  ["Wi-Fiはありますか","waifai wa arimasu ka","¿Hay Wi-Fi?",""],
  ["充電{じゅうでん}できますか","jūden dekimasu ka","¿Puedo cargar el celular?",""]
 ],
 o:[
  ["どうしましたか","dō shimashita ka","¿Qué le pasó?",""],
  ["どこが痛{いた}いですか","doko ga itai desu ka","¿Dónde le duele?",""],
  ["落{お}ち着{つ}いてください","ochitsuite kudasai","Cálmese, por favor",""],
  ["こちらへどうぞ","kochira e dōzo","Venga por aquí, por favor",""]
 ],
 v:[
  ["危険{きけん}","kiken","Peligro",""],
  ["避難場所{ひなんばしょ}","hinan basho","Lugar de evacuación",""],
  ["地震{じしん}","jishin","Terremoto",""],
  ["忘{わす}れ物{もの}","wasuremono","Objetos olvidados","Los objetos perdidos suelen aparecer: pregunta en la estación."]
 ],
 tips:["Si hay un sismo: aléjate de ventanas, protégete bajo una mesa y sigue a la gente hacia el 避難場所.","Lleva una tarjeta con tu alergia, medicamentos y la dirección del hotel en japonés.","La app oficial «Safety tips» (Agencia de Turismo de Japón) avisa de sismos y alertas en varios idiomas, entre ellos el español."]}
];

// Sitios útiles para el viaje: [nombre, url, uso]
VIAJE.resources = [
 ["Japan National Tourism Organization","https://www.japan.travel/es/","Guía oficial de turismo en español: transporte, Wi-Fi, dinero y seguridad."],
 ["japan-guide.com","https://www.japan-guide.com/","Guía práctica en inglés: trenes, tarjetas IC, costumbres y Yokohama."],
 ["Yokohama Official Visitors Guide","https://www.yokohamajapan.com/","Turismo y transporte en Yokohama."]
];
