// function add(a,b){
//     return a+b;
// }
// var result=add(2,3);
// console.log(result);

// var add =function(a,b){
//     return a+b;
// };
// var result=add(2,3);
// console.log(result);

// (function(){
//     console.log("runned");
// })();

// function callback(){
//     console.log("hi");
// }

// const add=function(a,b,callback){
//     var result=a+b;
//     console.log(result);
//     callback();
// }
// add(3,4,callback);

var fs=require('fs');
var os=require('os');
var user=os.userInfo();
console.log(user.username);

fs.appendFile('text.txt','hi'+user.username+'!',()=>{
    console.log("done");
});
