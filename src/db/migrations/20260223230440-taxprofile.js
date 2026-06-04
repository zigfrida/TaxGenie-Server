"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        /**
         * Add altering commands here.
         *
         * Example:
         * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
         */
        await queryInterface.createTable("taxprofile", {
            id: Sequelize.UUID,
            individual_id: Sequelize.STRING,
            first_name: Sequelize.STRING,
            last_name: Sequelize.STRING,
            phone_number: Sequelize.STRING,
            last_4_sin: Sequelize.INTEGER,
            security_question_1: Sequelize.STRING,
            security_answer_1: Sequelize.STRING,
            security_question_2: Sequelize.STRING,
            security_answer_2: Sequelize.STRING,
            tax_year: Sequelize.INTEGER,
            net_income: Sequelize.FLOAT,
            rrsp_room: Sequelize.FLOAT,
            tfsa_room: Sequelize.FLOAT,
            fhsa_room: Sequelize.FLOAT,
            noa_date: Sequelize.STRING,
            balance_or_refund: Sequelize.STRING,
            benefit_status: Sequelize.STRING,
            createdAt: Sequelize.DATE,
            updatedAt: Sequelize.DATE,
        });
    },

    async down(queryInterface, Sequelize) {
        /**
         * Add reverting commands here.
         *
         * Example:
         * await queryInterface.dropTable('users');
         */
        await queryInterface.dropTable("taxprofile");
    },
};
