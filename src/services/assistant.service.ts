import axios from "axios";
import token from "../util/vapi.auth";

export const getAllVapiAssistants = async () => {
    const response = await axios({
        method: "get",
        url: "https://api.vapi.ai/assistant",
        headers: {
            Authorization: `Bearer ${token}`,
        },
        responseType: "json",
    });

    return response.data;
};
