// What the app knows about ingredients: aisle, staples, weights, drawings, swaps.
// name|other names|aisle|flags|grams per cup|drawing|colour
// flags: s = staple you probably have, v = clears out as veg, m = as meat, c = as cheese or dairy, x = meat or fish
const AISLES = ['Fruit & veg','Meat & seafood','Bakery','Dairy & eggs','Herbs & spices','International','Pantry','Frozen','Bar & drinks','Everything else'];
const A = {f:0,m:1,b:2,d:3,h:4,i:5,p:6,z:7,k:8,o:9};
const PANTRY = `
beef mince|ground beef,mince,minced beef|m|mx||mince|#a8413a
pork mince|ground pork|m|mx||mince|#d98a80
chicken mince|ground chicken,turkey mince|m|mx||mince|#e8b7a0
lamb mince|ground lamb|m|mx||mince|#a23b3b
chicken thigh|chicken thighs,chicken|m|mx||chicken|#eeb48c
chicken breast|chicken breasts|m|mx||chicken|#f0c0a0
roast chicken|cooked chicken,leftover chicken,bbq chicken|m|mx|140|chicken|#c98645
beef steak|beef,steak,rump,sirloin,scotch fillet,beef strips|m|mx||steak|#a23a36
beef chuck|chuck steak,stewing beef,gravy beef,brisket,beef cheeks|m|mx||steak|#8f302e
lamb shoulder|lamb,lamb leg,leg of lamb,lamb shanks|m|mx||steak|#9c3a3c
pork shoulder|pork,pork belly,pork loin|m|mx||steak|#dc9488
bacon|pancetta,speck,prosciutto|m|mx|140|bacon|#c9504a
ham||m|mx|140|bacon|#e39a94
sausage|sausages,chorizo,snags|m|mx||sausage|#b4553c
salmon|salmon fillet,salmon fillets|m|mx||salmon|#f58a62
white fish|fish,barramundi,snapper,cod,flathead,ling|m|mx||salmon|#eadfd2
prawn|prawns,shrimp|m|mx||prawn|#f59a72
tuna|canned tuna,tinned tuna|p|mx||can|#4a86b8
anchovy|anchovies|p|x||can|#8b9aa8
tofu|firm tofu|f|v||block|#f3ead2
onion|brown onion,onions,yellow onion,white onion|f|sv|150|onion|#d99a4e
red onion|red onions,spanish onion|f|v|150|onion|#9a3f78
shallot|eschalot,eschalots,shallots,french shallot|f|v|140|onion|#c47a6a
spring onion|spring onions,scallion,scallions,green onion,green onions|f|v|60|spring|#5fa04a
leek|leeks|f|v|100|spring|#8abf5c
garlic|garlic clove,garlic cloves|f|s||garlic|#f1e6da
ginger|fresh ginger|f|||ginger|#d9b071
tomato|tomatoes,roma tomato,roma tomatoes|f|v|180|tomato|#e23d2e
cherry tomato|cherry tomatoes,grape tomatoes|f|v|150|cherry|#e8402f
capsicum|bell pepper,red capsicum,green capsicum,red pepper,capsicums|f|v|140|capsicum|#dc3227
chilli|chili,red chilli,fresh chilli,long red chilli,jalapeno,jalapenos,chillies|f|||chilli|#d92b20
carrot|carrots|f|v|125|carrot|#f0852a
celery|celery stalk,celery stalks|f|v|110|spring|#a4cc6a
potato|potatoes,baby potatoes,chat potatoes|f|v|150|potato|#dcb878
sweet potato|sweet potatoes,kumara|f|v|140|potato|#e0793a
pumpkin|butternut pumpkin,butternut squash,kent pumpkin|f|v|140|pumpkin|#ef8d22
zucchini|courgette,zucchinis|f|v|130|cucumber|#4f8a3a
eggplant|aubergine,eggplants|f|v|90|eggplant|#54305f
broccoli|broccolini|f|v|80|broccoli|#3f8a3c
cauliflower||f|v|110|broccoli|#efe4c4
mushroom|mushrooms,button mushrooms,swiss brown mushrooms|f|v|80|mushroom|#cfae8c
dried mushrooms|dried porcini,porcini,dried shiitake|p|||mushroom|#8a6440
spinach|baby spinach,silverbeet,english spinach|f|v|30|leaf|#3d8c43
rocket|arugula|f|v|25|leaf|#5a9a3c
kale||f|v|50|leaf|#386b3c
lettuce|cos lettuce,iceberg|f|v|50|leaf|#84bf58
cabbage|wombok,red cabbage|f|v|90|leaf|#a5cf86
bok choy|pak choy,asian greens,choy sum|f|v|70|leaf|#4f9c50
cucumber|cucumbers,lebanese cucumber|f|v|130|cucumber|#6aa84f
corn|corn kernels,corn cob,sweetcorn|f|v|150|corn|#f6c532
peas|frozen peas,pea|z|v|130|peas|#6fb54a
green beans|beans green,snow peas,sugar snap peas|f|v|110|peas|#5aa448
avocado|avocados,guacamole|f|v|150|avocado|#8fb84e
lemon|lemons|f|||lemon|#f7cf2f
lemon juice||f||240|lemon|#f7cf2f
lime|limes|f|||lemon|#8cc63f
lime juice||f||240|lemon|#8cc63f
orange|oranges|f|||lemon|#f58f23
orange juice||f||240|lemon|#f58f23
banana|bananas|f||225|banana|#f9d648
apple|apples|f||120|apple|#d23b34
berries|blueberries,strawberries,raspberries,mixed berries|f||150|berry|#4a5aa8
passionfruit|passion fruit,passionfruit pulp|f||240|passion|#6d3a63
pineapple|pineapple juice|f||165|block|#f6cf46
mango|mangoes|f||165|apple|#f8a92e
coriander|cilantro,fresh coriander,coriander leaves|f||20|herb|#4c9a3f
parsley|flat leaf parsley,fresh parsley|f||30|herb|#3f8c3a
basil|fresh basil,basil leaves|f||20|herb|#3c9140
mint|fresh mint,mint leaves,mint sprig|f||20|herb|#46a562
rosemary|fresh rosemary|f|||herb|#5f7f5a
thyme|fresh thyme|f|||herb|#6c8a58
bread|sourdough,crusty bread,baguette,ciabatta|b|||bread|#d69a56
tortilla|tortillas,wraps,flatbread,pita,naan|b|||round|#ecd2a0
burger bun|burger buns,rolls,buns|b|||bread|#d99848
breadcrumbs|panko,panko breadcrumbs|p||60|bowl|#e3bd7c
butter|unsalted butter,salted butter|d|s|240|butter|#f8dc6e
milk|full cream milk|d|s|250|bottle|#f7f5ee
buttermilk||d||250|bottle|#f5edd6
cream|thickened cream,heavy cream,pouring cream|d|c|250|bottle|#fbf3e0
sour cream|creme fraiche,cream cheese|d|c|250|tub|#fbf7ee
yoghurt|yogurt,greek yoghurt,greek yogurt,natural yoghurt|d|c|260|tub|#fbf9f2
egg|eggs|d|s||egg|#f0c79c
egg white|aquafaba|d|||egg|#f8efe0
cheddar|cheese,tasty cheese,grated cheese,cheddar cheese|d|c|110|cheese|#f7b733
parmesan|parmesan cheese,pecorino,parmigiano|d|c|90|cheese|#f3dc92
mozzarella|bocconcini|d|c|110|cheese|#f8f3e4
feta|fetta,goats cheese|d|c|140|block|#fbf8ee
ricotta|cottage cheese|d|c|250|tub|#fbf8f0
haloumi|halloumi|d|c||block|#f5edcf
salt|sea salt,salt flakes,cooking salt|h|s||bowl|#fbfaf6
black pepper|pepper,ground pepper|h|s||bowl|#4a4341
paprika|smoked paprika,sweet paprika|h|s||bowl|#c93d1d
cumin|ground cumin|h|s||bowl|#b07a36
ground coriander|coriander powder,coriander seeds|h|s||bowl|#c5a262
turmeric|ground turmeric|h|||bowl|#eaa616
cinnamon|ground cinnamon,cinnamon stick|h|s||bowl|#a45f30
chilli powder|cayenne,cayenne pepper|h|s||bowl|#c02a1a
chilli flakes|dried chilli,dried chillies,ancho,guajillo,pasilla,chipotle,red pepper flakes|h|s||bowl|#d2381c
oregano|dried oregano,mixed herbs,italian herbs,dried herbs|h|s||bowl|#74834a
dried thyme||h|s||bowl|#7f8a58
bay leaf|bay leaves|h|s||leaf|#7a8c4c
garlic powder|onion powder|h|s||bowl|#ecdba8
curry powder|garam masala|h|||bowl|#d9942a
nutmeg|allspice,ground cloves|h|||bowl|#94663c
sesame seeds|sesame|h||140|bowl|#eeddb4
vanilla|vanilla extract,vanilla essence|p|s||bottle|#6d4428
soy sauce|light soy sauce,soy,tamari,dark soy sauce|i|s|290|bottle|#3d211a
fish sauce||i||290|bottle|#a35a24
oyster sauce|hoisin,hoisin sauce|i||300|bottle|#442318
sesame oil||i||220|bottle|#c07c26
miso|white miso,miso paste|i||275|tub|#dba554
coconut milk|coconut cream|i||240|can|#6fb4a5
curry paste|red curry paste,green curry paste|i|||tub|#c33a22
tahini||i||240|tub|#d9bd8b
rice noodles|noodles,egg noodles,udon,ramen,hokkien noodles|i|||pasta|#f2e6c6
mirin|shaoxing wine,rice wine|i||240|bottle|#d9b56a
rice|jasmine rice,basmati rice,long grain rice,white rice,brown rice,arborio rice|p||200|bowl|#fbf8ec
cooked rice|leftover rice|o||170|bowl|#fbf8ec
pasta|bucatini,spaghetti,linguine,penne,fettuccine,pappardelle,rigatoni,macaroni|p|||pasta|#f1cb70
flour|plain flour,all-purpose flour,self raising flour,self-raising flour|p|s|150|bowl|#fbf6ea
cornflour|cornstarch|p|s|125|bowl|#fcfaf4
baking powder|baking soda,bicarb,bicarb soda,bicarbonate of soda|p|s||bowl|#fbfaf6
oats|rolled oats|p||90|bowl|#e2c797
sugar|white sugar,caster sugar,raw sugar|p|s|220|bowl|#fdfcf8
brown sugar||p|s|200|bowl|#b47a42
honey|golden syrup|p|s|350|bottle|#eda11f
maple syrup||p||320|bottle|#a9561f
olive oil|extra virgin olive oil|p|s|220|bottle|#b9ad2f
vegetable oil|oil,canola oil,neutral oil,peanut oil|p|s|220|bottle|#f0cf4e
vinegar|white wine vinegar,red wine vinegar,apple cider vinegar,rice vinegar,balsamic vinegar,balsamic|p|s|240|bottle|#8e3142
canned tomatoes|crushed tomatoes,tinned tomatoes,diced tomatoes,chopped tomatoes,passata,tomato passata|p||250|can|#d83a2a
tomato paste||p||260|can|#b8291f
black beans||p||180|beans|#3a2b34
kidney beans|red kidney beans,beans|p||180|beans|#8c2a2c
cannellini beans|white beans,butter beans|p||180|beans|#f0e2c2
chickpeas|chickpea,garbanzo beans|p||170|chickpeas|#e3b970
lentils|red lentils,brown lentils,green lentils|p||200|bowl|#ee8a48
stock|chicken stock,beef stock,vegetable stock,broth,stock cube|p||250|carton|#d8912f
white wine|dry white wine|k||240|bottle|#e6d68a
red wine|dry red wine|k||240|bottle|#6d1d35
worcestershire sauce|worcestershire|p|s||bottle|#4b2519
mustard|dijon mustard,dijon,wholegrain mustard|p|s|250|tub|#d9a21f
mayonnaise|mayo|p|s|230|tub|#faf0cc
tomato sauce|ketchup|p|s|270|bottle|#cf2c22
peanut butter|almond butter|p||260|tub|#c78a44
cashews|nuts,almonds,peanuts,walnuts,pine nuts,pistachios|p||140|nuts|#e2b778
sultanas|raisins,dates,dried fruit|p||160|nuts|#7a4a33
chocolate|dark chocolate,chocolate chips,choc chips|p||170|block|#4a2a20
cocoa|cocoa powder|p||100|bowl|#5d3423
capers|olives,kalamata olives|p||140|peas|#5f6b34
tequila|blanco tequila,mezcal|k|||bottle|#f1ead2
gin|dry gin,london dry gin|k|||bottle|#cfe6e8
vodka||k|||bottle|#e6eef2
rum|white rum,dark rum,spiced rum|k|||bottle|#b8692c
whisky|whiskey,bourbon,scotch,rye|k|||bottle|#b5651d
campari|aperol|k|||bottle|#d9241f
sweet vermouth|vermouth,dry vermouth|k|||bottle|#7c2a24
triple sec|cointreau,orange liqueur|k|||bottle|#ee9a35
coffee liqueur|kahlua,mr black|k|||bottle|#37211a
espresso|coffee|p|||cup|#3b2219
soda water|sparkling water,tonic,tonic water,ginger beer,ginger ale|k||250|bottle|#d7ecf2
prosecco|champagne,sparkling wine|k|||bottle|#e9d58c
sugar syrup|simple syrup,agave,agave syrup|k|||bottle|#f3e4bd
bitters|angostura bitters|k|||bottle|#6b2a1c
ice|ice cubes|z|s||ice|#d6eef5
pickled onions|pickles,gherkins,cornichons|p||140|can|#b84f86
za'atar|zaatar,dukkah,sumac|i|||bowl|#7d7a3c
marjoram|sage,dill,tarragon,chives,fresh oregano|f|||herb|#5e8f4a
curry leaves|makrut lime leaves,kaffir lime leaves,pandan leaf|f|||leaf|#3f7a35
fenugreek seeds|fenugreek,mustard seeds,fennel seeds,caraway seeds,cardamom,star anise,cloves|h|||bowl|#c09a45
lemongrass|lemongrass stalk|f|||spring|#c5cf7a
stir fry sauce|charlie sauce,teriyaki sauce,sweet chilli sauce,sriracha,gochujang,harissa,sambal|i||290|bottle|#7a2f1c
coconut sugar|muscovado,palm sugar|p||200|bowl|#a86f3c
`.trim().split('\n').map(l=>{const [n,al,a,f,g,i,c]=l.split('|');
  return {n,al:al?al.split(','):[],aisle:A[a],staple:f.includes('s'),veg:f.includes('v'),meat:f.includes('m'),dairy:f.includes('c'),flesh:f.includes('x'),g:+g||0,icon:i,c}});

