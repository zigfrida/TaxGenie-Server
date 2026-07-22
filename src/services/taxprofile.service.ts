import TaxProfile from "../models/taxprofile.model";

export const GetAllTaxProfiles = async () => {
    const taxProfile = await TaxProfile.findAll();
    return taxProfile;
};

export const GetSecurityCheck = async (
    firstName: string,
    lastName: string,
    last4Sin: string,
) => {
    return await TaxProfile.findOne({
        where: {
            first_name: firstName,
            last_name: lastName,
            last_4_sin: last4Sin,
        },
        attributes: ["id", "security_question_1", "security_question_2"],
    });
};

export const GetAccountTaxInfo = async (id: string) => {
    return await TaxProfile.findByPk(id);
};

export const verifyAnswer = async (
    id: string,
    questionNumber: number,
    answer: string,
) => {
    const expectedAnswer = await TaxProfile.findOne({
        where: {
            id: id,
        },
        attributes: [
            questionNumber == 1 ? "security_answer_1" : "security_answer_2",
        ],
    });

    if (expectedAnswer === null) return false;

    if (questionNumber == 1) {
        if (
            expectedAnswer.security_answer_1.trim().toLowerCase() ===
            answer.trim().toLowerCase()
        )
            return true;
    } else if (questionNumber == 2) {
        if (
            expectedAnswer.security_answer_2.trim().toLowerCase() ===
            answer.trim().toLowerCase()
        )
            return true;
    }

    return false;
};
