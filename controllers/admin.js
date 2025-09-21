import { Movie } from "../models/Movie.js";
import { Comment } from "../models/Comment.js";
import { Vote } from "../models/Vote.js";

export const adminDeleteMovie = async (req, res) => {
  try {
    const { movieId } = req.params;

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({
        success: false,
        msg: "Movie not found!",
      });
    }

    // delete movie + related comments & votes
    await Comment.deleteMany({ movie_id: movieId });
    await Vote.deleteMany({ movie_id: movieId });
    await movie.deleteOne();

    res.status(200).json({
      success: true,
      msg: "Movie and related data deleted successfully!",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};

export const adminDeleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        msg: "Comment not found!",
      });
    }

    await comment.deleteOne();

    res.status(200).json({
      success: true,
      msg: "Comment deleted successfully by admin!",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};

export const getTopMovies = async (req, res) => {
  try {
    const movies = await Movie.find().populate("added_by", "name email").lean();

    const moviesWithScoreAndComments = await Promise.all(
      movies.map(async (movie) => {
        const votes = await Vote.find({ movie_id: movie._id });
        const score = votes.reduce((acc, v) => acc + v.vote_type, 0);

        const comments = await Comment.find({ movie_id: movie._id })
          .populate("user_id", "name email")
          .lean();

        return { ...movie, score, comments };
      })
    );

    moviesWithScoreAndComments.sort((a, b) => b.score - a.score);

    res.status(200).json({
      success: true,
      topMovies: moviesWithScoreAndComments,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};
