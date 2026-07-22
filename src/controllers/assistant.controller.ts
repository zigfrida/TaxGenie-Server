import { Request, Response } from "express";
import * as AssistantService from "../services/assistant.service";

export const getAllAssistants = async (req: Request, res: Response) => {
    try {
        const assistants = await AssistantService.getAllVapiAssistants();

        return res.status(200).json(assistants);
    } catch (error) {
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
};
