import styles from "./page.module.css";
import Link from "next/link";
import "./style.css"

export default function Home() {

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Link href="/addProduct">Add Product</Link><br />
        <Link href="/products">Products</Link><br />
        <Link href="/upload">Upload a file</Link>
      </main>
    </div>
  );
}
