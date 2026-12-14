const { Airplane } = require('../models/index');
// this is for getting the airplane details from the database using the id of the airplane
class AirplaneRepository {
    async getAirplane(id) {
        try {
            const airplane = await Airplane.findByPk(id);
            return airplane;
        } catch (error) {
            console.log("Something went wrong in the repository layer");
            throw { error };
        }
    }
}

module.exports = AirplaneRepository;