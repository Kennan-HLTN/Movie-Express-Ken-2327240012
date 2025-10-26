import MovieModel from "../model/movieModel.js";

export const listMovie = async (req,res)=>{
    try {
        const data = await MovieModel.find({})
        res.status(200).json({
            message : "List Movie",
            data : data
        })
    } catch (error) {
        res.status(500).json({
            message : error,
            data : null
        })
    }
}

export const createNewMovie = async (req,res)=>{
    try {
        const request = req.body
        const response = await MovieModel.create({
            title: request.title,
            releaseDate : request.releaseDate,
            director : request.director
        })

        res.status(201).json({
            message: "Movie successfully created",
            data:response
        })
    } catch (error) {
        res.status(500).json({
            message : error,
            data : null
        })
    }
}
export const updateMovie = async(req,res)=>{
    try {
        const id = req.params?.id
        const request =req.body
        if(!id){
            return res.status(500).json({
                message: "Id is required",
                data:null
            })
        }
        const response = await MovieModel.findByIdAndUpdate(id,{
            title:request.title,
            releaseDate : request.releaseDate,
            director : request.director
        })

        if (!response){
            return res.status(500).json({
                message : "Movie failed to update",
                data:null
            })
        }
        return res.status(200).json({
            message : "Movie successfully updated",
            data:null
        })
    } catch (error) {
        res.status(500).json({
            message : error,
            data : null
        })
    }
            
}

export const deleteMovie = async(req,res)=>{
    try {
        const id = req.params.id

        if(!id){
            return res.status(500).json({
                message: "Id is required",
                data:null
            })
        }
        const response = await MovieModel.findByIdAndDelete(id)

        if (response){
            return res.status(200).json({
                message : "Movie successfully deleted",
                data:null
            })
        }
        return res.status(404).json({
            message : "Movie not found",
            data:null
        })
    } catch (error) {
        res.status(500).json({
            message : error,
            data : null
        })
    }
}

