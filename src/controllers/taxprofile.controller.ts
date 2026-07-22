import { Request, Response } from "express";
import * as TaxProfileService from "../services/taxprofile.service";

export const getAll = async (req: Request, res: Response) => {
    try {
        const tax_profiles = await TaxProfileService.GetAllTaxProfiles();
        // console.log(tax_profiles);
        return res.status(200).json(tax_profiles);
    } catch (error) {
        console.log("Something went wrong");
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
};

export const getSecurityProfile = async (req: Request, res: Response) => {
    console.log("Call to Get Security Profile");
    try {
        const { firstName, lastName, last4Sin } = req.body;
        const profile = await TaxProfileService.GetSecurityCheck(
            firstName,
            lastName,
            last4Sin,
        );

        if (profile === null)
            return res.status(401).json({ message: "Forbidden" });

        return res.status(200).json(profile);
    } catch (error) {
        console.log("Something went wrong");
        console.log(error);
    }
};

export const verifySecurityAnswer = async (req: Request, res: Response) => {
    console.log("Call to verify Security Answer");
    try {
        const { id, securityQuestionNumber, answer } = req.body;
        const success = await TaxProfileService.verifyAnswer(
            id,
            parseInt(securityQuestionNumber),
            answer,
        );

        return res.status(200).json({ verificationSuccess: success });
    } catch (error) {
        console.log(error);
    }
};

export const getAccountTaxInfo = async (req: Request, res: Response) => {
    console.log("Get specific person tax info");
    try {
        const { id } = req.body;
        const tax_info = await TaxProfileService.GetAccountTaxInfo(id);
        return res.status(200).json(tax_info);
    } catch (error) {
        console.log(error);
    }
};
