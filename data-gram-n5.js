// Gramática JLPT N5 — usos, estructura básica, ejemplo y 3 lecturas por estructura (contenido propio)
// Furigana: 漢字{かんじ}. La parte clave de la estructura va entre [corchetes] y se muestra en color.
var GRAM = window.GRAM = window.GRAM || {};
GRAM.N5 = [
{id:"n5-01",p:"〜は〜です",m:"ser / estar (oración básica)",u:["Presentar el tema de la oración con は (se pronuncia «wa»).","Decir qué es o cómo es algo de forma cortés con です.","Negativo: 〜ではありません / 〜じゃないです."],
f:"N1 [は] N2 [です]",x:"私{わたし}[は]学生{がくせい}[です]。",t:"Soy estudiante.",q:"これ＿＿私の本です。",o:["は","を","に","で"],a:0,
r:[{t:"はじめまして",f:"はじめまして。私{わたし}[は]カイタ[です]。コロンビア人{じん}[です]。大学{だいがく}の学生{がくせい}[です]。どうぞよろしくお願{ねが}いします。",e:"Mucho gusto. Soy Caita. Soy colombiano. Soy estudiante universitario. Encantado de conocerle.",q:"¿De dónde es Caita?",o:["De Japón","De Colombia","De México"],a:1},
{t:"私の先生",f:"これ[は]私{わたし}の先生{せんせい}[です]。先生{せんせい}[は]日本人{にほんじん}[です]。名前{なまえ}[は]山田{やまだ}[です]。山田{やまだ}先生{せんせい}[は]とても親切{しんせつ}[です]。",e:"Este es mi profesor. El profesor es japonés. Se llama Yamada. El profesor Yamada es muy amable.",q:"¿Cómo es el profesor Yamada?",o:["Muy amable","Muy serio","Muy joven"],a:0},
{t:"私の町",f:"私{わたし}の町{まち}[は]ボゴタ[です]。ボゴタ[は]大{おお}きい町{まち}[です]。でも、東京{とうきょう}[は]もっと大{おお}きい[です]。",e:"Mi ciudad es Bogotá. Bogotá es una ciudad grande. Pero Tokio es todavía más grande.",q:"¿Qué ciudad es más grande según el texto?",o:["Bogotá","Tokio","Son iguales"],a:1}]},

{id:"n5-02",p:"〜か",m:"partícula de pregunta",u:["Convertir una oración en pregunta añadiendo か al final.","Con palabras interrogativas: なん、だれ、どこ、いつ + か.","〜か、〜か: ofrecer alternativas («¿A o B?»)."],
f:"Oración cortés ＋ [か]",x:"あの人{ひと}は先生{せんせい}です[か]。",t:"¿Esa persona es profesor?",q:"トイレはどこです＿＿。",o:["か","よ","ね","の"],a:0,
r:[{t:"どこですか",f:"すみません。駅{えき}はどこです[か]。あそこです[か]。ありがとうございます。",e:"Disculpe. ¿Dónde está la estación? ¿Es allá? Muchas gracias.",q:"¿Qué busca la persona?",o:["El baño","La estación","Un hotel"],a:1},
{t:"だれですか",f:"「あの人{ひと}はだれです[か]。」「田中{たなか}さんです。」「田中{たなか}さんは学生{がくせい}です[か]。」「いいえ、会社員{かいしゃいん}です。」",e:"«¿Quién es esa persona?» «Es el señor Tanaka.» «¿Tanaka es estudiante?» «No, es empleado de una empresa.»",q:"¿Qué es Tanaka?",o:["Estudiante","Profesor","Empleado de empresa"],a:2},
{t:"コーヒーですか、お茶ですか",f:"「コーヒーです[か]、お茶{ちゃ}です[か]。」「お茶{ちゃ}をお願{ねが}いします。」「温{あたた}かいお茶{ちゃ}です[か]。」「はい。」",e:"«¿Café o té?» «Té, por favor.» «¿Té caliente?» «Sí.»",q:"¿Qué pide la persona?",o:["Café","Té caliente","Té frío"],a:1}]},

{id:"n5-03",p:"〜の",m:"de (posesión / relación entre sustantivos)",u:["Posesión: 私の本 (mi libro).","Origen o pertenencia: 日本の車, 大学の先生.","Sustituye a un sustantivo ya dicho: これは私のです."],
f:"N1 [の] N2",x:"これは私{わたし}[の]かばんです。",t:"Este es mi bolso.",q:"これは田中さん＿＿傘です。",o:["の","は","が","を"],a:0,
r:[{t:"私のかばん",f:"これは私{わたし}[の]かばんです。かばん[の]中{なか}に、日本語{にほんご}[の]本{ほん}があります。",e:"Este es mi bolso. Dentro del bolso hay un libro de japonés.",q:"¿Qué hay dentro del bolso?",o:["Un libro de japonés","Un paraguas","Comida"],a:0},
{t:"友だちの車",f:"これは友{とも}だち[の]車{くるま}です。日本{にほん}[の]車{くるま}です。色{いろ}は白{しろ}です。",e:"Este es el coche de mi amigo. Es un coche japonés. Es de color blanco.",q:"¿De qué color es el coche?",o:["Negro","Rojo","Blanco"],a:2},
{t:"大学の先生",f:"佐藤{さとう}さんは大学{だいがく}[の]先生{せんせい}です。専門{せんもん}は土木{どぼく}です。佐藤{さとう}さん[の]研究室{けんきゅうしつ}は三階{さんがい}です。",e:"Sato es profesor de la universidad. Su especialidad es ingeniería civil. Su laboratorio está en el tercer piso.",q:"¿En qué piso está el laboratorio?",o:["Primero","Segundo","Tercero"],a:2}]},

{id:"n5-04",p:"〜も",m:"también / tampoco",u:["Sustituye a は, が o を para decir «también».","Con negativo: «tampoco».","Con interrogativo + negativo: なにも〜ない (nada)."],
f:"N [も] 〜",x:"私{わたし}[も]学生{がくせい}です。",t:"Yo también soy estudiante.",q:"田中さんは先生です。山田さん＿＿先生です。",o:["を","に","も","で"],a:2,
r:[{t:"私も学生です",f:"マリアさんは学生{がくせい}です。私{わたし}[も]学生{がくせい}です。マリアさんは二十歳{はたち}です。私{わたし}[も]二十歳{はたち}です。",e:"María es estudiante. Yo también soy estudiante. María tiene veinte años. Yo también tengo veinte.",q:"¿Qué tienen en común?",o:["Son profesores y tienen 30 años","Son estudiantes y tienen 20 años","Viven en Tokio"],a:1},
{t:"雨の日",f:"今日{きょう}は雨{あめ}です。きのう[も]雨{あめ}でした。あした[も]雨{あめ}ですか。",e:"Hoy llueve. Ayer también llovió. ¿Mañana también lloverá?",q:"¿Qué tiempo hizo ayer?",o:["Soleado","Lluvioso","Nevado"],a:1},
{t:"何も食べません",f:"朝{あさ}、私{わたし}は何{なに}[も]食{た}べません。コーヒー[も]飲{の}みません。水{みず}だけ飲{の}みます。",e:"Por la mañana no como nada. Tampoco tomo café. Solo bebo agua.",q:"¿Qué toma por la mañana?",o:["Café","Agua","Nada"],a:1}]},

{id:"n5-05",p:"〜を〜ます",m:"objeto directo + verbo cortés",u:["を marca el objeto directo de la acción (se pronuncia «o»).","〜ます: forma cortés del verbo en presente o futuro.","Negativo: 〜ません."],
f:"N [を] V-[ます]",x:"毎朝{まいあさ}パン[を]食{た}べ[ます]。",t:"Como pan todas las mañanas.",q:"毎晩テレビ＿＿見ます。",o:["が","を","に","へ"],a:1,
r:[{t:"朝ごはん",f:"私{わたし}は毎朝{まいあさ}パン[を]食{た}べ[ます]。それから、コーヒー[を]飲{の}み[ます]。新聞{しんぶん}は読{よ}み[ません]。",e:"Todas las mañanas como pan. Después tomo café. No leo el periódico.",q:"¿Qué no hace por la mañana?",o:["Comer pan","Tomar café","Leer el periódico"],a:2},
{t:"日本語の勉強",f:"夜{よる}、日本語{にほんご}[を]勉強{べんきょう}し[ます]。漢字{かんじ}[を]書{か}き[ます]。CD[を]聞{き}き[ます]。",e:"Por la noche estudio japonés. Escribo kanji. Escucho un CD.",q:"¿Cuándo estudia japonés?",o:["Por la mañana","Al mediodía","Por la noche"],a:2},
{t:"週末",f:"週末{しゅうまつ}、映画{えいが}[を]見{み}[ます]。友{とも}だちに手紙{てがみ}[を]書{か}き[ます]。家{いえ}を掃除{そうじ}し[ます]。",e:"El fin de semana veo una película. Escribo una carta a un amigo. Limpio la casa.",q:"¿A quién le escribe una carta?",o:["A un amigo","A su madre","Al profesor"],a:0}]},

{id:"n5-06",p:"〜に／〜へ行きます",m:"ir / venir / volver a un lugar",u:["に o へ marcan el destino con 行く, 来る, 帰る (へ se pronuncia «e»).","に también marca el momento exacto: 七時に, 月曜日に.","Con 行く + propósito: 買い物に行きます."],
f:"Lugar [に／へ] 行きます・来ます・帰ります",x:"あした、東京{とうきょう}[へ]行{い}きます。",t:"Mañana voy a Tokio.",q:"毎日七時＿＿起きます。",o:["で","を","に","が"],a:2,
r:[{t:"学校へ行きます",f:"私{わたし}は毎日{まいにち}八時{はちじ}[に]学校{がっこう}[へ]行{い}きます。四時{よじ}[に]家{いえ}[へ]帰{かえ}ります。",e:"Voy a la escuela todos los días a las ocho. Vuelvo a casa a las cuatro.",q:"¿A qué hora vuelve a casa?",o:["A las ocho","A las cuatro","A las seis"],a:1},
{t:"日本へ来ました",f:"去年{きょねん}、マイクさんはアメリカから日本{にほん}[に]来{き}ました。今{いま}、大阪{おおさか}に住{す}んでいます。来年{らいねん}アメリカ[へ]帰{かえ}ります。",e:"El año pasado Mike vino a Japón desde Estados Unidos. Ahora vive en Osaka. El año que viene vuelve a Estados Unidos.",q:"¿Dónde vive Mike ahora?",o:["En Estados Unidos","En Tokio","En Osaka"],a:2},
{t:"日曜日",f:"日曜日{にちようび}[に]デパート[へ]買{か}い物{もの}[に]行{い}きます。母{はは}といっしょに行{い}きます。",e:"El domingo voy de compras a los grandes almacenes. Voy con mi madre.",q:"¿Con quién va?",o:["Con su padre","Con su madre","Sola"],a:1}]},

{id:"n5-07",p:"〜で",m:"en (lugar de la acción) / con (medio)",u:["Lugar donde ocurre una acción: 図書館で勉強します.","Medio o herramienta: バスで, はしで, 日本語で.","No se usa para lugares de existencia (ahí va に)."],
f:"Lugar・medio [で] V",x:"図書館{としょかん}[で]本{ほん}を読{よ}みます。",t:"Leo libros en la biblioteca.",q:"バス＿＿大学へ行きます。",o:["で","に","を","が"],a:0,
r:[{t:"図書館で",f:"私{わたし}はいつも図書館{としょかん}[で]勉強{べんきょう}します。図書館{としょかん}は静{しず}かです。家{いえ}[で]は勉強{べんきょう}しません。",e:"Siempre estudio en la biblioteca. La biblioteca es tranquila. En casa no estudio.",q:"¿Dónde no estudia?",o:["En la biblioteca","En casa","En la universidad"],a:1},
{t:"電車で行きます",f:"会社{かいしゃ}まで電車{でんしゃ}[で]行{い}きます。三十分{さんじゅっぷん}かかります。雨{あめ}の日{ひ}はタクシー[で]行{い}きます。",e:"Voy a la oficina en tren. Tarda treinta minutos. Los días de lluvia voy en taxi.",q:"¿Cómo va los días de lluvia?",o:["En tren","En bus","En taxi"],a:2},
{t:"はしで食べます",f:"日本{にほん}では、はし[で]ごはんを食{た}べます。スープはスプーン[で]飲{の}みません。お椀{わん}[で]飲{の}みます。",e:"En Japón se come el arroz con palillos. La sopa no se toma con cuchara. Se bebe del cuenco.",q:"¿Con qué se toma la sopa?",o:["Con cuchara","Directamente del cuenco","Con palillos"],a:1}]},

{id:"n5-08",p:"〜ました／〜ませんでした",m:"pasado cortés (afirmativo / negativo)",u:["V-ました: pasado afirmativo cortés.","V-ませんでした: pasado negativo cortés.","Con sustantivos: 〜でした / 〜ではありませんでした."],
f:"V-[ました] ／ V-[ませんでした]",x:"きのう、映画{えいが}を見{み}[ました]。",t:"Ayer vi una película.",q:"きのうは何も食べ＿＿。",o:["ません","ませんでした","ます","ました"],a:1,
r:[{t:"きのう",f:"きのうは日曜日{にちようび}[でした]。朝{あさ}、公園{こうえん}を散歩{さんぽ}し[ました]。午後{ごご}は勉強{べんきょう}し[ませんでした]。",e:"Ayer fue domingo. Por la mañana paseé por el parque. Por la tarde no estudié.",q:"¿Qué no hizo ayer por la tarde?",o:["Pasear","Estudiar","Comer"],a:1},
{t:"京都旅行",f:"先週{せんしゅう}、京都{きょうと}へ行{い}き[ました]。お寺{てら}をたくさん見{み}[ました]。でも、雨{あめ}で写真{しゃしん}はあまり撮{と}り[ませんでした]。",e:"La semana pasada fui a Kioto. Vi muchos templos. Pero por la lluvia no saqué muchas fotos.",q:"¿Por qué sacó pocas fotos?",o:["Por la lluvia","Porque no tenía cámara","Porque había mucha gente"],a:0},
{t:"パーティー",f:"土曜日{どようび}にパーティーがあり[ました]。友{とも}だちがたくさん来{き}[ました]。でも、田中{たなか}さんは来{き}[ませんでした]。",e:"El sábado hubo una fiesta. Vinieron muchos amigos. Pero Tanaka no vino.",q:"¿Quién no fue a la fiesta?",o:["Los amigos","Tanaka","Nadie faltó"],a:1}]},

{id:"n5-09",p:"〜があります／〜がいます",m:"hay / existe (cosas / seres vivos)",u:["あります: para cosas y plantas.","います: para personas y animales.","Lugar に N が あります／います: «en el lugar hay N»."],
f:"Lugar に N [が あります／います]",x:"机{つくえ}の上{うえ}に本{ほん}[があります]。",t:"Encima del escritorio hay un libro.",q:"公園に子どもが＿＿。",o:["あります","います","です","します"],a:1,
r:[{t:"私の部屋",f:"私{わたし}の部屋{へや}にベッド[があります]。机{つくえ}[もあります]。机{つくえ}の上{うえ}にパソコン[があります]。",e:"En mi cuarto hay una cama. También hay un escritorio. Encima del escritorio hay un computador.",q:"¿Qué hay encima del escritorio?",o:["Una cama","Un computador","Un gato"],a:1},
{t:"公園",f:"家{いえ}の近{ちか}くに公園{こうえん}[があります]。公園{こうえん}に大{おお}きい木{き}[があります]。いつも犬{いぬ}と子{こ}どもたち[がいます]。",e:"Cerca de casa hay un parque. En el parque hay un árbol grande. Siempre hay perros y niños.",q:"¿Qué hay siempre en el parque?",o:["Perros y niños","Gatos","Nadie"],a:0},
{t:"兄弟",f:"私{わたし}は兄{あに}[がいます]。妹{いもうと}[もいます]。でも、姉{あね}[はいません]。",e:"Tengo un hermano mayor. También tengo una hermana menor. Pero no tengo hermana mayor.",q:"¿Qué hermano no tiene?",o:["Hermano mayor","Hermana menor","Hermana mayor"],a:2}]},

{id:"n5-10",p:"〜たいです",m:"querer hacer algo",u:["Expresa el deseo propio de hacer una acción.","Se forma con la raíz de ます + たい (se conjuga como adjetivo い).","Negativo: 〜たくないです. Para otra persona se usa 〜たがっています."],
f:"V-(raíz ます) ＋ [たいです]",x:"日本{にほん}へ行{い}き[たいです]。",t:"Quiero ir a Japón.",q:"冷たい水が飲み＿＿。",o:["たいです","ますです","たです","ないです"],a:0,
r:[{t:"日本へ行きたい",f:"私{わたし}は日本{にほん}へ行{い}き[たいです]。富士山{ふじさん}を見{み}[たいです]。日本{にほん}の料理{りょうり}も食{た}べ[たいです]。",e:"Quiero ir a Japón. Quiero ver el monte Fuji. También quiero probar la comida japonesa.",q:"¿Qué quiere ver?",o:["Tokio","El monte Fuji","Kioto"],a:1},
{t:"疲れました",f:"今日{きょう}はとても疲{つか}れました。何{なに}も食{た}べ[たくないです]。早{はや}く寝{ね}[たいです]。",e:"Hoy estoy muy cansado. No quiero comer nada. Quiero dormir pronto.",q:"¿Qué quiere hacer?",o:["Comer mucho","Dormir pronto","Salir con amigos"],a:1},
{t:"休みの日",f:"今度{こんど}の休{やす}みに海{うみ}へ行{い}き[たいです]。泳{およ}ぎ[たいです]。でも、母{はは}は山{やま}へ行{い}き[たいです]。",e:"En las próximas vacaciones quiero ir al mar. Quiero nadar. Pero mi madre quiere ir a la montaña.",q:"¿Adónde quiere ir la madre?",o:["Al mar","A la montaña","A la ciudad"],a:1}]},

{id:"n5-11",p:"〜ましょう／〜ましょうか",m:"hagamos… / ¿hago…?",u:["〜ましょう: proponer hacer algo juntos («hagamos»).","〜ましょうか: ofrecer ayuda («¿le…?») o proponer con suavidad.","Respuesta típica: ええ、〜ましょう."],
f:"V-(raíz ます) ＋ [ましょう] ／ [ましょうか]",x:"いっしょに帰{かえ}り[ましょう]。",t:"Volvamos juntos.",q:"荷物が重いですね。持ち＿＿。",o:["ましょうか","ませんでした","たいです","ています"],a:0,
r:[{t:"昼ごはん",f:"「もう十二時{じゅうにじ}ですね。昼{ひる}ごはんを食{た}べ[ましょう]。」「ええ、そうし[ましょう]。どこで食{た}べ[ましょうか]。」",e:"«Ya son las doce. Comamos.» «Sí, hagámoslo. ¿Dónde comemos?»",q:"¿Qué hora es?",o:["Las doce","La una","Las once"],a:0},
{t:"手伝いましょうか",f:"「その荷物{にもつ}、重{おも}そうですね。持{も}ち[ましょうか]。」「ありがとうございます。お願{ねが}いします。」",e:"«Ese equipaje parece pesado. ¿Se lo llevo?» «Muchas gracias. Por favor.»",q:"¿Qué ofrece la persona?",o:["Llevar el equipaje","Llamar un taxi","Abrir la puerta"],a:0},
{t:"勉強会",f:"来週{らいしゅう}、試験{しけん}がありますね。土曜日{どようび}にいっしょに勉強{べんきょう}し[ましょう]。図書館{としょかん}で会{あ}い[ましょう]。",e:"La semana que viene hay examen, ¿verdad? Estudiemos juntos el sábado. Nos vemos en la biblioteca.",q:"¿Dónde se van a reunir?",o:["En la cafetería","En la biblioteca","En casa"],a:1}]},

{id:"n5-12",p:"〜てください",m:"por favor, haga…",u:["Pedir algo con cortesía usando la forma て del verbo.","Negativo: 〜ないでください (por favor, no haga…).","Más cortés: 〜てくださいませんか."],
f:"V-[て] ＋ [ください]",x:"ここに名前{なまえ}を書{か}い[てください]。",t:"Por favor, escriba su nombre aquí.",q:"もう少しゆっくり話し＿＿。",o:["てください","ました","たいです","ましょう"],a:0,
r:[{t:"教室で",f:"先生{せんせい}：「みなさん、教科書{きょうかしょ}の十{じゅう}ページを開{ひら}い[てください]。それから、一番{いちばん}の文{ぶん}を読{よ}ん[でください]。」",e:"Profesor: «Todos, abran el libro en la página diez. Después, lean la primera oración.»",q:"¿Qué página deben abrir?",o:["La 1","La 10","La 100"],a:1},
{t:"病院で",f:"「ここで靴{くつ}を脱{ぬ}い[でください]。それから、この紙{かみ}に名前{なまえ}と住所{じゅうしょ}を書{か}い[てください]。」",e:"«Por favor, quítese los zapatos aquí. Después, escriba su nombre y dirección en este papel.»",q:"¿Qué debe escribir?",o:["Su edad","Nombre y dirección","Su número de teléfono"],a:1},
{t:"図書館のルール",f:"図書館{としょかん}では大{おお}きい声{こえ}で話{はな}さ[ないでください]。ここで食{た}べ物{もの}を食{た}べ[ないでください]。本{ほん}は二週間{にしゅうかん}で返{かえ}し[てください]。",e:"En la biblioteca, por favor no hablen en voz alta. No coman aquí. Devuelvan los libros en dos semanas.",q:"¿En cuánto tiempo hay que devolver los libros?",o:["Una semana","Dos semanas","Un mes"],a:1}]},

{id:"n5-13",p:"〜ています",m:"estar haciendo / estado actual",u:["Acción en progreso: いま、雨が降っています.","Estado resultante: 結婚しています, 東京に住んでいます.","Hábito o trabajo: 銀行で働いています."],
f:"V-[て] ＋ [います]",x:"今{いま}、雨{あめ}が降{ふ}っ[ています]。",t:"Ahora está lloviendo.",q:"兄は銀行で働い＿＿。",o:["ています","てください","ましょう","たいです"],a:0,
r:[{t:"今、何をしていますか",f:"今{いま}、父{ちち}は新聞{しんぶん}を読{よ}ん[でいます]。母{はは}は料理{りょうり}を作{つく}っ[ています]。私{わたし}は宿題{しゅくだい}をし[ています]。",e:"Ahora mi padre está leyendo el periódico. Mi madre está cocinando. Yo estoy haciendo la tarea.",q:"¿Qué está haciendo la madre?",o:["Leyendo","Cocinando","Haciendo la tarea"],a:1},
{t:"姉",f:"姉{あね}は結婚{けっこん}し[ています]。今{いま}、横浜{よこはま}に住{す}ん[でいます]。病院{びょういん}で働{はたら}い[ています]。",e:"Mi hermana mayor está casada. Ahora vive en Yokohama. Trabaja en un hospital.",q:"¿Dónde trabaja la hermana?",o:["En un banco","En un hospital","En una escuela"],a:1},
{t:"駅で待っています",f:"もしもし、今{いま}どこですか。私{わたし}はもう駅{えき}の前{まえ}で待{ま}っ[ています]。たくさんの人{ひと}が並{なら}ん[でいます]よ。",e:"¿Aló? ¿Dónde estás ahora? Yo ya estoy esperando frente a la estación. Hay mucha gente haciendo fila.",q:"¿Dónde está esperando?",o:["En casa","Frente a la estación","En el tren"],a:1}]},

{id:"n5-14",p:"〜てもいいです",m:"poder (permiso)",u:["Dar permiso: «puede…».","Pedir permiso: 〜てもいいですか.","Respuesta negativa cortés: すみません、ちょっと…"],
f:"V-[て] ＋ [もいいです]",x:"この部屋{へや}で写真{しゃしん}を撮{と}っ[てもいいです]。",t:"Se puede tomar fotos en esta sala.",q:"窓を開け＿＿か。",o:["てもいいです","てはいけません","ないでください","ています"],a:0,
r:[{t:"試験の前",f:"「先生{せんせい}、辞書{じしょ}を使{つか}っ[てもいいですか]。」「はい、使{つか}っ[てもいいです]。でも、スマホは使{つか}わないでください。」",e:"«Profesor, ¿puedo usar el diccionario?» «Sí, puede usarlo. Pero no use el celular.»",q:"¿Qué no se puede usar?",o:["El diccionario","El celular","El lápiz"],a:1},
{t:"友だちの家で",f:"「このお菓子{かし}、食{た}べ[てもいいですか]。」「ええ、どうぞ。ジュースも飲{の}ん[でもいいですよ]。」",e:"«¿Puedo comer estos dulces?» «Sí, adelante. También puedes tomar jugo.»",q:"¿Qué más le ofrecen?",o:["Té","Jugo","Café"],a:1},
{t:"美術館",f:"この美術館{びじゅつかん}では写真{しゃしん}を撮{と}っ[てもいいです]。でも、フラッシュはだめです。絵{え}にさわらないでください。",e:"En este museo se pueden tomar fotos. Pero el flash no está permitido. Por favor, no toque los cuadros.",q:"¿Qué está prohibido?",o:["Tomar fotos","Usar flash","Entrar"],a:1}]},

{id:"n5-15",p:"〜てはいけません",m:"no se debe / está prohibido",u:["Prohibición fuerte o reglas.","Más suave en conversación: 〜ちゃだめ (informal).","Respuesta a 〜てもいいですか: いいえ、〜てはいけません."],
f:"V-[て] ＋ [はいけません]",x:"ここでたばこを吸{す}っ[てはいけません]。",t:"Aquí no se puede fumar.",q:"テストの時、話し＿＿。",o:["てはいけません","てもいいです","てください","ています"],a:0,
r:[{t:"プールのルール",f:"プールで走{はし}っ[てはいけません]。食{た}べ物{もの}を持{も}って入{はい}っ[てはいけません]。泳{およ}ぐ前{まえ}にシャワーを浴{あ}びてください。",e:"En la piscina no se debe correr. No se puede entrar con comida. Dúchese antes de nadar.",q:"¿Qué hay que hacer antes de nadar?",o:["Comer","Ducharse","Correr"],a:1},
{t:"日本の電車",f:"日本{にほん}の電車{でんしゃ}の中{なか}で電話{でんわ}をし[てはいけません]。大{おお}きい声{こえ}で話{はな}し[てはいけません]。",e:"En los trenes de Japón no se debe hablar por teléfono. No se debe hablar en voz alta.",q:"¿Qué no se debe hacer en el tren?",o:["Leer","Hablar por teléfono","Sentarse"],a:1},
{t:"病気の時",f:"医者{いしゃ}：「三日{みっか}ぐらい、お酒{さけ}を飲{の}ん[ではいけません]。お風呂{ふろ}にも入{はい}っ[てはいけません]。よく寝{ね}てください。」",e:"Médico: «Durante unos tres días no beba alcohol. Tampoco se bañe en la tina. Duerma bien.»",q:"¿Qué le recomienda el médico?",o:["Dormir bien","Beber alcohol","Bañarse en la tina"],a:0}]},

{id:"n5-16",p:"〜から",m:"porque (causa)",u:["Da la razón: oración ＋ から, oración principal.","También al final: 〜ですから (porque…).","から detrás de un sustantivo de lugar/tiempo significa «desde»."],
f:"Oración (razón) ＋ [から]、oración",x:"暑{あつ}いです[から]、窓{まど}を開{あ}けます。",t:"Como hace calor, abro la ventana.",q:"時間がありません＿＿、タクシーで行きましょう。",o:["から","まで","が","より"],a:0,
r:[{t:"今日は休みます",f:"今日{きょう}は頭{あたま}が痛{いた}いです[から]、学校{がっこう}を休{やす}みます。先生{せんせい}に電話{でんわ}をします。",e:"Hoy me duele la cabeza, así que falto a la escuela. Llamo al profesor.",q:"¿Por qué falta?",o:["Porque llueve","Porque le duele la cabeza","Porque es festivo"],a:1},
{t:"タクシー",f:"もう九時{くじ}です[から]、急{いそ}ぎましょう。バスは遅{おそ}いです[から]、タクシーで行{い}きましょう。",e:"Ya son las nueve, así que démonos prisa. El bus es lento, así que vayamos en taxi.",q:"¿Por qué no toman el bus?",o:["Porque es caro","Porque es lento","Porque no hay"],a:1},
{t:"日本語の勉強",f:"来年{らいねん}日本{にほん}へ行{い}きます[から]、毎日{まいにち}日本語{にほんご}を勉強{べんきょう}しています。日本{にほん}の友{とも}だちと話{はな}したいです[から]。",e:"Como el año que viene voy a Japón, estudio japonés todos los días. Porque quiero hablar con amigos japoneses.",q:"¿Por qué estudia japonés?",o:["Por un examen","Porque va a Japón","Por su trabajo"],a:1}]},

{id:"n5-17",p:"〜が、〜",m:"pero (contraste)",u:["Une dos oraciones que contrastan.","También suaviza al empezar: すみませんが、…","En lenguaje hablado se usa でも al inicio de la segunda oración."],
f:"Oración 1 ＋ [が]、Oración 2",x:"この店{みせ}は安{やす}いです[が]、おいしいです。",t:"Esta tienda es barata, pero es rica.",q:"日本語は難しいです＿＿、おもしろいです。",o:["が","から","と","を"],a:0,
r:[{t:"私のアパート",f:"私{わたし}のアパートは古{ふる}いです[が]、きれいです。駅{えき}から遠{とお}いです[が]、静{しず}かです。",e:"Mi apartamento es viejo, pero está limpio. Está lejos de la estación, pero es tranquilo.",q:"¿Cómo es el apartamento?",o:["Nuevo y ruidoso","Viejo pero limpio","Cerca de la estación"],a:1},
{t:"すみませんが",f:"すみません[が]、ちょっと道{みち}を教{おし}えてください。この近{ちか}くに郵便局{ゆうびんきょく}がありますか。",e:"Disculpe, ¿podría indicarme el camino? ¿Hay una oficina de correos por aquí?",q:"¿Qué busca la persona?",o:["Un banco","Correos","Un hospital"],a:1},
{t:"日本の夏",f:"日本{にほん}の夏{なつ}は暑{あつ}いです[が]、お祭{まつ}りがたくさんあります。花火{はなび}はとてもきれいです[が]、人{ひと}が多{おお}いです。",e:"El verano en Japón es caluroso, pero hay muchos festivales. Los fuegos artificiales son muy bonitos, pero hay mucha gente.",q:"¿Qué inconveniente tienen los fuegos artificiales?",o:["Son caros","Hay mucha gente","Son aburridos"],a:1}]},

{id:"n5-18",p:"〜より〜のほうが",m:"comparación: B es más… que A",u:["A より B のほうが ＋ adjetivo: «B es más… que A».","Pregunta: A と B と どちらが〜ですか.","Superlativo: 〜の中で 〜がいちばん〜."],
f:"A [より] B [のほうが] Adj",x:"バス[より]電車{でんしゃ}[のほうが]速{はや}いです。",t:"El tren es más rápido que el bus.",q:"東京＿＿大阪のほうが小さいです。",o:["より","から","まで","ほど"],a:0,
r:[{t:"夏と冬",f:"「夏{なつ}と冬{ふゆ}とどちらが好{す}きですか。」「冬{ふゆ}[より]夏{なつ}[のほうが]好{す}きです。海{うみ}で泳{およ}げますから。」",e:"«¿Qué te gusta más, el verano o el invierno?» «Me gusta más el verano que el invierno. Porque puedo nadar en el mar.»",q:"¿Qué estación prefiere?",o:["Invierno","Verano","Primavera"],a:1},
{t:"東京と大阪",f:"東京{とうきょう}は大阪{おおさか}[より]大{おお}きいです。でも、食{た}べ物{もの}は東京{とうきょう}[より]大阪{おおさか}[のほうが]安{やす}いと思{おも}います。",e:"Tokio es más grande que Osaka. Pero creo que la comida es más barata en Osaka que en Tokio.",q:"¿Dónde es más barata la comida, según el autor?",o:["En Tokio","En Osaka","Igual"],a:1},
{t:"スポーツ",f:"スポーツの中{なか}でサッカーがいちばん好{す}きです。テニス[より]サッカー[のほうが]おもしろいです。",e:"De todos los deportes, el fútbol es el que más me gusta. El fútbol es más divertido que el tenis.",q:"¿Qué deporte le gusta más?",o:["Tenis","Fútbol","Béisbol"],a:1}]},

{id:"n5-19",p:"〜てから",m:"después de hacer…",u:["Orden de acciones: primero A, después B.","Se usa con la forma て del verbo + から.","Diferente de 〜から (porque): aquí va pegado a la forma て."],
f:"V1-[て] ＋ [から]、V2",x:"手{て}を洗{あら}っ[てから]、ごはんを食{た}べます。",t:"Después de lavarme las manos, como.",q:"宿題をし＿＿、テレビを見ます。",o:["てから","ながら","まえに","たり"],a:0,
r:[{t:"毎朝",f:"毎朝{まいあさ}、シャワーを浴{あ}び[てから]、朝{あさ}ごはんを食{た}べます。朝{あさ}ごはんを食{た}べ[てから]、会社{かいしゃ}へ行{い}きます。",e:"Cada mañana, después de ducharme, desayuno. Después de desayunar, voy a la oficina.",q:"¿Qué hace primero?",o:["Desayunar","Ducharse","Ir a la oficina"],a:1},
{t:"日本の家",f:"日本{にほん}の家{いえ}では、靴{くつ}を脱{ぬ}い[でから]、中{なか}に入{はい}ります。お風呂{ふろ}は体{からだ}を洗{あら}っ[てから]入{はい}ります。",e:"En las casas japonesas se entra después de quitarse los zapatos. A la tina se entra después de lavarse el cuerpo.",q:"¿Qué se hace antes de entrar a la tina?",o:["Lavarse el cuerpo","Comer","Quitarse los zapatos"],a:0},
{t:"仕事のあと",f:"仕事{しごと}が終{お}わっ[てから]、ジムへ行{い}きます。一時間{いちじかん}運動{うんどう}し[てから]、家{いえ}へ帰{かえ}ります。",e:"Después de terminar el trabajo, voy al gimnasio. Después de hacer ejercicio una hora, vuelvo a casa.",q:"¿Cuánto tiempo hace ejercicio?",o:["Media hora","Una hora","Dos horas"],a:1}]},

{id:"n5-20",p:"〜ませんか",m:"¿por qué no…? (invitación)",u:["Invitar a alguien con cortesía.","Suena más amable que 〜ましょう porque deja decidir al otro.","Respuestas: いいですね / すみません、ちょっと…"],
f:"V-(raíz ます) ＋ [ませんか]",x:"いっしょに映画{えいが}を見{み}[ませんか]。",t:"¿Por qué no vemos una película juntos?",q:"週末、いっしょにテニスをし＿＿。",o:["ませんか","ましたか","たいですか","ていますか"],a:0,
r:[{t:"映画に行きませんか",f:"「土曜日{どようび}、いっしょに映画{えいが}を見{み}に行{い}き[ませんか]。」「いいですね。何時{なんじ}に会{あ}いましょうか。」「二時{にじ}はどうですか。」",e:"«¿Por qué no vamos a ver una película el sábado?» «¡Buena idea! ¿A qué hora nos vemos?» «¿Qué tal a las dos?»",q:"¿A qué hora proponen verse?",o:["A la una","A las dos","A las tres"],a:1},
{t:"お茶でも",f:"「仕事{しごと}のあとで、お茶{ちゃ}でも飲{の}み[ませんか]。」「すみません、今日{きょう}はちょっと…。あしたはどうですか。」",e:"«¿Por qué no tomamos un té después del trabajo?» «Lo siento, hoy no puedo… ¿Qué tal mañana?»",q:"¿Qué responde la otra persona?",o:["Acepta para hoy","Propone mañana","No quiere nunca"],a:1},
{t:"花見",f:"来週{らいしゅう}、桜{さくら}がきれいですよ。みんなで公園{こうえん}へ花見{はなみ}に行{い}き[ませんか]。お弁当{べんとう}を持{も}って行{い}きましょう。",e:"La semana que viene los cerezos estarán bonitos. ¿Por qué no vamos todos al parque a ver las flores? Llevemos bentō.",q:"¿Qué propone llevar?",o:["Bebidas","Bentō","Una cámara"],a:1}]}
];
