const mysql=require ('mysql2');
var connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"info123",
    database:"shopping"
});
connection.connect(function(err){
connection.query("insert into product values('pizza','food',200),('dabeli','food',150),('noodles','food',100)",function(err,result, fields){
    if(err) throw err;
    console.log(result);
});
});
connection.connect(function(err){
connection.query("insert into customer values('john','123 main st'),('jane','456 oak ave'),('bob','789 pine rd')",function(err,result, fields){
    if(err) throw err;
    console.log(result);
});
});
module.exports=connection;