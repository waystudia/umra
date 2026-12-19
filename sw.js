// Built by journey/web.mjs. All caches, request paths and clients belong to this app's scope only.
'use strict';
const root=self.registration.scope;
const prefix='umra:'+new URL(root).pathname+':';
const shell=prefix+'shell-1c1bfb2b99c0380e',objects=prefix+'assets';
const files=new Map([["assets/medina.4ed449bf022967cd.jpg",125053,"4ed449bf022967cd5d84c265dcba1aaffe400df8c8a4d955eed29e1b420d5772"],["assets/medina.d3b8eca0ef893ffd.jpg",396101,"d3b8eca0ef893ffdc7f983f848fcf92aed7689b8c8fc174006e526814f7e8ed0"],["assets/courtyard.4852d3dc31f0ac65.webp",167880,"4852d3dc31f0ac655e3fd671a03eacdefd26dd219e69003659d131b6ac515f40"],["assets/courtyard.492dc8e0b77ae35f.webp",348528,"492dc8e0b77ae35f5f74af4170083168ee349e50789355903e349b32e3686ccf"],["assets/courtyard.fdadbc4bfc849e45.webp",335234,"fdadbc4bfc849e456c2670b4838d3490c706fb12ae937ddfa409c8fdce7d95ee"],["assets/courtyard.7e8b2d2b166c0918.webp",172756,"7e8b2d2b166c091814f6533874e3bfd25d4252545f508f8fd17a677123fa1c74"],["assets/courtyard.ce8d7b1e738cd082.webp",232044,"ce8d7b1e738cd082dffb076a95d60afcf01ffcde18a5293d5272e61f735fac49"],["assets/courtyard.c90cff659645a312.webp",42,"c90cff659645a312a28804965f3dbc34061338f7234ff5d6ddb2c57e9eadec15"],["assets/courtyard.7c08124aaf0aa388.webp",49518,"7c08124aaf0aa388b240afc4b3cb3cfad7cbaac090908f7b40df7478fc99ae37"],["assets/courtyard.7a3af36da53f2957.webp",15108,"7a3af36da53f2957dfe1fc6508a6baf33dd4e0d3902f0410b8bfb6333f538ecd"],["assets/courtyard.94e9873676b447c9.webp",58852,"94e9873676b447c97094ff1dd8f82ce53cb9e67f47d504a4144cdb625550f37c"],["assets/courtyard.2153d32151418c3a.webp",5718,"2153d32151418c3a7e8cca223c4720b853c19143d2060dd782bafd9cd9589df7"],["assets/courtyard.c26fb5db1a891f20.webp",14284,"c26fb5db1a891f20e9c99b5c4723542e58786315c5d4fd257a37972e59bd1bd8"],["assets/courtyard.1116452d4de8e595.webp",150086,"1116452d4de8e5953d9bc6e8b2d90a0b6933eef5dbb65c351f67142dc7138888"],["assets/courtyard.98e11becaef70fcd.webp",110160,"98e11becaef70fcd949987609eb09096d3c50662f634da1c636bf75405b03355"],["assets/male-prepare.f970552557aef7fc.mp3",190125,"f970552557aef7fc7e46f317dc8f7d72c523b8020b4c2fb14d35902eedf9a8e8"],["assets/male-miqat.5fd9c908afcee44b.mp3",147885,"5fd9c908afcee44bfab64919870ca68c64ee297204767626df3bb8ad6d802d70"],["assets/male-talbiya.9b80ba4b5c7e60b4.mp3",113325,"9b80ba4b5c7e60b4dae459630fede3e2ab6cf4797962a1426ab89b7aea693b48"],["assets/male-entry.c9ccdc65b036d93f.mp3",112365,"c9ccdc65b036d93f91ff55010994cebf01e0558ba2e7c13d39553c377a9deafa"],["assets/male-path.b502f58b1172d81d.mp3",118605,"b502f58b1172d81de45db74fbd1d2b099226b705adb69ddbaf11d01f71702198"],["assets/male-cloth.6a2066e4e5c4350e.mp3",174765,"6a2066e4e5c4350ea14f385e26b4415c4998e572c98473d78a55bc22f9aff434"],["assets/male-start.a3b08b4ae4d25d5e.mp3",189645,"a3b08b4ae4d25d5e21c9812a8af12dd3d3914257afa542f930d9d364572e83a8"],["assets/male-tawaf.52e3702037520b87.mp3",209805,"52e3702037520b878e026edc338de65aa4bf8bbb2f982aeef6976ca038d39f71"],["assets/male-pace.dced2a15dc6bbff4.mp3",168525,"dced2a15dc6bbff4c8885b8272b49ac0943a54c2b7772cfe738635d7f364a7d6"],["assets/male-yemen.b77f7365f2047030.mp3",219405,"b77f7365f2047030ebfbb4a487a0ad6a0d75d658af98b864bd9179310ba1a4db"],["assets/male-next.aee02c2ea66df136.mp3",130125,"aee02c2ea66df136dcdf756f3dabcb339c995e623b18632d4eba84f0d637dd09"],["assets/male-four.6c1b06f710ce5e8d.mp3",137325,"6c1b06f710ce5e8d4aa2db2528f0099d8d33a15853a4b7dda4026084c6a1cff5"],["assets/male-cover.243869bfda11f05a.mp3",188685,"243869bfda11f05a4317d99682cdeb6240d0b58fc36c0d2f8c2048f1c0ac40cf"],["assets/male-maqam.cdc7e3d7d56a81c0.mp3",170445,"cdc7e3d7d56a81c0a54e2575d6c74bcf8baf2e0d2c9a57abac24ae5250a6eb64"],["assets/male-pray.e7bcf663fdd3a944.mp3",189165,"e7bcf663fdd3a944060ce9aacacd1c08e4994f6696c41f70c143dd584b33f140"],["assets/male-water.48b2d21e308364c2.mp3",123885,"48b2d21e308364c2fee374fb4aea4505239e20804f34203d88813ce606b4815c"],["assets/male-safa.d2ca03213f3feeea.mp3",116685,"d2ca03213f3feeea7e78825d834f5e5046b3997bc59d1899abed875635a20145"],["assets/male-hill.1c5e1c0cacc23b15.mp3",206445,"1c5e1c0cacc23b15570e548d656a74bba3f54dc27d371994fdc9e6753a1eed6a"],["assets/male-sai.2f47bfc31e42521a.mp3",195405,"2f47bfc31e42521ad94bb877be0f0cf3ed23996d714d44f40dede5195d529cc5"],["assets/male-green.93f7df4d5962b6a8.mp3",160365,"93f7df4d5962b6a8726fda4a11a99e72f3bbdd082a6b0bc5c8290a4dfeda68f3"],["assets/male-turn.acc81223a1e7d314.mp3",149805,"acc81223a1e7d314a12800fb633138c0e5338fc93636e705b036433561d36509"],["assets/male-last.5ffd779bdd6db08c.mp3",90285,"5ffd779bdd6db08c9e1f1d14ffde2b4ec8af1dc3dab0193353101b9902ab901a"],["assets/male-hair.1471bd3e132787cb.mp3",166605,"1471bd3e132787cb5ea87e2e79f1681f75c66f927d235a81c4e0b035cd0c194c"],["assets/male-finish.b2a995039279543b.mp3",216045,"b2a995039279543bb2ac8fac168215761304deec806f2fccd3c99fca4a2cfec8"],["assets/male-grozny.d625899a296324cb.mp3",223725,"d625899a296324cb33dc7e2c8ed67f0b4b042e04148f136a9887d82b9b1cfb1a"],["assets/male-checkin.ad1e4c175cb465d1.mp3",213645,"ad1e4c175cb465d19d0b097c685a42916ad8680f5d30341502022928b2c6ddc5"],["assets/male-flight.e4e7f726f9a0fb95.mp3",197805,"e4e7f726f9a0fb950ae8756bd1fbdad9d12d7f48cc4955c0d501063cf46b16d4"],["assets/male-dubai.158fee8e4d5813c2.mp3",209325,"158fee8e4d5813c22f3aaefdf57dd5893e05e7f1cdff32d27e5210c5aa887aba"],["assets/male-bus.10e3f198abeae5e8.mp3",207405,"10e3f198abeae5e8c60a092e524bfc0440947b2fb3ea5c5d5a06c7349f0b6949"],["assets/male-hotel.845a00e35c839949.mp3",174285,"845a00e35c839949ebe2009613c4f6f9b526e74b3dfc77cfdbc04aca55489e08"],["assets/male-medina.f3444a2edc579911.mp3",513645,"f3444a2edc579911a4593662bf73208c76528e40dd067544340d739e94ef98b7"],["assets/male-visit.7992c4fb0b16c470.mp3",288525,"7992c4fb0b16c470a9cc02dc0b98c4d784b1d80486a44a625f253c26b320fe80"],["assets/male-izar.d77602088315dce2.mp3",263085,"d77602088315dce2aea885adef8dd96ce2a7ec97d4f362541609bf591079ea16"],["assets/male-rida.31b2958fd9695b81.mp3",158925,"31b2958fd9695b81abac08d8d78553d6bfcba5859783fa5caa3e1cc93dcec51e"],["assets/male-ready.bf80b3d5db233fd4.mp3",243405,"bf80b3d5db233fd46bd48a604c5c2652924e3755324e8f5c2b6d068f9a6df8d8"],["assets/male-highway.aa2dfd97725a4710.mp3",243405,"aa2dfd97725a47106172f67e8f0da0b291f56ace25721e014e2b929fd8f98e3a"],["assets/male-makkah.5aedf1da5b63613e.mp3",173805,"5aedf1da5b63613ec46cfeb12502d684b788db824f1bbd9a44056934217e68ab"],["assets/male-checkout.092b8fac9e9f81e3.mp3",166125,"092b8fac9e9f81e33a1246db5332ffdba91e92edba0c70942a5c5e0a181673d6"],["assets/male-backbus.9ba5e5ccae2243f2.mp3",146925,"9ba5e5ccae2243f227b606dc7182179489f0c82793f5ba49ea5670a0b5e28e4e"],["assets/male-return.1a3ce2821295f386.mp3",109965,"1a3ce2821295f386037566c72a8d1dbbeb01c560b8870ff93102c31d4bdcc704"],["assets/male-homecoming.367d8dde69512327.mp3",181485,"367d8dde69512327c5513114e9d20361b32d4086623e557b6b80220fc7ef5b6e"],["assets/male-wudu.21653c3c3d076792.mp3",208365,"21653c3c3d076792138e62d7f67ff3a4e7cfc23ccbfd283e31dd0b479e49a737"],["assets/male-fajr.c5c6c3acd44a41bc.mp3",194445,"c5c6c3acd44a41bc4559870daa2852beabd11264c38f7a366c2409cf63835d33"],["assets/male-quranDawn.9be5022526fb2a9d.mp3",195885,"9be5022526fb2a9dde7dd605958b037650f8ee3640147a4bf764d648855240d9"],["assets/male-dawn.53659d9ff6ee2dd9.mp3",166125,"53659d9ff6ee2dd99dfb079df9840d59be7c13acba45c9f887c339a6f92fc779"],["assets/male-dhuhr.3531795594e61167.mp3",147885,"3531795594e6116733ecf8ee2c394737e196f9fa5907598955abc3cea0e7d925"],["assets/male-asr.97b1af3778e8fc49.mp3",149325,"97b1af3778e8fc495a7a869791702c6d9735236cfd526d4378dff81a7e328a8a"],["assets/male-quran.2b9db8505ea32187.mp3",194445,"2b9db8505ea321872416673f8641248fe03dd701a1a075ec55c770bcfd6818b8"],["assets/male-evening.a5a9eab91a3f6ec3.mp3",161325,"a5a9eab91a3f6ec33885a9077be44d3ad749f9d3747be1077e39d74dbc268ee8"],["assets/male-maghrib.ef24f00c2d924b99.mp3",166125,"ef24f00c2d924b99a0c3116f3be603bf964af4c71abecf4c8bcccad1b9e20d6b"],["assets/male-isha.eb5cae771b74036a.mp3",155565,"eb5cae771b74036a9c71d099b36ff290c70d4f32faf4f5b9630f4e4dfebac946"],["assets/male-night.599a306403f6637c.mp3",194925,"599a306403f6637c1a173505dcd33506dc5a48095056acacdeb2336fe5cc7303"],["assets/male-arafatBase.99f801bcbfef20b5.mp3",258765,"99f801bcbfef20b5fc6ddd31320717187c20b641480978eecd74b1e5262d5397"],["assets/male-arafatTrail.4526416923ad0e17.mp3",254925,"4526416923ad0e170f21b9247e569d551cbc3f1dc71ca5b77bc3c9947a00c90b"],["assets/male-arafatPlain.a5fd11cb5e91afc5.mp3",219885,"a5fd11cb5e91afc5a7e2d1aaeac64a279535728e9fdf1233213db0fb24e47372"],["assets/male-arafatTop.8175dd7923c0b416.mp3",242445,"8175dd7923c0b4163a6cfe3909e97fef34e7407e52bbf125eee1bcc1900f2204"],["assets/male-arafatDusk.189af689d2dbc55e.mp3",214125,"189af689d2dbc55e6f7168ebcd7b7af7c0b4ece15913c4ffb74101ce36611dbd"],["assets/male-abraj.1391277265d4100d.mp3",241005,"1391277265d4100dfb664cdbc60308ce4a22035077e12fb5973322559cede830"],["assets/male-janaza.76a621b264715450.mp3",314445,"76a621b2647154506067bf316205fa2b776e42ef5a0858323eaa4aebe18ecdbe"],["assets/male-introFull.ae94891716b615c2.mp3",253005,"ae94891716b615c28ed54ec554384b712e419e7a41422a331d0c5d8dac668878"],["assets/male-introMedina.7eb315d8f50d244f.mp3",255885,"7eb315d8f50d244f1f46d96dc0f7e69fea695abe6c35e71b8725902daf123778"],["assets/male-introMecca.e8e0cdff48182507.mp3",280365,"e8e0cdff48182507f1b771b6aeaf166c6504b5c824cbf2337acbca898cc5ffd4"],["assets/male-introIhram.303b509c6444d3b6.mp3",173805,"303b509c6444d3b6a26cea48f4bb2e4ed553e4345dd41de363be765b812bd95b"],["assets/male-sayTakbir.6626cbf316143201.mp3",93165,"6626cbf31614320131302e0a9655dc11247ce7049acd1f9dbd89d60b163587be"],["assets/male-sayMaqam.a720290a05b06385.mp3",109005,"a720290a05b063856bdfeb5836babf3cc4f59ce8c8b9df272fb98507332d9773"],["assets/male-sayWater.79bb90df50420c15.mp3",134925,"79bb90df50420c15bacfc889943255b71e45dd34401eeba6df99ad6cfb47aaaa"],["assets/male-sayHill.7ba85489a4f99051.mp3",115725,"7ba85489a4f99051d268b4d1386870b7411407d261d5ed2404191be41c21981a"],["assets/male-sayExit.31f8c0be4a77c6fd.mp3",108525,"31f8c0be4a77c6fd51061b6712376982dafba3c1b9d83d5d5fda337b22d0511f"],["assets/male-sayReading.03c5bbfa7d99f3e3.mp3",76365,"03c5bbfa7d99f3e3b9b5170be73193ab3e19d93c705929c0c7453e0d57d43e94"],["assets/male-sayPrayer.cbaf434b48d3528d.mp3",79725,"cbaf434b48d3528d4e5d141f196c441b584d1dfca585b6a3ee05c6d1eed5cf9a"],["assets/male-sayArafat.f44e820498cf34fe.mp3",139725,"f44e820498cf34fed67344331cd236ad3aaa44d407bc9f7d135a72f12c4ce879"],["assets/female-prepare.70ece967ae4f07eb.mp3",200685,"70ece967ae4f07ebb5ef464bde5d9f8dfef7a05719305e683aeec79a4707a7ca"],["assets/female-miqat.49384a66cc26488c.mp3",152205,"49384a66cc26488c99b17b28a5657e62809a7ee52b494987689a730cbd880f96"],["assets/female-talbiya.e2562496da2d632f.mp3",136365,"e2562496da2d632fd530745cac0b1a81350b6d705284c6f192a2ea4a89dd536b"],["assets/female-entry.fc04bcf247e06d98.mp3",107565,"fc04bcf247e06d988bc7bf46fe5408ec2635f698870db526ca765b7798f45c3f"],["assets/female-path.e16df47f1ead818b.mp3",141165,"e16df47f1ead818b714390bba2a0eab4dd5faaac172bcf603efae60636b9d68c"],["assets/female-cloth.4cec2920b3c14724.mp3",153165,"4cec2920b3c14724c10db325d1367da741ce61be903a3b2ec15637de4ce1dd0c"],["assets/female-start.cb97a27d91b27807.mp3",211725,"cb97a27d91b27807ec59188e09c4c59a84daafd4317c8415c45acda111449d49"],["assets/female-tawaf.f4cb8ea929d4e1e6.mp3",233325,"f4cb8ea929d4e1e662cbbe0e78125be455ff59dac6e0a713908b46a0c112a113"],["assets/female-pace.bed9d86237c5dd57.mp3",144525,"bed9d86237c5dd575e0432cec763dc90f518f362495c14599acdd21ed6ef21f8"],["assets/female-yemen.0c11930ee1b0f9ee.mp3",262605,"0c11930ee1b0f9eee16aaf6b564897775f6892588994b53502b3bce6ca5d2396"],["assets/female-next.fd9508504db23e1c.mp3",149805,"fd9508504db23e1c9b629bff3bd31dd41b7f37e4016a864a8b6cd11432ce2079"],["assets/female-four.2ecd9d218dac20dd.mp3",136845,"2ecd9d218dac20ddb46e00a27aa630fc911615b033aad65341b07f15e3486ad7"],["assets/female-cover.ab781c8ea7f4d23c.mp3",181005,"ab781c8ea7f4d23c8234a77744bb577c52f1f010e83015428b7c8ec8fb7160e9"],["assets/female-maqam.cc8a1e67ff709f52.mp3",199245,"cc8a1e67ff709f52f5600a8d2ebfd9a17468b38138655dd9e52e0468a059bc86"],["assets/female-pray.5c1e56c1aa4defdd.mp3",197805,"5c1e56c1aa4defdd6aa8195d2734c89511cc88378d646a3a759a0ee0340d03ac"],["assets/female-water.3440f9cc0998d289.mp3",139725,"3440f9cc0998d289a6eb585da0bec25e2962490b098e07077046311f368c7ba5"],["assets/female-safa.c9cdef9902198f9b.mp3",128205,"c9cdef9902198f9b65150366584124aff44efc88463b28a2d7d2aa114dcc2879"],["assets/female-hill.0e175bd8016e1b5d.mp3",210765,"0e175bd8016e1b5dfd0fc7d18576bc2f62e7ec72dc48eb094e732b628159713a"],["assets/female-sai.b87360f55da9edac.mp3",219405,"b87360f55da9edacd56ff107cce05b04c64f0b49a1345ccdadc20271e27e2dc4"],["assets/female-green.fb1f923a36976f15.mp3",151245,"fb1f923a36976f15ca1c7f184ec26440f88400f8628849a11f04d25a5d81d2f0"],["assets/female-turn.637522c127f626a0.mp3",177165,"637522c127f626a0325e66ab734995e763be932f6546d0a811404a3268685b34"],["assets/female-last.04f1f784dd407cc1.mp3",109485,"04f1f784dd407cc1eeca70dd312b04cf0ba868f51ce9d94bdf4a4f936d801c4f"],["assets/female-hair.cf15ababe29cd027.mp3",174765,"cf15ababe29cd027dbb55406b0184c79be636f9c516bc0ed39ac54cf262829bc"],["assets/female-finish.97c566d36d66325d.mp3",227565,"97c566d36d66325d8570a1f73ce6891e6be1be0a5c7260115537ff18f58fafc2"],["assets/female-grozny.054e5a3fb1d57b76.mp3",291405,"054e5a3fb1d57b76b7f325e00935d16fa441f2252b8b197956b30e5ef35e6d53"],["assets/female-checkin.187743392f68fbaa.mp3",245325,"187743392f68fbaa18836edda63f92b217abe97eb9be2b8d15f9c32dc937340e"],["assets/female-flight.352958c4148180f0.mp3",218925,"352958c4148180f0abd00c40aefb646443fe6d8706019ca2258263aa3bbfdabd"],["assets/female-dubai.da8c4adeb5b2527c.mp3",237165,"da8c4adeb5b2527cb34a22b8655f507f6a34e9acd639110297b67db72f2eca0d"],["assets/female-bus.9cc65ae2f7019845.mp3",238605,"9cc65ae2f70198458a76958e318b6f3ef64e553c54dba04b9339cc83d638927d"],["assets/female-hotel.6e695fa031135d86.mp3",210765,"6e695fa031135d862aaeb4b982e5d2f1878a144933ba3d734a38759b188211e2"],["assets/female-medina.3d4a2402f35f8268.mp3",550125,"3d4a2402f35f8268cb16f7a323e43ebc52af6c6f065b065888b6726ad88f8eed"],["assets/female-visit.15ed42fd3ca92c21.mp3",316365,"15ed42fd3ca92c212b0d0cff4d25357c73a796f6c61b85587a7431ad2d098771"],["assets/female-female.3f1cdd57ccb82b2c.mp3",352845,"3f1cdd57ccb82b2c546b6f484c59a03ae65bc5c45562784832effcc749dd35f8"],["assets/female-highway.9e648232ed92e411.mp3",291885,"9e648232ed92e4114e9e8acbb3cf398aa188adb6a38751243686f8b53d9fec31"],["assets/female-makkah.5b13fbb7fcc40577.mp3",201645,"5b13fbb7fcc4057707512e857ac19ad4b8c9af7b546addbc25e0fc2cca585f22"],["assets/female-checkout.51af44107ac3c704.mp3",196845,"51af44107ac3c704ea749990c538d5951a5a0839527508c1b531e612bc5128dc"],["assets/female-backbus.591d8a03e7fd337f.mp3",161325,"591d8a03e7fd337f71b62445821f4671619ef45f2ac400cf2ceeafbd7568b6b3"],["assets/female-return.58098c05a637d590.mp3",128205,"58098c05a637d59045c3e90ef106a20e9e81528a6e8fee70c547c94792892e29"],["assets/female-homecoming.2ccaedb79abe0622.mp3",195885,"2ccaedb79abe0622b155953fba9c85b57777dd3a211d35873e88e5b0b0a7ec14"],["assets/female-wudu.fb9c77889fe87d74.mp3",230925,"fb9c77889fe87d74e3ed18d7636cbe930197ac24f412db1ecab2b8b7d1eaf611"],["assets/female-fajr.604101f6c2fa8c26.mp3",218925,"604101f6c2fa8c26f21e6c62e1c941ef0c861164470159b31526e0fab31df62a"],["assets/female-quranDawn.7815fa9907ee43d2.mp3",236205,"7815fa9907ee43d28a9742105dfe5d2c1cb36eae56433c016055c5f51a64ff60"],["assets/female-dawn.98869f6c608d83ca.mp3",201165,"98869f6c608d83ca4c93820c77c6705245e65ae6d643c9cc06cc31dce45270ea"],["assets/female-dhuhr.7345f442f42e5c4a.mp3",169965,"7345f442f42e5c4a4ce08b38a78275e9b63a777bb6539d47715ce7688fbcb2be"],["assets/female-asr.e0cb02d73f370995.mp3",171885,"e0cb02d73f3709954c521e30b6c07b0571ad189cab39f2fd6114c42a1a3f1524"],["assets/female-quran.9f85009f340161db.mp3",227565,"9f85009f340161db636597279af434e1afe85229714a82604c0cc19e6a4f9f9f"],["assets/female-evening.2917265eec3a56ff.mp3",181005,"2917265eec3a56ffbb16de9963b8468b315c0f12eae1f9e0c4891473912a5d61"],["assets/female-maghrib.daafbb10eea93dfb.mp3",185805,"daafbb10eea93dfbaff1b06891cddada77e8bcb95276ee366c14dc6a579f3f2e"],["assets/female-isha.9b17971948c2b176.mp3",181965,"9b17971948c2b1761e058b09430f38ff6eea652306b5fa4eaa33798fdebf9851"],["assets/female-night.8ae57681869e6d6b.mp3",214125,"8ae57681869e6d6ba8e2e4ceb3e18b685e98683d8ccc8dd8465120dc68675944"],["assets/female-arafatBase.0d216670d5f7aa0f.mp3",295725,"0d216670d5f7aa0f13f43c0767592a8601df0006bae1ad5709ce171baad99d0f"],["assets/female-arafatTrail.128bf584bb6a3cba.mp3",289005,"128bf584bb6a3cba692ee98581edfd23bc295fa25baed6164a8fe6c50b1a29ec"],["assets/female-arafatPlain.d16f384fbb4a9202.mp3",246285,"d16f384fbb4a9202e7d5d387462e3cd2f2d1ebbd48f24cdc7d6ae9118cf95f5a"],["assets/female-arafatTop.117cc94ce0b0529b.mp3",269325,"117cc94ce0b0529b4dcc44794d945999e8516c0790c0d4146a9eb803d91a882d"],["assets/female-arafatDusk.8f547d86b6f2f200.mp3",253005,"8f547d86b6f2f2009a95b1708ea15b561b9abbe8c2712a8deb47027c0ae7a42c"],["assets/female-abraj.41cd8ac3b87daa33.mp3",249645,"41cd8ac3b87daa33e4f27abbc17ff34b37cc13e20433b194bef3c56e91e21551"],["assets/female-janaza.0268336f4ff59169.mp3",372525,"0268336f4ff59169f34ab5ff3b1d2f969d4ebc437973a10a66ebb7e4b9c5cafd"],["assets/female-introFull.30f770a9e370ad98.mp3",281325,"30f770a9e370ad9823286a01590e7bac8e3c0fa7a466a101f28e0fec9e03bf52"],["assets/female-introMedina.f781001ba4577359.mp3",268365,"f781001ba457735926e9da8e73db23df599685a05c8146b8afb61d49ab09b9b9"],["assets/female-introMecca.f25f12c9ad8339da.mp3",287565,"f25f12c9ad8339dafdb8f3e07e2d808b45f52ef8dedd4b1ed60426a51bedd875"],["assets/female-introIhram.2f3f76992a3a6ecb.mp3",159885,"2f3f76992a3a6ecb6b0d9930fbdeb0dfc4e391cac95d1002c6cde836444a8438"],["assets/female-sayTakbir.f785766a5c7f7034.mp3",109485,"f785766a5c7f70341a0e2411b7f962bbe676dcc73e4c4ddc36df6f0a39181613"],["assets/female-sayMaqam.fe523ad274af2df0.mp3",115245,"fe523ad274af2df03ad9b569ac10bc6e76aa772e91ba55aaf966b105cefe8f90"],["assets/female-sayWater.87aed80dbde4db30.mp3",151725,"87aed80dbde4db30b0ebbc7b5249dcc1dde66ee16ada3be6fe111cb477f4d5ee"],["assets/female-sayHill.5443d203b95c8dc2.mp3",136365,"5443d203b95c8dc2e28761f3c8dea43f39e82fd73910b9e6114684f0f81094f3"],["assets/female-sayExit.866c9cc7605b82e4.mp3",133965,"866c9cc7605b82e4e4bf56f24d9e72d498304aaad88877e9d8773ab31e5defa1"],["assets/female-sayReading.1003f40830067868.mp3",81165,"1003f4083006786826109a9e3d85b298fcd381a4d8d7d6096d5dcb6bccb25f0d"],["assets/female-sayPrayer.76c2752591ded727.mp3",100845,"76c2752591ded72712b0a47a916b6ae17b9e6174e22221e1e158da8410811b90"],["assets/female-sayArafat.2be3b168708afaa2.mp3",150285,"2be3b168708afaa233f718bcb478ebdf49aa700e2c06ef4dfcf2b23fa411faa5"],["assets/accept.08a7660960672afd.mp3",127884,"08a7660960672afdb8de261e0476ba6a6f85475b96b3370271d373f5e0d0920c"],["assets/back.46509600f3da0470.mp3",70402,"46509600f3da0470379b8bc5f9d8b6003f513baada92543bc1e7a0f59ad53865"],["assets/begin.b4e5c8a31e78b1df.mp3",36046,"b4e5c8a31e78b1dfd893180b36644b48f18a1f24208149fac618a0660342ca48"],["assets/bismillah.4f4cfe5ef73c13e6.mp3",21047,"4f4cfe5ef73c13e6127b0bae3942ffd0cffbadd2a21644b2fff95602ba6443df"],["assets/bow.82393cc49d7301bf.mp3",30516,"82393cc49d7301bf90355bc98819f981cf65a0a342aff0392024921a6b4e453f"],["assets/entry.3be6717370fe20a2.mp3",38704,"3be6717370fe20a27e4cfa5e6db527532df58a14b1f8357307a06b2d2f27f2b4"],["assets/exit.c88ff45a6057838f.mp3",36542,"c88ff45a6057838fb8c4a36ed9185e331266706b715c177247f8941e2efe6a8f"],["assets/forgive.a179360235e72970.mp3",46609,"a179360235e7297007911a245b926cf5f243c17fd6c6d38943f531beaa5fd3a6"],["assets/funeral.d8a36cfbc39c5f36.mp3",57900,"d8a36cfbc39c5f3625922d4f14618ad4b22078466755a7970f978e850c35b00b"],["assets/hill1.a06ff0a89809b341.mp3",99562,"a06ff0a89809b341f8f9049f154ac0ceea4910f235e5a33d3829b1b96b679edb"],["assets/hill2.ee45cc7aa6501f65.mp3",106979,"ee45cc7aa6501f65a0ffb4edec1bb714e0e4c1994214c34debd387f93025c57c"],["assets/maqam.75572437c638124e.mp3",72473,"75572437c638124e2a0740ed2408b96445ae13ceb55980b690ccf3334f379b61"],["assets/miqat.03b412681a3f64ea.mp3",12575,"03b412681a3f64eafcbc3ee46c289663f2d2b04e0b09f19808b51159a9d3be12"],["assets/prostrate.46068b069ce3f6b4.mp3",33634,"46068b069ce3f6b458256690530ebd6b1a751c5f263c63736dc4512f31f9f60b"],["assets/q-1-1.a57fbad4ec1ac7db.mp3",73149,"a57fbad4ec1ac7db8f123da829db0734a47ed382b21fbcaf3ade7ff8416aaa4d"],["assets/q-1-2.51497c11f9c31d92.mp3",64615,"51497c11f9c31d92add7e4479a08e8005b2fc0fe7056eb070c6987a346c6c756"],["assets/q-1-3.b43fd5dcb772d2d2.mp3",55304,"b43fd5dcb772d2d2fdb47cd365527b20dea7b0c7f99b310a9d0905c0bed7fef8"],["assets/q-1-4.e4ceeee10a0362f7.mp3",53062,"e4ceeee10a0362f7d406668aabad85456eff53c2e5fa3d59ef38d2ea3e54b2d6"],["assets/q-1-5.47f57e5df269d08f.mp3",77142,"47f57e5df269d08f69ab8148d991dba8e2d33ec20985dd319ef86c2482e08ca4"],["assets/q-1-6.36e0efa4218cb526.mp3",62250,"36e0efa4218cb526eea7cdb03a45ede5352001dc7747ed3e76d6192e072b5b17"],["assets/q-1-7.468c2d842f20e143.mp3",147083,"468c2d842f20e143c27b1afb83e12d0b5e4454cd98249f36329744b7802c4e93"],["assets/q-109-1.1843bc14955a19b3.mp3",87899,"1843bc14955a19b3c135aa9390d09ae508310791282140407443c55d745b89e6"],["assets/q-109-2.1bea5d2a92978138.mp3",89222,"1bea5d2a9297813878ea716e58c546f8b547f2f5596535d8d008f71d56bb891c"],["assets/q-109-3.e6ffd28a1e228e40.mp3",97387,"e6ffd28a1e228e40588a58f65b86ccfb61a1aa35e0f18ff987b9955c51eb5a88"],["assets/q-109-4.dbda29ff7da336fc.mp3",80632,"dbda29ff7da336fc7e301d2106906b162d58e08452220014b0006e2e7b4d71b0"],["assets/q-109-5.ca3969eb4177fc78.mp3",108731,"ca3969eb4177fc78c2e686dc1b25ba45f201d86ad5d5c3632650a3103d443a8f"],["assets/q-109-6.f5c33fe36634c3f9.mp3",68893,"f5c33fe36634c3f920d3435bf65462a0514b5d8fcf37c4c270bbd115c7b2237a"],["assets/q-112-1.cd812bf7006aa656.mp3",37278,"cd812bf7006aa656dbd71abdbc722c978d2bfdb93f47472584a3b592d41e223b"],["assets/q-112-2.d2a14b8decd353a6.mp3",31304,"d2a14b8decd353a6c08d4165242cc5f38ec4de91faa3f93e7b88e63ee59ab3da"],["assets/q-112-3.756085604331c950.mp3",36367,"756085604331c950b05e4bfc93cb565aa2016a57a218c02776640a0ea5a14aee"],["assets/q-112-4.19d456cc982c06b1.mp3",52799,"19d456cc982c06b1f563d4d50d09d258be53c55da588d8dd5d4db0a55971c2bb"],["assets/rise.f7b8e046c9d2a363.mp3",29790,"f7b8e046c9d2a36348acc14ac847b47884bdf2b8ba4c230c70f08538d250473f"],["assets/road.67fa5b46c05869ab.mp3",59151,"67fa5b46c05869ab782c3ecf67f3a00294c847ad6f7e84e97ff1a7393d153132"],["assets/safa.fba62fa1c9cb10f1.mp3",109869,"fba62fa1c9cb10f1f68d78037527276578ad3f5c2f0c1c78b506584ad8010e9a"],["assets/salam.64f4df4c9499ec93.mp3",23555,"64f4df4c9499ec93efa885ed7a03f7e43f02587731343c2b3ae96775ef952d05"],["assets/salawat.ffcf91bda2656d71.mp3",282281,"ffcf91bda2656d71815b26d00ddfab142e59fc07d72c8f199cca4941c6cb667a"],["assets/takbir.dcc9f59f9213a77c.mp3",23868,"dcc9f59f9213a77c226dd659cbdf23c12b23ce1b674d2a067d31d8ae2810d86c"],["assets/talbiya.9ee6a45e52312c9c.mp3",120720,"9ee6a45e52312c9c3c384b3f0ee1a0b1f4064c1c683ba820d83e91979007940d"],["assets/tashahhud.3e2c1b5d75aef738.mp3",265230,"3e2c1b5d75aef7383b357c4f2309512e26a84e220c66cccbe3763c110471b574"],["assets/taslim.03bde64b9f51c32d.mp3",24370,"03bde64b9f51c32ddf779d7491c4d6920a8e2402522b3f19097e97b003b7e95a"],["assets/water.060ef266568d2ffb.mp3",21674,"060ef266568d2ffb9fa0bfa2a852f5295fabed90a9717d42ca0e2d50251f513a"],["assets/yemen.0d5347c23b94364c.mp3",153862,"0d5347c23b94364cc39d3645889ba00c28832db119d557766f8a58bedacc2205"],["assets/haram.08a0b04326dbacc9.bin",12173291,"08a0b04326dbacc92005e45549f67639c47d3fc116f187daea2b435b2076d590"],["assets/detail.6aeaed6c41211a15.glb",460460,"6aeaed6c41211a159304c18a7fe54af373173bf403683c6d7cd1445a0716b44b"],["assets/daylight.e37195408aa7bfeb.hdr",74907,"e37195408aa7bfeb35d3715c5cc91cc111686d7834aa9b2ad901f4a8ef99dd86"],["assets/detail.402b8a8ac9f03232.glb",404976,"402b8a8ac9f03232e6d64b5962929703a069daf99d3c49ac8eb0e48bedc9c576"],["assets/pilgrim.e976d73b31407f8d.jpg",148269,"e976d73b31407f8d0967412bf468019ed26a5d5a32cf5811aabff7e816458a65"],["assets/journey.1d6d1460bdd0b16e.js",1825143,"1d6d1460bdd0b16e44e0a56f4b0b1ff4af1b4c7f70411c394f7e18c1a642cece"],["assets/font.822a6621ccbe8d97.ttf",212196,"822a6621ccbe8d97d20ac88c1c41f5615c9c2c202eaa75f272cd452aac6475a7"],["assets/font.966c5c29b4755da8.ttf",193056,"966c5c29b4755da84b6854d5c21dd4eaa2420225d0e9874de602de176d4a9f31"],["assets/font.3b2b880737be3bda.ttf",101284,"3b2b880737be3bda5f03554297b758516876157c88f9e3b3bae8fa1fc96a2c2c"],["assets/icon-180.be547aa08dd1d796.png",24517,"be547aa08dd1d79611f98f8e1572751d7b176894bc72696fbaac4cfd2610cec4"],["assets/icon-192.904257b07b050410.png",26958,"904257b07b0504107710b85a8f80222516179c032bc351e95eace240ae6a06bb"],["assets/icon-512.32bab965b9ed86af.png",126545,"32bab965b9ed86af350686652d96fd7970ee4d9e24cd2e0f52e928d49493a305"],["manifest.webmanifest",880,"0b5387f35bd85a2fc2f5455cb4c7b2c2f308733234266299d5ed4467e902ab14"],["assets/pwa.4b605d808e9155cd.js",7695,"4b605d808e9155cd76264ebe2acc13470dd8bd37e2aafa291e19efe804908283"],["index.html",392370,"e85e91fa0fe068c2ae2aebcc85e210142987a7f63b93d89fd701aa6b418ae8bd"]].map(([name,size,hash])=>{
 const url=new URL(name,root).href;
 return [url,{url,size,hash,cache:name.startsWith('assets/')?objects:shell,model:name.endsWith('.bin')}]
}));
const index=new URL('index.html',root).href;
const model=[...files.values()].find(f=>f.model);
const pending=new Map();
const totalBytes=[...files.values()].reduce((sum,f)=>sum+f.size,0);

