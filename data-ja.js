// Datos de japonés — contenido original orientado al congreso DTE (Yokohama, marzo 2027)
var JA = window.JA = {};

// [simple, sonkeigo (acción del otro), kenjōgo (acción propia), nota]
JA.verbs = [
  ["いる","いらっしゃる / おいでになる","おる","「おります」 para ti mismo: 会場におります。"],
  ["行く","いらっしゃる","参る / 伺う（visitar a alguien）","伺う = ir a casa/oficina de alguien superior."],
  ["来る","いらっしゃる / お越しになる / お見えになる","参る","お越しいただき、ありがとうございます。"],
  ["言う","おっしゃる","申す / 申し上げる","Nunca 「おっしゃられる」 (doble keigo)."],
  ["見る","ご覧になる","拝見する","「拝見させていただく」 es redundante: basta 拝見します。"],
  ["する","なさる","いたす","ご説明いたします / 何になさいますか。"],
  ["食べる・飲む","召し上がる","いただく","Para ti: いただきました。 Nunca 召し上がりました para ti."],
  ["知っている","ご存じだ","存じている / 存じ上げている（personas）","存じ上げております = conozco (a esa persona)."],
  ["会う","お会いになる","お目にかかる","お目にかかれて光栄です。"],
  ["聞く","お聞きになる","伺う / 拝聴する（escuchar una charla）","ご発表を拝聴いたしました。"],
  ["あげる","—","差し上げる","Evita 「〜てさしあげる」 hacia el oyente: suena condescendiente."],
  ["もらう","—","いただく / 頂戴する","名刺を頂戴いたします。"],
  ["くれる","くださる","—","先生がくださった資料"],
  ["思う","お思いになる","存じる","〜と存じます (muy formal, correos)."],
  ["わかる","おわかりになる","承知する / かしこまる","承知いたしました。 (了解しました: evitar con superiores)"],
  ["読む","お読みになる","拝読する","先生の論文を拝読しました。"],
  ["借りる","お借りになる","拝借する","少しお時間を拝借してもよろしいでしょうか。"],
  ["見せる","お見せになる","お目にかける / ご覧に入れる","データをお目にかけます。"],
  ["座る","おかけになる","—","どうぞおかけください。"],
  ["住む","お住まいだ","住んでおります","どちらにお住まいですか。"]
];

// Transformación: s = frase simple, c = contexto, a = respuestas aceptadas, e = explicación
JA.drills = [
  {s:"先生は明日の発表を見ますか。",c:"Preguntas a un profesor",a:["先生は明日の発表をご覧になりますか。"],e:"見る → ご覧になる (sonkeigo: acción del profesor)."},
  {s:"私が資料を送ります。",c:"Ofreces enviar algo",a:["私が資料をお送りします。","私が資料をお送りいたします。"],e:"お＋ます形＋する/いたす (kenjōgo)."},
  {s:"先生が言ったことはとても面白かったです。",c:"Hablando con el profesor",a:["先生がおっしゃったことは大変興味深かったです。","先生がおっしゃったことはとても興味深かったです。","先生がおっしゃったことはとても面白かったです。"],e:"言う → おっしゃる. 興味深い suena más académico que 面白い."},
  {s:"先生は何時に会場に来ますか。",c:"Preguntas por la llegada del profesor",a:["先生は何時に会場にいらっしゃいますか。","先生は何時に会場にお越しになりますか。","先生は何時に会場にお見えになりますか。"],e:"来る → いらっしゃる / お越しになる."},
  {s:"私はコロンビアから来ました。",c:"Te presentas",a:["私はコロンビアから参りました。"],e:"来る (propio) → 参る."},
  {s:"先生の論文を読みました。",c:"Le cuentas al autor",a:["先生の論文を拝読しました。","先生の論文を拝読いたしました。"],e:"読む (propio, objeto del superior) → 拝読する."},
  {s:"明日、研究室に行ってもいいですか。",c:"Pides visitar su laboratorio",a:["明日、研究室に伺ってもよろしいでしょうか。","明日、研究室にお伺いしてもよろしいでしょうか。"],e:"行く (visitar) → 伺う; いいですか → よろしいでしょうか."},
  {s:"名刺をもらいます。",c:"Recibes una tarjeta",a:["名刺を頂戴します。","頂戴いたします。","名刺を頂戴いたします。","名刺をいただきます。"],e:"もらう → 頂戴する / いただく."},
  {s:"その研究を知っていますか。",c:"Preguntas a un profesor",a:["その研究をご存じですか。"],e:"知っている (otro) → ご存じだ."},
  {s:"私はその先生を知っています。",c:"Hablas de un tercero respetado",a:["私はその先生を存じ上げております。","その先生を存じ上げております。"],e:"Persona como objeto → 存じ上げる."},
  {s:"少し待ってください。",c:"Pides que esperen",a:["少々お待ちください。"],e:"少し → 少々; お＋ます形＋ください."},
  {s:"ここに座ってください。",c:"Ofreces asiento",a:["こちらにおかけください。","どうぞこちらにおかけください。"],e:"ここ → こちら; 座る → おかけになる."},
  {s:"私の名前はハビエルです。",c:"Presentación formal",a:["ハビエルと申します。","私はハビエルと申します。"],e:"〜と申します."},
  {s:"先生に会えてうれしいです。",c:"Al conocer a un profesor",a:["先生にお目にかかれて光栄です。","お目にかかれて光栄です。","先生にお目にかかれてうれしく思います。"],e:"会う (propio) → お目にかかる."},
  {s:"一つ質問を聞いてもいいですか。",c:"Después de una charla",a:["一点お伺いしてもよろしいでしょうか。","一つ伺ってもよろしいでしょうか。","一点伺ってもよろしいでしょうか。","一つお伺いしてもよろしいでしょうか。"],e:"聞く → 伺う. 「お伺いする」 es técnicamente doble pero muy aceptado."},
  {s:"先生は昼ご飯を食べましたか。",c:"Charla informal-formal",a:["先生は昼食を召し上がりましたか。","先生はお昼を召し上がりましたか。","先生は昼ご飯を召し上がりましたか。"],e:"食べる (otro) → 召し上がる."},
  {s:"後でメールを送ります。",c:"Prometes seguimiento",a:["後ほどメールをお送りいたします。","後ほどメールをお送りします。"],e:"後で → 後ほど."},
  {s:"私が説明します。",c:"Tomas la palabra",a:["私がご説明いたします。","私がご説明します。"],e:"ご＋漢語＋いたす."},
  {s:"先生、このデータを見てください。",c:"Muestras tu gráfica",a:["先生、こちらのデータをご覧ください。","先生、このデータをご覧ください。"],e:"見て → ご覧ください."},
  {s:"わかりました。",c:"Respondes a una instrucción",a:["承知しました。","承知いたしました。","かしこまりました。"],e:"了解しました puede sonar poco respetuoso con superiores."},
  {s:"先生はどこに住んでいますか。",c:"Charla en la recepción",a:["先生はどちらにお住まいですか。"],e:"どこ → どちら; 住んでいる → お住まいだ."},
  {s:"先生がくれた資料はとても役に立ちました。",c:"Agradeces",a:["先生がくださった資料は大変役に立ちました。","先生がくださった資料はとても役に立ちました。"],e:"くれる → くださる."},
  {s:"私は明日一日中会場にいます。",c:"Informas tu disponibilidad",a:["私は明日一日中会場におります。","明日は一日中会場におります。"],e:"いる (propio) → おる."},
  {s:"もう一度言ってください。",c:"No entendiste",a:["もう一度おっしゃっていただけますか。","恐れ入りますが、もう一度おっしゃっていただけますか。","もう一度おっしゃってください。"],e:"Las preguntas 〜ていただけますか son más suaves que 〜てください."},
  {s:"写真を撮ってもいいですか。",c:"Pides permiso",a:["写真を撮らせていただいてもよろしいでしょうか。","写真を撮ってもよろしいでしょうか。"],e:"〜させていただく para pedir permiso (uso correcto)."},
  {s:"来てくれてありがとう。",c:"Agradeces la asistencia a tu charla",a:["お越しいただき、ありがとうございます。","お越しいただきありがとうございます。","お越しくださり、ありがとうございます。"],e:"〜ていただき / 〜てくださり＋ありがとうございます."},
  {s:"誰ですか。",c:"Preguntas quién es (teléfono/recepción)",a:["どちら様でしょうか。","どちら様ですか。"],e:"誰 → どちら様."},
  {s:"今、時間がありますか。",c:"Abordas a alguien ocupado",a:["今、お時間よろしいでしょうか。","今、少しお時間よろしいでしょうか。","ただいまお時間よろしいでしょうか。"],e:"Fórmula fija: お時間よろしいでしょうか."}
];

