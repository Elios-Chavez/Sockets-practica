const { io } = require('../server');




//Mensaje de cliente conectado
io.on('connection', (client) => {



    console.log('Usuario conectado');
    

    client.emit('enviarMensaje', {usuario:'Admin', mensaje: 'Bienvenido al mundo gotico'
    });

    client.on('disconnect',() => {
        console.log('Usuario desconectado');    
    });
    client.on('enviarMensaje',(data,callback)=>{

        console.log(data);
        client.broadcast.emit('enviarMensaje', data);
        //if(mensaje.usuario){
           // callback(
           // {resp:'Todo salio bien datos guardados!'
          //  }
         //   );
        //}else{
          //  callback({error:'El  mensaje no fue entregado correctamente!'});
        //}
    });
});
//Escuchar el mensaje del cliente
