import { FC, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { addToCart, setCartState } from "../redux/features/cartSlice";
import { Product } from "../models/Product";
import RatingStar from "../components/RatingStar";
import PriceSection from "../components/PriceSection";
import toast from "react-hot-toast";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaHandHoldingDollar } from "react-icons/fa6";
import ProductList from "../components/ProductList";
import Reviews from "../components/Reviews";
import useAuth from "../hooks/useAuth";
import { MdFavoriteBorder } from "react-icons/md";
import { addToWishlist } from "../redux/features/productSlice";
import { updateLoading } from "../redux/features/homeSlice";

const lorem =
  "It is important to take care of the patient, to be followed by the patient, but it will happen at such a time that there is a lot of work and pain. For to come to the smallest detail, no one should practice any kind of work unless he derives some benefit from it.";

const SingleProduct: FC = () => {
  const dispatch = useAppDispatch();
  const { productID } = useParams();
  const [product, setProduct] = useState<Product>();
  const [imgs, setImgs] = useState<string[]>([]);
  const [selectedImg, setSelectedImg] = useState<string>();
  const [sCategory, setScategory] = useState<string>();
  const [similar, setSimilar] = useState<Product[]>([]);
  const { requireAuth } = useAuth();
  const isLoading = useAppSelector((state) => state.homeReducer.isLoading);

  // 🔹 Fetch main product
  useEffect(() => {
    const fetchProductDetails = async () => {
      dispatch(updateLoading(true));

      const res = await fetch("/public/products.json");
      const data = await res.json();

      const selected = data.products.find(
        (item: Product) => item.id === Number(productID)
      );

      if (selected) {
        setProduct(selected);
        setImgs(selected.images);
        setScategory(selected.category);
        setSelectedImg(selected.thumbnail);
      }

      dispatch(updateLoading(false));
    };

    fetchProductDetails();
  }, [productID, dispatch]);

  // 🔹 Fetch similar products
  useEffect(() => {
    const fetchSimilar = async (cat: string) => {
      const res = await fetch("/public/products.json");
      const data = await res.json();

      const filtered = data.products.filter(
        (item: Product) =>
          item.category === cat && item.id !== Number(productID)
      );

      setSimilar(filtered);
    };

    if (sCategory) fetchSimilar(sCategory);
  }, [productID, sCategory]);

  // ---- CART ----
  const addCart = () => {
    requireAuth(() => {
      if (!product) return;

      dispatch(
        addToCart({
          id: product.id,
          price: product.price,
          title: product.title,
          category: product.category,
          rating: product.rating,
          thumbnail: product.thumbnail,
          discountPercentage: product.discountPercentage,
        })
      );

      toast.success("Item added to cart successfully");
    });
  };

  // ---- BUY NOW ----
  const buyNow = () => {
    requireAuth(() => {
      if (!product) return;

      dispatch(
        addToCart({
          id: product.id,
          price: product.price,
          title: product.title,
          category: product.category,
          rating: product.rating,
          thumbnail: product.thumbnail,
          discountPercentage: product.discountPercentage,
        })
      );

      dispatch(setCartState(true));
    });
  };

  // ---- WISHLIST ----
  const addWishlistItem = () => {
    requireAuth(() => {
      if (!product) return;

      dispatch(addToWishlist(product));

      toast.success("Item added to your wishlist");
    });
  };

  // ---- LOADER ----
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[83vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900 dark:border-white"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto pt-8 dark:text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 px-4 font-karla">
        
        {/* ------- LEFT IMAGE SECTION ------- */}
        <div className="space-y-2">
          <img src={selectedImg} alt="selected" className="h-80" />

          <div className="flex space-x-1 items-center">
            {Array.isArray(imgs) &&
              imgs.length > 0 &&
              imgs.map((img) => (
                <img
                  src={img}
                  key={img}
                  alt="thumb"
                  className={`w-12 cursor-pointer hover:border-2 hover:border-black ${
                    img === selectedImg ? "border-2 border-black" : ""
                  }`}
                  onClick={() => setSelectedImg(img)}
                />
              ))}

          </div>
        </div>

        {/* ------- MIDDLE DETAILS SECTION ------- */}
        <div className="px-2">
          <h2 className="text-2xl">{product?.title}</h2>

          {product?.rating && <RatingStar rating={product.rating} />}

          <div className="mt-1">
            {product?.discountPercentage && (
              <PriceSection
                discountPercentage={product.discountPercentage}
                price={product.price}
              />
            )}
          </div>

          <table className="mt-2">
            <tbody>
              <tr>
                <td className="pr-2 font-bold">Brand</td>
                <td>{product?.brand}</td>
              </tr>
              <tr>
                <td className="pr-2 font-bold">Category</td>
                <td>{product?.category}</td>
              </tr>
              <tr>
                <td className="pr-2 font-bold">Stock</td>
                <td>{product?.stock}</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-2">
            <h2 className="font-bold">About the product</h2>
            <p className="leading-5">{product?.description} {lorem}</p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center mt-4 mb-2">
            <button
              className="flex items-center mr-2 mb-2 hover:bg-pink-700 text-white py-2 px-4 rounded bg-pink-500"
              onClick={addCart}
              title="ADD TO CART"
            >
              <AiOutlineShoppingCart />
            </button>

            <button
              className="flex items-center mr-2 mb-2 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700"
              onClick={buyNow}
              title="BUY NOW"
            >
              <FaHandHoldingDollar />
            </button>

            <button
              className="flex items-center mb-2 bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-700"
              onClick={addWishlistItem}
              title="ADD TO WISHLIST"
            >
              <MdFavoriteBorder />
            </button>
          </div>
        </div>

        {/* RIGHT SIDE REVIEWS */}
        {product && <Reviews id={product.id} />}
      </div>

      <hr className="mt-4" />
      <ProductList title="Similar Products" products={similar} />
      <br />
    </div>
  );
};

export default SingleProduct;
