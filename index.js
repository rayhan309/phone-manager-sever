const express = require('express');
const app = express();
const cors = require('cors');  // <-- this was missing
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello Worl!');
})

const phones = [
  {
    id: 1,
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    price: 999,
    image: "https://images.unsplash.com/photo-1705585174953-9b2aa8afc174?q=80&w=732&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    name: "iPhone 15 Pro",
    brand: "Apple",
    price: 1199,
    image: "https://images.unsplash.com/photo-1700805732158-6f1169780ca7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    name: "Xiaomi 14",
    brand: "Xiaomi",
    price: 799,
    image: "https://images.unsplash.com/photo-1700805732158-6f1169780ca7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    name: "Google Pixel 9",
    brand: "Google",
    price: 899,
    image: "https://images.unsplash.com/photo-1760173012724-02c0b8522ada?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    name: "OnePlus 12",
    brand: "OnePlus",
    price: 749,
    image: "https://images.unsplash.com/photo-1662627488889-3affc6ee6493?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 6,
    name: "Realme GT 6",
    brand: "Realme",
    price: 499,
    image: "https://media.istockphoto.com/id/2229930048/photo/man-taking-picture-in-nature-by-smartphone.jpg?s=612x612&w=is&k=20&c=2FAroOslzJ1kTQFlRfIRjNkNIJ4qkWxbgTMHTSnrILs="
  },
  {
    id: 7,
    name: "Oppo Find X7",
    brand: "Oppo",
    price: 699,
    image: "https://media.istockphoto.com/id/1900006853/photo/mobile-photo-and-video-camera-with-black-background.jpg?s=612x612&w=is&k=20&c=b5hFq8KGVQmb410kWDN_3JWVFVCPFmfdTy3A8wYvRog="
  },
  {
    id: 8,
    name: "Vivo X100",
    brand: "Vivo",
    price: 729,
    image: "https://images.unsplash.com/photo-1700805732158-6f1169780ca7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 9,
    name: "Infinix Zero Ultra",
    brand: "Infinix",
    price: 399,
    image: "https://images.unsplash.com/photo-1700805732158-6f1169780ca7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 10,
    name: "Tecno Phantom X3",
    brand: "Tecno",
    price: 449,
    image: "https://images.unsplash.com/photo-1700805732158-6f1169780ca7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

app.get('/phones', (req, res) => {
    res.send(phones)
})

app.post('/phones', (req, res) => {
  const newPhone = req.body;
  newPhone.id = phones.length + 1;

  phones.push(newPhone);

  res.send(newPhone);
})

app.listen(port, () => {
     console.log(`Example app listening on port ${port}`)
})