app.controller("CityController", function($scope, CityService) {
    $scope.cities = [];
    $scope.selectedCity = null;

    $scope.init = () => {
        CityService.list().then(data => {
            $scope.cities = data.map(cityJson => new City(cityJson));
        }).catch(e => {
            console.error("Error cargando ciudades:", e);
        });
    };

    $scope.selectCity = (city) => {
        $scope.selectedCity = city;

        $scope.$emit("city:select", city);
        };


    $scope.init();
});