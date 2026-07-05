import {
    FaWallet,
    FaPercentage,
    FaUsers,
    FaMoneyBillWave,
  } from 'react-icons/fa'
  
  import './index.css'
  
  const OverviewCard = props => {
    const {metric} = props
    const {label, value} = metric
  
    const getIcon = () => {
      if (label.includes('Percentage')) {
        return <FaPercentage />
      }
  
      if (label.includes('Referral')) {
        return <FaUsers />
      }
  
      if (label.includes('Balance')) {
        return <FaWallet />
      }
  
      return <FaMoneyBillWave />
    }
  
    return (
      <div className="overview-card">
        <div className="icon-box">
          {getIcon()}
        </div>
  
        <h3 className="metric-value">
          {value}
        </h3>
  
        <p className="metric-label">
          {label}
        </p>
      </div>
    )
  }
  
  export default OverviewCard