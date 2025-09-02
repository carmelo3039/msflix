import React from 'react'
import styles from './Category.module.css';


const Category = ({Category, children}) => {
  return (
    <section className={styles.Category}>
      
      <div>  
        <h2>{Category}</h2>
        {children}
      
      </div>  
      </section>   
  )
}

export default Category