// Detectar errores: q, o = opciones, a = índice correcto, e
JA.errors = [
  {q:"¿Cuál es correcta para lo que dijo el profesor?",o:["先生がおっしゃられました。","先生がおっしゃいました。","先生が申されました。"],a:1,e:"おっしゃられる = doble keigo; 申す es humilde y no se usa para el otro."},
  {q:"Al despedir a un profesor al final del día:",o:["ご苦労様でした。","お疲れ様でした。","お疲れ！"],a:1,e:"ご苦労様 se dice de superior a inferior."},
  {q:"Responder a una indicación del organizador:",o:["了解です。","承知いたしました。","わかった。"],a:1,e:"承知いたしました es la forma segura."},
  {q:"Vas a ver los documentos del profesor:",o:["拝見させていただきます。","拝見いたします。","ご覧になります。"],a:1,e:"拝見 ya es humilde; 〜させていただく lo vuelve redundante. ご覧になる es para el otro."},
  {q:"Llegada del profesor:",o:["お越しになられました。","お越しになりました。","参りました。"],a:1,e:"お越しになられる es doble keigo; 参る es para ti."},
  {q:"Ofreces guiar a un profesor:",o:["ご案内してさしあげます。","ご案内いたします。","案内してあげます。"],a:1,e:"〜てさしあげる hacia el oyente suena a favor que le haces."},
  {q:"Agradecer una charla de un profesor:",o:["大変参考になりました。","大変勉強になりました。","まあまあ良かったです。"],a:1,e:"参考になりました puede sonar a 'me sirvió de referencia' (un poco arrogante hacia superiores)."},
  {q:"Preguntar el nombre:",o:["お名前を頂戴できますか。","お名前を伺ってもよろしいでしょうか。","名前は？"],a:1,e:"頂戴 con nombres es una forma discutida; 伺う es lo estándar."},
  {q:"Hablando de TU universidad con otro académico:",o:["貴学","本学 / 私どもの大学","御校"],a:1,e:"本学 = nuestra universidad; 貴学 = la suya (escrito)."},
  {q:"Tú comiste (hablando con un profesor):",o:["お寿司を召し上がりました。","お寿司をいただきました。","お寿司を食べられました。"],a:1,e:"召し上がる es para el otro."},
  {q:"¿Está el profesor Tanaka? (recepción)",o:["田中先生はおられますか。","田中先生はいらっしゃいますか。","田中先生はおりますか。"],a:1,e:"おられる es regional/discutido; おる es humilde. いらっしゃる es seguro."},
  {q:"Pedir que te repitan:",o:["もう一回言って。","もう一度おっしゃっていただけますか。","もう一度申してください。"],a:1,e:"申す es humilde; no se pide al otro."}
];

