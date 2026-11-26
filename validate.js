function MyForm(){
let name=document.getElementById("name").value;
let number=document.getElementById("number").value;
if(name==""||number=="")
{
alert("enter all fields");
return false;
}
if(number.length!=10)
{
alert("number is not correct");
return false;
}
