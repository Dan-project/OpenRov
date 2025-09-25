(function (window, $, undefined) {
  'use strict';
  var udp_test;
  udp_test = function udp_test(cockpit) {
    console.log('Loading udp_test plugin in the browser.');
    var rov = this;
    // Instance variables
    rov.cockpit = cockpit;
    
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
	var message = Buffer.from('x');
	
	client.send(message, 32500, host, function(err, bytes) {
    if (err) throw err;
    console.log('envoyer_a_python ' + host +':'+ port);
    client.close();
	});
}
    
    
  };
  window.Cockpit.plugins.push(udp_test);
}(window, jQuery));
