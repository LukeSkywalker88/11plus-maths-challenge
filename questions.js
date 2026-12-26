const topics=['Arithmetic','Fractions','Decimals','Percentages','Ratio & Proportion','Algebra','Number Properties','Geometry & Angles','Measurement & Time','Statistics','Word Problems','Reasoning'];
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const gcd=(a,b)=>b?gcd(b,a%b):a;
function parseAnswer(raw,unit){let x=raw.trim().replace(/−/g,'-').replace(/,/g,'');if(unit==='£')x=x.replace(/^£\s*/,'');else if(unit)x=x.replace(new RegExp('\\s*'+unit.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')+'$','i'),'');let m=x.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);if(m)return +m[1]+Math.sign(+m[1]||1)*m[2]/m[3];m=x.match(/^(-?\d+)\s*\/\s*(\d+)$/);if(m)return m[1]/m[2];return /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(x)?Number(x):NaN;}
function questionKey(q){const s=q.q.trim().replace(/\s+/g,' ')+'|'+(q.visual||'').trim()+(q.plot?JSON.stringify(q.plot):'');let a=2166136261,b=2246822519;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b^c,3266489917)}return (a>>>0).toString(36)+'-'+(b>>>0).toString(36)}
// Each template keeps its ID so historical results can still be grouped by skill.
const bank = [], byId = new Map();
const item = (q,ans,h,s,unit='',visual='',distractors=[]) => ({q,ans,h,s,unit,visual,distractors});
function register(t,id,name,adv,make,tag=''){
  if(byId.has(id)) throw Error('Duplicate ID: '+id);
  const spec={t,id,name,adv,make,tag};
  bank.push(spec); byId.set(id,spec);
}
function familiar(id){
let a=r(4,22),b=r(3,9),c=r(2,7),d=r(2,6),n=r(24,98),q,ans,h,s,unit='',visual='';
const p=(Q,A,H,S,U='')=>{q=Q;ans=A;h=H;s=S;unit=U};
const svg=(body)=>'<svg role="img" aria-label="Question diagram, not to scale" viewBox="0 0 320 200" style="width:100%;max-width:420px"><g font-size="14" fill="#172554">'+body+'</g></svg><small>Diagram not to scale</small>';
const shape='fill="#c7d2fe" stroke="#4338ca" stroke-width="2"';
const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'">'+v+'</text>';
const l=label, sh=shape;
if(['percent','increase','decrease','reversePercent','odd','fractionReverse','ratioDifference','missingMean'].includes(id))a=r(4,140);
if(id==='angles')a=r(4,14);
if(id==='order')n=(a+b)*c+r(5,120);
if(id==='tickets')a=b+r(2,12);
const pc=5*r(2,15);
switch(id){
case 'multiply':p('Calculate '+(n*3)+' × '+(a+10),n*3*(a+10),'Split the second number into tens and ones.',n*3+' × '+(a+10-a%10)+' = '+n*3*(a+10-a%10)+'. Add '+n*3+' × '+a%10+' = '+n*3*(a%10)+'.');break;
case 'divide':p('Calculate '+(n*a*3)+' ÷ '+(a*3),n,'Count groups of '+a*3+', starting with tens of groups.',n-n%10+' groups use '+(n-n%10)*a*3+'. The remaining '+n%10*a*3+' makes '+n%10+' more groups.');break;
case 'order':p('Calculate '+n+' − ('+a+' + '+b+') × '+c,n-(a+b)*c,'Brackets, then multiplication.',n+' − '+(a+b)*c);break;
case 'negative':p('The temperature is −'+a+'°C. It rises by '+b+'°C and falls by '+c+'°C. Find the final temperature.',-a+b-c,'Use a number line.','−'+a+' + '+b+' − '+c,'°C');break;
case 'round':{let n=a*1000+b*100+c*10+7;p('Round '+n+' to the nearest 100.',Math.round(n/100)*100,'Look at the tens digit.','The tens digit is '+c+', so round '+(c>=5?'up':'down')+' to the '+(c>=5?'next':'lower')+' hundred.');break;}
case 'inverse':p('Find the missing number: □ × '+a+' − '+b+' = '+(a*c-b),c,'Add then divide.','('+ (a*c-b)+' + '+b+') ÷ '+a);break;
case 'fractionOf':p('Find '+(b-1)+'/'+b+' of '+a*b*3,a*3*(b-1),'Divide then multiply.',a*b*3+' ÷ '+b+' × '+(b-1));break;
case 'fractionAdd':p('Calculate 2/'+a+' + 1/'+b,2/a+1/b,'Find a common denominator.','('+2*b+' + '+a+')/'+(a*b));break;
case 'fractionSubtract':p('Calculate (1 + 1/'+a+') − 2/'+b,1+1/a-2/b,'Convert the mixed number.','('+(a+1)*b+' − '+2*a+')/'+(a*b));break;
case 'multiplyFraction':p('Calculate 2/'+a+' × 3/'+b,6/(a*b),'Multiply numerators and denominators.','6/'+(a*b));break;
case 'decimalAdd':p('Calculate '+(n/10).toFixed(1)+' − '+(a/100).toFixed(2),(n*10-a)/100,'Align decimal points.','Subtract '+a+' hundredths from '+n*10+' hundredths.');break;
case 'decimalMultiply':p('Calculate '+(n/10).toFixed(1)+' × '+(b/10).toFixed(1),n*b/100,'Multiply integers, then divide by 100.',n+' × '+b+' ÷ 100');break;
case 'roundDecimal':p('Round '+(a+b/10+c/100).toFixed(2)+' to one decimal place.',(a*10+b+(c>=5?1:0))/10,'Look at the hundredths digit.','The hundredths digit is '+c+'. '+(c>=5?'Add one tenth to ':'Keep ')+(a+b/10).toFixed(1)+'.');break;
case 'missingDecimal':p('Find the missing number: □ × 0.'+b+' = '+(a*b/100).toFixed(2),a/10,'Divide by 0.'+b,'Divide '+(a*b/100).toFixed(2)+' by 0.'+b+'. Scale both by 10 to get '+a*b/10+' ÷ '+b+'.');break;
case 'decimalDivide':p('Calculate '+(a*b*c/100).toFixed(2)+' ÷ '+(b/10).toFixed(1),a*c/10,'Multiply both by 10.','Divide '+a*b*c+' by '+b+' then by 10.');break;
case 'percent':p('Find '+pc+'% of '+a*20,a*pc/5,'Find 5% first.',a*20+' × '+pc+' ÷ 100');break;
case 'increase':p('Increase £'+a*2+' by '+pc+'%.',a*2*(100+pc)/100,'Add the increase to the starting price.',a*2+' × '+(100+pc)+' ÷ 100','£');break;
case 'decrease':p('Reduce £'+a*3+' by '+pc+'%.',a*3*(100-pc)/100,'What percentage is left?',a*3+' × '+(100-pc)+' ÷ 100','£');break;
case 'ratioShare':p('Share £'+(a+b)*c+' in the ratio '+a+':'+b+'. Find the value of the smaller share (either share if equal).',Math.min(a,b)*c,'Find one part.','One part = '+c+'; multiply by the smaller ratio.','£');break;
case 'unitPrice':if(a===b)return null;p(b+' notebooks cost £'+b*c+'. How much do '+a+' cost?',a*c,'Find the cost of one.',b*c+' ÷ '+b+' × '+a,'£');break;
case 'recipe':if(b===c)return null;p('A recipe for '+b+' people uses '+b*a*10+' g flour. How much for '+c+' people?',a*c*10,'Find one serving.','Divide by '+b+' then multiply by '+c,'g');break;
case 'equation':p('Solve '+a+'x − '+b+' = '+(a*c-b),c,'Add the constant then divide.','x = '+a*c+' ÷ '+a);break;
case 'expression':p('If x = '+a+', evaluate 3(x + '+b+').',3*(a+b),'Brackets first.','3 × '+(a+b));break;
case 'equationFraction':p('Solve x/'+b+' + '+c+' = '+(a+c),a*b,'Subtract then multiply.','x/'+b+' = '+a);break;
case 'hcf':p('Find the HCF of '+a*c+' and '+b*c,gcd(a*c,b*c),'List common factors.','The numbers that divide both exactly are '+Array.from({length:Math.min(a,b)*c},(_,i)=>i+1).filter(v=>a*c%v===0&&b*c%v===0).join(', ')+'. Pick the largest.');break;
case 'lcm':p('Find the LCM of '+a+' and '+b,a*b/gcd(a,b),'List multiples.','Their highest common factor is '+gcd(a,b)+'. Divide the product by it, '+a*b+' ÷ '+gcd(a,b)+'.');break;
case 'divisibility':p('Find the smallest multiple of '+b+' greater than '+(a*b+c)+'.',(Math.floor((a*b+c)/b)+1)*b,'Find the next multiple.','The last multiple at or below '+(a*b+c)+' is '+Math.floor((a*b+c)/b)*b+'. Add '+b+' once more.');break;
case 'triangleArea':p('Find the area of the triangle.',a*b,'Half base × perpendicular height.',2*a+' × '+b+' ÷ 2','cm²');visual=svg('<path d="M30 155L120 25L280 155Z" '+shape+'/><path d="M120 25V155H132V143H120" fill="none" stroke="#172554" stroke-dasharray="4"/>'+label(130,180,2*a+' cm')+label(130,95,b+' cm'));break;
case 'rectangle':p('Find the missing width of the rectangle.',b,'Area divided by length.',a*b+' ÷ '+a,'cm');visual=svg('<rect x="45" y="35" width="220" height="120" '+sh+'/>'+l(125,25,a+' cm')+l(110,100,a*b+' cm²')+l(275,100,'?'));break;
case 'angles':{let x=a*4+20,y=b*5+15;p('Find angle x.',180-x-y,'Triangle angles total 180°.', '180 − '+x+' − '+y,'°');visual=svg('<path d="M30 165L120 25L285 165Z" '+shape+'/>'+label(60,150,x+'°')+label(220,150,y+'°')+label(120,55,'x'));break;}
case 'straightAngle':p('Find angle x.',180-a*5-b*5,'Angles on a straight line total 180°.', '180 − '+a*5+' − '+b*5,'°');visual=svg('<path d="M20 160H300M160 160L85 35M160 160L235 35" fill="none" stroke="#4338ca" stroke-width="3"/>'+l(65,145,a*5+'°')+l(155,100,'x')+l(225,145,b*5+'°'));break;
case 'convert':p('Convert '+a+'.'+b+' litres to millilitres.',a*1000+b*100,'1 litre = 1000 ml.',a+'.'+b+' × 1,000 = '+a*1000+' + '+b*100+'.','ml');break;
case 'mass':p('Convert '+a+'.'+b+' kg to grams.',a*1000+b*100,'Multiply by 1000.',a+' kg gives '+a*1000+' g and 0.'+b+' kg adds '+b*100+' g.','g');break;
case 'distance':p('A car travels at '+a*10+' km/h for '+b*6+' minutes. Find the distance.',a*b,'Convert minutes to hours.',b*6+' ÷ 60 = '+b/10+' hours. Multiply '+a*10+' km/h by '+b/10+' hours.','km');break;
case 'mean':p('The mean of four numbers is '+(a+b)+'. Three numbers are '+a+', '+(a+b)+', '+(a+b+c)+'. Find the fourth.',a+2*b-c,'Find the total of all four.','The total is 4 × '+(a+b)+' = '+4*(a+b)+'. The known numbers add to '+(3*a+2*b+c)+'. Subtract this from the total.');break;
case 'range':p('Find the range: '+a+', '+(a+b)+', '+(a+c)+', '+(a+b+c),b+c,'Largest minus smallest.','Subtract '+a+' from '+(a+b+c));break;
case 'missingMean':p('Five numbers have mean '+a+'. Four numbers are '+(a-1)+', '+a+', '+(a+1)+', '+(a+2)+'. Find the fifth.',a-2,'Total is five times the mean.','All five add to '+5*a+'. The four shown add to '+(4*a+2)+'. Subtract to find the missing number.');break;
case 'change':p('Buy '+a+' items costing £'+(b+.75).toFixed(2)+' each. Pay £'+(a*(b+1)+10)+'. Find change.',a*.25+10,'Multiply price by quantity.','Cost = '+a+' × £'+(b+.75).toFixed(2)+' = £'+(a*(b+.75)).toFixed(2)+'. Subtract this from £'+(a*(b+1)+10)+'.','£');break;
case 'multiCost':p('Buy '+a+' pens at '+b*10+'p each and '+c+' notebooks at £'+d+' each. Find total cost in pounds.',a*b/10+c*d,'Convert pence to pounds.','Pens cost '+a*b*10+'p = £'+(a*b/10).toFixed(2)+'. Add '+c+' × £'+d+' = £'+c*d+' for notebooks.','£');break;
case 'tickets':p('Adult tickets cost £'+a+' and child tickets £'+b+'. Find the cost for '+c+' adults and '+(c+1)+' children.',a*c+b*(c+1),'Calculate each group separately.','Adults cost '+c+' × £'+a+' = £'+c*a+'. Children cost '+(c+1)+' × £'+b+' = £'+(c+1)*b+'. Add both totals.','£');break;
case 'discountCost':p('Buy '+b+' items priced £'+a*4+' each with a 25% discount. Find total cost.',a*3*b,'Pay 75% of total.','Before the discount, '+b+' × £'+a*4+' = £'+b*a*4+'. Subtract one quarter, £'+a*b+'.','£');break;
case 'reverse':p('I triple a number, subtract '+b+', then double the result to get '+2*(3*a-b)+'. Find the number.',a,'Reverse the operations.','Divide by 2, add '+b+', divide by 3.');break;
case 'odd':p('Three consecutive odd numbers have middle number '+(2*a+1)+'. Find their sum.',3*(2*a+1),'The other two differ by 2.','Add '+(2*a-1)+', '+(2*a+1)+' and '+(2*a+3)+'. This is three times the middle number.');break;
case 'probability':p('A bag contains '+a+' red, '+b+' blue and '+c+' green counters. Find the probability of not choosing red.',(b+c)/(a+b+c),'Count blue and green.','('+b+' + '+c+')/'+(a+b+c));break;
case 'fractionReverse':p('A tank is 5/6 full. After '+a*3+' litres are removed, it is 1/2 full. What is its full capacity?',a*9,'The difference is one third.','Multiply '+a*3+' by 3.','litres');break;
case 'reversePercent':p('After a 25% discount, a jacket costs £'+a*15+'. Find the original price.',a*20,'The sale price is 75%.',a*15+' ÷ 0.75','£');break;
case 'ratioDifference':p('Two amounts are in ratio 3:5 and differ by £'+2*a+'. Find the larger amount.',5*a,'Two parts equal the difference.','One part = '+a+'; multiply by 5.','£');break;
case 'bothSides':p('Solve '+a+'x + '+b+' = '+(a-2)+'x + '+(b+2*c),c,'Collect x terms.','2x = '+2*c);break;
case 'sequence':p('The gaps increase by the same amount. Find the next term: '+a+', '+(a+b)+', '+(a+2*b+c)+', '+(a+3*b+3*c),a+4*b+6*c,'Look at the differences.','The gaps are '+b+', '+(b+c)+' and '+(b+2*c)+'. Add the next gap, '+(b+3*c)+', to '+(a+3*b+3*c)+'.');break;
case 'composite':p('Find the area of the L-shaped figure.',(a+b)*(c+d)-b*d,'Subtract the missing rectangle.','('+a+' + '+b+') × ('+c+' + '+d+') − '+b+' × '+d,'cm²');visual=svg('<path d="M59 35H270V95H160V165H59Z" '+shape+'/>'+label(125,25,(a+b)+' cm')+label(7,105,(c+d)+' cm')+label(80,185,a+' cm')+label(168,88,b+' cm')+label(166,140,d+' cm'));break;
case 'handshakes':p(a+' people each shake hands with every other person once. How many handshakes?',a*(a-1)/2,'Each pair is counted twice.','Each of the '+a+' people meets '+(a-1)+' others. Count each handshake once by halving '+a*(a-1)+'.');break;
}
return item(q,ans,h,s,unit,visual);
}
register(0,'multiply','Multiply',false,()=>familiar('multiply'),'');
register(0,'divide','Divide',false,()=>familiar('divide'),'');
register(0,'order','Order of operations',false,()=>familiar('order'),'');
register(0,'negative','Temperature changes',false,()=>familiar('negative'),'');
register(0,'round','Rounding to hundreds',false,()=>familiar('round'),'');
register(0,'inverse','Missing factor',false,()=>familiar('inverse'),'');
register(1,'fractionOf','Fraction of an amount',false,()=>familiar('fractionOf'),'');
register(1,'fractionAdd','Fraction add',false,()=>familiar('fractionAdd'),'');
register(1,'fractionSubtract','Fraction subtract',false,()=>familiar('fractionSubtract'),'');
register(1,'multiplyFraction','Multiply fraction',false,()=>familiar('multiplyFraction'),'');
register(2,'decimalAdd','Decimal subtraction',false,()=>familiar('decimalAdd'),'');
register(2,'decimalMultiply','Decimal multiply',false,()=>familiar('decimalMultiply'),'');
register(2,'roundDecimal','Round decimal',false,()=>familiar('roundDecimal'),'');
register(2,'missingDecimal','Missing decimal',false,()=>familiar('missingDecimal'),'');
register(2,'decimalDivide','Decimal divide',false,()=>familiar('decimalDivide'),'');
register(3,'percent','Percent',false,()=>familiar('percent'),'');
register(3,'increase','Increase',false,()=>familiar('increase'),'');
register(3,'decrease','Decrease',false,()=>familiar('decrease'),'');
register(4,'ratioShare','Ratio share',false,()=>familiar('ratioShare'),'');
register(4,'unitPrice','Unit price',false,()=>familiar('unitPrice'),'');
register(4,'recipe','Recipe',false,()=>familiar('recipe'),'');
register(5,'equation','Equation',false,()=>familiar('equation'),'');
register(5,'expression','Expression',false,()=>familiar('expression'),'');
register(5,'equationFraction','Equation fraction',false,()=>familiar('equationFraction'),'');
register(6,'hcf','Highest common factor',false,()=>familiar('hcf'),'');
register(6,'lcm','Lowest common multiple',false,()=>familiar('lcm'),'');
register(6,'divisibility','Divisibility',false,()=>familiar('divisibility'),'');
register(7,'triangleArea','Triangle area',false,()=>familiar('triangleArea'),'area');
register(7,'rectangle','Missing width',false,()=>familiar('rectangle'),'area');
register(7,'angles','Triangle angles',false,()=>familiar('angles'),'');
register(7,'straightAngle','Straight angle',false,()=>familiar('straightAngle'),'');
register(8,'convert','Litres to millilitres',false,()=>familiar('convert'),'');
register(8,'mass','Kilograms to grams',false,()=>familiar('mass'),'');
register(8,'distance','Distance',false,()=>familiar('distance'),'');
register(9,'mean','Recover a score',false,()=>familiar('mean'),'');
register(9,'range','Range',false,()=>familiar('range'),'');
register(9,'missingMean','Missing mean',false,()=>familiar('missingMean'),'');
register(10,'change','Shopping change',false,()=>familiar('change'),'');
register(10,'multiCost','Mixed prices',false,()=>familiar('multiCost'),'');
register(10,'tickets','Tickets',false,()=>familiar('tickets'),'');
register(10,'discountCost','Discount cost',false,()=>familiar('discountCost'),'');
register(11,'reverse','Reverse operations',false,()=>familiar('reverse'),'');
register(11,'odd','Consecutive odd numbers',false,()=>familiar('odd'),'');
register(11,'probability','Complementary probability',false,()=>familiar('probability'),'');
register(1,'fractionReverse','Tank capacity',true,()=>familiar('fractionReverse'),'');
register(3,'reversePercent','Reverse percent',true,()=>familiar('reversePercent'),'');
register(4,'ratioDifference','Ratio difference',true,()=>familiar('ratioDifference'),'');
register(5,'bothSides','Both sides',true,()=>familiar('bothSides'),'');
register(6,'sequence','Growing differences',true,()=>familiar('sequence'),'');
register(7,'composite','L-shaped area',true,()=>familiar('composite'),'area');
register(11,'handshakes','Handshakes',true,()=>familiar('handshakes'),'');
function add13(t,id,hard,fn){
  const name=id.replace(/[A-Z]/g,x=>' '+x.toLowerCase());
  register(t,'v13-'+id,name[0].toUpperCase()+name.slice(1),true,()=>fn(r(8,45),r(2,10),r(2,9)));
}
const P13=item;
add13(1,'reverseFraction',true,(a,b,c)=>P13('A box loses one third of its sweets, then half of what remains. After '+b+' more sweets are removed, '+a+' remain. How many were there at first?',3*(a+b),'Work backwards: add the last removal, double, then multiply by 3/2.','('+a+' + '+b+') × 3'));
add13(1,'fractionSpend',true,(a,b,c)=>P13('You spend half your money, then one quarter of the remaining money. You have £'+3*a*b+' left. How much did you start with?',8*a*b,'The remaining fraction is 1/2 × 3/4 = 3/8.',3*a*b+' × 8 ÷ 3','£'));
add13(3,'doubleChange',true,(a,b,c)=>P13('A price increases by 20%, then falls by 25% of the increased price. The final price is £'+9*a*b+'. Find the original price.',10*a*b,'The final price is 1.2 × 0.75 = 0.9 of the original.',9*a*b+' ÷ 0.9','£'));
add13(3,'doubleDiscount',true,(a,b,c)=>P13('An item costs £'+20*a*b+'. It is discounted by 10%, then by a further 20%. How much money is saved altogether?',20*a*b*.28,'The remaining fraction is 0.9 × 0.8 = 0.72.',20*a*b+' × 0.28','£'));
add13(4,'ratioRestore',false,(a,b,c)=>P13('Juice and water are mixed 2:5 to make '+7*a*b+' ml. Then '+2*c+' ml of juice is added. How much water must be added to restore the ratio?',5*c,'For every two parts juice add five parts water.',2*c+' × 5 ÷ 2','ml'));
add13(4,'ratioSwitch',false,(a,b,c)=>P13('Red and blue counters are in ratio 3:5. There are '+8*a*b+' counters. '+a+' blue counters are replaced by red ones. How many blue counters remain?',5*a*b-a,'Blue counters make up 5 of the 8 equal parts.',8*a*b+' ÷ 8 × 5 = '+5*a*b+' blue counters. Remove '+a+'.'));
add13(5,'coins',false,(a,b,c)=>P13('A purse contains '+(a+b)+' coins, all 10p or 20p. Their total value is '+(10*a+20*b)+'p. How many 20p coins are there?',b,'Imagine all the coins are 10p.',(a+b)+' × 10p = '+10*(a+b)+'p. The extra '+10*b+'p comes from the 20p coins. Each adds 10p, so divide by 10.'));
add13(6,'rows',false,(a,b,c)=>P13('Four rows contain '+(4*a+6*b)+' flowers. Each row has '+b+' more than the preceding row. How many are in the first row?',a,'The extra flowers are 0, 1, 2 and 3 times the difference.','('+(4*a+6*b)+' − '+6*b+') ÷ 4'));
add13(9,'weightedMean',true,(a,b,c)=>P13('The mean score of '+a+' pupils is '+b+'. Another '+c+' pupils each score '+(b+4)+'. Find the new overall mean as a fraction or decimal.',(a*b+c*(b+4))/(a+c),'Find the total score for each group.',a+' × '+b+' + '+c+' × '+(b+4)+' = '+(a*b+c*(b+4))+'. Divide by all '+(a+c)+' pupils.'));
add13(10,'bulk',false,(a,b,c)=>P13('A shop offers buy 3 get 1 free on pencils costing '+c+'p each. Find the minimum cost of '+(4*a+b)+' pencils.',(4*a+b-Math.floor((4*a+b)/4))*c,'Every complete group of four contains one free pencil.',(4*a+b-Math.floor((4*a+b)/4))+' × '+c,'p'));
add13(10,'budget',false,(a,b,c)=>P13('A class has £'+5*a*b+' for a trip. Transport costs £'+2*a*b+' and each of '+a+' pupils needs a £'+b+' ticket. How much is left?',2*a*b,'Subtract both expenses.',5*a*b+' − '+2*a*b+' − '+a*b,'£'));
add13(10,'flow',false,(a,b,c)=>P13('A tank contains '+a*b+' litres. Water flows in at '+(b+c)+' litres per minute and out at '+c+' litres per minute. How much is in the tank after '+a+' minutes, assuming sufficient capacity?',2*a*b,'Find the net flow, then multiply by time.',a*b+' + '+a+' × '+b,'litres'));
add13(11,'teams',false,(a,b,c)=>P13('A club has '+a+' girls and '+b+' boys. A team has one girl and one boy. Exactly '+c+' distinct pairs are forbidden. How many teams are possible?',a*b-c,'Multiply choices, then subtract the forbidden pairs.',a*b+' − '+c));
add13(5,'digitEquation',false,(a,b,c)=>{let x=a%9+1,y=b%10;return P13('A two-digit number has digits summing to '+(x+y)+'. Its tens digit minus its units digit equals '+(x-y)+'. Find the number.',10*x+y,'Add the sum and difference to find twice the tens digit.','Twice the tens digit is '+(x+y)+' + ('+(x-y)+') = '+2*x+'. Halve it to get '+x+', then subtract '+x+' from '+(x+y)+' to get '+y+' units.')});

// Paper-style tasks. Each builder generates the givens, working and diagram together.
const choose = xs => xs[r(0,xs.length-1)];
const seq = (n,f)=>Array.from({length:n},(_,i)=>f(i));
const grid = (head,...rows)=>'<div class="table"><table><thead><tr>'+head.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const fig=(alt,body,h=200)=>'<svg viewBox="0 0 360 '+h+'" role="img" aria-label="'+alt+'"><g font-size="15" fill="#233a51" text-anchor="middle">'+body+'</g></svg>';
const labelAt=(x,y,v)=>'<text x="'+x+'" y="'+y+'">'+v+'</text>';
const line=(d,fill='none',color='#266d65',width=2)=>'<path d="'+d+'" stroke="'+color+'" fill="'+fill+'" stroke-width="'+width+'" stroke-linejoin="round"/>';
const cuboid=(a,b,c,mid='')=>fig('Cuboid, front width '+a+', depth '+b+', height '+c+' cm',
  line('M70 69H237V164H70Z','#d6f5ed')+line('M70 69L130 22H297L237 69Z','#ecfcf9')+line('M237 69L297 22V117L237 164Z','#9eddd0')+
  labelAt(154,187,a+' cm')+labelAt(302,158,b+' cm')+labelAt(39,121,c==='x'?'x':c+' cm')+labelAt(154,122,mid));
register(7,'cuboid','Volume of a cuboid',false,()=>{
  const a=r(8,29),b=r(3,11),c=r(3,14);
  return item('What is the volume of this cuboid?',a*b*c,'Start with the area of its base.',a+' × '+b+' = '+a*b+' cm². Multiply by '+c+' cm.','cm³',cuboid(a,b,c),[a*b,a*c,2*(a*b+b*c+c*a),a+b+c]);
},'volume');
register(7,'reverseVolume','Missing height',false,()=>{
  const a=r(5,21),b=r(3,13),c=r(3,16);
  return item('The volume is '+a*b*c+' cm³. Find the missing height x.',c,'How much volume does each 1 cm layer hold?',a*b*c+' ÷ ('+a+' × '+b+') = '+c,'cm',cuboid(a,b,'x'));
},'volume');
register(7,'fill','Water level',true,()=>{
  const a=5*r(5,12),b=4*r(3,8),c=r(6,17),k=r(2,c-2);
  return item('A tank is filled to the brim. After '+(a*b*k/1000)+' litres of water are removed, how deep is the water? Use the internal dimensions shown.',c-k,'One litre is 1,000 cm³. Work out how far the level falls.',a*b*k+' ÷ '+(a*b)+' = '+k+' cm removed. '+c+' − '+k+' = '+(c-k)+'.','cm',cuboid(a,b,c),[k,c,c+k,a*b]);
},'volume');
register(7,'packing','Fit whole cubes',true,()=>{
  const k=r(2,6),a=r(4,9)*k+r(1,k-1),b=r(3,7)*k+r(1,k-1),c=r(2,6)*k;
  const ns=[a,b,c].map(n=>Math.floor(n/k));
  return item('A box has the internal measurements shown. How many whole cubes of side '+k+' cm fit in straight rows and layers, with their faces parallel to the box?',ns[0]*ns[1]*ns[2],'Count whole cubes along each edge separately.','Ignore leftover strips. The counts are '+ns.join(' × ')+'.','cubes',cuboid(a,b,c),[Math.floor(a*b*c/k**3),ns[0]*ns[1],(ns[0]+1)*ns[1]*ns[2],a*b*c]);
},'volume');
register(7,'reverseRectangle','Perimeter to area',true,()=>{
  const k=r(2,5),w=r(4,33),extra=r(1,8),l=k*w+extra,p=2*(l+w);
  return item('The perimeter is '+p+' cm. The length is '+extra+' cm more than '+k+' times the width. Find the area.',l*w,'Halve the perimeter and remove the extra centimetres.','Width = ('+p+' ÷ 2 − '+extra+') ÷ '+(k+1)+' = '+w+'. Length = '+l+'. Multiply the sides.','cm²',fig('Rectangle with width w and length '+k+'w plus '+extra,line('M72 45H312V143H72Z','#d9f4e9')+labelAt(192,31,k+'w + '+extra+' cm')+labelAt(43,99,'w')+labelAt(192,101,'P = '+p+' cm'),166),[l+w,k*w*w,w*w,l*2]);
},'area');
register(7,'tiles','Shared boundaries',true,()=>{
  const s=r(6,30),k=r(1,s-2),d=74*(1-k/s);
  let body='';
  for(let i=0;i<3;i++){
    const x=63+i*d,y=170-i*51;
    body+=line('M'+x+' '+y+'h74v-51h-74Z','#d6f5ed');
    if(i)body+=line('M'+x+' '+y+'h'+(74-d),'none','#d45717',4);
  }
  return item('Three identical square tiles have side '+s+' cm. Each orange joint is '+k+' cm long. What is the outside perimeter of the whole shape?',12*s-4*k,'A joint hides a length on each of two tiles.','Start with 12 × '+s+'. Remove 2 × '+k+' at each of two joints.','cm',fig('Three squares in a staircase with two shared edges',body+labelAt(100,191,s+' cm')),[12*s,12*s-2*k,12*s-k,8*s]);
},'shape');
register(7,'scaleArea','Similar hexagons',true,()=>{
  const n=r(2,4),small=r(5,85);
  const hex=(rad,fill)=>line('M'+seq(6,i=>(180+rad*Math.cos(i*Math.PI/3))+','+(100+rad*Math.sin(i*Math.PI/3))).join('L')+'Z',fill);
  return item('These are regular hexagons. Each outer side is '+n+' times as long as an inner side. The whole outer hexagon has area '+n*n*small+' cm². What is the shaded area?',small,'How does scaling both width and height affect area?','The area factor is '+n+' × '+n+'. Divide '+n*n*small+' by '+n*n+'.','cm²',fig('Nested regular hexagons with a shaded centre',hex(103,'#fff')+hex(103/n,'#64cbb0')),[n*small,(n*n-1)*small,small*n*n,small/(n*n)]);
},'area');
register(7,'mirror','Mirror coordinates',true,()=>{
  const x=r(2,8),y=r(1,4),m=r(y+1,Math.floor((10+y)/2)),f=r(1,3);
  let body=seq(11,i=>line('M80 '+(190-i*17)+'h170M'+(80+17*i)+' 20v170','none','#cfdfdc',1)+labelAt(80+i*17,207,i)+labelAt(64,195-i*17,i)).join('');
  body+=line('M'+(80+(x-2)*17)+' '+(190-17*y)+'h34l17 17h-68Z','#a8e8d6')+'<g stroke-dasharray="5 4">'+line('M76 '+(190-m*17)+'h182','none','#b14718')+'</g>'+labelAt(304,195-17*m,'mirror')+labelAt(80+x*17+13,191-17*y,'A')+'<circle cx="'+(80+x*17)+'" cy="'+(190-y*17)+'" r="3"/>';
  return item('Reflect the shape in the dashed line, then move it '+f+' unit'+(f===1?'':'s')+' down. What is the final y-coordinate of A?',2*m-y-f,'The reflected point is the same distance above the line.','A starts at y = '+y+'. Reflect to '+(2*m-y)+', then subtract '+f+'.','',fig('A at ('+x+', '+y+'), mirror line y = '+m,body,216),[2*m-y,y-f,m+f,x]);
},'shape');
register(7,'reflex','Moving clock hands',true,()=>{
  const hr=r(1,11),min=r(1,11)*5,H=30*hr+min/2,M=6*min,d=Math.abs(H-M);
  const pos=(deg,len)=>[180+len*Math.sin(deg*Math.PI/180),100-len*Math.cos(deg*Math.PI/180)];
  const hand=(a,len,w)=>line('M180 100L'+pos(a,len).join(' '),'none','#255051',w);
  return item('At '+hr+':'+String(min).padStart(2,'0')+', what is the larger angle between the clock hands?',Math.max(d,360-d),'The short hand moves half a degree each minute.','Hour hand = '+hr+' × 30° + '+min+' × 0.5° = '+H+'°. Minute hand = '+min+' × 6° = '+M+'°. Compare the gap of '+d+'° with 360° − '+d+'° = '+(360-d)+'°.','°',fig('Clock showing '+hr+' hours '+min+' minutes','<circle cx="180" cy="100" r="96" fill="#effbf5" stroke="#266d65"/>'+seq(12,i=>{let [x,y]=pos(30*(i+1),78);return labelAt(x,y+5,i+1)}).join('')+hand(H,46,6)+hand(M,66,3)));
},'shape');
register(8,'connections','Timetable planning',true,()=>{
  const walk=r(4,14),end=r(3,12),start=r(455,595),wait=r(7,14),travel=r(23,37);
  const clock=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  let dep=[start,start+wait,start+wait+7,start+wait+12,start+wait+20];
  const use=choose([1,3]),arr=dep.map((m,i)=>m+travel+(i===2?5:0)),limit=arr[use]+end+r(0,4);
  const ans=dep[use]-walk;
  return item('It takes '+walk+' minutes to walk to Oak and '+end+' minutes from Elm to school. You must arrive at school by '+clock(limit)+'. What is the latest time you can leave home? You can board at departure time. Enter four digits, e.g. 0805.',Number(clock(ans).replace(':','')),'Subtract the final walk first. Ignore trains that do not stop at Elm.','At Elm by '+clock(limit-end)+'. Take train '+('ABCDE'[use])+' at '+clock(dep[use])+'. Leave home at '+clock(ans)+'.','',grid(['Station','A','B','C','D','E'],['Oak',...dep.map(clock)],['Elm',...arr.map((v,i)=>i===2?'–':clock(v))]));
});
register(9,'running','Cumulative totals',true,()=>{
  const a=r(4,16),b=r(3,12),c=r(2,11),d=r(6,14),e=r(2,10),vs=[a,a+b,a+b+c,a+b+c+d,a+b+c+d+e];
  return item('The chart shows running totals. What was the mean number of points scored per round in rounds 3, 4 and 5 only?',(c+d+e)/3,'Take the total after round 2 away from the final total.','('+vs[4]+' − '+vs[1]+') ÷ 3.','points',fig('Cumulative points by round: '+vs.join(', '),vs.map((v,i)=>{let h=v*133/vs[4];return line('M'+(28+i*64)+' 166v-'+h+'h42v'+h+'Z','#9de4ce')+labelAt(49+i*64,158-h,v)+labelAt(49+i*64,188,'R'+(i+1))}).join('')));
});
register(9,'sales','Two-way tables',true,()=>{
  const a=r(11,32),b=r(8,24),c=r(12,36),d=r(9,26),e=r(14,21),f=r(11,28);
  return item('The table shows items sold. How many more books than pens were sold on Tuesday?',f+20-d,'Use the totals to fill the two gaps in the Tuesday row.','Tuesday books = '+(c+f+20)+' − '+c+'. Tuesday pens = '+(a+d)+' − '+a+'. Then subtract.','',grid(['Day','Pens','Cards','Books','Total'],['Mon',a,'?',c,a+b+c],['Tue','?',e,'?',d+e+f+20],['Both',a+d,b+e,c+f+20,'?']));
});
register(11,'spinner','Spinner and die',true,()=>{
  const vs=seq(5,()=>r(1,6)),goal=r(5,10),wins=vs.filter(v=>goal-v>=1&&goal-v<=6).length;
  if(wins===0||wins===5)return null;
  const pt=(i,d)=>[180+d*Math.sin(i*Math.PI*2/5),100-d*Math.cos(i*Math.PI*2/5)];
  return item('Spin once and roll a fair die numbered 1 to 6. All five sectors are equally likely. What is the probability of a total of '+goal+'?',wins/30,'For each sector, check whether the die can make the required total.','There are 5 × 6 = 30 outcomes. '+wins+' sectors each have one matching die face.','',fig('Spinner labelled '+vs.join(', '),vs.map((v,i)=>{const [x,y]=pt(i+.5,56);return line('M180 100L'+pt(i,92)+'A92 92 0 0 1 '+pt(i+1,92)+'Z',['#ffdabb','#c0eddf','#dddafa','#fceaaf','#bdecff'][i])+labelAt(x,y+6,v)}).join('')),[wins/5,wins/6,(wins+1)/30,(wins-1)/30]);
});


register(0,'powers','Brackets and powers',true,()=>{
 const a=r(3,12),b=r(2,10),n=r(2,8);
 return item('The box is a positive number less than '+(a+b)+'. Find its value: ('+(a+b)+' − □)² + '+n*n+' = '+(a*a+n*n),b,'Undo the addition, then find the square root. The box must be less than '+(a+b)+'.','The square is '+a*a+'. Its positive root is '+a+'. Subtract '+a+' from '+(a+b)+'.');
});
register(0,'carry','Hidden digit multiplication',true,()=>{
 const a=r(2,9),b=r(1,9),c=r(1,9),product=(10*a+c)*(10*b+c);
 return item('Each diamond is the same digit. What is it?  '+a+'◆ × '+b+'◆ = '+product,c,'Which digits have squares ending in '+product%10+'? Test those possibilities.',(10*a+c)+' × '+(10*b+c)+' = '+product+'.');
});
register(1,'remaining','Fractions of different amounts',true,()=>{
 const m=r(3,6),n=r(3,8),k=r(2,12),left=(m-1)*(n-1)*k;
 return item('A club gives away 1/'+m+' of its badges, then 1/'+n+' of the badges left. It still has '+left+'. How many were there originally?',k*m*n,'Work backwards. What fraction survived the second giveaway?',left+' ÷ '+(n-1)+' × '+n+' = '+(m-1)*n*k+'. Now divide by '+(m-1)+' and multiply by '+m+'.','badges','',[left*m*n,left+(m+n)*k,(m-1)*n*k,m*(n-1)*k]);
});
register(1,'fractionGap','Missing fraction',false,()=>{
 const b=r(3,15),k=r(2,6),n=r(1,b-1);
 return item('What fraction must be added to 1/'+(b*k)+' to make '+n+'/'+b+'?',(n*k-1)/(b*k),'Write both fractions with denominator '+b*k+'.',n+'/'+b+' = '+n*k+'/'+(b*k)+'. Subtract one part.','','',[(n*k+1)/(b*k),n/(b*k),(n-1)/b,n/b]);
});
register(2,'between','Strict decimal bounds',true,()=>{
 const a=r(12,86),n=r(3,9),b=a+r(3,12);
 return item('A number has exactly two decimal places and lies strictly between '+(a/100).toFixed(2)+' and '+(b/100).toFixed(2)+'. What is the greatest possible result when it is multiplied by '+n+'?',(b-1)*n/100,'The upper endpoint is excluded. Find the largest allowed hundredth.',(b-1)/100+' × '+n,'','',[b*n/100,a*n/100,(a+1)*n/100,(b-1)/100]);
});
register(2,'ribbon','Decimal lengths',true,()=>{
 const a=r(26,68),b=r(13,39),k=r(3,11),n=k*a+b;
 return item('A roll contains '+(n/100).toFixed(2)+' m of ribbon. A pupil cuts '+k+' lengths of '+a+' cm each. How many metres remain?',b/100,'Use centimetres for the subtraction.','('+n+' − '+k+' × '+a+') ÷ 100','m','',[b,b/10,k*a/100,n/100]);
});
register(3,'sale','Undo two reductions',true,()=>{
 const a=r(4,38)*10,p=choose([10,20,30,40]),q=choose([15,25,35]),val=a*(100-p)*(100-q)/10000;
 return item('After a '+p+'% reduction, a shop takes another '+q+'% off the new price. A bag now costs £'+val.toFixed(2)+'. Find the price before either reduction.',a,'Undo the second reduction first.','£'+val.toFixed(2)+' ÷ '+(100-q)/100+' = £'+a*(100-p)/100+'. Divide by '+(100-p)/100+'.','£');
});
register(4,'ratioMove','Changing ratios',true,()=>{
 const k=r(2,12),a=r(2,6),b=r(3,9);
 return item('The ratio of red to blue beads is '+a+':'+b+'. Moving '+k+' blue beads into the red group changes it to '+(a+1)+':'+(b-1)+'. How many beads are there altogether?',(a+b)*k,'The number of parts stays the same. How large is one part?','One part changes groups, so each part is '+k+'. Multiply by '+(a+b)+'.');
});
register(5,'ticketsMix','Two ticket prices',true,()=>{
 const a=r(3,9),b=a+r(2,8),n=r(16,49),m=r(4,n-4),cost=a*(n-m)+b*m;
 return item('A theatre sells '+n+' tickets for £'+cost+'. Adults pay £'+b+' and children £'+a+'. How many child tickets were sold?',n-m,'Imagine that everyone paid the adult price.','All adults would cost £'+n*b+'. Each child saves £'+(b-a)+'. Divide the difference of £'+(n*b-cost)+' by '+(b-a)+'.','','',[m,n,n*b-cost,Math.floor(cost/b)]);
});
register(6,'pattern','Working backwards in a sequence',true,()=>{
 const a=r(6,21),b=r(2,a-1),n=r(4,6),vals=[a];
 while(vals.length<n) vals.push(vals.at(-1)*2-b);
 return item('Each term is twice the previous term minus '+b+'. Term '+n+' is '+vals.at(-1)+'. What is the first term?',a,'Undo each step by adding '+b+' before halving.','Reading backwards gives '+vals.reverse().join(', ')+'.');
});
register(8,'pace','Distance and breaks',true,()=>{
 const k=r(3,8),a=r(3,8),b=r(2,6),stop=r(6,19);
 return item('A cyclist rides '+a*k+' km in '+a*10+' minutes and rests for '+stop+' minutes. At the same riding speed she covers another '+b*k+' km. How long is the whole trip, including the rest?',(a+b)*10+stop,'How far does she ride every 10 minutes?',k+' km per 10 minutes. The second ride takes '+b*10+' minutes. Add '+a*10+', '+stop+' and '+b*10+'.','minutes');
});
register(10,'ages','Combined ages',true,()=>{
 const n=r(2,5),a=r(2,6),sum=(a+4)*n+r(3,17),adult=r(39,57),past=sum+adult-(n+1)*a;
 return item('The ages of '+n+' cousins add up to '+sum+' today. '+a+' years ago, their ages and their aunt’s age added up to '+past+'. How old will their aunt be in '+a+' years?',adult+a,'Include the aunt when counting how many people got older.','Total now = '+past+' + '+(n+1)+' × '+a+' = '+(sum+adult)+'. Subtract '+sum+' and add '+a+'.','years');
});
register(11,'passcode','Digit clues',true,()=>{
 const x=r(1,9),y=r(1,9),z=r(1,9);
 return item('A four-digit code begins with '+x+' and its third digit is '+z+'. It is even and divisible by 5. The digits total '+(x+y+z)+'. What is the code?',x*1000+y*100+z*10,'Which digit can end a multiple of both 2 and 5?','The final digit is 0. The second digit is '+(x+y+z)+' − '+x+' − '+z+' = '+y+'.');
});
register(11,'pairs','Pair combinations',true,()=>{
 const a=r(6,23),k=r(1,a-2);
 return item('A café sells '+a+' different snacks. Exactly '+k+' contain nuts. How many pairs of two different snacks include at least one with nuts? Order does not matter.',a*(a-1)/2-(a-k)*(a-k-1)/2,'Count all pairs, then remove pairs containing no nuts.','All pairs: '+a+' × '+(a-1)+' ÷ 2. Subtract '+(a-k)+' × '+(a-k-1)+' ÷ 2.');
});
register(8,'ruler','Reading a scale',false,()=>{
 const a=r(6,53),b=r(a+14,97);
 return item('How long is the ribbon on this ruler? Give the answer in centimetres.',(b-a)/10,'Read both ends. The ribbon does not start at zero.',b/10+' − '+a/10,'cm',fig('Ribbon from '+a/10+' cm to '+b/10+' cm',line('M20 62H340V109H20Z','#fff2c1')+seq(101,i=>line('M'+(20+3.2*i)+' 62v'+(i%10===0?21:i%5===0?14:8),'none','#214250',1)+(i%10?'':labelAt(20+3.2*i,102,i))).join('')+line('M'+(20+3.2*a)+' 34h'+(3.2*(b-a))+'v25h-'+(3.2*(b-a))+'Z','#71d2bb'),130),[b/10,a/10,(b-a+1)/10,(b-a-1)/10]);
});
register(4,'scaleRecipe','Scale a recipe',false,()=>{
 const n=r(5,12),p=n+r(2,8),g=r(12,29);
 return item('The recipe makes '+n+' muffins. How much flour is needed to make '+p+' muffins?',g*p,'Start with the flour for one muffin.',g*n+' ÷ '+n+' = '+g+' g. Multiply by '+p+'.','g',grid(['Ingredient','Amount'],['Flour',n*g+' g'],['Butter',n*10+' g'],['Milk',n*14+' ml']),[n*g,p*10,p*14,g]);
});


function shuffle(xs){
  const a=xs.slice();
  for(let i=a.length-1;i>0;i--){let j=r(0,i);[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
function answerText(v,q){
  if(q.correct)return q.correct;
  if(q.id==='focus-prime')return primeList(v).join(' × ');
  if(q.id==='connections')return String(v).padStart(4,'0');
  if(q.unit==='£')return '£'+v.toFixed(2);
  if(!Number.isInteger(v) && (q.t===1||q.id==='spinner'||q.id==='probability'||Math.abs(v*10000-Math.round(v*10000))>1e-7)){
    for(let d=2;d<=1500;d++)if(Math.abs(Math.round(v*d)-v*d)<1e-8)return Math.round(v*d)+'/'+d;
  }
  return String(Number(v.toFixed(8)));
}
function markValue(q,value){
  if(q.correct)return value===q.correct?1:value?0:NaN;
  let raw=String(value).trim();
  if(q.id==='focus-team40'){
    const hm=raw.match(/^(\d+)\s*(?:h(?:ours?)?|:)\s*([0-5]?\d)\s*(?:m(?:in(?:utes?)?)?)?$/i);
    if(hm)return 60*Number(hm[1])+Number(hm[2]);
  }
  if(q.id==='focus-prices39'&&/^£\d+(?:\.\d{1,2})?$/.test(raw))return Math.round(100*Number(raw.slice(1)));
  if(q.id==='focus-prime')return readProduct(raw);
  if(q.id==='connections'&&!/^\d{1,2}:?[0-5]\d$/.test(raw))return NaN;
  if(q.id==='connections')raw=raw.replace(/^(\d\d?):([0-5]\d)$/,'$1$2');
  if(raw.includes(',')&&!/^£?\d{1,3}(,\d{3})+(\.\d+)?$/.test(raw))return NaN;
  return parseAnswer(raw,q.unit);
}
function withChoices(q){
  const a=q.ans;
  const step=Number.isInteger(a)?1:q.t===2?.1:.01;
  let ds=[...(q.distractors||[])];
  if(q.id==='decimalMultiply')ds.push(a/10,a*10,a*100,a/100);
  if(q.id==='order')ds.push(a+2,a-2);
  if(q.id==='round')ds.push(a+100,a-100,a+50,a-50);
  if(!Number.isInteger(a)&&(q.t===1||q.id==='probability')){
    let [n,d]=answerText(a,q).split('/').map(Number);
    if(d)ds.push((n+1)/d,(n-1)/d,n/(d+1),n/(d+2));
  }
  if((q.id==='probability'||q.id==='spinner')&&ds.length)ds=ds.filter(x=>x>=0&&x<=1);
  const offset=r(1,4);
  ds.push(...seq(5,i=>a+(i-offset)*step),a*2,a/2,a+step*5,a+6*step,a+7*step);
  let opts=[a];
  for(let x of ds){
    if(opts.length===5)break;
    if(!Number.isFinite(x)||x<0&&a>=0||q.unit==='£'&&Math.abs(x*100-Math.round(x*100))>1e-6)continue;
    const val=markValue(q,answerText(x,q));
    if(!Number.isFinite(val)||opts.some(y=>Math.abs(y-val)<1e-8))continue;
    opts.push(val);
  }
  if(opts.length===5)q.choices=shuffle(opts.map(x=>answerText(x,q)));
  return q;
}
function build(spec){
  for(let k=0;k<80;k++){
    const x=spec.make();
    if(x && Number.isFinite(x.ans))return {...x,t:spec.t,id:spec.id,adv:spec.adv,level:spec.adv?2:1,skill:spec.name};
  }
  throw Error('Could not generate '+spec.name);
}
function report(rows){
  const n=rows.length,first=rows.filter(x=>x.score===2).length,second=rows.filter(x=>x.score===1).length;
  const seconds=rows.reduce((s,x)=>s+(x.seconds||0),0);
  const timed=rows.filter(x=>x.seconds!=null);
  return {n,first,second,miss:n-first-second,score:2*first+second,pct:n?Math.round(first/n*100):null,seconds,avg:timed.length?Math.round(seconds/timed.length):null};
}
function focusAreas(rows){
  const groups=new Map();
  for(let x of rows){
    let k=x.id||x.t+'_'+x.adv;
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(x);
  }
  return Array.from(groups.values(),g=>{
    const last=g.at(-1),s=report(g.slice(-6));
    return {...s,id:last.id,t:last.t,adv:last.adv,priority:(s.miss*2+s.second)/(s.n+2)+(2-last.score)*.32};
  }).filter(x=>x.priority>0).sort((a,b)=>b.priority-a.priority);
}
// Keep a balanced core, then use recent first-try errors for a few flexible slots.
function makeSet({count=12,seen=new Set(),recent=[],review=null,adaptive=true,rotation={}}={}){
  const used=new Set(),keys=new Set(),list=[];
  const focus=adaptive?focusAreas(recent):[];
  const prior=new Set(recent.slice(-30).map(x=>x.id));
  function put(adv,pred=()=>true,preferred){
    let options=shuffle(bank.filter(b=>b.adv===adv&&!used.has(b.id)&&pred(b)));
    options.sort((a,b)=>Number(prior.has(a.id))-Number(prior.has(b.id)));
    const usedFamilies=new Set(list.map(q=>families.get(q.id)).filter(Boolean));
    options.sort((a,b)=>Number(usedFamilies.has(families.get(a.id)))-Number(usedFamilies.has(families.get(b.id))));
    if(preferred)options.sort((a,b)=>Number(b.id===preferred)-Number(a.id===preferred));
    let fallback;
    for(let i=0;i<18;i++)for(const b of options){
      let q=varied(b,rotation),k=questionKey(q);
      if(keys.has(k))continue;
      if(!seen.has(k)){reserve(q,k);return true}
      fallback??=[q,k];
    }
    if(fallback&&!review&&!['volume','area'].includes(byId.get(fallback[0].id).tag)){
      const alt=shuffle(bank.filter(b=>b.adv===adv&&!used.has(b.id)&&!b.tag&&(![1,2,10].includes(fallback[0].t)||b.t===fallback[0].t)));
      for(const b of alt){
        let q=varied(b,rotation),k=questionKey(q);
        if(!seen.has(k)&&(!fallback[0].visual||q.visual)){reserve(q,k);return true}
      }
    }
    if(fallback){reserve(...fallback);return true}
    return false;
  }
  function reserve(q,k){advance(rotation,q);used.add(q.id);keys.add(k);seen.add(k);list.push(q)}
  if(review){
    for(let x of review){
      const b=byId.get(x.id);
      if(b&&used.has(b.id))continue;
      put(b?.adv??!!x.adv,s=>s.t===x.t,b?.id);
      if(list.length===10)break;
    }
  }else{
    const core=[0,1,2,3,4,5,6,8,9,10,11];
    if(count===18&&Math.random()<.4)core.splice(r(4,8),1,7);
    put(false,b=>b.tag==='area');
    put(false,b=>b.tag==='volume');
    for(let t of [1,2,10,...shuffle(core.filter(x=>![1,2,10].includes(x)))].slice(0,Math.min(11,28-count)))put(false,b=>b.t===t);
    put(true,b=>['tiles','mirror','reflex','scaleArea','reverseRectangle','fill','packing','composite'].includes(b.id));
    put(true,b=>b.id==='connections'||b.id==='sales'||b.id==='running');
    put(true,b=>['remaining','sale','ratioMove','ticketsMix','ages','spinner','v13-reverseFraction'].includes(b.id));
    let targeted=0;
    const left=adv=>(adv?count:30-count)-list.filter(x=>x.adv===adv).length;
    for(let f of focus){
      if(targeted>=4)break;
      const s=byId.get(f.id),adv=s?.adv??!!f.adv;
      if(!left(adv)||used.has(f.id))continue;
      if(put(adv,b=>b.t===f.t,f.id))targeted++;
    }
    for(let adv of [true,false]){
      for(let t of shuffle(core)){
        if(!left(adv))break;
        if(!list.some(x=>x.adv===adv&&x.t===t)&&Math.random()<.76)put(adv,b=>b.t===t);
      }
      while(left(adv)>0)if(!put(adv))throw Error('No available template');
    }
  }
  const order=shuffle(list);
  let mc=0;
  const candidates=order.filter(x=>x.id!=='connections');
  candidates.sort((a,b)=>Number(!!b.distractors.length)-Number(!!a.distractors.length));
  for(let q of candidates){
    if(mc>=Math.ceil(order.length*.4))break;
    if(withChoices(q).choices)mc++;
  }
  order.forEach(q=>delete q.distractors);
  if(!review){
    const regular=order.filter(x=>!x.adv),stretch=order.filter(x=>x.adv);
    // Interleave challenge questions to keep the final section manageable.
    return seq(30,i=>Math.floor((i+1)*count/30)>Math.floor(i*count/30)?stretch.pop():regular.pop());
  }
  return order;
}

// Extra practice is deliberately separate from the daily blueprint.
const drills=[];
function drill(t,slug,name,make,adv=true){
 const spec={id:'focus-'+slug,t,name,make,adv};
 drills.push(spec);byId.set(spec.id,spec);
}
function primeList(n){
 const ps=[];
 for(let i=2;i<=n;i++)while(n%i===0){ps.push(i);n/=i}
 return ps;
}
function readProduct(raw){
 let n=1;
 for(const part of raw.split(/[xX×*·]/)){
   const m=part.trim().match(/^(\d{1,4})(?:\s*\^\s*([1-9]))?$/);
   if(!m)return NaN;
   const p=Number(m[1]);
   if(p<2||primeList(p).length!==1)return -1;
   n*=p**Number(m[2]||1);
 }
 return n;
}
drill(6,'prime','Prime factorisation',()=>{
 const n=r(25,240),ps=primeList(n);
 if(ps.length<3)return null;
 return item('Write '+n+' as a product of prime numbers. Use ×, x or * between factors. You may use powers such as 2^3.',n,'Divide by the smallest prime that fits. Repeat until every factor is prime.',n+' = '+ps[0]+' × '+n/ps[0]+'. Keep splitting composite factors until you have '+ps.join(' × ')+'.');
},false);
drill(6,'parity','Odd and even sums',light=>{
 const n=light?r(6,40):r(100,1500),a=choose([1,1,1,r(2,31)]),b=a+2*n-1;
 const who=a%2?'even':'odd';
 return item('Use all whole numbers from '+a+' to '+b+' inclusive. How much larger is the sum of the '+who+' numbers than the sum of the '+(a%2?'odd':'even')+' numbers?',n,'Pair neighbouring numbers. Which number in each pair is bigger?', 'Pair '+a+' with '+(a+1)+', and so on. Each pair adds 1 to the difference. There are ('+b+' − '+a+' + 1) ÷ 2 = '+n+' pairs.');
});
drill(6,'digits','Counting digits',()=>{
 const a=r(105,925),b=a+r(24,68),d=choose([Math.floor(b/100),Math.floor(b/10)%10,r(0,9)]);
 const counts=[1,10,100].map(place=>seq(b-a+1,i=>Math.floor((a+i)/place)%10).filter(x=>x===d).length);
 const total=counts.reduce((x,y)=>x+y);
 return item('A pupil writes every number from '+a+' to '+b+' inclusive. How many times is the digit '+d+' written altogether?',total,'Count the units, tens and hundreds separately. One number can contribute twice or even three times.','Units, tens and hundreds respectively give '+counts.join(' + ')+' = '+total+'.');
});
drill(5,'reverse','Reversed digits',()=>{
 const a=r(1,8),b=r(a+1,9),sum=11*(a+b),gap=9*(b-a),big=r(0,1);
 return item('A two-digit number and the number made by reversing its digits add up to '+sum+'. Their difference is '+gap+'. Find the '+(big?'larger':'smaller')+' number.',big?10*b+a:10*a+b,'Remove the difference from the total to leave two copies of the smaller number.','('+sum+' − '+gap+') ÷ 2 = '+(10*a+b)+'. Reverse the digits to get '+(10*b+a)+'.');
});
drill(5,'machines','Two number machines',light=>{
 const m=light?2:r(2,4),d=light?2:r(2,4),k=r(3,16),n=k*d,gap=(m*d-1)*k,a=r(2,gap-2),b=gap-a;
 return item('Two machines start with the same number. One multiplies it by '+m+' then subtracts '+a+'. The other divides it by '+d+' then adds '+b+'. Both give the same result. Find the starting number.',n,'Call the starting number x. Multiply both outputs by '+d+' to remove the division.','Split the start into '+d+' shares. The first machine has '+m*d+' shares before subtracting and the second has 1 before adding. The gap is '+a+' + '+b+' = '+gap+'. Divide by '+(m*d-1)+' to get '+k+' per share, then multiply by '+d+'.');
});
drill(3,'balance','Reverse percentages',light=>{
 const p=choose(light?[10,20,25,50]:[15,30,35,40,45,60,75]),k=r(2,32),left=k*(100-p);
 const story=choose([['A club spends','on equipment'],['A charity spends','on supplies'],['A school spends','on books']]);
 return item(story[0]+' '+p+'% of its budget '+story[1]+'. It has £'+left+' left. How much did it spend?',k*p,'The money left represents '+(100-p)+'%, not the original budget.','£'+left+' ÷ '+(100-p)+' = £'+k+' for 1%. Multiply by '+p+' to find the amount spent.','£','',[left*p/100,k*100,left,k*(100+p)]);
});
drill(4,'race','Head-start races',()=>{
 const m=r(2,5),k=r(5,40),gap=k*(m-1),sport=choose(['run','swim','cycle']),fast=r(0,1);
 return item('Lea and Sam '+sport+' at steady speeds. Lea is '+m+' times as fast as Sam. Sam starts '+gap+' m closer to the finish. They start at the same time and finish together. How far does '+(fast?'Lea':'Sam')+' '+sport+'?',fast?k*m:k,'Equal times mean the distances are in the same ratio as the speeds.','The lead covers '+(m-1)+' equal parts. Sam covers '+gap+' ÷ '+(m-1)+' = '+k+' m. Lea covers '+k+' × '+m+' = '+k*m+' m.','m');
});
drill(11,'ways','Coin combinations',()=>{
 const coins=choose([[1,2,5],[1,2,10],[1,5,10],[1,2,5,10],[2,5,10]]),n=r(coins.at(-1)+1,25);
 const dp=Array(n+1).fill(0);dp[0]=1;
 for(const c of coins)for(let i=c;i<=n;i++)dp[i]+=dp[i-c];
 const c=coins.at(-1);
 return item('How many ways can you make exactly '+n+'p using only '+coins.map(x=>x+'p').join(', ')+' coins? You may use any number of each coin. Order does not matter.',dp[n],'Group the possibilities by the number of '+c+'p coins, starting with none.','For 0 to '+Math.floor(n/c)+' of the '+c+'p coins, the numbers of ways to make the rest are '+seq(Math.floor(n/c)+1,i=>{const k=n-i*c;return dp[k]-(dp[k-c]||0)}).join(' + ')+'. Count each combination once.');
});
function coinMax(a,b,cap,goal){
 let best=0,pair;
 for(let i=0;i*a<=cap;i++)for(let j=0;i*a+j*b<=cap;j++){
   let total=i*a+j*b;
   if(total<=best)continue;
   let possible=false;
   for(let u=0;u<=i&&u*a<=goal;u++)if((goal-u*a)%b===0&&goal-u*a<=j*b){possible=true;break}
   if(!possible){best=total;pair=[i,j]}
 }
 return [best,pair];
}
drill(11,'limit','Avoid an exact payment',()=>{
 const [a,b]=choose([[20,10],[50,20],[100,50],[10,5],[20,5],[5,2]]),cap=r(3,6)*a+r(0,3)*b,goal=r(1,Math.floor(cap/b)-1)*b;
 const [best,[i,j]]=coinMax(a,b,cap,goal);
 if(best<goal)return null;
 const coin=x=>x===100?'£1':x+'p';
 return item('A purse holds at most '+cap+'p, using only '+coin(a)+' and '+coin(b)+' coins. Either kind may be absent. What is the greatest total in pence if no selection of these coins can make exactly '+goal+'p?',best,'Try totals from the limit down. For each total, test every possible number of larger coins.','One solution is '+i+' × '+coin(a)+' + '+j+' × '+coin(b)+'. '+(cap===best?'This reaches the limit.':'Every higher attainable total up to '+cap+'p forces a combination worth '+goal+'p.')+' Check by trying 0 to '+i+' large coins towards the payment.','p');
});
drill(7,'rect','Smallest tiled perimeter',()=>{
 const n=r(3,9)*r(4,12),s=r(2,8);let a=Math.floor(Math.sqrt(n));while(n%a)a--;
 const b=n/a;
 return item('Arrange all '+n+' square tiles of side '+s+' cm in a rectangular grid with no gaps or overlaps. What is the smallest possible perimeter?',2*(a+b)*s,'List pairs of factors of '+n+'. Which pair is closest together?','Use '+a+' rows of '+b+' tiles. The sides are '+a*s+' cm and '+b*s+' cm. Double their sum.','cm',fig('One square tile of side '+s+' cm',line('M130 16H230V116H130Z','#c6efdf')+labelAt(180,72,'1 tile')+labelAt(180,138,s+' cm'),150));
});
drill(7,'squares','Counting hidden squares',()=>{
 const w=r(3,7),h=r(2,Math.min(5,w)),x=r(1,w-1),y=r(1,h-1),u=Math.min(300/w,190/h),left=180-u*w/2;
 const counts=seq(h,i=>(w-i)*(h-i));
 const visual=fig(w+' columns, '+h+' rows. One extra unit square centred at a grid crossing.',
 seq(w+1,i=>line('M'+(left+i*u)+' 10v'+u*h)).join('')+seq(h+1,i=>line('M'+left+' '+(10+i*u)+'h'+u*w)).join('')+
 line('M'+(left+(x-.5)*u)+' '+(10+(y-.5)*u)+'h'+u+'v'+u+'h-'+u+'Z'),u*h+20);
 return item('How many complete squares of all sizes are in the diagram? Count overlapping squares too.',counts.reduce((a,b)=>a+b)+5,'Work from the smallest grid squares to the largest. Then inspect the extra square at the crossing.','The original grid gives '+counts.join(' + ')+' squares. Add the extra square itself and the four smaller squares inside it.','squares',visual);
});
function station(area){
 const a=r(15,24),b=r(6,10),c=r(5,9),d=r(6,10),e=r(6,11),f=r(7,13),w=a+b,h=c+d+e;
 const diagram=fig('Stepped floor plan. Top, drop, step, right side, inner drop and bottom are '+[a,c,b,d,e,f].join(', ')+' metres.',
 line('M42 30H224V85H304V148H141V220H42Z','#d5f4eb')+
 labelAt(133,21,a+' m')+labelAt(200,62,c+' m')+labelAt(264,76,b+' m')+labelAt(328,121,d+' m')+labelAt(166,189,e+' m')+labelAt(91,241,f+' m'),250);
 const place=choose(['station','museum','library','sports centre']);
 return item('This is the floor plan of a '+place+'. Calculate its '+(area?'area.':'outside perimeter.'),area?a*c+w*d+f*e:2*(w+h),area?'Split the plan into three horizontal rectangles.':'All rightward lengths together equal all leftward lengths. Do the same vertically.',area?'Top, middle and bottom strips give '+a+' × '+c+' + '+w+' × '+d+' + '+f+' × '+e+'.':'Width = '+a+' + '+b+' = '+w+'. Height = '+c+' + '+d+' + '+e+' = '+h+'. Double their sum.',area?'m²':'m',diagram);
}
drill(7,'planP','Stepped perimeters',()=>station(false));
drill(7,'planA','Stepped areas',()=>station(true));
drill(8,'whole','Packing whole cubes',light=>{
 const k=r(3,7),dims=[r(3,6)*k+(light?0:r(1,k-1)),r(3,8)*k,r(3,7)*k],counts=dims.map(x=>Math.floor(x/k));
 return item('How many '+k+' cm cubes fit in this box in straight rows, with faces parallel to the sides?',counts.reduce((a,b)=>a*b),'Count whole cubes along each edge separately.',dims.map((v,i)=>v+' ÷ '+k+' fits '+counts[i]+(v%k?' with '+v%k+' cm left':' exactly')).join('. ')+'. Multiply '+counts.join(' × ')+'.','cubes',cuboid(...dims));
});
drill(5,'input','Two-input rules',light=>{
 const a=r(3,12),b=r(8,18),k=r(1,3),v=a*(b-k);if(b===15)return null;
 return item('The machine subtracts a fixed number from B and multiplies the result by A. Find the missing '+(light?'output.':'input A.'),light?v:a,'Divide the first output by A. Compare that with B.','Subtract '+k+' from B. So '+(light?a+' × ('+b+' − '+k+')':v+' ÷ ('+b+' − '+k+')')+' gives the missing value.','',grid(['A','B','Output'],[5,15,5*(15-k)],[4,7,4*(7-k)],[light?a:'?',b,light?'?':v]));
});
drill(10,'fare','Cheapest taxi mix',light=>{
 const n=r(light?12:26,light?24:48),p=r(9,15),b=p+r(1,4);
 let opts=seq(Math.ceil(n/7)+1,i=>{let j=Math.max(0,Math.ceil((n-i*7)/5));return [i*b+j*p,i,j]}),[cost,i,j]=opts.slice().sort((a,b)=>a[0]-b[0])[0];
 return item('A 7-seat taxi costs £'+b+' and a 5-seat taxi costs £'+p+'. What is the least it costs to carry '+n+' people in one trip? Empty seats are allowed.',cost,'Try each possible number of bigger taxis. Round up for the smaller taxis.','Starting with zero large taxis, the totals in pounds are '+opts.map(x=>x[0]).join(', ')+'. The cheapest uses '+i+' large and '+j+' small.','£');
});
drill(9,'average','Changing a mean',light=>{
 const n=r(3,9),a=r(2,9),b=a+(light?1:r(2,4));
 return item('The mean score after '+n+' games is '+a+'. How many points in the next game would raise the mean to '+b+'?',b*(n+1)-a*n,'How many games will there be after the next one?','Current total = '+n+' × '+a+'. New total = '+(n+1)+' × '+b+'. Subtract '+n*a+' from '+(n+1)*b+'.');
});
drill(11,'merge','Sum times difference',light=>{
 const a=r(6,light?12:22),b=r(1,a-1),c=(a+b)*(a-b);
 return item('Merge two numbers by multiplying their sum by their positive difference. '+(light?'Merge '+a+' and '+b+'.':'Which positive whole number smaller than '+a+' merges with '+a+' to give '+c+'?'),light?c:b,'For example, merging 3 and 1 gives 4 × 2.','('+a+' + '+b+') × ('+a+' − '+b+') = '+(a+b)+' × '+(a-b)+' = '+c+'. '+(light?'':'You can also subtract '+c+' from '+a+' squared, then take the square root.'));
});
drill(11,'coverage','Make every amount',light=>{
 const n=r(light?6:30,light?29:99),coins=[];let reach=0;
 while(reach<n){let c=[50,20,10,5,2,1].find(x=>x<=reach+1);coins.push(c);reach+=c}
 return item('What is the fewest UK coins you need so you can pay any one amount from 1p to '+n+'p exactly? You can reuse the collection for each test.',coins.length,'Start with 1p. If you can make everything through 3p, the next coin cannot exceed 4p.','To cover as far as possible without a gap, take the largest coin at most 1p above the total so far. In pence use '+coins.join(', ')+'. This covers through '+reach+'p.');
});
drill(4,'chase','Catching up',light=>{
 let speed=r(2,9),t=r(3,15)*2,g=r(1,6)+(light?0:.5);
 return item('A runner is '+g*t+' m ahead and runs at '+speed+' m/s. A cyclist catches up in '+t+' seconds. What is the cyclist’s steady speed?',speed+g,'Find the extra distance the cyclist travels each second.','Close the gap at '+g*t+' ÷ '+t+' = '+g+' m/s. Add the runner’s '+speed+' m/s.','m/s');
});
drill(7,'notch','Indented outlines',light=>{
 let w=r(20,36),h=r(16,26),a=light?0:r(2,4),b=r(3,7);
 let path='M52 30H308V180H241v-'+b*9+'H145v'+b*9+'H52Z';
 if(a)path=path.slice(0,-1)+'V122h'+a*10+'V78H52Z';
 return item('Find the perimeter in metres. All corners are right angles.',2*(w+h+a+b),'Trace the outside rectangle. Each notch adds a trip in and back.','The rectangle gives 2 × ('+w+' + '+h+'). Add twice the depth of each cut, '+2*(a+b)+' m in total.','m',fig('Rectangular plot with square-cornered cuts',line(path,'#d8f6ec')+labelAt(180,21,w+' m')+labelAt(332,110,h+' m')+labelAt(195,190-b*4,b+' m')+(a?labelAt(52+a*5,68,a+' m'):'')));
});
drill(7,'sides','Recover rectangle sides',light=>{
 const a=r(3,12),b=a+r(1,9);
 return item('A rectangle has area '+a*b+' cm² and '+(light?'shorter side '+a+' cm.':'perimeter '+2*(a+b)+' cm.')+' Find its longer side.',b,'The two side lengths multiply to give the area.','The sides '+a+' and '+b+' multiply to '+a*b+' and add to '+(a+b)+', half the perimeter.','cm',fig('Rectangle with unknown longer side',line('M65 15H295V115H65Z','#ceece9')+labelAt(180,71,a*b+' cm²')+labelAt(180,136,'? cm'),150));
});
drill(6,'remainders','Common remainders',light=>{
 let d=shuffle([3,4,5,6,7,8,9]).slice(0,light?2:3),m=d.reduce((a,b)=>a*b/gcd(a,b)),k=r(1,Math.min(...d)-1);
 let v=Math.ceil((10-k)/m)*m+k;
 return item('Find the smallest whole number of at least 10 that leaves remainder '+k+' when divided by each of '+d.join(', ')+'.',v,'Take away the common remainder first.','The first positive common multiple is '+m+'. Use the first multiple that reaches 10 after adding '+k+', giving '+(v-k)+' + '+k+'.');
});
drill(7,'equal','Two equal angles',light=>{
 const a=r(15,55)*2,z=(180-a)/2;
 return item('Find angle z in this triangle.',z,'Add both equal angles before dividing by two.','The two equal angles share 180° − '+a+'° = '+2*z+'°. Divide by 2.','°',fig('Isosceles triangle with two angles marked z',line('M40 164L180 10L320 164Z','#daf3f1')+labelAt(180,53,a+'°')+labelAt(79,153,'z')+labelAt(281,153,'z'),180));
});
drill(2,'places','Counting thousandths',light=>{
 let n=light?r(12,99)*100:r(101,999)*10;
 return item('How many thousandths make '+n/1000+'?',n,'A thousandth is 0.001.','One whole holds 1,000 thousandths. Multiply '+n/1000+' by 1,000.');
});
drill(5,'blocks','Number towers',light=>{
 const k=r(2,5),t=r(7,19),a=r(2,t*k-2),b=t*k-a;
 return item('Add the two base numbers and divide by the same whole number in each tower to get its top. Find x.',light?t:a,'Divide a known base total by its top to find the rule.','The first base adds to '+6*k+', so divide by '+k+'. '+(light?'('+a+' + '+b+') ÷ '+k:'Multiply '+t+' by '+k+' and subtract '+b)+'.','',fig('Three number towers',[[5,k*6-5,6],[3,k*8-3,8],[light?a:'x',b,light?'x':t]].map(([u,v,w],i)=>'<g transform="translate('+(60+i*120)+' 58)">'+line('M-44 0H44V42H-44ZM0 0V42M-22 0V-42H22V0','#dbf7ef')+labelAt(-22,27,u)+labelAt(22,27,v)+labelAt(0,-14,w)+'</g>').join(''),115));
});
drill(5,'sub','Linked equations',light=>{
 const d=r(3,40)*(light?1:3),c=r(3,55),k=light?1:r(2,4),b=c+d;
 return item('b + '+(k===1?'':k)+'c = '+(b+k*c)+' and c = b − '+d+'. Find b.',b,'Replace c with a copy of b minus '+d+'.','Add '+d*k+' to both sides after substitution. Then '+(k+1)+' copies of b equal '+b*(k+1)+'. Divide by '+(k+1)+'.');
});
drill(10,'bath','Filling and leaking',light=>{
 const out=r(2,6),net=r(3,8)*2,start=r(8,22),time=r(3,9)+(light?0:.5),cap=start+time*net;
 return item('A bath fills at '+(net+out)+' litres per minute and loses '+out+' litres per minute. How many minutes until full?',time,'Subtract the water lost each minute. How many litres are still needed?', 'Space left = '+cap+' − '+start+' = '+(cap-start)+' litres. Gain = '+net+' litres per minute. Divide the space by the gain.','minutes',fig('Bath with water level',line('M25 20V135H200V20')+line('M27 133h171v-'+110*start/cap+'h-171Z','#8dd5ff','#8dd5ff')+labelAt(269,26,cap+' L full')+labelAt(269,135-110*start/cap,start+' L now'),150));
});
drill(7,'clock','Smaller clock angle',()=>{
 const q=byId.get('reflex').make();q.q=q.q.replace('larger','smaller');q.ans=360-q.ans;return q;
});
drill(2,'scaleFact','Scaling known facts',light=>{
 let a=r(21,96),b=r(22,93),p=a*b;
 let [exp,v,s]=choose(light?[[a+' × '+b/10,p/10,'Divide the given product by 10.'],[a*100+' × '+b*100,p*10000,'Multiply the product by 100 twice.']]:[[p/10+' ÷ '+b*10,a/100,'Start with product ÷ second factor. The dividend shrank tenfold and the divisor grew tenfold, so divide the first factor by 100.'],[p*10+' ÷ '+a/10,b*100,'Scale both parts of the division by 10. Now divide 100 times the product by the first factor.']]);
 return item('Given '+a+' × '+b+' = '+p+', calculate '+exp+'.',v,'Track each factor of ten separately.',s);
});
drill(11,'symbols','Symbol codes',light=>{
 const p=choose([5,7,9,11]),a=r(1,4),b=r(0,4),total=p*a+b*2;
 const diamond=(x,c,d,v)=>'<g transform="translate('+x+' 57)">'+line('M-55 0L0 -48L55 0L0 48ZM-55 0H55','#e1f5f1')+labelAt(0,-7,'×'.repeat(c))+labelAt(0,19,'•'.repeat(d))+labelAt(0,69,v)+'</g>';
 return item('Each symbol has a fixed value. '+(light?'What is the last diamond worth?':'Make '+total+' with at most four of each symbol. How many crosses must you use?'),light?total:a,'Find the value of one cross from the pair.','A cross is '+p+' and a dot is 2. '+a+' × '+p+' + '+b+' × 2 = '+total+'.','',fig('Diamond code',diamond(60,0,1,2)+diamond(180,2,0,2*p)+diamond(300,light?a:0,light?b:0,light?'?':total),140));
});
drill(5,'tilesX','Equivalent tile expressions',light=>{
 let w=r(3,8),h=r(2,5),n=w*h-1,k=r(1,Math.floor(n/3)),m=n-3*k;
 const tile=(x,y)=>line('M'+x+' '+y+'h22v22h-22Z','#d5f4eb');
 const image=seq(n,i=>tile(15+i%w*22,12+Math.floor(i/w)*22)).join('')+tile(225,32)+tile(278,32)+tile(300,32)+tile(278,54)+labelAt(236,99,'x')+labelAt(300,99,'y')+labelAt(15+w*11,h*22+33,'S');
 return item('Compare areas. '+(light?'S = '+k+'y + ?x.':'S = '+m+'x + ?y.')+' Find the missing coefficient.',light?m:k,'Count the squares in S. One y covers three x squares.','S has '+n+' units. '+k+' lots of y use '+3*k+' units, leaving '+m+' singles.','',fig('S, a single tile x and an L-shaped piece y',image,160));
});
function wordChoice(q,answer,options){q.correct=answer;q.choices=shuffle(options);return q}
drill(2,'compare','Compare fractions and percentages',light=>{
 let a=r(2,97),b=a+choose([-1,0,1]),den=light?100:1000;
 return wordChoice(item('Choose the sign for '+(light?a+'%':a/10+'%')+'  □  '+(light?b/den:b+'/'+den)+'.',1,'Convert both to decimals.','Compare '+a/den+' and '+b/den+' after dividing the percentage by 100.'),a===b?'=':a>b?'>':'<',['<','=','>']);
});
drill(7,'quads','Quadrilateral names',light=>{
 const l=r(4,26),i=r(0,3),names=['Rhombus','Trapezium','Rectangle','Square'],desc=['four equal sides and no right angles','exactly one pair of parallel sides','four right angles and unequal adjacent sides','four equal sides and four right angles'][i];
 const path=['M80 80L180 20L280 80L180 140Z','M55 140L110 20H230L305 140Z','M70 30H290V135H70Z','M120 20H240V140H120Z'][i];
 return wordChoice(item('A quadrilateral has '+desc+'. Its bottom '+(i===0?'right ':'')+'edge measures '+l+' cm. Choose its most precise UK name.',1,'Check parallel sides, equal sides and right angles.','The defining clues are '+desc+'. The side length does not change its name.','',fig('Quadrilateral',line(path,'#d5f4eb')+labelAt(180,164,l+' cm'),178)),names[i],names);
});
const starters={
 prime:'Try splitting off 2, 3 or 5 first.',parity:'Draw pairs like (1, 2), (3, 4). What is each difference?',digits:'Make three columns for hundreds, tens and ones.',reverse:'Draw two equal bars and add a short extra piece to one.',machines:'Draw one bar for the start. Split it into the number of parts in the division.',balance:'Start with 100 squares. Cross out the percentage spent.',race:'Draw one bar for Sam and several equal bars for Lea.',ways:'List combinations with no large coins first.',limit:'Try using only the bigger coin first.',rect:'Start a table of rows and columns.',squares:'Count the four tiny squares in the middle first.',planA:'Draw a horizontal line at each step.',planP:'Find the full width from the top and the step.',clock:'Start at 12. Each hour mark is 30°.',equal:'A triangle’s angles add to 180°.',whole:'Write three divisions, one for each edge.',notch:'Ignore the cuts at first. Find the outer width and height.',bath:'Write down how much water goes in and how much leaves in one minute.',chase:'The lead is the extra distance to cover.',average:'Multiply the old average by the number of games already played.',fare:'Try all small taxis, then replace one at a time.',coverage:'Start with 1p, then add 2p. Which amounts can you make?',input:'Compare the output with A × B.',merge:'Write a plus bracket and a minus bracket.',sides:'Area is length times width.',remainders:'Write the times tables side by side.',places:'A whole is 10 tenths. Each tenth is 100 thousandths.',blocks:'Add the first two bottom numbers.',sub:'Think of b as a bar and c as a shorter bar.',scaleFact:'Compare the new factors with the original ones.',symbols:'Look for a diamond with just one symbol.',tilesX:'Count a full rectangle, then subtract the missing tile.',compare:'Percent means out of 100.',quads:'A square must have four equal sides and four right angles.'
};
function revisionItem(spec,light,used,seen,rotation={}){
 let best;
 for(let i=0;i<100;i++){
   const q=varied(spec,rotation,light),key=questionKey(q);
   if(used.has(key))continue;
   best=q;if(!seen.has(key))break;
 }
 if(!best)return null;
 advance(rotation,best);
 const key=questionKey(best);used.add(key);seen.add(key);
 if(spec.id.startsWith('focus-')){
   best.tier=light?'Lighter':'Harder';
   if(light)best.guide||=best.starter||starters[spec.id.slice(6)];
 }else best.origin='Daily Quest';
 return best;
}
function makeDrill(group,n,seen=new Set(),tier='mixed',weights={},daily=[],rotation={}){
 if(group==='p5')n=7;
 const specs=group==='p5'?p5Ids.map(id=>byId.get(id)):group==='paper'?paperIds.map(id=>byId.get('focus-'+id)):group==='speed'?speedMix(n,weights,rotation):group==='mixed'?drills:drills.filter(b=>b.id===group);
 if(!specs.length||(group!=='p5'&&![5,10,15,20].includes(n)))throw Error('Invalid practice selection');
 const used=new Set(),pool=shuffle(specs).sort((a,b)=>(weights[b.id]||0)-(weights[a.id]||0));
 if(group==='p5'||group==='speed'||group==='paper')pool.splice(0,pool.length,...specs);
 if(group==='mixed'){
   const graph=pool.findIndex(s=>speedSkills.graph.includes(s.id));
   if(graph>=4)pool.splice(2,0,pool.splice(graph,1)[0]);
 }
 // Rotate five structures per level, independently of the Lighter / Harder switch.
 const eqGroup=equationIds.includes(group),eqRound=rotation?.[group+'Round']||0;
 let turn=0,productBlock;
 const qs=seq(n,i=>{
   if(group==='mixed'&&i%5===4&&daily.length){
     const spec=daily[Math.floor(i/5)%daily.length];
     const q=revisionItem(spec,false,used,seen,rotation);if(q)return q;
   }
   const light=tier==='lighter'||tier==='mixed'&&turn%2===0;
   let spec=pool[turn++%pool.length];
   if((group==='p5'&&!rotation?.p5Seen)||(group==='paper'&&i<5&&!rotation?.paperSeen)){
     const original=spec;
     spec={...original,make:()=>original.make(light,true)};
   }
   const isStory=group==='focus-eqStory';
   if(group==='focus-facts23'){
     const part=i%5;
     if(part===0){
       // Regenerate the whole family if any part was seen, so the fact stays fixed.
       for(let attempt=0;attempt<60;attempt++){
         const sample=i===0&&!rotation?.facts23Seen&&attempt===0;
         const pair=sample?[492,512]:factPair(tier==='lighter'||tier==='mixed'&&i%10===5);
         productBlock=seq(4,j=>fact23(j%2&&tier==='mixed'?!light:light,j,pair,sample));
         if(productBlock.every(q=>!seen.has(questionKey(q))&&!used.has(questionKey(q))))break;
       }
     }
     spec={...spec,make:()=>part===4?fact23(light,4):productBlock[part]};
   }else if(group==='focus-eyes22'||(isStory&&i%5===3)){
     let sample=group==='focus-eyes22'?i===0:i===3;
     spec={...byId.get('focus-eyes22'),make:()=>{
       const next=eyePuzzle(light,sample);
       sample=false;
       return next;
     }};
   }else if(eqGroup){
     // Four other stories per block. Rotate the omitted story on the next block.
     const original=spec,form=(eqRound+i-(isStory?Math.floor(i/5):0))%5;
     let sample=eqRound===0&&i===1&&!light;
     spec={...original,make:()=>{
       const next=original.make(light,form,sample);
       sample=false;
       return next;
     }};
   }
   const q=revisionItem(spec,light,used,seen,rotation);
   if(!q)throw Error('Please try this set again');
   return q;
 });
 if(group==='focus-facts23'&&rotation)rotation.facts23Seen=true;
 if(eqGroup&&rotation)rotation[group+'Round']=eqRound+1;
 if(group==='paper'&&rotation)rotation.paperSeen=true;
 if(group==='p5'&&rotation)rotation.p5Seen=true;
 for(let q of shuffle(qs.filter(q=>!q.choices&&!q.values&&q.id!=='focus-facts23'&&!q.eqLevel&&q.id!=='focus-team40'&&q.id!=='focus-prime')).slice(0,Math.max(0,Math.floor(n*.4)-qs.filter(q=>q.choices||q.values).length)))withChoices(q);
 for(let q of qs)delete q.distractors;
 return qs;
}

// Keep the skill ID for progress. Rotate the setting independently of the unknown.
// Each family has three settings, three things to find and its original task.
const families=new Map();
function vary(ids,make){
 for(const id of ids.split(' ')){
   if(!byId.has(id)||families.has(id))throw Error('Unknown or repeated skill '+id);
   families.set(id,make);
 }
}
function varied(spec,rotation,light=false){
 if(rotation&&spec.id==='focus-speedRule'){
   const state=rotation[spec.id]??={turn:r(0,2)};
   return build({...spec,make:()=>spec.make(light,state.turn%3)});
 }
 const make=families.get(spec.id);
 const original=()=>build({...spec,make:()=>spec.make(light)});
 if(!rotation||!make)return original();
 const state=rotation[spec.id]??={form:r(0,2),scene:r(0,2),step:choose([1,2]),turn:0};
 // Run through all nine combinations in three rounds with a classic between rounds.
 const lap=Math.floor(state.turn/4)%3,pos=state.turn%4;
 if(pos===3)return original();
 const form=(state.form+pos*state.step)%3,scene=(state.scene+pos+lap)%3;
 const q=build({...spec,make:()=>make(form,scene,light,spec.id)});
 if(!light)delete q.guide;
 return {...q,form,scene};
}
function advance(rotation,q){
 if(rotation?.[q.id])rotation[q.id].turn++;
}
function story(intro,forms,form,hint,unit='',visual='',guide=''){
 const [ask,ans,s,u=unit]=forms[form];
 return {...item(intro+' '+ask,ans,hint,s,u,visual),guide:guide||'Underline what you know and circle the quantity you need.'};
}
vary('distance',(f,i)=>{
 const [vehicle,speed]=[['A ferry',r(3,8)*5],['A train',r(12,30)*5],['A cyclist',r(2,6)*5]][i];
 const mins=r(2,9)*12,km=speed*mins/60;
 return story(vehicle+' travels at a steady speed.',[
  [`At ${speed} km/h, how far does it travel in ${mins} minutes?`,km,`${mins} ÷ 60 = ${mins/60} hours. Multiply by ${speed}.`,'km'],
  [`It covers ${km} km in ${mins} minutes. What is its speed in km/h?`,speed,`Divide ${km} by ${mins/60} hours to find the distance in one hour.`,'km/h'],
  [`How many minutes does it take to cover ${km} km at ${speed} km/h?`,mins,`${km} ÷ ${speed} = ${mins/60} hours. Multiply by 60.`,'minutes']
 ],f,'Distance = speed × time. Keep the time in hours when using km/h.');
});
vary('multiply divide',(f,i,light,id)=>{
 const [where,group,thing]=(id==='multiply'?[['A seed bank fills','trays','seeds'],['A festival prints','booklets','tickets'],['A designer creates','sheets','stickers']]:[['A librarian fills','shelves','books'],['A baker fills','boxes','biscuits'],['A gardener plants','rows','tulips']])[i];
 const a=r(12,32),b=r(11,65),n=a*b;
 return story(where+' '+group+' with the same number of '+thing+' in each.',[
  [`There are ${a} ${group} with ${b} ${thing} in each. How many ${thing} altogether?`,n,`${a} × ${b-b%10} = ${a*(b-b%10)}. Add ${a} × ${b%10} = ${a*(b%10)}.`],
  [`${n} ${thing} are shared among ${a} ${group}. How many ${thing} in each?`,b,`${n} ÷ ${a}. Check by multiplying ${b} by ${a} to get ${n}.`],
  [`Each holds ${b} ${thing}. How many full ${group} hold exactly ${n} ${thing}?`,a,`Count groups of ${b} in ${n}. Ten groups hold ${10*b}. Keep grouping the remaining ${n-10*b}.`]
 ],f,'The number of groups times the amount in each gives the total.');
});
vary('fractionOf percent',(f,i,light,id)=>{
 const fraction=id==='fractionOf',d=fraction?choose([3,5,7,8,9]):20,k=r(1,d-1),part=r(3,19),n=d*part,m=k*part;
 const [all,sub]=(fraction?[['books','comics'],['athletes','swimmers'],['trees','oaks']]:[['tickets','child tickets'],['balloons','blue balloons'],['pets','cats']])[i];
 const share=fraction?k+'/'+d:k*5+'%',method=`${n} ÷ ${d} = ${part} per part. Multiply by ${k} for ${m}.`;
 return story(`${(fraction?['At a library','At a sports camp','In a wood']:['At a theatre','At a party','At an animal shelter'])[i]}, ${share} of the ${all} are ${sub}.`,[
  [`There are ${n} ${all}. How many are ${sub}?`,m,method],
  [`There are ${m} ${sub}. How many ${all} are there in total?`,n,`${m} ÷ ${k} = ${part} per part. Multiply by ${d}.`],
  [`There are ${n} ${all}. How many are not ${sub}?`,n-m,method+` Subtract ${m} from ${n}.`]
 ],f,`Picture ${d} equal groups. The selected share covers ${k} of them.`);
});
vary('recipe unitPrice scaleRecipe',(f,i,light,id)=>{
 const [things,supply,unit]=({
  recipe:[['loaves','flour','g'],['smoothies','juice','ml'],['pizzas','cheese','g']],
  unitPrice:[['rides','tickets','£'],['posters','printing','£'],['lessons','tuition','£']],
  scaleRecipe:[['candles','wax','g'],['gift bags','ribbon','cm'],['model boats','paint','ml']]
 })[id][i],a=r(3,9),b=a+r(2,9),u=unit==='£'?r(3,12):r(2,16)*5;
 const amount=v=>unit==='£'?'£'+v:v+' '+unit;
 const price=unit==='£',intro=price?`${a} ${things} cost ${amount(a*u)} in total.`:`Making ${a} ${things} uses ${amount(a*u)} of ${supply}.`;
 return story(intro+(price?' Each costs the same.':' Each uses the same amount.'),[
  [price?`What do ${b} ${things} cost?`:`How much ${supply} is needed for ${b} ${things}?`,b*u,`${a*u} ÷ ${a} = ${u} each. Multiply by ${b}.`],
  [price?`How many ${things} can you buy for ${amount(b*u)}?`:`How many ${things} can be made with ${amount(b*u)} of ${supply}?`,b,`Each uses ${amount(u)}. Divide ${b*u} by ${u}.`,''],
  [price?`How much extra would ${b} ${things} cost compared with ${a}?`:`How much extra ${supply} is needed to make ${b} instead of ${a}?`,(b-a)*u,`The extra ${b-a} each need ${amount(u)}. Multiply ${b-a} by ${u}.`]
 ],f,'Find the amount for one first.',unit);
});
vary('mean missingMean focus-average',(f,i,light,id)=>{
 const [intro,round,unit]=({
 mean:[['A player tracks scores.','games','points'],['A library records loans.','days','loans'],['A gardener counts new flowers.','weeks','flowers']],
 missingMean:[['A collector sorts stamps.','albums','stamps'],['A farmer counts eggs.','days','eggs'],['A coach records laps.','sessions','laps']],
 'focus-average':[['An archer tracks scores.','rounds','points'],['A baker counts sales.','days','cakes'],['A shelter tracks adoptions.','weeks','pets']]
 })[id][i];
 const n=light?4:r(3,8),a=r(3,12),b=a+(light?1:r(1,3)),last=b*(n+1)-a*n;
 const start=`The mean over ${n} ${round} is ${a} ${unit}.`;
 return story(intro,[
  [start+` What count in the next ${round.slice(0,-1)} raises the mean to ${b}?`,last,`Target total = ${n+1} × ${b} = ${(n+1)*b}. Subtract the old total of ${a*n}.`],
  [start+` The next count is ${last}. What is the new mean?`,b,`Add ${last} to ${a*n}, then divide by ${n+1}.`],
  [`After ${n+1} ${round} the mean is ${b} ${unit}. The final count was ${last}. What was the mean after the first ${n} ${round}?`,a,`${n+1} × ${b} − ${last} = ${n*a}. Divide by ${n}.`]
 ],f,'Total = mean × number of results.',unit,'Write the number of results before and after the last one.');
});
vary('increase decrease reversePercent focus-balance',(f,i,light,id)=>{
 const up=id==='increase',money=id==='reversePercent'||id==='focus-balance';
 const thing=(id==='focus-balance'?['holiday fund','prize budget','school fund']:up?['club membership','park attendance','school roll']:money?['travel fund','book budget','prize fund']:['stock of badges','supply of stamps','collection of cards'])[i];
 const p=choose(light?[10,20,25,50]:money?[15,25,30,35,40,45,60,75]:[10,20,25,50]),k=r(1,12),old=k*100,d=k*p,now=old+(up?d:-d),pc=now/k;
 const fmt=x=>money?'£'+x:String(x);
 return story(`The ${thing} ${up?'increases':'decreases'} by ${p}%.`,[
  [`It now stands at ${fmt(now)}. What was it originally?`,old,`${fmt(now)} represents ${pc}%. Divide by ${pc} and multiply by 100.`],
  [`It now stands at ${fmt(now)}. How much did it change by?`,d,`${now} ÷ ${pc} = ${k} for 1%. Multiply by ${p}.`],
  [`The change was ${fmt(d)}. What is the new total?`,now,`${d} ÷ ${p} = ${k} for 1%. Multiply by ${pc}.`]
 ],f,`The new total is ${pc}% of the original.`,money?'£':'','','Draw a bar for 100% before the change.');
});
vary('tickets discountCost',(f,i,light,id)=>{
 const [where,what]=({tickets:[['concert','programmes'],['cinema','gift cards'],['fair','passes']],discountCost:[['sale','shirts'],['outlet','bags'],['book fair','books']]})[id][i];
 const count=r(3,12),p=r(2,9),extra=r(2,9),discount=id==='discountCost';
 const intro=`At ${where==='outlet'?'an':'a'} ${where}, ${what} ${discount?'are 25% off the usual £'+p*4:'cost £'+p} each. There is one delivery charge per order.`;
 const cost=discount?p*3:p,bill=cost*count+extra;
 return story(intro,[
  [`How much for ${count} ${what} with £${extra} delivery?`,bill,`${count} × £${cost} = £${cost*count}. Add £${extra}.`],
  [`The bill is £${bill} including £${extra} delivery. How many ${what} were bought?`,count,`£${bill} − £${extra} = £${cost*count}. Divide by £${cost}.`,''],
  [`${count} ${what} cost £${bill} with delivery. What is the delivery charge?`,extra,`Subtract ${count} × £${cost} from £${bill}.`]
 ],f,discount?'Take one quarter off the usual price first.':'Keep the one-off fee separate from the cost per item.','£');
});
vary('focus-chase',(f,i,light)=>{
 const [a,b]=[['A cyclist','a runner'],['A speedboat','a kayak'],['A racing car','a go-kart']][i];
 const slow=[r(2,4),r(2,5),r(7,12)][i],gap=r(1,5)+(light?0:.5),fast=slow+gap,t=2*r(4,20),lead=gap*t;
 return story(`${a} chases ${b} moving at ${slow} m/s. Both keep steady speeds in the same direction.`,[
  [`The lead is ${lead} m. What speed does the chaser need to catch up in ${t} seconds?`,fast,`Close ${lead} ÷ ${t} = ${gap} metres every second. Add ${slow}.`,'m/s'],
  [`The chaser moves at ${fast} m/s. How many seconds to close a ${lead} m gap?`,t,`Each second the gap shrinks by ${fast} − ${slow} = ${gap} m. Divide ${lead} by ${gap}.`,'seconds'],
  [`The chaser moves at ${fast} m/s and catches up after ${t} seconds. How far ahead was the leader at the start?`,lead,`The speed difference is ${fast} − ${slow} = ${gap} m/s. Multiply by ${t}.`,'m']
 ],f,'Use the difference in speeds to work out how quickly the gap closes.','','','Think about how far each travels in one second.');
});
vary('focus-race',(f,i,light)=>{
 const sport=['skate','paddle','ski'][i],m=light?2:r(3,5),a=r(6,42),b=a*m,d=b-a;
 return story(`Tess and Kai ${sport} towards the same finish. Tess is ${m} times as fast. They start together and finish at the same time.`,[
  [`Kai starts ${d} m ahead. How far does Tess travel?`,b,`${m-1} shares cover ${d} m. One share is ${a} m. Tess travels ${m} shares.`],
  [`Tess travels ${b} m. What head start does Kai get?`,d,`Kai travels ${b} ÷ ${m} = ${a} m. Subtract this from ${b} m.`],
  [`Kai starts ${d} m ahead. How far does Kai travel?`,a,`Their distances differ by ${m} − 1 = ${m-1} shares. Divide ${d} by ${m-1}.`]
 ],f,'The distances have the same ratio as the speeds.','m','','Sketch one bar for Kai. Give Tess a bar several times as long.');
});
vary('focus-bath v13-flow',(f,i,light,id)=>{
 const vessel=(id==='focus-bath'?['pond','aquarium','pool']:['water butt','irrigation tank','fountain basin'])[i];
 const start=r(10,35),out=r(2,8),gain=2*r(2,9),rate=gain+out,t=r(2,14)+(light?0:.5),full=start+gain*t;
 const diagram=fig('Water levels in the '+vessel,line('M35 22V135H195V22')+line('M36 134h158v-'+110*start/full+'h-158Z','#8dd5ff','#8dd5ff')+labelAt(272,30,full+' L full')+labelAt(272,130-100*start/full,start+' L now'),150);
 return story(`${/^[aeiou]/.test(vessel)?'An':'A'} ${vessel} holds ${full} litres when full. It starts with ${start} litres. Water flows in and out at steady rates.`,[
  [`Each minute ${rate} L enters and ${out} L drains away. How many minutes until full?`,t,`The net gain is ${rate} − ${out} = ${gain} L per minute. Divide ${full-start} by ${gain}.`,'minutes'],
  [`It fills in ${t} minutes while losing ${out} L per minute. How much enters per minute?`,rate,`${full-start} ÷ ${t} = ${gain} L gained per minute. Add the ${out} L lost.`,'L/min'],
  [`It fills in ${t} minutes with ${rate} L entering per minute. How much drains away per minute?`,out,`The net gain is ${full-start} ÷ ${t} = ${gain} L per minute. Subtract this from ${rate}.`,'L/min']
 ],f,`The space left is ${full} − ${start} = ${full-start} litres.`,'',diagram,'Draw one arrow in and one arrow out.');
});
vary('cuboid reverseVolume',(f,i,light,id)=>{
 const container=(id==='cuboid'?['toy chest','parcel','building block']:['fish tank','storage box','drawer'])[i];
 const a=r(6,19),b=r(3,9),c=r(3,12),v=a*b*c;
 const visual=cuboid(a,b,f===0?c:'x');
 return story(`A rectangular ${container} has the measurements shown.`,[
  ['What is its volume?',v,`Base area = ${a} × ${b} = ${a*b} cm². Multiply by the height of ${c} cm.`,'cm³'],
  [`Its volume is ${v} cm³. What is its height x?`,c,`Each 1 cm layer holds ${a*b} cm³. Divide ${v} by ${a*b}.`,'cm'],
  [`Its front face has an area of ${a*c} cm². What is the volume?`,v,`The front is ${a} cm wide, so x = ${a*c} ÷ ${a} = ${c} cm. Multiply the front area by the depth of ${b} cm.`,'cm³']
 ],f,'Volume is the area of one face times the length perpendicular to it.','',visual);
});
vary('rectangle triangleArea',(f,i,light,id)=>{
 const tri=id==='triangleArea',object=(tri?['flag','sail','pennant']:['poster','carpet','window'])[i];
 const a=2*r(4,16),b=r(3,14),k=tri?2:1,area=a*b/k;
 const visual=fig('Base and perpendicular height',line(tri?'M50 145L138 20L310 145Z':'M50 145V20H310V145Z','#d8f5ea')+(tri?line('M138 20V145h11v-11h-11'):'')+labelAt(180,168,f===1?'? cm':a+' cm')+labelAt(tri?168:24,100,f===2?'? cm':b+' cm'),182);
 const rule=tri?'Double the area before dividing by the known length.':'Divide the area by the known side.';
 return story(`Look at this ${tri?'triangular':'rectangular'} ${object}.`,[
  ['What is its area?',area,`${a} × ${b} = ${a*b}.`+(tri?' Halve this for a triangle.':''),'cm²'],
  [`Its area is ${area} cm². Find the base.`,a,`${a*b} ÷ ${b} = ${a} cm.`,'cm'],
  [`Its area is ${area} cm². Find the perpendicular height.`,b,`${a*b} ÷ ${a} = ${b} cm.`,'cm']
 ],f,f===0?'Multiply the base by the perpendicular height first.':rule,'',visual);
});
vary('focus-whole packing',(f,i,light,id)=>{
 const name=(id==='packing'?['wooden blocks','ice cubes','cube-shaped gifts']:['dice','sugar cubes','cube-shaped beads'])[i],k=r(2,7),nx=r(3,8),ny=r(3,7),nz=r(3,8),a=k*nx+(light?0:r(1,k-1)),b=k*ny,c=k*nz,n=nx*ny*nz;
 const visual=cuboid(a,b,f===1?'x':c);
 return story(`Pack ${name}, each a cube of side ${k} cm, in straight rows with cube faces parallel to the box. The drawing shows the inside lengths.`,[
  ['How many whole cubes fit?',n,`Fit ${nx} across, ${ny} deep and ${nz} high. Multiply ${nx} × ${ny} × ${nz}.`,'cubes'],
  [`What is the least inside height x needed for ${n} cubes?`,c,`Each layer fits ${nx} × ${ny} = ${nx*ny} cubes. You need ${n} ÷ ${nx*ny} = ${nz} layers of ${k} cm.`,'cm'],
  ['After one full bottom layer is packed, how many more cubes fit?',n-nx*ny,`There are ${nz} layers of ${nx*ny} cubes. Multiply ${nz-1} by ${nx*ny}.`,'cubes']
 ],f,'Use whole cubes along each edge. Count how many fit in a single layer first.','',visual,'Divide the width and depth by the cube edge. Ignore leftover strips.');
});
vary('focus-equal',(f,i,light)=>{
 const name=['roof frame','tent panel','kite panel'][i],top=r(14,55)*2,z=(180-top)/2;
 const visual=fig('Isosceles triangle with equal base angles',line('M40 164L180 10L320 164Z','#daf3f1')+labelAt(180,53,f===0?top+'°':f===1?'?':top+'°')+labelAt(79,153,f===0?'z':f===1?z+'°':'x')+labelAt(281,153,f===0?'z':f===1?z+'°':'x'),180);
 return story(`This ${name} has two equal base angles.`,[
  ['Find z.',z,`Share ${180-top}° equally between the two base angles.`],
  ['Find the angle at the top.',top,`Both base angles total 2 × ${z}° = ${2*z}°. Subtract from 180°.`],
  ['How much do both angles marked x add up to?',2*z,`The base angles together fill the remaining 180° − ${top}°.`]
 ],f,'The three angles add to 180°.','°',visual,'Identify the pair of equal angles.');
});
vary('focus-parity',(f,i,light)=>{
 const name=['numbered lockers','numbered seats','numbered tickets'][i],n=light?r(6,40):r(105,1420),a=r(0,18)*2+1,b=a+2*n-1;
 return story(`The ${name} run consecutively from ${a} to an even last number. Add the even labels and the odd labels separately.`,[
  [`The last is ${b}. How much larger is the even sum?`,n,`There are ${b} − ${a} + 1 = ${n*2} labels. Divide by two to count pairs.`],
  [`The even sum is ${n} greater. What is the last number?`,b,`${n} pairs need ${n*2} labels. Count from ${a}, so the last is ${a} + ${n*2} − 1.`],
  [`The even sum is ${n} greater. How many labels are there?`,n*2,`There must be ${n} pairs. Each uses two labels, so multiply by two.`]
 ],f,'An odd number followed by an even number contributes 1 to the difference.','','','Write the first two pairs side by side.');
});
vary('focus-reverse',(f,i,light)=>{
 const name=['locker codes','bus numbers','race numbers'][i],t=r(1,7),u=r(t+1,9),a=10*t+u,b=10*u+t;
 return story(`Two two-digit ${name} are reversals of each other.`,[
  [`Their sum is ${a+b} and their difference is ${b-a}. Find the smaller number.`,a,`Subtract ${b-a} from ${a+b}. Divide the remaining ${2*a} by two.`],
  [`Their sum is ${a+b} and their difference is ${b-a}. Find the larger number.`,b,`Add ${b-a} to ${a+b}. Divide ${2*b} by two.`],
  [`The digits add to ${t+u} and differ by ${u-t}. What is the larger number?`,b,`The larger digit is (${t+u} + ${u-t}) ÷ 2 = ${u}. The other is ${t}. Put ${u} first.`]
 ],f,'Adding a sum and a difference gives twice the larger value.','','','Draw two bars with the extra part marked.');
});
vary('change',(f,i)=>{
 const [where,thing]=[['the bakery','buns'],['a market','pears'],['the tuck shop','drinks']][i];
 const n=r(3,10),p=25*r(2,11),cost=n*p,pay=500*(Math.floor(cost/500)+1),back=pay-cost;
 const gb=x=>'£'+(x/100).toFixed(2);
 return story(`At ${where}, Eva buys ${n} ${thing}.`,[
  [`Each costs ${gb(p)}. She pays ${gb(pay)}. How much change does she get?`,back/100,`The bill is ${n} × ${gb(p)} = ${gb(cost)}. Subtract it from ${gb(pay)}.`],
  [`She pays ${gb(pay)} and gets ${gb(back)} back. Each costs the same. How much is one?`,p/100,`She spent ${gb(pay)} − ${gb(back)} = ${gb(cost)}. Divide by ${n}.`],
  [`Each costs ${gb(p)}. She gets ${gb(back)} change. How much did she hand over?`,pay/100,`Add the cost of ${gb(cost)} to the change of ${gb(back)}.`]
 ],f,'The amount handed over equals the bill plus the change.','£');
});
vary('multiCost',(f,i)=>{
 const [x,y]=[['pencils','folders'],['postcards','souvenirs'],['rolls','sandwiches']][i];
 const a=r(2,9),b=r(2,7),p=r(2,9)*10,d=r(2,8),t=(a*p/100+b*d).toFixed(2);
 return story(`${a} ${x} at ${p}p each are bought with some ${y}.`,[
  [`There are ${b} ${y} costing £${d} each. Find the total in pounds.`,+t,`The ${x} cost ${a*p}p. Divide by 100 and add £${b*d}.`,'£'],
  [`The total is £${t}. Each of the ${y} costs £${d}. How many ${y} are there?`,b,`Subtract £${(a*p/100).toFixed(2)} from £${t}, then divide £${b*d} by £${d}.`],
  [`The total is £${t}. The ${b} ${y} all cost the same. Find the price of one in pounds.`,d,`The ${y} together cost £${t} − £${(a*p/100).toFixed(2)}. Divide by ${b}.`,'£']
 ],f,'Convert the first cost to pounds. Keep the two costs separate.');
});
vary('ratioDifference ratioShare',(f,i,light,id)=>{
 const [a,b]=(id==='ratioShare'?[['red beads','blue beads'],['daisies','roses'],['bats','balls']]:[['violinists','singers'],['swimmers','runners'],['dogs','cats']])[i];
 const x=r(2,5),y=x+r(2,6),k=r(3,15),sum=(x+y)*k,diff=(y-x)*k;
 const clue=id==='ratioShare'?`There are ${sum} altogether.`:`There are ${diff} more ${b} than ${a}.`;
 const step=(id==='ratioShare'?`${sum} ÷ ${x+y}`:`${diff} ÷ ${y-x}`)+` = ${k} per part.`;
 return story(`The ratio of ${a} to ${b} is ${x} : ${y}. ${clue}`,[
  [`How many ${a} are there?`,x*k,step+` Multiply by ${x}.`],
  [`How many ${b} are there?`,y*k,step+` Multiply by ${y}.`],
  id==='ratioShare'?[`How many more ${b} than ${a} are there?`,diff,step+` The difference is ${y-x} parts.`]:['How many are there altogether?',sum,step+` Combine all ${x+y} parts.`]
 ],f,'Draw two bars. Does the clue give the sum or the difference of their lengths?');
});
vary('v13-fractionSpend fractionReverse',(f,i,light,id)=>{
 const [thing,unit]=(id==='fractionReverse'?[['tank','litres'],['silo','kg'],['water cooler','litres']]:[['gift card','£'],['travel pass','£'],['shop voucher','£']])[i];
 const k=r(4,40),d=choose([3,4,5]),full=k*2*d,left=k*(d-1),used=full-left;
 const amt=n=>unit==='£'?'£'+n:n+' '+unit;
 const intro=`First, half of the ${unit==='£'?'credit on':'contents of'} a ${thing} is used. Then 1/${d} of what remains is used.`;
 return story(intro,[
  [`The amount left is ${amt(left)}. How much was there at first?`,full,`${left} covers ${d-1} parts. Divide by ${d-1} and multiply by ${2*d}.`],
  [`The amount left is ${amt(left)}. How much was used in total?`,used,`Each part is ${left} ÷ ${d-1} = ${k}. The two uses take ${d} parts and 1 more.`],
  [`A total of ${amt(used)} was used. How much is left?`,left,`${used} covers ${d+1} parts. Divide by ${d+1} and multiply by ${d-1}.`]
 ],f,`Split the starting amount into ${2*d} parts. The first use takes ${d}, the second takes one.`,unit);
});
vary('v13-coins',(f,i)=>{
 const [lo,hi]=[[5,20],[10,50],[2,10]][i],a=r(4,18),b=r(3,15),n=a+b,total=lo*a+hi*b;
 const step=`All ${lo}p coins would give ${n*lo}p. The extra ${(hi-lo)*b}p divided by ${hi-lo}p gives ${b} larger coins.`;
 return story(`There are ${n} coins worth ${total}p altogether. Each is worth ${lo}p or ${hi}p.`,[
  [`How many ${hi}p coins are there?`,b,step],
  [`How many ${lo}p coins are there?`,a,step+` Subtract this from ${n}.`],
  [`How much are the ${hi}p coins worth in total, in pence?`,hi*b,step+` Multiply by ${hi}p.`,'p']
 ],f,'Imagine all the coins have the smaller value. How much extra does each swap add?');
});
vary('v13-weightedMean',(f,i)=>{
 const [one,two]=[['clubs','medals'],['classes','marks'],['teams','points']][i];
 const a=r(3,12),b=r(3,10),m=r(3,12),n=m+a+b,avg=m+b;
 return story(`Two ${one} compare ${two}. The first group has ${a} members and the second has ${b}.`,[
  [`Their means are ${m} and ${n} respectively. Find the combined mean.`,avg,`The totals are ${a*m} and ${b*n}. Add them and divide by ${a+b}.`],
  [`The overall mean is ${avg}. The first mean is ${m}. Find the second mean.`,n,`Subtract ${a*m} from ${avg*(a+b)}. Divide the remainder by ${b}.`],
  [`The overall mean is ${avg}. The second mean is ${n}. Find the first mean.`,m,`Subtract ${b*n} from ${avg*(a+b)}. Divide the remainder by ${a}.`]
 ],f,'Multiply a mean by its group size to find the total.');
});

// Speed practice. Keep coordinates, not rendered SVG, in saved sessions.
const speedSkills={formula:[],graph:[],rates:[],journey:['focus-chase']};
function speedDrill(kind,key,name,guide,make){
 drill(8,key,name,make);
 starters[key]=guide;
 speedSkills[kind].push('focus-'+key);
}
function speedMix(n,weights,rotation){
 const order=['formula','rates','graph','graph','journey'];
 const queues={};
 return seq(n,i=>{
   const kind=order[i%5],ids=speedSkills[kind];
   if(!queues[kind]?.length){
     queues[kind]=shuffle(ids).sort((a,b)=>(weights[b]||0)-(weights[a]||0));
     const last=rotation?.['last-'+kind];
     if(ids.length>1&&queues[kind][0]===last)queues[kind].push(queues[kind].shift());
   }
   const id=queues[kind].shift();
   if(rotation)rotation['last-'+kind]=id;
   return byId.get(id);
 });
}
const rules=['Speed = distance ÷ time','Distance = speed × time','Time = distance ÷ speed'];
speedDrill('formula','speedRule','Choose the formula','Which quantity is missing? Think about the unit of the answer.',(light,j=r(0,2))=>{
 const [subject,verb]=choose([['A train','travels'],['A runner','runs'],['A boat','moves'],['A dog','runs'],['A drone','flies']]);
 const speed=subject==='A runner'?r(3,8):r(3,15),time=r(4,32),distance=speed*time;
 const givens=[`${distance} m in ${time} seconds`,`at ${speed} m/s for ${time} seconds`,`${distance} m at ${speed} m/s`];
 const ask=['How fast does it go?','How far does it go?','How long does it take?'][j];
 const calc=[`${distance} ÷ ${time} = ${speed} m/s`,`${speed} × ${time} = ${distance} m`,`${distance} ÷ ${speed} = ${time} s`][j];
 const why=['Find how many metres in one second.','Each second adds another equal distance.','Count how many one-second distances fit into the trip.'][j];
 const [a,b]=[[distance,time],[speed,time],[distance,speed]][j];
 const options=[a+' ÷ '+b,a+' × '+b,b+' ÷ '+a,a+' + '+b];
 if(a===b)return null;
 const words=['Distance ÷ time','Speed × time','Distance ÷ speed','Time ÷ distance'];
 return wordChoice(item(subject+' '+verb+' '+givens[j]+'. '+ask+' Choose the correct calculation.',1,why,rules[j]+'. '+calc+'.'),light?words[j]:options[j===1?1:0],light?words:options);
});
speedDrill('rates','speedUnits','Speed, distance and time','Write down the units before you choose a formula.',light=>{
 const hr=choose([true,false]),v=hr?6*r(3,20):r(2,15),t=hr?10*r(1,14):r(1,4)*30,d=hr?v*t/60:v*t;
 const name=hr?choose(['A ferry','A train','A coach']):choose(['A drone','A skater','A robot']),u=hr?'km':'m',speed=hr?'km/h':'m/s';
 const j=r(0,2),time=light?(hr?t+' min':t+' seconds'):hr?t+' minutes':t/60+' minutes';
 const convert=hr?`Use ${t}/60 of an hour.`:`Use ${t} seconds.`;
 const q=story(name+' travels at a steady speed.',[
  [`It covers ${d} ${u} in ${time}. Find its speed.`,v,`${convert} ${d} ÷ ${t}${hr?' × 60':''} = ${v} ${speed}.`,speed],
  [`How far does it go in ${time} at ${v} ${speed}?`,d,`${convert} ${v} × ${t}${hr?' ÷ 60':''} = ${d} ${u}.`,u],
  [`At ${v} ${speed}, how many minutes does it take to travel ${d} ${u}?`,t/ (hr?1:60),`${d} ÷ ${v} gives ${hr?'hours. Multiply by 60':'seconds. Divide by 60'} for minutes.`,'minutes']
 ],j,rules[j]+'. Match the units of time.');
 if(light)q.guide=rules[j];else delete q.guide;
 return q;
});
speedDrill('rates','everydayRates','Reading, filling and growing','A rate tells you how much happens in one unit of time.',light=>{
 const j=r(0,3),v=j===3?3*r(1,4):r(2,9),t=r(2,12);
 if(j===0){
  const pages=r(2,6),words=30*t,mins=pages*(light?2:2.5);
  return item(`Each page has ${words} words. Mia reads ${pages} pages in ${mins} minutes. What is her reading rate?`,words*pages/mins,'Count all the words first.',`${pages} × ${words} = ${words*pages} words. Divide by ${mins} minutes.`,'words/min');
 }
 if(j===1)return item(`A tap fills a ${v*t} litre tank in ${t} minutes. How many litres flow in each ${light?'minute':'30 seconds'}?`,light?v:v/2,'Find the amount per minute.',`${v*t} ÷ ${t} = ${v} litres per minute.`+(light?'':' Halve this for half a minute.'),'litres');
 if(j===2)return item(`A shoot grows ${v} mm each day. How many days to grow ${v*t/10} cm?`,t,'Change centimetres to millimetres first.',`${v*t/10} × 10 = ${v*t} mm. Time = growth ÷ rate = ${v*t} ÷ ${v}.`,'days');
 return item(`A loading bar grows ${v*t} cm in ${t/2} minutes. How fast does it grow in ${light?'cm/min':'mm/s'}?`,light?v*2:v/3,'Distance ÷ time. Match both units.',light?`${v*t} ÷ ${t/2}.`:`${v*t*10} mm ÷ ${t*30} seconds.`,light?'cm/min':'mm/s');
});
speedDrill('journey','splitTrip','Journeys in stages','Make a row for each stage. Write its distance, speed and time.',light=>{
 const t=r(8,34),u=r(5,25),v=r(2,6),w=r(2,5),k=r(2,8);
 if(!light&&r(0,1))return item(`A triathlon has a ${2*t} m swim at 2 m/s, a ${10*u} m ride at 10 m/s and a ${5*k*10} m run at 5 m/s. Ignore changeovers. Find the total time.`,t+u+k*10,'Find each time separately.',`Time = distance ÷ speed. Swim ${t} s, ride ${u} s, run ${10*k} s. Add the times.`,'seconds');
 if(r(0,1))return item(`A runner covers ${2*v*t} m in ${t} seconds, then ${v*u} m at half the first speed. Find the total time.`,t+u,'Find the first speed and halve it.',`${2*v*t} ÷ ${t} = ${2*v} m/s. At ${v} m/s the next stage takes ${v*u} ÷ ${v} = ${u} s. Add ${t} s.`,'seconds');
 const up=t+u,down=Math.min(u,Math.floor((up*v-1)/w));
 return item(`A balloon rises from the ground at ${v} m/s for ${up} s, then descends at ${w} m/s for ${down} s. How high is it now?`,v*up-w*down,'Height gained minus height lost.',`Up ${v} × ${up} = ${v*up} m. Down ${w} × ${down} = ${w*down} m. Subtract.`,'m');
});
speedDrill('journey','movingPath','Moving paths and race gaps','Decide whether the speeds help each other or make a gap.',light=>{
 const v=r(2,8),w=r(1,7),t=r(3,25);
 if(r(0,1))return item(`Two runners start together and run in the same direction at ${v+w/2} m/s and ${v} m/s. How far apart are they after ${t} seconds?`,w*t/2,'Find how much the gap grows each second.',`Subtract speeds to get ${w/2} m/s. Multiply by ${t}.`,'m');
 const belt=w/10,walk=v/5,d=(w+2*v)*t/10;
 return item(`A walkway moves at ${belt} m/s. Lee walks at ${walk} m/s relative to the belt, in the same direction. ${light?'How far does Lee move in '+t+' s?':'How long to travel '+d+' m?'}`,light?d:t,'Add the speeds to get speed relative to the ground.',`Ground speed = ${(w+2*v)/10} m/s. ${light?'Multiply by '+t+' seconds.':'Divide '+d+' m by this speed.'}`,light?'m':'seconds');
});

function plotQuestion(q,points,dx,dy,section,label='Distance travelled (m)',time='s'){
 return {...q,plot:{points,dx,dy,section,label,time}};
}
function plotSVG({points,dx,dy,section,label,time},solved=false){
 const X=x=>50+56*x/dx,Y=y=>226-40*y/dy,at=([x,y])=>X(x)+' '+Y(y);
 const path=pts=>'M'+pts.map(at).join('L');
 const minor=seq(26,i=>'M'+X(i*dx/5)+' 26V226M50 '+Y(i*dy/5)+'H330').join('');
 const major=seq(6,i=>'M'+X(i*dx)+' 26V226M50 '+Y(i*dy)+'H330').join('');
 const labels=seq(6,i=>labelAt(X(i*dx),245,i*dx)+labelAt(25,Y(i*dy)+5,Number((i*dy).toFixed(3)))).join('');
 const dot=(p,c,size)=>'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="'+size+'" fill="'+c+'" stroke="white" stroke-width="1.5"/>';
 const orange='#b84905';
 let highlight='';
 if(solved){
   highlight='<g stroke-dasharray="5 4">'+section.map(([x,y])=>line('M50 '+Y(y)+'H'+X(x)+'V226','none',orange,1.8)).join('')+'</g>'+
   line(path(section),'none',orange,4)+section.map(p=>dot(p,orange,5)).join('');
 }
 return fig(label+' against time in '+time+'. Coordinates (time, distance) '+points.map(p=>p.join(', ')).join(' then '),
   labelAt(180,17,label)+line(minor,'none','#d9e6e6',.8)+line(major,'none','#99b8b7',1)+
   line('M50 25V226H333','none','#314856',2)+labels+labelAt(190,267,'Time ('+time+')')+
   line(path(points),'none','#1167a0',3)+points.map(p=>dot(p,'#1167a0',4)).join('')+highlight,276);
}
speedDrill('graph','readAxes','Read the axes','Trace up from the time axis, then across to the distance axis.',light=>{
 const dx=choose([5,10,15,20]),dy=choose([5,10,20,25,50]),i=light?5*r(1,4):choose([3,7,9,13,16,19,22]),x=i*dx/5,y=i*dy/5;
 const inverse=r(0,1),name=choose(['skater','jogger','cyclist']);
 const q=item(`A ${name} travels at a steady speed. `+(inverse?`After how many seconds has the ${name} travelled ${y} m?`:`How far has the ${name} travelled after ${x} s?`),inverse?x:y,
 `One small square is ${dx/5} s across and ${dy/5} m up.`,(inverse?'Go across from '+y+' m to the line, then down.':'Go up from '+x+' s to the line, then left.')+` The point is (${x} s, ${y} m).`,inverse?'seconds':'m');
 if(light&&inverse)q.guide='Start on the distance axis. Read across, then down.';
 return plotQuestion(q,[[0,0],[5*dx,5*dy]],dx,dy,[[x,y],[x,y]]);
});
speedDrill('graph','graphSpeed','Speed from a line','Find the time and distance at the blue dot. Check the units.',light=>{
 const km=!light&&r(0,1),dx=km?5:choose([5,10,20]),dy=choose([5,10,20,25]),t=dx*choose([2,3,4,5]),d=dy*r(5,24)/5;
 const v=d*(km?60:1)/t,rounded=Math.round(v*100)/100;
 if(light&&Math.abs(v-rounded)>1e-8)return null;
 const q=item(km?'A train travels at a steady speed. Find its speed in km/h.':'A ball rolls at a steady speed. Find its speed in m/s.'+(Math.abs(v-rounded)>1e-8?' Round to two decimal places.':''),rounded,'Speed = distance ÷ time.',
 km?`Read ${d} km in ${t} min. Divide ${d} by ${t} for km/min, then multiply by 60 for km/h.`:`Read ${d} m at ${t} s. Speed = ${d} ÷ ${t} = ${rounded} m/s${Math.abs(v-rounded)>1e-8?' (rounded)':''}.`,km?'km/h':'m/s');
 return plotQuestion(q,[[0,0],[t,d]],dx,dy,[[0,0],[t,d]],km?'Distance travelled (km)':'Distance travelled (m)',km?'min':'s');
});
speedDrill('graph','graphBack','Returning to the start','The height shows distance from the dock. A falling line means the boat is coming back.',light=>{
 const dx=choose([5,10,20]),dy=choose([5,10,15,20]),t=dx*choose([2,4]),start=light?0:dx,d=dy*r(5,24)/5;
 const pts=start?[[0,d],[start,d],[start+t,0]]:[[0,d],[t,0]];
 const q=item('A boat approaches a dock. What is its speed while moving? Give a positive value.',d/t,'Measure how far the distance falls. Leave out any waiting time.',`The distance drops from ${d} m to 0 m. The moving time is ${start+t} − ${start} = ${t} s. Speed = ${d} ÷ ${t}.`,'m/s');
 return plotQuestion(q,pts,dx,dy,pts.slice(-2),'Distance from dock (m)');
});
speedDrill('graph','graphStops','Stops and round trips','Flat means waiting. A return trip still counts towards distance travelled.',light=>{
 const dx=choose([2,5,10,20]),dy=choose([5,10,15,20]),a=r(1,2)*dx,b=r(1,2)*dx,d=r(6,23)*dy/5,c=5*dx;
 const pts=[[0,0],[a,d],[a+b,d],[c,0]];
 const wait=light?!!r(0,1):false,avg=!light&&r(0,1);
 const q=item('A cyclist rides straight away from home, stops and rides back. '+(wait?'How long is the stop?':avg?'What is the average speed for the whole trip, including the stop?':'How far does the cyclist travel altogether?'),wait?b:avg?2*d/c:2*d,wait?'Find the horizontal section.':'Count both the outward and return distances.',
 wait?`The line is flat from ${a} to ${a+b} s. Subtract the two times.`:`Out ${d} m and back ${d} m gives ${2*d} m.`+(avg?` Divide by all ${c} seconds, including the stop.`:''),wait?'seconds':avg?'m/s':'m');
 return plotQuestion(q,pts,dx,dy,wait?pts.slice(1,3):pts,'Distance from home (m)');
});
speedDrill('graph','graphLegs','Fastest and slowest sections','Compare steepness. Read the change in distance and time for each section.',light=>{
 const dx=choose([5,10,20]),dy=choose([5,10,20,25]),fast=r(0,1);
 const lengths=light?[1,1,1]:shuffle([1,2,2]);
 const rises=shuffle([r(1,3),r(4,7),r(8,14)]);
 const pts=[[0,0]],speeds=[];
 for(let j=0;j<3;j++){
  const t=lengths[j]*dx,d=rises[j]*dy/5;
  pts.push([pts[j][0]+t,pts[j][1]+d]);speeds.push(d/t);
 }
 if(new Set(speeds).size!==3)return null;
 const v=fast?Math.max(...speeds):Math.min(...speeds),i=speeds.indexOf(v),[a,b]=pts.slice(i,i+2);
 const q=item(`A cyclist changes speed. What is the ${fast?'fastest':'slowest'} speed shown?`,v,'Speed is the change in distance divided by the change in time.',`Read each section from left to right. ${speeds.map((speed,j)=>(pts[j+1][1]-pts[j][1])+' m ÷ '+(pts[j+1][0]-pts[j][0])+' s = '+speed+' m/s').join('. ')}. The ${fast?'steepest':'shallowest'} section gives (${b[1]} − ${a[1]}) ÷ (${b[0]} − ${a[0]}) = ${v} m/s.`,'m/s');
 return plotQuestion(q,pts,dx,dy,[a,b]);
});

speedDrill('graph','patrol','Boat patrols · km to m/s','Use just one sloping section. Convert kilometres to metres and minutes to seconds.',light=>{
 const mins=choose([2,4,5,10]),speed=r(2,15),d=mins*60*speed/1000;
 const pts=seq(6,i=>[i*mins,i%2?d:0]);
 const leg=light?0:r(1,4),section=pts.slice(leg,leg+2);
 const dy=mins*speed/50;
 return plotQuestion(item(`A boat shuttles along a straight route. Find its speed from minute ${leg*mins} to minute ${(leg+1)*mins} in m/s.`,speed,
 'A falling line shows the boat moving back. Use the size of the change in distance.',
 `The boat moves ${d} km = ${speed*mins*60} m in ${mins} min = ${mins*60} s. Divide ${speed*mins*60} by ${mins*60}.`,'m/s'),
 pts,mins,dy,section,'Distance from pier (km)','min');
});
speedDrill('rates','unitSwap','Change the units','Match the time and distance units before calculating.',light=>{
 const s=6*r(2,10),t=r(2,12)*5,km=s*t/60;
 const subject=choose(['A ferry','A tram','A train']);
 if(light)return item(`${subject} covers ${km} km in ${t} minutes. What is its speed in km/h?`,s,'Scale up to 60 minutes.',`${km} ÷ ${t} gives km/min. Multiply by 60 for km/h.`,'km/h');
 const x=choose([1,2,4,5,8,10,12,15,20,25]),sec=r(3,24)*10;
 return item(`A drone covers ${x*sec/1000} km in ${sec} seconds. What is its speed in m/s?`,x,'Convert kilometres to metres.',`${x*sec/1000} × 1,000 = ${x*sec} m. Divide by ${sec} seconds.`,'m/s');
});

const paperIds=['cards36','count37','trip38','prices39','team40'];
function paperTask(number,name,t,guide,make){
 const slug=paperIds[number-36];
 starters[slug]=guide;
 drill(t,slug,name,make);
}
paperTask(36,'Repeated digit cards',11,'Group the numbers by their first digit.',(light,sample)=>{
 const [a,b,c,d]=shuffle([1,2,3,4,5,6,7,8,9]);
 const cards=sample?[3,4,4,5]:light?choose([[a,b,b,c],[a,b,c,d],[a,a,b,b]]):choose([[a,b,b,0],[a,a,b,c,d],[a,b,c,0],[a,b,b,c]]);
 const groups=[];
 for(const x of new Set(cards)){
   if(!x)continue;
   const left=cards.slice();left.splice(left.indexOf(x),1);
   const endings=new Set();
   left.forEach((y,i)=>left.forEach((z,j)=>{if(i!==j)endings.add(10*y+z)}));
   groups.push([x,endings.size]);
 }
 return item('Use the cards '+cards.join(', ')+'. How many different three-digit numbers can you make? Each card may be used only once per number.',
 groups.reduce((n,p)=>n+p[1],0),'The first digit cannot be zero. Count identical arrangements only once.',
 'Count different endings. '+groups.map(([x,n])=>'Starting with '+x+' gives '+n).join('. ')+'. Add '+groups.map(g=>g[1]).join(' + ')+'.','',
 fig('Digit cards',cards.map((x,i)=>{let cx=180+54*(i-(cards.length-1)/2);return line('M'+(cx-21)+' 6h42v52h-42Z','#d8f5e9')+labelAt(cx,38,x)}).join(''),65));
});
paperTask(37,'Count a digit in a range',6,'Check ones and tens separately.',(light,sample)=>{
 const k=sample?5:r(2,8),a=sample?46:10*k-r(1,15),b=sample?100:10*k+r(10,light?35:75);
 const nums=seq(b-a+1,i=>a+i),ones=nums.filter(x=>x%10===k),tens=nums.filter(x=>Math.floor(x/10)%10===k);
 return item(`Write every integer from ${a} to ${b} inclusive. How many times do you write the digit ${k}?`,ones.length+tens.length,
 'Count appearances, including repeated digits.',
 `Tens: ${tens[0]} through ${tens.at(-1)} give ${tens.length}. Ones: ${ones.join(', ')} give ${ones.length}. Add both counts. Both digits in ${11*k} count.`);
});
paperTask(38,'Journey time in minutes',8,'One hour is 60 minutes.',(light,sample)=>{
 const speed=sample?90:choose(light?[30,60,90,120]:[45,54,72,75,84,90,96]);
 const t=sample?24:r(2,35)*(light?2:4),d=speed*t/60;
 if(!Number.isInteger(d))return null;
 const bus=sample?'bus':choose(['coach','train','car','bus']);
 return item(`A ${bus} travels at ${speed} km/h. How many minutes does it take to travel ${d} km?`,t,'Time = distance ÷ speed. This gives hours.',
 `In 60 minutes it travels ${speed} km. For ${d} km, use ${d} × 60 ÷ ${speed} = ${t} minutes.`,'minutes');
});
paperTask(39,'Two bills, two prices',5,'Make the number of the first item equal on both bills.',(light,sample)=>{
 const [a,b]=sample?['burgers','salads']:choose([['drinks','cakes'],['books','pens'],['wraps','salads'],['rolls','apples']]);
 const x=sample?90:r(6,28)*10,y=sample?60:r(3,18)*5;
 const n=sample?6:r(3,7),m=light&&!sample?n:n-1,k=sample?3:r(3,5);
 if(n===k&&m!==n)return null;
 const first=n*x+k*y,second=m*x+(k-1)*y;
 const p=m/gcd(n,m),q=n/gcd(n,m),delta=p*k-q*(k-1),cash=p*first-q*second;
 const pound=v=>'£'+(v/100).toFixed(2);
 const explanation=sample?'Divide the first bill by 3. Two burgers and one salad cost 240p. Two bundles cost 480p. Subtract from 570p to get 90p for one burger. Now 240 − 2 × 90 = 60p.':
 n===m?`The only difference is one extra item. Subtract ${second}p from ${first}p.`:
 `Multiply bill 1 by ${p} and bill 2 by ${q}. Both now have ${p*n} ${a}. The difference is ${Math.abs(cash)}p for ${Math.abs(delta)} extra ${b}. Divide by ${Math.abs(delta)}.`;
 return item(`At the same prices, ${n} ${a} and ${k} ${b} cost ${pound(first)}. Another order of ${m} ${a} and ${k-1} ${b} costs ${pound(second)}. How many pence does one ${b.slice(0,-1)} cost?`,y,'Work in pence. Compare bundles with equal numbers of '+a+'.',explanation,'p');
});
paperTask(40,'Working together',4,'Split the job into equal parts. Add the work done each hour.',(light,sample)=>{
 const a=sample?3:r(2,12),b=sample?12:a*choose(light?[2,3]:[2,3,4,5,9]);
 const rate=b/a+1,mins=60*b/rate;
 const job=sample?'plough a field':choose(['paint a fence','tile a floor','pack an order','weed a garden']);
 return item(`One worker can ${job} in ${a} hours. Another takes ${b} hours for the same job. Working together at their usual rates, how many minutes do they need? You can also type hours and minutes, e.g. 1h 15m.`,mins,
 `Imagine the job has ${b} equal parts. How many parts does each worker finish per hour?`,
 `The first does ${b} ÷ ${a} = ${b/a} parts per hour. The other does 1. Together they finish ${rate} parts every 60 minutes. For ${b} parts, calculate ${b} × 60 ÷ ${rate} = ${mins} minutes (${Math.floor(mins/60)} h ${mins%60} min).`,'minutes');
});

speedSkills.rates.push('focus-trip38');

// Paper 10–13. Keep each part separate so progress points to a specific skill.
const p5Ids=[];
function p5Skill(t,slug,name,starter,make){
 p5Ids.push('focus-'+slug);
 starters[slug]=starter;
 drill(t,slug,name,make);
}
p5Skill(5,'undo10','Work backwards','Start at the final number. Undo the last step first.',(light,sample)=>{
 const a=sample?6:r(2,19),b=sample?2:r(2,light?4:9),c=sample?16:r(3,23);
 const part=sample?6:r(3,light?12:28),end=part+c,total=part*b;
 if(!sample&&!light&&r(0,1)){
   return item(`A machine starts at ${total+a}. It subtracts a hidden number, divides by ${b}, then adds ${c}. The result is ${end}. What number was subtracted?`,a,
    'Undo the addition and division to find what was left after subtracting.',`${end} − ${c} = ${part}. Then ${part} × ${b} = ${total}. The missing amount is ${total+a} − ${total} = ${a}.`);
 }
 const name=sample?'Angela':choose(['Elif','Jay','Amir','Beth']);
 return item(`${name} thinks of a number, subtracts ${a}, divides the result by ${b} and adds ${c}. The answer is ${end}. What was the starting number?`,total+a,
  'Go backwards. Undo adding by subtracting, dividing by multiplying, and subtracting by adding.',
  `${end} − ${c} = ${part}. Then ${part} × ${b} = ${total}. Finally, ${total} + ${a} = ${total+a}.`);
});
p5Skill(8,'middle11','Halfway between two values','How far is it from the smaller value to the larger one?',(light,sample)=>{
 const lo=sample?142:r(92,150),gap=sample?19:r(5,22),mid=lo+gap,hi=mid+gap;
 if(!sample&&!light&&r(0,1))return item(`A green ribbon is ${mid} cm long. Its length is halfway between a short ribbon of ${lo} cm and a long ribbon. How long is the long ribbon?`,hi,
  'The gap on either side of the middle is the same.',`${mid} − ${lo} = ${gap} cm. Add the same gap again. ${mid} + ${gap} = ${hi} cm.`,'cm');
 const prompt=sample?`Teijan is ${hi} cm tall and Jonathan is ${lo} cm tall. Sanjay’s height is halfway between theirs. How tall is Sanjay?`:
 choose([`Two plants are ${hi} cm and ${lo} cm tall. A third is halfway between their heights. How tall is it?`,`A mark is halfway between ${lo} cm and ${hi} cm on a tape measure. What reading is it at?`]);
 return item(prompt,mid,'Find half the gap and add it to the smaller measurement.',`${hi} − ${lo} = ${2*gap} cm. Half is ${gap} cm. So ${lo} + ${gap} = ${mid} cm.`,'cm');
});
p5Skill(4,'scale12','Same speed, different distance','Convert the time to minutes before comparing the distances.',(light,sample)=>{
 const vehicle=sample?'motorbike':choose(['coach','train','car','ferry']);
 const [time,parts]=sample?[90,5]:choose(light?[[60,3],[60,4],[90,3],[120,5]]:[[75,5],[90,6],[105,7],[150,5],[135,9]]);
 const km=sample?15:r(6,25),take=sample||light?1:r(2,parts-1),leg=time/parts;
 const duration=sample?'one and a half hours':light?time+' minutes':Math.floor(time/60)+' h '+time%60+' min';
 const intro=`A ${vehicle} covers ${km*parts} km in ${duration} at a steady speed. `;
 const hint=(duration.endsWith('minutes')?'':duration+' = '+time+' minutes. ')+'At this speed, equal parts of the journey take equal times.';
 const work=`Split ${km*parts} km into ${parts} equal stretches of ${km} km. Each takes ${time} ÷ ${parts} = ${leg} minutes.`;
 if(!sample&&!light&&r(0,1))return item(intro+`How far does it travel in ${leg*take} minutes?`,km*take,hint,work+` In ${leg*take} minutes it covers ${take} stretches, so ${take} × ${km} = ${km*take} km.`,'km');
 return item(intro+`How many minutes does it take to travel ${km*take} km?`,leg*take,hint,work+(take>1?` For ${take} stretches, ${take} × ${leg} = ${take*leg} minutes.`:''),'minutes');
});
speedSkills.rates.push('focus-scale12');

const pairText=(high,low)=>`Largest ${high} · Smallest ${low}`;
function extremes(rows,hint,sample,unit=''){
 // Each entry has a printed label and an exact integer in the shared unit.
 const ordered=rows.slice().sort((a,b)=>a[1]-b[1]);
 if(ordered[0][1]===ordered[1][1]||ordered[3][1]===ordered[4][1]||new Set(rows.map(x=>x[0])).size!==5)return null;
 const values=(sample?rows:shuffle(rows)).map(x=>x[0]);
 const largest=ordered[4][0],smallest=ordered[0][0];
 const working=ordered.map(([label,value])=>label+' = '+value+unit).join(', ');
 return {...item('Pick the largest and smallest values. '+values.join('  •  '),1,hint,
  'From smallest to largest, '+working+'.'+(new Set(rows.map(x=>x[1])).size<5?' Equal values can look different.':'')),
  values,largest,smallest,correct:pairText(largest,smallest)};
}
p5Skill(2,'decimals13','Compare decimals','Add zeros on the right until the decimal places line up.',(light,sample)=>{
 const a=r(1,12),d=r(2,8),n=1000*a+100*d;
 const values=sample?['3.2','3.200','3.02','3.21','3.1']:[String(n/1000),(n/1000).toFixed(3),String((n-r(1,9)*(light?10:1))/1000),String((n+r(1,9)*(light?10:1))/1000),String((n-100)/1000)];
 return extremes(values.map(x=>[x,Math.round(Number(x)*1000)]),'Make three decimal places. For example, 0.2 = 0.200, or 200 thousandths.',sample,' thousandths');
});
function compareFractions(values,sample){
 const parts=values.map(label=>{
   if(label.includes('/'))return label.split('/').map(Number);
   const den=10**(label.split('.')[1]?.length||0);
   return [Math.round(Number(label)*den),den];
 });
 const common=parts.reduce((d,[,b])=>d*b/gcd(d,b),1);
 return extremes(values.map((label,i)=>[label,parts[i][0]*(common/parts[i][1])]),
  `Write each value as a fraction with denominator ${common}. Multiply the top and bottom by the same amount. Then compare the tops.`,sample,'/'+common);
}
p5Skill(1,'fractions13','Compare fractions','Find a number that all the denominators divide into.',(light,sample)=>{
 if(sample)return compareFractions(['1/2','2/3','7/9','1','5/9'],true);
 const den=choose(light?[8,10,12,16]:[18,20,24,30,36]);
 const values=shuffle(seq(den,i=>i+1)).slice(0,5).map(x=>{
   const k=gcd(x,den);return x===den?'1':x/k+'/'+den/k;
 });
 return compareFractions(values,false);
});
p5Skill(1,'mixed13','Fractions and decimals','Write each decimal as tenths or hundredths.',(light,sample)=>{
 if(sample){
   const q=compareFractions(['12/25','4/7','0.5','0.12','3/5'],true);
   q.h='Use 0.5 as a halfway mark. Convert the easy fractions to hundredths.';
   q.s='12/25 = 48/100 = 0.48 and 3/5 = 60/100 = 0.6. Now 4/7 is more than half, but less than 3/5 because 20/35 < 21/35. So 0.12 < 0.48 < 0.5 < 4/7 < 0.6.';
   return q;
 }
 const den=light?10:25,other=light?4:choose([7,8]);
 return compareFractions([r(1,den-1)+'/'+den,r(1,other-1)+'/'+other,String(r(1,9)/10),String(r(1,99)/100),r(1,4)+'/5'],false);
});
p5Skill(8,'lengths13','Compare mixed lengths','Change every length to millimetres.',(light,sample)=>{
 const [fraction,mm]=sample?['3/4',750]:choose([['1/4',250],['1/2',500],['3/4',750],['1/5',200],['2/5',400],['4/5',800]]);
 const a=sample?700:mm-r(1,9)*(light?10:1),b=sample?755:mm+r(1,9)*(light?10:1);
 const swap=!sample&&r(0,1),m=swap?b:a,other=swap?a:b;
 return extremes([[fraction+' m',mm],[m/1000+' m',m],[other+' mm',other],[mm/10+' cm',mm],[mm+' mm',mm]],
  '1 m = 1,000 mm and 1 cm = 10 mm. To convert a fraction of a metre, divide 1,000 by the bottom number, then multiply by the top.',sample,' mm');
});

// The three levels share the Revision scheduler, but keep separate marks and drafts.
const equationIds=['focus-eqOne','focus-eqTwo','focus-eqStory'];
const equationPair=(a,b,x,y)=>a+' = '+x+' · '+b+' = '+y;
function equationQuestion(level,form,prompt,answer,hint,steps,guide,labels,unit=''){
 const pair=Array.isArray(answer);
 const q=item(prompt,pair?1:answer,hint,steps.join('\n'),unit);
 if(pair){
   q.fields=labels;
   q.correct=equationPair(...labels,...answer);
 }
 const firstSteps=[
   ['Find the operation next to x.','Treat the bracket as one number.','Which number is being taken away?','A number next to a letter means multiplication.','Leave the division until the addition is undone.'],
   ['Look at the two signs in front of y.','Which letter is worth more?','Line up the copies of x.','How many copies of y make one x?','Compare the y terms first.'],
   ['Draw two bars and mark the extra part.','Use one letter for each price.','Start with the kind that has fewer legs or wheels.','Draw two ages on a number line.','Separate full containers from loose items.']
 ];
 return {...q,eqLevel:level,eqForm:form,starter:firstSteps[level-1][form]||guide};
}
function singleEquation(light,form=r(0,4),sample=false){
 const a=sample?2:r(2,light?5:9),b=sample?6:r(2,light?12:35),c=sample?16:r(3,20);
 const u=sample?6:r(3,light?15:32);
 function ask(line,x,hint,steps,check){
   return equationQuestion(1,form,'Find x.\n'+line,x,hint,[...steps,'Check by putting '+x+' back in. '+check],hint);
 }
 switch(form){
 case 0:
   return light?ask(`x + ${b} = ${u+b}`,u,'Subtract the same number from both sides.',
     [`x = ${u+b} − ${b} = ${u}.`],`${u} + ${b} = ${u+b}.`):
     ask(`${a}x + ${b} = ${a*u+b}`,u,'Remove the added amount before dividing.',
     [`Subtract ${b} from both sides. ${a}x = ${a*u}.`,`Divide by ${a}. x = ${a*u} ÷ ${a} = ${u}.`],`${a} × ${u} + ${b} = ${a*u+b}.`);
 case 1:{
   const extra=light?0:c,x=a*u+b;
   return ask(`(x − ${b}) ÷ ${a}${extra?' + '+extra:''} = ${u+extra}`,x,
    extra?'Undo the addition first.':'Undo division by multiplying both sides.',
    [...(extra?[`Subtract ${extra}. (x − ${b}) ÷ ${a} = ${u}.`]:[]),
     `Multiply by ${a}. x − ${b} = ${a*u}.`,`Add ${b}. x = ${a*u} + ${b} = ${x}.`],
    `(${x} − ${b}) ÷ ${a}${extra?' + '+extra:''} = ${u+extra}.`);
 }
 case 2:{
   const k=light?1:a;
   return ask(`${k*u+b} − ${k===1?'':k}x = ${b}`,u,'Find the amount taken away from the starting number.',
    [`The amount taken away is ${k*u+b} − ${b} = ${k*u}.`,...(light?[]:[`That is ${k} copies of x. x = ${k*u} ÷ ${k} = ${u}.`])],
    `${k*u+b} − ${k===1?'':k+' × '}${u} = ${b}.`);
 }
 case 3:
   return light?ask(`${a}x = ${a*u}`,u,`${a}x means ${a} equal copies of x.`,[`Divide both sides by ${a}. x = ${a*u} ÷ ${a} = ${u}.`],`${a} × ${u} = ${a*u}.`):
    ask(`${a}(x + ${b}) = ${a*(u+b)}`,u,'Find the value of one whole bracket first.',
     [`Divide by ${a}. x + ${b} = ${u+b}.`,`Subtract ${b}. x = ${u+b} − ${b} = ${u}.`],`${a} × (${u} + ${b}) = ${a*(u+b)}.`);
 default:
   return light?ask(`x ÷ ${a} + ${b} = ${u+b}`,a*u,'Undo the addition before the division.',
     [`Subtract ${b}. x ÷ ${a} = ${u}.`,`Multiply by ${a}. x = ${u} × ${a} = ${a*u}.`],`${a*u} ÷ ${a} + ${b} = ${u+b}.`):
    ask(`${a+1}x + ${b} = x + ${a*u+b}`,u,'Remove one copy of x from both sides.',
     [`${a}x + ${b} = ${a*u+b}.`,`Subtract ${b}. ${a}x = ${a*u}.`,`Divide by ${a}. x = ${u}.`],`Both sides equal ${(a+1)*u+b}.`);
 }
}
function twoEquations(light,form=r(0,4),sample=false){
 const y=sample?45:r(2,light?15:30),d=sample?105:r(1,light?15:45),x=y+d;
 const k=light?2:r(2,5);
 function ask(first,second,ans,hint,steps,check,labels=['x','y']){
   return equationQuestion(2,form,'Find both values.\n'+first+'\n'+second,ans,hint,
    [...steps,'Check both equations. '+check],hint,labels);
 }
 switch(form){
 case 0:{
   const sum=x+y;
   return ask(`x + y = ${sum}`,`x − y = ${d}`,[x,y],'Add the equations. The + y and − y cancel.',
     [`2x = ${sum} + ${d} = ${2*x}. Divide by 2 to get x = ${x}.`,`Now y = ${sum} − ${x} = ${y}.`],
     `${x} + ${y} = ${sum} and ${x} − ${y} = ${d}.`);
 }
 case 1:{
   const m=sample?2:light?1:k,sum=x+m*y;
   return ask(`b + ${m===1?'':m}c = ${sum}`,`c = b − ${d}`,[x,y],'The second line means b is bigger than c. Write b as c plus the gap.',
    [`Replace b with c + ${d}. Now ${m+1}c + ${d} = ${sum}.`,`Remove the extra ${d}. ${m+1}c = ${sum-d}, so c = ${sum-d} ÷ ${m+1} = ${y}.`,`b = ${y} + ${d} = ${x}.`],
    `${x} + ${m} × ${y} = ${sum} and ${y} = ${x} − ${d}.`,['b','c']);
 }
 case 2:{
   const a=light?1:r(2,4),b=light?1:r(2,4),add=light?1:r(2,4),left=a===1?'x':a+'x',right=b===1?'y':b+'y';
   const low=a*x+b*y,high=low+add*y;
   return ask(`${left} + ${b+add}y = ${high}`,`${left} + ${right} = ${low}`,[x,y],'Subtract the lower equation from the upper one. The x terms match.',
    [`The ${add===1?'extra y is':add+' extra copies of y are worth'} ${high} − ${low} = ${add*y}. So y = ${y}.`,
     `Use the second equation. ${left} = ${low} − ${b*y} = ${a*x}. ${a===1?'So':'Divide by '+a+' to get'} x = ${x}.`],
    `${a*x} + ${(b+add)*y} = ${high} and ${a*x} + ${b*y} = ${low}.`);
 }
 case 3:{
   const extra=light?0:d,first=k*y+extra,sum=first+y;
   return ask(`x = ${k}y${extra?' + '+extra:''}`,`x + y = ${sum}`,[first,y],'Replace x in the second line with the whole right side of the first line.',
    [`There are ${k+1} copies of y${extra?' and an extra '+extra:''}.`,
     `y = ${extra?'('+sum+' − '+extra+')':sum} ÷ ${k+1} = ${y}.`,`x = ${sum} − ${y} = ${first}.`],
     `${first} = ${k} × ${y}${extra?' + '+extra:''} and ${first} + ${y} = ${sum}.`);
 }
 default:{
   const a=light?1:r(2,4),sum=x+y,total=a*sum+x;
   return ask(`x + y = ${sum}`,`${a+1}x + ${a===1?'':a}y = ${total}`,[x,y],
    a===1?'The second line has one extra x.':`Multiply the first equation by ${a} to match the y terms.`,
    [`${a===1?'One x and one y add up to':a+' copies of the first line give'} ${a*sum}. The second line has one more x.`,
     `x = ${total} − ${a*sum} = ${x}.`,`y = ${sum} − ${x} = ${y}.`],
     `${x} + ${y} = ${sum} and ${(a+1)*x} + ${a*y} = ${total}.`);
 }
 }
}
function equationStory(light,form=r(0,4),sample=false){
 function ask(text,labels,values,hint,steps){
   return equationQuestion(3,form,text,values,hint,steps,hint,labels);
 }
 switch(form){
 case 0:{
   const [name,other,thing]=choose([['Leo','Mia','stickers'],['Asha','Finn','marbles'],['Ivy','Ben','points']]);
   const y=r(4,light?25:50),gap=r(2,light?15:30),k=light?1:r(2,4),x=k*y+gap,sum=x+y;
   return ask(`${name} and ${other} have ${sum} ${thing} altogether. ${name} has ${gap} more ${thing} than ${k===1?other:k+' times the number '+other+' has'}. How many does each have?`,
    [name,other],[x,y],'Take away the extra amount first. How many equal shares are left?',
    [`Let x be ${name}’s total and y be ${other}’s. Then x + y = ${sum} and x = ${k===1?'':k}y + ${gap}.`,
     `Remove the extra ${gap}. That leaves ${sum-gap} in ${k+1} equal shares.`,
     `${other} has ${sum-gap} ÷ ${k+1} = ${y}. ${name} has ${sum} − ${y} = ${x}.`,
     `Check the clue. ${k} × ${y} + ${gap} = ${x}.`]);
 }
 case 1:{
   const [a,b]=sample?['burger','salad']:choose([['pen','ruler'],['cake','drink'],['apple','pear'],['roll','juice']]);
   const x=sample?90:r(6,25)*5,y=sample?60:r(4,19)*5;
   const n=sample?2:r(2,4),k=sample?3:light?1:r(2,4),m=sample?2:light?1:r(2,3);
   const bundle=n*x+y,first=k*bundle,second=m*bundle+x;
   const cost=v=>light?v+'p':'£'+(v/100).toFixed(2);
   const order=(i,j)=>`${i} ${a}s and ${j} ${b}${j===1?'':'s'}`;
   return ask(`${order(n*k,k)} cost ${cost(first)}. At the same prices, ${order(n*m+1,m)} cost ${cost(second)}. What does each item cost in pence?`,
    [a+' (p)',b+' (p)'],[x,y],'Work in pence. Make the number of '+b+'s the same in each order.',
    [`Use x for one ${a} and y for one ${b}. In pence, ${n*k}x + ${k===1?'':k}y = ${first} and ${n*m+1}x + ${m===1?'':m}y = ${second}.`,
     k===1?`Both bills have one ${b}. Only one extra ${a} separates them.`:
       `Divide the first bill by ${k}. A bundle of ${n} ${a}s and one ${b} costs ${bundle}p. Now ${m} bundles cost ${m*bundle}p.`,
     `The extra ${a} costs ${second} − ${m*bundle} = ${x}p. One ${b} costs ${bundle} − ${n} × ${x} = ${y}p.`,
     `Check the second bill. ${n*m+1} × ${x} + ${m} × ${y} = ${second}p.`]);
 }
 case 2:{
   const [a,b,place,part,low,high]=choose(light?
    [['bikes','trikes','playground','wheels',2,3],['hens','rabbits','farm','legs',2,4]]:
    [['bikes','go-karts','park','wheels',2,4],['ladybirds','spiders','garden','legs',6,8]]);
   const x=r(3,light?12:25),y=r(2,light?10:24),n=x+y,total=low*x+high*y;
   return ask(`At the ${place} there are ${n} ${a} and ${b} in total, with ${total} ${part} altogether. Count ${low} ${part} each for ${a} and ${high} each for ${b}. How many are there of each kind?`,
    [a,b],[x,y],`Imagine all ${n} have just ${low} ${part} each. How many ${part} are missing?`,
    [`Let x count ${a} and y count ${b}. Then x + y = ${n} and ${low}x + ${high}y = ${total}.`,
     `Start with ${n} × ${low} = ${low*n} ${part}. The extra ${total} − ${low*n} = ${(high-low)*y} come from the ${b}.`,
     `Each swap adds ${high-low}. So there are ${(high-low)*y} ÷ ${high-low} = ${y} ${b} and ${n} − ${y} = ${x} ${a}.`,
     `Check the ${part}. ${low*x} + ${high*y} = ${total}.`]);
 }
 case 3:{
   const years=r(2,7),y=r(4,14),gap=r(2,9),x=y+gap,offset=light?0:years;
   const [a,b]=choose([['Grace','Max'],['Oliver','Ada'],['Jess','Harry']]);
   const total=x+y+2*offset;
   return ask(`${a} is ${gap} years older than ${b}. ${offset?'In '+years+' years, their ages will add up':'Their ages now add up'} to ${total} years. How old are they now?`,
    [a+' (years)',b+' (years)'],[x,y],offset?'Both people age by the same number of years. The age gap stays the same.':'Remove the age gap and share the rest equally.',
    [...(offset?[`Subtract ${years} years for each person. Their ages now add to ${total} − ${2*years} = ${x+y}.`]:[]),
     `Let x and y be their ages now. x + y = ${x+y} and x − y = ${gap}.`,
     `${b} is (${x+y} − ${gap}) ÷ 2 = ${y}. ${a} is ${y} + ${gap} = ${x}.`,
     `Check the total${offset?' in '+years+' years':''}. ${x+offset} + ${y+offset} = ${total}.`]);
 }
 default:{
   const [name,pack]=choose([['beads','bag'],['cards','pack'],['pencils','box']]);
   const plural=pack==='box'?'boxes':pack+'s';
   const x=r(4,light?15:30),loose=r(2,light?8:21),a=r(2,5),b=light?1:r(2,4),sum=a*x+loose;
   if(light)return equationQuestion(3,form,`There are ${a} full ${plural} of ${name} and ${loose} loose ${name}. There are ${sum} ${name} in total. Each full ${pack} holds the same number. How many are in one full ${pack}?`,
     x,'Subtract the loose items before sharing.',[`Let x be the number in one ${pack}. ${a}x + ${loose} = ${sum}.`,
      `The full ${plural} hold ${sum} − ${loose} = ${a*x}. Divide by ${a} to get ${x}.`,`Check. ${a} × ${x} + ${loose} = ${sum}.`],
     'Which items are loose?',null,name);
   const large=b*x+loose,total=a*x+large;
   return ask(`A large ${pack} holds ${loose} more ${name} than ${b} small ${plural} together. One large ${pack} and ${a} small ${plural} hold ${total} ${name}. How many ${name} fit in each size of ${pack}?`,
    ['Small','Large'],[x,large],'Replace the large container with small ones and a few loose items.',
    [`Let x be the small capacity and y the large one. y = ${b}x + ${loose} and ${a}x + y = ${total}.`,
     `Remove ${loose} extra ${name}. ${a+b} small ${plural} hold ${total-loose}.`,
     `Small = ${total-loose} ÷ ${a+b} = ${x}. Large = ${b} × ${x} + ${loose} = ${large}.`,
     `Check. ${a} × ${x} + ${large} = ${total}.`]);
 }
 }
}
drill(5,'eqOne','Level 1 · One unknown',singleEquation);
drill(5,'eqTwo','Level 2 · Two unknowns',twoEquations);
drill(10,'eqStory','Level 3 · Word problems',equationStory);

// Q22 uses a total and a comparison, without a count of the creatures.
const eyeScenes=[
 ['monsters','aliens','eyes','In a video game'],
 ['robots','rovers','lights','At a space station'],
 ['dragons','griffins','wings','On a fantasy island'],
 ['small bags','large bags','marbles','In a puzzle box'],
 ['red chests','blue chests','coins','On a treasure hunt']
];
function countPairs(a,b,total){
 const pairs=[];
 for(let y=Math.floor((total-1)/b);y>0;y--){
   const left=total-b*y;
   if(left%a===0)pairs.push([left/a,y]);
 }
 return pairs;
}
const countPools=new Map();
function countPool(light){
 if(!countPools.has(light)){
   const pool=[];
   for(const [a,b] of light?[[2,3],[2,5],[3,4],[3,5]]:[[3,7],[4,7],[4,9],[5,7],[5,8],[6,7]]){
     for(let total=12;total<=(light?45:105);total++){
       const pairs=countPairs(a,b,total);
       if(pairs.length<2)continue;
       for(const moreY of [true,false]){
         const possible=pairs.filter(([x,y])=>moreY?y>x:x>y);
         if(possible.length===1&&Math.min(...possible[0])>=2)pool.push([a,b,total,moreY]);
       }
     }
   }
   countPools.set(light,pool);
 }
 return countPools.get(light);
}
function eyePuzzle(light,sample=false){
 const [a,b,total,moreY]=sample?[4,7,68,true]:choose(countPool(!!light));
 const [left,right,unit,scene]=sample?eyeScenes[0]:choose(eyeScenes);
 const pairs=countPairs(a,b,total),[x,y]=pairs.find(([i,j])=>moreY?j>i:i>j);
 const more=moreY?right:left,fewer=moreY?left:right;
 const max=Math.floor((total-1)/b),rest=total-max*b;
 const text=`${scene}, ${left} have ${a} ${unit} each and ${right} have ${b} each. There is at least one of each kind and ${total} ${unit} in total. There are more ${more} than ${fewer}. How many of each kind are there?`;
 const hint=`Try a number of ${right}. Subtract their ${unit} from ${total}. Can you split the rest into groups of ${a}?`;
 const steps=[
  `Start with as many ${right} as possible. ${total} − ${max} × ${b} = ${rest}. `+(rest%a?`That leaves ${rest}, which cannot be split into whole groups of ${a}.`:`That gives ${rest/a} groups of ${a}.`),
  `Try one fewer each time. Each step gives back ${b} ${unit}. Keep only whole groups of ${a}.`,
  ...pairs.map(([i,j])=>`${total} − ${j} × ${b} = ${a*i}. So ${left} = ${i} and ${right} = ${j}. `+(j===y?`Keep this pair because ${Math.max(i,j)} > ${Math.min(i,j)}.`:`Cross this out. It fails the “more ${more}” clue.`)),
  `Check both clues. ${x} × ${a} + ${y} × ${b} = ${total}, and there are more ${more} than ${fewer}.`
 ];
 return equationQuestion(3,5,text,[x,y],hint,steps,`Which group must be bigger? Make two columns for ${left} and ${right}.`,[left,right]);
}
drill(11,'eyes22','Q22 · Monsters and aliens',light=>eyePuzzle(light));

// Q23. Build a family from one integer product, using integer scale factors.
function factPair(light){
 const pick=()=>r(light?2:10,light?9:98)*10+r(1,9);
 const a=pick(),b=pick();
 return [a,a===b?b+10:b];
}
function fact23(light,part=r(0,4),pair=factPair(light),sample=false){
 const [a,b]=pair,p=a*b;
 const fmt=v=>v.toLocaleString('en-GB',{maximumFractionDigits:4});
 const fact=`${a} × ${b} = ${fmt(p)}`;
 function make(expr,ans,guide,hint,...steps){
   return {...item(`Use ${fact}\n${expr}`,ans,hint,steps.join('\n')),starter:guide,factPart:part};
 }
 if(part===0){
   const i=sample?100:light?10:choose([10,100]),j=sample?100:light?choose([1,10]):100;
   return make(`${fmt(a/i)} × ${fmt(b/j)}`,p/(i*j),'Compare each number with the one directly above it.',
    'When a factor gets smaller, the product gets smaller by the same factor.',
    `${a} ÷ ${i} = ${fmt(a/i)}. `+(j===1?`${b} stays the same.`:`${b} ÷ ${j} = ${fmt(b/j)}.`),
    `Divide the product by ${j===1?i:i+' × '+j+' = '+fmt(i*j)}. So ${fmt(p)} ÷ ${fmt(i*j)} = ${fmt(p/(i*j))}.`);
 }
 const [divisor,other]=sample?(part===3?[a,b]:[b,a]):choose([[a,b],[b,a]]);
 const inverse=`${fmt(p)} ÷ ${divisor} = ${other}`;
 if(part===1){
   return make(`${fmt(p)} ÷ ${divisor}`,other,'Find the product in the first line.',
    'Division undoes multiplication.',`One factor is ${divisor}. The other is ${other}, so ${inverse}.`,
    `Check by multiplying. ${other} × ${divisor} = ${fmt(p)}.`);
 }
 if(part===2){
   const k=sample?100:light?10:choose([100,1000]);
   return make(`${fmt(p/k)} ÷ ${fmt(divisor/k)}`,other,'Compare both numbers with the original division.',
    'Multiplying both numbers in a division by the same amount keeps the answer unchanged.',
    `Multiply both by ${fmt(k)}. The first becomes ${fmt(p)} and the second becomes ${divisor}.`,
    `Use the original multiplication backwards. ${inverse}.`);
 }
 if(part===3){
   const k=sample?100:light?10:choose([100,1000]);
   return make(`${fmt(p/k)} ÷ ${divisor}`,other/k,'Which number in the division stayed the same?',
    'Only the number being shared got smaller. The number of groups stayed the same.',
    `Start with ${inverse}.`,`The amount to share was divided by ${fmt(k)}. Divide each share by ${fmt(k)} too. ${other} ÷ ${fmt(k)} = ${fmt(other/k)}.`);
 }
 const k=light?10:choose([10,100]),m=light?1:choose([10,100]);
 return make(`${fmt(divisor/k)} × ? = ${fmt(p*m)}`,other*k*m,'Find the missing factor in the original fact first.',
  'A smaller first factor needs a larger partner to make the same product.',
  `Start with ${inverse}. Divide the first factor by ${k}, so multiply its partner by ${k} to get ${fmt(other*k)}.`,
  ...(m===1?[]:[`The target product is also ${m} times larger. Multiply by ${m} again to get ${fmt(other*k*m)}.`]),
  `Check. ${fmt(divisor/k)} × ${fmt(other*k*m)} = ${fmt(p*m)}.`);
}
drill(2,'facts23','Q23 · Use a known product',light=>fact23(light));
