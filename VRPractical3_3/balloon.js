class Balloon{
    constructor(x, y, z){
        this.x;
        this.y;
        this.z;
        this.dx = 0.2;

        this.obj = carTemplate.cloneNode(true);
        this.obj.addEventListener("click", ()=>{
            this.drive = true;
        })
    
        this.obj.setAttribute("position",{x:x, y:y, z:z});
        scene.append(this.obj);  
    
  }
  drive(){
    if(this.drive){
        this.x += this.dx;
        this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
        this.obj.setAttribute("opacity", 0);
    }
  }

}
