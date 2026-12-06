// Datos del recorrido JLPT N5 → N1 (contenido propio; selección orientada a ingeniería en N3/N2)
// kanji: "字|on'yomi|kun'yomi|significado"   compuestos: "palabra|lectura|significado"
// verbos: "escrito|lectura|grupo(1 godan, 2 ichidan, 3 irregular)|significado|s (sin potencial/volitivo)"
var JLPT = window.JLPT = {};

JLPT.levels = ["N5","N4","N3","N2","N1"];
JLPT.goal = "N2";

// Selección anterior (solo se usa para migrar el progreso guardado). Los kanji vigentes están en data-kanji.js
JLPT.kanjiOld = {
N5:["一|イチ、イツ|ひと(つ)|uno","二|ニ|ふた(つ)|dos","三|サン|みっ(つ)|tres","四|シ|よ、よん、よっ(つ)|cuatro","五|ゴ|いつ(つ)|cinco","六|ロク|むっ(つ)|seis","七|シチ|なな(つ)|siete","八|ハチ|やっ(つ)|ocho","九|キュウ、ク|ここの(つ)|nueve","十|ジュウ|とお|diez","百|ヒャク|—|cien","千|セン|ち|mil","万|マン、バン|—|diez mil","円|エン|まる(い)|yen; círculo",
"日|ニチ、ジツ|ひ、か|día; sol","月|ゲツ、ガツ|つき|luna; mes","火|カ|ひ|fuego","水|スイ|みず|agua","木|モク、ボク|き|árbol","金|キン、コン|かね|oro; dinero","土|ド、ト|つち|tierra","曜|ヨウ|—|día de la semana","年|ネン|とし|año","時|ジ|とき|hora; tiempo","分|ブン、フン|わ(かる)|minuto; entender","半|ハン|なか(ば)|mitad","今|コン|いま|ahora","何|カ|なに、なん|qué",
"先|セン|さき|antes; punta","生|セイ、ショウ|い(きる)、う(まれる)|vida; nacer","学|ガク|まな(ぶ)|estudio","校|コウ|—|escuela","人|ジン、ニン|ひと|persona","男|ダン、ナン|おとこ|hombre","女|ジョ|おんな|mujer","子|シ|こ|niño","父|フ|ちち|padre","母|ボ|はは|madre","友|ユウ|とも|amigo","名|メイ|な|nombre","前|ゼン|まえ|delante; antes","後|ゴ、コウ|うし(ろ)、あと|detrás; después","午|ゴ|—|mediodía",
"上|ジョウ|うえ、あ(がる)|arriba","下|カ、ゲ|した、さ(がる)|abajo","中|チュウ|なか|dentro; medio","外|ガイ|そと|fuera","右|ウ、ユウ|みぎ|derecha","左|サ|ひだり|izquierda","大|ダイ、タイ|おお(きい)|grande","小|ショウ|ちい(さい)、こ|pequeño","高|コウ|たか(い)|alto; caro","安|アン|やす(い)|barato; tranquilo","新|シン|あたら(しい)|nuevo","古|コ|ふる(い)|viejo","長|チョウ|なが(い)|largo; jefe","白|ハク|しろ(い)|blanco",
"山|サン|やま|montaña","川|セン|かわ|río","天|テン|あめ|cielo","気|キ|—|espíritu; ánimo","雨|ウ|あめ|lluvia","電|デン|—|electricidad","車|シャ|くるま|vehículo","駅|エキ|—|estación","道|ドウ|みち|camino","花|カ|はな|flor","食|ショク|た(べる)|comer","飲|イン|の(む)|beber","見|ケン|み(る)|ver","聞|ブン|き(く)|oír; preguntar","読|ドク|よ(む)|leer","書|ショ|か(く)|escribir","話|ワ|はな(す)、はなし|hablar; historia","言|ゲン、ゴン|い(う)|decir",
"行|コウ、ギョウ|い(く)、おこな(う)|ir; realizar","来|ライ|く(る)|venir","出|シュツ|で(る)、だ(す)|salir; sacar","入|ニュウ|はい(る)、い(れる)|entrar; meter","休|キュウ|やす(む)|descansar","会|カイ|あ(う)|reunión; encontrarse","社|シャ|やしろ|empresa; santuario","買|バイ|か(う)|comprar","立|リツ|た(つ)|ponerse de pie","本|ホン|もと|libro; origen","語|ゴ|かた(る)|idioma; palabra","国|コク|くに|país",
"東|トウ|ひがし|este","西|セイ、サイ|にし|oeste","南|ナン|みなみ|sur","北|ホク|きた|norte","毎|マイ|—|cada","週|シュウ|—|semana","間|カン、ケン|あいだ、ま|intervalo; entre","口|コウ|くち|boca","目|モク|め|ojo","耳|ジ|みみ|oído","手|シュ|て|mano","足|ソク|あし|pie; pierna"],
N4:["体|タイ|からだ|cuerpo","病|ビョウ|やまい|enfermedad","院|イン|—|institución","医|イ|—|medicina","者|シャ|もの|persona (que hace)","家|カ、ケ|いえ、うち|casa","族|ゾク|—|tribu; familia","兄|キョウ、ケイ|あに|hermano mayor","弟|ダイ、テイ|おとうと|hermano menor","姉|シ|あね|hermana mayor","妹|マイ|いもうと|hermana menor","朝|チョウ|あさ|mañana","昼|チュウ|ひる|mediodía","夜|ヤ|よる|noche","夕|セキ|ゆう|atardecer",
"春|シュン|はる|primavera","夏|カ|なつ|verano","秋|シュウ|あき|otoño","冬|トウ|ふゆ|invierno","早|ソウ|はや(い)|temprano","近|キン|ちか(い)|cerca","遠|エン|とお(い)|lejos","重|ジュウ|おも(い)|pesado","軽|ケイ|かる(い)|ligero","強|キョウ|つよ(い)|fuerte","弱|ジャク|よわ(い)|débil","明|メイ|あか(るい)|brillante; claro","暗|アン|くら(い)|oscuro",
"始|シ|はじ(める)|empezar","終|シュウ|お(わる)|terminar","送|ソウ|おく(る)|enviar","待|タイ|ま(つ)|esperar","持|ジ|も(つ)|tener; sostener","使|シ|つか(う)|usar","作|サク|つく(る)|hacer; fabricar","考|コウ|かんが(える)|pensar","知|チ|し(る)|saber","教|キョウ|おし(える)|enseñar","習|シュウ|なら(う)|aprender","研|ケン|と(ぐ)|pulir; investigar","究|キュウ|きわ(める)|investigar a fondo",
"問|モン|と(う)|preguntar","題|ダイ|—|tema; título","答|トウ|こた(える)|responder","試|シ|ため(す)|probar","験|ケン|—|prueba; efecto","計|ケイ|はか(る)|medir; plan","図|ズ、ト|はか(る)|plano; diagrama","写|シャ|うつ(す)|copiar; fotografiar","真|シン|ま|verdad","動|ドウ|うご(く)|mover","力|リョク、リキ|ちから|fuerza","運|ウン|はこ(ぶ)|transportar; suerte","転|テン|ころ(ぶ)|girar; caer"],
N3:["線|セン|—|línea","形|ケイ、ギョウ|かたち|forma","変|ヘン|か(わる)|cambiar","化|カ、ケ|ば(ける)|transformación","結|ケツ|むす(ぶ)|atar; concluir","果|カ|は(たす)|fruto; resultado","実|ジツ|み、みの(る)|real; fruto","際|サイ|きわ|ocasión; borde","調|チョウ|しら(べる)|investigar; tono","査|サ|—|inspeccionar","予|ヨ|—|previo","定|テイ、ジョウ|さだ(める)|fijar; determinar","決|ケツ|き(める)|decidir","議|ギ|—|deliberación","論|ロン|—|teoría; argumento",
"説|セツ|と(く)|explicar","例|レイ|たと(える)|ejemplo","比|ヒ|くら(べる)|comparar","較|カク|—|contrastar","増|ゾウ|ふ(える)|aumentar","減|ゲン|へ(る)|disminuir","速|ソク|はや(い)|rápido","度|ド|たび|grado; vez","量|リョウ|はか(る)|cantidad","数|スウ|かず、かぞ(える)|número; contar","平|ヘイ、ビョウ|たい(ら)、ひら|plano; llano","均|キン|—|igual; nivelado","最|サイ|もっと(も)|el más","初|ショ|はじ(め)、はつ|inicio; primero",
"部|ブ|—|parte; sección","全|ゼン|まった(く)|todo; entero","正|セイ、ショウ|ただ(しい)|correcto","確|カク|たし(か)|seguro; cierto","他|タ|ほか|otro","必|ヒツ|かなら(ず)|necesariamente","要|ヨウ|い(る)|necesario; clave","関|カン|せき|relación; barrera","係|ケイ|かか(る)|encargado; relación","点|テン|—|punto","面|メン|おもて、つら|cara; superficie","内|ナイ|うち|interior","共|キョウ|とも|juntos","支|シ|ささ(える)|soportar; rama","届|—|とど(ける)|entregar","受|ジュ|う(ける)|recibir"],
N2:["構|コウ|かま(える)|estructura; construir","造|ゾウ|つく(る)|fabricar; construir","築|チク|きず(く)|edificar","橋|キョウ|はし|puente","柱|チュウ|はしら|columna","層|ソウ|—|capa; estrato","圧|アツ|—|presión","縮|シュク|ちぢ(む)|contraer","震|シン|ふる(える)|temblar","災|サイ|わざわ(い)|desastre","防|ボウ|ふせ(ぐ)|prevenir","削|サク|けず(る)|recortar","測|ソク|はか(る)|medir (instrumento)","精|セイ、ショウ|—|precisión; espíritu","密|ミツ|—|denso; secreto",
"誤|ゴ|あやま(る)|error","差|サ|さ(す)|diferencia","析|セキ|—|analizar","解|カイ、ゲ|と(く)|resolver; desatar","載|サイ|の(せる)|cargar; publicar","荷|カ|に|carga","張|チョウ|は(る)|tensar; estirar","曲|キョク|ま(がる)|doblar; melodía","固|コ|かた(い)|duro; fijo","抵|テイ|—|resistir","抗|コウ|—|oponerse","影|エイ|かげ|sombra; influencia","響|キョウ|ひび(く)|resonar","環|カン|—|anillo; entorno","境|キョウ、ケイ|さかい|frontera",
"維|イ|—|mantener; fibra","傾|ケイ|かたむ(く)|inclinarse","斜|シャ|なな(め)|oblicuo","崩|ホウ|くず(れる)|derrumbarse","壊|カイ|こわ(れる)|romperse","劣|レツ|おと(る)|inferior; deteriorarse","継|ケイ|つ(ぐ)|continuar; heredar","総|ソウ|—|total; general","依|イ、エ|—|depender","頼|ライ|たの(む)、たよ(る)|pedir; confiar","提|テイ|さ(げる)|presentar; llevar","述|ジュツ|の(べる)|exponer","粘|ネン|ねば(る)|pegajoso; viscoso"]
};

