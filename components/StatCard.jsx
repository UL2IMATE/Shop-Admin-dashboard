import Icon from './Icon'

const StatCard = ({label, value, icon}) => {
  return (
    <div className='stat-card'>
      <span className={`stat-icon tone-${icon}`}><Icon name={icon} /></span>
      <p className='stat-label'>{label}</p>
      <p className='stat-value'>{value}</p>
    </div>
  )
}

export default StatCard