let warming,progressTimer,modelBytes=0,doneBytes=0;
const complete=new Set();
async function notify(phase){
 clearTimeout(progressTimer);progressTimer=null;
 const state={phase,done:complete.size,total:files.size,totalBytes,
  loadedBytes:doneBytes+(complete.has(model.url)?0:modelBytes),
  modelReady:complete.has(model.url),modelPercent:complete.has(model.url)?100:Math.floor(modelBytes*100/model.size)};
 const clients=await self.clients.matchAll({type:'window'});
 for(const client of clients)if(client.url.startsWith(root))client.postMessage({type:'UMRA_STATUS',state})
}
function report(){
 if(warming&&!progressTimer)progressTimer=setTimeout(()=>notify('loading'),200)
}
function mark(f){
 if(!complete.has(f.url)){complete.add(f.url);doneBytes+=f.size;report()}
}

async function retrieve(f,cache,retry){
 const ac=new AbortController();
 let timer;
 function reset(){clearTimeout(timer);timer=setTimeout(()=>ac.abort(),30000)}
 try{
  reset();
  const request=await fetch(f.url,{signal:ac.signal,cache:retry?'reload':f.cache===shell?'no-cache':'default'});
  if(request.status!==200)throw Error('Asset HTTP '+request.status);
  let bytes;
  if(f.model&&request.body?.getReader){
   modelBytes=0;
   bytes=new Uint8Array(f.size);
   const reader=request.body.getReader();
   for(;;){
    const {done,value}=await reader.read();if(done)break;
    reset();bytes.set(value,modelBytes);modelBytes+=value.length;report()
   }
   if(modelBytes!==f.size)throw Error('Model truncated')
  }else bytes=new Uint8Array(await request.arrayBuffer());
  if(bytes.length!==f.size)throw Error('Truncated resource');
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
  if(Array.from(hash,x=>x.toString(16).padStart(2,'0')).join('')!==f.hash)throw Error('Version mismatch');
  const headers=new Headers(request.headers);
  headers.delete('content-encoding');headers.delete('transfer-encoding');
  headers.set('content-length',String(bytes.length));
  if(f.url.endsWith('.mp3')){headers.set('accept-ranges','bytes');headers.set('content-type','audio/mpeg')}
  const response=new Response(bytes,{headers});
  await cache.put(f.url,response.clone());mark(f);
  return response
 }finally{clearTimeout(timer)}
}

