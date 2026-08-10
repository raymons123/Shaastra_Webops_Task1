import { Link } from "react-router-dom"

type Products = {
  id: number
  name: String
  price: number
}

type CartItem = Products & {
  qty: number
}

type ExploreProps = {
  cart: CartItem[]
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>
}

function Explore({ cart, setCart }: ExploreProps) {

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Keyboard", price: 500 },
    { id: 3, name: "Mouse", price: 500 },
    { id: 4, name: "Headphones", price: 500 }
  ]

  const cartCount = cart.reduce(
    (total, item) => total + item.qty,
    0
  )

  function addToCart(product: Products) {

    const existing = cart.find(
      item => item.id === product.id
    )

    if (existing) {

      setCart(
        cart.map(item => {
          if (item.id === product.id) {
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
    else {

      setCart([
        ...cart,
        {
          ...product,
          qty: 1
        }
      ])

    }
  }

  return (

    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <h1 className="text-3xl font-bold text-slate-800">
          Sales Portal
        </h1>

        <Link
          to="/cart"
          className="bg-emerald-500 text-white px-5 py-3 rounded-lg font-semibold hover:bg-emerald-600"
        >
          Cart ({cartCount})
        </Link>

      </div>


      {/* Products */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((product) => (

          <div
            key={product.id}
            className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition"
          >

            <div className="h-32 bg-slate-200 rounded-lg mb-5 flex items-center justify-center">

              <span className="text-slate-500">
                Product Image
              </span>

            </div>

            <h2 className="text-xl font-semibold text-slate-800">
              {product.name}
            </h2>

            <p className="text-lg font-bold text-emerald-600 mt-2">
              ₹{product.price}
            </p>

            <button
              onClick={() => addToCart(product)}
              className="w-full mt-5 bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-700"
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>


      {/* Cart Preview */}

      <div className="mt-10 bg-white rounded-xl p-6 shadow">

        <h2 className="text-2xl font-bold mb-4">
          Cart Preview
        </h2>

        {cart.length === 0 ? (

          <p className="text-slate-500">
            Your cart is empty
          </p>

        ) : (

          <div className="space-y-3">

            {cart.map((item) => (

              <div
                key={item.id}
                className="flex justify-between border-b pb-3"
              >

                <p className="font-medium">
                  {item.name}
                </p>

                <p className="text-slate-600">
                  × {item.qty}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}

export default Explore