// Swaps. Each: name | amount | what changes.
// Amount "1" keeps the same amount, "0.5" halves it, "clove=0.25 tsp" converts that unit.
// A plain "each=..." applies to things counted without a unit. "-" is what leaving it out does.
const SWAPS = {
'beef mince':['pork mince|1|Lighter and a little sweeter.','lentils|0.5|Dried weight. Vegetarian. Add 1½ times their volume in extra liquid and simmer until soft.','mushroom|1|Chop finely and brown hard. Vegetarian, softer and less rich.','-|Becomes a vegetable dish. Double the beans or vegetables to fill it out.'],
'chicken thigh':['chicken breast|1|Leaner and dries out faster, so check it 5 to 10 minutes early.','tofu|1|Press it dry first. Vegetarian and milder.','chickpeas|0.8|Vegetarian. Only needs heating through.','-|You lose the main protein. Add more vegetables or a tin of beans.'],
'chicken breast':['chicken thigh|1|Juicier. Needs about 5 minutes longer.','tofu|1|Press it dry first. Vegetarian and milder.','-|You lose the main protein. Add beans or an egg.'],
'lamb shoulder':['beef chuck|1|Less gamey. Cooking time is about the same.','pork shoulder|1|Milder and slightly sweeter.','-|This is the main ingredient, so choose a different recipe.'],
'beef chuck':['lamb shoulder|1|Richer and more gamey.','mushroom|1|Vegetarian. Cook for 1 hour instead of several.','-|This is the main ingredient, so choose a different recipe.'],
'salmon':['white fish|1|Milder and leaner. Usually cooks a little faster.','tofu|1|Vegetarian. Press dry and brown it well.','-|Serve the rest as a side, or top with an egg.'],
'prawn':['white fish|1|Cut into chunks. Softer, less sweet.','chicken breast|1|Slice thinly and cook right through.','-|A plainer dish. Add extra vegetables or beans.'],
'bacon':['ham|1|Less smoky and less fat, so add a little oil.','mushroom|1|Vegetarian. Add a pinch of smoked paprika.','-|Less salty and smoky. Season a little more.'],
'tofu':['haloumi|1|Saltier and chewier.','chicken breast|1|No longer vegetarian. Cook right through.','-|Less filling. Add an egg or some nuts.'],
'onion':['shallot|each=4 each;1|Sweeter and finer.','leek|1|Milder and softer.','red onion|1|A little sweeter, with some colour.','garlic powder|each=1 tsp;cup=1 tsp|Use onion powder if you have it. Gives flavour but no body.','-|Less sweetness and depth. The dish still works.'],
'red onion':['onion|1|Sharper when raw. Soak slices in cold water for 5 minutes.','shallot|1|Finer and sweeter.','-|Less bite and colour.'],
'shallot':['onion|0.5|Stronger, so use half.','red onion|0.5|Sharper, with more colour.','-|Slightly flatter flavour.'],
'spring onion':['red onion|0.25|Slice very thinly. Sharper.','leek|0.5|Cook it rather than using it raw.','-|Loses a little freshness and crunch.'],
'garlic':['garlic powder|clove=0.25 tsp;each=0.25 tsp;tsp=0.25 tsp;tbsp=0.75 tsp|Milder. Add it with the other spices so it does not burn.','shallot|clove=0.5 each;each=0.5 each|Sweeter and gentler.','-|Noticeably flatter. Add extra lemon, herbs or spice.'],
'ginger':['ground coriander|tbsp=1 tsp;tsp=0.25 tsp|Not the same, but keeps it fragrant. Ground ginger is closer if you have it, at a quarter of the amount.','-|Less warmth and zing.'],
'tomato':['cherry tomato|each=0.75 cup;1|Sweeter. Halve them.','canned tomatoes|each=0.5 cup;1|Best in cooked dishes. Wetter, so simmer a bit longer.','capsicum|1|Sweet and crunchy, less juicy.','-|Less juice and acidity. Add a squeeze of lemon.'],
'cherry tomato':['tomato|1|Chop into chunks. Less sweet.','canned tomatoes|1|For cooked dishes. Makes it saucier.','-|Less sweet and juicy. Add a splash of stock or lemon.'],
'canned tomatoes':['tomato|1|Chop ripe ones. Fresher and lighter, simmer 10 minutes longer.','tomato paste|0.25|Mix with three times as much water. Darker and more intense.','-|It will not have a sauce. Use stock and expect a lighter dish.'],
'tomato paste':['tomato sauce|1|Sweeter. Skip any added sugar.','canned tomatoes|3|Looser. Simmer longer to thicken.','-|Less depth and colour.'],
'capsicum':['zucchini|1|Milder and softer.','carrot|0.75|Sweeter and firmer. Slice thinly.','-|Less sweetness and crunch.'],
'chilli':['chilli flakes|each=0.5 tsp;tbsp=1 tsp;tsp=0.25 tsp|Drier heat. Add early in the cooking.','capsicum|0.5|No heat, so good for kids.','-|No heat. Everything else stays the same.'],
'carrot':['sweet potato|1|Softer and sweeter.','pumpkin|each=0.75 cup;1|Softer. Cooks faster.','-|Slightly less sweet.'],
'celery':['carrot|1|Sweeter.','leek|1|Softer, more onion flavour.','-|Slightly less savoury. Few people will notice.'],
'potato':['sweet potato|1|Sweeter and quicker to soften.','pumpkin|1|Softer and sweeter.','-|Less filling. Serve with bread or rice.'],
'pumpkin':['sweet potato|1|Very close. Slightly denser.','carrot|1|Firmer. Roast 10 minutes longer.','-|You lose the main vegetable. Double the chickpeas or greens.'],
'zucchini':['eggplant|1|Softer, soaks up more oil.','capsicum|1|Sweeter.','-|A little less bulk.'],
'broccoli':['cauliflower|1|Milder and nuttier.','green beans|1|Crunchier. Cooks a bit faster.','bok choy|1|Softer. Cooks in 2 minutes.','-|Less green on the plate. Nothing else changes.'],
'mushroom':['zucchini|1|Milder and wetter.','eggplant|1|Meaty, needs more oil.','-|Less savoury. Add a splash of soy.'],
'dried mushrooms':['mushroom|10|Fresh, browned well. Milder. Use extra stock in place of the soaking liquid.','-|Less earthy. Use extra stock in place of the soaking liquid.'],
'spinach':['kale|1|Tougher. Cook 3 minutes longer.','bok choy|1|Crunchier stems.','peas|0.5|Sweeter. Good for kids.','-|Less green. Nothing else changes.'],
'rocket':['spinach|1|Milder, less peppery.','lettuce|1|Crunchy and mild.','-|No fresh bite. Add extra herbs.'],
'bok choy':['spinach|1|Wilts much faster.','broccoli|1|Crunchier. Cook 2 minutes longer.','-|Less green. Nothing else changes.'],
'corn':['peas|1|Less sweet.','capsicum|1|Crunchy and sweet.','-|Less sweetness and texture.'],
'peas':['corn|1|Sweeter.','green beans|1|Chop small. Crunchier.','-|Slightly less sweet.'],
'avocado':['sour cream|0.5|Cooler and tangier.','yoghurt|0.5|Lighter and tangier.','-|Less creamy.'],
'lemon':['lime|1.5|Sharper and more fragrant.','vinegar|each=1.5 tbsp|Sharper with no citrus smell.','-|Flatter. Add a splash of vinegar at the end.'],
'lemon juice':['lime juice|1|Slightly sharper.','vinegar|0.5|No citrus flavour.','-|Less lift. In cocktails the balance goes too sweet.'],
'lime':['lemon|0.75|A little less sharp.','vinegar|each=2 tsp|Rice vinegar is best.','-|Less fresh at the end.'],
'lime juice':['lemon juice|1|Softer and less floral.','-|Too sweet without it. Not recommended in a sour drink.'],
'banana':['apple|1|Use stewed or grated. Less sweet.','yoghurt|0.75|Tangier. Add a spoon of honey.','-|Less sweet and drier. Add a splash of milk.'],
'berries':['banana|1|Sweeter and softer.','apple|1|Crunchy. Good grated.','-|Less fruity and colourful.'],
'passionfruit':['mango|1|Sweeter. Add a squeeze of lime.','orange juice|1|Milder and more familiar.','-|You lose the main flavour.'],
'coriander':['parsley|1|Fresher and less citrusy. Good for coriander haters.','mint|0.5|Sweeter and cooling.','ground coriander|tbsp=0.5 tsp;cup=2 tsp;bunch=1 tbsp|Warm rather than fresh. Add during cooking.','-|Less fresh on top. The dish still works.'],
'parsley':['coriander|1|More citrusy.','oregano|tbsp=1 tsp;cup=2 tbsp;bunch=1.5 tbsp|Dried. Stir in during cooking.','-|Less fresh and colourful.'],
'basil':['oregano|tbsp=1 tsp;cup=2 tbsp;bunch=1.5 tbsp|Dried. Earthier, add during cooking.','parsley|1|Milder.','-|Less sweet and fragrant.'],
'mint':['basil|1|Warmer, a bit aniseed.','coriander|1|More citrusy.','-|Less cooling.'],
'rosemary':['thyme|1|Softer flavour.','oregano|sprig=0.5 tsp;tbsp=1 tsp;tsp=0.25 tsp|Dried. More Italian.','-|Less fragrant.'],
'thyme':['rosemary|0.5|Stronger, so use half.','oregano|sprig=0.25 tsp;tbsp=1 tsp;tsp=0.25 tsp|Dried. More Italian.','-|Slightly less fragrant.'],
'butter':['olive oil|0.75|Dairy free. Less rich, not ideal for creaming with sugar.','vegetable oil|0.75|Neutral. Fine for frying and pancakes.','-|Food may stick and will taste less rich.'],
'milk':['yoghurt|0.75|Thin with a little water. Slightly tangy.','coconut milk|1|Dairy free, with a light coconut taste.','-|Use water. Less rich.'],
'cream':['sour cream|1|Tangier. Stir in off the heat.','coconut milk|1|Dairy free, light coconut taste.','yoghurt|1|Lighter. Stir in off the heat so it does not split.','-|Thinner and less rich.'],
'sour cream':['yoghurt|1|Lighter and tangier.','cream|1|Richer. Add a squeeze of lemon.','-|Less cooling. Kids may find it spicier.'],
'yoghurt':['sour cream|1|Richer.','coconut milk|0.75|Dairy free, runnier.','-|Less cooling and creamy.'],
'egg':['banana|each=0.25 cup|For baking only. Mash it. Adds sweetness.','yoghurt|each=0.25 cup|For baking only. Moist and slightly denser.','tofu|each=60 g|For scrambles and fried rice. Crumble it.','-|In baking it will be crumbly. In a frittata you need the eggs.'],
'egg white':['yoghurt|each=1 tbsp|Shake well. Creamy instead of foamy.','-|No foam on top. The flavour is the same.'],
'cheddar':['mozzarella|1|Milder and stretchier.','parmesan|0.5|Saltier and sharper.','feta|0.75|Tangy. It will not melt.','-|Less rich and savoury.'],
'parmesan':['cheddar|1|Milder and meltier.','feta|0.75|Tangier, will not melt.','-|Less savoury. Add a pinch more salt.'],
'feta':['ricotta|1|Milder and creamier. Add salt.','haloumi|1|Fry it first. Chewier.','-|Less salty and tangy.'],
'paprika':['cumin|0.5|Earthier and less sweet.','chilli powder|0.25|Hotter, so go gently.','-|Less smoky and red.'],
'cumin':['ground coriander|1|Lighter and more citrusy.','curry powder|0.75|Changes the direction, still good.','-|Less earthy.'],
'curry powder':['cumin|0.5|Simpler. Add turmeric if you have it.','curry paste|1|Fresher and usually hotter.','-|You lose the main spice.'],
'turmeric':['curry powder|1|More flavour, less yellow.','-|Less colour. The flavour hardly changes.'],
'soy sauce':['fish sauce|0.5|Saltier and funkier.','miso|0.75|Whisk with a splash of water.','worcestershire sauce|0.75|Sweeter and tangier.','-|Less savoury. Add salt.'],
'fish sauce':['soy sauce|1|Less funky. Suits vegetarians.','-|Less depth. Add a pinch of salt.'],
'miso':['soy sauce|0.75|Thinner and saltier.','tahini|1|Nutty, not salty. Add soy or salt.','-|Less savoury.'],
'sesame oil':['tahini|1|Thicker, still nutty.','olive oil|1|Not nutty.','-|Less toasty.'],
'coconut milk':['cream|0.75|Richer, no coconut.','yoghurt|0.75|Stir in off the heat. Tangier.','-|Use stock. Lighter and less creamy.'],
'tahini':['peanut butter|1|Sweeter. Check for nut allergies.','yoghurt|1.5|Lighter. No sesame.','-|Use olive oil and lemon instead.'],
'rice noodles':['pasta|1|Heavier. Works fine in a pinch.','rice|0.75|Uncooked weight. Turns it into a rice bowl.','-|Serve as a stir fry on its own.'],
'pasta':['rice noodles|1|Gluten free if labelled. Lighter.','rice|0.75|Uncooked weight. Cook separately.','zucchini|1.5|Ribbons. Very light.','-|Serve the sauce with bread.'],
'rice':['pasta|1|Cook separately.','lentils|1|More protein, earthier.','-|Serve with bread instead.'],
'cooked rice':['rice noodles|0.75|Cooked weight. Turns it into fried noodles.','cauliflower|1|Blitz to grains. Very light.','-|Becomes a stir fry.'],
'black beans':['kidney beans|1|Firmer and slightly sweeter.','chickpeas|1|Nuttier, holds its shape.','lentils|0.5|Use cooked lentils or allow more liquid.','-|Less filling. Add extra vegetables.'],
'kidney beans':['black beans|1|Softer and earthier.','chickpeas|1|Nuttier.','-|Less filling.'],
'chickpeas':['cannellini beans|1|Creamier. They will not crisp as well.','lentils|0.6|Use cooked lentils. Softer.','-|Less protein. Add nuts or cheese.'],
'lentils':['chickpeas|1.5|Cooked or canned. Chunkier, cut the liquid by half.','-|This is the main ingredient.'],
'stock':['white wine|0.25|Make up the rest with water. Tangier.','miso|cup=1 tbsp;ml=0.004 tbsp|Dissolve in the same amount of hot water.','-|Use water and add salt. Less savoury.'],
'red wine':['stock|1|Add a splash of vinegar. Less rich.','-|Use stock or water. Less depth.'],
'white wine':['stock|1|Add a squeeze of lemon.','-|Use water and lemon. Less depth.'],
'flour':['cornflour|0.5|For thickening only, not baking.','oats|1|Blend to a powder. Denser bakes.','-|For thickening, simmer longer. For baking you need it.'],
'oats':['flour|0.6|Smoother, less wholesome.','breadcrumbs|1|For toppings and binding.','-|Less texture.'],
'breadcrumbs':['oats|1|Slightly softer.','bread|cup=2 slices|Tear or blitz.','-|Less crunch.'],
'sugar':['honey|0.75|Browns faster. Cut other liquid slightly.','brown sugar|1|Slight caramel taste.','-|Less balanced. Taste and adjust.'],
'brown sugar':['sugar|1|Less caramel.','honey|0.75|Browns faster.','-|A little sharper.'],
'honey':['maple syrup|1|Thinner. Suits vegans.','sugar|1.25|Dissolve it well.','-|Less sweet. Sauces will not go as glossy.'],
'maple syrup':['honey|1|Stronger flavour.','-|Less sweet.'],
'olive oil':['vegetable oil|1|Neutral flavour.','butter|1.2|Richer. Burns sooner.','-|Use a non-stick pan and a splash of water.'],
'vegetable oil':['olive oil|1|More flavour.','butter|1.2|Richer. Burns sooner.','-|Use a non-stick pan.'],
'vinegar':['lemon juice|1|Fresher and a bit softer.','-|Less sharp.'],
'cashews':['sesame seeds|0.25|Nut free. Less crunch.','-|Less crunch. Good for nut allergies.'],
'capers':['feta|1|Salty and creamy.','-|Less salty. Season to taste.'],
'tequila':['vodka|1|Cleaner. No agave flavour.','gin|1|More herbal.','-|Alcohol free. Top up with soda water.'],
'gin':['vodka|1|No juniper. Cleaner.','tequila|1|Earthier.','-|Alcohol free. Top up with soda or tonic.'],
'vodka':['gin|1|More herbal.','rum|1|Sweeter and rounder.','-|Alcohol free. Top up with soda.'],
'triple sec':['orange juice|1|Less strong. Add a little extra syrup.','-|Sharper. Add half as much sugar syrup.'],
'campari':['sweet vermouth|1|Much less bitter.','-|A different drink. You lose the bitterness.'],
'sweet vermouth':['red wine|1|Add a small dash of sugar syrup.','-|Stronger and more bitter.'],
'coffee liqueur':['espresso|1|Add extra sugar syrup. Less strong.','-|Less sweet. Add sugar syrup.'],
'sugar syrup':['honey|0.75|Loosen with hot water first.','maple syrup|0.75|Adds a toffee note.','-|Sharper. Add a little at a time to taste.'],
'soda water':['prosecco|1|Stronger and more festive.','-|Shorter and stronger.'],
'espresso':['coffee liqueur|1|Stronger and sweeter. Drop the syrup.','-|This is the main flavour.'],
};
