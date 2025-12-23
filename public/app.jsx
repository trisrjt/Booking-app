const { useState } = React;

// Hotel Booking Form Component with Search
function HotelBooking() {
  const [step, setStep] = useState('search'); // 'search', 'results', 'booking', 'confirmed'
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '0',
    rooms: '1'
  });
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookingData, setBookingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  // Sample hotel data
  const hotels = [
    {
      id: 1,
      name: 'Grand Plaza Hotel',
      location: 'Downtown',
      image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg',
      rating: 4.8,
      reviews: 2847,
      price: 189,
      available: true,
      amenities: ['Free WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym'],
      description: 'Luxurious hotel in the heart of the city with stunning views',
      reviewComments: [
        { user: 'Sarah M.', rating: 5, comment: 'Absolutely amazing! Best hotel experience ever.' },
        { user: 'John D.', rating: 5, comment: 'Perfect location and excellent service.' },
        { user: 'Emma W.', rating: 4, comment: 'Great amenities, rooms were spacious and clean.' }
      ]
    },
    {
      id: 2,
      name: 'Ocean View Resort',
      location: 'Beachfront',
      image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg',
      rating: 4.6,
      reviews: 1932,
      price: 245,
      available: true,
      amenities: ['Beach Access', 'Pool', 'Restaurant', 'Bar', 'Water Sports'],
      description: 'Beautiful beachfront resort with direct ocean access',
      reviewComments: [
        { user: 'Michael R.', rating: 5, comment: 'Beach view is incredible, staff is super friendly!' },
        { user: 'Lisa K.', rating: 4, comment: 'Amazing location, great for families.' }
      ]
    },
    {
      id: 3,
      name: 'Mountain Lodge Retreat',
      location: 'Mountain Area',
      image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
      rating: 4.9,
      reviews: 1543,
      price: 165,
      available: true,
      amenities: ['Mountain Views', 'Hiking Trails', 'Fireplace', 'Restaurant'],
      description: 'Cozy mountain retreat with breathtaking views',
      reviewComments: [
        { user: 'David L.', rating: 5, comment: 'Perfect getaway spot, very peaceful and relaxing.' },
        { user: 'Anna P.', rating: 5, comment: 'Stunning views and cozy atmosphere!' }
      ]
    },
    {
      id: 4,
      name: 'City Center Suites',
      location: 'City Center',
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
      rating: 4.5,
      reviews: 2145,
      price: 149,
      available: false,
      amenities: ['Free WiFi', 'Business Center', 'Gym', 'Parking'],
      description: 'Modern suites perfect for business travelers',
      reviewComments: [
        { user: 'Robert T.', rating: 4, comment: 'Great for business trips, very convenient.' }
      ]
    },
    {
      id: 5,
      name: 'Luxury Palace Hotel',
      location: 'Historic District',
      image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg',
      rating: 4.7,
      reviews: 3214,
      price: 320,
      available: true,
      amenities: ['Concierge', 'Spa', 'Fine Dining', 'Valet Parking', 'Pool'],
      description: 'Five-star luxury in a historic building',
      reviewComments: [
        { user: 'Jennifer S.', rating: 5, comment: 'Ultimate luxury experience, worth every penny!' },
        { user: 'Thomas B.', rating: 5, comment: 'Exceptional service and beautiful architecture.' }
      ]
    },
    {
      id: 6,
      name: 'Budget Inn Express',
      location: 'Airport Area',
      image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
      rating: 4.2,
      reviews: 892,
      price: 79,
      available: true,
      amenities: ['Free WiFi', 'Breakfast', 'Parking', 'Airport Shuttle'],
      description: 'Affordable and convenient near the airport',
      reviewComments: [
        { user: 'Mark H.', rating: 4, comment: 'Great value for money, clean and comfortable.' }
      ]
    }
  ];

  const handleSearchChange = (e) => {
    setSearchData({ ...searchData, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setStep('results');
  };

  const handleSelectHotel = (hotel) => {
    setSelectedHotel(hotel);
    setStep('booking');
  };

  const handleBookingChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setStep('confirmed');
  };

  const handleNewSearch = () => {
    setStep('search');
    setSelectedHotel(null);
    setBookingData({
      fullName: '',
      email: '',
      phone: '',
      specialRequests: ''
    });
  };

  // Search Form
  if (step === 'search') {
    return (
      <div className="hotel-search-container">
        <div className="search-hero">
          <h2>Find Your Perfect Stay</h2>
          <p>Search from thousands of hotels worldwide</p>
        </div>
        <form onSubmit={handleSearch} className="hotel-search-form">
          <div className="search-form-grid">
            <div className="form-group">
              <label>🌍 Destination</label>
              <input
                type="text"
                name="destination"
                value={searchData.destination}
                onChange={handleSearchChange}
                placeholder="Where are you going?"
                required
              />
            </div>
            <div className="form-group">
              <label>📅 Check-in</label>
              <input
                type="date"
                name="checkIn"
                value={searchData.checkIn}
                onChange={handleSearchChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="form-group">
              <label>📅 Check-out</label>
              <input
                type="date"
                name="checkOut"
                value={searchData.checkOut}
                onChange={handleSearchChange}
                min={searchData.checkIn || new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div className="form-group">
              <label>👥 Adults</label>
              <select name="adults" value={searchData.adults} onChange={handleSearchChange}>
                {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>👶 Children</label>
              <select name="children" value={searchData.children} onChange={handleSearchChange}>
                {[0, 1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>🚪 Rooms</label>
              <select name="rooms" value={searchData.rooms} onChange={handleSearchChange}>
                {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-search">🔍 Search Hotels</button>
        </form>
      </div>
    );
  }

  // Hotel Results
  if (step === 'results') {
    return (
      <div className="hotel-results-container">
        <div className="results-header">
          <button className="back-btn-small" onClick={() => setStep('search')}>← Modify Search</button>
          <div className="search-summary">
            <h3>Hotels in {searchData.destination || 'All Destinations'}</h3>
            <p>{searchData.checkIn} - {searchData.checkOut} • {searchData.adults} Adults • {searchData.rooms} Room(s)</p>
          </div>
          <div className="results-count">{hotels.filter(h => h.available).length} hotels found</div>
        </div>

        <div className="hotel-grid">
          {hotels.map(hotel => (
            <div key={hotel.id} className={`hotel-card ${!hotel.available ? 'unavailable' : ''}`}>
              <div className="hotel-image">
                <img src={hotel.image} alt={hotel.name} />
                {!hotel.available && <div className="unavailable-badge">Not Available</div>}
                {hotel.available && <div className="available-badge">✓ Available</div>}
              </div>
              <div className="hotel-content">
                <div className="hotel-header">
                  <h3>{hotel.name}</h3>
                  <div className="hotel-rating">
                    <span className="rating-score">⭐ {hotel.rating}</span>
                    <span className="rating-reviews">({hotel.reviews} reviews)</span>
                  </div>
                </div>
                <p className="hotel-location">📍 {hotel.location}</p>
                <p className="hotel-description">{hotel.description}</p>
                
                <div className="hotel-amenities">
                  {hotel.amenities.slice(0, 4).map((amenity, idx) => (
                    <span key={idx} className="amenity-tag">{amenity}</span>
                  ))}
                </div>

                <div className="hotel-reviews-preview">
                  <h4>Recent Reviews</h4>
                  {hotel.reviewComments.slice(0, 2).map((review, idx) => (
                    <div key={idx} className="review-item">
                      <div className="review-header">
                        <span className="review-user">{review.user}</span>
                        <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                      </div>
                      <p className="review-comment">"{review.comment}"</p>
                    </div>
                  ))}
                </div>

                <div className="hotel-footer">
                  <div className="hotel-price">
                    <span className="price-label">From</span>
                    <span className="price-amount">${hotel.price}</span>
                    <span className="price-period">/night</span>
                  </div>
                  {hotel.available ? (
                    <button className="btn btn-select" onClick={() => handleSelectHotel(hotel)}>
                      Select Hotel
                    </button>
                  ) : (
                    <button className="btn btn-disabled" disabled>Unavailable</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Booking Form
  if (step === 'booking') {
    return (
      <div className="booking-form-container">
        <button className="back-btn-small" onClick={() => setStep('results')}>← Back to Results</button>
        
        <div className="booking-layout">
          <div className="booking-form-section">
            <h2>Complete Your Booking</h2>
            <form onSubmit={handleBookingSubmit} className="booking-card">
              <div className="form-section">
                <h3>Guest Information</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name <span className="required">*</span></label>
                    <input
                      type="text"
                      name="fullName"
                      value={bookingData.fullName}
                      onChange={handleBookingChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email <span className="required">*</span></label>
                    <input
                      type="email"
                      name="email"
                      value={bookingData.email}
                      onChange={handleBookingChange}
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number <span className="required">*</span></label>
                    <input
                      type="tel"
                      name="phone"
                      value={bookingData.phone}
                      onChange={handleBookingChange}
                      placeholder="+1 234 567 8900"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <div className="form-group full-width">
                  <label>Special Requests</label>
                  <textarea
                    name="specialRequests"
                    value={bookingData.specialRequests}
                    onChange={handleBookingChange}
                    placeholder="Any special requirements or preferences..."
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-submit">Confirm Booking</button>
            </form>
          </div>

          <div className="booking-summary-sidebar">
            <div className="summary-card">
              <img src={selectedHotel.image} alt={selectedHotel.name} className="summary-image" />
              <h3>{selectedHotel.name}</h3>
              <div className="summary-rating">
                <span>⭐ {selectedHotel.rating}</span>
                <span>({selectedHotel.reviews} reviews)</span>
              </div>
              
              <div className="summary-details">
                <div className="detail-row">
                  <span>📍 Location:</span>
                  <span>{selectedHotel.location}</span>
                </div>
                <div className="detail-row">
                  <span>📅 Check-in:</span>
                  <span>{searchData.checkIn}</span>
                </div>
                <div className="detail-row">
                  <span>📅 Check-out:</span>
                  <span>{searchData.checkOut}</span>
                </div>
                <div className="detail-row">
                  <span>👥 Guests:</span>
                  <span>{searchData.adults} Adults, {searchData.children} Children</span>
                </div>
                <div className="detail-row">
                  <span>🚪 Rooms:</span>
                  <span>{searchData.rooms}</span>
                </div>
              </div>

              <div className="summary-price">
                <div className="price-row">
                  <span>Price per night:</span>
                  <span>${selectedHotel.price}</span>
                </div>
                <div className="price-row total">
                  <span>Total:</span>
                  <span>${selectedHotel.price * parseInt(searchData.rooms)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Confirmation
  if (step === 'confirmed') {
    return (
      <div className="success-message">
        <div className="success-icon">✓</div>
        <h2>Booking Confirmed!</h2>
        <p>Your hotel reservation has been successfully completed.</p>
        <div className="booking-summary">
          <h3>Booking Details</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <strong>Hotel:</strong>
              <span>{selectedHotel.name}</span>
            </div>
            <div className="summary-item">
              <strong>Guest:</strong>
              <span>{bookingData.fullName}</span>
            </div>
            <div className="summary-item">
              <strong>Email:</strong>
              <span>{bookingData.email}</span>
            </div>
            <div className="summary-item">
              <strong>Check-in:</strong>
              <span>{searchData.checkIn}</span>
            </div>
            <div className="summary-item">
              <strong>Check-out:</strong>
              <span>{searchData.checkOut}</span>
            </div>
            <div className="summary-item">
              <strong>Guests:</strong>
              <span>{searchData.adults} Adults, {searchData.children} Children</span>
            </div>
          </div>
        </div>
        <button className="btn" onClick={handleNewSearch}>Search for Another Hotel</button>
      </div>
    );
  }
}

// Flight Booking Form Component
function FlightBooking() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    tripType: 'one-way',
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    passengers: '1',
    class: '',
    preferences: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleNewBooking = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      tripType: 'one-way',
      from: '',
      to: '',
      departDate: '',
      returnDate: '',
      passengers: '1',
      class: '',
      preferences: ''
    });
  };

  if (submitted) {
    return (
      <div className="success-message">
        <h2>✈️ Flight Booking Confirmed!</h2>
        <p>Your flight reservation has been successfully submitted.</p>
        <div className="booking-summary">
          <h3>Flight Details</h3>
          <p><strong>Name:</strong> <span>{formData.fullName}</span></p>
          <p><strong>Email:</strong> <span>{formData.email}</span></p>
          <p><strong>Trip Type:</strong> <span>{formData.tripType === 'one-way' ? 'One Way' : 'Round Trip'}</span></p>
          <p><strong>From:</strong> <span>{formData.from}</span></p>
          <p><strong>To:</strong> <span>{formData.to}</span></p>
          <p><strong>Departure:</strong> <span>{formData.departDate}</span></p>
          {formData.tripType === 'round-trip' && (
            <p><strong>Return:</strong> <span>{formData.returnDate}</span></p>
          )}
          <p><strong>Passengers:</strong> <span>{formData.passengers}</span></p>
          <p><strong>Class:</strong> <span>{formData.class}</span></p>
        </div>
        <button className="btn" onClick={handleNewBooking}>Make Another Booking</button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="booking-card">
        <div className="form-section">
          <h3>Passenger Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name <span className="required">*</span></label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number <span className="required">*</span></label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 234 567 8900"
                required
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Trip Type</h3>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="tripType"
                value="one-way"
                checked={formData.tripType === 'one-way'}
                onChange={handleChange}
              />
              One Way
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="tripType"
                value="round-trip"
                checked={formData.tripType === 'round-trip'}
                onChange={handleChange}
              />
              Round Trip
            </label>
          </div>
        </div>

        <div className="form-section">
          <h3>Flight Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>From <span className="required">*</span></label>
              <input
                type="text"
                name="from"
                value={formData.from}
                onChange={handleChange}
                placeholder="Departure city or airport"
                required
              />
            </div>
            <div className="form-group">
              <label>To <span className="required">*</span></label>
              <input
                type="text"
                name="to"
                value={formData.to}
                onChange={handleChange}
                placeholder="Destination city or airport"
                required
              />
            </div>
            <div className="form-group">
              <label>Departure Date <span className="required">*</span></label>
              <input
                type="date"
                name="departDate"
                value={formData.departDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            {formData.tripType === 'round-trip' && (
              <div className="form-group">
                <label>Return Date <span className="required">*</span></label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                  min={formData.departDate || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h3>Booking Preferences</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Number of Passengers <span className="required">*</span></label>
              <select name="passengers" value={formData.passengers} onChange={handleChange} required>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Class <span className="required">*</span></label>
              <select name="class" value={formData.class} onChange={handleChange} required>
                <option value="">Select class</option>
                <option value="economy">Economy</option>
                <option value="premium-economy">Premium Economy</option>
                <option value="business">Business Class</option>
                <option value="first">First Class</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-group full-width">
            <label>Special Preferences</label>
            <textarea
              name="preferences"
              value={formData.preferences}
              onChange={handleChange}
              placeholder="Meal preferences, seating requests, special assistance..."
            />
          </div>
        </div>

        <button type="submit" className="btn btn-submit">Book Flight</button>
      </form>
    </div>
  );
}

// Train Booking Form Component
function TrainBooking() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    from: '',
    to: '',
    journeyDate: '',
    returnDate: '',
    tripType: 'one-way',
    passengers: '1',
    class: '',
    preferences: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleNewBooking = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      from: '',
      to: '',
      journeyDate: '',
      returnDate: '',
      tripType: 'one-way',
      passengers: '1',
      class: '',
      preferences: ''
    });
  };

  if (submitted) {
    return (
      <div className="success-message">
        <h2>Train Booking Confirmed!</h2>
        <p>Your train reservation has been successfully submitted.</p>
        <div className="booking-summary">
          <h3>Journey Details</h3>
          <p><strong>Name:</strong> <span>{formData.fullName}</span></p>
          <p><strong>Email:</strong> <span>{formData.email}</span></p>
          <p><strong>From:</strong> <span>{formData.from}</span></p>
          <p><strong>To:</strong> <span>{formData.to}</span></p>
          <p><strong>Journey Date:</strong> <span>{formData.journeyDate}</span></p>
          {formData.tripType === 'round-trip' && (
            <p><strong>Return Date:</strong> <span>{formData.returnDate}</span></p>
          )}
          <p><strong>Passengers:</strong> <span>{formData.passengers}</span></p>
          <p><strong>Class:</strong> <span>{formData.class}</span></p>
        </div>
        <button className="btn" onClick={handleNewBooking}>Make Another Booking</button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="booking-card">
        <div className="form-section">
          <h3>Passenger Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name <span className="required">*</span></label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number <span className="required">*</span></label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 234 567 8900"
                required
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Journey Type</h3>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="tripType"
                value="one-way"
                checked={formData.tripType === 'one-way'}
                onChange={handleChange}
              />
              One Way
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="tripType"
                value="round-trip"
                checked={formData.tripType === 'round-trip'}
                onChange={handleChange}
              />
              Round Trip
            </label>
          </div>
        </div>

        <div className="form-section">
          <h3>Journey Details</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>From Station <span className="required">*</span></label>
              <input
                type="text"
                name="from"
                value={formData.from}
                onChange={handleChange}
                placeholder="Departure station"
                required
              />
            </div>
            <div className="form-group">
              <label>To Station <span className="required">*</span></label>
              <input
                type="text"
                name="to"
                value={formData.to}
                onChange={handleChange}
                placeholder="Destination station"
                required
              />
            </div>
            <div className="form-group">
              <label>Journey Date <span className="required">*</span></label>
              <input
                type="date"
                name="journeyDate"
                value={formData.journeyDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            {formData.tripType === 'round-trip' && (
              <div className="form-group">
                <label>Return Date <span className="required">*</span></label>
                <input
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  onChange={handleChange}
                  min={formData.journeyDate || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h3>Booking Preferences</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Number of Passengers <span className="required">*</span></label>
              <select name="passengers" value={formData.passengers} onChange={handleChange} required>
                {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Class <span className="required">*</span></label>
              <select name="class" value={formData.class} onChange={handleChange} required>
                <option value="">Select class</option>
                <option value="sleeper">Sleeper</option>
                <option value="ac-3-tier">AC 3 Tier</option>
                <option value="ac-2-tier">AC 2 Tier</option>
                <option value="ac-1-tier">AC 1 Tier</option>
                <option value="first-class">First Class</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-group full-width">
            <label>Special Preferences</label>
            <textarea
              name="preferences"
              value={formData.preferences}
              onChange={handleChange}
              placeholder="Berth preferences, meal requests, special assistance..."
            />
          </div>
        </div>

        <button type="submit" className="btn btn-submit">Book Train</button>
      </form>
    </div>
  );
}

// Login Component
function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isSignUp, setIsSignUp] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      // Store user credentials in localStorage
      localStorage.setItem('user', JSON.stringify(formData));
      alert('Account created successfully!');
    }
    // Log in the user
    onLogin(formData);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>
          <p>{isSignUp ? 'Sign up to start booking' : 'Log in to continue'}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              minLength="6"
            />
          </div>

          <button type="submit" className="login-btn">
            {isSignUp ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <button 
              type="button" 
              className="toggle-btn"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? 'Log In' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Profile Edit Component
function ProfileEdit({ user, onUpdate, onBack, onLogout }) {
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    country: user?.country || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = { ...user, ...formData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    onUpdate(updatedUser);
    alert('Profile updated successfully!');
  };

  return (
    <div className="profile-edit-container">
      <div className="profile-header-top">
        <button className="back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>
      </div>

      <div className="profile-banner">
        <div className="profile-avatar-large">
          {user?.fullName?.charAt(0) || 'U'}
        </div>
        <div className="profile-banner-info">
          <h1>{user?.fullName || 'User Name'}</h1>
          <p>{user?.email || 'user@example.com'}</p>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <div className="stat-icon">✈️</div>
          <div className="stat-info">
            <h3>0</h3>
            <p>Bookings</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏨</div>
          <div className="stat-info">
            <h3>0</h3>
            <p>Hotels</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎫</div>
          <div className="stat-info">
            <h3>0</h3>
            <p>Trips</p>
          </div>
        </div>
      </div>

      <div className="profile-edit-card">
        <div className="profile-edit-header">
          <h2>Personal Information</h2>
          <p>Update your account details and preferences</p>
        </div>

        <form onSubmit={handleSubmit} className="profile-edit-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter your city"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="country">Country</label>
              <input
                type="text"
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Enter your country"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your address"
              />
            </div>
          </div>

          <div className="profile-edit-actions">
            <button type="button" className="logout-profile-btn" onClick={onLogout}>
              Logout
            </button>
            <div className="profile-action-right">
              <button type="button" className="cancel-btn" onClick={onBack}>
                Cancel
              </button>
              <button type="submit" className="save-btn">
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

// Dashboard Component
function Dashboard({ onNavigate }) {
  const services = [
    {
      id: 'hotel',
      title: 'Hotel Booking',
      description: 'Feels like home, away from home',
      icon: '🏨',
      color: '#0d6efd'
    },
    {
      id: 'flight',
      title: 'Flight Booking',
      description: 'Fly high with ease and comfort',
      icon: '✈️',
      color: '#06b6d4'
    },
    {
      id: 'train',
      title: 'Train Booking',
      description: 'Ride the rails with royality',
      icon: '🚆',
      color: '#10b981'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <h2>Welcome to Travel Booking Hub</h2>
        {/* <p>Your one-stop solution for all travel bookings</p> */}
      </div>
      
      <div className="dashboard-cards">
        {services.map(service => (
          <div 
            key={service.id}
            className="dashboard-card"
            onClick={() => onNavigate(service.id)}
            style={{ '--card-color': service.color }}
          >
            <div className="dashboard-card-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <button className="dashboard-card-btn">Book Now →</button>
          </div>
        ))}
      </div>

      <div className="dashboard-features">
        <div className="feature">
          <span className="feature-icon">💰</span>
          <h4>Best Prices</h4>
          <p>Competitive rates guaranteed</p>
        </div>
        <div className="feature">
          <span className="feature-icon">🔒</span>
          <h4>Secure Booking</h4>
          <p>Your data is safe with us</p>
        </div>
        <div className="feature">
          <span className="feature-icon">⚡</span>
          <h4>Instant Confirmation</h4>
          <p>Get confirmed in seconds</p>
        </div>
        <div className="feature">
          <span className="feature-icon">📞</span>
          <h4>24/7 Support</h4>
          <p>We're here to help anytime</p>
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Check if user is already logged in
  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, []);

  // Update body class when tab changes
  React.useEffect(() => {
    if (isLoggedIn) {
      document.body.className = `${activeTab}-bg`;
    } else {
      document.body.className = 'login-bg';
    }
  }, [activeTab, isLoggedIn]);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setActiveTab('dashboard');
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <div className="profile-section" onClick={() => setActiveTab('profile')} title="View Profile">
        <div className="profile-avatar">
          {user?.fullName ? user.fullName.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase()}
        </div>
      </div>

      <header className="header">
        <h1>Travel Booking Hub</h1>
        <p>Book your hotels, flights, and trains all in one place</p>
        {activeTab !== 'dashboard' && (
          <button className="back-to-home" onClick={() => setActiveTab('dashboard')}>
            ← Back to Home
          </button>
        )}
      </header>

      {activeTab !== 'dashboard' && (
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'hotel' ? 'active' : ''}`}
            onClick={() => setActiveTab('hotel')}
          >
          Hotel Booking
          </button>
          <button
            className={`tab ${activeTab === 'flight' ? 'active' : ''}`}
            onClick={() => setActiveTab('flight')}
          >
          Flight Booking
          </button>
          <button
            className={`tab ${activeTab === 'train' ? 'active' : ''}`}
            onClick={() => setActiveTab('train')}
          >
          Train Booking
          </button>
        </div>
      )}

      <main>
        {activeTab === 'dashboard' && <Dashboard onNavigate={setActiveTab} />}
        {activeTab === 'profile' && <ProfileEdit user={user} onUpdate={setUser} onBack={() => setActiveTab('dashboard')} onLogout={handleLogout} />}
        {activeTab === 'hotel' && <HotelBooking />}
        {activeTab === 'flight' && <FlightBooking />}
        {activeTab === 'train' && <TrainBooking />}
      </main>

      <footer className="footer">
        <p>© 2025 Travel Booking Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
