// Todos los datos del viaje están aquí. Cambia un texto y la app se actualiza.
// "base" es la ruta sin Budapest; "budapest", la variante con un día más.
const PEND='Pendiente de reservar',NJ={de:'Venecia',a:'Viena',noche:1,fecha:'Viernes 30 de julio',dura:'10 h 53, durmiendo',hora:'21:05 a 7:58 del sábado 31',sale:'Venezia Santa Lucia',llega:'Wien Hauptbahnhof',reserva:'Litera obligatoria, de 19,90 a 64,90 €. '+PEND};
const VEN=[
{ciudad:'Madrid–Venecia',plan:[['Llegada','Vuelo desde Madrid, unas 2 h 35. '+PEND+'. Después, autobús 5 hasta Venecia, 25 minutos.'],['Tarde','Mochilas al alojamiento y paseo hasta Rialto por Cannaregio.'],['Noche','Cicchetti, las tapas venecianas, y Gran Canal al atardecer.']],ojo:'dormid en Venecia, no en Mestre. Lo más cómodo es Cannaregio: se llega andando desde la estación, sin pagar barco.',cama:'Venecia, mejor en Cannaregio. '+PEND},
{ciudad:'Venecia',tren:[0],plan:[['Mañana','San Marcos a primera hora, antes de las multitudes. Mochilas en consigna.'],['10:30','Góndola, los cinco juntos: 90 € por barca, 18 € cada uno, 30 minutos. Subid en una parada oficial y confirmad precio y duración antes.'],['Tarde','Dorsoduro, puente de la Academia y calles sin rumbo.'],['20:15','Todos en Santa Lucia, con las mochilas, cena y agua compradas.']],ojo:'el 30 de julio se cobra tasa de acceso. Quien duerme en la ciudad está exento, pero hay que mirar antes cómo acreditarlo.',cama:'Litera en el tren a Viena.'}];
const VIE1={ciudad:'Viena',plan:[['8:00','Llegada. Mochilas al alojamiento y desayuno.'],['Mañana','Free tour, catedral de San Esteban y Hofburg.'],['Tarde','Ringstrasse, o baño en la isla del Danubio.'],['Noche','Rathausplatz, la plaza del Ayuntamiento.']],ojo:'el domingo cierran casi todos los supermercados. Comprad hoy para mañana.',cama:'Viena. '+PEND};
const PRA2=['Praga–Madrid','Praga–Madrid, unas 3 h 10. '+PEND+'. Salid del centro 3 horas antes: 40 minutos de trayecto y 2 horas en el aeropuerto.'];
const FIN={ciudad:PRA2[0],plan:[['Mañana','Desayuno y últimas compras.'],['Vuelo',PRA2[1]]],cama:'¡En casa!'};
const C={
ven:{n:'Venecia',ver:'San Marcos, Rialto, Dorsoduro, Cannaregio y la góndola.',gratis:'perderse por las calles: es lo mejor de la ciudad.',comer:'cicchetti, pizza al corte y bocadillos de supermercado.',mover:'andando. El pase de 24 h de barco cuesta unos 25 €.',ojo:'la góndola se paga por barca, no por persona, y desde las 19:00 sube a 110 €. Está prohibido bañarse en los canales y sentarse a comer en San Marcos.'},
vie:{n:'Viena',ver:'Schönbrunn, Hofburg, San Esteban y Ringstrasse.',gratis:'jardines de Schönbrunn y del Belvedere, e isla del Danubio.',comer:'puestos de salchichas, kebab y supermercados Hofer y Billa. Casi todos cierran los domingos.',mover:'metro y tranvía. Validad el billete antes de subir.'},
bud:{n:'Budapest',ver:'Parlamento, Castillo, Bastión de los Pescadores y baños termales.',gratis:'colina Gellért, Zapatos del Danubio y Plaza de los Héroes.',comer:'lángos, el Mercado Central y supermercados.',mover:'metro y tranvía 2, que recorre el Danubio. El abono de 72 h cuesta unos 16 €.',ojo:'los revisores multan mucho: validad siempre. No subáis a taxis de la calle; pedidlos por app.'},
pra:{n:'Praga',ver:'Puente de Carlos, Castillo, Ciudad Vieja y Malá Strana.',gratis:'Puente de Carlos, parque Letná y colina de Petřín a pie.',comer:'panaderías, puestos de salchichas y supermercados.',mover:'metro y tranvía. Validad el billete.',ojo:'nunca cambiéis dinero con gente de la calle.'}};
const K={it:['Italia: Milán, que atiende Venecia','+39 335 265 959','Via Filippo Turati 29, Milán'],au:['Austria: Viena','+43 664 120 32 96','Argentinierstrasse 34, Viena'],hu:['Hungría: Budapest','+36 30 924 80 92','Eötvös u. 11/B, Budapest'],cz:['Chequia: Praga','+420 606 62 30 60','Badeniho 4, Praga 7']};
const TV=['Venecia',[['Vuelo Madrid–Venecia','2 h 35'],['Aeropuerto a Venecia, autobús 5 (10 €)','25 min'],['Estación Santa Lucia a Rialto, a pie','25 min'],['Estación Santa Lucia a San Marcos, a pie','40 min']]];
const TA=['Viena',[['Estación central al centro, metro U1','8 min'],['Centro a Schönbrunn, metro U1 y U4','20 min']]];
const TB=['Budapest',[['Estación Keleti al centro, metro M2','10 min'],['Centro a la estación Nyugati, metro M3','5 min']]];
const TP=['Praga',[['Estación central a la Ciudad Vieja, a pie','20 min'],['Centro al Castillo, tranvía 22','20 min'],['Centro al aeropuerto, metro A y trolebús 59','40 min'],['Vuelo Praga–Madrid','3 h 10']]];
const P1='<b>Venecia–Viena:</b> hay un directo por la mañana, a las 9:56, que llega a las 17:07. Gasta otro día de pase.';
const VIAJE={
rutas:{
base:{boton:'Sin Budapest',fechas:'29 de julio – 4 de agosto',mapa:['mapa-base.webp',1080,884,'Mapa de la ruta: Venecia, Viena y Praga. De Venecia a Viena, en tren nocturno.'],
pase:'El pase tiene 7 días de viaje y la ruta gasta 2: el 30 de julio y el 2 de agosto. Quedan 5 para excursiones o imprevistos.',
perder:[P1,'<b>Viena–Praga:</b> hay muchos al día. Coged el siguiente.'],
entren:'En total, unas 15 horas de tren: 11 durmiendo y 4 de día.',tramos:[TV,TA,TP],
transporte:[['Aeropuerto a Venecia, autobús, solo ida',10],['Consigna de mochilas en Venecia',8],['Viena, dos billetes de 24 h y uno sencillo',24],['Praga, abono de 72 h, con el aeropuerto',14],['Taxis nocturnos compartidos',10],['Colchón',9]],
total:1300,bolsillo:'65 € al día',dinero:[['Vuelos y maleta',240],['Comida',225],['Hostels',215],['Interrail, ya pagado',214],['Margen, no gastar',101],['Visitas y capricho',80],['Transporte urbano',75],['Fiesta',70],['Litera',55],['Seguro',25]],
trenes:[NJ,{de:'Viena',a:'Praga',fecha:'Lunes 2 de agosto',dura:'Unas 4 h, directo',hora:'Por elegir, por la mañana',sale:'Wien Hauptbahnhof',llega:'Praha hlavní nádraží',reserva:'Por confirmar. Recomendable en agosto'}],
ciudades:[C.ven,C.vie,C.pra],consulados:[K.it,K.au,K.cz],
dias:[...VEN,VIE1,
{ciudad:'Viena',plan:[['Mañana','Jardines de Schönbrunn y subida a la Glorieta.'],['Tarde','Jardines del Belvedere y Karlskirche.'],['Noche','Prater y su noria.']],cama:'Viena. '+PEND},
{ciudad:'Viena y Praga',tren:[1],plan:[['Mañana','Tren a Praga, unas 4 h.'],['Tarde','Plaza de la Ciudad Vieja y Reloj Astronómico.'],['Noche','Puente de Carlos iluminado.']],cama:'Praga. '+PEND},
{ciudad:'Praga',plan:[['Mañana','Free tour y Castillo de Praga. Los patios se ven gratis.'],['Tarde','Malá Strana y colina de Petřín.'],['Noche','Atardecer en el parque Letná y última salida.']],cama:'Praga. '+PEND},FIN]},
budapest:{boton:'Añadir Budapest',fechas:'29 de julio – 5 de agosto',mapa:['mapa-budapest.webp',1080,733,'Mapa de la ruta: Venecia, Viena, Budapest y Praga. De Venecia a Viena y de Budapest a Praga, en tren nocturno.'],
pase:'El pase tiene 7 días de viaje y la ruta gasta 3: el 30 de julio, el 1 y el 3 de agosto. Quedan 4 para excursiones o imprevistos.',
perder:[P1,'<b>Viena–Budapest:</b> hay muchos al día. Coged el siguiente.','<b>Budapest–Praga:</b> hay directos de día, de unas 7 horas. Gasta otro día de pase.'],
entren:'En total, unas 26 horas de tren: 24 durmiendo y 2 y media de día.',tramos:[TV,TA,TB,TP],
transporte:[['Aeropuerto a Venecia, autobús, solo ida',10],['Consigna de mochilas en Venecia',8],['Viena, un billete de 24 h y uno sencillo',14],['Budapest, abono de 72 h',16],['Consigna de mochilas en Budapest',8],['Praga, billete de 24 h y otro al aeropuerto',8],['Taxis nocturnos compartidos',14],['Colchón',12]],
total:1430,bolsillo:'65 € al día',dinero:[['Vuelos y maleta',240],['Comida',240],['Hostels',230],['Interrail, ya pagado',214],['Margen, no gastar',111],['Visitas y capricho',100],['Transporte urbano',90],['Fiesta',90],['Dos literas',90],['Seguro',25]],
trenes:[NJ,{de:'Viena',a:'Budapest',fecha:'Domingo 1 de agosto',dura:'Unas 2 h 25, directo',hora:'Por elegir, a media mañana',sale:'Wien Hauptbahnhof',llega:'Budapest, estación por confirmar (Keleti o Kelenföld)',reserva:'Opcional en Railjet, unos 3 €'},
{de:'Budapest',a:'Praga',noche:1,fecha:'Martes 3 de agosto',dura:'12 h 53, durmiendo',hora:'19:30 a 8:23 del miércoles 4',sale:'Budapest Nyugati',llega:'Praha hlavní nádraží',reserva:'Litera obligatoria, unos 34 €. '+PEND,nota:'Sale de Nyugati, que no es la estación a la que llegasteis.'}],
ciudades:[C.ven,C.vie,C.bud,C.pra],consulados:[K.it,K.au,K.hu,K.cz],
dias:[...VEN,VIE1,
{ciudad:'Viena y Budapest',tren:[1],plan:[['Mañana','Tren a Budapest, unas 2 h 25.'],['Tarde','Parlamento por fuera y Zapatos del Danubio.'],['Noche','Puente de las Cadenas iluminado y bares en ruinas.']],cama:'Budapest. '+PEND},
{ciudad:'Budapest',plan:[['Mañana','Free tour, barrio del Castillo y Bastión de los Pescadores.'],['Tarde','Baños termales Lukács, los más baratos. Llevad bañador, toalla y chanclas.'],['Noche','Barrio judío y sus bares en ruinas.']],cama:'Budapest. '+PEND},
{ciudad:'Budapest',tren:[2],plan:[['Mañana','Mercado Central y colina Gellért.'],['Tarde','Avenida Andrássy y Plaza de los Héroes.'],['18:45','Todos en la estación Nyugati, con cena y agua compradas.']],cama:'Litera en el tren a Praga.'},
{ciudad:'Praga',plan:[['8:30','Llegada. Mochilas al alojamiento y desayuno.'],['Mañana','Plaza de la Ciudad Vieja y Reloj Astronómico.'],['Tarde','Castillo de Praga, con patios gratis, y Malá Strana.'],['Noche','Puente de Carlos y última salida.']],cama:'Praga. '+PEND},FIN]}},
listas:[
{t:'Antes de salir',c:[['nj30','Litera Venecia–Viena, 30 de julio'],['vuelo-ida','Vuelo Madrid–Venecia, 29 de julio'],['vuelo-vta','Vuelo Praga–Madrid'],['met3','Litera Budapest–Praga, 3 de agosto (desde junio)','budapest'],['alojam','Alojamiento en cada ciudad'],['tse','Tarjeta Sanitaria Europea pedida'],['seg','Seguro de viaje'],['pase','Pase cargado en Rail Planner'],['cop','Copia digital del DNI, guardada en privado']]},
{t:'Mochila',c:[['dni','DNI en vigor'],['tar','Dos tarjetas, guardadas por separado'],['bat','Batería externa y cargador'],['can','Candado para la taquilla'],['bot','Botella de agua'],['sol','Crema solar y gorra'],['zap','Zapatillas ya usadas'],['ropa','Ropa para 5 días y jabón para lavar'],['cub','Una prenda para cubrir hombros en iglesias'],['ban','Bañador, toalla fina y chanclas'],['tap','Tapones y antifaz para los nocturnos'],['med','Medicación propia y botiquín básico'],['chu','Chubasquero ligero']]}]
};
