import './index.css'

const ShareReferral = props => {
  const {data} = props

  const copyText = text => {
    navigator.clipboard.writeText(text)
    alert('Copied!')
  }

  return (
    <div className="share-card">
      <h3>Refer friends and earn more</h3>

      <div className="share-grid">
        <div>
          <p>YOUR REFERRAL LINK</p>

          <div className="copy-box">
            <input value={data.link} readOnly />

            <button onClick={() => copyText(data.link)}>
              Copy
            </button>
          </div>
        </div>

        <div>
          <p>YOUR REFERRAL CODE</p>

          <div className="copy-box">
            <input value={data.code} readOnly />

            <button onClick={() => copyText(data.code)}>
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShareReferral