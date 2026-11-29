// ============================================================
// PHENOSENSE - NAGPUR DISTRICT
// LULC TRAINING POINTS (v3, corrected bare-land locations)
//
// Pipeline step 0: reference points for the LULC Random Forest
// Points were hand-labelled in the GEE Code Editor on high-resolution
// imagery and are written out below as code (originally Code Editor imports).
//
// Classes: 0 Water, 1 Vegetation, 2 Cropland, 3 Bare land, 4 Built-up
// Output : asset projects/nagar-vani-490005/assets/LULC_points_v3_new
// Used by: 01_lulc_rf_cropland_mask.js
//
// Points per class (points + rectangles): water 83, vegetation 92, cropland 99, bareland 88, builtup 79
// ============================================================

var water = ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([79.22351919328794, 21.651861556241595]),
            {
              "class": 0,
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22317587053404, 21.646915438636228]),
            {
              "class": 0,
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22017179643736, 21.637102477967595]),
            {
              "class": 0,
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([79.23815844850512, 21.66161266062743]),
            {
              "class": 0,
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([79.23610538145782, 21.673342687174067]),
            {
              "class": 0,
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24734920164825, 21.675974837027656]),
            {
              "class": 0,
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([79.25661891600372, 21.67509745908293]),
            {
              "class": 0,
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22906726500274, 21.699540051250338]),
            {
              "class": 0,
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22889560362579, 21.69292078664176]),
            {
              "class": 0,
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22323077818633, 21.68167531448651]),
            {
              "class": 0,
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24219936033965, 21.70599952212369]),
            {
              "class": 0,
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([79.25181239744903, 21.70424512660678]),
            {
              "class": 0,
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24700587889434, 21.71710755400411]),
            {
              "class": 0,
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([79.5282224789618, 21.552979214947285]),
            {
              "class": 0,
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([79.18043652925476, 21.478878763345758]),
            {
              "class": 0,
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([79.36720410737976, 21.409179404715736]),
            {
              "class": 0,
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([79.37750378999695, 21.3931969023377]),
            {
              "class": 0,
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([78.86287692790634, 21.15349943715722]),
            {
              "class": 0,
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([78.80549412327709, 21.220249143858048]),
            {
              "class": 0,
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([78.76478859611258, 21.26939865260902]),
            {
              "class": 0,
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([78.64249339869515, 21.220239658224678]),
            {
              "class": 0,
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([78.5817912770403, 21.211946157764828]),
            {
              "class": 0,
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([78.55783528485026, 21.219049749772722]),
            {
              "class": 0,
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([78.47741549264266, 21.219644484511626]),
            {
              "class": 0,
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([78.55783600615207, 21.451861897934535]),
            {
              "class": 0,
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([78.64545796849795, 21.476302760461945]),
            {
              "class": 0,
              "system:index": "25"
            }),
        ee.Feature(
            ee.Geometry.Point([78.80614268447223, 21.43456444322047]),
            {
              "class": 0,
              "system:index": "26"
            }),
        ee.Feature(
            ee.Geometry.Point([78.9457444960524, 21.543342082722823]),
            {
              "class": 0,
              "system:index": "27"
            }),
        ee.Feature(
            ee.Geometry.Point([79.28303670580877, 21.567650631485293]),
            {
              "class": 0,
              "system:index": "28"
            }),
        ee.Feature(
            ee.Geometry.Point([79.37091179826595, 21.573397842906115]),
            {
              "class": 0,
              "system:index": "29"
            }),
        ee.Feature(
            ee.Geometry.Point([79.385925030295, 21.579571290998338]),
            {
              "class": 0,
              "system:index": "30"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42841368984071, 21.59091999014352]),
            {
              "class": 0,
              "system:index": "31"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42030339371603, 21.58273710542393]),
            {
              "class": 0,
              "system:index": "32"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42972138239746, 21.562392128209307]),
            {
              "class": 0,
              "system:index": "33"
            }),
        ee.Feature(
            ee.Geometry.Point([79.41199687959349, 21.554769691261804]),
            {
              "class": 0,
              "system:index": "34"
            }),
        ee.Feature(
            ee.Geometry.Point([79.40532326176017, 21.550208082427794]),
            {
              "class": 0,
              "system:index": "35"
            }),
        ee.Feature(
            ee.Geometry.Point([79.41700912497483, 21.543810096218163]),
            {
              "class": 0,
              "system:index": "36"
            }),
        ee.Feature(
            ee.Geometry.Point([79.41483104123833, 21.52362222485474]),
            {
              "class": 0,
              "system:index": "37"
            }),
        ee.Feature(
            ee.Geometry.Point([79.39486682613621, 21.530414891922764]),
            {
              "class": 0,
              "system:index": "38"
            }),
        ee.Feature(
            ee.Geometry.Point([79.28322302929529, 21.48310774317297]),
            {
              "class": 0,
              "system:index": "39"
            }),
        ee.Feature(
            ee.Geometry.Point([79.26822340851972, 21.472558198557717]),
            {
              "class": 0,
              "system:index": "40"
            }),
        ee.Feature(
            ee.Geometry.Point([79.33007053646527, 21.473022594642043]),
            {
              "class": 0,
              "system:index": "41"
            }),
        ee.Feature(
            ee.Geometry.Point([79.32049341732206, 21.47039570306216]),
            {
              "class": 0,
              "system:index": "42"
            }),
        ee.Feature(
            ee.Geometry.Point([79.34406481534383, 21.46428849449872]),
            {
              "class": 0,
              "system:index": "43"
            }),
        ee.Feature(
            ee.Geometry.Point([79.3524901124361, 21.465898925683547]),
            {
              "class": 0,
              "system:index": "44"
            }),
        ee.Feature(
            ee.Geometry.Point([79.35730989681159, 21.459479866291392]),
            {
              "class": 0,
              "system:index": "45"
            }),
        ee.Feature(
            ee.Geometry.Point([79.26904284355199, 21.397048596870956]),
            {
              "class": 0,
              "system:index": "46"
            }),
        ee.Feature(
            ee.Geometry.Point([79.25616222171993, 21.409119559244406]),
            {
              "class": 0,
              "system:index": "47"
            }),
        ee.Feature(
            ee.Geometry.Point([79.25011500492994, 21.40807509420458]),
            {
              "class": 0,
              "system:index": "48"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22295818458393, 21.407167963328842]),
            {
              "class": 0,
              "system:index": "49"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15618361424687, 21.375955796693532]),
            {
              "class": 0,
              "system:index": "50"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12877199232794, 21.417664978465652]),
            {
              "class": 0,
              "system:index": "51"
            }),
        ee.Feature(
            ee.Geometry.Point([78.8490959770894, 21.32119484407424]),
            {
              "class": 0,
              "system:index": "52"
            }),
        ee.Feature(
            ee.Geometry.Point([78.79691091849566, 21.31149317279998]),
            {
              "class": 0,
              "system:index": "53"
            }),
        ee.Feature(
            ee.Geometry.Point([78.83233532362416, 21.36439477573323]),
            {
              "class": 0,
              "system:index": "54"
            }),
        ee.Feature(
            ee.Geometry.Point([78.52382798369092, 21.275764860979073]),
            {
              "class": 0,
              "system:index": "55"
            }),
        ee.Feature(
            ee.Geometry.Point([78.49370144501958, 21.295451928949568]),
            {
              "class": 0,
              "system:index": "56"
            }),
        ee.Feature(
            ee.Geometry.Point([78.53533557872619, 21.180299268199086]),
            {
              "class": 0,
              "system:index": "57"
            }),
        ee.Feature(
            ee.Geometry.Point([78.5429482819787, 21.17061309723101]),
            {
              "class": 0,
              "system:index": "58"
            }),
        ee.Feature(
            ee.Geometry.Point([78.54941012608957, 21.14940877067749]),
            {
              "class": 0,
              "system:index": "59"
            }),
        ee.Feature(
            ee.Geometry.Point([78.56307204893547, 21.132303888996105]),
            {
              "class": 0,
              "system:index": "60"
            }),
        ee.Feature(
            ee.Geometry.Point([78.86846195968808, 21.063155376288176]),
            {
              "class": 0,
              "system:index": "61"
            }),
        ee.Feature(
            ee.Geometry.Point([78.87139260511456, 21.056536504448577]),
            {
              "class": 0,
              "system:index": "62"
            }),
        ee.Feature(
            ee.Geometry.Point([78.90843722188717, 21.00601328225035]),
            {
              "class": 0,
              "system:index": "63"
            }),
        ee.Feature(
            ee.Geometry.Point([78.83540643651052, 20.94343697608471]),
            {
              "class": 0,
              "system:index": "64"
            }),
        ee.Feature(
            ee.Geometry.Point([78.87855340367892, 20.967144294189833]),
            {
              "class": 0,
              "system:index": "65"
            }),
        ee.Feature(
            ee.Geometry.Point([78.86934705899716, 20.948013721486706]),
            {
              "class": 0,
              "system:index": "66"
            }),
        ee.Feature(
            ee.Geometry.Point([79.05539489281988, 20.868104189517187]),
            {
              "class": 0,
              "system:index": "67"
            }),
        ee.Feature(
            ee.Geometry.Point([79.57692875927769, 20.879375699367635]),
            {
              "class": 0,
              "system:index": "68"
            }),
        ee.Feature(
            ee.Geometry.Point([79.41663568143706, 20.89047802659835]),
            {
              "class": 0,
              "system:index": "69"
            }),
        ee.Feature(
            ee.Geometry.Point([79.2793410492565, 20.819196386540156]),
            {
              "class": 0,
              "system:index": "70"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14411684254107, 20.722412827664296]),
            {
              "class": 0,
              "system:index": "71"
            }),
        ee.Feature(
            ee.Geometry.Point([79.16528841411152, 20.74895573802561]),
            {
              "class": 0,
              "system:index": "72"
            }),
        ee.Feature(
            ee.Geometry.Point([79.28257381123929, 21.189941617089886]),
            {
              "class": 0,
              "system:index": "73"
            }),
        ee.Feature(
            ee.Geometry.Point([79.09955489401162, 21.258616761516606]),
            {
              "class": 0,
              "system:index": "74"
            }),
        ee.Feature(
            ee.Geometry.Point([79.09318196539223, 21.25893672196013]),
            {
              "class": 0,
              "system:index": "75"
            }),
        ee.Feature(
            ee.Geometry.Point([79.09858929876626, 21.255977061333954]),
            {
              "class": 0,
              "system:index": "76"
            }),
        ee.Feature(
            ee.Geometry.Point([79.08965989779355, 21.24484979959085]),
            {
              "class": 0,
              "system:index": "77"
            }),
        ee.Feature(
            ee.Geometry.Point([79.09226332949365, 21.24383990442019]),
            {
              "class": 0,
              "system:index": "78"
            }),
        ee.Feature(
            ee.Geometry.Point([78.60535493818928, 21.173019525956036]),
            {
              "class": 0,
              "system:index": "79"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.04593320264125, 20.8336460255159],
                  [79.04593320264125, 20.821291820635107],
                  [79.06739087476039, 20.821291820635107],
                  [79.06739087476039, 20.8336460255159]]], null, false),
            {
              "class": 0,
              "system:index": "80"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.14586197834265, 21.00225255803804],
                  [79.14586197834265, 21.00157647109473],
                  [79.14854418735754, 21.00157647109473],
                  [79.14854418735754, 21.00225255803804]]], null, false),
            {
              "class": 0,
              "system:index": "81"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.1389558154293, 21.002820882957852],
                  [79.1389558154293, 21.00280085087244],
                  [79.13896654426536, 21.00280085087244],
                  [79.13896654426536, 21.002820882957852]]], null, false),
            {
              "class": 0,
              "system:index": "82"
            })]),
    vegetation = ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([79.02837166146898, 21.56173928436767]),
            {
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([79.07094368295336, 21.52597352831951]),
            {
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15883430795336, 21.603880458419447]),
            {
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([79.0901697571721, 21.487643301168877]),
            {
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22063240365648, 21.546412182530485]),
            {
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31264290170336, 21.65622057927966]),
            {
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([79.4362390931096, 21.464640317334755]),
            {
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([79.46669362667586, 21.06843667877239]),
            {
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([79.58616994503524, 21.026141537528584]),
            {
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([79.51201223019149, 20.88378807567946]),
            {
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([79.44060109737899, 20.845290949544566]),
            {
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([79.47630666378524, 20.824094812660455]),
            {
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31700490597274, 20.718804326944955]),
            {
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22087453487899, 20.800988556212623]),
            {
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([78.75016263424995, 20.94568040398147]),
            {
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([78.7913613647187, 20.909764876983292]),
            {
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([79.03288761650875, 21.47447497007366]),
            {
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([79.00130192314937, 21.535804035066946]),
            {
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([79.25948063408687, 21.631578835885897]),
            {
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([78.47807804619625, 21.282655393658935]),
            {
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([78.31053654229, 21.315922117048743]),
            {
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([78.37645451104, 21.38243294894791]),
            {
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([78.32564274346187, 21.281375753947184]),
            {
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([78.51103703057125, 21.258340336083133]),
            {
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([78.76233884648998, 20.935642834760507]),
            {
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22925779180248, 20.794487241730796]),
            {
              "system:index": "25"
            }),
        ee.Feature(
            ee.Geometry.Point([79.41327878789623, 20.82272895863339]),
            {
              "system:index": "26"
            }),
        ee.Feature(
            ee.Geometry.Point([79.48057004766186, 20.87278080768419]),
            {
              "system:index": "27"
            }),
        ee.Feature(
            ee.Geometry.Point([79.44761106328686, 20.83043032663856]),
            {
              "system:index": "28"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22619457160211, 21.47548611693789]),
            {
              "system:index": "29"
            }),
        ee.Feature(
            ee.Geometry.Point([79.19460887824273, 21.529150090714147]),
            {
              "system:index": "30"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14929027472711, 21.581517232313896]),
            {
              "system:index": "31"
            }),
        ee.Feature(
            ee.Geometry.Point([79.06414623175836, 21.586625209075095]),
            {
              "system:index": "32"
            }),
        ee.Feature(
            ee.Geometry.Point([79.03393382941461, 21.539369553930243]),
            {
              "system:index": "33"
            }),
        ee.Feature(
            ee.Geometry.Point([79.05865306769586, 21.507431343975465]),
            {
              "system:index": "34"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15615672980523, 21.56236071541475]),
            {
              "system:index": "35"
            }),
        ee.Feature(
            ee.Geometry.Point([79.34567088996148, 21.655565247365804]),
            {
              "system:index": "36"
            }),
        ee.Feature(
            ee.Geometry.Point([79.29623241339898, 21.646630431057186]),
            {
              "system:index": "37"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24816722785211, 21.618545980523752]),
            {
              "system:index": "38"
            }),
        ee.Feature(
            ee.Geometry.Point([79.23855419074273, 21.59556373485518]),
            {
              "system:index": "39"
            }),
        ee.Feature(
            ee.Geometry.Point([79.39373607550836, 21.497209634380567]),
            {
              "system:index": "40"
            }),
        ee.Feature(
            ee.Geometry.Point([79.46926708136773, 21.57257783955338]),
            {
              "system:index": "41"
            }),
        ee.Feature(
            ee.Geometry.Point([79.40746898566461, 21.637695061750648]),
            {
              "system:index": "42"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31133861457086, 21.63641853528912]),
            {
              "system:index": "43"
            }),
        ee.Feature(
            ee.Geometry.Point([79.28661937628961, 21.61982266487628]),
            {
              "system:index": "44"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12045116339898, 21.591733005667393]),
            {
              "system:index": "45"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14105052863336, 21.503598287067632]),
            {
              "system:index": "46"
            }),
        ee.Feature(
            ee.Geometry.Point([79.19487781048905, 20.608583674862583]),
            {
              "system:index": "47"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24019641400467, 20.61115447267147]),
            {
              "system:index": "48"
            }),
        ee.Feature(
            ee.Geometry.Point([79.28139514447342, 20.73064858680401]),
            {
              "system:index": "49"
            }),
        ee.Feature(
            ee.Geometry.Point([79.45717639447342, 20.81667736236929]),
            {
              "system:index": "50"
            }),
        ee.Feature(
            ee.Geometry.Point([78.79189299128538, 20.89681275217513]),
            {
              "system:index": "51"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12010954401975, 20.86730172935026]),
            {
              "system:index": "52"
            }),
        ee.Feature(
            ee.Geometry.Point([78.75447737682002, 21.00613920839631]),
            {
              "system:index": "53"
            }),
        ee.Feature(
            ee.Geometry.Point([79.4012974451794, 21.077915313602972]),
            {
              "system:index": "54"
            }),
        ee.Feature(
            ee.Geometry.Point([79.11290633189815, 21.44369599716956]),
            {
              "system:index": "55"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12457930553096, 21.52228582105184]),
            {
              "system:index": "56"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22963606822627, 21.52100827721394]),
            {
              "system:index": "57"
            }),
        ee.Feature(
            ee.Geometry.Point([79.07102095592158, 21.47245329259909]),
            {
              "system:index": "58"
            }),
        ee.Feature(
            ee.Geometry.Point([79.06278120982783, 21.563032731549]),
            {
              "system:index": "59"
            }),
        ee.Feature(
            ee.Geometry.Point([79.0936802576794, 21.579635115535027]),
            {
              "system:index": "60"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12801253307002, 21.573888351705342]),
            {
              "system:index": "61"
            }),
        ee.Feature(
            ee.Geometry.Point([79.21864974010127, 21.58155065282133]),
            {
              "system:index": "62"
            }),
        ee.Feature(
            ee.Geometry.Point([79.27388123262581, 21.60581193192754]),
            {
              "system:index": "63"
            }),
        ee.Feature(
            ee.Geometry.Point([79.28898743379769, 21.678571346819854]),
            {
              "system:index": "64"
            }),
        ee.Feature(
            ee.Geometry.Point([79.32606629121956, 21.575165430032516]),
            {
              "system:index": "65"
            }),
        ee.Feature(
            ee.Geometry.Point([79.34735230196175, 21.639004984164615]),
            {
              "system:index": "66"
            }),
        ee.Feature(
            ee.Geometry.Point([79.18324402559456, 21.616664345255998]),
            {
              "system:index": "67"
            }),
        ee.Feature(
            ee.Geometry.Point([79.02256897676644, 21.515130590448504]),
            {
              "system:index": "68"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42285653154869, 21.232430881951277]),
            {
              "system:index": "69"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42300673525352, 21.23188585088503]),
            {
              "system:index": "70"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42396160166282, 21.23241588112322]),
            {
              "system:index": "71"
            }),
        ee.Feature(
            ee.Geometry.Point([79.223014404213, 21.21849045006683]),
            {
              "system:index": "72"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22915129843908, 21.21581002463505]),
            {
              "system:index": "73"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22756343070226, 21.21348961704114]),
            {
              "system:index": "74"
            }),
        ee.Feature(
            ee.Geometry.Point([79.2342153090592, 21.218530456047834]),
            {
              "system:index": "75"
            }),
        ee.Feature(
            ee.Geometry.Point([79.23664002600866, 21.21434977238671]),
            {
              "system:index": "76"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24048094931798, 21.217570309510464]),
            {
              "system:index": "77"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24220768641669, 21.223100453892034]),
            {
              "system:index": "78"
            }),
        ee.Feature(
            ee.Geometry.Point([79.17186842047157, 21.238818368491316]),
            {
              "system:index": "79"
            }),
        ee.Feature(
            ee.Geometry.Point([79.16792020880165, 21.235698298560973]),
            {
              "system:index": "80"
            }),
        ee.Feature(
            ee.Geometry.Point([79.17667493902626, 21.234958272287656]),
            {
              "system:index": "81"
            }),
        ee.Feature(
            ee.Geometry.Point([79.16725409972798, 21.230572709390596]),
            {
              "system:index": "82"
            }),
        ee.Feature(
            ee.Geometry.Point([78.4164631913723, 21.301589839927583]),
            {
              "system:index": "83"
            }),
        ee.Feature(
            ee.Geometry.Point([78.41434961066857, 21.303129193425665]),
            {
              "system:index": "84"
            }),
        ee.Feature(
            ee.Geometry.Point([78.59260952690204, 21.185860947984256]),
            {
              "system:index": "85"
            }),
        ee.Feature(
            ee.Geometry.Point([78.5932157061394, 21.185065651190463]),
            {
              "system:index": "86"
            }),
        ee.Feature(
            ee.Geometry.Point([78.5911450407799, 21.18555583462584]),
            {
              "system:index": "87"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.09581725936737, 20.859389702121025],
                  [79.09581725936737, 20.85607117968303],
                  [79.10177176338043, 20.85607117968303],
                  [79.10177176338043, 20.859389702121025]]], null, false),
            {
              "system:index": "88"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.10582857740897, 20.86555564448328],
                  [79.10582857740897, 20.859179465694996],
                  [79.1199906410076, 20.859179465694996],
                  [79.1199906410076, 20.86555564448328]]], null, false),
            {
              "system:index": "89"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.11252337111014, 20.850797787942422],
                  [79.11252337111014, 20.850677473378077],
                  [79.11260920179862, 20.850677473378077],
                  [79.11260920179862, 20.850797787942422]]], null, false),
            {
              "system:index": "90"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.11488371504325, 20.857936279839763],
                  [79.11488371504325, 20.857775868012997],
                  [79.1150553764202, 20.857775868012997],
                  [79.1150553764202, 20.857936279839763]]], null, false),
            {
              "system:index": "91"
            })]),
    cropland = ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([78.46053755105265, 21.42341313639193]),
            {
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([78.43890821755656, 21.3952855030472]),
            {
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([78.56147444070109, 21.426609115715326]),
            {
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([78.58756696999797, 21.409349996476713]),
            {
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([78.65588819802531, 21.446103074329866]),
            {
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([78.70361006081828, 21.411907031702395]),
            {
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([78.57403179365156, 21.370252548454985]),
            {
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([78.54815677441252, 21.23074074608209]),
            {
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([78.7115003476763, 21.42394134650441]),
            {
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([78.73819369179252, 21.421384521929575]),
            {
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([78.70137232643607, 21.400742423677492]),
            {
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([78.76195787084991, 21.379181338026335]),
            {
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([78.76863919292919, 21.40922987707979]),
            {
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([78.78981657479736, 21.395858659134333]),
            {
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([78.80938597177001, 21.38594881070093]),
            {
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([78.84740896676513, 21.379075457065365]),
            {
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([78.8251788184497, 21.37635799565589]),
            {
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([78.84646482919189, 21.41895239264176]),
            {
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([78.81484978454164, 21.4219319506415]),
            {
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([78.86624449932158, 21.43043122848432]),
            {
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([78.8522261877932, 21.467368637037914]),
            {
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([78.8625258704104, 21.45738375958257]),
            {
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([78.87131550002226, 21.47742938578131]),
            {
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([78.90112851003788, 21.44829702348549]),
            {
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([78.938718407194, 21.446223624893122]),
            {
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([78.9281210035049, 21.431185208482553]),
            {
              "system:index": "25"
            }),
        ee.Feature(
            ee.Geometry.Point([78.9004662544575, 21.41105993384175]),
            {
              "system:index": "26"
            }),
        ee.Feature(
            ee.Geometry.Point([78.9282753975239, 21.404427492799726]),
            {
              "system:index": "27"
            }),
        ee.Feature(
            ee.Geometry.Point([78.9081815418388, 21.397568239764237]),
            {
              "system:index": "28"
            }),
        ee.Feature(
            ee.Geometry.Point([78.88928211747125, 21.36420904688894]),
            {
              "system:index": "29"
            }),
        ee.Feature(
            ee.Geometry.Point([78.9295728543062, 21.32134813500495]),
            {
              "system:index": "30"
            }),
        ee.Feature(
            ee.Geometry.Point([78.89215067413042, 21.326065467752457]),
            {
              "system:index": "31"
            }),
        ee.Feature(
            ee.Geometry.Point([78.68544250264154, 21.303820547135366]),
            {
              "system:index": "32"
            }),
        ee.Feature(
            ee.Geometry.Point([78.67362215202215, 21.281200626863356]),
            {
              "system:index": "33"
            }),
        ee.Feature(
            ee.Geometry.Point([78.67020715731101, 21.25887058696107]),
            {
              "system:index": "34"
            }),
        ee.Feature(
            ee.Geometry.Point([78.62437356966453, 21.240774672189175]),
            {
              "system:index": "35"
            }),
        ee.Feature(
            ee.Geometry.Point([78.64883531588035, 21.236134605843016]),
            {
              "system:index": "36"
            }),
        ee.Feature(
            ee.Geometry.Point([78.69544137972312, 21.224441188040046]),
            {
              "system:index": "37"
            }),
        ee.Feature(
            ee.Geometry.Point([78.63563226873981, 21.180912289880894]),
            {
              "system:index": "38"
            }),
        ee.Feature(
            ee.Geometry.Point([78.62928079779255, 21.162067693693846]),
            {
              "system:index": "39"
            }),
        ee.Feature(
            ee.Geometry.Point([78.60104659235047, 21.097462003419718]),
            {
              "system:index": "40"
            }),
        ee.Feature(
            ee.Geometry.Point([78.62588953844627, 21.069002872779873]),
            {
              "system:index": "41"
            }),
        ee.Feature(
            ee.Geometry.Point([78.65635943285545, 21.052983460554458]),
            {
              "system:index": "42"
            }),
        ee.Feature(
            ee.Geometry.Point([78.67567133776268, 21.057549168762193]),
            {
              "system:index": "43"
            }),
        ee.Feature(
            ee.Geometry.Point([78.73333848577161, 21.020091316147717]),
            {
              "system:index": "44"
            }),
        ee.Feature(
            ee.Geometry.Point([78.72863697432294, 21.03060444260282]),
            {
              "system:index": "45"
            }),
        ee.Feature(
            ee.Geometry.Point([78.72288631819501, 21.04029784982797]),
            {
              "system:index": "46"
            }),
        ee.Feature(
            ee.Geometry.Point([78.86025348240315, 20.974668604024053]),
            {
              "system:index": "47"
            }),
        ee.Feature(
            ee.Geometry.Point([78.79433551365315, 20.956635242030003]),
            {
              "system:index": "48"
            }),
        ee.Feature(
            ee.Geometry.Point([78.78249087864339, 20.954551246707865]),
            {
              "system:index": "49"
            }),
        ee.Feature(
            ee.Geometry.Point([78.80902219762696, 20.906423772263686]),
            {
              "system:index": "50"
            }),
        ee.Feature(
            ee.Geometry.Point([78.84936262121094, 20.90129216578176]),
            {
              "system:index": "51"
            }),
        ee.Feature(
            ee.Geometry.Point([78.87305189123047, 20.902575083858967]),
            {
              "system:index": "52"
            }),
        ee.Feature(
            ee.Geometry.Point([78.97553373327149, 21.003965726894634]),
            {
              "system:index": "53"
            }),
        ee.Feature(
            ee.Geometry.Point([78.97837768331783, 20.969340411693445]),
            {
              "system:index": "54"
            }),
        ee.Feature(
            ee.Geometry.Point([79.35815538432232, 21.143014816079514]),
            {
              "system:index": "55"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42021145470282, 21.232729021847895]),
            {
              "system:index": "56"
            }),
        ee.Feature(
            ee.Geometry.Point([79.48870434410712, 21.22888876782022]),
            {
              "system:index": "57"
            }),
        ee.Feature(
            ee.Geometry.Point([79.53858942993459, 21.26005255199654]),
            {
              "system:index": "58"
            }),
        ee.Feature(
            ee.Geometry.Point([79.48853375112434, 21.325040860251548]),
            {
              "system:index": "59"
            }),
        ee.Feature(
            ee.Geometry.Point([79.52587010061164, 21.32056336428358]),
            {
              "system:index": "60"
            }),
        ee.Feature(
            ee.Geometry.Point([79.4535148302259, 21.315446058806806]),
            {
              "system:index": "61"
            }),
        ee.Feature(
            ee.Geometry.Point([79.49877468031748, 21.34334919893958]),
            {
              "system:index": "62"
            }),
        ee.Feature(
            ee.Geometry.Point([79.4804069129835, 21.340471183539076]),
            {
              "system:index": "63"
            }),
        ee.Feature(
            ee.Geometry.Point([79.50067936303614, 21.36576592645417]),
            {
              "system:index": "64"
            }),
        ee.Feature(
            ee.Geometry.Point([79.50313469061524, 21.378078513712722]),
            {
              "system:index": "65"
            }),
        ee.Feature(
            ee.Geometry.Point([79.47295322711678, 21.396962901496053]),
            {
              "system:index": "66"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42364510099907, 21.233110917888244]),
            {
              "system:index": "67"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42076500696224, 21.231959145151677]),
            {
              "system:index": "68"
            }),
        ee.Feature(
            ee.Geometry.Point([79.42139800828976, 21.231889141050324]),
            {
              "system:index": "69"
            }),
        ee.Feature(
            ee.Geometry.Point([79.41065844339413, 21.23313920928711]),
            {
              "system:index": "70"
            }),
        ee.Feature(
            ee.Geometry.Point([79.41003617090267, 21.232259162352484]),
            {
              "system:index": "71"
            }),
        ee.Feature(
            ee.Geometry.Point([79.3812612778855, 21.236950674425444]),
            {
              "system:index": "72"
            }),
        ee.Feature(
            ee.Geometry.Point([79.38319783279425, 21.236835671563018]),
            {
              "system:index": "73"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31103489318434, 21.289695918907093]),
            {
              "system:index": "74"
            }),
        ee.Feature(
            ee.Geometry.Point([79.32101271071974, 21.289396018706398]),
            {
              "system:index": "75"
            }),
        ee.Feature(
            ee.Geometry.Point([79.30465662608694, 21.273543729740858]),
            {
              "system:index": "76"
            }),
        ee.Feature(
            ee.Geometry.Point([79.30496776233267, 21.272678920879255]),
            {
              "system:index": "77"
            }),
        ee.Feature(
            ee.Geometry.Point([78.42374420905388, 21.2983625452467]),
            {
              "system:index": "78"
            }),
        ee.Feature(
            ee.Geometry.Point([78.42459983372963, 21.298185114829383]),
            {
              "system:index": "79"
            }),
        ee.Feature(
            ee.Geometry.Point([78.4253696277169, 21.29849249414884]),
            {
              "system:index": "80"
            }),
        ee.Feature(
            ee.Geometry.Point([78.42613112411117, 21.299495898113214]),
            {
              "system:index": "81"
            }),
        ee.Feature(
            ee.Geometry.Point([78.42472832163786, 21.300562983563616]),
            {
              "system:index": "82"
            }),
        ee.Feature(
            ee.Geometry.Point([78.42235501968854, 21.301222713076193]),
            {
              "system:index": "83"
            }),
        ee.Feature(
            ee.Geometry.Point([78.42787611858432, 21.31498278238105]),
            {
              "system:index": "84"
            }),
        ee.Feature(
            ee.Geometry.Point([78.43311179058139, 21.309465470223362]),
            {
              "system:index": "85"
            }),
        ee.Feature(
            ee.Geometry.Point([78.43502871803597, 21.299060029305757]),
            {
              "system:index": "86"
            }),
        ee.Feature(
            ee.Geometry.Point([78.44035022072151, 21.29670094814805]),
            {
              "system:index": "87"
            }),
        ee.Feature(
            ee.Geometry.Point([78.4375159372117, 21.291903640877308]),
            {
              "system:index": "88"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.13867686569175, 21.002380176457617],
                  [79.13867686569175, 21.001138178409832],
                  [79.14051149665794, 21.001138178409832],
                  [79.14051149665794, 21.002380176457617]]], null, false),
            {
              "system:index": "89"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.13332923098913, 21.277797522273087],
                  [79.13332923098913, 21.277577577726838],
                  [79.13332923098913, 21.277577577726838],
                  [79.13332923098913, 21.277797522273087]]], null, false),
            {
              "system:index": "90"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.13442357226721, 21.277337637846834],
                  [79.13442357226721, 21.274958212856852],
                  [79.13757785006872, 21.274958212856852],
                  [79.13757785006872, 21.277337637846834]]], null, false),
            {
              "system:index": "91"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.14047463580481, 21.27625790354451],
                  [79.14047463580481, 21.27507818478588],
                  [79.14285643741003, 21.27507818478588],
                  [79.14285643741003, 21.27625790354451]]], null, false),
            {
              "system:index": "92"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.13184865161291, 21.277917491887013],
                  [79.13184865161291, 21.277917491887013],
                  [79.13189156695715, 21.277917491887013],
                  [79.13189156695715, 21.277917491887013]]], null, false),
            {
              "system:index": "93"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.1058687172573, 21.28382147680682],
                  [79.1058687172573, 21.282401887080493],
                  [79.10696305853537, 21.282401887080493],
                  [79.10696305853537, 21.28382147680682]]], null, false),
            {
              "system:index": "94"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.07982292375478, 21.305070136274587],
                  [79.07982292375478, 21.305070136274587],
                  [79.07982292375478, 21.305070136274587],
                  [79.07982292375478, 21.305070136274587]]], null, false),
            {
              "system:index": "95"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.08480110368642, 21.304670311029383],
                  [79.08480110368642, 21.296113790019476],
                  [79.09724655351552, 21.296113790019476],
                  [79.09724655351552, 21.304670311029383]]], null, false),
            {
              "system:index": "96"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.10492840013417, 21.304950188815283],
                  [79.10492840013417, 21.293354805542474],
                  [79.11642971239003, 21.293354805542474],
                  [79.11642971239003, 21.304950188815283]]], null, false),
            {
              "system:index": "97"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.10653540593675, 21.31666459499855],
                  [79.10653540593675, 21.30654948022072],
                  [79.11666342717699, 21.30654948022072],
                  [79.11666342717699, 21.31666459499855]]], null, false),
            {
              "system:index": "98"
            })]),
    bareland = ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([79.2414590793784, 20.87953127325708]),
            {
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([79.25004214822606, 20.864774788822416]),
            {
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22429294168309, 20.931808880439487]),
            {
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24969882547215, 20.938542706836987]),
            {
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([79.24221095365732, 20.973723961869407]),
            {
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([79.1503721169874, 21.0060986086107]),
            {
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([78.94007170077947, 20.850325278623004]),
            {
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([78.98109683466707, 20.871509323802883]),
            {
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([78.95557650908692, 20.859104755706745]),
            {
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([78.95458615542094, 20.851794125069826]),
            {
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([79.21411451794604, 20.825815922294304]),
            {
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22532972441452, 20.815921427770707]),
            {
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([79.21726163969772, 20.820146725127024]),
            {
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15243939963635, 20.90017526961528]),
            {
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([79.17918433600991, 20.945118307246357]),
            {
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([78.72409476010755, 21.373202377829305]),
            {
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([78.74703469984637, 21.355531546111933]),
            {
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([78.72995628353618, 21.336256259170312]),
            {
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([78.7870416468696, 21.38133218094343]),
            {
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([78.60656363130076, 21.47613197760649]),
            {
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([78.66485131423337, 21.41143422285073]),
            {
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([78.68636608930245, 21.388184858769062]),
            {
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([79.40825157045977, 21.185268635466983]),
            {
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([79.10803575287513, 21.548343209084866]),
            {
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([79.03063183484208, 21.07564664995]),
            {
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([79.29635033436341, 20.68307644851832]),
            {
              "system:index": "25"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14205303038118, 21.28342655814582]),
            {
              "system:index": "26"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14182412060556, 21.262524498581403]),
            {
              "system:index": "27"
            }),
        ee.Feature(
            ee.Geometry.Point([78.96970498696548, 21.334389549663868]),
            {
              "system:index": "28"
            }),
        ee.Feature(
            ee.Geometry.Point([78.70280184972187, 21.252328053382083]),
            {
              "system:index": "29"
            }),
        ee.Feature(
            ee.Geometry.Point([78.71064898965551, 21.208988188245886]),
            {
              "system:index": "30"
            }),
        ee.Feature(
            ee.Geometry.Point([78.75991580484106, 21.21336239205755]),
            {
              "system:index": "31"
            }),
        ee.Feature(
            ee.Geometry.Point([78.69368047673854, 21.165900469844964]),
            {
              "system:index": "32"
            }),
        ee.Feature(
            ee.Geometry.Point([78.67434250243224, 21.14756692277979]),
            {
              "system:index": "33"
            }),
        ee.Feature(
            ee.Geometry.Point([78.66364137359598, 21.139948382705377]),
            {
              "system:index": "34"
            }),
        ee.Feature(
            ee.Geometry.Point([78.58388991754828, 21.16562294199172]),
            {
              "system:index": "35"
            }),
        ee.Feature(
            ee.Geometry.Point([78.59922500033781, 21.16082042549433]),
            {
              "system:index": "36"
            }),
        ee.Feature(
            ee.Geometry.Point([79.40420334019122, 21.17615122422318]),
            {
              "system:index": "37"
            }),
        ee.Feature(
            ee.Geometry.Point([79.405244037289, 21.17801778754333]),
            {
              "system:index": "38"
            }),
        ee.Feature(
            ee.Geometry.Point([79.40304462589678, 21.178197863700003]),
            {
              "system:index": "39"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15130321050465, 21.23728341888668]),
            {
              "system:index": "40"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15636722112477, 21.23272324693797]),
            {
              "system:index": "41"
            }),
        ee.Feature(
            ee.Geometry.Point([79.13838569188893, 21.236783406917027]),
            {
              "system:index": "42"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14528352702828, 21.242129688710783]),
            {
              "system:index": "43"
            }),
        ee.Feature(
            ee.Geometry.Point([79.10725518893125, 21.24388982438804]),
            {
              "system:index": "44"
            }),
        ee.Feature(
            ee.Geometry.Point([79.11025926302793, 21.240569861942088]),
            {
              "system:index": "45"
            }),
        ee.Feature(
            ee.Geometry.Point([79.10639688204648, 21.23920985573603]),
            {
              "system:index": "46"
            }),
        ee.Feature(
            ee.Geometry.Point([78.71175771185996, 21.21046531147069]),
            {
              "system:index": "47"
            }),
        ee.Feature(
            ee.Geometry.Point([78.71226733157279, 21.20877995804617]),
            {
              "system:index": "48"
            }),
        ee.Feature(
            ee.Geometry.Point([78.71602612147213, 21.37494012412436]),
            {
              "system:index": "49"
            }),
        ee.Feature(
            ee.Geometry.Point([78.68510946431974, 21.167812814183854]),
            {
              "system:index": "50"
            }),
        ee.Feature(
            ee.Geometry.Point([78.6908502907375, 21.17331825125939]),
            {
              "system:index": "51"
            }),
        ee.Feature(
            ee.Geometry.Point([78.70999053426777, 21.17916079592478]),
            {
              "system:index": "52"
            }),
        ee.Feature(
            ee.Geometry.Point([78.68715323250323, 21.154101418262]),
            {
              "system:index": "53"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14753429662247, 21.005428073245376]),
            {
              "system:index": "54"
            }),
        ee.Feature(
            ee.Geometry.Point([79.1495405889656, 21.006800240721347]),
            {
              "system:index": "55"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15017895471115, 21.005628390451818]),
            {
              "system:index": "56"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15147273229502, 21.006291535143482]),
            {
              "system:index": "57"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15144322799586, 21.00587838244669]),
            {
              "system:index": "58"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14808510230921, 21.007380750406014]),
            {
              "system:index": "59"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15145934776062, 21.004583817547836]),
            {
              "system:index": "60"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14941952638337, 21.00400853279217]),
            {
              "system:index": "61"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14913659508757, 21.002964371063946]),
            {
              "system:index": "62"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15069764073424, 21.002388448089413]),
            {
              "system:index": "63"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22032685025422, 21.24678286324143]),
            {
              "system:index": "64"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22172022155269, 21.244798235887256]),
            {
              "system:index": "65"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22207427314265, 21.241958290139685]),
            {
              "system:index": "66"
            }),
        ee.Feature(
            ee.Geometry.Point([79.2243165998791, 21.24266828170673]),
            {
              "system:index": "67"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22278768038613, 21.248117040828003]),
            {
              "system:index": "68"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22340995287759, 21.24709708958093]),
            {
              "system:index": "69"
            }),
        ee.Feature(
            ee.Geometry.Point([79.22665006136758, 21.24782705540741]),
            {
              "system:index": "70"
            }),
        ee.Feature(
            ee.Geometry.Point([79.2295897624479, 21.246197126735463]),
            {
              "system:index": "71"
            }),
        ee.Feature(
            ee.Geometry.Point([79.23150895494294, 21.23856715299833]),
            {
              "system:index": "72"
            }),
        ee.Feature(
            ee.Geometry.Point([79.1965282657236, 21.255349691029163]),
            {
              "system:index": "73"
            }),
        ee.Feature(
            ee.Geometry.Point([79.20541174198092, 21.25143003224427]),
            {
              "system:index": "74"
            }),
        ee.Feature(
            ee.Geometry.Point([79.18070796473712, 21.269670789521623]),
            {
              "system:index": "75"
            }),
        ee.Feature(
            ee.Geometry.Point([79.19461253627033, 21.274309799560445]),
            {
              "system:index": "76"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15984182678532, 21.27187322115861]),
            {
              "system:index": "77"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14911390672255, 21.272577607089506]),
            {
              "system:index": "78"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15032090077925, 21.27218269241023]),
            {
              "system:index": "79"
            }),
        ee.Feature(
            ee.Geometry.Point([79.15180148015547, 21.271657804170925]),
            {
              "system:index": "80"
            }),
        ee.Feature(
            ee.Geometry.Point([79.14726883940973, 21.272023380712977]),
            {
              "system:index": "81"
            }),
        ee.Feature(
            ee.Geometry.Point([79.11733253642431, 21.278207418050094]),
            {
              "system:index": "82"
            }),
        ee.Feature(
            ee.Geometry.Point([79.11844833537451, 21.276197918073166]),
            {
              "system:index": "83"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12007911845556, 21.27721766776009]),
            {
              "system:index": "84"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12007911845556, 21.27721766776009]),
            {
              "system:index": "85"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12069066211096, 21.27825740526184]),
            {
              "system:index": "86"
            }),
        ee.Feature(
            ee.Geometry.Point([79.1232548539292, 21.276107939820296]),
            {
              "system:index": "87"
            })]),
    builtup = ee.FeatureCollection(
        [ee.Feature(
            ee.Geometry.Point([79.09880126148089, 21.170491060775795]),
            {
              "class": 4,
              "system:index": "0"
            }),
        ee.Feature(
            ee.Geometry.Point([79.11734069019182, 21.144236278541737]),
            {
              "class": 4,
              "system:index": "1"
            }),
        ee.Feature(
            ee.Geometry.Point([79.10566771655901, 21.100040897196337]),
            {
              "class": 4,
              "system:index": "2"
            }),
        ee.Feature(
            ee.Geometry.Point([79.05622923999651, 21.108368569936985]),
            {
              "class": 4,
              "system:index": "3"
            }),
        ee.Feature(
            ee.Geometry.Point([78.99855101734026, 21.16024584609213]),
            {
              "class": 4,
              "system:index": "4"
            }),
        ee.Feature(
            ee.Geometry.Point([79.06790221362932, 21.199039105696077]),
            {
              "class": 4,
              "system:index": "5"
            }),
        ee.Feature(
            ee.Geometry.Point([78.98550475269182, 21.1016997195671]),
            {
              "class": 4,
              "system:index": "6"
            }),
        ee.Feature(
            ee.Geometry.Point([79.13038695484026, 21.11899493943409]),
            {
              "class": 4,
              "system:index": "7"
            }),
        ee.Feature(
            ee.Geometry.Point([79.19561827808245, 21.213762514385262]),
            {
              "class": 4,
              "system:index": "8"
            }),
        ee.Feature(
            ee.Geometry.Point([78.96185683125181, 20.94354016887599]),
            {
              "class": 4,
              "system:index": "9"
            }),
        ee.Feature(
            ee.Geometry.Point([78.93301771992368, 20.92782796065788]),
            {
              "class": 4,
              "system:index": "10"
            }),
        ee.Feature(
            ee.Geometry.Point([79.00889204853696, 20.922376401284836]),
            {
              "class": 4,
              "system:index": "11"
            }),
        ee.Feature(
            ee.Geometry.Point([78.90776779210005, 21.233437514100004]),
            {
              "class": 4,
              "system:index": "12"
            }),
        ee.Feature(
            ee.Geometry.Point([79.08354904210005, 21.25327713778908]),
            {
              "class": 4,
              "system:index": "13"
            }),
        ee.Feature(
            ee.Geometry.Point([79.08202949195365, 21.29161861097362]),
            {
              "class": 4,
              "system:index": "14"
            }),
        ee.Feature(
            ee.Geometry.Point([79.32253976943221, 21.3161899177166]),
            {
              "class": 4,
              "system:index": "15"
            }),
        ee.Feature(
            ee.Geometry.Point([79.26567210189096, 21.336090378581176]),
            {
              "class": 4,
              "system:index": "16"
            }),
        ee.Feature(
            ee.Geometry.Point([79.27560236041151, 21.290207618434547]),
            {
              "class": 4,
              "system:index": "17"
            }),
        ee.Feature(
            ee.Geometry.Point([79.30368738717057, 21.396619135225666]),
            {
              "class": 4,
              "system:index": "18"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31081133431412, 21.392543412944594]),
            {
              "class": 4,
              "system:index": "19"
            }),
        ee.Feature(
            ee.Geometry.Point([79.32832079476334, 21.39494091039585]),
            {
              "class": 4,
              "system:index": "20"
            }),
        ee.Feature(
            ee.Geometry.Point([79.32548838204362, 21.40053491825782]),
            {
              "class": 4,
              "system:index": "21"
            }),
        ee.Feature(
            ee.Geometry.Point([79.26102953499772, 21.396995243249563]),
            {
              "class": 4,
              "system:index": "22"
            }),
        ee.Feature(
            ee.Geometry.Point([79.2713292176149, 21.409141788838504]),
            {
              "class": 4,
              "system:index": "23"
            }),
        ee.Feature(
            ee.Geometry.Point([78.58624930812974, 21.274900486126253]),
            {
              "class": 4,
              "system:index": "24"
            }),
        ee.Feature(
            ee.Geometry.Point([78.58109946682114, 21.281938676580992]),
            {
              "class": 4,
              "system:index": "25"
            }),
        ee.Feature(
            ee.Geometry.Point([78.91173997362695, 21.386357652614556]),
            {
              "class": 4,
              "system:index": "26"
            }),
        ee.Feature(
            ee.Geometry.Point([78.92564454516015, 21.381562337059307]),
            {
              "class": 4,
              "system:index": "27"
            }),
        ee.Feature(
            ee.Geometry.Point([78.93886247118554, 21.377406269802105]),
            {
              "class": 4,
              "system:index": "28"
            }),
        ee.Feature(
            ee.Geometry.Point([78.98187293938665, 21.422796912547224]),
            {
              "class": 4,
              "system:index": "29"
            }),
        ee.Feature(
            ee.Geometry.Point([78.98410453728704, 21.404578418112248]),
            {
              "class": 4,
              "system:index": "30"
            }),
        ee.Feature(
            ee.Geometry.Point([79.09792509230252, 21.188396481158573]),
            {
              "class": 4,
              "system:index": "31"
            }),
        ee.Feature(
            ee.Geometry.Point([79.1247042671072, 21.1717496622059]),
            {
              "class": 4,
              "system:index": "32"
            }),
        ee.Feature(
            ee.Geometry.Point([79.12372066625912, 21.10230218823028]),
            {
              "class": 4,
              "system:index": "33"
            }),
        ee.Feature(
            ee.Geometry.Point([79.3245928778674, 20.856417091832224]),
            {
              "class": 4,
              "system:index": "34"
            }),
        ee.Feature(
            ee.Geometry.Point([79.32390623235959, 20.84823578787953]),
            {
              "class": 4,
              "system:index": "35"
            }),
        ee.Feature(
            ee.Geometry.Point([79.3257086768176, 20.83828928976641]),
            {
              "class": 4,
              "system:index": "36"
            }),
        ee.Feature(
            ee.Geometry.Point([78.92042280291112, 21.232087966332266]),
            {
              "class": 4,
              "system:index": "37"
            }),
        ee.Feature(
            ee.Geometry.Point([78.99255847681295, 21.153713624792193]),
            {
              "class": 4,
              "system:index": "38"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31128912115354, 20.858021216893984]),
            {
              "class": 4,
              "system:index": "39"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31025915289182, 20.853449415360085]),
            {
              "class": 4,
              "system:index": "40"
            }),
        ee.Feature(
            ee.Geometry.Point([79.3147223486926, 20.842781338061787]),
            {
              "class": 4,
              "system:index": "41"
            }),
        ee.Feature(
            ee.Geometry.Point([79.3144232828852, 20.815765518908385]),
            {
              "class": 4,
              "system:index": "42"
            }),
        ee.Feature(
            ee.Geometry.Point([79.51877212720576, 20.76397101202467]),
            {
              "class": 4,
              "system:index": "43"
            }),
        ee.Feature(
            ee.Geometry.Point([79.5122497396876, 20.76412397904987]),
            {
              "class": 4,
              "system:index": "44"
            }),
        ee.Feature(
            ee.Geometry.Point([79.52349355987803, 20.760833455415067]),
            {
              "class": 4,
              "system:index": "45"
            }),
        ee.Feature(
            ee.Geometry.Point([78.52958319592062, 21.47341903043114]),
            {
              "class": 4,
              "system:index": "46"
            }),
        ee.Feature(
            ee.Geometry.Point([78.5337030689675, 21.47301966505581]),
            {
              "class": 4,
              "system:index": "47"
            }),
        ee.Feature(
            ee.Geometry.Point([78.53559134411398, 21.472460551690755]),
            {
              "class": 4,
              "system:index": "48"
            }),
        ee.Feature(
            ee.Geometry.Point([78.53421805309836, 21.469345452227188]),
            {
              "class": 4,
              "system:index": "49"
            }),
        ee.Feature(
            ee.Geometry.Point([78.5314714710671, 21.464552861447874]),
            {
              "class": 4,
              "system:index": "50"
            }),
        ee.Feature(
            ee.Geometry.Point([78.53318808483664, 21.46471261701362]),
            {
              "class": 4,
              "system:index": "51"
            }),
        ee.Feature(
            ee.Geometry.Point([78.59419302408385, 21.26835410889014]),
            {
              "class": 4,
              "system:index": "52"
            }),
        ee.Feature(
            ee.Geometry.Point([78.63622857805693, 21.131757755468172]),
            {
              "class": 4,
              "system:index": "53"
            }),
        ee.Feature(
            ee.Geometry.Point([78.64103509661162, 21.139122991772147]),
            {
              "class": 4,
              "system:index": "54"
            }),
        ee.Feature(
            ee.Geometry.Point([79.37454615377709, 21.016959730354486]),
            {
              "class": 4,
              "system:index": "55"
            }),
        ee.Feature(
            ee.Geometry.Point([79.36375418755574, 21.01633821109372]),
            {
              "class": 4,
              "system:index": "56"
            }),
        ee.Feature(
            ee.Geometry.Point([79.36564246270223, 21.014575536996254]),
            {
              "class": 4,
              "system:index": "57"
            }),
        ee.Feature(
            ee.Geometry.Point([79.36877528283162, 21.013814375832148]),
            {
              "class": 4,
              "system:index": "58"
            }),
        ee.Feature(
            ee.Geometry.Point([79.37165061089559, 21.0182611045303]),
            {
              "class": 4,
              "system:index": "59"
            }),
        ee.Feature(
            ee.Geometry.Point([79.34311190697713, 21.017540022397206]),
            {
              "class": 4,
              "system:index": "60"
            }),
        ee.Feature(
            ee.Geometry.Point([79.34491435143514, 21.01982343718999]),
            {
              "class": 4,
              "system:index": "61"
            }),
        ee.Feature(
            ee.Geometry.Point([79.17600530689795, 21.205203696573374]),
            {
              "class": 4,
              "system:index": "62"
            }),
        ee.Feature(
            ee.Geometry.Point([79.17905229633887, 21.203683324432863]),
            {
              "class": 4,
              "system:index": "63"
            }),
        ee.Feature(
            ee.Geometry.Point([79.17879480427344, 21.200762565618025]),
            {
              "class": 4,
              "system:index": "64"
            }),
        ee.Feature(
            ee.Geometry.Point([79.18274301594336, 21.206243942177323]),
            {
              "class": 4,
              "system:index": "65"
            }),
        ee.Feature(
            ee.Geometry.Point([79.20497316425879, 21.205443753901594]),
            {
              "class": 4,
              "system:index": "66"
            }),
        ee.Feature(
            ee.Geometry.Point([79.30973728288764, 21.301346104044253]),
            {
              "class": 4,
              "system:index": "67"
            }),
        ee.Feature(
            ee.Geometry.Point([79.31135733713263, 21.301206161785387]),
            {
              "class": 4,
              "system:index": "68"
            }),
        ee.Feature(
            ee.Geometry.Point([79.29088248991108, 21.261533258156902]),
            {
              "class": 4,
              "system:index": "69"
            }),
        ee.Feature(
            ee.Geometry.Point([79.29272701200463, 21.262542071106402]),
            {
              "class": 4,
              "system:index": "70"
            }),
        ee.Feature(
            ee.Geometry.Point([79.33456665022482, 21.275986397747502]),
            {
              "class": 4,
              "system:index": "71"
            }),
        ee.Feature(
            ee.Geometry.Point([79.3333221052419, 21.270107694482185]),
            {
              "class": 4,
              "system:index": "72"
            }),
        ee.Feature(
            ee.Geometry.Point([79.38069258958241, 21.22611941045988]),
            {
              "class": 4,
              "system:index": "73"
            }),
        ee.Feature(
            ee.Geometry.Point([79.0796761518932, 21.256147043452696]),
            {
              "class": 4,
              "system:index": "74"
            }),
        ee.Feature(
            ee.Geometry.Point([79.08420372071033, 21.256287028579663]),
            {
              "class": 4,
              "system:index": "75"
            }),
        ee.Feature(
            ee.Geometry.Point([79.0799121862865, 21.250647522476807]),
            {
              "class": 4,
              "system:index": "76"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.0997640095394, 21.28368151786514],
                  [79.0997640095394, 21.279902576099577],
                  [79.10114802939108, 21.279902576099577],
                  [79.10114802939108, 21.28368151786514]]], null, false),
            {
              "class": 4,
              "system:index": "77"
            }),
        ee.Feature(
            ee.Geometry.Polygon(
                [[[79.11322869879416, 21.28388145916963],
                  [79.11322869879416, 21.279982554708674],
                  [79.1182068787258, 21.279982554708674],
                  [79.1182068787258, 21.28388145916963]]], null, false),
            {
              "class": 4,
              "system:index": "78"
            })]);

// ============================================================
// LABEL CLASSES AND EXPORT AS ASSET
// ============================================================
function setClass(fc, value) {
  return fc.map(function(f) { return f.set('class', value); });
}

var trainingPointsV3 = setClass(water, 0)
  .merge(setClass(vegetation, 1))
  .merge(setClass(cropland, 2))
  .merge(setClass(bareland, 3))
  .merge(setClass(builtup, 4));

print('Total points to export (v3):', trainingPointsV3.size());
print('Points per class (v3):', trainingPointsV3.aggregate_histogram('class'));

var lulcPalette = ['0b4f9e', '1a7a2e', 'def033', '000000', 'ec1717'];
[water, vegetation, cropland, bareland, builtup].forEach(function(fc, i) {
  Map.addLayer(fc, {color: lulcPalette[i]},
    ['Water', 'Vegetation', 'Cropland', 'Bare land', 'Built-up'][i]);
});
Map.setCenter(79.0, 21.15, 9);

Export.table.toAsset({
  collection: trainingPointsV3,
  description: 'LULC_points_v3_new',
  assetId: 'projects/nagar-vani-490005/assets/LULC_points_v3_new'
});
