import { ShortURL } from '../models/shorturl.model.js';
import {nanoid } from 'nanoid';



export  const  createShortUrl = async (req , res) => {
    try {
             let {originalUrl, title, expiresAt, customUrl} = req.body;
              const userId = req.user._id;
             let newNanoId = nanoid(7);

             while(true){
                const existing = await ShortURL.findOne({shortCode: newNanoId});
                if(!existing) break;
                newNanoId = nanoid(7);
             }

             if(customUrl)
                {
                    const existing = await ShortURL.findOne({shortCode: customUrl});
                    if(!existing){
                        newNanoId = customUrl;
                    }
                }

                const newShortCode = await ShortURL.create({
                    originalUrl,
                    title,
                    shortCode: newNanoId,
                    expiresAt,
                    userId,
                });

                res.status(200).json({
                    message: 'short url created successfully',
                    data : newShortCode
                });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
             message: 'error in cheating short url'
            });
    }
};
export const redirectToOriginalUrl =  async(req, res) =>
{
    try{

        const {shortCode} = req.params;
        const doc = await ShortURL.findOne({shortCode})
        if(!doc)
        {
            return res.status(404).json({
                message: "Url does not exixts"
            })
        }

    const originalUrl = doc.originalUrl;
    return res.redirect(originalUrl);
    }
    catch(error)
    {
        // console.log(error);
        // return res.status.json({
        //     message:"error in redirecting"
        // })
        console.error("Error in redirectToOriginalUrl", error.message);
        return res.status(500).json({
            message:error.message
        })
    }
}


export const updateShortURLController = async(req,res) =>
{
    try{
        const {shortURL} = req.params;

        const {title} = req.body

        console.log(title)

        const updatedData = {
            title,
        }

        const existed = await ShortURL.findOne({shortCode : shortURL});
        if(!existed)
        {
            return res.status(404).json({
                status :"NOT_FOUND",
                message: "Short URL not found"
            });
        }

        //method 1
        Object.assign(existed, updatedData);
        await existed.save();

        //method 2
        // const updatedRecord = await ShortURL.findByIdAndUpdate({
        //     shortCode: shortURL},
        //     {$set :updatedData}, {new : true})

        res.status(200).json({
            status:"success",
            data:'record updated successfully',
        })
    }
    catch(error)
    {
        console.error("error updating url", error);
        res.status(500).json({
            status:"internal server error",
            message:"url not found",
        })
    }
}

export const deleteShortURLController = async(req,res)=>
{
    try{
        const {shortUrl} = req.params;
        const existed = await ShortURL.findOne({shortCode:shortUrl});
        if(!existed)
        {
            return res.status(404).json({
                status:"internal server error",
            message:"url not found",
            });
        }
        //soft delete
        existed.isActive= false;
        await existed.save();

        //hard delete
        // await ShortURL.findOneAndDelete({shortCode: shortUrl})
        res.status(200).json({
            status:"success",
            message:"delete success",
        });
    }
    catch(error)
    {
        console.error("error updating url", error);
        res.status(500).json({
            status:"internal server error",
            message:"url not found",
        })
    }
}