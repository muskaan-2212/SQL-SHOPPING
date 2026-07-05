const mysql=require ('mysql2');
var connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"info123",
    database:"shopping"
});
connection.connect(function(err){
connection.query("CREATE TABLE product(pname VARCHAR(25), category VARCHAR(25), price INT(10))",function(err,result, fields){
    if(err) throw err;
    console.log(result);
});
});
connection.connect(function(err){
connection.query("CREATE TABLE customer(cname VARCHAR(25), address VARCHAR(50))",function(err,result, fields){
    if(err) throw err;
    console.log(result);
});
});
module.exports=connection;