// Frases de networking: cat, jp, es
JA.phrases = [
  ["Presentación","初めまして。コロンビア国立大学ボゴタ校、土木工学専攻のハビエル・カイタと申します。","Mucho gusto. Soy Javier Caita, de Ingeniería Civil de la Universidad Nacional de Colombia, sede Bogotá."],
  ["Presentación","SUEVIS研究グループに所属しております。","Pertenezco al grupo de investigación SUEVIS."],
  ["Presentación","今回、DTEで口頭発表をさせていただくことになりました。","Esta vez tendré el honor de hacer una presentación oral en DTE."],
  ["Presentación","専門は構造工学で、画像相関法による変位計測を研究しております。","Mi especialidad es ingeniería estructural; investigo medición de desplazamientos con correlación de imágenes."],
  ["Presentación","どうぞよろしくお願いいたします。","Encantado / quedo a su disposición."],
  ["Tarjetas","頂戴いたします。","(Al recibir una tarjeta) La recibo con gusto."],
  ["Tarjetas","私の名刺でございます。どうぞよろしくお願いいたします。","Esta es mi tarjeta. Mucho gusto."],
  ["Tarjetas","申し訳ございません、ただいま名刺を切らしておりまして。","Lo siento, se me acabaron las tarjetas."],
  ["Tarjetas","お名前は何とお読みすればよろしいでしょうか。","¿Cómo se lee su nombre?"],
  ["Preguntas","先ほどのご発表、大変興味深く拝聴いたしました。","Escuché su presentación con mucho interés."],
  ["Preguntas","一点お伺いしてもよろしいでしょうか。","¿Podría hacerle una pregunta?"],
  ["Preguntas","ご質問ありがとうございます。","Gracias por su pregunta."],
  ["Preguntas","おっしゃる通り、その点は本研究の課題の一つです。","Tal como dice, ese punto es uno de los retos de este estudio."],
  ["Preguntas","恐れ入りますが、ご質問の趣旨をもう一度確認させていただけますか。","Disculpe, ¿podría confirmar el sentido de su pregunta?"],
  ["Preguntas","その点につきましては、今後の研究で検討したいと考えております。","Ese punto quisiera estudiarlo en trabajos futuros."],
  ["Preguntas","手元にデータがございませんので、後ほどメールでお送りいたします。","No tengo los datos a la mano; se los envío luego por correo."],
  ["Mi investigación","本研究では、低コストで変位を計測する手法の確立を目的としております。","Este estudio busca establecer un método de bajo costo para medir desplazamientos."],
  ["Mi investigación","従来の手法と比べて、機材の費用を大幅に抑えられる点が特徴です。","Frente a métodos convencionales, reduce mucho el costo de equipos."],
  ["Mi investigación","現地での検証はまだ限られておりますが、良好な結果が得られております。","La validación en campo aún es limitada, pero los resultados son buenos."],
  ["Mi investigación","詳しくは論文をご覧いただければ幸いです。","Para más detalles, le agradecería revisar el artículo."],
  ["Contacto","もしよろしければ、連絡先を交換させていただけませんか。","Si le parece, ¿podríamos intercambiar contactos?"],
  ["Contacto","今後もご連絡させていただいてもよろしいでしょうか。","¿Me permite seguir en contacto con usted?"],
  ["Contacto","先生の研究室を見学させていただく機会があれば、大変光栄です。","Sería un honor tener la oportunidad de visitar su laboratorio."],
  ["Contacto","共同研究の可能性について、ぜひご相談させていただければと存じます。","Me gustaría conversar sobre la posibilidad de una investigación conjunta."],
  ["Recepción","ご一緒してもよろしいでしょうか。","¿Puedo acompañarlos?"],
  ["Recepción","どちらからいらっしゃったのですか。","¿De dónde viene usted?"],
  ["Recepción","日本は今回が初めてです。横浜はとても素敵な街ですね。","Es mi primera vez en Japón. Yokohama es una ciudad preciosa."],
  ["Recepción","本日は貴重なお話をありがとうございました。","Gracias por la valiosa conversación de hoy."],
  ["Recepción","お先に失礼いたします。","Con permiso, me retiro primero."],
  ["Correo","先日はDTEにてお話しさせていただき、誠にありがとうございました。","Muchas gracias por la conversación del otro día en DTE."],
  ["Correo","ご多忙のところ恐縮ですが、ご確認いただけますと幸いです。","Sé que está muy ocupado, pero le agradecería revisarlo."],
  ["Correo","引き続きどうぞよろしくお願い申し上げます。","Quedo atento. (cierre formal)"],
  ["Correo","件名：DTEでのご挨拶のお礼（コロンビア国立大学 ハビエル）","Asunto: Agradecimiento por el saludo en DTE (UNAL, Javier)"],
  ["Apuros","恐れ入りますが、もう少しゆっくりお話しいただけますか。","Disculpe, ¿podría hablar un poco más despacio?"],
  ["Apuros","失礼ですが、「〜」とはどういう意味でしょうか。","Disculpe, ¿qué significa «…»?"],
  ["Apuros","日本語がまだ不十分で、申し訳ございません。","Disculpe, mi japonés aún no es suficiente."],
  ["Apuros","英語で説明させていただいてもよろしいでしょうか。","¿Me permite explicarlo en inglés?"]
];

