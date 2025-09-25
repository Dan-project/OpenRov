// UDP connection-server
var PORT = 32500;
var HOST = '127.0.0.1';
var dgram = require('dgram');
var server = dgram.createSocket('udp4');
server.on('listening', function () {
    console.log('aaa')
});
server.on('message', function () {
	console.log('xxx')
});
server.bind(PORT, HOST);