// N1 no tiene compuestas, verbos ni oraciones escritas a mano: sus compuestas se arman con los ejemplos de data-kanji.js
JLPT.compounds = {
N5:["日本|にほん|Japón","学生|がくせい|estudiante","先生|せんせい|profesor","大学|だいがく|universidad","学校|がっこう|escuela","時間|じかん|tiempo; horas","毎日|まいにち|cada día","今日|きょう|hoy","今年|ことし|este año","来年|らいねん|el próximo año","先週|せんしゅう|la semana pasada","午前|ごぜん|a.m.; mañana","午後|ごご|p.m.; tarde","電車|でんしゃ|tren","電気|でんき|electricidad; luz","天気|てんき|clima","外国|がいこく|el extranjero","会社|かいしゃ|empresa","人口|じんこう|población","入口|いりぐち|entrada","出口|でぐち|salida","上手|じょうず|hábil","下手|へた|torpe","大人|おとな|adulto","一人|ひとり|una persona; solo","二人|ふたり|dos personas","名前|なまえ|nombre","休日|きゅうじつ|día de descanso","水曜日|すいようび|miércoles","中国|ちゅうごく|China","火山|かざん|volcán","本日|ほんじつ|hoy (formal)"],
N4:["家族|かぞく|familia","病院|びょういん|hospital","医者|いしゃ|médico","試験|しけん|examen","研究|けんきゅう|investigación","問題|もんだい|problema; pregunta","運転|うんてん|conducir","写真|しゃしん|fotografía","計画|けいかく|plan","地図|ちず|mapa","体力|たいりょく|resistencia física","自動車|じどうしゃ|automóvil","動物|どうぶつ|animal","朝食|ちょうしょく|desayuno","夕方|ゆうがた|atardecer","春休み|はるやすみ|vacaciones de primavera","早朝|そうちょう|madrugada","近所|きんじょ|vecindario","強力|きょうりょく|potente","明日|あした|mañana (día)","始発|しはつ|primer tren","終電|しゅうでん|último tren","回答|かいとう|respuesta (formal)","使用|しよう|uso","作業|さぎょう|trabajo; tarea","知人|ちじん|conocido","教育|きょういく|educación","練習|れんしゅう|práctica","重要|じゅうよう|importante","弱点|じゃくてん|punto débil"],
N3:["変化|へんか|cambio","結果|けっか|resultado","実際|じっさい|en realidad","調査|ちょうさ|investigación; encuesta","予定|よてい|plan; agenda","決定|けってい|decisión","会議|かいぎ|reunión","議論|ぎろん|discusión","説明|せつめい|explicación","例外|れいがい|excepción","比較|ひかく|comparación","増加|ぞうか|aumento","減少|げんしょう|disminución","速度|そくど|velocidad","数量|すうりょう|cantidad","平均|へいきん|promedio","最初|さいしょ|el principio","全部|ぜんぶ|todo","正確|せいかく|exacto","確認|かくにん|confirmación","必要|ひつよう|necesario","関係|かんけい|relación","共同|きょうどう|conjunto; cooperación","支持|しじ|apoyo","受付|うけつけ|recepción","内容|ないよう|contenido","直線|ちょくせん|línea recta","面積|めんせき|área (superficie)","要点|ようてん|punto clave","実験|じっけん|experimento"],
N2:["構造|こうぞう|estructura","建築|けんちく|arquitectura; edificación","地震|じしん|terremoto","災害|さいがい|desastre","防災|ぼうさい|prevención de desastres","測定|そくてい|medición","精度|せいど|precisión","誤差|ごさ|error (de medición)","解析|かいせき|análisis","荷重|かじゅう|carga","圧縮|あっしゅく|compresión","張力|ちょうりょく|tensión","抵抗|ていこう|resistencia","影響|えいきょう|influencia","環境|かんきょう|medio ambiente","維持|いじ|mantenimiento","傾斜|けいしゃ|inclinación","崩壊|ほうかい|colapso","劣化|れっか|deterioro","継続|けいぞく|continuidad","依頼|いらい|solicitud","提案|ていあん|propuesta","精密|せいみつ|precisión; minucioso","地層|ちそう|estrato","橋脚|きょうきゃく|pila de puente","斜面|しゃめん|talud; ladera","削減|さくげん|reducción","固定|こてい|fijación","総合|そうごう|integral; general","曲線|きょくせん|curva"]
};

