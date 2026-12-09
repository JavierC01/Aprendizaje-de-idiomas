// Datos de inglés — presentación oral académica y networking
var EN = window.EN = {};

// Frases de señalización por parte de la charla: [sección, frase, nota]
EN.signpost = [
 ["Apertura","Good afternoon, everyone. Thank you, Chair, for the kind introduction.","Agradece al moderador (Chair)."],
 ["Apertura","My name is Javier Caita, and I'm a civil engineering student at the National University of Colombia in Bogotá.","Presentación en una sola frase."],
 ["Apertura","Today I'd like to talk about a low-cost approach to measuring structural displacement.","Anuncia el tema sin leer el título."],
 ["Apertura","Let me start with a simple question: how do we know a slope is moving before it fails?","Pregunta retórica para enganchar."],
 ["Esquema","I've divided this talk into four parts.","Estructura explícita."],
 ["Esquema","First, I'll explain the motivation; then I'll describe the method; after that, I'll present the results; and finally, I'll discuss the limitations and next steps.","first / then / after that / finally."],
 ["Transición","That brings me to the method.","Transición natural."],
 ["Transición","Now let's move on to the results.","Cambio de sección."],
 ["Transición","Before I go any further, I'd like to clarify one point.","Aclaración."],
 ["Transición","With that in mind, let's look at how this works in the field.","Conecta idea y aplicación."],
 ["Datos","As you can see on this slide, the error remains below two millimetres.","Dirige la atención a la diapositiva."],
 ["Datos","The x-axis shows time, and the y-axis shows cumulative displacement.","Explica ejes antes de interpretar."],
 ["Datos","What's interesting here is the sudden increase after the rainy period.","Destaca el hallazgo clave."],
 ["Datos","These results are consistent with previous field measurements.","Comparación con literatura."],
 ["Datos","There is a strong correlation between rainfall and displacement rate.","Lenguaje de correlación."],
 ["Limitaciones","One limitation of this study is the small number of field sites.","Admite límites con seguridad."],
 ["Limitaciones","We should be cautious about generalising these results to other soil types.","Lenguaje prudente (hedging)."],
 ["Limitaciones","This suggests, although it doesn't prove, that vegetation affects accuracy.","Diferencia sugerir/probar."],
 ["Cierre","To sum up, the proposed method reduces equipment costs by about ninety percent.","Resumen con un número."],
 ["Cierre","The key takeaway is that reliable monitoring doesn't have to be expensive.","Un mensaje para recordar."],
 ["Cierre","In future work, we plan to validate the system during the rainy season.","Trabajo futuro."],
 ["Cierre","Thank you for your attention. I'd be happy to take any questions.","Cierre estándar."],
 ["Cierre","I'd like to thank the SUEVIS research group and the National University of Colombia for their support.","Agradecimientos."]
];

// Manejo de preguntas: [estrategia, frase]
EN.qa = [
 ["Ganar tiempo","That's an interesting question. Let me think about that for a moment.",""],
 ["Ganar tiempo","Thank you for the question. If I understand correctly, you're asking whether…",""],
 ["Pedir aclaración","Sorry, could you repeat the last part of your question?",""],
 ["Pedir aclaración","Do you mean the accuracy in the field or in the laboratory?",""],
 ["Respuesta parcial","We didn't test that directly, but our results suggest that…",""],
 ["Respuesta parcial","That's a fair point. Based on what we've seen so far, I would expect…",""],
 ["No sé","I don't have the exact figure with me, but I'd be happy to send it to you after the session.",""],
 ["No sé","Honestly, that's outside the scope of this study, but it's a great direction for future work.",""],
 ["Desacuerdo cortés","I see your point, although our data seem to indicate something slightly different.",""],
 ["Redirigir","That's a broader discussion; perhaps we could talk about it during the coffee break.",""],
 ["Cerrar respuesta","Does that answer your question?",""],
 ["Cerrar respuesta","I hope that clarifies things.",""]
];

// Preguntas difíciles para practicar en voz alta
EN.hard = [
 "How did you validate your measurements?",
 "What is the main source of error in your method?",
 "How does your approach compare with commercial systems?",
 "Would your method work under heavy vegetation or in the rainy season?",
 "How many sites did you test, and is that enough to draw conclusions?",
 "What is the cost of implementing this system in practice?",
 "How sensitive are your results to the camera position or lighting?",
 "Could this be applied to other structures, such as bridges or dams?",
 "Why did you choose this particular threshold for the alert?",
 "What would you do differently if you started this project again?",
 "How do you handle false alarms?",
 "Is your code or data publicly available?",
 "What is the novelty of your work compared with previous studies?",
 "How would local authorities actually use these results?",
 "What are the next steps for this research?"
];

