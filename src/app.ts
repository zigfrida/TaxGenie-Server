import express, { Express } from "express";
import { sequelize } from "./sequelize";
import taxProfileRoutes from "./routes/taxprofile.route";
import cors from "cors";
import bodyParser from "body-parser";

const app: Express = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

sequelize
    .sync()
    .then(() => {
        console.log("Connection has been established successfully.");
        app.listen(port, () => {
            return console.log(
                `Express is listening at http://localhost:${port}`,
            );
        });
    })
    .catch((err) => {
        console.error("Unable to connect to the database:", err);
    });

// export const db = async () => {
//     try {
//         await sequelize.sync({ force: true });
//         console.log("Connection has been established successfully.");
//     } catch (err) {
//         console.error("Unable to connect to the database:", err);
//     }
// };

// db();

app.use("/taxprofile", taxProfileRoutes);
