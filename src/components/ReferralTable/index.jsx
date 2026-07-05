import {Link} from 'react-router-dom'
import './index.css'

const ReferralTable = props => {
  const {referrals} = props

  return (
    <table className="referral-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Service</th>
          <th>Date</th>
          <th>Profit</th>
        </tr>
      </thead>

      <tbody>
        {referrals.map(eachItem => (
          <tr key={eachItem.id}>
            <td>
              <Link
                to={`/referral/${eachItem.id}`}
                className="table-link"
              >
                {eachItem.name}
              </Link>
            </td>

            <td>{eachItem.serviceName}</td>

            <td>{eachItem.date}</td>

            <td>
              $
              {eachItem.profit.toLocaleString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ReferralTable