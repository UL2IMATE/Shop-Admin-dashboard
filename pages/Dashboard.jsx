import React from 'react'
import PageHeader from '../components/PageHeader'
import StatCard from "../components/StatCard";
import BarChart from '../components/BarChart';
import RecentOrders from '../components/RecentOrders';
const Dashboard = ({ products, orders }) => {
  const filteredOrders = orders.filter(order => order.status !== "Cancelled")
  const revenue = filteredOrders.reduce((total,product)=>{
    return total + product.total
  },0)
  console.log(revenue)
  const statuses = ["Pending","Shipped","Delivered","Cancelled"]
  const Products = ["Electronics","Clothing","Home","Beauty"]
  const ordersByStatus = statuses.map((status)=>({
    label:status,
    value:orders.filter((order)=>order.status === status).length
  }))
  const ordersByProducts = Products.map((product)=>({
    label:product,
    value:products.filter((p)=>p.category === product).length
  }))
  console.log(ordersByStatus)
  return (
      <section className="page">
        <PageHeader title="Dashboard" icon="dashboard">{products.length} products <span className="separator">/</span> {orders.length} orders</PageHeader>
       <div className='stat-grid'>
         <StatCard icon="wallet" label="Revenue" value={`$${revenue.toFixed(2)}`} />
        <StatCard icon="bag" label="Orders" value={orders.length} />
        <StatCard icon="clock" label="Pending orders" value={orders.filter(order => order.status === "Pending").length} />
        <StatCard icon="box" label="Low stock products" value={products.filter(product => product.stock < 10).length} />
       </div>
       
        <div className='chart-grid'>
        <BarChart title="Orders by status" data={ordersByStatus} total={orders.length } />
        <BarChart title="Products by category" data={ordersByProducts} total={products.length }/>
        </div>
        <RecentOrders orders={orders} />
        
      
        
      </section>
  )
}

export default Dashboard
