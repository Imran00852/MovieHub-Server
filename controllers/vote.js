import { Movie } from "../models/movie.js";
import { Vote } from "../models/vote.js";

export const voteAMovie = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { vote_type } = req.body;
    const userId = req.user._id;

    const movie = await Movie.findById(movieId);

    if (!movie) {
      return res.status(401).json({
        success: false,
        msg: "Movie not found!",
      });
    }
    if (![1, -1].includes(vote_type)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid vote_type. Use 1 (upvote) or -1 (downvote).",
      });
    }

    //check if already voted
    let vote = await Vote.findOne({ user_id: userId, movie_id: movieId });

    if (vote) {
      // Update existing vote
      vote.vote_type = vote_type;
      await vote.save();
      return res.status(200).json({
        success: true,
        msg: "Vote updated successfully!",
        vote,
      });
    } else {
      // Create new vote
      vote = await Vote.create({
        user_id: userId,
        movie_id: movieId,
        vote_type,
      });
      return res.status(201).json({
        success: true,
        msg: "Vote recorded successfully!",
        vote,
      });
    }
  } catch (err) {
    return res.status(500).json({
      success: true,
      msg: err.message || "Internal server error!",
    });
  }
};
