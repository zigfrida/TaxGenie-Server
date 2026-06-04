import { Table, Column, Model } from "sequelize-typescript";

@Table({ tableName: "person" })
export class Person extends Model {
    @Column
    name: string;

    @Column
    birthday: Date;
}
