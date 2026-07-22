import jwt from "jsonwebtoken";

console.log("ORG ID: " + process.env.VAPI_ORG_ID);

const payload = {
    orgId: process.env.VAPI_ORG_ID,
    token: {
        tag: "private",
    },
};

const key = process.env.VAPI_PRIVATE_KEY || "test";

// const options = {
//     expiresIn: "24h",
// };

const token = jwt.sign(payload, key, {
    expiresIn: "1h",
});

export default token;
