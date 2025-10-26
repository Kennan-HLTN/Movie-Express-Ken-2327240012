import mongoose from "mongoose";

const MovieSchema = new mongoose.Schema(
    {
        title : {
            type : String,
            unique : true,
            required : true,
            trim : true
        },
        releaseDate:{
            type : String,
            requied : true,
            trim : true,
        },
        director : {
            type : String,
            requied : true,
            trim : true,
        }
    },
    {
        timestamps : true
    }
)

const MovieModel= mongoose.model("movies", MovieSchema);

export default MovieModel;