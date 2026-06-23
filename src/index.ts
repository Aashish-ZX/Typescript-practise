const msg: string = "TypeScript works!";
console.log(msg);

greet();
function greet(){
    console.log("hello its me aashish " );
}

shout();
const	shout	=	():	void	=>	console.log("HEY");

async	function	getUser(id:	number):	Promise<string>	{
if	(id	<	0)	throw	new	Error("bad	id");
return	`user-${id}`;	
}
async	function	main()	{
try	{
const	u	=	await	getUser(1);	//	"user-1"
console.log(u);
}	catch	(e)	{
console.error("failed:",	e);
}
}
main()

const user ={
    name:"ram",
    say(){
        console.log(this.name);
    
    }
};
user.say();

class	Counter	{
count	=	0;

incArrow	=	()	=>	{	this.count++;	
console.log(`${this.count++}`);
}

incRegular()	{	this.count++;
    console.log(`${this.count++}`);
	}
}
const	c	=	new	Counter();
setTimeout(c.incArrow,	4000);			
setTimeout(c.incRegular, 6000);

for	(var i=0; i<6; i++)	{
    setTimeout(()	=>	console.log(i),	2000);
}

for	(let i=0; i<6; i++)	{
    setTimeout(()	=>	console.log(i),	3000);
}

type	Pet	=	{	swim:	()	=>	void	}	|	{	fly:	()	=>	void	};
function	canSwim(p:	Pet):	p	is	
{	swim:	()	=>	void	}	
{
return	"swim"	in	p;
}
function	move(p:	Pet)	{
if	(canSwim(p))
    	p.swim();	
}


function longest<T extends { length: number }>(
    a: T,
    b: T
): T {

return a.length >= b.length ? a : b;

}
console.log(longest("hello",	"hi"));
console.log(longest([1,	2,	3],	[9,2,3]));	


type	User	=	{	name:	string;	address?:	
    {	city?:	string	}	};
const	user:	User	=	{	name:	"Sita"	};
const	city	=	user.address?.city	??	"Unknown";
const	count	=	0;
console.log(count	||	5);
console.log(count	??	5);	

let	a:	any	=	"text";
// a.foo.bar.baz();	

let	u:	unknown	=	"aashshsd1323";
if	(typeof	u	===	"string"){
console.log(u.toUpperCase());	}

let value: unknown = 50;
if (typeof value === "number") {
    console.log(value + 5);
}
function fail( msg:string ): never{
    throw new Error(msg);
}


async function getUser(id: number) {
    if (id === 2)
        throw Error("bad");
    return `user-${id}`;
}

const ids = [1, 2, 3];

console.log(
    await Promise.allSettled(
        ids.map(getUser)
    )
);

type State =
| { status: "loading" }
| { status: "success"; data: string }
| { status: "error"; message: string };
function render(s: State): string {
    switch (s.status) {
        case "loading":
            return "Loading...";
case "success":
    return s.data;
    case "error":
        return s.message;
        default:
            const _exhaustive: never = s;
            return _exhaustive;
    }
}

function greet (name:string ):string{
    return `hello, ${name}`;

}
const msg:string =greet("its me  Aashish ");
console.log(msg);


function greet(nam:string):string{
    return "hello ," + nam ;
}
const msg = greet("it is done");
console.log(msg);


let isprime:boolean = true;
let result = false;
let decimal:number = 3.33;
const hugeNumber = BigInt(9007199254740991);
let name:string = "Aashihs";
let score:number[] = [100,200,233]
let flags =[true, false,false];
console.log(isprime);
console.log(result);
console.log(decimal);
console.log(hugeNumber);
console.log(score);
console.log(flags);
console.log(`its me ${name} and my lucky number is ${decimal}`);


function multiply (x:number,y:number){
return x*y;
}
var re = multiply(3,7);
console.log(re);
let sccore = 100;  
console.log(typeof sccore);

let location;  //its type is any mean we can also return the string and later it changed it to the number ;
location = "BKT";  
console.log(location);
location = 3;

function processvalue(value:unknown){
    if(typeof value ==="string"){
        console.log(value.toUpperCase())
    }
    else if(Array.isArray(value)){
        console.log(value.length);
    }
}
processvalue("aashis bajracharya");
processvalue([1,2,34,4,6]);

function throeerror(msg:string):never{
    throw new Error(msg);
}

type Circle = { kind: 'circle' };
type Square = { kind: 'square' };
type Rectangle = { kind: 'rectangle' };

type Shape = Circle | Square | Rectangle;

function get(shape: Shape): number {
    switch (shape.kind) {
        case 'circle':
            return 1 + 2;
        case 'square':
            return 2 + 2;
        case 'rectangle':
            return 4 + 4;
        default:
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;
    }
}

console.log(get({kind:'circle'}));
console.log(get({kind:'square'}));
console.log(get({kind:'rectangle'}));