// A user may enter Mecca or start a recording before the background pass reaches it.
// All users of a URL await one transfer, including when a player requests only a range.
async function obtain(f){
 if(!pending.has(f.url)){
  const job=(async()=>{
   const cache=await caches.open(f.cache),hit=await cache.match(f.url);
   if(hit){mark(f);return hit}
   try{return await retrieve(f,cache,false)}
   catch(error){
    if(self.navigator.onLine===false||error.name==='QuotaExceededError')throw error;
    return retrieve(f,cache,true)
   }
  })().finally(()=>pending.delete(f.url));
  pending.set(f.url,job)
 }
 return (await pending.get(f.url)).clone()
}

const startup=[...files.values()].filter(f=>!f.model&&!f.url.endsWith('.mp3'));
async function prepare(){
 complete.clear();doneBytes=modelBytes=0;
 for(const name of [shell,objects]){
  const cache=await caches.open(name);
  for(const key of await cache.keys()){
   const f=files.get(key.url);
   if(f&&f.cache===name)mark(f)
  }
 }
 await notify('loading');
 const todo=[model,...files.values()].filter((f,i)=>(!i||!f.model)&&!complete.has(f.url));
 // Model is first, while small audio files fill the other lanes.
 let cursor=0,failed=false;
 async function lane(){
  while(!failed&&cursor<todo.length){
   const file=todo[cursor++];
   try{await obtain(file)}catch{failed=true}
  }
 }
 await Promise.all([lane(),lane(),lane(),lane()]);
 await notify(complete.size===files.size?'ready':'error')
}
function warm(){
 if(!warming)warming=prepare().catch(()=>notify('error')).finally(()=>{warming=null});
 else notify('loading');
 return warming
}
self.addEventListener('install',event=>{
 // Do not take over an existing app mid-session with an incompatible new index.
 event.waitUntil(Promise.all(startup.map(obtain)))
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys()){
   if(name.startsWith(prefix+'shell-')&&name!==shell)await caches.delete(name)
  }
  const assets=await caches.open(objects);
  for(const key of await assets.keys())if(!files.has(key.url))await assets.delete(key);
  await self.clients.claim()
 })())
});
self.addEventListener('message',event=>{
 if(!event.source?.url?.startsWith(root))return;
 if(event.data?.type==='UMRA_CACHE')event.waitUntil(warm());
 if(event.data?.type==='UMRA_APPLY'&&files.has(event.data.bundle)&&event.data.bundle.startsWith(root+'assets/journey.')){
  event.waitUntil((async()=>{
   const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
   if(!windows.some(c=>c.id!==event.source.id&&c.url.startsWith(root)))await self.skipWaiting()
  })())
 }
});

