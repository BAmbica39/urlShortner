import jwt from 'jsonwebtoken';

export const authMiddleware = async (req, res, next) =>
{
    try{
        const cookies = req.cookies;
        const token = cookies['jwt'];

        console.log("Printing token", token)
        if(!token)
        {
            return res.status(403).json({
                message:"Token is Invalid",
            });
        }

        try{


            const decode= await jwt.decode(token);
            console.log("Priting decoded", decode)
            req.user= decode;
            console.log("printing the value of decode->", decode);
        }
        catch(error)
        {
            console.error("Invalid token", error.message);
            return res.status(403).json({
                message:"token is Invalid",
            });
        }
        next();
    }
    catch(error)
    {
        return res.status(500).send(error.message);
    }
}