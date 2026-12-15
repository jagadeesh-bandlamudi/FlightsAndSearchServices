// this index.js file we are exporting all the repositories so that we can use it in other files
module.exports = {
    CityRepository: require('./city-repository'),
    FlightRepository: require('./flight-repository'),
    AirplaneRepository: require('./airplane-repository'),
    AirportRepository: require('./airport-repository'),
    CrudRepository: require('./crud-repository')
}