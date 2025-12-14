const Menu = ( timeFt , Bot , sender , groupName  , groupMembers ) => {  
return `${timeFt} @${sender ? sender.split('@')[0] : 'usuario'} 
GRUPO : ${groupName}

• LISTA DE COMANDOS •


 - ADM -
 
/modoadmin 1/0
/todos
/everyone
/kick
/hidetag
 
 - DONO -

/antiprivado            
/revelarvisu
/reiniciar
/bangp
/unbangp
/boton
/botoff
      
 - INFO -

/ping
/perfil       
/rankcoins
/ranknivel
                  
 - FIGURINHA -

/sticker
/attp
/attp2
/attp3 
/toimg       
      
 - FERRAMENTAS -
    
/play
/playvideo
/tiktokvideo
/tiktokaudio           
/buscarapk
/baixarapk
/tomp3     
                  
 - ECONOMIA -            

/pix
/nivel
/roletarussa
/minerar
/tigrinho
/daily                
/levelup`}
module.exports = Menu 
