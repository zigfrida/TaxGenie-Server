import {
    Table,
    Column,
    Model,
    DataType,
    IsUUID,
    PrimaryKey,
} from "sequelize-typescript";

// import {
//     CreationOptional,
//     DataTypes,
//     InferAttributes,
//     InferCreationAttributes,
//     Model,
// } from "sequelize";
// import { sequelize } from "../sequelize";

@Table({ tableName: "taxprofile" })
export default class TaxProfileModel extends Model {
    @IsUUID(4)
    @PrimaryKey
    @Column
    id: string;

    @Column
    individual_id: string;

    @Column
    first_name: string;

    @Column
    last_name: string;

    @Column
    phone_number: string;

    @Column
    last_4_sin: number;

    @Column
    security_question_1: string;

    @Column
    security_answer_1: string;

    @Column
    security_question_2: string;

    @Column
    security_answer_2: string;

    @Column
    tax_year: number;

    @Column({
        type: DataType.DECIMAL(15, 2),
        defaultValue: 0,
    })
    net_income: number;

    @Column({
        type: DataType.DECIMAL(15, 2),
        defaultValue: 0,
    })
    rrsp_room: number;

    @Column({
        type: DataType.DECIMAL(15, 2),
        defaultValue: 0,
    })
    tfsa_room: number;

    @Column({
        type: DataType.DECIMAL(15, 2),
        defaultValue: 0,
    })
    fhsa_room: number;

    @Column
    noa_date: string;

    @Column
    balance_or_refund: string;

    @Column
    benefit_status: string;
}

// interface TaxProfileModel extends Model<
//     InferAttributes<TaxProfileModel>,
//     InferCreationAttributes<TaxProfileModel>
// > {
//     id: CreationOptional<number>;
//     first_name: string;
//     last_name: string;
//     phone_number: CreationOptional<string>;
//     last_4_sin: number;
// }

// export const TaxProfileModel = sequelize.define<TaxProfileModel>("taxprofile", {
//     id: {
//         primaryKey: true,
//         type: DataTypes.INTEGER.UNSIGNED,
//     },
//     first_name: {
//         type: DataTypes.STRING,
//     },
//     last_name: {
//         type: DataTypes.STRING,
//     },
//     phone_number: {
//         type: DataTypes.STRING,
//     },
//     last_4_sin: {
//         type: DataTypes.INTEGER.UNSIGNED,
//     },
// });
