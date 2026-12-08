import React from 'react'
import { useState } from 'react';
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'
const Products = ({ products }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');
    const categories = ["All", "Electronics", "Clothing", "Home", "Beauty"];
    const [selectedItem,setSelectedItem]= useState()
    console.log(selectedItem)
    const visible = products.filter((product)=>{
        
        return product.name.toLowerCase().includes(searchTerm.toLowerCase()) && (category === 'All' || product.category === category)
    })
   
  return (
      <section className="page">
        <PageHeader title="Products" icon="box">{visible.length} of {products.length} products</PageHeader>
        <div className='toolbar'>
            <label className="search"><Icon name="search" /><input type="text" aria-label="Search products" className='input' placeholder='Search products…' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} /></label>
            <select className='select' aria-label="Product category" name="category" id="category" value={category} onChange={(e)=>setCategory(e.target.value)}>
                {categories.map((category) => (
                    <option key={category} value={category}>
                        {category === 'All' ? 'All categories' : category}
                    </option>
                ))}
            </select>
        </div>
        <div className='split'>
        <div className="table-wrap"><table className='table'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {visible.map((product) => (
                        <tr key={product.id} onClick={()=>setSelectedItem(product)}>
                            <td><button type="button" className="row-btn">{product.name}</button></td>
                            <td>{product.category}</td>
                            <td>${product.price.toFixed(2)}</td>
                            <td><span className={`badge ${product.stock >= 10 ? 'badge' : 'badge-low'}`}>
                                {product.stock}
                            </span></td>
                        </tr>
                    ))}
                  
                </tbody>
            </table>
            {visible.length === 0 && <p className="empty">No products match your search or category.</p>}
            </div>
              {
                        selectedItem &&(
                            <aside className='details'>
                               <h2>{selectedItem.name}</h2>
                              <p className='muted'>{selectedItem.category}</p>
                              <p>{selectedItem.description}</p>
                              <p>Price: {selectedItem.price.toFixed(2)} JD</p>
                               <p>In stock: {selectedItem.stock}</p>
                               <p>Rating : ⭐{selectedItem.rating}</p>
                               <button className='close-btn' onClick={()=>setSelectedItem(null)}>Close</button>
                            </aside>
                        )
                    }
                    </div>
      </section>
  )
}

export default Products