// Vocabulario: jp, lectura, es
JA.vocab = [
["学会","がっかい","congreso / sociedad académica"],["国際会議","こくさいかいぎ","conferencia internacional"],["口頭発表","こうとうはっぴょう","presentación oral"],["ポスター発表","ポスターはっぴょう","presentación de póster"],["座長","ざちょう","moderador de sesión"],["質疑応答","しつぎおうとう","preguntas y respuestas"],["講演","こうえん","conferencia, charla"],["基調講演","きちょうこうえん","conferencia magistral"],["懇親会","こんしんかい","cena/recepción de networking"],["発表者","はっぴょうしゃ","ponente"],["論文","ろんぶん","artículo, tesis"],["査読","さどく","revisión por pares"],["投稿","とうこう","envío de manuscrito"],["採択","さいたく","aceptación (de un trabajo)"],["共同研究","きょうどうけんきゅう","investigación conjunta"],["研究室","けんきゅうしつ","laboratorio / grupo de un profesor"],["指導教員","しどうきょういん","asesor, director"],["所属","しょぞく","afiliación"],["専攻","せんこう","especialidad, carrera"],["名刺","めいし","tarjeta de presentación"],["要旨","ようし","resumen (abstract)"],["発表資料","はっぴょうしりょう","diapositivas, material"],["引用","いんよう","cita"],["謝辞","しゃじ","agradecimientos"],["奨学金","しょうがくきん","beca"],["博士課程","はくしかてい","doctorado"],["修士課程","しゅうしかてい","maestría"],["学部生","がくぶせい","estudiante de pregrado"],
["土木工学","どぼくこうがく","ingeniería civil"],["構造工学","こうぞうこうがく","ingeniería estructural"],["地盤工学","じばんこうがく","ingeniería geotécnica"],["斜面","しゃめん","talud, ladera"],["地すべり","じすべり","deslizamiento"],["崩壊","ほうかい","colapso, falla"],["変位","へんい","desplazamiento"],["変形","へんけい","deformación"],["ひずみ","ひずみ","deformación unitaria"],["応力","おうりょく","esfuerzo"],["荷重","かじゅう","carga"],["死荷重","しかじゅう","carga muerta"],["活荷重","かつかじゅう","carga viva"],["梁","はり","viga"],["柱","はしら","columna"],["断面","だんめん","sección transversal"],["重心","じゅうしん","centro de gravedad"],["図心","ずしん","centroide"],["空隙","くうげき","vacío, poro"],["木材","もくざい","madera"],["竹","たけ","bambú"],["鉄筋","てっきん","acero de refuerzo"],["耐震","たいしん","sismorresistente"],["降雨","こうう","precipitación"],["流量","りゅうりょう","caudal"],["上水道","じょうすいどう","acueducto"],
["画像相関法","がぞうそうかんほう","correlación digital de imágenes (DIC)"],["干渉SAR","かんしょうサー","InSAR"],["衛星","えいせい","satélite"],["早期警報","そうきけいほう","alerta temprana"],["監視","かんし","monitoreo"],["計測","けいそく","medición"],["精度","せいど","precisión"],["誤差","ごさ","error"],["検証","けんしょう","validación"],["実験","じっけん","experimento"],["解析","かいせき","análisis"],["数値解析","すうちかいせき","análisis numérico"],["有限要素法","ゆうげんようそほう","método de elementos finitos"],["手法","しゅほう","método, técnica"],["従来","じゅうらい","convencional, hasta ahora"],["提案","ていあん","propuesta"],["考察","こうさつ","discusión (sección)"],["結論","けつろん","conclusión"],["課題","かだい","reto, tarea pendiente"],["今後の展望","こんごのてんぼう","perspectivas futuras"],["仮説","かせつ","hipótesis"],["感度分析","かんどぶんせき","análisis de sensibilidad"],["相関","そうかん","correlación"],["傾向","けいこう","tendencia"],["適用","てきよう","aplicación"],["汎用性","はんようせい","versatilidad"],["費用対効果","ひようたいこうか","costo-beneficio"],["現地調査","げんちちょうさ","trabajo de campo"],["防災","ぼうさい","prevención de desastres"],["維持管理","いじかんり","mantenimiento"],["老朽化","ろうきゅうか","envejecimiento (infraestructura)"],
["恐縮","きょうしゅく","sentirse apenado/agradecido"],["拝読","はいどく","leer (humilde)"],["拝聴","はいちょう","escuchar (humilde)"],["貴学","きがく","su universidad"],["本学","ほんがく","nuestra universidad"],["承知","しょうち","entendido (humilde)"],["ご多忙","ごたぼう","muy ocupado (del otro)"],["幸い","さいわい","afortunado; 〜と幸いです"]
];

// La gramática N5–N1 está en data-gram-n5.js … data-gram-n1.js (estructuras, usos, ejemplos y lecturas).

