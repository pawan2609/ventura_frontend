import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { ipoData } from '../data/ipoData';
import './IPODetails.scss';

const IPODetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const ipo = ipoData.find((item) => item.id === id);
const [isExpanded, setIsExpanded] = useState(false);
  if (!ipo) {
    return <div>IPO not found</div>;
  }

  return (
    <div className="ipo-details-container">
      <div className="breadcrumb">
        <span className="breadcrumb-item" onClick={() => navigate('/')}>Home</span>
        <ChevronRight size={16} />
        <span className="breadcrumb-item active">Market watch</span>
      </div>

      <div className="ipo-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/')}>
            <ChevronLeft size={24} />
          </button>
          <div className="company-badge">
            {ipo.logoUrl ? (
              <img src={ipo.logoUrl} alt={ipo.companyName} />
            ) : (
              <div className="logo-placeholder">
                {ipo.companyName.substring(0, 2).toUpperCase()}
              </div>
            )}
          </div>
          <div className="company-header-info">
            <h1 className="company-title">{ipo.companyName}</h1>
            <p className="company-subtitle">{ipo.companyFullName}</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="download-button">
            <Download size={20} />
          </button>
          <button className="apply-button">Apply now</button>
        </div>
      </div>

      <div className="content-wrapper">
        <section className="ipo-details-section">
          <h2 className="section-title">IPO details</h2>
          <div className="details-grid-wrapper">
          <div className="details-grid">
            
            <div className="detail-item">
              <div className="detail-label">Issue size</div>
              <div className="detail-value">
                {ipo.issueSizeMin} - {ipo.issueSizeMax}
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Price range</div>
              <div className="detail-value">
                {ipo.priceRangeMin} - {ipo.priceRangeMax}
              </div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Minimum amount</div>
              <div className="detail-value">{ipo.minAmount}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Lot size</div>
              <div className="detail-value">{ipo.minQuantity}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Issue dates</div>
              <div className="detail-value">{ipo.issueDates}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Listed on</div>
              <div className="detail-value">{ipo.listedOn}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Listed price</div>
              <div className="detail-value">{ipo.listedPrice}</div>
            </div>
            <div className="detail-item">
              <div className="detail-label">Listing gains</div>
              <div className="detail-value">
                {ipo.listingGains}{' '}
                <span className="gains-negative">({ipo.listingGainsPercentage})</span>
              </div>
            </div>
          </div>
          </div>
        </section>

        <section className="ipo-timeline-section">
          <h2 className="section-title">IPO timeline</h2>
          <div className="timeline-desktop">
            <div className="timeline-line">
              {ipo.timeline?.map((event, index) => (
                <div key={index} className="timeline-connector">
                  {index < (ipo.timeline?.length || 0) - 1 && (
                    <div className={`connector-line ${event.completed ? 'completed' : ''}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="timeline-events">
              {ipo.timeline?.map((event, index) => (
                <div key={index} className="timeline-event">
                  <div className={`timeline-dot ${event.completed ? 'completed' : ''}`}>
                    {event.completed && (
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                        <path
                          d="M1 5L4.5 8.5L11 1"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  <div className="event-info">
                    <div className="event-title">{event.title}</div>
                    <div className="event-date">{event.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-mobile">
            {ipo.timeline?.map((event, index) => (
              <div key={index} className="timeline-item-mobile">
                <div className="timeline-left">
                  <div className={`timeline-dot ${event.completed ? 'completed' : ''}`}>
                    {event.completed && (
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                        <path
                          d="M1 5L4.5 8.5L11 1"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  {index < (ipo.timeline?.length || 0) - 1 && (
                    <div className={`timeline-line-mobile ${event.completed ? 'completed' : ''}`} />
                  )}
                </div>
                <div className="timeline-content-mobile">
                  <div className="event-title">{event.title}</div>
                  <div className="event-date">{event.date}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2 className="section-title">About the company</h2>
           <div className={`about-text-wrapper ${isExpanded ? 'expanded' : ''}`}>

            <p className="about-text">{ipo.about}</p>

          </div>

          <button className="read-more-button" onClick={() => setIsExpanded(!isExpanded)}>

            {isExpanded ? 'Read less' : 'Read more'}

          </button>
        </section>
      </div>
    </div>
  );
};

export default IPODetails;
