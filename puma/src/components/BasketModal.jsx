import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

const BasketModal = ({ setFlag }) => {
  const basket = useSelector((state) => state.basket?.items || []);
  const totalCount = basket.reduce((sum, item) => sum + (item.count || 1), 0); 
  const navigate = useNavigate();

  const lastItem = basket[basket.length - 1];

  return (
    <>
      <div
        onClick={() => setFlag(false)}
        className="w-screen h-screen bg-black opacity-40 fixed inset-0 z-40"
      ></div>

      <div className="fixed w-[500px] max-h-screen overflow-y-auto bg-white top-10 right-5 z-50 shadow-lg px-5 py-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Added to cart</h2>
          <button onClick={() => setFlag(false)} className="text-lg font-bold">
            X
          </button>
        </div>

        {basket.length === 0 ? (
          <p className="text-center text-gray-500">Səbət boşdur</p>
        ) : (
          <>
            <div className="flex gap-4 mb-4 border-b pb-4">
              <img
                src={
                  lastItem?.colors?.find(c => c.value === lastItem.selectedColor)?.images?.[0] ||
                  lastItem?.variations?.[0]?.images?.[0]?.href ||
                  "/assets/placeholder.png"
                }
                alt={lastItem?.name || "Product"}
                className="w-20 h-20 object-contain"
              />
              <div>
                <p className="font-semibold">{lastItem?.name}</p>
                <p className="text-sm text-gray-600">Color: {lastItem?.selectedColor}</p>
                <p className="text-sm text-gray-600">Size: {lastItem?.size}</p>
                <p className="text-sm font-semibold mt-1">
                  ${lastItem?.variations?.[0]?.productPrice?.price || '0'}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setFlag(false);
                navigate('/basket');
              }}
              className="w-full bg-black text-white py-3 font-semibold text-sm rounded"
            >
              VIEW CART ({totalCount})
            </button>
          </>
        )}
      </div>
    </>
  );
};

export default BasketModal;
    