// Simulaciones: t título, s escenario, steps: [{n: lo que dice el interlocutor, o:[[texto, correcto?, retroalimentación]]}]
JA.roles = [
{t:"Intercambio de tarjetas (名刺交換)",s:"Pausa de café. Un profesor japonés se acerca.",steps:[
 {n:"初めまして。東都大学の田中と申します。",o:[["初めまして。コロンビア国立大学のハビエルと申します。どうぞよろしくお願いいたします。",1,"Perfecto: と申します + よろしくお願いいたします."],["あ、田中さん！よろしく！",0,"Demasiado casual para un profesor."],["初めまして。ハビエルでいらっしゃいます。",0,"いらっしゃる es sonkeigo: nunca para ti mismo."]]},
 {n:"こちら、私の名刺です。",o:[["頂戴いたします。",1,"Recíbela con ambas manos y míralo un momento antes de guardarla."],["ありがとう、もらいます。",0,"もらう es neutro; usa 頂戴いたします."],["いただかせていただきます。",0,"Exceso de keigo, suena artificial."]]},
 {n:"ハビエルさんのご専門は何ですか。",o:[["土木工学で、画像解析による変位計測を研究しております。",1,"研究しております: humilde y natural."],["土木工学をご研究しております。",0,"ご＋para tu propia acción no corresponde aquí."],["土木工学をやってる。",0,"Registro demasiado informal."]]},
 {n:"面白いですね。発表はいつですか。",o:[["明日の午後のセッションで発表いたします。よろしければ、ぜひお越しください。",1,"Invitas con よろしければ: cortés y efectivo."],["明日の午後です。来てください。",0,"Correcto pero brusco; suaviza con よろしければ / ぜひお越しください."],["明日の午後に発表なさいます。",0,"なさる es para el otro."]]}
]},
{t:"Preguntas tras tu presentación (質疑応答)",s:"Terminas tu charla. El moderador abre preguntas.",steps:[
 {n:"大変興味深いご発表でした。現地での検証はされていますか。",o:[["ご質問ありがとうございます。現時点では二か所で検証しており、誤差は数ミリ程度でした。",1,"Agradeces y respondes con dato concreto."],["いい質問ですね。",0,"En Japón puede sonar evaluador/condescendiente hacia quien pregunta."],["はい、しました。",0,"Muy seco; agradece y amplía."]]},
 {n:"雨季の影響については、どうお考えですか。",o:[["おっしゃる通り、重要な点です。今回は乾季のデータのみですので、今後の課題として検討したいと考えております。",1,"Reconoces la limitación y la conviertes en trabajo futuro."],["それは関係ないと思います。",0,"Descartar la pregunta es mala estrategia."],["わかりません。",0,"Mejor: 現時点では検討できておりませんが…"]]},
 {n:"データを共有していただくことは可能でしょうか。",o:[["はい、可能です。後ほどメールでお送りいたしますので、名刺をいただけますでしょうか。",1,"Conviertes la pregunta en contacto: ideal."],["いいですよ、あげます。",0,"あげる hacia un superior: evita; usa お送りいたします."],["データはお送りになります。",0,"お〜になる es sonkeigo."]]}
]},
{t:"Recepción del congreso (懇親会)",s:"Cena de networking. Una investigadora conversa contigo.",steps:[
 {n:"ハビエルさん、日本は初めてですか。",o:[["はい、今回が初めてです。横浜の街並みにとても感動しております。",1,"Natural y amable."],["うん、初めて！",0,"Demasiado informal."],["はい、初めていらっしゃいます。",0,"いらっしゃる para ti: incorrecto."]]},
 {n:"もう何か召し上がりましたか。",o:[["はい、先ほどお寿司をいただきました。とてもおいしかったです。",1,"いただく para tu propia acción."],["はい、お寿司を召し上がりました。",0,"召し上がる es solo para el otro."],["はい、寿司を食べた。",0,"Registro informal."]]},
 {n:"今後はどんな研究をなさりたいですか。",o:[["日本の研究機関と協力して、斜面の早期警報システムを発展させたいと考えております。",1,"〜たいと考えております: formal y con visión."],["わかりません、まだ学生なので。",0,"Desaprovechas la oportunidad de networking."],["日本で研究したいです！お願いします！",0,"Directo en exceso; estructura tu interés."]]},
 {n:"そろそろお開きですね。",o:[["本日は貴重なお話をありがとうございました。今後もご連絡させていただいてもよろしいでしょうか。",1,"Cierre perfecto + pides permiso para mantener contacto."],["じゃあ、また！",0,"Informal."],["お疲れ様でした。ご苦労様でした。",0,"ご苦労様 es de superior a inferior."]]}
]},
{t:"Pedir visitar un laboratorio",s:"Después de la sesión hablas con el profesor Suzuki.",steps:[
 {n:"何かご質問はありますか。",o:[["もしご迷惑でなければ、学会の後で先生の研究室を見学させていただけないでしょうか。",1,"Petición indirecta y muy cortés."],["研究室に行きたいです。",0,"Demasiado directo."],["研究室を見学してあげます。",0,"〜てあげる: totalmente inapropiado."]]},
 {n:"いいですよ。いつがご都合よろしいですか。",o:[["先生のご都合に合わせます。三月十二日以降でしたら、いつでも伺えます。",1,"Te adaptas y das un rango concreto."],["いつでもいいよ。",0,"Informal."],["三月十二日に参ってください。",0,"参る es humilde y para ti; además das una orden."]]}
]},
{t:"Registro en recepción (受付)",s:"Llegas el primer día al recinto.",steps:[
 {n:"おはようございます。ご登録はお済みですか。",o:[["はい、発表者のハビエル・カイタです。名札を受け取りに参りました。",1,"参りました: humilde y claro."],["はい、来ました。",0,"Poco informativo e informal."],["はい、名札をもらいたいです。",0,"Mejor: 受け取りに参りました."]]},
 {n:"発表者の方は、こちらで発表資料をご提出ください。",o:[["承知いたしました。USBでお渡ししてもよろしいでしょうか。",1,"承知いたしました + pregunta cortés."],["了解です。",0,"了解 con personal de recepción formal: mejor 承知いたしました."],["はい、出す。",0,"Informal."]]}
]},
{t:"Correo de seguimiento",s:"Elige la mejor frase para cada parte del correo al profesor Tanaka.",steps:[
 {n:"Saludo inicial:",o:[["東都大学　田中先生\n\nコロンビア国立大学のハビエル・カイタでございます。",1,"Destinatario + presentación."],["田中さんへ\nこんにちは！ハビエルです。",0,"Informal para un profesor."],["Dear 田中先生",0,"Mezcla de idiomas: evita."]]},
 {n:"Cuerpo:",o:[["先日はDTEにてお話しさせていただき、誠にありがとうございました。先生のご研究について伺い、大変勉強になりました。",1,"Agradeces y mencionas lo concreto."],["この前はどうも。話、面白かったです。",0,"Muy informal."],["先日は私の発表をご覧になって差し上げました。",0,"Mezcla incorrecta de sonkeigo y さしあげる."]]},
 {n:"Petición:",o:[["お約束しておりましたデータを添付いたします。ご多忙のところ恐縮ですが、ご確認いただけますと幸いです。",1,"Fórmula estándar de cortesía."],["データ送ります。見てください。",0,"Directo y sin cortesía."],["データをご送付になります。",0,"お〜になる es para el otro."]]},
 {n:"Cierre:",o:[["今後ともどうぞよろしくお願い申し上げます。",1,"Cierre formal estándar."],["じゃあ、また。",0,"Informal."],["よろしく！",0,"Informal."]]}
]}
];

