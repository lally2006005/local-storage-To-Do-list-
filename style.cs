*{

margin:0;

padding:0;

box-sizing:border-box;

font-family:Arial,sans-serif;

}


body{

background:white;

display:flex;

justify-content:center;

align-items:center;

min-height:100vh;

}


.todo-card{

width:450px;

background:wheat;

padding:25px;

border-radius:10px;

box-shadow:0 0 10px rgba(0,0,0,0.2);

}


h2{

text-align:center;

color:palevioletred;

margin-bottom:20px;

}


.input-section{

display:flex;

gap:10px;

}


#taskInput{

flex:1;

padding:10px;

border:1px solid lightblue;

border-radius:5px;

padding: 15px;

margin-top: 15px;

}


button{

padding:10px 15px;

border:none;

border-radius:5px;

cursor:pointer;

color:white;

}


.add-button{

background:navy;

}


ul{

list-style:none;

margin-top:20px;

}


li{

display:flex;

justify-content:space-between;

align-items:center;

padding:10px;

margin-bottom:10px;

background:white;

border-radius:5px;

}


.completed{

text-decoration:line-through;

color:gray;;

}


.actions button{

margin-left:5px;

}


.edit-button{

background:blue;

color: white;

border: none;

padding: 8px 15px;

border-radius: 5px;

cursor: pointer;

font-size: 14px;

font-weight: bold;

}


.delete-button{

background:red;

color: white;

border: none;

padding: 8px 15px;

border-radius: 5px;

cursor: pointer;

font-size: 14px;

font-weight: bold;

}


.stats{

margin-top:15px;

text-align:center;

font-weight:bold;

}