async function rangeReply(response,range){
 const match=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());
 // Unsupported multi-range requests may be answered with the whole resource.
 if(!match||(!match[1]&&!match[2]))return response;
 const bytes=await response.arrayBuffer(),length=bytes.byteLength;
 const from=match[1]?Number(match[1]):Math.max(length-Number(match[2]),0);
 const to=match[1]&&match[2]?Math.min(length-1,Number(match[2])):length-1;
 if(from>to||from>=length)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
 const headers=new Headers(response.headers);
 headers.set('Content-Range','bytes '+from+'-'+to+'/'+length);
 headers.set('Content-Length',String(to-from+1));headers.set('Accept-Ranges','bytes');
 return new Response(bytes.slice(from,to+1),{status:206,statusText:'Partial Content',headers})
}
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||!request.url.startsWith(root))return;
 let url=request.url;
 if(request.mode==='navigate'){
  const base=url.split(/[?#]/)[0];
  if(base===root||base===index||base===root+'%69ndex.html'){
   if(new URL(url).searchParams.has('v')){
    event.respondWith(fetch(request,{cache:'no-cache'}).then(response=>
     response.ok?response:obtain(files.get(index))).catch(()=>obtain(files.get(index))));
    return
   }
   url=index
  }
 }
 const f=files.get(url);if(!f)return;
 event.respondWith((async()=>{
  try{
   const response=await obtain(f);
   const range=request.headers.get('range');
   return range&&url.endsWith('.mp3')?await rangeReply(response,range):response
  }catch{return fetch(request)}
 })())
});

// Zero-payload Web Push. No names, coordinates, request text or links from the network.
self.addEventListener('push',event=>{
 const icon=[...files.keys()].find(url=>url.includes('/icon-192'));
 event.waitUntil(self.registration.showNotification('Участнику рядом нужна помощь',{
  body:'Откройте раздел «Помощь», чтобы посмотреть запросы поблизости.',
  tag:'umra-help',icon
 }))
});
self.addEventListener('notificationclick',event=>{
 if(event.notification.tag!=='umra-help')return;
 event.notification.close();
 event.waitUntil((async()=>{
  const target=new URL('#help',root).href;
  const windows=await self.clients.matchAll({type:'window'});
  const existing=windows.find(client=>client.url===target);
  if(existing)return existing.focus();
  return self.clients.openWindow(target)
 })())
});
