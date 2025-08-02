import { useParams } from 'react-router-dom';
import { useState } from 'react';
import doctors from '../../data/doctorlist.json';

const Profile = () => {
  const { id } = useParams();
  const doctor = doctors.find(doc => doc.id === parseInt(id));
  const [formData, setFormData] = useState({ name: '', email: '', number: '', date: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!doctor) return <p className="text-center mt-5">Doctor not found.</p>;

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    setSubmitted(true);
  };

  const handleModalClose = () => {
    setFormData({ name: '', email: '', number: '', date: '' });
    setSubmitted(false);
  };

  return (
    <div className="container my-5">
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-between">
        <div className="d-flex align-items-center mb-4 mb-md-0">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="rounded-circle me-3"
            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
          />
          <div>
            <h3 className="fw-bold mb-0">{doctor.name}</h3>
            <div className="d-flex align-items-center mt-1">
              <span className="me-2 rounded-circle" style={{
                width: '20px',
                height: '20px',
                backgroundColor: doctor.available ? 'green' : 'red'
              }} />
              <span className={doctor.available ? "text-success" : "text-danger"}>
                {doctor.available ? "Available" : "Unavailable"}
              </span>
            </div>
          </div>
        </div>

        
        <div className="col-md-4 text-md-end">
          <button disabled={!doctor.available} className="btn btn-outline-primary fw-semibold" data-bs-toggle="modal" data-bs-target="#bookingModal">
            Book Appointment
          </button>
        </div>
      </div>

      
      <div className="mt-4">
        <h5 className="fw-bold">{doctor.specialization}</h5>
        <p className="text-muted" style={{ maxWidth: '600px' }}>
          {doctor.description}
        </p>
      </div>

      
      <div className="modal fade" id="bookingModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Book Appointment with {doctor.name}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" onClick={handleModalClose}></button>
            </div>

            <div className="modal-body">
              {!submitted ? (
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" name="name" required value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" required value={formData.email} onChange={handleChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-control" name="number" required value={formData.number} onChange={handleChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Booking Date</label>
                    <input type="date" className="form-control" name="date" required value={formData.date} onChange={handleChange} />
                  </div>
                  <div className="text-end">
                    <button type="submit" className="btn btn-primary">Confirm Booking</button>
                  </div>
                </form>
              ) : (
                <div className="text-center p-4">
                  <h5 className="text-success">Booking Confirmed!</h5>
                  <p className="text-muted">We’ve sent your appointment details to your email.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