// Lecturas propias
JA.readings = [
{t:"斜面監視と衛星データ",j:"日本は山が多く、毎年のように大雨による地すべりが発生している。近年、人工衛星の干渉SARを用いて、地表面のわずかな変位を広い範囲で監視する技術が注目されている。この手法の利点は、現地に機材を設置しなくても、数ミリ単位の変化をとらえられる点である。一方で、植生が多い地域では精度が下がるという課題もある。そのため、現地計測と組み合わせて検証することが重要だと考えられている。",e:"Japón es montañoso y casi cada año hay deslizamientos por lluvias fuertes. Recientemente llama la atención el InSAR satelital para monitorear desplazamientos mínimos en áreas amplias. Su ventaja: detectar cambios milimétricos sin instalar equipos en campo. Pero en zonas con mucha vegetación la precisión baja, por eso es importante validar combinándolo con mediciones de campo.",q:[{q:"この手法の利点は何ですか。",o:["機材が安いこと","現地に機材を置かずに小さな変化がわかること","植生が多い地域で精度が高いこと"],a:1},{q:"筆者が重要だと考えていることは？",o:["衛星データだけを使うこと","現地計測と組み合わせて検証すること","大雨の日に計測すること"],a:1}]},
{t:"初めての国際学会",j:"大学院一年目の春、私は初めて国際学会で発表した。発表そのものよりも緊張したのは、質疑応答だった。予想していなかった質問を受け、頭が真っ白になったが、「ご質問ありがとうございます。少し考えさせていただけますか」と言ったおかげで、落ち着いて答えることができた。その後の懇親会では、質問してくださった先生と名刺を交換し、今では共同研究を進めている。",e:"En la primavera de mi primer año de posgrado presenté por primera vez en un congreso internacional. Lo que más me puso nervioso fue la sesión de preguntas. Me hicieron una pregunta inesperada y quedé en blanco, pero gracias a decir 'Gracias por su pregunta, ¿me permite pensarlo un momento?', pude responder con calma. En la recepción intercambié tarjetas con ese profesor y hoy hacemos investigación conjunta.",q:[{q:"筆者が一番緊張したのは何ですか。",o:["発表","質疑応答","懇親会"],a:1},{q:"落ち着いて答えられたのはなぜですか。",o:["答えを準備していたから","少し時間をもらうフレーズを使ったから","英語で答えたから"],a:1},{q:"その後どうなりましたか。",o:["その先生と共同研究をしている","二度と会わなかった","別の学会で再会した"],a:0}]},
{t:"敬語は「距離」の言葉",j:"敬語は単に丁寧な言葉ではなく、相手との距離を表す言葉だと言われる。初対面の相手や目上の人には、尊敬語や謙譲語を使って適切な距離をとる。しかし、親しくなっても同じ敬語を使い続けると、かえって冷たい印象を与えることもある。大切なのは、文法の正しさだけでなく、場面と関係に合わせて言葉を選ぶことである。",e:"Se dice que el keigo no es solo lenguaje cortés sino lenguaje que expresa distancia. Con desconocidos o superiores se usan sonkeigo y kenjōgo para mantener la distancia apropiada. Pero si, ya con confianza, sigues usando el mismo keigo, puede dar impresión fría. Lo importante no es solo la corrección gramatical, sino elegir palabras según la situación y la relación.",q:[{q:"筆者によると、敬語は何を表しますか。",o:["相手との距離","話し手の年齢","文法の知識"],a:0},{q:"親しくなっても同じ敬語を使い続けると？",o:["もっと尊敬される","冷たい印象を与えることがある","文法的に間違いになる"],a:1}]}
];

// Pronunciación (enfoque aiueo.cc: 特殊拍 y acento)
JA.pron = [
 {t:"Vocal larga",p:[["おばさん","tía / señora"],["おばあさん","abuela"]]},
 {t:"Vocal larga",p:[["おじさん","tío / señor"],["おじいさん","abuelo"]]},
 {t:"Vocal larga",p:[["ビル","edificio"],["ビール","cerveza"]]},
 {t:"Vocal larga",p:[["ここ","aquí"],["こうこう","bachillerato"]]},
 {t:"Consonante doble (っ)",p:[["きて","ven"],["きって","sello / corta"]]},
 {t:"Consonante doble (っ)",p:[["さか","cuesta"],["さっか","escritor"]]},
 {t:"Consonante doble (っ)",p:[["いて","estando"],["いって","yendo / diciendo"]]},
 {t:"Consonante doble (っ)",p:[["おと","sonido"],["おっと","esposo"]]},
 {t:"ん / sin ん",p:[["かに","cangrejo"],["かんに","(en) lata"]]},
 {t:"Contraste: しゅ / しゅう",p:[["しゅじん","esposo"],["しゅうじん","prisionero"]]},
 {t:"Contraste: ゆ / ゆう",p:[["ゆき","nieve"],["ゆうき","valor (coraje)"]]},
 {t:"Contraste: ひょ / ひょう",p:[["ひよう","costo"],["ひょう","tabla / granizo"]]}
];

