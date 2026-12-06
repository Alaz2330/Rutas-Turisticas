app.service("TypeService", function ($http) {
    const URL = "http://localhost:8080/api/tipos/"

    this.list = () => {
        return $http.get(URL).then( response => response.data);
    }
})