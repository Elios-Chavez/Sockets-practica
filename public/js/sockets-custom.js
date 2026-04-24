const socket = io('http://127.0.0.1:3000');
        socket.on('connect',function(){
            console.log('Conectado al servidor');
        });

        socket.on('disconnect', function(){
            console.log('Perdimos conexion con el servidor');
        });

        //Enviar informacion
        socket.emit('enviarMensaje',{
            usuario:'Elios',
            mensaje:'Hola Mundo'
        },
        function(resp){
            console.log('Respuesta del servidor: ',resp);
        }
        );

        //Escuchar informacion
        socket.on('enviarMensaje', function(mensaje) {
            console.log('Servidor: ',mensaje);
        });