import { Request, Response, NextFunction } from "express";
import * as jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export const createToken = (req: Request, res: Response) => {
    const user = { id: 1, username: "vapi_assistant" };

    jwt.sign(
        { user },
        JWT_SECRET as string,
        { expiresIn: "3h" },
        (err: any, token: any) => {
            if (err) return res.status(500).send("Unable to create token.");
            res.json({ token });
        },
    );
};

export const verifyToken = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    console.log("Verifying token");
    const authHeader = (req.headers.authorization ||
        req.headers.Authorization) as string;

    if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized no Bearer" });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, JWT_SECRET as string, (err: any, decoded: any) => {
        if (err) return res.status(403).send("Forbidden");

        console.log("Token verified");
        next();
    });
};