JA.resources = [
 // Listas de jlptsensei.com por nivel (verificadas el 8-12-2026: gramática, vocabulario, kanji y simulacro)
 ["JLPT Sensei · Gramática N5","https://jlptsensei.com/jlpt-n5-grammar-list/","84 estructuras; coinciden todas con la pestaña Gramática (en orden de aprendizaje)."],
 ["JLPT Sensei · Vocabulario N5","https://jlptsensei.com/jlpt-n5-vocabulary-list/","644 palabras en el sitio; mazo propio de 167 en Tarjetas, alineado con los niveles del sitio."],
 ["JLPT Sensei · Kanji N5","https://jlptsensei.com/jlpt-n5-kanji-list/","80 kanji; coinciden todos con la pestaña JLPT."],
 ["JLPT Sensei · Simulacro N5","https://jlptsensei.com/downloads/jlpt-n5-practice-test/","Simulacro oficial en PDF con audio MP3: también dentro de la pestaña Simulacros → Simulacro N5."],
 ["JLPT Sensei · Tarjetas de gramática N5","https://jlptsensei.com/downloads/jlpt-n5-grammar-list-flashcards/","Tarjetas descargables de la gramática N5."],
 ["JLPT Sensei · Gramática N4","https://jlptsensei.com/jlpt-n4-grammar-list/","132 estructuras; coinciden todas con la pestaña Gramática (en orden de aprendizaje)."],
 ["JLPT Sensei · Vocabulario N4","https://jlptsensei.com/jlpt-n4-vocabulary-list/","571 palabras en el sitio; mazo propio de 155 en Tarjetas, alineado con los niveles del sitio."],
 ["JLPT Sensei · Kanji N4","https://jlptsensei.com/jlpt-n4-kanji-list/","167 kanji; coinciden todos con la pestaña JLPT."],
 ["JLPT Sensei · Simulacro N4","https://jlptsensei.com/downloads/jlpt-n4-practice-test/","Simulacro oficial en PDF con audio MP3: también dentro de la pestaña Simulacros → Simulacro N4."],
 ["JLPT Sensei · Tarjetas de gramática N4","https://jlptsensei.com/downloads/jlpt-n4-grammar-list-flashcards/","Tarjetas descargables de la gramática N4."],
 ["JLPT Sensei · Gramática N3","https://jlptsensei.com/jlpt-n3-grammar-list/","182 estructuras; coinciden todas con la pestaña Gramática (en orden de aprendizaje)."],
 ["JLPT Sensei · Vocabulario N3","https://jlptsensei.com/jlpt-n3-vocabulary-list/","192 palabras en el sitio (lista en construcción); mazo propio de 150 en Tarjetas, alineado con los niveles del sitio."],
 ["JLPT Sensei · Kanji N3","https://jlptsensei.com/jlpt-n3-kanji-list/","370 kanji; coinciden con la pestaña JLPT (la app añade 念)."],
 ["JLPT Sensei · Simulacro N3","https://jlptsensei.com/downloads/jlpt-n3-practice-test/","Simulacro oficial en PDF con audio MP3: también dentro de la pestaña Simulacros → Simulacro N3."],
 ["JLPT Sensei · Tarjetas de gramática N3","https://jlptsensei.com/downloads/jlpt-n3-grammar-list-flashcards/","Tarjetas descargables de la gramática N3."],
 ["JLPT Sensei · Gramática N2","https://jlptsensei.com/jlpt-n2-grammar-list/","197 estructuras; coinciden todas con la pestaña Gramática (en orden de aprendizaje)."],
 ["JLPT Sensei · Vocabulario N2","https://jlptsensei.com/jlpt-n2-vocabulary-list/","99 palabras en el sitio (lista en construcción); mazo propio de 150 en Tarjetas, alineado con los niveles del sitio."],
 ["JLPT Sensei · Kanji N2","https://jlptsensei.com/jlpt-n2-kanji-list/","374 kanji; coinciden todos con la pestaña JLPT."],
 ["JLPT Sensei · Simulacro N2","https://jlptsensei.com/downloads/jlpt-n2-practice-test/","Simulacro oficial en PDF con audio MP3: también dentro de la pestaña Simulacros → Simulacro N2."],
 ["JLPT Sensei · Tarjetas de gramática N2","https://jlptsensei.com/downloads/jlpt-n2-grammar-list-flashcards/","Tarjetas descargables de la gramática N2."],
 ["JLPT Sensei · Gramática N1","https://jlptsensei.com/jlpt-n1-grammar-list/","253 estructuras; coinciden todas con la pestaña Gramática (en orden de aprendizaje)."],
 ["JLPT Sensei · Vocabulario N1","https://jlptsensei.com/jlpt-n1-vocabulary-list/","17 palabras en el sitio (lista en construcción); mazo propio de 150 en Tarjetas, alineado con los niveles del sitio."],
 ["JLPT Sensei · Kanji N1","https://jlptsensei.com/jlpt-n1-kanji-list/","1504 kanji (lista en construcción, con muchos de nombres propios); todos están en la pestaña JLPT, que añade 107 más (1611), cada uno con etiqueta de uso."],
 ["JLPT Sensei · Simulacro N1","https://jlptsensei.com/downloads/jlpt-n1-practice-test/","Simulacro oficial en PDF con audio MP3: también dentro de la pestaña Simulacros → Simulacro N1."],
 ["JLPT Sensei · Tarjetas de gramática N1","https://jlptsensei.com/downloads/jlpt-n1-grammar-list-flashcards/","Tarjetas descargables de la gramática N1."],
 ["JLPTMatome · Gramática N3","https://www.jlptmatome.com/lessons/n3/grammar","188 puntos de gramática N3 con ejemplos; sigue el orden de la app."],
 ["JLPTMatome · Gramática N2","https://www.jlptmatome.com/lessons/n2/grammar","Siguiente nivel tras N3."],
 ["aiueo.cc · Pronunciación","https://aiueo.cc/pages_v2/ja/pronounce.php","Acento, 特殊拍 y ritmo con audio nativo."],
 ["aiueo.cc · Diálogos","https://aiueo.cc/pages_v2/ja/dialogs.php","Conversaciones con audio para shadowing."],
 ["aiueo.cc · Gramática","https://aiueo.cc/pages_v2/ja/grammars.php","Gramática N5–N1 con audio."],
 ["Tofugu · Gramática","https://www.tofugu.com/japanese-grammar/","Guías en profundidad (ている/てある/ておく, ばかり/ところ…)."],
 ["Tofugu · Expresar incertidumbre","https://www.tofugu.com/japanese/expressing-uncertainty-in-japanese/","Útil para responder preguntas sin sobreafirmar."],
 ["Tofugu · Katakanización","https://www.tofugu.com/japanese/katakanization/","Para pronunciar términos técnicos en katakana."]
];

