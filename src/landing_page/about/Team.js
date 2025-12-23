import React from 'react';

function Team() {
    const teamMembers = [
        
        {
            name: "Kunj Patel",
            role: "Co-Founder",
            specialty: "UI/UX Visionary",
            photo: "media/images/kunj.jpeg",
            desc: "Crafting world-class, intuitive trading interfaces.",
            position: "center top" 
        },
        {
            name: "Rudra Patel",
            role: "Founder & CEO",
            specialty: "Architect of Backend Systems",
            photo: "media/images/rudra.jpeg", 
            desc: "The backbone of Investo, engineering high-performance server logic.",
            position: "50% 20%" 
        },
        {
            name: "Dharmi Patel",
            role: "CFO",
            specialty: "Lead Frontend Engineer",
            photo: "media/images/dharmi.jpeg",
            desc: "Managing financial strategy and responsive user experiences.",
            position: "center" 
        }
    ];

    return (
        <div className='container-fluid px-5' style={{ paddingTop: "60px", paddingBottom: "60px" }}>
            {/* --- BIG-TO-SMALL HEADER --- */}
            <div className='row mb-5 justify-content-center'>
                <div className="col-12 text-center">
                    <h1 className='fw-bold mb-1' style={{ fontSize: "5rem", color: "#1a1a1a", letterSpacing: "-4px", textTransform: "uppercase" }}>
                        Our Team
                    </h1>
                    <h2 className='fw-bold mb-3' style={{ fontSize: "2rem", color: "#444", letterSpacing: "-1px" }}>
                        The faces behind <span style={{ color: "#387ed1" }}>Investo.</span>
                    </h2>
                    <p className="mx-auto text-muted" style={{ maxWidth: "700px", fontSize: "1.1rem" }}>
                        Three friends building India's most intuitive trading experience.
                    </p>
                </div>
            </div>

            {/* --- ONE LINE CARDS --- */}
            <div className='row g-4 justify-content-center'>
                {teamMembers.map((member, index) => (
                    <div className='col-lg-3 col-md-6' key={index}>
                        <div className="text-center">
                            {/* THE IMAGE CONTAINER */}
                            <div className="shadow-lg mb-4 mx-auto" style={{ 
                                width: "100%", 
                                maxWidth: "320px",    // Prevents it from getting "too big"
                                height: "450px",       // Height limit to prevent scrolling
                                overflow: "hidden", 
                                borderRadius: "35px",
                                border: index === 0 ? "2px solid #387ed1" : "1px solid #eee",
                                backgroundColor: "#f8f9fa"
                            }}>
                                <img 
                                    src={member.photo} 
                                    alt={member.name}
                                    style={{ 
                                        width: "100%", 
                                        height: "100%", 
                                        objectFit: "cover", 
                                        objectPosition: member.position 
                                    }}
                                />
                            </div>
                            
                            {/* TEXT CONTENT */}
                            <h2 className='fw-bold mb-0' style={{ fontSize: "1.8rem" }}>{member.name}</h2>
                            <h5 className='text-primary fw-bold mb-1' style={{ fontSize: "1.1rem" }}>{member.role}</h5>
                            <p className='text-muted small fw-bold text-uppercase mb-2' style={{ letterSpacing: "1px" }}>{member.specialty}</p>
                            <p className='text-muted px-3' style={{ fontSize: "0.95rem", lineHeight: "1.4" }}>{member.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Team;