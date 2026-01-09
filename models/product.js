import mongoose, { Schema } from "mongoose";
import slugify from "slugify";

const productSchema = new Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "Laptops",
        "Desktops",
        "Mac",
        "Tablet",
        "Mobile Phones",
        "Accessories",
        "Adapters",
        "Printer",
        "Routers",
      ],
    },
    subCategory: {
      type: String,
      required: false,
    },
    name: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    photoUrls: {
      type: [String],
      required: false,
    },
    price: {
      type: Number,
      required: true,
    },
    promo: {
      type: Number,
      required: false,
    },
    stock: {
      type: Number,
      default: 1,
    },
    description: {
      type: String,
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    publish: {
      type: Boolean,
      default: false,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

productSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
