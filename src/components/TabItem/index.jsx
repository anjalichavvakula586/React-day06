import "./index.css"

const TabItem = props => {
  const {tabDetails, isActive, onSelectTab} = props

  const {displayText, tabId} = tabDetails

  const onClickTab = () => {
    onSelectTab(tabId)
  }

  const activeClass = isActive ? "active-tab" : ""

  return (
    <li className="tab-item">
      <button
        type="button"
        className={`tab-button ${activeClass}`}
        onClick={onClickTab}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem