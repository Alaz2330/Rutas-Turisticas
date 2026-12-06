class City{
    constructor(json) {
        this.id = json ? json.id : 0;
        this.nombre = json ? json.nombre : "";
        this.pais = json && json.pais 
            ? new Country(json.pais) 
            : new Country();
        this.longitud = json ? json.longitud : 0;
        this.latitud = json ? json.latitud : 0;
    }
}