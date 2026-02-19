import Link from "next/link"

const Page = () => ( 
  <section className="max-w-4xl mx-auto">
    <h2 className="text-center mb-8">obkalaa:: آنلاین شاپ تاماکی</h2>
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <Link href='/categories'><li className="hover:shadow-md transition-shadow">
        <h3>دسته بندی ها</h3>
        <p>نمایش دسته بندی ها.</p>
      </li></Link>
      <Link href='/search'><li className="hover:shadow-md transition-shadow">
        <h3>جستجو</h3>
        <p>جستجو بین کالاها.</p>
      </li></Link>
      <Link href='/user'><li className="hover:shadow-md transition-shadow">
        <h3>حساب کاربری</h3>
        <p>ورود به حساب کاربری شما.</p>
      </li></Link>
      <Link href='/cart'><li className="hover:shadow-md transition-shadow">
        <h3>سبد خرید</h3>
        <p>نمایش سبد خرید.</p>
      </li></Link>
    </ul>
    <h2 className="text-center mt-12">براساس سلایق شما</h2>
    در حال ساخت
  </section>
)
export default Page