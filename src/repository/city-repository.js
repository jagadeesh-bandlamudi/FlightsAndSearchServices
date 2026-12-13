const { Op } = require("sequelize");

const {City} = require('../models/index');

// in step1 we are creating the database by sequelize queries for create we use create for delete we use destroy like that
// in sequelize internally calls raw queries like select *from cities where something like that 
class CityRepository {
// we are using async await these are take time from database

    async createCity({name}) {
        try {
            const city = await City.create({name});
            return city;
        } catch (error) {
            console.log("Something went wrong in the repository layer");
            throw {error};
        }
    }

    async deleteCity(cityId) {
        try {
            await City.destroy({
                where: {
                    id: cityId
                }
            });
            return true;
        } catch (error) {
            console.log("Something went wrong in the repository layer");
            throw {error};
        }
    }
    async updateCity(cityId, data) {
        try {
            const city = await City.findByPk(cityId);//we can update the city by update method but here we are using findByPk method to find the city by primary key and then updating the name of the city and then saving it to the database
            city.name = data.name;
            await city.save();
            return city;
        } catch (error) {
            console.log("Something went wrong in the repository layer");
            throw {error};
        }
    }

    async getCity(cityId) {
        try {
            const city = await City.findByPk(cityId);//findByPk is a sequelize method which finds the record by primary key
            return city;
        } catch (error) {
            console.log("Something went wrong in the repository layer");
            throw {error};
        }
    }

    async getAllCities(filter) {//fileter can be empty
        try {
            if(filter.name) {
                const cities = await City.findAll({
                    where: {
                        name:{
                            [Op.startsWith]: filter.name
                        }
                    }
                });
                return cities;
            }
            const cities = await City.findAll();
            return cities;
        } catch (error) {
            console.log("Something went wrong in the repository layer");
            throw {error};
        }
    }  
}

module.exports = CityRepository;