JLPT.verbs = {
N5:["食べる|たべる|2|comer","飲む|のむ|1|beber","見る|みる|2|ver","聞く|きく|1|oír; preguntar","読む|よむ|1|leer","書く|かく|1|escribir","話す|はなす|1|hablar","行く|いく|1|ir","来る|くる|3|venir","する|する|3|hacer","買う|かう|1|comprar","待つ|まつ|1|esperar","帰る|かえる|1|volver a casa","入る|はいる|1|entrar","出る|でる|2|salir","起きる|おきる|2|levantarse","寝る|ねる|2|dormir","休む|やすむ|1|descansar","会う|あう|1|encontrarse","泳ぐ|およぐ|1|nadar","遊ぶ|あそぶ|1|jugar","死ぬ|しぬ|1|morir","分かる|わかる|1|entender|s","言う|いう|1|decir"],
N4:["始める|はじめる|2|empezar (algo)","終わる|おわる|1|terminar|s","送る|おくる|1|enviar","持つ|もつ|1|tener; llevar","使う|つかう|1|usar","作る|つくる|1|hacer; fabricar","考える|かんがえる|2|pensar","知る|しる|1|saber; conocer|s","教える|おしえる|2|enseñar","習う|ならう|1|aprender","答える|こたえる|2|responder","動く|うごく|1|moverse","運ぶ|はこぶ|1|transportar","調べる|しらべる|2|investigar","届ける|とどける|2|entregar","急ぐ|いそぐ|1|apresurarse","返す|かえす|1|devolver","決める|きめる|2|decidir","変わる|かわる|1|cambiar|s","選ぶ|えらぶ|1|elegir"],
N3:["比べる|くらべる|2|comparar","増える|ふえる|2|aumentar|s","減る|へる|1|disminuir|s","支える|ささえる|2|sostener","受ける|うける|2|recibir","確かめる|たしかめる|2|comprobar","含む|ふくむ|1|contener|s","述べる|のべる|2|exponer","示す|しめす|1|mostrar","除く|のぞく|1|excluir","加える|くわえる|2|añadir","防ぐ|ふせぐ|1|prevenir","測る|はかる|1|medir","守る|まもる|1|proteger","進める|すすめる|2|avanzar (algo)","認める|みとめる|2|reconocer","求める|もとめる|2|buscar; exigir","伝える|つたえる|2|transmitir"],
N2:["崩れる|くずれる|2|derrumbarse|s","傾く|かたむく|1|inclinarse|s","削る|けずる|1|recortar; raspar","縮む|ちぢむ|1|contraerse|s","劣る|おとる|1|ser inferior|s","継ぐ|つぐ|1|suceder; heredar","築く|きずく|1|edificar","載せる|のせる|2|cargar; publicar","揺れる|ゆれる|2|sacudirse|s","補う|おぎなう|1|compensar","及ぼす|およぼす|1|ejercer (influencia)","見直す|みなおす|1|revisar","取り組む|とりくむ|1|abordar","生じる|しょうじる|2|producirse|s","異なる|ことなる|1|diferir|s","委ねる|ゆだねる|2|confiar a","踏まえる|ふまえる|2|basarse en","備える|そなえる|2|prepararse"],
N1:["携わる|たずさわる|1|dedicarse a; participar en","賄う|まかなう|1|cubrir (gastos); abastecer","培う|つちかう|1|cultivar; fomentar","覆す|くつがえす|1|revocar; dar vuelta","遂げる|とげる|2|lograr; consumar","滞る|とどこおる|1|estancarse; atrasarse|s","赴く|おもむく|1|dirigirse a","損なう|そこなう|1|dañar; perjudicar","阻む|はばむ|1|impedir; obstaculizar","施す|ほどこす|1|aplicar; otorgar","潜む|ひそむ|1|ocultarse; estar latente|s","緩める|ゆるめる|2|aflojar; relajar","募る|つのる|1|recaudar; intensificarse","諮る|はかる|1|consultar (a un comité)","戒める|いましめる|2|amonestar; advertir","蓄える|たくわえる|2|acumular; almacenar","膨らむ|ふくらむ|1|hincharse; crecer|s","怠る|おこたる|1|descuidar; desatender","拒む|こばむ|1|rechazar; negarse","綻びる|ほころびる|2|descoserse; abrirse (una flor)|s"]
};

