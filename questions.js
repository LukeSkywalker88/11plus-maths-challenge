const topics=['Arithmetic','Fractions','Decimals','Percentages','Ratio & Proportion','Algebra','Number Properties','Geometry & Angles','Measurement & Time','Statistics','Word Problems','Reasoning'];
const counts=[5,4,3,3,3,3,3,4,3,2,4,3];
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const gcd=(a,b)=>b?gcd(b,a%b):a;
function parseAnswer(raw,unit){let x=raw.trim().replace(/−/g,'-').replace(/,/g,'');if(unit==='£')x=x.replace(/^£\s*/,'');else if(unit)x=x.replace(new RegExp('\\s*'+unit.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')+'$','i'),'');let m=x.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);if(m)return +m[1]+Math.sign(+m[1]||1)*m[2]/m[3];m=x.match(/^(-?\d+)\s*\/\s*(\d+)$/);if(m)return m[1]/m[2];return /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(x)?Number(x):NaN;}

const blueprint=[
[0,0,'multiply'],[0,0,'divide'],[0,1,'order'],[0,1,'negative'],[0,2,'remainder'],
[1,0,'fractionOf'],[1,1,'fractionAdd'],[1,2,'fractionSubtract'],[1,2,'fractionReverse'],
[2,0,'decimalAdd'],[2,1,'decimalMultiply'],[2,2,'decimalDivide'],
[3,0,'percent'],[3,1,'increase'],[3,2,'reversePercent'],
[4,0,'ratioShare'],[4,1,'unitPrice'],[4,2,'ratioChange'],
[5,1,'equation'],[5,1,'substitute'],[5,2,'bothSides'],
[6,1,'hcf'],[6,1,'lcm'],[6,2,'sequence'],
[7,1,'triangleArea'],[7,1,'cuboid'],[7,2,'composite'],[7,2,'angles'],
[8,0,'convert'],[8,1,'elapsed'],[8,2,'speed'],
[9,1,'mean'],[9,2,'chart'],
[10,0,'change'],[10,1,'multiCost'],[10,2,'capacity'],[10,2,'profit'],
[11,1,'probability'],[11,2,'reverse'],[11,2,'logic']
];
function fixedQuestion(t,level,id){
let a=r(4,15),b=r(3,9),c=r(2,7),d=r(2,6),n=r(24,98),q,ans,h,s,unit='',visual='';
const p=(Q,A,H,S,U='')=>{q=Q;ans=A;h=H;s=S;unit=U};
const svg=(body)=>'<svg role="img" aria-label="Question diagram, not to scale" viewBox="0 0 320 200" style="width:100%;max-width:420px"><g font-size="14" fill="#172554">'+body+'</g></svg><small>Diagram not to scale</small>';
const shape='fill="#c7d2fe" stroke="#4338ca" stroke-width="2"';
const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'">'+v+'</text>';
switch(id){
case 'multiply':p('Calculate '+(n*3)+' × '+(a+10),n*3*(a+10),'Use partitioning.',n*3+' × '+(a+10));break;
case 'divide':p('Calculate '+(n*a*3)+' ÷ '+(a*3),n,'Use long division.',n*a*3+' ÷ '+a*3);break;
case 'order':p('Calculate '+n+' − ('+a+' + '+b+') × '+c,n-(a+b)*c,'Brackets, then multiplication.',n+' − '+(a+b)*c);break;
case 'negative':p('The temperature is −'+a+'°C. It rises by '+b+'°C and falls by '+c+'°C. Find the final temperature.',-a+b-c,'Use a number line.','−'+a+' + '+b+' − '+c,'°C');break;
case 'remainder':p('A coach seats '+(a+20)+' pupils. How many coaches are needed for '+((a+20)*b+c)+' pupils?',b+1,'Round up to carry everyone.','There are '+b+' full coaches and '+c+' pupils left.');break;
case 'fractionOf':p('Find '+(b-1)+'/'+b+' of '+a*b*3,a*3*(b-1),'Divide then multiply.',a*b*3+' ÷ '+b+' × '+(b-1));break;
case 'fractionAdd':p('Calculate 2/'+a+' + 1/'+b,2/a+1/b,'Find a common denominator.','('+2*b+' + '+a+')/'+(a*b));break;
case 'fractionSubtract':p('Calculate 1 1/'+a+' − 2/'+b,1+1/a-2/b,'Convert the mixed number.','('+(a+1)*b+' − '+2*a+')/'+a*b);break;
case 'fractionReverse':p('A tank is 5/6 full. After '+a*3+' litres are removed, it is 1/2 full. Find capacity.',a*9,'The difference is one third.','Multiply '+a*3+' by 3.','litres');break;
case 'decimalAdd':p('Calculate '+(n/10).toFixed(1)+' − '+(a/100).toFixed(2),(n*10-a)/100,'Align decimal points.','Subtract '+a+' hundredths from '+n*10+' hundredths.');break;
case 'decimalMultiply':p('Calculate '+(n/10).toFixed(1)+' × '+(b/10).toFixed(1),n*b/100,'Multiply integers, then divide by 100.',n+' × '+b+' ÷ 100');break;
case 'decimalDivide':p('Calculate '+(a*b*c/100).toFixed(2)+' ÷ '+(b/10).toFixed(1),a*c/10,'Multiply both by 10.','Divide '+a*b*c+' by '+b+' then by 10.');break;
case 'percent':p('Find 35% of '+a*20,a*7,'Find 10% and 5%.',a*20+' × 35 ÷ 100');break;
case 'increase':p('Increase £'+a*20+' by 15%.',a*23,'Multiply by 1.15.',a*20+' × 1.15','£');break;
case 'reversePercent':p('After a 25% discount, a jacket costs £'+a*15+'. Find the original price.',a*20,'The sale price is 75%.',a*15+' ÷ 0.75','£');break;
case 'ratioShare':p('Share £'+(a+b)*c+' in the ratio '+a+':'+b+'. Find the value of the smaller share (either share if equal).',Math.min(a,b)*c,'Find one part.','One part = '+c+'; multiply by the smaller ratio.','£');break;
case 'unitPrice':p(b+' notebooks cost £'+b*c+'. How much do '+a+' cost?',a*c,'Find the cost of one.',b*c+' ÷ '+b+' × '+a,'£');break;
case 'ratioChange':p('Red and blue counters are in ratio 2:3. There are '+5*a+' counters. Add '+a+' red counters. How many red counters are there now?',3*a,'Find original red count.','2 × '+a+' + '+a);break;
case 'equation':p('Solve '+a+'x − '+b+' = '+(a*c-b),c,'Add the constant then divide.','x = '+a*c+' ÷ '+a);break;
case 'substitute':p('If x = '+a+' and y = '+b+', find 2x² − 3y.',2*a*a-3*b,'Square x before multiplying.','2 × '+a*a+' − '+3*b);break;
case 'bothSides':p('Solve '+a+'x + '+b+' = '+(a-2)+'x + '+(b+2*c),c,'Collect x terms.','2x = '+2*c);break;
case 'hcf':p('Find the HCF of '+a*c+' and '+b*c,gcd(a*c,b*c),'List common factors.','Largest common factor = '+gcd(a*c,b*c));break;
case 'lcm':p('Find the LCM of '+a+' and '+b,a*b/gcd(a,b),'List multiples.','Product ÷ HCF');break;
case 'sequence':p('Find the next term: '+a+', '+(a+b)+', '+(a+2*b+c)+', '+(a+3*b+3*c),a+4*b+6*c,'Look at the differences.','Differences increase by '+c+' each time.');break;
case 'triangleArea':p('Find the area of the triangle.',a*b,'Half base × perpendicular height.',2*a+' × '+b+' ÷ 2','cm²');visual=svg('<path d="M30 155L120 25L280 155Z" '+shape+'/><path d="M120 25V155H132V143H120" fill="none" stroke="#172554" stroke-dasharray="4"/>'+label(140,180,2*a+' cm')+label(130,95,b+' cm'));break;
case 'cuboid':p('Find the volume of the cuboid.',a*b*c,'Length × width × height.',a+' × '+b+' × '+c,'cm³');visual=svg('<path d="M35 70H205V160H35Z M35 70L90 25H260L205 70 M205 160L260 115V25" '+shape+'/>'+label(105,182,a+' cm')+label(3,120,b+' cm')+label(235,150,c+' cm'));break;
case 'composite':p('Find the area of the L-shaped figure.',(a+b)*(c+d)-b*d,'Subtract the missing rectangle.','('+a+' + '+b+') × ('+c+' + '+d+') − '+b+' × '+d,'cm²');visual=svg('<path d="M45 35H270V95H160V165H45Z" '+shape+'/>'+label(125,25,(a+b)+' cm')+label(2,105,(c+d)+' cm')+label(80,185,a+' cm')+label(168,88,b+' cm')+label(166,140,d+' cm'));break;
case 'angles':{let x=a*4+20,y=b*5+15;p('Find angle x.',180-x-y,'Triangle angles total 180°.', '180 − '+x+' − '+y,'°');visual=svg('<path d="M30 165L120 25L285 165Z" '+shape+'/>'+label(60,150,x+'°')+label(220,150,y+'°')+label(120,62,'x'));break;}
case 'convert':p('Convert '+a+'.'+b+' litres to millilitres.',a*1000+b*100,'1 litre = 1000 ml.','Multiply by 1000.','ml');break;
case 'elapsed':{let m=35+b*5;p('A train leaves at 09:45 and arrives at 11:'+String(m%60).padStart(2,'0')+'. Find the journey time in minutes.',75+m%60,'Count to 10:00, then 11:00.','15 + 60 + '+m%60,'minutes');break;}
case 'speed':p('A cyclist travels '+a*b+' km in '+b*12+' minutes. Find average speed.',a*5,'Convert minutes to hours.','Distance ÷ time in hours.','km/h');break;
case 'mean':p('The mean of four numbers is '+(a+b)+'. Three numbers are '+a+', '+(a+b)+', '+(a+b+c)+'. Find the fourth.',a+2*b-c,'Find the total of all four.','4 × '+(a+b)+' − sum of known numbers.');break;
case 'chart':p('How many more books were read on Tuesday and Wednesday together than on Monday?',b+c,'Add the two bars and subtract Monday.','('+b+' + '+(a+c)+') − '+a);visual=svg([a,b,a+c].map((v,i)=>'<rect x="'+(40+i*90)+'" y="'+(150-v*5)+'" width="45" height="'+v*5+'" '+shape+'/>'+label(48+i*90,145-v*5,v)+label(40+i*90,175,['Mon','Tue','Wed'][i])).join(''));break;
case 'change':p('Buy '+a+' items costing £'+(b+.75).toFixed(2)+' each. Pay £'+(a*(b+1)+10)+'. Find change.',a*.25+10,'Multiply price by quantity.','Payment minus total cost.','£');break;
case 'multiCost':p('Buy '+a+' pens at '+b*10+'p each and '+c+' notebooks at £'+d+' each. Find total cost in pounds.',a*b/10+c*d,'Convert pence to pounds.','Pens plus notebooks.','£');break;
case 'capacity':p('A box holds '+a*b+' sweets. '+c+' full boxes are shared among '+b+' children. Each child gives away '+d+' sweets. How many remain per child?',a*c-d,'Find each share first.',a*b*c+' ÷ '+b+' − '+d);break;
case 'profit':p('A trader buys '+a+' toys for £'+b+' each and sells each for £'+(b+c)+'. What is total profit?',a*c,'Profit per toy × quantity.',c+' × '+a,'£');break;
case 'probability':p('A bag contains '+a+' red, '+b+' blue and '+c+' green counters. Find the probability of not choosing red.',(b+c)/(a+b+c),'Count blue and green.','('+b+' + '+c+')/'+(a+b+c));break;
case 'reverse':p('I triple a number, subtract '+b+', then double the result to get '+2*(3*a-b)+'. Find the number.',a,'Reverse the operations.','Divide by 2, add '+b+', divide by 3.');break;
case 'logic':p('Three consecutive whole numbers have sum '+3*a+'. Find the largest.',a+1,'The middle number is the mean.','Divide by 3 then add 1.');break;
}return {t,adv:level===2,level,id,q,ans,h,s,unit,visual};
}
function makeDaily(){return blueprint.map(x=>fixedQuestion(...x));}
function question(t,adv){let pool=blueprint.filter(x=>x[0]===t&& (x[1]===2)===adv);if(!pool.length)pool=blueprint.filter(x=>x[0]===t);return fixedQuestion(...pool[r(0,pool.length-1)]);}


const variants=[
[0,1,'round'],[0,2,'inverse'],[1,1,'multiplyFraction'],[1,2,'divideFraction'],[2,1,'roundDecimal'],[2,2,'missingDecimal'],[3,1,'decrease'],[3,2,'percentChange'],[4,1,'recipe'],[4,2,'ratioDifference'],[5,1,'expression'],[5,2,'equationFraction'],[6,1,'square'],[6,2,'divisibility'],[7,1,'rectangle'],[7,1,'reverseVolume'],[7,2,'trapezium'],[7,2,'surface'],[7,2,'straightAngle'],[7,2,'shaded'],[8,1,'mass'],[8,2,'distance'],[9,1,'range'],[9,2,'missingMean'],[10,1,'tickets'],[10,2,'discountCost'],[11,1,'odd'],[11,2,'handshakes']];
function variant(t,level,id){let a=r(4,15),b=r(3,9),c=r(2,7),q,ans,h,s,unit='',visual='';const p=(Q,A,H,S,U='')=>{q=Q;ans=A;h=H;s=S;unit=U};const svg=body=>'<svg role="img" aria-label="Diagram not to scale" viewBox="0 0 320 200" style="max-width:420px;width:100%"><g fill="#172554" font-size="14">'+body+'</g></svg><small>Diagram not to scale</small>';const l=(x,y,v)=>'<text x="'+x+'" y="'+y+'">'+v+'</text>';const sh='fill="#c7d2fe" stroke="#4338ca" stroke-width="2"';switch(id){
case 'round':{let n=a*1000+b*100+c*10+7;p('Round '+n+' to the nearest 100.',Math.round(n/100)*100,'Look at the tens digit.','Round to the nearest hundred.');break;}
case 'inverse':p('Find the missing number: ? × '+a+' − '+b+' = '+(a*c-b),c,'Add then divide.','('+ (a*c-b)+' + '+b+') ÷ '+a);break;
case 'multiplyFraction':p('Calculate 2/'+a+' × 3/'+b,6/(a*b),'Multiply numerators and denominators.','6/'+(a*b));break;
case 'divideFraction':p('Calculate 3/'+a+' ÷ 2/'+b,3*b/(2*a),'Multiply by the reciprocal.','3/'+a+' × '+b+'/2');break;
case 'roundDecimal':p('Round '+(a+b/10+c/100).toFixed(2)+' to one decimal place.',(a*10+b+(c>=5?1:0))/10,'Look at the hundredths digit.','Round the tenths digit.');break;
case 'missingDecimal':p('Find the missing number: ? × 0.'+b+' = '+(a*b/100).toFixed(2),a/10,'Divide by 0.'+b,'Multiply both values by 10 before dividing.');break;
case 'decrease':p('Reduce £'+a*40+' by 35%.',a*26,'65% remains.','Multiply by 0.65.','£');break;
case 'percentChange':p('A price rises from £'+a*10+' to £'+a*13+'. Find the percentage increase.',30,'Divide increase by original.','3 ÷ 10 × 100','%');break;
case 'recipe':p('A recipe for '+b+' people uses '+b*a*10+' g flour. How much for '+c+' people?',a*c*10,'Find one serving.','Divide by '+b+' then multiply by '+c,'g');break;
case 'ratioDifference':p('Two amounts are in ratio 3:5 and differ by £'+2*a+'. Find the larger amount.',5*a,'Two parts equal the difference.','One part = '+a+'; multiply by 5.','£');break;
case 'expression':p('If x = '+a+', evaluate 3(x + '+b+').',3*(a+b),'Brackets first.','3 × '+(a+b));break;
case 'equationFraction':p('Solve x/'+b+' + '+c+' = '+(a+c),a*b,'Subtract then multiply.','x/'+b+' = '+a);break;
case 'square':p('Find the square root of '+a*a+'.',a,'Find the number multiplied by itself.',a+' × '+a);break;
case 'divisibility':p('Find the smallest multiple of '+b+' greater than '+(a*b+c)+'.',(Math.floor((a*b+c)/b)+1)*b,'Find the next multiple.','Divide, round down, add one, multiply.');break;
case 'rectangle':p('Find the missing width of the rectangle.',b,'Area divided by length.',a*b+' ÷ '+a,'cm');visual=svg('<rect x="45" y="35" width="220" height="120" '+sh+'/>'+l(125,25,a+' cm')+l(110,100,a*b+' cm²')+l(275,100,'?'));break;
case 'reverseVolume':p('Find the missing height of the cuboid.',c,'Volume divided by base area.',a*b*c+' ÷ ('+a+' × '+b+')','cm');visual=svg('<path d="M35 70H205V160H35Z M35 70L90 25H260L205 70 M205 160L260 115V25" '+sh+'/>'+l(95,185,a+' cm')+l(235,150,b+' cm')+l(15,115,'?')+l(70,120,a*b*c+' cm³'));break;
case 'trapezium':p('Find the area of the trapezium.',(2*a+2*b)*c/2,'Average parallel sides × height.','('+2*a+' + '+2*b+') × '+c+' ÷ 2','cm²');visual=svg('<path d="M80 30H220L280 160H30Z" '+sh+'/><path d="M140 30V160" stroke="#172554" stroke-dasharray="5"/>'+l(125,20,2*a+' cm')+l(125,185,2*b+' cm')+l(150,95,c+' cm'));break;
case 'surface':p('Find the total surface area of a cuboid measuring '+a+' × '+b+' × '+c+' cm.',2*(a*b+a*c+b*c),'Add the three pairs of faces.','2 × ('+a*b+' + '+a*c+' + '+b*c+')','cm²');visual=svg('<path d="M35 70H205V160H35Z M35 70L90 25H260L205 70 M205 160L260 115V25" '+sh+'/>'+l(95,185,a+' cm')+l(235,150,b+' cm')+l(3,115,c+' cm'));break;
case 'straightAngle':p('Find angle x.',180-a*5-b*5,'Angles on a straight line total 180°.', '180 − '+a*5+' − '+b*5,'°');visual=svg('<path d="M20 160H300M160 160L85 35M160 160L235 35" fill="none" stroke="#4338ca" stroke-width="3"/>'+l(65,145,a*5+'°')+l(155,100,'x')+l(225,145,b*5+'°'));break;
case 'shaded':p('Find the shaded area.',(a+5)*(b+5)-a*b,'Subtract the inner rectangle.','Outer area minus inner area.','cm²');visual=svg('<rect x="35" y="25" width="250" height="150" '+sh+'/><rect x="85" y="65" width="150" height="70" fill="white" stroke="#4338ca"/>'+l(130,17,(a+5)+' cm')+l(287,100,(b+5)+' cm')+l(130,60,a+' cm')+l(130,105,b+' cm high'));break;
case 'mass':p('Convert '+a+'.'+b+' kg to grams.',a*1000+b*100,'Multiply by 1000.','1 kg = 1000 g.','g');break;
case 'distance':p('A car travels at '+a*10+' km/h for '+b*6+' minutes. Find the distance.',a*b,'Convert minutes to hours.','Speed × time in hours.','km');break;
case 'range':p('Find the range: '+a+', '+(a+b)+', '+(a+c)+', '+(a+b+c),b+c,'Largest minus smallest.','Subtract '+a+' from '+(a+b+c));break;
case 'missingMean':p('Five numbers have mean '+a+'. Four numbers are '+(a-1)+', '+a+', '+(a+1)+', '+(a+2)+'. Find the fifth.',a-2,'Total is five times the mean.','Subtract the four known numbers.');break;
case 'tickets':p('Adult tickets cost £'+a+' and child tickets £'+b+'. Find the cost for '+c+' adults and '+(c+1)+' children.',a*c+b*(c+1),'Calculate each group separately.','Add both totals.','£');break;
case 'discountCost':p('Buy '+b+' items priced £'+a*4+' each with a 25% discount. Find total cost.',a*3*b,'Pay 75% of total.','Multiply quantity by price and 0.75.','£');break;
case 'odd':p('Three consecutive odd numbers have middle number '+(2*a+1)+'. Find their sum.',3*(2*a+1),'The other two differ by 2.','Three times the middle number.');break;
case 'handshakes':p(a+' people each shake hands with every other person once. How many handshakes?',a*(a-1)/2,'Each pair is counted twice.','n × (n − 1) ÷ 2');break;
}return {t,level,adv:level===2,id,q,ans,h,s,unit,visual};}
function makeDaily(){const used=new Set();return blueprint.map(slot=>{const pool=[...blueprint,...variants].filter(x=>x[0]===slot[0]&&x[1]===slot[1]&&!used.has(x[2]));const pick=pool[r(0,pool.length-1)];used.add(pick[2]);return variants.includes(pick)?variant(...pick):fixedQuestion(...pick);});}
function question(t,adv){let pool=[...blueprint,...variants].filter(x=>x[0]===t&&(x[1]===2)===!!adv);if(!pool.length)pool=[...blueprint,...variants].filter(x=>x[0]===t);if(!pool.length)pool=blueprint;const pick=pool[r(0,pool.length-1)];return variants.includes(pick)?variant(...pick):fixedQuestion(...pick);}
