import { Movie } from "../models/Movie.js";
import { Vote } from "../models/Vote.js";
import { Comment } from "../models/Comment.js";

export const createMovie = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        msg: "Title and Description are required!",
      });
    }
    await Movie.create({
      title,
      description,
      added_by: req.user._id,
    });

    return res.status(201).json({
      success: true,
      msg: "Movie added successfully!",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};

export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find({}).populate("added_by", "name").lean();

    //for each movie calculate total votes/score
    const moviesWithScore = await Promise.all(
      movies.map(async (movie) => {
        const votes = await Vote.find({ movie_id: movie._id });
        const score = votes.reduce((prev, curr) => prev + curr.vote_type, 0);

        return { ...movie, score };
      })
    );

    //sort by score
    moviesWithScore.sort((a, b) => b.score - a.score);

    return res.status(200).json({
      success: true,
      count: moviesWithScore.length,
      movies: moviesWithScore,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};

export const getSingleMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?._id;

    const movie = await Movie.findById(id).populate("added_by", "name");
    if (!movie) {
      return res.status(404).json({
        success: false,
        msg: "Movie not found",
      });
    }

    // get all votes
    const votes = await Vote.find({ movie_id: id });
    const upvotes = votes.filter((v) => v.vote_type === 1).length;
    const downvotes = votes.filter((v) => v.vote_type === -1).length;
    const score = upvotes - downvotes;

    // check if current user has voted
    let userVote = 0;
    if (userId) {
      const existingVote = votes.find(
        (v) => v.user_id.toString() === userId.toString()
      );
      userVote = existingVote ? existingVote.vote_type : 0;
    }

    // get comments
    const comments = await Comment.find({ movie_id: id })
      .populate("user_id", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      movie,
      upvotes,
      downvotes,
      score,
      userVote,
      comments,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};
