// UDP连接-client
// var readline_udp = require('readline-sync');
var PORT = 31000; 
var HOST = '127.0.0.1';
var dgram = require('dgram');
// 二进制化

var message = new Buffer('xxxx');
var client = dgram.createSocket('udp4');

client.send(message, 0, message.length, PORT, HOST, function(err, bytes) {
    if (err) throw err;
    console.log('UDP message sent to ' + HOST +':'+ PORT);
    client.close();
});

