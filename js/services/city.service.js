app.service("CityService", function ($http) {
    const URL = "http://localhost:8080/api/ciudades/"

    this.list = () => {
        return $http.get(URL).then( response => response.data);
    }
})