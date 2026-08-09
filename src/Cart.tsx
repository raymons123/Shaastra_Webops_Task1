import { Link } from "react-router-dom"

type Products = {
  id: number
  name: string
  price: number
}

type CartItem = Products & {
  qty: number
}

type CartProps = {
  cart: CartItem[]
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>
}

function Cart({ cart, setCart }: CartProps) {

  function Remove(no: number) {
    setCart(
      cart.filter(item => item.id !== no)
    )
  }

  function Increase(no: number) {
    setCart(
      cart.map(item => {
        if (item.id === no) {
          return {
            ...item,
            qty: item.qty + 1
          }
        }
        else {
          return item
        }
      })
    )
  }

  function Decrease(no: number) {

    const existing = cart.find(
      item => item.id === no
    )

    if (!existing) return

    if (existing.qty === 1) {

      setCart(
        cart.filter(item => item.id !== no)
      )

    }
    else {

      setCart(
        cart.map(item => {

          if (item.id === no) {
            return {
              ...item,
              qty: item.qty - 1
            }
          }

          else {
            return item
          }

        })
      )

    }
  }

  const cartPrice = cart.reduce(
    (total, item) => total + item.qty * item.price,
    0
  )

  return (

    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <h1 className="text-3xl font-bold text-slate-800">
          Shopping Cart
        </h1>

        <Link
          to="/explore"
          className="bg-slate-900 text-white px-5 py-3 rounded-lg hover:bg-slate-700"
        >
          Continue Shopping
        </Link>

      </div>


      {/* Empty Cart */}

      {cart.length === 0 ? (

        <div className="bg-white rounded-xl p-10 text-center shadow">

          <h2 className="text-2xl font-semibold text-slate-700">
            Your cart is empty
          </h2>

          <p className="text-slate-500 mt-2">
            Add some products to your cart.
          </p>

          <Link
            to="/explore"
            className="inline-block mt-6 bg-emerald-500 text-white px-6 py-3 rounded-lg hover:bg-emerald-600"
          >
            Explore Products
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-4">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-xl p-6 shadow flex items-center justify-between"
              >

                {/* Product Information */}

                <div>

                  <h2 className="text-xl font-semibold text-slate-800">
                    {item.name}
                  </h2>

                  <p className="text-emerald-600 font-semibold mt-1">
                    ₹{item.price}
                  </p>

                </div>


                {/* Quantity */}

                <div className="flex items-center gap-3">

                  <button
                    onClick={() => Decrease(item.id)}
                    className="w-9 h-9 rounded-lg bg-slate-200 hover:bg-slate-300 font-bold"
                  >
                    −
                  </button>

                  <span className="font-semibold w-6 text-center">
                    {item.qty}
                  </span>

                  <button
                    onClick={() => Increase(item.id)}
                    className="w-9 h-9 rounded-lg bg-slate-200 hover:bg-slate-300 font-bold"
                  >
                    +
                  </button>

                </div>


                {/* Remove */}

                <button
                  onClick={() => Remove(item.id)}
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  Remove
                </button>

              </div>

            ))}

          </div>


          {/* Price Summary */}

          <div className="bg-white rounded-xl p-6 shadow h-fit">

            <h2 className="text-xl font-bold text-slate-800 mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">

              <span className="text-slate-500">
                Items
              </span>

              <span className="font-semibold">
                {cart.reduce(
                  (total, item) => total + item.qty,
                  0
                )}
              </span>

            </div>

            <div className="border-t pt-4 flex justify-between">

              <span className="text-lg font-bold">
                Total
              </span>

              <span className="text-xl font-bold text-emerald-600">
                ₹{cartPrice}
              </span>

            </div>

            <button
              className="w-full mt-6 bg-emerald-500 text-white py-3 rounded-lg font-semibold hover:bg-emerald-600"
            >
              Checkout
            </button>

          </div>

        </div>

      )}

    </div>
  )
}

export default Cart