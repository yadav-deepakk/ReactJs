const Home = () => {

  const roll = 12; 
  const name = "deepak"
  const subject = "maths"
  const arr = [12, 121, 1, 53, 44, 16]
  const product = {
    name: "shirt", 
    price: 1200.00, 
    discount: 10.00, 
    size: "XL", 
  }

  return (
    <div className='py-2 flex flex-col items-center justify-center'>
      <h1 className='text-2xl'>CodingOtt</h1>
      <p>www.codingott.com</p>
      <img src="images/bg.jpg" alt='background images' width={200}/>
      <video src="./videos/intro.mp4" controls  width={200}/>

      <div className='mt-12 p-4'>
        <p className='capitalize'>Name: {name}</p>
        <p className='capitalize'>Subject: {subject}</p>
        <p>Roll No: {roll}</p>
        <p>even array elements: {arr.filter(n => n%2 === 0).map((n,i) => <span key={i}>{n} </span>)}</p>
        <p>sum of array elements: {arr.reduce((a,b) => a+b,0)}</p>
        <p>prouct of array elements: {arr.reduce((a,b) => a*b, 1)}</p>
        <div>{JSON.stringify(product)}</div>
        <div>
          <h1 className='text-xl font-semibold text-red-500'>{product.name}</h1>
          <del className='text-base text-red-800'>₹{product.price}</del>
          <span className='text-base text-green -800'> ₹{(product.price - (product.price * product.discount/100)).toFixed(2)}</span>
          <span className='block text-base text-teal-800'>{product.size}</span>
        </div>
      </div>
    </div>
  )
}

export default Home