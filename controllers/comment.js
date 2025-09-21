import { Movie } from "../models/movie.js";
import { Comment } from "../models/comment.js";

export const createComment = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { body } = req.body;
    const userId = req.user._id;

    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({
        success: true,
        msg: "Movie not found!",
      });
    }
    const comment = await Comment.create({
      movie_id: movieId,
      user_id: userId,
      body,
    });
    res.status(201).json({
      success: true,
      msg: "Comment Added Successfully!",
      comment,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};

export const editComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { body } = req.body;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        msg: "Comment not found!",
      });
    }

    // check if comment belongs to user
    if (comment.user_id.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        msg: "You can only edit your own comments!",
      });
    }

    // update comment
    comment.body = body;
    await comment.save();

    res.status(200).json({
      success: true,
      msg: "Comment updated successfully!",
      comment,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user._id;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({
        success: false,
        msg: "Comment not found!",
      });
    }

    // check if comment belongs to user
    if (comment.user_id.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        msg: "You can only delete your own comments!",
      });
    }

    await comment.deleteOne();

    res.status(200).json({
      success: true,
      msg: "Comment deleted successfully!",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      msg: err.message || "Internal server error!",
    });
  }
};