// Vocabulario académico C1: [palabra, español, ejemplo]
EN.vocab = [
 ["feasible","viable","The method is technically feasible with consumer cameras."],
 ["robust","robusto","The algorithm proved robust to changes in lighting."],
 ["to mitigate","mitigar","Early warnings can mitigate landslide risk."],
 ["to assess","evaluar","We assessed the accuracy against a total station."],
 ["to yield","arrojar, producir","The tests yielded consistent results."],
 ["to account for","tener en cuenta / explicar","Temperature changes account for part of the error."],
 ["to outperform","superar","Our approach outperforms the baseline in cost."],
 ["trade-off","compromiso, balance","There is a trade-off between accuracy and cost."],
 ["bottleneck","cuello de botella","Data processing is the main bottleneck."],
 ["scalability","escalabilidad","Scalability is key for national monitoring."],
 ["ground truth","referencia real","GPS data served as ground truth."],
 ["benchmark","referencia comparativa","We used a commercial system as a benchmark."],
 ["caveat","salvedad","One caveat is the short observation period."],
 ["rationale","fundamento, justificación","The rationale for this threshold is explained in Section 3."],
 ["novel","novedoso","We propose a novel calibration procedure."],
 ["state-of-the-art","de vanguardia","State-of-the-art systems are expensive."],
 ["threshold","umbral","The alert is triggered above a threshold of 5 mm/day."],
 ["uncertainty","incertidumbre","We quantified the uncertainty of each measurement."],
 ["to calibrate","calibrar","Each camera was calibrated before the test."],
 ["to validate","validar","We validated the model with field data."],
 ["to deploy","desplegar, instalar","The sensors were deployed at two sites."],
 ["constraint","restricción","Budget constraints shaped the design."],
 ["insight","comprensión, hallazgo","The results provide new insight into slope behaviour."],
 ["consistent with","coherente con","This is consistent with earlier studies."],
 ["to underestimate","subestimar","The model tends to underestimate peak displacement."],
 ["approximately","aproximadamente","The error was approximately two millimetres."],
 ["significant","significativo","There was a statistically significant difference."],
 ["to infer","inferir","We can infer that rainfall triggers movement."],
 ["to highlight","destacar","I'd like to highlight three findings."],
 ["to address","abordar","This study addresses the lack of low-cost tools."],
 ["drawback","desventaja","The main drawback is processing time."],
 ["reliable","confiable","The system remained reliable for six months."],
 ["cross-section","sección transversal","Voids in the cross-section shift the centroid."],
 ["centroid","centroide","We computed the centroid from the image."],
 ["displacement","desplazamiento","Displacement was measured every hour."],
 ["strain","deformación unitaria","Strain fields were obtained with DIC."],
 ["load","carga","Dead load was estimated from the drawings."],
 ["slope","talud","The slope is located near a highway."],
 ["landslide","deslizamiento","Landslides are common in the Andes."],
 ["early warning","alerta temprana","An early warning system needs low latency."]
];

// Errores típicos de hispanohablantes: q, opciones, índice correcto, explicación
EN.errors = [
 {q:"Quieres decir 'asistí al congreso'",o:["I assisted the conference.","I attended the conference."],a:1,e:"assist = ayudar. attend = asistir."},
 {q:"'En realidad, el error es menor'",o:["Actually, the error is smaller.","Actually (= nowadays), the error is smaller."],a:0,e:"actually = en realidad; 'actualmente' = currently."},
 {q:"'Explícame el método'",o:["Explain me the method.","Explain the method to me."],a:1,e:"explain + algo + to someone."},
 {q:"'Hacer una pregunta'",o:["make a question","ask a question"],a:1,e:"ask a question."},
 {q:"'Depende de la lluvia'",o:["It depends of the rain.","It depends on the rain."],a:1,e:"depend on."},
 {q:"'Discutimos los resultados'",o:["We discussed about the results.","We discussed the results."],a:1,e:"discuss no lleva preposición."},
 {q:"'La gente está preocupada'",o:["People is worried.","People are worried."],a:1,e:"people es plural."},
 {q:"'Mucha información'",o:["many informations","a lot of information"],a:1,e:"information es incontable."},
 {q:"'Con base en los datos'",o:["In base of the data","Based on the data"],a:1,e:"based on / on the basis of."},
 {q:"'Eventualmente (quizá) falle'",o:["It may eventually fail.","It may possibly fail."],a:1,e:"eventually = finalmente, no 'quizá'."},
 {q:"'Me di cuenta del problema'",o:["I realised the problem.","I realised of the problem."],a:0,e:"realise + objeto directo."},
 {q:"'Tengo 23 años'",o:["I have 23 years.","I am 23 years old."],a:1,e:"be + age."},
 {q:"'Es importante tener en cuenta'",o:["It is important to take into account.","It is important to take this into account."],a:1,e:"take something into account."},
 {q:"'Llevo dos años en el proyecto'",o:["I am in the project since two years.","I have been working on the project for two years."],a:1,e:"present perfect + for."},
 {q:"'Hice un experimento'",o:["I did an experiment.","I made an experiment."],a:0,e:"do / carry out / conduct an experiment."},
 {q:"'Según los resultados'",o:["According to the results","According with the results"],a:0,e:"according to."},
 {q:"'Los datos muestran'",o:["The data shows / The data show","The datas show"],a:0,e:"data no lleva -s; singular y plural aceptados."},
 {q:"'Aprobaron mi artículo'",o:["My paper was approved.","My paper was accepted."],a:1,e:"En publicaciones: accepted."}
];

