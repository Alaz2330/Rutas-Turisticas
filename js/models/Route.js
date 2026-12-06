class Route{
    constructor(json) {
        this.id = json ? json.id : 0;
        this.nombre = json ? json.nombre : "";
        this.ciudad = json && json.ciudad 
            ? new City(json.ciudad) 
            : new City();
        this.tipo = json && json.tipo
            ? new Type(json.tipo)
            : new Type();
        this.descripcion = json ? json.descripcion : "";
    }
}