import React,{useState} from 'react'
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Menu from './Menu';
import Navbar from "./Navbar"
import Cart from './Cart'
import Search from './Search';
import Home from './Home';
import video from "./istockphoto-2069419578-640_adpp_is.mp4"
const App = () => {
  const foods = [
{
id:1,
name:"Classic Margherita Pizza",
price:12,
rating:4.5,
image:"https://images.unsplash.com/photo-1604382354936-07c5d9983bd3"
},
{
id:2,
name:"Vegetarian Stir Fry",
price:10,
rating:4.3,
image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
},
{
id:3,
name:"Chocolate Chip Cookies",
price:6,
rating:4.7,
image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e"
},
{
id:4,
name:"Chicken Alfredo Pasta",
price:14,
rating:4.6,
image:"//www.recipetineats.com/uploads/2017/03/One-Pot-Chicken-Alfredo-2.jpg"
},
{
id:5,
name:"Mango Salsa Chicken",
price:13,
rating:4.4,
image:"https://lemonsandzest.com/wp-content/uploads/2024/02/Chicken-With-Mango-Salsa-2.30.jpg"
},
{
id:6,
name:"Quinoa Salad",
price:11,
rating:4.2,
image:"https://images.unsplash.com/photo-1505253716362-afaea1d3d1af"
},
{
id:7,
name:"Bruschetta",
price:8,
rating:4.3,
image:"https://images.unsplash.com/photo-1506280754576-f6fa8a873550"
},
{
id:8,
name:"Beef Broccoli Stir Fry",
price:15,
rating:4.5,
image:"https://images.getrecipekit.com/20251023090902-e8-8a-a5-e8-93-9d-e7-89-9b-e8-82-89.png?aspect_ratio=16:9&quality=90&"
},
{
id:9,
name:"Caprese Salad",
price:9,
rating:4.4,
image:"https://images.unsplash.com/photo-1505576399279-565b52d4ac71"
},
{
id:10,
name:"Shrimp Pasta",
price:16,
rating:4.6,
image:"https://minimalistbaker.com/wp-content/uploads/2023/12/Creamy-Dairy-Free-Tuscan-Shrimp-Pasta-SQUARE.jpg"
},

{
id:11,
name:"Chicken Biryani",
price:12,
rating:4.8,
image:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a"
},
{
id:12,
name:"Chicken Karahi",
price:13,
rating:4.5,
image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
},
{
id:13,
name:"Keema",
price:11,
rating:4.3,
image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
},
{
id:14,
name:"Kebab",
price:14,
rating:4.4,
image:"https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba"
},
{
id:15,
name:"Saag",
price:10,
rating:4.2,
image:"https://images.unsplash.com/photo-1617093727343-374698b1b08d"
},
{
id:16,
name:"Ramen",
price:15,
rating:4.7,
image:"https://images.unsplash.com/photo-1557872943-16a5ac26437e"
},
{
id:17,
name:"Chickpea Tagine",
price:12,
rating:4.3,
image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b"
},
{
id:18,
name:"Bibimbap",
price:14,
rating:4.6,
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTB32qrCC4gzonTMGeXpoX9jUO8QSj2dQsNQA&s"
},
{
id:19,
name:"Moussaka",
price:15,
rating:4.4,
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI2kTg6ZH2h1g0GyJVTHx5bHAqfLHMEJ5beQ&s"
},
{
id:20,
name:"Butter Chicken",
price:13,
rating:4.8,
image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
},

{
id:21,
name:"Thai Green Curry",
price:12,
rating:4.5,
image:"https://munchingwithmariyah.com/wp-content/uploads/2025/03/IMG_4915.jpg"
},
{
id:22,
name:"Mango Lassi",
price:5,
rating:4.6,
image:"https://images.unsplash.com/photo-1626200419199-391ae4be7a41"
},
{
id:23,
name:"Tiramisu",
price:7,
rating:4.7,
image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9"
},
{
id:24,
name:"Turkish Kebab",
price:14,
rating:4.4,
image:"https://images.unsplash.com/photo-1544025162-d76694265947"
},
{
id:25,
name:"Banana Smoothie",
price:6,
rating:4.3,
image:"https://images.unsplash.com/photo-1553530666-ba11a7da3888"
},

{
id:26,
name:"Mexican Corn",
price:7,
rating:4.5,
image:"https://www.cookinwithmima.com/wp-content/uploads/2021/06/mexican-corn.jpg"
},
{
id:27,
name:"Borscht",
price:10,
rating:4.1,
image:"https://tatyanaseverydayfood.com/wp-content/uploads/2020/03/Classic-Beef-Borscht.jpg"
},
{
id:28,
name:"Masala Dosa",
price:8,
rating:4.8,
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_EVW9ltE0RHwCOJdDS2zmjvThqX-rkAEjYQ&s"
},
{
id:29,
name:"Falafel Wrap",
price:9,
rating:4.4,
image:"https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f"
},
{
id:30,
name:"Caipirinha",
price:6,
rating:4.2,
image:"https://images.unsplash.com/photo-1551024601-bec78aea704b"
},

{
id:31,
name:"Patatas Bravas",
price:8,
rating:4.3,
image:"https://vikalinka.com/wp-content/uploads/2023/05/Patatas-Bravas-10-Edit-500x500.jpg"
},
{
id:32,
name:"Spring Rolls",
price:9,
rating:4.4,
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA1NqYb6q2CW-VHTOi5tF9huiaZgqLZDeqCg&s"
},
{
id:33,
name:"Mediterranean Salad",
price:11,
rating:4.3,
image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
},
{
id:34,
name:"Matcha Ice Cream",
price:7,
rating:4.5,
image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb"
},
{
id:35,
name:"Chocolate Dessert",
price:6,
rating:4.6,
image:"https://images.unsplash.com/photo-1505253758473-96b7015fcd40"
},

{
id:36,
name:"Chicken Enchiladas",
price:13,
rating:4.5,
image:"https://leitesculinaria.com/wp-content/uploads/2021/04/easy-chicken-enchiladas-1200.jpg"
},
{
id:37,
name:"Shrimp Curry",
price:14,
rating:4.6,
image:"https://carlsbadcravings.com/wp-content/uploads/2022/09/coconut-shrimp-curry-recipe-2.jpg"
},
{
id:38,
name:"Spanakopita",
price:10,
rating:4.3,
image:"https://images.unsplash.com/photo-1608039755401-742074f0548d"
},
{
id:39,
name:"Couscous Salad",
price:11,
rating:4.2,
image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
},
{
id:40,
name:"Mojito",
price:7,
rating:4.4,
image:"https://images.unsplash.com/photo-1551024601-bec78aea704b"
},

{
id:41,
name:"Caprese Bruschetta",
price:9,
rating:4.3,
image:"https://images.unsplash.com/photo-1506280754576-f6fa8a873550"
},
{
id:42,
name:"Teriyaki Chicken",
price:13,
rating:4.5,
image:"https://i2.wp.com/www.downshiftology.com/wp-content/uploads/2020/03/Teriyaki-Chicken-main.jpg"
},
{
id:43,
name:"Mango Salsa",
price:8,
rating:4.2,
image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb"
},
{
id:44,
name:"Shrimp Stir Fry",
price:14,
rating:4.4,
image:"https://hips.hearstapps.com/hmg-prod/images/shrimp-stir-fry-horizontal-1545495841.png?crop=0.668xw:1.00xh;0.0306xw,0&resize=1200:*"
},
{
id:45,
name:"Italian Pizza",
price:12,
rating:4.6,
image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLl5i7jYac71xfH9yHzfyuUbj18flp6d7Tkg&s"
},

{
id:46,
name:"Pesto Pasta",
price:11,
rating:4.4,
image:"https://tastefullygrace.com/wp-content/uploads/2023/06/Chicken-Pesto-Pasta-Recipe-1-scaled.jpg"
},
{
id:47,
name:"Chicken Skewers",
price:13,
rating:4.3,
image:"https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba"
},
{
id:48,
name:"Avocado Rolls",
price:9,
rating:4.2,
image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c"
},
{
id:49,
name:"Chickpea Salad",
price:10,
rating:4.3,
image:"https://images.unsplash.com/photo-1505253716362-afaea1d3d1af"
},
{
id:50,
name:"Pineapple Smoothie",
price:6,
rating:4.4,
image:"https://images.unsplash.com/photo-1553530666-ba11a7da3888"
},
{
id:51,
name:"Plain Idly",
price:40,
rating:4.5,
image:"https://www.awesomecuisine.com/wp-content/uploads/2007/11/Idli-with-sambar-and-chutney.jpg"
},

{
id:52,
name:"Rava Idly",
price:50,
rating:4.4,
image:"https://images.unsplash.com/photo-1630383249896-424e482df921"
},

{
id:53,
name:"Mini Idly Sambar",
price:60,
rating:4.6,
image:"https://rakskitchen.net/wp-content/uploads/2014/01/11919320035_1f6dd4da79_z-500x500.jpg"
},

{
id:54,
name:"Masala Dosa",
price:80,
rating:4.8,
image:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
},

{
id:55,
name:"Plain Dosa",
price:70,
rating:4.5,
image:"https://images.unsplash.com/photo-1610192244261-3f33de3f55e4"
}

]



const [search,setSearch] = useState("");

const filteredFoods = foods.filter((item)=>
item.name.toLowerCase().includes(search.toLowerCase())
)

return (

<div>
      
<div className='nav'>
 
    
<BrowserRouter>
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9vWicQUn-wHR_R-cvXT9LENjap1sJB_NliA&s" alt="logo" height="50px" width="50px" className='logo'/>
<Navbar/>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/menu' element={<Menu/>}/>
  <Route path='/cart' element={<Cart/>}/>
  <Route path='/search' element={<Search/>}/>
    </Routes>
    </BrowserRouter>
</div>

<h1 className='head' >Zomato </h1>

<marquee><img src="https://img.freepik.com/premium-vector/delivery-boy-scooter-doing-delivery-service-illustration_602666-23.jpg" alt="" width="60px" height="60px" /></marquee>

<input
type="text"
placeholder="Search food..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<div className="container">

{
filteredFoods.map((item)=>(
<div key={item.id} className="card">

<img src={item.image} width="250" alt={item.name}/>

<h2>{item.name}</h2>

<p>₹{item.price}</p>

<p>⭐ {item.rating}</p>

</div>
))
}

</div>


</div>
)
}
export default App