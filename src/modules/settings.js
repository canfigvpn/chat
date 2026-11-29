/** Local settings initialization. */
export function initSettings(){try{const name=localStorage.getItem("roomName");if(name){const b=document.getElementById("nameBtn");if(b)b.title="نام: "+name;}}catch{}}