// Acento de palabra: palabra separada en sílabas, índice de la tónica
EN.stress = [
 ["an-AL-y-sis","analysis",["an","al","y","sis"],1],
 ["meth-od-OL-o-gy","methodology",["meth","od","ol","o","gy"],2],
 ["de-for-MA-tion","deformation",["de","for","ma","tion"],2],
 ["dis-PLACE-ment","displacement",["dis","place","ment"],1],
 ["CAT-e-go-ry","category",["cat","e","go","ry"],0],
 ["de-TER-mine","determine",["de","ter","mine"],1],
 ["de-VEL-op","develop",["de","vel","op"],1],
 ["AC-cu-ra-cy","accuracy",["ac","cu","ra","cy"],0],
 ["e-co-NOM-ic","economic",["e","co","nom","ic"],2],
 ["sta-TIS-ti-cal","statistical",["sta","tis","ti","cal"],1],
 ["en-gi-NEER-ing","engineering",["en","gi","neer","ing"],2],
 ["IN-ter-est-ing","interesting",["in","ter","est","ing"],0],
 ["SAT-el-lite","satellite",["sat","el","lite"],0],
 ["CEN-troid","centroid",["cen","troid"],0],
 ["hy-POTH-e-sis","hypothesis",["hy","poth","e","sis"],1],
 ["phe-NOM-e-non","phenomenon",["phe","nom","e","non"],1],
 ["COM-par-a-ble","comparable",["com","par","a","ble"],0],
 ["pho-TOG-ra-phy","photography",["pho","tog","ra","phy"],1]
];

// Prompts de speaking: [tema, segundos]
EN.speak = [
 ["Explain your research to someone who is not an engineer.",60],
 ["Describe the main result of your work and why it matters.",90],
 ["Explain the biggest limitation of your study and how you would address it.",90],
 ["Introduce yourself to a professor at a coffee break and ask about their work.",60],
 ["Describe your method step by step, as if presenting slide 4.",120],
 ["Explain why low-cost monitoring is important for countries like Colombia.",90],
 ["Summarise your whole presentation in 30 seconds (elevator pitch).",30],
 ["Answer: 'What would you do with unlimited funding?'",60],
 ["Describe a graph from your results: axes, trend and key point.",60],
 ["Explain how your work could help Japanese researchers.",60],
 ["Tell the audience what you learned from an unexpected result.",90],
 ["Propose a possible collaboration to a researcher you just met.",60]
];

// Small talk para networking
EN.small = [
 ["So, what brings you to the conference?",""],
 ["I really enjoyed your talk this morning, especially the part about…",""],
 ["How long have you been working on this topic?",""],
 ["Is this your first time in Yokohama?",""],
 ["Would you mind if I sent you an email about a possible collaboration?",""],
 ["Here's my card. It was a pleasure talking to you.",""],
 ["I'll let you go — I know you're busy. Thanks for your time!",""],
 ["Let's keep in touch.",""]
];

// Sitios de referencia para inglés académico y de congreso: [nombre, url, uso]
EN.resources = [
 ["Cambridge Dictionary","https://dictionary.cambridge.org/","Definiciones, ejemplos y pronunciación británica y americana con audio."],
 ["YouGlish","https://youglish.com/","Escucha cómo pronuncian una palabra técnica en videos reales (charlas, clases)."],
 ["Manchester Academic Phrasebank","https://www.phrasebank.manchester.ac.uk/","Frases académicas por función: introducir, comparar, concluir, describir métodos."],
 ["Ludwig","https://ludwig.guru/","Comprueba si una frase suena natural comparándola con textos publicados."],
 ["Forvo","https://forvo.com/","Pronunciación de nombres propios y términos por hablantes nativos."],
 ["TED Talks","https://www.ted.com/talks","Modelos de presentación: estructura, ritmo y transiciones (con transcripción)."],
 ["BBC Learning English","https://www.bbc.co.uk/learningenglish/","Pronunciación, gramática y vocabulario con audio, por niveles."]
];
