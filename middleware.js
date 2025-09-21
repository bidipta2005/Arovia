const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");

// to check if the user is logged in or not (authentication)
module.exports.isLoggedIn = (req, res, next) => {
  // to check if the user is logged in or authenticated
  if (!req.isAuthenticated()) {
    // redirect URL save
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in to create lisitng!");
    return res.redirect("/login");
  }
  next();
};

// to save redirect url so that passport can access
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

// to check if the current user is the owner of the listing or not
module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  // to check if listing's owner is the current user or not
  if (!listing.owner._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You are not the owner of the listing");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

// validate for schema-middleware
module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// validate review
module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// is the user who wants to delete review is the author of it or not
module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  let review = await Review.findById(reviewId);
  // to check if listing's owner is the current user or not
  if (!review.author._id.equals(res.locals.currUser._id)) {
    req.flash("error", "You are not the author of the listing");
    return res.redirect(`/listings/${id}`);
  }
  next();
};