// Oraciones: t = fichas en orden correcto, e = significado
JLPT.sentences = {
N5:[{t:["私は","毎朝","七時に","起きます。"],e:"Me levanto todas las mañanas a las siete."},
{t:["駅の","前で","友だちを","待ちます。"],e:"Espero a mi amigo delante de la estación."},
{t:["きのう","図書館で","本を","読みました。"],e:"Ayer leí un libro en la biblioteca."},
{t:["日曜日に","母と","買い物に","行きました。"],e:"El domingo fui de compras con mi madre."},
{t:["この","かばんは","とても","高いです。"],e:"Este bolso es muy caro."},
{t:["水を","飲んでも","いいですか。"],e:"¿Puedo beber agua?"},
{t:["私の","大学は","山の","上に","あります。"],e:"Mi universidad está encima de la montaña."},
{t:["田中さんは","日本語の","先生です。"],e:"El señor Tanaka es profesor de japonés."}],
N4:[{t:["日本語が","話せるように","毎日","練習しています。"],e:"Practico cada día para poder hablar japonés."},
{t:["病院へ","行く前に","電話を","かけてください。"],e:"Llame por teléfono antes de ir al hospital."},
{t:["雨が","降りそうなので","傘を","持っていきます。"],e:"Parece que va a llover, así que llevo paraguas."},
{t:["先生に","教えてもらった","方法を","使いました。"],e:"Usé el método que me enseñó el profesor."},
{t:["試験が","終わったら","旅行に","行くつもりです。"],e:"Cuando termine el examen pienso ir de viaje."},
{t:["駅まで","車で","送りましょうか。"],e:"¿Le llevo en coche hasta la estación?"},
{t:["この","問題は","難しすぎて","わかりません。"],e:"Este problema es demasiado difícil y no lo entiendo."}],
N3:[{t:["調査の","結果によって","計画を","変更しました。"],e:"Cambiamos el plan según los resultados del estudio."},
{t:["データが","多ければ","多いほど","精度が","上がります。"],e:"Cuantos más datos, mayor precisión."},
{t:["会議で","決まったことを","皆に","伝えてください。"],e:"Comunique a todos lo que se decidió en la reunión."},
{t:["実際に","使ってみないと","わからないことも","あります。"],e:"Hay cosas que no se entienden sin usarlas de verdad."},
{t:["先生の","おかげで","論文が","完成しました。"],e:"Gracias al profesor, el artículo quedó terminado."},
{t:["雨の","せいで","実験が","中止になりました。"],e:"Por culpa de la lluvia se canceló el experimento."},
{t:["正確な","値を","確かめるために","二回","測りました。"],e:"Medí dos veces para comprobar el valor exacto."}],
N2:[{t:["地震に","備えて","建物の","構造を","見直す","必要がある。"],e:"Hay que revisar la estructura del edificio como preparación ante terremotos."},
{t:["降雨量に","応じて","警報の","レベルを","変更する。"],e:"Se cambia el nivel de alerta según la precipitación."},
{t:["実験結果に","基づいて","モデルを","改良した。"],e:"Mejoramos el modelo con base en los resultados experimentales."},
{t:["コストが","低い","一方で","精度には","課題が","残る。"],e:"El costo es bajo; en cambio, la precisión sigue siendo un reto."},
{t:["斜面の","傾斜が","大きいほど","崩壊の","危険性が","高まる。"],e:"Cuanto mayor la inclinación del talud, mayor el riesgo de colapso."},
{t:["劣化が","進んだ","橋を","継続的に","監視している。"],e:"Monitoreamos de forma continua el puente deteriorado."},
{t:["短い","期間にもかかわらず","十分な","データが","得られた。"],e:"A pesar del corto periodo, se obtuvieron datos suficientes."}],
N1:[{t:["この研究は","地盤沈下の","進行を","食い止める","一助と","なるだろう。"],e:"Esta investigación ayudará a frenar el avance del hundimiento del terreno."},
{t:["予算が","限られていた","にもかかわらず、","調査を","最後まで","やり遂げた。"],e:"A pesar de que el presupuesto era limitado, llevaron la investigación hasta el final."},
{t:["豪雨に","伴い、","各地で","土砂災害が","相次いだ。"],e:"Con las lluvias torrenciales se sucedieron deslaves en varias zonas."},
{t:["彼は","長年","防災の","研究に","携わってきた。"],e:"Él se ha dedicado durante años a la investigación en prevención de desastres."},
{t:["結論を","覆す","ような","新たな","証拠は","見つからなかった。"],e:"No se encontró ninguna prueba nueva capaz de invalidar la conclusión."},
{t:["この","事業の","費用は","補助金で","賄われている。"],e:"Los gastos de este proyecto se cubren con subvenciones."},
{t:["わずかな","兆候も","見逃さない","よう","監視を","続ける。"],e:"Seguimos vigilando para no pasar por alto ni el menor indicio."},
{t:["現場で","培われた","判断力が","問われる。"],e:"Se pone a prueba el criterio cultivado en el trabajo de campo."}]
};

// Kana (requisito previo): [kana, romaji]
JLPT.kana = {
hira:"あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn",
kata:"アa イi ウu エe オo カka キki クku ケke コko サsa シshi スsu セse ソso タta チchi ツtsu テte トto ナna ニni ヌnu ネne ノno ハha ヒhi フfu ヘhe ホho マma ミmi ムmu メme モmo ヤya ユyu ヨyo ラra リri ルru レre ロro ワwa ヲwo ンn"
};
