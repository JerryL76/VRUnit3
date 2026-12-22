class Balloon{
    constructor(x, y, z){
        this.x;
        this.y;
        this.z;
        this.dx = 0.2;

        this.obj = balloonTemplate.cloneNode(true);
        this.obj.addEventListener("click", ()=>{
            this.pop = true;
        })
    
        this.obj.setAttribute("position",{x:x, y:y, z:z});
        scene.append(this.obj);  
    
  }
  drive(){
    if(this.pop){
        this.obj.setAttribute("opacity", 0);
    }
  }

}
