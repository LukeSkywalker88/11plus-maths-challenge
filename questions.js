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

const examVariants=[[0,0,'numberJump'],[2,1,'decimalProductExam'],[1,2,'reverseCake'],[3,2,'successiveDiscount'],[4,2,'removedRatio'],[5,2,'ticketEquation'],[6,2,'recursiveRule'],[7,2,'reverseRectangle'],[7,2,'clockAngle'],[7,2,'reflectionY'],[8,2,'rulerLength'],[9,2,'cumulativeMean'],[10,2,'ageSum'],[11,2,'passcode'],[11,2,'spinnerDice'],[11,1,'choosePair']];
function examQuestion(t,level,id){
let a=r(3,9),b=r(2,7),c=r(2,5),q,ans,h,s,unit='',visual='';
const p=(Q,A,H,S,U='')=>{q=Q;ans=A;h=H;s=S;unit=U};
const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+v+'</text>';
const svg=body=>'<svg viewBox="0 0 340 220" role="img" aria-label="Mathematical diagram" style="width:100%;max-width:440px"><g fill="#172554" font-size="13">'+body+'</g></svg>';
switch(id){
case 'numberJump':p('Find the starting number.',c-2*a,'Work backwards twice.',c+' − '+a+' − '+a);visual=svg('<path d="M55 120Q110 25 165 120M165 120Q220 25 275 120" fill="none" stroke="#4338ca" stroke-width="2"/>'+label(110,65,'+'+a)+label(220,65,'+'+a)+label(55,140,'?')+label(165,140,'□')+label(275,140,c));break;
case 'decimalProductExam':p('Calculate '+(a/10).toFixed(1)+' × '+(b+c/10).toFixed(1),a*(10*b+c)/100,'Multiply as whole numbers, then move the decimal point two places.',a+' × '+(10*b+c)+' ÷ 100');break;
case 'reverseCake':p('A baker gives away one third of a tray of cakes, then eats one quarter of what remains. Half of the rest are sold, leaving '+a+' cakes. How many cakes were there initially?',4*a,'Reverse each operation in order.',a+' × 2 × 4/3 × 3/2 = '+4*a);break;
case 'successiveDiscount':p('A tablet is reduced by 20%, then by another 10% of the reduced price. The final price is £'+72*a+'. Find its original price.',100*a,'The final price is 72% of the original.',72*a+' ÷ 0.72','£');break;
case 'removedRatio':p('A bag contains '+5*(a+b)+' counters in a red-to-green ratio of 3:2. Then '+5*b+' counters are removed in the same ratio. What fraction of the original red counters remains?',a/(a+b),'Calculate original and remaining red counters.',3*a+'/'+3*(a+b));break;
case 'ticketEquation':p('Child tickets cost £'+b+' and adult tickets cost £'+(b+c)+'. A group buys '+(a+b)+' tickets for £'+(b*(a+b)+c*a)+'. How many adult tickets were bought?',a,'Imagine every ticket was a child ticket.','Extra revenue £'+c*a+' ÷ £'+c);break;
case 'recursiveRule':{let v=a;let seq=[v];for(let i=1;i<6;i++){v=2*v-c;seq.push(v)}p('The first term of a sequence is '+a+'. Multiply the previous term by 2, then subtract '+c+'. Find the sixth term.',v,'Apply the rule five times.',seq.join(' → '));break;}
case 'reverseRectangle':p('A rectangle is '+c+' times as long as it is wide. Its perimeter is '+2*a*(c+1)+' cm. Find its area.',c*a*a,'Half the perimeter equals length plus width.','Width = '+a+'; length = '+c*a+'; area = '+a+' × '+c*a,'cm²');visual=svg('<rect x="45" y="65" width="250" height="85" fill="#ddd6fe" stroke="#4338ca" stroke-width="2"/>'+label(170,55,c+' × width')+label(20,110,'?')+label(170,175,'Perimeter = '+2*a*(c+1)+' cm'));break;
case 'clockAngle':{let hr=r(1,11),min=5*r(0,11),ha=30*hr+min/2,ma=6*min,d=Math.abs(ha-ma);if(d===0){min=0;ha=30*hr;ma=0;d=ha}p('Find the larger angle between the hands of this clock.',Math.max(d,360-d),'The hour hand moves 30° per hour and 0.5° per minute.','Hour hand '+ha+'°; minute hand '+ma+'°; larger angle = '+Math.max(d,360-d)+'°','°');const hand=(deg,len,w)=>'<path d="M170 110L'+(170+len*Math.sin(deg*Math.PI/180))+' '+(110-len*Math.cos(deg*Math.PI/180))+'" stroke="#312e81" stroke-width="'+w+'" stroke-linecap="round"/>';visual=svg('<circle cx="170" cy="110" r="95" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>'+Array.from({length:12},(_,i)=>label(170+78*Math.sin((i+1)*Math.PI/6),114-78*Math.cos((i+1)*Math.PI/6),i+1)).join('')+hand(ha,48,5)+hand(ma,69,3)+'<circle cx="170" cy="110" r="4"/>');break;}
case 'reflectionY':{let x=r(2,8),y=r(1,4),m=r(5,7);p('Point A is reflected across the horizontal dashed mirror line. Find the new y-coordinate.',2*m-y,'Count the same distance above the mirror line.','2 × '+m+' − '+y);visual=svg(Array.from({length:15},(_,i)=>'<path d="M50 '+(207-i*13)+'H232" stroke="#cbd5e1"/>'+label(37,211-i*13,i)).join('')+Array.from({length:11},(_,i)=>'<path d="M'+(50+i*18)+' 25V207" stroke="#cbd5e1"/>').join('')+'<path d="M50 '+(207-m*13)+'H232" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/><circle cx="'+(50+x*18)+'" cy="'+(207-y*13)+'" r="4"/>'+label(63+x*18,201-y*13,'A'));break;}
case 'rulerLength':{let start=r(1,3),end=start+a/2;p('Find the length of the ribbon shown on the ruler.',end-start,'Subtract the starting reading from the ending reading.',end+' − '+start,'cm');visual=svg('<rect x="20" y="100" width="300" height="45" fill="#fef3c7" stroke="#92400e"/>'+Array.from({length:101},(_,i)=>'<path d="M'+(20+3*i)+' 100v'+(i%10===0?20:i%5===0?13:7)+'" stroke="#92400e"/>'+(i%10===0?label(20+3*i,139,i/10):'')).join('')+'<rect x="'+(20+30*start)+'" y="76" width="'+(30*(end-start))+'" height="20" fill="#818cf8"/>');break;}
case 'cumulativeMean':{let vals=[a,a+b,a+b+c,2*a+b+c,3*a+b+c,4*a+b+c];p('The bars show cumulative scores after each round. Find the mean score per round.',vals[5]/6,'Use the final running total, not the sum of the bars.',vals[5]+' ÷ 6');visual=svg(vals.map((v,i)=>'<rect x="'+(35+i*49)+'" y="'+(180-v*150/vals[5])+'" width="34" height="'+(v*150/vals[5])+'" fill="#818cf8"/>'+label(52+i*49,174-v*150/vals[5],v)+label(52+i*49,200,i+1)).join('')+label(170,216,'Round'));break;}
case 'ageSum':{let sum=3*a+15,age=50+b*3;p('Three grandchildren have a combined age of '+sum+' years today. Five years ago, their combined age with their grandfather was '+(sum+age-20)+' years. How old is their grandfather today?',age,'Four people each aged five years.',(sum+age-20)+' + 20 − '+sum,'years');break;}
case 'passcode':{let d=r(1,9),e=r(1,9);p('A four-digit passcode begins with '+d+' and has '+e+' as its third digit. It is even and divisible by 5. Its digits sum to '+(d+e+b)+'. Find the passcode.',1000*d+100*b+10*e,'The last digit must be zero. Use the digit sum for the second digit.','Second digit = '+b+'; final digit = 0.');break;}
case 'spinnerDice':{let vs=[1,2,2,3,c],target=r(3,7),wins=vs.filter(v=>target-v>=1&&target-v<=6).length;p('Spin the equal-section spinner and roll a fair six-sided die. Find the probability that their sum is '+target+'.',wins/30,'For each spinner sector count valid die results.',wins+'/30');let body='';for(let i=0;i<5;i++){let u=i*2*Math.PI/5,v=(i+1)*2*Math.PI/5,k=(u+v)/2;body+='<path d="M110 110L'+(110+80*Math.sin(u))+' '+(110-80*Math.cos(u))+' A80 80 0 0 1 '+(110+80*Math.sin(v))+' '+(110-80*Math.cos(v))+'Z" fill="'+['#ddd6fe','#bfdbfe','#fde68a','#bbf7d0','#fecdd3'][i]+'" stroke="#4338ca"/>'+label(110+48*Math.sin(k),114-48*Math.cos(k),vs[i]);}visual=svg(body+'<rect x="235" y="80" width="60" height="60" rx="8" fill="white" stroke="#4338ca"/><circle cx="265" cy="110" r="5"/>'+label(265,160,'Fair die'));break;}
case 'choosePair':p('A cafe has '+a+' different snacks. How many different pairs of two distinct snacks can you choose?',a*(a-1)/2,'Order does not matter.',a+' × '+(a-1)+' ÷ 2');break;
}
return {t,level,adv:level===2,id,q,ans,h,s,unit,visual};
}
const trainingPool=[...blueprint,...variants,...examVariants];
function buildTraining(x){return examVariants.includes(x)?examQuestion(...x):variants.includes(x)?variant(...x):fixedQuestion(...x)}
function makeDaily(){const plan=[[0,0],[0,0],[1,0],[2,0],[3,0],[4,0],[8,0],[10,0],[0,1],[1,1],[2,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[11,1],[1,2],[3,2],[4,2],[5,2],[6,2],[7,2],[7,2],[8,2],[9,2],[10,2],[11,2],[11,2]];const used=new Set();return plan.map(([t,l])=>{let pool=trainingPool.filter(x=>x[0]===t&&x[1]===l&&!used.has(x[2]));let preferred=pool.filter(x=>examVariants.includes(x));if(preferred.length&&Math.random()<.7)pool=preferred;const x=pool[r(0,pool.length-1)];used.add(x[2]);return buildTraining(x)})}
function question(t,adv){let pool=trainingPool.filter(x=>x[0]===t&&(x[1]===2)===!!adv);if(!pool.length)pool=trainingPool.filter(x=>x[0]===t);if(!pool.length)pool=trainingPool;return buildTraining(pool[r(0,pool.length-1)])}

function questionKey(q){const s=q.q.trim().replace(/\s+/g,' ')+'|'+(q.visual||'').trim();let a=2166136261,b=2246822519;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,3266489917)}return (a>>>0).toString(36)+'-'+(b>>>0).toString(36)}
const uniquePlan=[[0,0],[0,0],[1,0],[2,0],[3,0],[4,0],[8,0],[10,0],[0,1],[1,1],[2,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[11,1],[1,2],[3,2],[4,2],[5,2],[6,2],[7,2],[7,2],[8,2],[9,2],[10,2],[11,2],[11,2]];
const reserveTemplates=[...new Map(uniquePlan.map(([t,l])=>[t+':'+l,[t,l,'reserve-'+t+'-'+l]])).values()];
function reserveQuestion(t,level,id){let a=r(11,49),b=r(2,19),c=r(2,12),q,ans,h,s,unit='',visual='';const p=(Q,A,H,S,U='')=>{q=Q;ans=A;h=H;s=S;unit=U};const svg=(body)=>'<svg viewBox="0 0 340 210" role="img" aria-label="Diagram not to scale" style="width:100%;max-width:440px"><g fill="#172554" font-size="13" text-anchor="middle">'+body+'</g></svg><small>Diagram not to scale</small>';const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'">'+v+'</text>';switch(t+':'+level){
case '0:0':p('Calculate '+a+' × '+b,a*b,'Partition one number.',a+' × '+b);break;
case '1:0':p('Find '+(c-1)+'/'+c+' of '+a*c,a*(c-1),'Divide by the denominator first.',a*c+' ÷ '+c+' × '+(c-1));break;
case '2:0':p('Calculate '+(a/10).toFixed(1)+' + '+(b/100).toFixed(2),(10*a+b)/100,'Align decimal points.',(10*a+b)+' hundredths');break;
case '3:0':{let k=[5,10,15,20,25,30,40,50,60,75][r(0,9)],n=a*20;p('Find '+k+'% of '+n,n*k/100,'Find 1% or 10% first.',n+' × '+k+' ÷ 100');break;}
case '4:0':p('Share '+a*(b+c)+' beads in the ratio '+b+':'+c+'. Find the smaller share (either if equal).',a*Math.min(b,c),'Find one part.',a+' × '+Math.min(b,c));break;
case '8:0':{let n=a*100+b;p('Convert '+(n/1000).toFixed(3)+' litres into millilitres.',n,'1 litre = 1000 ml.',n/1000+' × 1000','ml');break;}
case '10:0':p('A book costs £'+a+'. You buy '+c+' copies. How much change from £'+(a*c+b)+'?',b,'Multiply price by quantity first.',(a*c+b)+' − '+a*c,'£');break;
case '0:1':p('Calculate '+(a*b+c)+' − '+b+' × '+c,a*b+c-b*c,'Multiply before subtracting.',(a*b+c)+' − '+b*c);break;
case '1:1':p('Calculate '+(b-1)+'/'+b+' + 1/'+a,(b-1)/b+1/a,'Use a common denominator.',((b-1)*a+b)+'/'+(a*b));break;
case '2:1':p('Calculate '+(a/10).toFixed(1)+' × '+(b/10).toFixed(1),a*b/100,'Multiply as integers then divide by 100.',a+' × '+b+' ÷ 100');break;
case '4:1':p(b+' identical notebooks cost £'+a*b+'. What do '+c+' cost?',a*c,'Find the price of one notebook.',a*b+' ÷ '+b+' × '+c,'£');break;
case '5:1':p('Solve '+b+'x + '+a+' = '+(b*c+a),c,'Subtract the constant then divide.',b*c+' ÷ '+b);break;
case '6:1':p('Find the LCM of '+a+' and '+b,a*b/gcd(a,b),'List multiples or use the HCF.',a*b+' ÷ '+gcd(a,b));break;
case '7:1':p('Find the area of this triangle.',a*b/2,'Half the base times perpendicular height.',a+' × '+b+' ÷ 2','cm²');visual=svg('<path d="M35 160L120 25L305 160Z" fill="#ddd6fe" stroke="#4338ca" stroke-width="2"/><path d="M120 25V160" stroke="#4338ca" stroke-dasharray="4"/>'+label(170,183,a+' cm')+label(151,105,b+' cm'));break;
case '8:1':{let n=a+b+c;p('A lesson starts at 09:'+String(a).padStart(2,'0')+' and lasts '+n+' minutes. How many minutes after 10:00 does it finish? (Use a negative answer if before 10:00.)',a+n-60,'Add duration to the starting minutes.',a+' + '+n+' − 60','minutes');break;}
case '9:1':p('The mean of four scores is '+a+'. Three scores are '+(a-b)+', '+a+', '+(a+c)+'. Find the fourth.',a+b-c,'Four times the mean is the total.',4*a+' − '+(3*a-b+c));break;
case '11:1':p('There are '+a+' red, '+b+' blue and '+c+' green counters. Find the probability of choosing blue.',b/(a+b+c),'Blue divided by the total.',b+'/'+(a+b+c));break;
case '1:2':p('A tank is full. '+b+' litres are removed, then half the remaining water is removed. There are '+a+' litres left. What was the original capacity?',2*a+b,'Double the remaining amount, then add the first removal.',2*a+' + '+b,'litres');break;
case '3:2':p('A price rises by 25%, then falls by 20%. The final price is £'+a*b+'. What was the price immediately after the increase?',a*b*1.25,'The final price is 80% of the intermediate price.',a*b+' ÷ 0.8','£');break;
case '4:2':p('Red and blue counters are in the ratio 2:3. There are '+5*a+' counters. After '+b+' red counters are added, what fraction of all counters is red?',(2*a+b)/(5*a+b),'Calculate new red count and new total.',(2*a+b)+'/'+(5*a+b));break;
case '5:2':p('A shop sells '+(a+b)+' tickets. Child tickets cost £'+c+' and adult tickets £'+(c+2)+'. The total is £'+(c*(a+b)+2*b)+'. How many adult tickets were sold?',b,'Calculate the extra cost above all-child tickets.',2*b+' ÷ 2');break;
case '6:2':p('A sequence begins '+a+', '+(a+b)+', '+(a+2*b+c)+', '+(a+3*b+3*c)+'. Find the sixth term.',a+5*b+10*c,'The differences increase by '+c+' each step.',(a+3*b+3*c)+' + '+(b+3*c)+' + '+(b+4*c));break;
case '7:2':{let n=a+b,m=b+c;p('Find the shaded area of the rectangular frame.',n*m-a*b,'Subtract the inner rectangle area.',n+' × '+m+' − '+a+' × '+b,'cm²');visual=svg('<rect x="30" y="28" width="280" height="152" fill="#c7d2fe" stroke="#4338ca" stroke-width="2"/><rect x="80" y="60" width="180" height="88" fill="white" stroke="#4338ca"/>'+label(170,18,n+' cm')+label(170,47,'Outer height '+m+' cm')+label(170,87,'Inner width '+a+' cm')+label(170,112,'Inner height '+b+' cm'));break;}
case '8:2':p('A cyclist travels '+a*b+' km in '+b*15+' minutes. After a break she travels another '+c+' km. Find her average speed during the first journey only.',4*a,'Convert the first journey time to hours.',a*b+' ÷ '+(b/4),'km/h');break;
case '9:2':{let vs=[a,a+b,a+b+c,2*a+b+c,2*a+2*b+c];p('The bars show cumulative points. How many points were scored in rounds 3 to 5 inclusive?',vs[4]-vs[1],'Subtract the total after round 2 from the total after round 5.',vs[4]+' − '+vs[1]);visual=svg(vs.map((v,i)=>'<rect x="'+(35+58*i)+'" y="'+(175-140*v/vs[4])+'" width="35" height="'+(140*v/vs[4])+'" fill="#818cf8"/>'+label(52+58*i,168-140*v/vs[4],v)+label(52+58*i,194,i+1)).join(''));break;}
case '10:2':p('A school orders '+a+' packs of '+b+' pencils. It gives '+c+' pencils to each of '+a+' pupils. How many pencils remain?',a*(b-c),'Find total purchased and total given away.',a*b+' − '+a*c);if(b<c){p('A school orders '+a+' packs of '+c+' pencils. It gives '+b+' pencils to each of '+a+' pupils. How many pencils remain?',a*(c-b),'Find total purchased and total given away.',a*c+' − '+a*b)}break;
case '11:2':p('A cafe offers '+b+' starters, '+c+' main dishes and '+a+' desserts. A customer selects one of each, but one particular starter is unavailable. How many different meals are possible?',(b-1)*c*a,'Multiply the number of available choices.',(b-1)+' × '+c+' × '+a);break;
}return {t,level,adv:level===2,id,q,ans,h,s,unit,visual}}
const nonrepeatPool=[...trainingPool,...reserveTemplates];
function buildUnique(x){return reserveTemplates.includes(x)?reserveQuestion(...x):buildTraining(x)}
function unusedQuestion(pool,seen,used){if(!pool.length)throw Error('No suitable question templates');for(let i=0;i<1500;i++){let candidates=pool.filter(x=>!used.has(x[2]));if(!candidates.length)candidates=pool;let preferred=candidates.filter(x=>examVariants.includes(x));if(i<20&&preferred.length&&Math.random()<.65)candidates=preferred;let q=buildUnique(candidates[r(0,candidates.length-1)]),key=questionKey(q);if(!seen.has(key)){seen.add(key);used.add(q.id);return q}}throw Error('No fresh numerical combination found for '+topics[pool[0][0]]+'. Your progress is safe.')}
function makeDaily(seen=new Set()){const used=new Set();return uniquePlan.map(([t,l])=>unusedQuestion(nonrepeatPool.filter(x=>x[0]===t&&x[1]===l),seen,used))}
function question(t,adv,seen=new Set(),used=new Set()){let pool=nonrepeatPool.filter(x=>x[0]===t&&(x[1]===2)===!!adv);if(!pool.length)pool=nonrepeatPool.filter(x=>x[0]===t);if(!pool.length)pool=nonrepeatPool;return unusedQuestion(pool,seen,used)}
