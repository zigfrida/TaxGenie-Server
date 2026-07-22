import { Request, Response } from "express";
import * as jwt from "jsonwebtoken";

export const getAuthToken = (req: Request, res: Response) => {
    const authHeader = (req.headers.authorization ||
        req.headers.Authorization) as string;

    if (!authHeader || !authHeader.startsWith("Basic ")) {
        res.status(401).send("Forbidden Client");
    }

    const basicToken = authHeader.slice(6);

    const decoded = Buffer.from(basicToken, "base64").toString("utf-8");
    const [client_id, client_secret] = decoded.split(":");

    const isValidClient =
        client_id === process.env.CLIENT_ID &&
        client_secret === process.env.CLIENT_SECRET;

    if (!isValidClient) {
        return res.status(401).send("Forbidden Client");
    }
    const tokenPayload = {
        iss: "http://localhost:" + (process.env.PORT || 3000),
        sub: client_id,
        aud: "api://my-resource-server",
    };

    const accessToken = jwt.sign(
        tokenPayload,
        process.env.JWT_SECRET as string,
        {
            expiresIn: "2h",
        },
    );

    return res.status(200).json({
        access_token: accessToken,
        token_type: "Bearer",
        expires_in: 7200, // 2 hours in seconds
    });
};
