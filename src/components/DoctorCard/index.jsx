import {Link} from 'react-router-dom'
import DoctorData from '../../data/doctorlist.json';

const DoctorCard = ({searchQuery}) => {
    const filteredDcotors=DoctorData.filter((doctor)=>
        doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase)
    )
    return (
        <div className="container py-4">
            <div className="row">
                {filteredDcotors.map((doctor) => (
                    <div className="col-12 col-md-6 mb-4" key={doctor.id}>
                        <div className="card border border-1 shadow-sm p-3 d-flex flex-row align-items-center h-100">
                            
                            <img
                                src={doctor.image}
                                alt={doctor.name}
                                className="rounded-circle me-2"
                                style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                            />

                            
                            <div className="flex-grow-1">
                                <h6 className="card-title fw-bold mb-1">{doctor.name}</h6>
                                <p className="card-text mb-1">{doctor.specialization}</p>
                                <span className={`badge ${doctor.available ? "bg-success" : "bg-danger"}`}>
                                    {doctor.available ? "Available" : "Unavailable"}
                                </span>
                            </div>

                            
                            <div className="d-flex align-items-center ms-2">
                                <Link to={`/profile/${doctor.id}`} className="btn btn-outline-light shadow-sm text-primary">See Profile</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DoctorCard;
