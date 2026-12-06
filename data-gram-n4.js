// Gramática JLPT N4 — usos, estructura básica, ejemplo y 3 lecturas por estructura (contenido propio)
// Furigana: 漢字{かんじ}. La parte clave de la estructura va entre [corchetes] y se muestra en color.
var GRAM = window.GRAM = window.GRAM || {};
GRAM.N4 = [
{id:"n4-01",p:"〜ことができる",m:"poder / saber hacer",u:["Capacidad: saber o poder hacer algo.","Posibilidad o permiso: en un lugar se puede hacer algo.","Equivale a la forma potencial (話せる), pero suena más formal."],
f:"V-diccionario ＋ [ことができる]",x:"私{わたし}は漢字{かんじ}を三百{さんびゃく}書{か}く[ことができます]。",t:"Puedo escribir trescientos kanji.",q:"ここでは自転車を借りる＿＿できます。",o:["ことが","ものが","ために","ように"],a:0,
r:[{t:"私の特技",f:"私{わたし}はギターを弾{ひ}く[ことができます]。でも、ピアノを弾{ひ}く[ことはできません]。来年{らいねん}、習{なら}いたいです。",e:"Sé tocar la guitarra. Pero no sé tocar el piano. El año que viene quiero aprender.",q:"¿Qué instrumento no sabe tocar?",o:["Guitarra","Piano","Violín"],a:1},
{t:"市立図書館",f:"市立{しりつ}図書館{としょかん}では、本{ほん}を十冊{じゅっさつ}まで借{か}りる[ことができます]。インターネットで予約{よやく}する[こともできます]。",e:"En la biblioteca municipal se pueden pedir prestados hasta diez libros. También se puede reservar por internet.",q:"¿Cuántos libros se pueden pedir?",o:["Cinco","Diez","Quince"],a:1},
{t:"ホテルのサービス",f:"このホテルでは、二十四時間{にじゅうよじかん}温泉{おんせん}に入{はい}る[ことができます]。朝{あさ}ごはんは部屋{へや}で食{た}べる[こともできます]。",e:"En este hotel se puede entrar a las aguas termales las 24 horas. El desayuno también se puede tomar en la habitación.",q:"¿Cuándo se puede usar el onsen?",o:["Solo de noche","Las 24 horas","Solo por la mañana"],a:1}]},

{id:"n4-02",p:"〜たことがある",m:"haber hecho alguna vez (experiencia)",u:["Contar experiencias pasadas.","Negativo: 〜たことがない (nunca he…).","No se usa para cosas muy recientes o cotidianas."],
f:"V-た ＋ [ことがある]",x:"富士山{ふじさん}に登{のぼ}っ[たことがあります]。",t:"He subido al monte Fuji.",q:"すしを食べた＿＿ありますか。",o:["ことが","ものが","ほうが","ときが"],a:0,
r:[{t:"日本の食べ物",f:"私{わたし}はすしを食{た}べ[たことがあります]。でも、納豆{なっとう}は食{た}べ[たことがありません]。においが強{つよ}いそうです。",e:"He comido sushi. Pero nunca he comido natto. Dicen que tiene un olor fuerte.",q:"¿Qué no ha probado nunca?",o:["Sushi","Natto","Ramen"],a:1},
{t:"雪",f:"コロンビアのボゴタは寒{さむ}いですが、雪{ゆき}は降{ふ}りません。だから、私{わたし}は雪{ゆき}を見{み}[たことがありません]。北海道{ほっかいどう}で見{み}たいです。",e:"Bogotá es fría, pero no nieva. Por eso nunca he visto la nieve. Quiero verla en Hokkaidō.",q:"¿Dónde quiere ver la nieve?",o:["En Bogotá","En Hokkaidō","En Tokio"],a:1},
{t:"有名な人",f:"「有名{ゆうめい}な人{ひと}に会{あ}っ[たことがありますか]。」「はい、空港{くうこう}でサッカー選手{せんしゅ}に会{あ}っ[たことがあります]。サインをもらいました。」",e:"«¿Has conocido a alguien famoso?» «Sí, una vez vi a un futbolista en el aeropuerto. Me dio un autógrafo.»",q:"¿Dónde conoció al futbolista?",o:["En un estadio","En el aeropuerto","En un restaurante"],a:1}]},

{id:"n4-03",p:"〜つもりだ",m:"tener la intención de",u:["Planes o intenciones firmes de la propia persona.","Negativo: 〜ないつもりだ (pienso no…).","No se usa para pedir a otros."],
f:"V-diccionario／V-ない ＋ [つもりだ]",x:"来年{らいねん}、日本{にほん}に留学{りゅうがく}する[つもりです]。",t:"Tengo la intención de estudiar en Japón el año que viene.",q:"今年の夏は国へ帰らない＿＿です。",o:["つもり","はず","ため","よう"],a:0,
r:[{t:"夏休みの計画",f:"夏休{なつやす}みはアルバイトをする[つもりです]。お金{かね}をためて、冬{ふゆ}に沖縄{おきなわ}へ旅行{りょこう}する[つもりです]。",e:"En las vacaciones de verano pienso trabajar medio tiempo. Pienso ahorrar dinero e ir de viaje a Okinawa en invierno.",q:"¿Qué piensa hacer en invierno?",o:["Trabajar","Viajar a Okinawa","Estudiar"],a:1},
{t:"たばこ",f:"父{ちち}は「来月{らいげつ}からたばこを吸{す}わない[つもりだ]」と言{い}いました。でも、もう三回目{さんかいめ}です。",e:"Mi padre dijo: «A partir del mes que viene pienso no fumar». Pero ya es la tercera vez.",q:"¿Cuántas veces lo ha dicho?",o:["Una","Dos","Tres"],a:2},
{t:"卒業のあと",f:"大学{だいがく}を卒業{そつぎょう}したら、建設{けんせつ}会社{がいしゃ}で働{はたら}く[つもりです]。将来{しょうらい}は橋{はし}を作{つく}る仕事{しごと}がしたいです。",e:"Cuando me gradúe, pienso trabajar en una constructora. En el futuro quiero un trabajo construyendo puentes.",q:"¿Qué quiere construir en el futuro?",o:["Casas","Puentes","Carreteras"],a:1}]},

{id:"n4-04",p:"〜(よ)うと思う",m:"pensar hacer (decisión)",u:["Forma volitiva + と思う: decisión o plan propio.","〜(よ)うと思っている: plan que se mantiene desde hace tiempo.","Más suave y personal que つもり."],
f:"V-volitivo ＋ [と思う]",x:"週末{しゅうまつ}は家{いえ}でゆっくりしよう[と思{おも}います]。",t:"Pienso descansar en casa el fin de semana.",q:"新しいパソコンを買お＿＿思っています。",o:["うと","かと","ても","ては"],a:0,
r:[{t:"新しい趣味",f:"最近{さいきん}、運動{うんどう}不足{ぶそく}です。それで、毎朝{まいあさ}走{はし}ろう[と思{おも}います]。まず、新{あたら}しい靴{くつ}を買{か}おう[と思{おも}います]。",e:"Últimamente hago poco ejercicio. Por eso pienso correr todas las mañanas. Primero pienso comprar zapatos nuevos.",q:"¿Qué va a comprar primero?",o:["Ropa deportiva","Zapatos nuevos","Una bicicleta"],a:1},
{t:"引っ越し",f:"今{いま}のアパートは駅{えき}から遠{とお}いです。だから、来月{らいげつ}引{ひ}っ越{こ}そう[と思{おも}っています]。駅{えき}の近{ちか}くの部屋{へや}を探{さが}しています。",e:"Mi apartamento actual está lejos de la estación. Por eso pienso mudarme el mes que viene. Estoy buscando un cuarto cerca de la estación.",q:"¿Por qué quiere mudarse?",o:["Es caro","Está lejos de la estación","Es pequeño"],a:1},
{t:"日本語能力試験",f:"十二月{じゅうにがつ}に日本語{にほんご}能力{のうりょく}試験{しけん}を受{う}けよう[と思{おも}います]。毎日{まいにち}一時間{いちじかん}、文法{ぶんぽう}を勉強{べんきょう}しよう[と思{おも}います]。",e:"Pienso presentar el examen de japonés en diciembre. Pienso estudiar gramática una hora cada día.",q:"¿Cuándo es el examen?",o:["En julio","En diciembre","En marzo"],a:1}]},

{id:"n4-05",p:"〜たら",m:"si / cuando (condición, después de)",u:["Condición hipotética: «si…».","Algo que pasará después de otra cosa: «cuando (termine)…».","Descubrimiento en pasado: 〜たら、〜た (al hacer…, resultó que…)."],
f:"V-た／Adj-かった ＋ [ら]",x:"雨{あめ}が降{ふ}っ[たら]、試合{しあい}は中止{ちゅうし}です。",t:"Si llueve, el partido se cancela.",q:"駅に着い＿＿、電話してください。",o:["たら","ても","ながら","のに"],a:0,
r:[{t:"着いたら",f:"空港{くうこう}に着{つ}い[たら]、メッセージを送{おく}ってください。私{わたし}が車{くるま}で迎{むか}えに行{い}きます。",e:"Cuando llegues al aeropuerto, envíame un mensaje. Yo iré a buscarte en coche.",q:"¿Qué debe hacer al llegar?",o:["Tomar un taxi","Enviar un mensaje","Esperar en el hotel"],a:1},
{t:"宝くじ",f:"もし宝{たから}くじが当{あ}たっ[たら]、世界中{せかいじゅう}を旅行{りょこう}したいです。それから、両親{りょうしん}に家{いえ}を買{か}ってあげたいです。",e:"Si me tocara la lotería, querría viajar por todo el mundo. Y luego querría comprarles una casa a mis padres.",q:"¿Qué querría comprar a sus padres?",o:["Un coche","Una casa","Un viaje"],a:1},
{t:"窓を開けたら",f:"朝{あさ}、窓{まど}を開{あ}け[たら]、外{そと}は真{ま}っ白{しろ}でした。夜{よる}の間{あいだ}に雪{ゆき}が降{ふ}ったのです。",e:"Por la mañana, al abrir la ventana, afuera todo estaba blanco. Había nevado durante la noche.",q:"¿Qué descubrió al abrir la ventana?",o:["Que llovía","Que había nevado","Que hacía sol"],a:1}]},

{id:"n4-06",p:"〜ば",m:"si (condicional)",u:["Condición general o hipotética: «si A, entonces B».","Consejos: 〜ばいい (basta con…, deberías…).","Con adjetivos い: 〜ければ; sustantivos: 〜なら."],
f:"V-[ば] ／ Adj-[ければ]",x:"もっと練習{れんしゅう}すれ[ば]、上手{じょうず}になります。",t:"Si practicas más, mejorarás.",q:"安けれ＿＿、買いたいです。",o:["ば","と","たら","て"],a:0,
r:[{t:"どうすればいいですか",f:"「漢字{かんじ}が覚{おぼ}えられません。どうすれ[ば]いいですか。」「毎日{まいにち}少{すこ}しずつ書{か}け[ば]、覚{おぼ}えられますよ。」",e:"«No consigo memorizar los kanji. ¿Qué debo hacer?» «Si escribes un poco cada día, podrás memorizarlos.»",q:"¿Qué le aconsejan?",o:["Escribir un poco cada día","Leer mucho una vez","Ver películas"],a:0},
{t:"天気がよければ",f:"あした天気{てんき}がよけれ[ば]、山{やま}に登{のぼ}ります。雨{あめ}が降{ふ}れ[ば]、家{いえ}で映画{えいが}を見{み}ます。",e:"Si mañana hace buen tiempo, subiré a la montaña. Si llueve, veré una película en casa.",q:"¿Qué hará si llueve?",o:["Subir la montaña","Ver una película en casa","Ir de compras"],a:1},
{t:"安全な道",f:"この道{みち}をまっすぐ行{い}け[ば]、駅{えき}に着{つ}きます。でも、夜{よる}は暗{くら}いですから、大{おお}きい道{みち}を通{とお}れ[ば]安全{あんぜん}です。",e:"Si sigues recto por esta calle, llegas a la estación. Pero de noche está oscura, así que es más seguro ir por la calle grande.",q:"¿Por qué conviene la calle grande de noche?",o:["Es más corta","Es más segura","Hay tiendas"],a:1}]},

{id:"n4-07",p:"〜と",m:"si / cuando (consecuencia natural)",u:["Resultado automático o natural: «siempre que A, pasa B».","Instrucciones y direcciones: 右に曲がると、…","No se usa con deseos, pedidos ni invitaciones en la segunda parte."],
f:"V-diccionario／V-ない ＋ [と]、resultado",x:"春{はる}になる[と]、桜{さくら}が咲{さ}きます。",t:"Cuando llega la primavera, florecen los cerezos.",q:"このボタンを押す＿＿、水が出ます。",o:["と","ば","たら","ので"],a:0,
r:[{t:"道案内",f:"この道{みち}をまっすぐ行{い}く[と]、銀行{ぎんこう}があります。銀行{ぎんこう}の角{かど}を右{みぎ}に曲{ま}がる[と]、左{ひだり}に病院{びょういん}が見{み}えます。",e:"Si sigue recto por esta calle, hay un banco. Si gira a la derecha en la esquina del banco, verá el hospital a la izquierda.",q:"¿Dónde está el hospital?",o:["A la derecha","A la izquierda","Frente al banco"],a:1},
{t:"冬の朝",f:"冬{ふゆ}になる[と]、朝{あさ}起{お}きるのがつらいです。外{そと}に出{で}る[と]、耳{みみ}が痛{いた}くなります。",e:"Cuando llega el invierno, cuesta levantarse por la mañana. Al salir afuera, duelen las orejas.",q:"¿Qué pasa al salir en invierno?",o:["Duelen las orejas","Da sueño","Da hambre"],a:0},
{t:"自動販売機",f:"お金{かね}を入{い}れてボタンを押{お}す[と]、飲{の}み物{もの}が出{で}てきます。おつりがある[と]、下{した}から出{で}てきます。",e:"Si metes dinero y aprietas el botón, sale la bebida. Si hay cambio, sale por abajo.",q:"¿Por dónde sale el cambio?",o:["Por arriba","Por abajo","No da cambio"],a:1}]},

{id:"n4-08",p:"〜ながら",m:"mientras (dos acciones a la vez)",u:["El mismo sujeto hace dos acciones al mismo tiempo.","La acción principal va al final de la oración.","Se forma con la raíz de ます + ながら."],
f:"V1-(raíz ます) ＋ [ながら]、V2",x:"音楽{おんがく}を聞{き}き[ながら]、勉強{べんきょう}します。",t:"Estudio mientras escucho música.",q:"テレビを見＿＿、ご飯を食べます。",o:["ながら","てから","まえに","たら"],a:0,
r:[{t:"アルバイト",f:"兄{あに}は大学{だいがく}に通{かよ}い[ながら]、レストランでアルバイトをしています。忙{いそが}しいですが、楽{たの}しいそうです。",e:"Mi hermano trabaja medio tiempo en un restaurante mientras va a la universidad. Está ocupado, pero dice que se divierte.",q:"¿Dónde trabaja el hermano?",o:["En una tienda","En un restaurante","En un hotel"],a:1},
{t:"歩きスマホ",f:"スマホを見{み}[ながら]歩{ある}くのは危{あぶ}ないです。前{まえ}を見{み}[ながら]、ゆっくり歩{ある}きましょう。",e:"Es peligroso caminar mirando el celular. Caminemos despacio mirando hacia adelante.",q:"¿Qué es peligroso?",o:["Caminar mirando el celular","Correr","Hablar en voz alta"],a:0},
{t:"日本語の練習",f:"私{わたし}は料理{りょうり}を作{つく}り[ながら]、日本語{にほんご}のポッドキャストを聞{き}きます。声{こえ}を出{だ}し[ながら]、まねをします。",e:"Escucho podcasts en japonés mientras cocino. Los imito mientras hablo en voz alta.",q:"¿Qué hace mientras cocina?",o:["Ver la tele","Escuchar podcasts en japonés","Llamar a amigos"],a:1}]},

{id:"n4-09",p:"〜し、〜し",m:"y además (enumerar razones)",u:["Enumera razones o características (no necesariamente todas).","Suele implicar una conclusión: 〜し、〜し、だから…","Puede usarse una sola vez: 〜し、…"],
f:"Forma simple ＋ [し]、forma simple ＋ [し]",x:"この店{みせ}は安{やす}い[し]、おいしい[し]、よく来{き}ます。",t:"Esta tienda es barata y además rica, así que vengo a menudo.",q:"今日は雨だ＿＿、寒いし、出かけたくない。",o:["し","と","ば","が"],a:0,
r:[{t:"私の町",f:"私{わたし}の町{まち}は静{しず}かだ[し]、緑{みどり}も多{おお}い[し]、とても住{す}みやすいです。でも、駅{えき}から少{すこ}し遠{とお}いです。",e:"Mi barrio es tranquilo, tiene mucho verde y es muy fácil vivir ahí. Pero está un poco lejos de la estación.",q:"¿Cuál es el inconveniente del barrio?",o:["Es ruidoso","Está lejos de la estación","Es caro"],a:1},
{t:"今日は休みたい",f:"今日{きょう}は頭{あたま}も痛{いた}い[し]、熱{ねつ}もある[し]、会社{かいしゃ}を休{やす}みます。病院{びょういん}へ行{い}こうと思{おも}います。",e:"Hoy me duele la cabeza y además tengo fiebre, así que faltaré al trabajo. Pienso ir al hospital.",q:"¿Por qué falta al trabajo?",o:["Por dolor de cabeza y fiebre","Por un viaje","Por la lluvia"],a:0},
{t:"田中さん",f:"田中{たなか}さんは頭{あたま}もいい[し]、親切{しんせつ}だ[し]、みんなに人気{にんき}があります。スポーツも上手{じょうず}です。",e:"Tanaka es inteligente y además amable, así que es popular entre todos. También es bueno en deportes.",q:"¿Cómo es Tanaka?",o:["Inteligente y amable","Serio y callado","Perezoso"],a:0}]},

{id:"n4-10",p:"〜そうだ（様子）",m:"parece que… (por lo que se ve)",u:["Impresión basada en lo que se ve: おいしそう, 雨が降りそう.","Con verbos: algo está a punto de pasar.","Excepciones: いい→よさそう, ない→なさそう."],
f:"V-(raíz ます)／Adj (sin い／な) ＋ [そうだ]",x:"このケーキはおいし[そうです]ね。",t:"Este pastel se ve delicioso.",q:"空が暗いですね。雨が降り＿＿です。",o:["そう","よう","らしい","はず"],a:0,
r:[{t:"空を見て",f:"空{そら}が暗{くら}くなってきました。今{いま}にも雨{あめ}が降{ふ}り[そうです]。傘{かさ}を持{も}って行{い}きましょう。",e:"El cielo se ha oscurecido. Parece que va a llover en cualquier momento. Llevemos paraguas.",q:"¿Qué proponen?",o:["Quedarse en casa","Llevar paraguas","Tomar un taxi"],a:1},
{t:"ケーキ屋",f:"駅{えき}の前{まえ}に新{あたら}しいケーキ屋{や}ができました。窓{まど}から見{み}ると、どのケーキもおいし[そうです]。でも、ちょっと高{たか}[そうです]。",e:"Abrieron una pastelería nueva frente a la estación. Vistos desde la ventana, todos los pasteles parecen deliciosos. Pero parecen un poco caros.",q:"¿Qué impresión dan los pasteles?",o:["Baratos y feos","Ricos pero caros","Pequeños"],a:1},
{t:"元気がない",f:"今日{きょう}の木村{きむら}さんは元気{げんき}がなさ[そうです]。顔{かお}も眠{ねむ}[そうです]。きのう遅{おそ}くまで働{はたら}いたのかもしれません。",e:"Hoy Kimura parece desanimado. También tiene cara de sueño. Quizás trabajó hasta tarde ayer.",q:"¿Cómo se ve Kimura?",o:["Contento","Desanimado y con sueño","Enfadado"],a:1}]},

{id:"n4-11",p:"〜そうだ（伝聞）",m:"dicen que… (información oída)",u:["Transmitir información que uno oyó o leyó.","Fuente: 〜によると (según…).","Va después de la forma simple completa (降るそうだ, 高いそうだ)."],
f:"Forma simple ＋ [そうだ]",x:"天気{てんき}予報{よほう}によると、あしたは雪{ゆき}が降{ふ}る[そうです]。",t:"Según el pronóstico, mañana va a nevar.",q:"ニュースによると、電車が止まっている＿＿です。",o:["そう","よう","みたい","はず"],a:0,
r:[{t:"天気予報",f:"天気{てんき}予報{よほう}によると、あしたは台風{たいふう}が来{く}る[そうです]。電車{でんしゃ}も止{と}まるかもしれない[そうです]。",e:"Según el pronóstico del tiempo, mañana llega un tifón. Dicen que puede que también paren los trenes.",q:"¿Qué llega mañana?",o:["Nieve","Un tifón","Un terremoto"],a:1},
{t:"新しいレストラン",f:"友{とも}だちの話{はなし}では、駅{えき}の近{ちか}くのラーメン屋{や}はとてもおいしい[そうです]。いつも一時間{いちじかん}ぐらい並{なら}ぶ[そうです]。",e:"Según mi amigo, el restaurante de ramen cerca de la estación es muy rico. Dicen que siempre hay que hacer fila como una hora.",q:"¿Cuánto hay que esperar?",o:["Diez minutos","Una hora","No hay fila"],a:1},
{t:"先生の話",f:"山田{やまだ}先生{せんせい}は若{わか}いころ、アメリカに住{す}んでいた[そうです]。だから英語{えいご}がとても上手{じょうず}だ[そうです]。",e:"Dicen que el profesor Yamada vivió en Estados Unidos de joven. Por eso dicen que habla muy bien inglés.",q:"¿Dónde vivió el profesor de joven?",o:["En Inglaterra","En Estados Unidos","En Australia"],a:1}]},

{id:"n4-12",p:"〜ようだ／〜みたいだ",m:"parece que (deducción)",u:["Deducción a partir de varias pistas.","みたいだ es la versión coloquial de ようだ.","Comparación: 夢のようだ (es como un sueño)."],
f:"Forma simple (Nの／Adj-な) ＋ [ようだ]／[みたいだ]",x:"だれかが来{き}た[ようです]。",t:"Parece que vino alguien.",q:"電気が消えています。だれもいない＿＿です。",o:["よう","そう","ため","はず"],a:0,
r:[{t:"隣の部屋",f:"隣{となり}の部屋{へや}から音楽{おんがく}が聞{き}こえます。隣{となり}の人{ひと}が帰{かえ}ってきた[ようです]。今日{きょう}はパーティーをしている[みたいです]。",e:"Se oye música en el cuarto de al lado. Parece que el vecino volvió. Parece que hoy está haciendo una fiesta.",q:"¿Qué deduce?",o:["Que el vecino se mudó","Que el vecino hace una fiesta","Que no hay nadie"],a:1},
{t:"かぜ",f:"のどが痛{いた}いし、少{すこ}し熱{ねつ}もあります。かぜをひいた[ようです]。今日{きょう}は早{はや}く寝{ね}ます。",e:"Me duele la garganta y tengo un poco de fiebre. Parece que me resfrié. Hoy me acostaré temprano.",q:"¿Qué cree que le pasa?",o:["Está resfriado","Tiene hambre","Está cansado de trabajar"],a:0},
{t:"夢のよう",f:"初{はじ}めて日本{にほん}に来{き}て、本当{ほんとう}に夢{ゆめ}の[ようです]。京都{きょうと}の町{まち}は昔{むかし}の映画{えいが}[みたいです]。",e:"Es la primera vez que vengo a Japón y de verdad es como un sueño. Las calles de Kioto parecen de una película antigua.",q:"¿A qué compara las calles de Kioto?",o:["A un sueño","A una película antigua","A su ciudad"],a:1}]},

{id:"n4-13",p:"〜てしまう",m:"acabar de hacer / hacer sin querer (lamento)",u:["Completar algo por completo.","Algo que pasó sin querer o se lamenta.","Coloquial: 〜ちゃう／〜じゃう."],
f:"V-て ＋ [しまう]",x:"電車{でんしゃ}に傘{かさ}を忘{わす}れ[てしまいました]。",t:"Se me olvidó el paraguas en el tren.",q:"宿題はもう全部やって＿＿。",o:["しまいました","おきました","みました","いきました"],a:0,
r:[{t:"忘れ物",f:"きのう、電車{でんしゃ}にかばんを忘{わす}れ[てしまいました]。中{なか}にパスポートが入{はい}っていたので、とても困{こま}りました。駅{えき}の人{ひと}が見{み}つけてくれました。",e:"Ayer se me olvidó el bolso en el tren. Dentro estaba el pasaporte, así que tuve un gran problema. El personal de la estación lo encontró.",q:"¿Quién encontró el bolso?",o:["Un amigo","El personal de la estación","La policía"],a:1},
{t:"全部食べた",f:"妹{いもうと}のケーキを全部{ぜんぶ}食{た}べ[てしまいました]。妹{いもうと}はとても怒{おこ}っています。あした新{あたら}しいのを買{か}ってあげます。",e:"Me comí todo el pastel de mi hermana menor. Mi hermana está muy enfadada. Mañana le compraré uno nuevo.",q:"¿Cómo está la hermana?",o:["Contenta","Muy enfadada","Triste"],a:1},
{t:"一日で",f:"おもしろかったので、この小説{しょうせつ}を一日{いちにち}で読{よ}ん[でしまいました]。次{つぎ}の本{ほん}も早{はや}く読{よ}みたいです。",e:"Como era interesante, terminé esta novela en un día. Quiero leer pronto el siguiente libro.",q:"¿En cuánto tiempo leyó la novela?",o:["Un día","Una semana","Un mes"],a:0}]},

{id:"n4-14",p:"〜ておく",m:"hacer algo de antemano / dejar hecho",u:["Preparar algo para el futuro.","Dejar algo en un estado: 窓を開けておく.","Coloquial: 〜とく."],
f:"V-て ＋ [おく]",x:"会議{かいぎ}の前{まえ}に資料{しりょう}をコピーし[ておきます]。",t:"Antes de la reunión dejaré copiados los documentos.",q:"旅行の前にホテルを予約して＿＿。",o:["おきます","しまいます","みます","あります"],a:0,
r:[{t:"旅行の準備",f:"来週{らいしゅう}、日本{にほん}へ行{い}きます。ホテルはもう予約{よやく}し[ておきました]。お金{かね}も円{えん}に替{か}え[ておきます]。",e:"La semana que viene voy a Japón. Ya dejé reservado el hotel. También cambiaré dinero a yenes con anticipación.",q:"¿Qué ya hizo?",o:["Cambiar dinero","Reservar el hotel","Comprar regalos"],a:1},
{t:"パーティーの前",f:"今晩{こんばん}、友{とも}だちが来{き}ます。飲{の}み物{もの}を冷蔵庫{れいぞうこ}に入{い}れ[ておきました]。部屋{へや}も掃除{そうじ}し[ておきます]。",e:"Esta noche vienen amigos. Dejé las bebidas en la nevera. También limpiaré el cuarto antes.",q:"¿Dónde dejó las bebidas?",o:["En la mesa","En la nevera","En la cocina"],a:1},
{t:"発表の準備",f:"あしたは発表{はっぴょう}です。スライドを確認{かくにん}し[ておきます]。質問{しつもん}の答{こた}えも考{かんが}え[ておきます]。",e:"Mañana es la presentación. Revisaré las diapositivas antes. También pensaré de antemano las respuestas a las preguntas.",q:"¿Qué más prepara?",o:["Respuestas a preguntas","Regalos","La comida"],a:0}]},

{id:"n4-15",p:"〜てみる",m:"probar a hacer / intentar",u:["Hacer algo para ver cómo es.","Pedir que alguien pruebe: 〜てみてください.","Deseo: 〜てみたい (me gustaría probar)."],
f:"V-て ＋ [みる]",x:"この服{ふく}を着{き}[てみても]いいですか。",t:"¿Puedo probarme esta ropa?",q:"おいしいですよ。食べて＿＿ください。",o:["みて","おいて","しまって","いて"],a:0,
r:[{t:"納豆",f:"日本人{にほんじん}の友{とも}だちに「納豆{なっとう}を食{た}べ[てみて]」と言{い}われました。食{た}べ[てみたら]、思{おも}ったよりおいしかったです。",e:"Un amigo japonés me dijo: «Prueba el natto». Lo probé y estaba más rico de lo que pensaba.",q:"¿Qué le pareció el natto?",o:["Horrible","Más rico de lo esperado","Muy picante"],a:1},
{t:"着物",f:"京都{きょうと}で着物{きもの}を着{き}[てみました]。少{すこ}し苦{くる}しかったですが、写真{しゃしん}をたくさん撮{と}りました。また着{き}[てみたいです]。",e:"En Kioto me probé un kimono. Estaba un poco apretado, pero saqué muchas fotos. Quiero volver a ponérmelo.",q:"¿Cómo se sentía con el kimono?",o:["Muy cómodo","Un poco apretado","Con frío"],a:1},
{t:"新しいアプリ",f:"日本語{にほんご}を勉強{べんきょう}するアプリを使{つか}っ[てみました]。ゲームのようで楽{たの}しいです。みなさんもやっ[てみてください]。",e:"Probé una aplicación para estudiar japonés. Es divertida, como un juego. Pruébenla ustedes también.",q:"¿Cómo es la aplicación?",o:["Difícil","Como un juego","Aburrida"],a:1}]},

{id:"n4-16",p:"〜てもらう／〜てくれる",m:"recibir un favor",u:["〜てもらう: yo recibo el favor de alguien (alguien に).","〜てくれる: alguien me hace un favor (alguien が).","〜てあげる: yo hago un favor a otro."],
f:"Persona [に] V-て [もらう] ／ Persona [が] V-て [くれる]",x:"友{とも}だちに駅{えき}まで送{おく}っ[てもらいました]。",t:"Mi amigo me llevó hasta la estación.",q:"母が弁当を作って＿＿。",o:["くれました","もらいました","あげました","おきました"],a:0,
r:[{t:"引っ越しの日",f:"引{ひ}っ越{こ}しの日{ひ}、友{とも}だち[が]三人{さんにん}手伝{てつだ}いに来{き}[てくれました]。重{おも}い机{つくえ}も運{はこ}ん[でもらいました]。お礼{れい}に晩{ばん}ごはんをごちそうしました。",e:"El día de la mudanza, tres amigos vinieron a ayudarme. También me cargaron el escritorio pesado. Como agradecimiento les invité a cenar.",q:"¿Cómo les agradeció?",o:["Con dinero","Invitándoles a cenar","Con un regalo"],a:1},
{t:"日本語の先生",f:"日本人{にほんじん}の友{とも}だち[に]作文{さくぶん}を直{なお}し[てもらいました]。友{とも}だちは間違{まちが}いをていねいに説明{せつめい}し[てくれました]。",e:"Le pedí a un amigo japonés que me corrigiera la redacción. Mi amigo me explicó los errores con cuidado.",q:"¿Qué hizo el amigo?",o:["Escribió la redacción","Corrigió y explicó los errores","Tradujo el texto"],a:1},
{t:"誕生日",f:"誕生日{たんじょうび}に、父{ちち}[が]時計{とけい}を買{か}っ[てくれました]。私{わたし}は父{ちち}に料理{りょうり}を作{つく}っ[てあげました]。",e:"En mi cumpleaños, mi padre me compró un reloj. Yo le preparé comida a mi padre.",q:"¿Qué recibió de su padre?",o:["Un libro","Un reloj","Ropa"],a:1}]},

{id:"n4-17",p:"〜なければならない",m:"tener que / deber",u:["Obligación o necesidad.","Coloquial: 〜なきゃ／〜なくちゃ.","Variante: 〜なければいけない (obligación más personal)."],
f:"V-ない (sin い) ＋ [ければならない]",x:"あしたまでにレポートを出{だ}さ[なければなりません]。",t:"Tengo que entregar el informe para mañana.",q:"薬を一日三回飲ま＿＿。",o:["なければなりません","なくてもいいです","てはいけません","てもいいです"],a:0,
r:[{t:"忙しい一週間",f:"今週{こんしゅう}は忙{いそが}しいです。月曜日{げつようび}までにレポートを書{か}か[なければなりません]。水曜日{すいようび}には試験{しけん}の勉強{べんきょう}もし[なければなりません]。",e:"Esta semana estoy ocupado. Tengo que escribir el informe para el lunes. El miércoles también tengo que estudiar para el examen.",q:"¿Para cuándo es el informe?",o:["El lunes","El miércoles","El viernes"],a:0},
{t:"ビザ",f:"日本{にほん}で働{はたら}くには、ビザを取{と}ら[なければなりません]。大使館{たいしかん}に書類{しょるい}を出{だ}さ[なければなりません]。",e:"Para trabajar en Japón hay que obtener visa. Hay que presentar documentos en la embajada.",q:"¿Dónde se presentan los documentos?",o:["En el aeropuerto","En la embajada","En la universidad"],a:1},
{t:"ゴミの日",f:"日本{にほん}では、ゴミを分{わ}け[なければなりません]。燃{も}えるゴミは火曜日{かようび}と金曜日{きんようび}に出{だ}さ[なければなりません]。",e:"En Japón hay que separar la basura. La basura combustible hay que sacarla los martes y viernes.",q:"¿Qué días se saca la basura combustible?",o:["Lunes y jueves","Martes y viernes","Sábado"],a:1}]},

{id:"n4-18",p:"〜なくてもいい",m:"no tener que / no hace falta",u:["Ausencia de obligación.","Responde a 〜なければなりませんか.","Variante: 〜なくても大丈夫です."],
f:"V-ない (sin い) ＋ [くてもいい]",x:"あしたは来{こ}[なくてもいいです]。",t:"Mañana no hace falta que vengas.",q:"靴を脱が＿＿ですよ。",o:["なくてもいい","なければならない","てはいけない","ないでください"],a:0,
r:[{t:"日曜日",f:"日曜日{にちようび}は会社{かいしゃ}が休{やす}みですから、早{はや}く起{お}き[なくてもいいです]。ゆっくり寝{ね}られます。",e:"Como el domingo la empresa cierra, no hace falta levantarse temprano. Puedo dormir tranquilo.",q:"¿Por qué no tiene que madrugar?",o:["Está enfermo","La empresa cierra el domingo","Trabaja desde casa"],a:1},
{t:"美術館",f:"この美術館{びじゅつかん}は子{こ}どもはお金{かね}を払{はら}わ[なくてもいいです]。でも、大人{おとな}は千円{せんえん}払{はら}わなければなりません。",e:"En este museo los niños no tienen que pagar. Pero los adultos tienen que pagar mil yenes.",q:"¿Cuánto pagan los adultos?",o:["Nada","Mil yenes","Dos mil yenes"],a:1},
{t:"日本語で",f:"「レポートは日本語{にほんご}で書{か}かなければなりませんか。」「いいえ、日本語{にほんご}で書{か}か[なくてもいいです]。英語{えいご}でも大丈夫{だいじょうぶ}です。」",e:"«¿Hay que escribir el informe en japonés?» «No, no hace falta escribirlo en japonés. En inglés también está bien.»",q:"¿En qué idioma se puede escribir?",o:["Solo japonés","Japonés o inglés","Solo inglés"],a:1}]},

{id:"n4-19",p:"〜られる（受身）",m:"voz pasiva / ser afectado por",u:["Pasiva directa: 先生にほめられた (fui elogiado por el profesor).","Pasiva de molestia: 雨に降られた (me cayó la lluvia encima).","Hechos generales: この寺は700年前に建てられた."],
f:"Persona [に] V-[(ら)れる]",x:"先生{せんせい}にほめ[られました]。",t:"El profesor me elogió.",q:"弟にケーキを食べ＿＿。",o:["られました","させました","ました","ています"],a:0,
r:[{t:"雨に降られた",f:"きのう、傘{かさ}を持{も}たずに出{で}かけたら、雨{あめ}に降{ふ}ら[れました]。服{ふく}がぬれて、かぜをひいてしまいました。",e:"Ayer salí sin paraguas y me agarró la lluvia. Se me mojó la ropa y me resfrié.",q:"¿Qué le pasó después?",o:["Se resfrió","Perdió el tren","Compró un paraguas"],a:0},
{t:"古いお寺",f:"このお寺{てら}は八百年{はっぴゃくねん}前{まえ}に建{た}て[られました]。毎年{まいとし}たくさんの観光客{かんこうきゃく}に訪{おとず}れ[られています]。",e:"Este templo fue construido hace ochocientos años. Cada año lo visitan muchos turistas.",q:"¿Cuándo se construyó el templo?",o:["Hace 80 años","Hace 800 años","Hace 8000 años"],a:1},
{t:"電車で",f:"満員{まんいん}電車{でんしゃ}で足{あし}を踏{ふ}ま[れました]。それに、隣{となり}の人{ひと}に大{おお}きい声{こえ}で電話{でんわ}をさ[れて]、とても疲{つか}れました。",e:"En el tren lleno me pisaron el pie. Además, la persona de al lado habló por teléfono en voz alta, y quedé muy cansado.",q:"¿Qué le pasó en el tren?",o:["Le pisaron el pie","Le robaron","Se durmió"],a:0}]},

{id:"n4-20",p:"〜させる（使役）",m:"hacer que / dejar que (causativo)",u:["Obligar a alguien a hacer algo: 子どもに野菜を食べさせる.","Permitir: 好きなことをさせる.","Pedir permiso con cortesía: 〜させてください (permítame…)."],
f:"Persona [に／を] V-[(さ)せる]",x:"母{はは}は弟{おとうと}に部屋{へや}を掃除{そうじ}[させました]。",t:"Mi madre hizo que mi hermano limpiara su cuarto.",q:"少し考え＿＿ください。",o:["させて","られて","て","ないで"],a:0,
r:[{t:"子どものころ",f:"子{こ}どものころ、母{はは}は毎日{まいにち}私{わたし}にピアノを練習{れんしゅう}[させました]。そのときは嫌{いや}でしたが、今{いま}は感謝{かんしゃ}しています。",e:"De niño, mi madre me hacía practicar piano todos los días. En ese momento no me gustaba, pero ahora lo agradezco.",q:"¿Qué siente ahora?",o:["Odio","Agradecimiento","Indiferencia"],a:1},
{t:"会社で",f:"部長{ぶちょう}は新{あたら}しい社員{しゃいん}に資料{しりょう}を作{つく}ら[せました]。そして、会議{かいぎ}で発表{はっぴょう}さ[せました]。",e:"El jefe hizo que el nuevo empleado preparara los documentos. Y luego hizo que lo presentara en la reunión.",q:"¿Qué hizo el nuevo empleado en la reunión?",o:["Tomó notas","Presentó","Sirvió té"],a:1},
{t:"休ませてください",f:"「すみません、熱{ねつ}があるので、今日{きょう}は休{やす}ま[せてください]。」「わかりました。お大事{だいじ}に。」",e:"«Disculpe, tengo fiebre, así que permítame faltar hoy.» «Entendido. Que se mejore.»",q:"¿Qué pide la persona?",o:["Salir temprano","Faltar hoy","Cambiar de turno"],a:1}]}
];
