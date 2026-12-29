// Sample recipes so there is something to try. Hide them under Backup and settings once yours are in.
const S=(o,ing)=>({sample:true,section:'food',chef:'',notes:[],tags:[],checks:[],diet:'meat',weight:'hearty',difficulty:'medium',...o,ingredients:parseIngredients(ing)});
const SAMPLES=[
S({id:'sample-chilli',title:'Smoky beef and black bean chilli',desc:'A big, mild pot that tastes even better tomorrow.',serves:6,prep:15,cook:90,kid:true,ahead:true,fave:true,tags:['Mexican style','Freezes well'],
 steps:['Cook the onion and capsicum in the oil over medium heat until soft, about 8 minutes. Add the garlic for the last minute.','Turn the heat to high. Add the beef and break it up until browned all over.','Stir in the paprika, cumin and tomato paste. Cook for 1 minute until it smells toasty.','Add the tomatoes, stock and beans. Bring to a simmer, cover and cook on low for 1 hour, stirring now and then.','Take the lid off and simmer for 15 minutes until thick. Season with salt.','Serve with sour cream, coriander and lime.'],
 notes:['Slow cooker: do the first three steps in a pan, then cook everything on low for 8 hours or high for 4 hours.','Freeze in portions for up to 3 months.','For more heat, put sliced chilli on the table so everyone chooses.'],
 art:{kind:'bowl',bg:'#f6b52e',food:'#a33a1f',dish:'#ffffff',fill:'stew',top:['cream','coriander*3','lime*2','beans*13','chilliring*4','corn*8']}},
`1 tbsp olive oil
1 brown onion, diced
1 red capsicum, diced
3 garlic cloves, crushed
800 g beef mince
1 tbsp smoked paprika
1 tbsp ground cumin
2 tbsp tomato paste
800 g canned tomatoes, crushed
1 1/2 cups beef stock
2 cans black beans, 400 g each, drained
1 tsp salt
# To serve
1/2 cup sour cream
1/2 cup coriander, leaves picked
2 limes, cut into wedges`),
S({id:'sample-traybake',title:'Lemon and rosemary chicken tray bake',desc:'One tray, crisp potatoes and sticky lemon edges.',serves:4,prep:15,cook:50,kid:true,tags:['One pan'],
 checks:[{q:'Is the oven temperature for fan forced or conventional?',k:'oven'}],
 steps:['Heat the oven to 200°C.','Toss the potatoes and onion with half the oil and some salt on a large tray. Roast for 20 minutes.','Mix the chicken with the remaining oil, garlic, lemon juice, honey and rosemary.','Sit the chicken and lemon slices on the potatoes. Roast for 30 minutes, until the chicken is golden and reaches 75°C in the thickest part.','Rest for 5 minutes, then spoon the tray juices over the top.'],
 notes:['Marinate the chicken overnight if you have time.','Cut the potatoes small so they crisp before the chicken is done.'],
 art:{kind:'tray',bg:'#7db7a4',dish:'#5b6470',top:['chicken*6','lemon*4','potato*10','rosemary*3','onion*4']}},
`8 chicken thighs, bone in
800 g baby potatoes, halved
1 red onion, cut into wedges
3 tbsp olive oil
4 garlic cloves, crushed
2 lemons, one juiced and one sliced
1 tbsp honey
3 sprigs rosemary
1 tsp salt`),
S({id:'sample-friedrice',title:'Clean out the fridge fried rice',desc:'Takes almost any vegetable or leftover meat you need to use up.',serves:4,prep:10,cook:10,difficulty:'quick',kid:true,fave:true,flex:['veg','meat'],tags:['Use it up'],
 steps:['Beat the eggs. Scramble them in a hot pan with half the oil, then tip them onto a plate.','Heat the remaining oil on high. Fry the firm vegetables for 3 minutes. Cook any raw meat right through first.','Add the garlic, peas and any soft vegetables or cooked leftovers. Fry for 1 minute.','Add the cold rice and press it flat for a minute so it crisps, then toss until steaming hot.','Stir in the soy sauce, sesame oil and egg. Top with spring onion.'],
 notes:['Anything goes: broccoli, corn, mushrooms, cabbage, ham, roast chicken or tofu. Aim for about 2 cups in total.','Use rice that was cooled quickly and kept in the fridge for no more than a day.'],
 art:{kind:'pan',bg:'#ef7a4c',food:'#f0cf86',fill:'rice',top:['egg*2','pea*16','carrot*10','corn*8','springring*12','capsicum*5']}},
`4 cups cooked rice, cold
2 eggs
2 tbsp vegetable oil
1 carrot, diced small
1 capsicum, diced
2 garlic cloves, crushed
1 cup frozen peas
3 tbsp soy sauce
2 tsp sesame oil
3 spring onions, sliced`),
S({id:'sample-frittata',title:'Whatever’s left frittata',desc:'Eggs, cheese and two cups of odds and ends.',serves:4,prep:10,cook:20,difficulty:'quick',kid:true,diet:'veg',flex:['veg','meat','dairy'],weight:'light',tags:['Use it up','Lunchbox'],
 steps:['Heat the grill to high.','Soften the onion and any firm vegetables in the oil in an ovenproof pan. Add leaves last and let them wilt.','Whisk the eggs, milk and salt. Pour over the vegetables and scatter with the cheese.','Cook on low without stirring for 8 minutes, until the edges are set.','Grill for 3 to 4 minutes until puffed, golden and set in the middle.'],
 notes:['Good with roast pumpkin, zucchini, mushrooms, herbs, ham or the last of any cheese.','Eat cold the next day, or freeze slices for lunchboxes.'],
 art:{kind:'pan',bg:'#3c6fb0',food:'#f5c84c',fill:'set',top:['tomato*6','leaf*7','feta*9','onion*5','mushroom*4']}},
`8 eggs
1/3 cup milk
1 tbsp olive oil
1 brown onion, sliced
2 cups baby spinach
1 cup cherry tomatoes, halved
100 g feta, crumbled
1/2 tsp salt`),
S({id:'sample-ragu',title:'Slow cooker lamb ragu',desc:'Ten minutes in the morning, falling apart by dinner.',serves:6,prep:20,cook:480,difficulty:'special',kid:true,ahead:true,tags:['Italian style','Slow cooker'],
 steps:['Season the lamb and brown it well on all sides in the oil. Move it to the slow cooker.','Soften the onion, carrot and celery in the same pan. Add the garlic and tomato paste for 1 minute.','Pour in the wine and let it bubble for 2 minutes, scraping the pan. Tip it all over the lamb.','Add the tomatoes, stock and rosemary. Cook on low for 8 hours or high for 5 hours.','Lift out the lamb, shred it, and skim the fat from the sauce. Stir the meat back through.','Cook the pasta, then toss it with the ragu and parmesan.'],
 notes:['The ragu keeps for 3 days in the fridge and 3 months in the freezer.','Skip browning on a busy morning. It will taste a little less rich.'],
 art:{kind:'plate',bg:'#2f7f86',food:'#eebf62',dish:'#ffffff',fill:'pasta',top:['meat*10','basil*4','parmesan*8']}},
`1.5 kg lamb shoulder, boneless
1 tbsp olive oil
1 brown onion, diced
1 carrot, diced
1 celery stalk, diced
4 garlic cloves, crushed
2 tbsp tomato paste
1 cup red wine
800 g canned tomatoes, crushed
1 cup beef stock
2 sprigs rosemary
# To serve
500 g pappardelle
60 g parmesan, grated`),
S({id:'sample-pumpkin',title:'Roast pumpkin, chickpea and feta salad',desc:'Warm, crunchy and good enough for guests.',serves:4,prep:15,cook:30,kid:false,diet:'veg',weight:'light',tags:['Salad'],
 steps:['Heat the oven to 200°C fan forced.','Toss the pumpkin and chickpeas with the oil, cumin and salt. Roast for 30 minutes, turning once.','Whisk the tahini, lemon juice and honey with a splash of cold water until runny.','Pile the rocket onto a platter. Add the warm pumpkin and chickpeas, feta and cashews.','Drizzle with the dressing and serve.'],
 notes:['Conventional oven: use 220°C.','Roast the pumpkin a day ahead and serve it at room temperature.'],
 art:{kind:'bowl',bg:'#5b2a55',dish:'#f4d9b4',fill:'leaves',top:['pumpkin*7','chickpea*14','feta*12','nut*5']}},
`1 kg pumpkin, cut into wedges
1 can chickpeas, 400 g, drained
2 tbsp olive oil
2 tsp ground cumin
1/2 tsp salt
120 g rocket
150 g feta, crumbled
1/2 cup cashews, roasted
# Tahini dressing
1/4 cup tahini
2 tbsp lemon juice
1 tsp honey`),
S({id:'sample-prawn',title:'Prawn linguine with tomato and basil',desc:'Done in the time it takes to boil the pasta.',serves:4,prep:10,cook:15,difficulty:'quick',kid:false,weight:'light',tags:['Italian style','Seafood'],
 steps:['Cook the linguine in salted boiling water until just firm. Save a cup of the water.','Sear the prawns in half the oil for 1 minute each side. Move them to a plate.','Add the remaining oil, garlic and chilli to the pan for 30 seconds. Add the tomatoes and wine and cook until they burst.','Toss in the pasta, prawns and butter with a splash of pasta water until glossy.','Finish with basil and lemon.'],
 notes:['Leave the chilli out and serve it on the side for kids.'],
 art:{kind:'plate',bg:'#d8412f',food:'#efc368',dish:'#ffffff',fill:'pasta',top:['prawn*6','tomato*6','basil*4','chilliring*4']}},
`400 g linguine
600 g prawns, peeled
3 tbsp olive oil
4 garlic cloves, sliced
1 red chilli, sliced
400 g cherry tomatoes
1/2 cup white wine
30 g butter
1/2 cup basil leaves
1 lemon, to serve`),
S({id:'sample-dal',title:'Coconut red lentil dal',desc:'Pantry staples, one pot, very forgiving.',serves:4,prep:10,cook:25,difficulty:'quick',kid:true,diet:'veg',flex:['veg'],tags:['Indian style','One pan','Freezes well'],
 steps:['Soften the onion in the oil for 5 minutes. Add the garlic, ginger, curry powder and turmeric for 1 minute.','Add the lentils, coconut milk and stock. Simmer for 20 minutes, stirring often, until soft.','Stir in the spinach until wilted. Add salt and lime juice to taste.','Serve with yoghurt, coriander and rice or bread.'],
 notes:['Stir in any soft vegetables that need using: pumpkin, cauliflower, tomatoes or peas.','It thickens as it cools. Loosen with water.'],
 art:{kind:'bowl',bg:'#8db84f',food:'#eba02f',dish:'#ffffff',fill:'soup',top:['cream','coriander*4','chilliring*5','leaf*3','lime*1']}},
`1 tbsp vegetable oil
1 brown onion, diced
3 garlic cloves, crushed
1 tbsp ginger, grated
1 tbsp curry powder
1 tsp ground turmeric
300 g red lentils, rinsed
400 ml coconut milk
2 cups vegetable stock
3 cups baby spinach
1 lime, juiced
# To serve
1/2 cup yoghurt
1/4 cup coriander`),
S({id:'sample-pancakes',title:'Banana oat pancakes',desc:'The best use for bananas nobody will eat.',serves:4,prep:10,cook:15,difficulty:'quick',kid:true,fave:true,diet:'veg',weight:'light',tags:['Breakfast'],
 steps:['Mash the bananas. Whisk in the eggs and milk.','Stir in the flour, oats, baking powder and cinnamon until just mixed. Rest for 5 minutes.','Melt a little butter in a pan over medium-low heat. Add small ladles of batter.','Flip when bubbles pop on top, about 2 minutes. Cook the other side for 1 minute.','Serve with berries and maple syrup.'],
 notes:['The spottier the bananas, the sweeter the pancakes.','Freeze between sheets of baking paper and toast from frozen.'],
 art:{kind:'stack',bg:'#f7a8b0',dish:'#ffffff',top:['banana*4','blueberry*9','butter']}},
`3 ripe bananas
2 eggs
1 cup milk
1 cup self raising flour
1/2 cup rolled oats
1 tsp baking powder
1/2 tsp ground cinnamon
20 g butter
# To serve
1 cup blueberries
1/4 cup maple syrup`),
S({id:'sample-salmon',title:'Miso salmon with greens',desc:'Sticky, savoury and on the table in 20 minutes.',serves:2,prep:5,cook:15,difficulty:'quick',kid:true,weight:'light',tags:['Japanese style','Seafood'],
 steps:['Heat the grill to high and line a tray.','Mix the miso, honey and half the soy sauce. Brush it over the salmon.','Grill for 8 to 10 minutes, until browned at the edges and just cooked through.','Stir fry the broccoli and ginger in the sesame oil for 4 minutes. Add the remaining soy sauce.','Serve over hot rice with sesame seeds and spring onion.'],
 notes:['The glaze also works on chicken thighs or eggplant.'],
 art:{kind:'bowl',bg:'#e2566f',food:'#fbf6e4',dish:'#2f3e4e',fill:'rice',top:['salmon*1','broccoli*6','springring*9','seeds*24','lime*1']}},
`2 salmon fillets
1 tbsp miso
1 tbsp honey
2 tbsp soy sauce
300 g broccoli, cut into florets
2 tsp ginger, grated
2 tsp sesame oil
2 cups cooked rice
1 tsp sesame seeds
1 spring onion, sliced`),
S({id:'sample-margarita',section:'cocktail',title:'Classic margarita',desc:'Sharp, salty and cold.',serves:1,prep:5,cook:0,difficulty:'quick',style:'short',diet:'veg',tags:['Tequila'],
 steps:['Run a lime wedge around the rim of the glass and dip it in salt.','Shake the tequila, triple sec, lime juice and syrup hard with ice for 15 seconds.','Strain into the glass and add the lime.'],notes:['For a jug, mix everything except ice up to a day ahead and keep it cold.'],
 art:{kind:'coupe',bg:'#1f6f63',food:'#d6e07a',top:['lime','salt']}},
`60 ml tequila
30 ml triple sec
30 ml lime juice
10 ml sugar syrup
1 pinch salt, for the rim
1 lime wedge, to garnish`),
S({id:'sample-espresso',section:'cocktail',title:'Espresso martini',desc:'Dessert and coffee in one glass.',serves:1,prep:5,cook:0,difficulty:'quick',style:'short',diet:'veg',tags:['Vodka'],
 steps:['Make the espresso and let it cool for a minute.','Shake everything very hard with plenty of ice for 20 seconds, which makes the foam.','Strain into a cold glass and top with three coffee beans.'],notes:['Fresh espresso gives the best foam.'],
 art:{kind:'martini',bg:'#c9864a',food:'#3a1d14',top:['foam','coffeebeans']}},
`45 ml vodka
30 ml coffee liqueur
30 ml espresso, freshly made
10 ml sugar syrup`),
S({id:'sample-negroni',section:'cocktail',title:'Negroni',desc:'Equal parts, no shaking, always bitter.',serves:1,prep:3,cook:0,difficulty:'quick',style:'short',diet:'veg',tags:['Gin'],
 steps:['Stir the gin, Campari and vermouth with ice for 20 seconds.','Strain over one large ice cube.','Twist the orange peel over the top and drop it in.'],notes:[],art:{kind:'rocks',bg:'#e7a23a',food:'#c8281e',top:['orange']}},
`30 ml gin
30 ml campari
30 ml sweet vermouth
1 orange, peel only`),
S({id:'sample-collins',section:'cocktail',title:'Tom Collins',desc:'Tall, lemony and made for hot afternoons.',serves:1,prep:5,cook:0,difficulty:'quick',style:'long',diet:'veg',tags:['Gin'],
 steps:['Fill a tall glass with ice.','Add the gin, lemon juice and syrup and stir.','Top with soda water and garnish with lemon and mint.'],notes:[],art:{kind:'highball',bg:'#3c6fb0',food:'#eef2c4',top:['lemon','mint']}},
`45 ml gin
30 ml lemon juice
15 ml sugar syrup
120 ml soda water
1 sprig mint, to garnish`),
S({id:'sample-cooler',section:'cocktail',title:'Passionfruit and lime cooler',desc:'No alcohol, so everyone gets a fancy glass.',serves:1,prep:5,cook:0,difficulty:'quick',style:'long',kid:true,zero:true,fave:true,diet:'veg',tags:['No alcohol'],
 steps:['Stir the passionfruit, lime juice and syrup in the bottom of a tall glass.','Fill with ice and top with soda water.','Garnish with mint.'],notes:['Works with mango or crushed pineapple too.'],art:{kind:'highball',bg:'#c2476a',food:'#f6b73c',top:['passion','pulp','mint','lime']}},
`2 passionfruit
20 ml lime juice
15 ml sugar syrup
180 ml soda water
1 sprig mint, to garnish`),
];
