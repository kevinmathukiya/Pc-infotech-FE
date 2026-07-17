export interface IAsset {
  url: string;
  publicId: string;
}

export interface IHeroSlide {
  _id?: string;
  title: string;
  subtitle?: string;
  image: IAsset;
  link?: string;
  order: number;
}

export interface IWhyChooseUs {
  _id?: string;
  title: string;
  description: string;
  icon?: string;
}

export interface ICms {
  _id: string;
  heroSlider: IHeroSlide[];
  whyChooseUs: IWhyChooseUs[];
  featuredProducts: IProduct[];
  brandSectionTitle: string;
  servicesSectionTitle: string;
  testimonialsSectionTitle: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICategory {
  _id: string;
  brand: 'HP' | 'Canon';
  name: string;
  slug: string;
  description?: string;
  status: 'active' | 'inactive';
  createdAt?: string;
  updatedAt?: string;
}

export interface ISpecification {
  key: string;
  value: string;
}

export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  brand: 'HP' | 'Canon';
  category: ICategory;
  modelNumber: string;
  sku: string;
  shortDescription: string;
  fullDescription: string;
  specifications: ISpecification[];
  features: string[];
  warranty: string;
  price: number;
  discountPrice?: number;
  stockQuantity: number;
  images: IAsset[];
  thumbnail?: IAsset;
  brochure?: IAsset;
  status: 'active' | 'inactive';
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IFaq {
  question: string;
  answer: string;
}

export interface IService {
  _id: string;
  name: string;
  slug: string;
  brand?: 'HP' | 'Canon';
  serviceCategory: string;
  shortDescription: string;
  fullDescription: string;
  image: IAsset;
  gallery: IAsset[];
  benefits: string[];
  features: string[];
  faq: IFaq[];
  status: 'active' | 'inactive';
  metaTitle?: string;
  metaDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IBranch {
  _id: string;
  name: string;
  branchType: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  region: string;
  phoneNumber: string;
  email: string;
  googleMapUrl: string;
  workingHours: string;
  supportScope: string;
  status: 'active' | 'inactive';
  latitude: number;
  longitude: number;
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface ISeo {
  title?: string;
  description?: string;
  keywords?: string[];
}

export interface IBlog {
  _id: string;
  title: string;
  slug: string;
  featuredImage: IAsset;
  description: string;
  tags: string[];
  seo: ISeo;
  publishedDate: string;
  status: 'draft' | 'published';
  createdAt?: string;
  updatedAt?: string;
}

export interface ITestimonial {
  _id: string;
  customerName: string;
  company: string;
  photo: IAsset;
  rating: number;
  review: string;
  status: 'active' | 'inactive';
  createdAt?: string;
  updatedAt?: string;
}

// Global API Response Wrapper
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Request parameters interfaces

export interface GetCategoriesParams {
  brand?: string;
}

export interface GetCategoriesResponseData {
  categories: ICategory[];
  total: number;
}

export interface GetProductsParams {
  page?: number;
  limit?: number;
  brand?: string;
  category?: string;
  isFeatured?: boolean | string;
  isNewArrival?: boolean | string;
  isBestSeller?: boolean | string;
  search?: string;
  [key: string]: unknown;
}

export interface GetProductsResponseData {
  products: IProduct[];
  total: number;
}

export interface GetProductResponseData {
  product: IProduct;
}

export interface GetServicesParams {
  page?: number;
  limit?: number;
}

export interface GetServicesResponseData {
  services: IService[];
  total: number;
}

export interface GetServiceResponseData {
  service: IService;
}

export interface GetBranchesResponseData {
  branches: IBranch[];
  total: number;
}

export interface GetBlogsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface GetBlogsResponseData {
  blogs: IBlog[];
  total: number;
}

export interface GetBlogResponseData {
  blog: IBlog;
}

export interface GetTestimonialsResponseData {
  testimonials: ITestimonial[];
  total: number;
}

export interface GetCmsResponseData {
  cms: ICms;
}

export interface HealthCheckResponse {
  success: boolean;
  message: string;
  timestamp: string;
  environment: string;
}

export interface ISparePart {
  _id: string;
  name: string;
  slug: string;
  sku: string;
  brand: 'HP' | 'Canon';
  category: ICategory;
  product: IProduct;
  description?: string;
  shortDescription: string;
  fullDescription: string;
  specifications: ISpecification[];
  compatibleModels?: string;
  modelNumber?: string;
  price: number;
  discountPrice?: number;
  stock: number;
  stockQuantity: number;
  warranty: string;
  thumbnail?: IAsset;
  images: IAsset[];
  featured: boolean;
  status: 'active' | 'inactive';
  createdAt?: string;
  updatedAt?: string;
}

export interface GetSparePartsParams {
  page?: number;
  limit?: number;
  brand?: string;
  category?: string;
  product?: string;
  search?: string;
  [key: string]: unknown;
}

export interface GetSparePartsResponseData {
  spareParts: ISparePart[];
  total: number;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  mobileNumber: string;
  status: 'active' | 'inactive';
  createdAt?: string;
  updatedAt?: string;
}

export interface UserAuthResponseData {
  user: IUser;
  accessToken: string;
}

export interface IFeedback {
  _id: string;
  user?: {
    _id: string;
    name: string;
    email: string;
  };
  customerName: string;
  email?: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface SubmitFeedbackPayload {
  customerName: string;
  email?: string;
  rating: number;
  comment: string;
}

export interface GetFeedbacksResponseData {
  feedbacks: IFeedback[];
  total: number;
}
