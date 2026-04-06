import mongoose, { Schema, Document, Model } from "mongoose";

export interface IService {
  _id?: string | mongoose.Types.ObjectId;
  title: string;
  description: string;
  icon: string;
}

export interface IGalleryItem {
  _id?: string | mongoose.Types.ObjectId;
  imageUrl: string;
  publicId: string;
  caption: string;
}

export interface IStat {
  _id?: string | mongoose.Types.ObjectId;
  number: string;
  label: string;
}

export interface ISiteContent extends Document {
  brand: {
    name: string;
    logo: string;
    logoPublicId: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    backgroundImage: string;
    backgroundPublicId: string;
  };
  about: {
    title: string;
    text: string;
    image: string;
    imagePublicId: string;
    stats: IStat[];
  };
  services: IService[];
  gallery: IGalleryItem[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  map: {
    lat: number;
    lng: number;
  };
}

const ServiceSchema = new Schema<IService>(
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    icon: { type: String, default: "⚡" },
  },
  { _id: true }
);

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    imageUrl: { type: String, default: "" },
    publicId: { type: String, default: "" },
    caption: { type: String, default: "" },
  },
  { _id: true }
);

const StatSchema = new Schema<IStat>(
  {
    number: { type: String, default: "" },
    label: { type: String, default: "" },
  },
  { _id: true }
);

const SiteContentSchema = new Schema<ISiteContent>(
  {
    brand: {
      name: { type: String, default: "My Business" },
      logo: { type: String, default: "" },
      logoPublicId: { type: String, default: "" },
    },
    hero: {
      title: { type: String, default: "Welcome to Our Business" },
      subtitle: { type: String, default: "We deliver excellence in everything we do." },
      cta: { type: String, default: "Get Started" },
      backgroundImage: { type: String, default: "" },
      backgroundPublicId: { type: String, default: "" },
    },
    about: {
      title: { type: String, default: "About Us" },
      text: {
        type: String,
        default:
          "We are a passionate team dedicated to delivering top-notch services. With years of experience, we bring creativity and expertise to every project.",
      },
      image: { type: String, default: "" },
      imagePublicId: { type: String, default: "" },
      stats: {
        type: [StatSchema],
        default: [
          { number: "10+", label: "Years" },
          { number: "500+", label: "Projects" },
          { number: "99%", label: "Satisfaction" },
        ],
      },
    },
    services: {
      type: [ServiceSchema],
      default: [
        { title: "Web Design", description: "Beautiful, responsive websites tailored to your brand.", icon: "🎨" },
        { title: "Development", description: "Robust, scalable applications built with modern technology.", icon: "💻" },
        { title: "Marketing", description: "Strategic digital marketing to grow your business online.", icon: "📈" },
      ],
    },
    gallery: {
      type: [GalleryItemSchema],
      default: [],
    },
    contact: {
      email: { type: String, default: "hello@mybusiness.com" },
      phone: { type: String, default: "+1 (555) 000-0000" },
      address: { type: String, default: "123 Business Ave, Suite 100, New York, NY 10001" },
    },
    map: {
      lat: { type: Number, default: 28.6139 },
      lng: { type: Number, default: 77.209 },
    },
  },
  { timestamps: true }
);

const SiteContent: Model<ISiteContent> =
  mongoose.models.SiteContent || mongoose.model<ISiteContent>("SiteContent", SiteContentSchema);

export default SiteContent;
