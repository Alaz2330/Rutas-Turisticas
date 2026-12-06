app.controller("RouteController", function($scope, TypeService, RouteService) {
    $scope.routes = [];
    $scope.types = [];
    $scope.selectedCity = null;
    $scope.selectedRoute = null;
    $scope.formRoute = {};
    $scope.showForm = false;

    $scope.init = () => {
        TypeService.list().then(data => {
            $scope.types = data.map(typeJson => new Type(typeJson));
        }).catch(e => {
            console.error("Error cargando tipos:", e);
        });
    };
    
    $scope.loadRoutes = (cityId) => {
        RouteService.listByCity(cityId).then(data => {
            $scope.routes = data.map(routeJson => new Route(routeJson));
        }).catch(e => {
            console.error("Error cargando rutas:", e);
        });
    };

    $scope.$on("city:changed", (event, city) => {
        $scope.selectedCity = city;
        $scope.selectedRoute = null;
        $scope.showForm = false;
        $scope.loadRoutes(city.id);
    });

    $scope.selectRoute = (route) => {
        $scope.selectedRoute = route;
        $scope.$emit("route:select", route);
    };

    $scope.newRoute = () => {
        $scope.formRoute = new Route();
        $scope.formRoute.ciudad = $scope.selectedCity;
        $scope.formRoute.tipo = null;
        $scope.showForm = true;
    };

    $scope.editRoute = (route) => {
        $scope.formRoute = angular.copy(route);
        $scope.showForm = true;
    }

    $scope.cancelForm = () => {
        $scope.formRoute = {};
        $scope.showForm = false;
    }

    $scope.save = () => {
        $scope.formRoute.ciudad = $scope.selectedCity;

        const request = $scope.formRoute.id
            ? RouteService.update($scope.formRoute)
            : RouteService.create($scope.formRoute);

        request.then(() => {
            $scope.cancelForm();
            $scope.loadRoutes($scope.selectedCity.id);            
        }).catch(e => {
            console.error("Error guardando ruta:", e);
        })
    };

    $scope.deleteRoute = (route) => {
        if (!confirm(`¿Seguro que deseas eliminar la ruta "${route.nombre}"?`)) {
            return;
        }

        RouteService.delete(route.id).then((deleted) => {
            if (!deleted) {
                alert("No se pudo eliminar la ruta (verifica si tiene paradas asociadas).");
                return;
            }
            if ($scope.selectedRoute && $scope.selectedRoute.id === route.id) {
                $scope.selectedRoute = null;
                $scope.$emit("route:select", null);
            }
            $scope.loadRoutes($scope.selectedCity.id);
        }).catch(e => {
            console.error("Error eliminando ruta:", e);
            alert("No se pudo eliminar la ruta (verifica si tiene paradas asociadas).");
        });
    };


    $scope.init();
});