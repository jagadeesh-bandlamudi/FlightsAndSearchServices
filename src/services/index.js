// Exporting all services

const AirportService = require('./airport-service');
const { CityService } = require('./city-service');
const FlightService = require('./flight-service');

module.exports = {
    CityService,
    FlightService,
    AirportService,
    CrudService: require('./crud-service')
};