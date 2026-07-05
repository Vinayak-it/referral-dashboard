import './index.css'

const ServiceSummary = props => {
  const {data} = props

  return (
    <div className="service-summary-card">
      <div>
        <p className="summary-heading">Service</p>
        <h3>{data.service}</h3>
      </div>

      <div>
        <p className="summary-heading">Your Referrals</p>
        <h3>{data.yourReferrals}</h3>
      </div>

      <div>
        <p className="summary-heading">Active Referrals</p>
        <h3>{data.activeReferrals}</h3>
      </div>

      <div>
        <p className="summary-heading">Total Earnings</p>
        <h3>{data.totalRefEarnings}</h3>
      </div>
    </div>
  )
}

export default ServiceSummary