// Libros de la carpeta y su uso (rutas relativas a esta app)
JA.books = [
 ["Shin Kanzen Master N3 - Gramatica (3A 2012).pdf","Gramática N3: 1 unidad por semana (martes)."],
 ["(日本語総まとめ) 佐々木 仁子, 松本 紀子, Hitoko Sasaki, Noriko Matsumoto - 日本語総まとめ N2 文法. Nihongo So-matome N2 Grammar-Ask (2011).pdf","Gramática N2: 1 día del libro por noche en fase 2."],
 ["(日本語総まとめ) 佐々木 仁子, 松本 紀子, Hitoko Sasaki, Noriko Matsumoto - 日本語総まとめ N2 読解. Nihongo So-matome N2 Reading Comprehension-Ask (2011).pdf","Lectura N2: domingos."],
 ["(日本語総まとめ) 佐々木 仁子, 松本 紀子, Hitoko Sasaki, Noriko Matsumoto - 日本語総まとめ N2 漢字. Nihongo So-matome N2 Kanji-Ask (2010).pdf","Kanji N2: 10 min cada noche."],
 ["Shin Kanzen Master N2 - Gramatica.pdf","Gramática N2: alterna con Sō-matome N2 en la fase 2."],
 ["Shin Kanzen Master N2 - Lectura.pdf","Lectura N2 con estrategias: domingos de la fase 3."],
 ["Marugoto Chukyu 1 (B1) - Japan Foundation.pdf","Situaciones comunicativas reales: base del bloque de conversación."],
 ["Intermediate Kanji Book (Kano Chieko).pdf","Kanji académicos de apoyo."],
 ["A New Approach to Intermediate Japanese - 40 Topics vol1.pdf","Temas para hablar 2–3 minutos (práctica de opinión)."],
 ["自動詞・他動詞.pdf","Repaso de verbos transitivos/intransitivos (útil para describir experimentos)."]
];

// Furigana de las lecturas (mismo orden que JA.readings). Formato: 漢字{かな}
JA.furi = [
"日本{にほん}は山{やま}が多{おお}く、毎年{まいとし}のように大雨{おおあめ}による地{じ}すべりが発生{はっせい}している。近年{きんねん}、人工衛星{じんこうえいせい}の干渉{かんしょう}SARを用{もち}いて、地表面{ちひょうめん}のわずかな変位{へんい}を広{ひろ}い範囲{はんい}で監視{かんし}する技術{ぎじゅつ}が注目{ちゅうもく}されている。この手法{しゅほう}の利点{りてん}は、現地{げんち}に機材{きざい}を設置{せっち}しなくても、数{すう}ミリ単位{たんい}の変化{へんか}をとらえられる点{てん}である。一方{いっぽう}で、植生{しょくせい}が多{おお}い地域{ちいき}では精度{せいど}が下{さ}がるという課題{かだい}もある。そのため、現地{げんち}計測{けいそく}と組{く}み合{あ}わせて検証{けんしょう}することが重要{じゅうよう}だと考{かんが}えられている。",
"大学院{だいがくいん}一年目{いちねんめ}の春{はる}、私{わたし}は初{はじ}めて国際{こくさい}学会{がっかい}で発表{はっぴょう}した。発表{はっぴょう}そのものよりも緊張{きんちょう}したのは、質疑応答{しつぎおうとう}だった。予想{よそう}していなかった質問{しつもん}を受{う}け、頭{あたま}が真{ま}っ白{しろ}になったが、「ご質問{しつもん}ありがとうございます。少{すこ}し考{かんが}えさせていただけますか」と言{い}ったおかげで、落{お}ち着{つ}いて答{こた}えることができた。その後{あと}の懇親会{こんしんかい}では、質問{しつもん}してくださった先生{せんせい}と名刺{めいし}を交換{こうかん}し、今{いま}では共同{きょうどう}研究{けんきゅう}を進{すす}めている。",
"敬語{けいご}は単{たん}に丁寧{ていねい}な言葉{ことば}ではなく、相手{あいて}との距離{きょり}を表{あらわ}す言葉{ことば}だと言{い}われる。初対面{しょたいめん}の相手{あいて}や目上{めうえ}の人{ひと}には、尊敬語{そんけいご}や謙譲語{けんじょうご}を使{つか}って適切{てきせつ}な距離{きょり}をとる。しかし、親{した}しくなっても同{おな}じ敬語{けいご}を使{つか}い続{つづ}けると、かえって冷{つめ}たい印象{いんしょう}を与{あた}えることもある。大切{たいせつ}なのは、文法{ぶんぽう}の正{ただ}しさだけでなく、場面{ばめん}と関係{かんけい}に合{あ}わせて言葉{ことば}を選{えら}ぶことである。"
];
