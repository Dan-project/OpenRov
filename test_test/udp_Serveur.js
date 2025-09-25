// UDP connection-server
var PORT = 31000;
var HOST = '127.0.0.1';
var dgram = require('dgram');
var server = dgram.createSocket('udp4');

// connection
server.on('listening', function () {
    var address = server.address();
    console.log('UDP Server listening on ' + address.address + ":" + address.port);
});

// envoyer une commande
server.on('message', function (message, remote) {
//    console.log(remote.address + ':' + remote.port +' - ' + message);
	var Com_udp = message.toString();
	if (Com_udp=='avancer'){
		console.log('avancer');
	} else if (Com_udp=='vitesse') {
		console.log('vitesse');
	} else {
		console.log('entrer une autre commande');
	};
	
	envoyer_a_python();
});

server.bind(PORT, HOST);

var envoyer_a_python = function(){
	
	var port = 32500;
	var host = '127.0.0.1';
	var client = dgram.createSocket('udp4');
	var message = new Buffer('x');
	
	client.send(message, 0, message.length, 32500, host, function(err, bytes) {
    if (err) throw err;
    console.log('envoyer_a_python ' + host +':'+ port);
    client.close();
	});
}

