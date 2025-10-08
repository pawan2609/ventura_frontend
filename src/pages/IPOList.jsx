import { useNavigate } from 'react-router-dom';
import { ipoData } from '../data/ipoData';

import { ChevronRight } from 'lucide-react';
import './IPOList.scss';

const IPOList = () => {
  const navigate = useNavigate();

  return (
    <div className="ipo-list-container">
        <div className="breadcrumb">

        <span className="breadcrumb-item">Home</span>

        <ChevronRight size={16} />

        <span className="breadcrumb-item active">Market watch</span>

      </div>
      <div className="ipo-list">
        <div className="ipo-list-header">
          <div className="header-item">Company / Issue date</div>
          <div className="header-item">Issue size</div>
          <div className="header-item">Price range</div>
          <div className="header-item">Min Invest/qty</div>
        </div>
        <div className="ipo-list-body">
          {ipoData.map((ipo) => (
            <div
              key={ipo.id}
              className="ipo-row"
              onClick={() => navigate(`/ipo/${ipo.id}`)}
            >
              <div className="ipo-company">
                <div className="company-logo">
                  {ipo.logoUrl ? (
                    <img src={ipo.logoUrl} alt={ipo.companyName} />
                  ) : (
                    <div className="logo-placeholder">
                      {ipo.companyName.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="company-info">
                  <div className="company-name">{ipo.companyName}</div>
                  <div className="issue-date">{ipo.issueDate}</div>
                </div>
              </div>
              <div className="ipo-issue-size">{ipo.issueSize}</div>
              <div className="ipo-price-range">{ipo.priceRange}</div>
              <div className="ipo-min-invest">
                <div className="min-invest-amount">{ipo.minInvestment}</div>
                <div className="lot-size">{ipo.lotSize}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IPOList;
