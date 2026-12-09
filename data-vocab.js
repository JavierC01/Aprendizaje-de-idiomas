// Mazos de vocabulario JLPT por nivel (selección propia de palabras frecuentes de cada nivel; referencia de temas: listas de jlptsensei.com).
// Formato: "palabra|lectura|significado". Un 4.º campo (p. ej. "|N5") marca una palabra que jlptsensei.com sitúa en otro nivel:
// se oculta en este mazo (sin alterar el progreso de las demás) y aparece en el mazo de ese nivel. Revisado el 8-12-2026.
var VOCAB = window.VOCAB = {};
VOCAB.N5 = [
"私|わたし|yo","あなた|あなた|tú, usted","人|ひと|persona","友だち|ともだち|amigo","先生|せんせい|profesor","学生|がくせい|estudiante","家族|かぞく|familia","父|ちち|(mi) padre","母|はは|(mi) madre","兄|あに|(mi) hermano mayor",
"姉|あね|(mi) hermana mayor","弟|おとうと|hermano menor","妹|いもうと|hermana menor","子ども|こども|niño","男|おとこ|hombre","女|おんな|mujer","名前|なまえ|nombre","国|くに|país","日本|にほん|Japón","言葉|ことば|palabra, idioma",
"学校|がっこう|escuela","大学|だいがく|universidad","教室|きょうしつ|aula","会社|かいしゃ|empresa","病院|びょういん|hospital","銀行|ぎんこう|banco","駅|えき|estación","店|みせ|tienda","部屋|へや|habitación","家|いえ|casa",
"道|みち|camino, calle","町|まち|ciudad, barrio","山|やま|montaña","川|かわ|río","海|うみ|mar","空|そら|cielo","天気|てんき|tiempo (clima)","雨|あめ|lluvia","雪|ゆき|nieve","風|かぜ|viento",
"朝|あさ|mañana","昼|ひる|mediodía","晩|ばん|noche","夜|よる|noche","今日|きょう|hoy","明日|あした|mañana (día)","昨日|きのう|ayer","今|いま|ahora","時間|じかん|tiempo, horas","毎日|まいにち|todos los días",
"週|しゅう|semana","月|つき|luna; mes","年|とし|año","春|はる|primavera","夏|なつ|verano","秋|あき|otoño","冬|ふゆ|invierno","水|みず|agua","お茶|おちゃ|té","ご飯|ごはん|arroz cocido; comida",
"肉|にく|carne","魚|さかな|pescado","野菜|やさい|verdura","果物|くだもの|fruta","卵|たまご|huevo","パン|パン|pan","牛乳|ぎゅうにゅう|leche","料理|りょうり|cocina, plato","本|ほん|libro","新聞|しんぶん|periódico",
"手紙|てがみ|carta","電話|でんわ|teléfono","写真|しゃしん|foto","映画|えいが|película","音楽|おんがく|música","歌|うた|canción","車|くるま|coche","電車|でんしゃ|tren","自転車|じてんしゃ|bicicleta","飛行機|ひこうき|avión",
"お金|おかね|dinero","切符|きっぷ|boleto","傘|かさ|paraguas","鞄|かばん|bolso","靴|くつ|zapatos","服|ふく|ropa","机|つくえ|escritorio","椅子|いす|silla","窓|まど|ventana","ドア|ドア|puerta",
"体|からだ|cuerpo","頭|あたま|cabeza","目|め|ojo","耳|みみ|oreja","口|くち|boca","手|て|mano","足|あし|pie, pierna","病気|びょうき|enfermedad","薬|くすり|medicina","犬|いぬ|perro",
"猫|ねこ|gato","花|はな|flor","木|き|árbol","色|いろ|color","上|うえ|arriba","下|した|abajo","前|まえ|delante","後ろ|うしろ|detrás","右|みぎ|derecha","左|ひだり|izquierda",
"中|なか|dentro","外|そと|fuera","近く|ちかく|cerca","大きい|おおきい|grande","小さい|ちいさい|pequeño","新しい|あたらしい|nuevo","古い|ふるい|viejo","高い|たかい|alto; caro","安い|やすい|barato","暑い|あつい|caluroso",
"寒い|さむい|frío (clima)","楽しい|たのしい|divertido","難しい|むずかしい|difícil","易しい|やさしい|fácil","忙しい|いそがしい|ocupado","静か|しずか|tranquilo","元気|げんき|sano, animado","好き|すき|que gusta","上手|じょうず|hábil","有名|ゆうめい|famoso",
"行く|いく|ir","来る|くる|venir","帰る|かえる|volver","食べる|たべる|comer","飲む|のむ|beber","見る|みる|ver","聞く|きく|oír; preguntar","話す|はなす|hablar","読む|よむ|leer","書く|かく|escribir",
"買う|かう|comprar","起きる|おきる|levantarse","寝る|ねる|dormir","働く|はたらく|trabajar","休む|やすむ|descansar","勉強する|べんきょうする|estudiar","会う|あう|encontrarse con","待つ|まつ|esperar","住む|すむ|vivir","分かる|わかる|entender",
"授業|じゅぎょう|clase","宿題|しゅくだい|tarea","質問|しつもん|pregunta","問題|もんだい|problema","地図|ちず|mapa","医者|いしゃ|médico","声|こえ|voz","全部|ぜんぶ|todo","半分|はんぶん|mitad","大切|たいせつ|importante",
"便利|べんり|práctico","止まる|とまる|detenerse","頼む|たのむ|pedir","貸す|かす|prestar","借りる|かりる|pedir prestado","生まれる|うまれる|nacer","電気|でんき|electricidad"
];
VOCAB.N4 = [
"意見|いけん|opinión","経験|けいけん|experiencia","説明|せつめい|explicación","準備|じゅんび|preparación","予定|よてい|plan, agenda","約束|やくそく|promesa; cita","計画|けいかく|plan","試験|しけん|examen","研究|けんきゅう|investigación","授業|じゅぎょう|clase|N5",
"宿題|しゅくだい|tarea|N5","質問|しつもん|pregunta|N5","答え|こたえ|respuesta","問題|もんだい|problema|N5","理由|りゆう|razón","原因|げんいん|causa","結果|けっか|resultado","興味|きょうみ|interés","趣味|しゅみ|pasatiempo","習慣|しゅうかん|costumbre",
"文化|ぶんか|cultura","社会|しゃかい|sociedad","経済|けいざい|economía","政治|せいじ|política","世界|せかい|mundo","地図|ちず|mapa|N5","場所|ばしょ|lugar","住所|じゅうしょ|dirección","近所|きんじょ|vecindario","空港|くうこう|aeropuerto",
"交通|こうつう|tráfico, transporte","事故|じこ|accidente","工事|こうじ|obras","地震|じしん|terremoto","台風|たいふう|tifón","火事|かじ|incendio","警察|けいさつ|policía","会議|かいぎ|reunión","会場|かいじょう|lugar del evento","受付|うけつけ|recepción",
"係|かかり|encargado","社長|しゃちょう|presidente (empresa)","部長|ぶちょう|jefe de departamento","客|きゃく|cliente, visita","店員|てんいん|dependiente","医者|いしゃ|médico|N5","看護師|かんごし|enfermero","技術|ぎじゅつ|técnica, tecnología","機械|きかい|máquina","道具|どうぐ|herramienta",
"材料|ざいりょう|material","品物|しなもの|artículo","値段|ねだん|precio","料金|りょうきん|tarifa","給料|きゅうりょう|sueldo","お土産|おみやげ|recuerdo (regalo)","贈り物|おくりもの|regalo","気持ち|きもち|sentimiento","心|こころ|corazón, mente","力|ちから|fuerza",
"声|こえ|voz|N5","音|おと|sonido","匂い|におい|olor","味|あじ|sabor","形|かたち|forma","大きさ|おおきさ|tamaño","重さ|おもさ|peso","速さ|はやさ|velocidad","途中|とちゅう|a mitad de camino","最初|さいしょ|el principio",
"最後|さいご|el final","以上|いじょう|más de","以下|いか|menos de","全部|ぜんぶ|todo|N5","半分|はんぶん|mitad|N5","普通|ふつう|normal","特別|とくべつ|especial","大切|たいせつ|importante|N5","必要|ひつよう|necesario","便利|べんり|práctico|N5",
"不便|ふべん|incómodo","安全|あんぜん|seguro","危険|きけん|peligroso","丁寧|ていねい|cortés, cuidadoso","親切|しんせつ|amable","熱心|ねっしん|entusiasta|N3","残念|ざんねん|lamentable","複雑|ふくざつ|complicado","簡単|かんたん|sencillo","正しい|ただしい|correcto",
"珍しい|めずらしい|raro, poco común","厳しい|きびしい|estricto","優しい|やさしい|amable","怖い|こわい|que da miedo","嬉しい|うれしい|contento","悲しい|かなしい|triste","恥ずかしい|はずかしい|vergonzoso","細かい|こまかい|minucioso","浅い|あさい|poco profundo","深い|ふかい|profundo",
"集める|あつめる|reunir","調べる|しらべる|investigar","比べる|くらべる|comparar","決める|きめる|decidir","続ける|つづける|continuar","始める|はじめる|empezar","届ける|とどける|entregar","伝える|つたえる|transmitir","届く|とどく|llegar (envío)","運ぶ|はこぶ|transportar",
"直す|なおす|arreglar, corregir","壊れる|こわれる|romperse","止まる|とまる|detenerse|N5","動く|うごく|moverse","変わる|かわる|cambiar","増える|ふえる|aumentar","減る|へる|disminuir","慣れる|なれる|acostumbrarse","間に合う|まにあう|llegar a tiempo","遅れる|おくれる|retrasarse",
"迎える|むかえる|recibir (a alguien)","送る|おくる|enviar; despedir","案内する|あんないする|guiar","相談する|そうだんする|consultar","連絡する|れんらくする|contactar","予約する|よやくする|reservar","利用する|りようする|utilizar","注意する|ちゅういする|tener cuidado","心配する|しんぱいする|preocuparse","安心する|あんしんする|tranquilizarse",
"喜ぶ|よろこぶ|alegrarse","驚く|おどろく|sorprenderse","怒る|おこる|enfadarse","笑う|わらう|reír","泣く|なく|llorar","褒める|ほめる|elogiar","叱る|しかる|regañar","謝る|あやまる|disculparse","頼む|たのむ|pedir|N5","断る|ことわる|rechazar",
"探す|さがす|buscar","見つける|みつける|encontrar","拾う|ひろう|recoger","捨てる|すてる|tirar","貸す|かす|prestar|N5","借りる|かりる|pedir prestado|N5","払う|はらう|pagar","選ぶ|えらぶ|elegir","育てる|そだてる|criar","生まれる|うまれる|nacer|N5",
"関係|かんけい|relación","割合|わりあい|proporción","失敗|しっぱい|fracaso","自由|じゆう|libertad","番組|ばんぐみ|programa (TV)","表|ひょう|tabla","機会|きかい|oportunidad","将来|しょうらい|futuro","最近|さいきん|últimamente","競争|きょうそう|competencia",
"工場|こうじょう|fábrica","適当|てきとう|adecuado; a la ligera","十分|じゅうぶん|suficiente","向かう|むかう|dirigirse","通う|かよう|ir regularmente","移る|うつる|trasladarse","揺れる|ゆれる|sacudirse","規則|きそく|regla","法律|ほうりつ|ley","産業|さんぎょう|industria",
"人口|じんこう|población","生じる|しょうじる|surgir"
];
VOCAB.N3 = [
"影響|えいきょう|influencia","関係|かんけい|relación|N4","状態|じょうたい|estado","状況|じょうきょう|situación","条件|じょうけん|condición","目的|もくてき|objetivo","方法|ほうほう|método","手段|しゅだん|medio","過程|かてい|proceso","段階|だんかい|etapa",
"範囲|はんい|alcance","程度|ていど|grado","割合|わりあい|proporción|N4","平均|へいきん|promedio","合計|ごうけい|total","増加|ぞうか|aumento","減少|げんしょう|disminución","変化|へんか|cambio","発展|はってん|desarrollo","進歩|しんぽ|progreso",
"成功|せいこう|éxito","失敗|しっぱい|fracaso|N4","努力|どりょく|esfuerzo","能力|のうりょく|capacidad","才能|さいのう|talento","責任|せきにん|responsabilidad","義務|ぎむ|deber","権利|けんり|derecho","自由|じゆう|libertad|N4","平和|へいわ|paz",
"環境|かんきょう|medio ambiente","資源|しげん|recursos","自然|しぜん|naturaleza","地球|ちきゅう|la Tierra","災害|さいがい|desastre","被害|ひがい|daños","防災|ぼうさい|prevención de desastres","避難|ひなん|evacuación","警報|けいほう|alerta","情報|じょうほう|información",
"報告|ほうこく|informe","記事|きじ|artículo","番組|ばんぐみ|programa (TV)|N4","広告|こうこく|anuncio","資料|しりょう|documentos, datos","書類|しょるい|papeles","記録|きろく|registro","内容|ないよう|contenido","題名|だいめい|título","表|ひょう|tabla|N4",
"機会|きかい|oportunidad|N4","期間|きかん|periodo","期限|きげん|plazo","締め切り|しめきり|fecha límite","将来|しょうらい|futuro|N4","過去|かこ|pasado","現在|げんざい|presente","最近|さいきん|últimamente|N4","当時|とうじ|en aquel entonces","以前|いぜん|antes",
"協力|きょうりょく|cooperación","参加|さんか|participación","交流|こうりゅう|intercambio","競争|きょうそう|competencia|N4","契約|けいやく|contrato","募集|ぼしゅう|convocatoria|N2","応募|おうぼ|postulación","面接|めんせつ|entrevista","就職|しゅうしょく|conseguir empleo","退職|たいしょく|jubilación, renuncia",
"給与|きゅうよ|salario","税金|ぜいきん|impuestos","費用|ひよう|costo","予算|よさん|presupuesto","利益|りえき|beneficio","損|そん|pérdida","支払い|しはらい|pago","貯金|ちょきん|ahorros","価格|かかく|precio","商品|しょうひん|producto",
"性格|せいかく|carácter","態度|たいど|actitud","表情|ひょうじょう|expresión facial","感情|かんじょう|emoción","印象|いんしょう|impresión","自信|じしん|confianza en sí","不安|ふあん|inquietud","緊張|きんちょう|nervios","感謝|かんしゃ|gratitud","尊敬|そんけい|respeto",
"確認|かくにん|confirmación","判断|はんだん|juicio","決定|けってい|decisión","選択|せんたく|elección","比較|ひかく|comparación","分析|ぶんせき|análisis","調査|ちょうさ|estudio, encuesta","実験|じっけん|experimento","観察|かんさつ|observación","発見|はっけん|descubrimiento",
"建設|けんせつ|construcción","設計|せっけい|diseño","構造|こうぞう|estructura","工場|こうじょう|fábrica|N4","製品|せいひん|producto manufacturado","装置|そうち|dispositivo","電気|でんき|electricidad|N5","燃料|ねんりょう|combustible","温度|おんど|temperatura","湿度|しつど|humedad",
"深い|ふかい|profundo|N4","詳しい|くわしい|detallado","正確|せいかく|exacto","適当|てきとう|adecuado; a la ligera|N4","十分|じゅうぶん|suficiente|N4","重要|じゅうよう|importante","主な|おもな|principal","具体的|ぐたいてき|concreto","積極的|せっきょくてき|activo, proactivo","効果的|こうかてき|eficaz",
"現れる|あらわれる|aparecer","表す|あらわす|expresar","含む|ふくむ|incluir","示す|しめす|mostrar","述べる|のべる|exponer","加える|くわえる|añadir","除く|のぞく|excluir","防ぐ|ふせぐ|prevenir","守る|まもる|proteger","支える|ささえる|sostener",
"与える|あたえる|dar, causar","得る|える|obtener","失う|うしなう|perder","求める|もとめる|exigir, buscar","認める|みとめる|reconocer","許す|ゆるす|permitir, perdonar","任せる|まかせる|confiar (una tarea)","確かめる|たしかめる|comprobar","繰り返す|くりかえす|repetir","取り消す|とりけす|cancelar",
"向かう|むかう|dirigirse|N4","通う|かよう|ir regularmente|N4","移る|うつる|trasladarse|N4","離れる|はなれる|separarse","近づく|ちかづく|acercarse","広がる|ひろがる|extenderse","崩れる|くずれる|derrumbarse","揺れる|ゆれる|sacudirse|N4","流れる|ながれる|fluir","溢れる|あふれる|desbordarse",
"熱心|ねっしん|entusiasta","輸出|ゆしゅつ|exportación","輸入|ゆにゅう|importación","明確|めいかく|claro","激しい|はげしい|intenso","分野|ぶんや|campo, área","地位|ちい|posición, estatus","不足|ふそく|escasez, falta","一般|いっぱん|general, común","一致|いっち|coincidencia, acuerdo",
"意外|いがい|inesperado","記憶|きおく|memoria, recuerdo","期待|きたい|expectativa","基本|きほん|base, fundamentos","魅力|みりょく|atractivo, encanto","成長|せいちょう|crecimiento","刺激|しげき|estímulo","収入|しゅうにゅう|ingresos","集中|しゅうちゅう|concentración","証明|しょうめい|prueba, demostración"
];
VOCAB.N2 = [
"傾向|けいこう|tendencia","要素|ようそ|elemento","要因|よういん|factor","根拠|こんきょ|fundamento","前提|ぜんてい|premisa","仮説|かせつ|hipótesis","検証|けんしょう|verificación","考察|こうさつ|análisis, reflexión","概要|がいよう|resumen","要旨|ようし|puntos esenciales",
"対策|たいさく|contramedida","措置|そち|medida","規模|きぼ|escala","基準|きじゅん|criterio","水準|すいじゅん|nivel","精度|せいど|precisión","誤差|ごさ|error (de medición)","測定|そくてい|medición","観測|かんそく|observación científica","予測|よそく|predicción",
"地盤|じばん|terreno","斜面|しゃめん|talud, ladera","土砂|どしゃ|tierra y arena","崩壊|ほうかい|colapso","浸水|しんすい|inundación","堤防|ていぼう|dique","排水|はいすい|drenaje","補強|ほきょう|refuerzo","耐震|たいしん|antisísmico","劣化|れっか|deterioro",
"維持|いじ|mantenimiento","管理|かんり|gestión","運営|うんえい|administración","導入|どうにゅう|implantación","普及|ふきゅう|difusión","実施|じっし|ejecución","推進|すいしん|impulso","改善|かいぜん|mejora","改革|かいかく|reforma","整備|せいび|acondicionamiento",
"制度|せいど|sistema (institucional)","規則|きそく|regla|N4","法律|ほうりつ|ley|N4","手続き|てつづき|trámite","申請|しんせい|solicitud formal","許可|きょか|permiso","承認|しょうにん|aprobación","提案|ていあん|propuesta","議論|ぎろん|debate","交渉|こうしょう|negociación",
"批判|ひはん|crítica","評価|ひょうか|evaluación","指摘|してき|observación","主張|しゅちょう|postura","意識|いしき|conciencia","認識|にんしき|reconocimiento","理解|りかい|comprensión","誤解|ごかい|malentendido","解釈|かいしゃく|interpretación","把握|はあく|comprensión (de una situación)",
"需要|じゅよう|demanda","供給|きょうきゅう|oferta","景気|けいき|coyuntura económica","市場|しじょう|mercado","企業|きぎょう|empresa","産業|さんぎょう|industria|N4","輸出|ゆしゅつ|exportación|N3","輸入|ゆにゅう|importación|N3","投資|とうし|inversión","資金|しきん|fondos",
"人口|じんこう|población|N4","高齢化|こうれいか|envejecimiento","少子化|しょうしか|baja natalidad","都市|とし|ciudad","地方|ちほう|región, provincias","地域|ちいき|zona","住民|じゅうみん|habitante","世帯|せたい|hogar","福祉|ふくし|bienestar social","医療|いりょう|atención médica",
"抽象的|ちゅうしょうてき|abstracto","客観的|きゃっかんてき|objetivo","主観的|しゅかんてき|subjetivo","一般的|いっぱんてき|general","基本的|きほんてき|básico","専門的|せんもんてき|especializado","画期的|かっきてき|innovador","深刻|しんこく|grave","明確|めいかく|claro|N3","適切|てきせつ|apropiado",
"柔軟|じゅうなん|flexible","慎重|しんちょう|prudente","大幅|おおはば|considerable","著しい|いちじるしい|notable","激しい|はげしい|intenso|N3","乏しい|とぼしい|escaso","頼もしい|たのもしい|confiable","相応しい|ふさわしい|adecuado","鋭い|するどい|agudo","緩やか|ゆるやか|suave, gradual",
"補う|おぎなう|compensar","伴う|ともなう|conllevar","及ぼす|およぼす|ejercer (influencia)","備える|そなえる|prepararse","基づく|もとづく|basarse en","応じる|おうじる|responder a","生じる|しょうじる|surgir|N4","異なる|ことなる|diferir","占める|しめる|ocupar","達する|たっする|alcanzar",
"維持する|いじする|mantener","把握する|はあくする|comprender","実現する|じつげんする|realizar","克服する|こくふくする|superar","対応する|たいおうする|responder, atender","検討する|けんとうする|estudiar, considerar","確保する|かくほする|asegurar","削減する|さくげんする|reducir","促す|うながす|instar","妨げる|さまたげる|obstaculizar",
"傾く|かたむく|inclinarse","沈む|しずむ|hundirse","縮む|ちぢむ|encogerse","膨らむ|ふくらむ|hincharse","崩す|くずす|derribar","削る|けずる|recortar","埋める|うめる|enterrar, llenar","築く|きずく|construir","掘る|ほる|excavar","測る|はかる|medir",
"一斉に|いっせいに|todos a la vez","徐々に|じょじょに|poco a poco","次第に|しだいに|gradualmente","直ちに|ただちに|inmediatamente","いきなり|いきなり|de golpe","かえって|かえって|al contrario","むしろ|むしろ|más bien","あらかじめ|あらかじめ|de antemano","わずか|わずか|apenas","およそ|およそ|aproximadamente",
"見通し|みとおし|perspectiva","手応え|てごたえ|sensación de resultado","取り組み|とりくみ|iniciativa","見直し|みなおし|revisión","仕組み|しくみ|mecanismo","役割|やくわり|papel, función","立場|たちば|posición","視点|してん|punto de vista","課題|かだい|reto","成果|せいか|resultado, logro",
"募集|ぼしゅう|convocatoria","学会|がっかい|congreso académico","国籍|こくせき|nacionalidad","加速度|かそくど|aceleración","透明|とうめい|transparente","輸送|ゆそう|transporte","赤道|せきどう|ecuador (línea)","名刺|めいし|tarjeta de presentación","領収|りょうしゅう|recibo (de dinero)"
];
VOCAB.N1 = [
"懸念|けねん|preocupación","危惧|きぐ|temor","兆候|ちょうこう|indicio","前兆|ぜんちょう|presagio","発端|ほったん|origen","経緯|けいい|circunstancias","顛末|てんまつ|desenlace","弊害|へいがい|efecto nocivo","是正|ぜせい|corrección","抜本的|ばっぽんてき|radical, de raíz",
"脆弱|ぜいじゃく|frágil","堅固|けんご|sólido","強靭|きょうじん|resistente","耐久性|たいきゅうせい|durabilidad","老朽化|ろうきゅうか|deterioro por antigüedad","液状化|えきじょうか|licuefacción","地殻|ちかく|corteza terrestre","断層|だんそう|falla geológica","堆積|たいせき|sedimentación","浸食|しんしょく|erosión",
"緩和|かんわ|mitigación","抑制|よくせい|contención","軽減|けいげん|reducción","遂行|すいこう|ejecución","施行|しこう|entrada en vigor","策定|さくてい|elaboración (de un plan)","施策|しさく|política, medida","趣旨|しゅし|propósito","根幹|こんかん|núcleo","骨子|こっし|puntos esenciales",
"妥当|だとう|razonable","妥協|だきょう|concesión","譲歩|じょうほ|concesión","折衷|せっちゅう|término medio","調停|ちょうてい|mediación","紛争|ふんそう|conflicto","軋轢|あつれき|fricción","葛藤|かっとう|conflicto interno","矛盾|むじゅん|contradicción","齟齬|そご|discrepancia",
"網羅|もうら|abarcar todo","把握|はあく|comprensión","洞察|どうさつ|perspicacia","考慮|こうりょ|consideración","配慮|はいりょ|atención, consideración","勘案|かんあん|tener en cuenta","吟味|ぎんみ|examen minucioso","精査|せいさ|examen detallado","審議|しんぎ|deliberación","諮問|しもん|consulta (a un comité)",
"顕著|けんちょ|notable","著名|ちょめい|célebre","画一的|かくいつてき|uniforme","恣意的|しいてき|arbitrario","包括的|ほうかつてき|integral","慢性的|まんせいてき|crónico","飛躍的|ひやくてき|espectacular","不可欠|ふかけつ|indispensable","喫緊|きっきん|urgente","切実|せつじつ|apremiante",
"円滑|えんかつ|fluido","迅速|じんそく|rápido","煩雑|はんざつ|engorroso","厄介|やっかい|problemático","曖昧|あいまい|ambiguo","漠然|ばくぜん|vago","緻密|ちみつ|minucioso","克明|こくめい|detallado","斬新|ざんしん|novedoso","陳腐|ちんぷ|trillado",
"携わる|たずさわる|dedicarse a","賄う|まかなう|cubrir (gastos)","培う|つちかう|cultivar","覆す|くつがえす|revocar","遂げる|とげる|lograr","滞る|とどこおる|estancarse","阻む|はばむ|impedir","損なう|そこなう|dañar","施す|ほどこす|aplicar","募る|つのる|recaudar; intensificarse",
"蓄える|たくわえる|acumular","潜む|ひそむ|estar latente","免れる|まぬかれる|librarse de","見極める|みきわめる|discernir","踏まえる|ふまえる|tener en cuenta","見据える|みすえる|tener la vista puesta en","講じる|こうじる|tomar (medidas)","図る|はかる|procurar, planear","担う|になう|asumir","揺るがす|ゆるがす|sacudir",
"根強い|ねづよい|arraigado","心強い|こころづよい|tranquilizador","目覚ましい|めざましい|asombroso","紛らわしい|まぎらわしい|confuso","煩わしい|わずらわしい|molesto","潔い|いさぎよい|digno, sin rodeos","慌ただしい|あわただしい|ajetreado","夥しい|おびただしい|enorme cantidad","際どい|きわどい|arriesgado, por poco","辛うじて|かろうじて|a duras penas",
"一概に|いちがいに|de forma general","極めて|きわめて|sumamente","専ら|もっぱら|exclusivamente","依然|いぜん|todavía","敢えて|あえて|a propósito","強いて|しいて|a la fuerza","とりわけ|とりわけ|especialmente","ひいては|ひいては|y por ende","まして|まして|y mucho menos","いかにも|いかにも|realmente",
"拠点|きょてん|base","基盤|きばん|base, infraestructura","枠組み|わくぐみ|marco","体制|たいせい|sistema, régimen","機構|きこう|organismo","系統|けいとう|sistema; linaje","規範|きはん|norma","指針|ししん|directriz","見解|けんかい|opinión","所見|しょけん|observaciones",
"復旧|ふっきゅう|restablecimiento","復興|ふっこう|reconstrucción","被災|ひさい|ser damnificado","救援|きゅうえん|socorro","備蓄|びちく|reservas","減災|げんさい|mitigación de desastres","耐性|たいせい|resistencia","冗長性|じょうちょうせい|redundancia","即応|そくおう|respuesta inmediata","警戒|けいかい|vigilancia",
"案の定|あんのじょう|tal como se temía","矢先|やさき|justo cuando","間際|まぎわ|justo antes","最中|さなか|en pleno","発足|ほっそく|inauguración","存続|そんぞく|continuidad","衰退|すいたい|declive","台頭|たいとう|auge","変遷|へんせん|evolución","推移|すいい|evolución, transición",
"貢献|こうけん|contribución","寄与|きよ|aportación","献身|けんしん|dedicación","尽力|じんりょく|esfuerzo","奮闘|ふんとう|lucha denodada","模索|もさく|búsqueda a tientas","試行錯誤|しこうさくご|prueba y error","一石二鳥|いっせきにちょう|matar dos pájaros de un tiro","臨機応変|りんきおうへん|según las circunstancias","本末転倒|ほんまつてんとう|poner el carro delante de los bueyes"
];
