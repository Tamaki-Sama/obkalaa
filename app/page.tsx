import Link from "next/link"

const Page = () => ( 
  <section>
    <h2>obkalaa:: tamaki's online shop</h2>
    <ul>
      <li><h3><Link href='/categories'>categories</Link></h3> <p>view categories.</p></li>
      <li><h3><Link href='/search'>search</Link></h3> <p>searh between items.</p></li>
      <li><h3><Link href='/user'>user</Link></h3> <p>log in and see personal data.</p></li>
      <li><h3><Link href='/cart'>cart</Link></h3> <p>see your cart.</p></li>
    </ul>
    <h2>based on your preferrations</h2>
  </section>
)
export default Page