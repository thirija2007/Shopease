import Layout from "./Components/Layout";
import ProductCard from "./Components/ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1499,
      image: "https://listiq.in/assets/white-bg-headphone-B5exBBAy.jpg"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 1999,
      image: "https://business.shoppable.ph/_next/image?q=75&url=https%3A%2F%2Fshoppable-dev.s3.ap-southeast-1.amazonaws.com%2Fproducts%2F30a3e8b8-c915-464b-bef2-47d5ed5b9d03.png&w=1080.jpg"
    },
    {
      id: 3,
      name: "Laptop",
      price: 45000,
      image: "https://sammanpc.com/cdn/shop/collections/used-laptops-jordan-amman_webp.png?v=1783950069.jpg"
    },
    {
      id: 4,
      name: "Mobile Phone",
      price: 15999,
      image: "https://static.wixstatic.com/media/498fe4_23083242704647979bc34c1d9c796aba~mv2.png/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/reagan%20%2825%29.png"
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      price: 999,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400.jpg"
    },
    {
      id: 6,
      name: "Computer Keyboard",
      price: 799,
      image: "https://m.media-amazon.com/images/I/71o6FbfQTQL._AC_UF1000,1000_QL80_.jpg"
    }
  ];

  return (
    <Layout>
      <h1>Welcome to Shopease</h1>
      <h2>Our Products</h2>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </Layout>
  );
}

export default App;
