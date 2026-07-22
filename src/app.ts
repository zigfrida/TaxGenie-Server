import "dotenv/config";
import express, { Express } from "express";
import { sequelize } from "./sequelize";
import taxProfileRoutes from "./routes/taxprofile.route";
import assistantRoutes from "./routes/vapi.routes";
import authRoutes from "./routes/auth.route";
import cors from "cors";
import { corsOptions } from "./config/corsOptions";
import bodyParser from "body-parser";

const app: Express = express();
const port = 3000;

app.use(cors(corsOptions));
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

app.use("/oauth", authRoutes);
app.use("/taxprofile", taxProfileRoutes);
app.use("/assistant", assistantRoutes);
