/*
1.dynamic url routing+ useSearchParams() query url routing 

2.frontend+backend+websocket+postgress db
make whatsapp clone  with realtime if userIs not online then store 
the msg to receiver user db and when it comes then show old 
data  and also strat real time chat 

sender=JOIN,MSG_SENT_SUCESSFULLY,MSG_SEEN_SUCESSFULLY
reciver=JOIN,ONE_ON_ONE_CHAT,

//ps: how do you save any new incoming msg to backend sql db ? 
ans:-(type==='ONE_ON_ONE_CHAT'){
setIncomingMsg(msg)
send  that  incoming msg to backend postgress sql db 



//ps: how do you save the new incoming msg  to backend db
if  the reciver is not connected to websocket? 
ans:-1st opN:-when sender join then sender get the all activeUserArray 
arr see if reciverId is active create 2 seprate function 
1.socketOneOnOneCall,2.backendOneOnOneCall
if reciver is in active array then then call the socketOneOnOneCall function
else call the backendOneOnOneCall 
before sending msg 1st check 

join
if(activeUsersArr.include(reciversId)){
socketChat()
}else{
nonSocketChat() 
    }

socketChat()send to scoket+ save to sql db 
nonSocketChat()save to sql db only 




call the oneOnOne func 
websocket function  and before sedning 









//ps: how do you show the previous incoming msg from backend db 
all msg when reciver was not connected to websocket? 
the moment user  open the page then use useeffect and get the 
data from backend. 


*/















